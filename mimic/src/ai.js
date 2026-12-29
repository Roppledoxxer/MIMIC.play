// Genuine Observation, Memory, Sequence Learning, Social Transfer, Obstacle-Avoiding Pathfinding & Command System for MIMIC

import * as THREE from 'three';
import {
  ACTION_LABELS,
  ACTION_TYPES,
  INITIAL_ROBOTS,
  NAV_EDGES,
  NAV_NODES,
  ROBOT_TYPES,
} from './constants.js';
import { buildRobotModel } from './robots.js';
import { NavGrid } from './navgrid.js';

function buildNavMap() {
  const nodes = new Map();
  for (const n of NAV_NODES) nodes.set(n.id, n);
  return nodes;
}

const NAV_NODE_MAP = buildNavMap();

class RobotAgent {
  constructor(def, mats, scene) {
    this.id = def.id;
    this.name = def.name;
    this.type = def.type;
    this.archetype = ROBOT_TYPES[def.type];
    this.model = buildRobotModel(def.type, mats);
    this.model.root.position.set(def.x, 0, def.z);
    this.model.root.rotation.y = def.rotY || 0;
    scene.add(this.model.root);

    this.pos = this.model.root.position;
    this.rotY = def.rotY || 0;
    this.speed = 0;
    this.animPhase = Math.random() * 10;
    this.blinkTimer = 2 + Math.random() * 3;
    this.mood = 'idle';
    this.moodTimer = 0;
    this.statusFlashTimer = 0;
    this.statusFlashColor = 0x44c8d8;

    // Observation & Learning state
    this.observingActor = null;
    this.observationBuffer = new Map();
    this.episodicMemory = [];
    this.objectMemory = new Map();
    this.learnedBehaviors = new Map();
    this.obstacleMemory = []; // Remembered stuck zones for adaptive navigation
    this.avoidNodes = new Map(); // nodeId -> expireTime
    this.skipProps = new Map(); // propId -> expireTime (adaptive retry!)
    this.lastObserved = null;
    this.totalDemonstrationsSeen = 0;
    this.commandedCount = 0;
    this.socialSyncCooldown = 5.0;

    // Persistent Modes (can be toggled by Operator Commands!)
    this.maintenanceMode = false;
    this.followMode = def.type === 'companion';
    this.scoutMode = def.type === 'explorer';
    this.emergencyMode = false;
    this.emergencyStabilizing = false;
    this.shutdownAmount = 0;

    // Upgrades & malfunction state
    this.speedLevel = 1;       // 1..5 (+22% speed per level)
    this.efficiencyLevel = 1;  // 1..5 (+25% work speed & +35% credits per level)
    this.damaged = false;
    this.sparkCooldown = 0;
    this.claims = [];
    this.homeZone = {
      'UNIT-C1': 'companion',
      'UNIT-W1': 'worker_atrium',
      'UNIT-W2': 'worker_storage',
      'UNIT-E1': 'engineer',
      'UNIT-G1': 'guard',
      'UNIT-X1': 'explorer',
    }[def.id] || def.type;

    // Execution state machine
    this.state = 'idle'; // 'idle' | 'move' | 'act' | 'follow' | 'confused' | 'wander'
    this.objective = 'Awaiting observation';
    this.activeBehavior = null;
    this.path = [];
    this.targetPos = null;
    this.targetDoorId = null;
    this.targetPropId = null;
    this.targetSocketId = null;
    this.targetJunctionId = null;
    this.heldPropId = null;
    this.decisionTimer = 1.0 + Math.random() * 1.8;
    this.actTimer = 0;

    // Robust anti-stuck & whisker steering fields
    this.steerSide = 0; // -1 left, +1 right
    this.steerTimer = 0;
    this.yieldTimer = 0;
    this.stuckSampleTimer = 0;
    this.stuckDuration = 0;
    this.stuckStage = 0;
    this.lastCheckPos = new THREE.Vector3(def.x, 0, def.z);
    this.recoveryCount = 0;

    this.behaviorCooldowns = new Map();
    this.aiTickAccum = Math.random() * 0.12;
    this.lookTarget = new THREE.Vector3();
    this.hasLookTarget = false;
    this.headYaw = 0;
    this.headPitch = 0;
  }

  getEyePosition(out) {
    return out.set(this.pos.x, this.model.visorHeight, this.pos.z);
  }

  recordEpisode(entry) {
    this.episodicMemory.unshift({
      ...entry,
      timeStr: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    });
    if (this.episodicMemory.length > 30) this.episodicMemory.length = 30;
  }

  getSpeedMultiplier() {
    return 1 + (this.speedLevel - 1) * 0.22;
  }

  getWorkSpeedMultiplier() {
    return 1 + (this.efficiencyLevel - 1) * 0.25;
  }

  getCreditMultiplier() {
    return 1 + (this.efficiencyLevel - 1) * 0.35;
  }

  serialize() {
    return {
      id: this.id,
      x: Number(this.pos.x.toFixed(2)),
      z: Number(this.pos.z.toFixed(2)),
      rotY: Number(this.rotY.toFixed(2)),
      episodicMemory: this.episodicMemory,
      objectMemory: Array.from(this.objectMemory.values()),
      learnedBehaviors: Array.from(this.learnedBehaviors.values()),
      obstacleMemory: this.obstacleMemory,
      lastObserved: this.lastObserved,
      totalDemonstrationsSeen: this.totalDemonstrationsSeen,
      commandedCount: this.commandedCount,
      maintenanceMode: this.maintenanceMode,
      followMode: this.followMode,
      scoutMode: this.scoutMode,
      speedLevel: this.speedLevel,
      efficiencyLevel: this.efficiencyLevel,
      damaged: this.damaged,
    };
  }

  deserialize(data) {
    if (!data) return;
    if (typeof data.x === 'number' && typeof data.z === 'number') {
      this.pos.set(data.x, 0, data.z);
      this.rotY = data.rotY || 0;
      this.model.root.rotation.y = this.rotY;
    }
    this.episodicMemory = Array.isArray(data.episodicMemory) ? data.episodicMemory : [];
    this.objectMemory.clear();
    if (Array.isArray(data.objectMemory)) {
      for (const om of data.objectMemory) this.objectMemory.set(om.id, om);
    }
    this.learnedBehaviors.clear();
    if (Array.isArray(data.learnedBehaviors)) {
      for (const lb of data.learnedBehaviors) this.learnedBehaviors.set(lb.actionType, lb);
    }
    this.obstacleMemory = Array.isArray(data.obstacleMemory) ? data.obstacleMemory : [];
    this.lastObserved = data.lastObserved || null;
    this.totalDemonstrationsSeen = data.totalDemonstrationsSeen || 0;
    this.commandedCount = data.commandedCount || 0;
    if (typeof data.maintenanceMode === 'boolean') this.maintenanceMode = data.maintenanceMode;
    if (typeof data.followMode === 'boolean') this.followMode = data.followMode;
    if (typeof data.scoutMode === 'boolean') this.scoutMode = data.scoutMode;
    this.speedLevel = Math.max(1, Math.min(5, data.speedLevel || 1));
    this.efficiencyLevel = Math.max(1, Math.min(5, data.efficiencyLevel || 1));
    this.damaged = Boolean(data.damaged);
    if (this.damaged) {
      this.objective = 'MALFUNCTION — NEEDS REPAIR KIT';
      this.mood = 'confused';
    }
  }

  getOverallProgress() {
    if (this.learnedBehaviors.size === 0) return 0;
    let sum = 0;
    for (const b of this.learnedBehaviors.values()) sum += b.mastery;
    return Math.min(100, Math.round((sum / Math.max(5, this.learnedBehaviors.size)) * 100));
  }

  hasLearned(actionType) {
    return this.learnedBehaviors.has(actionType);
  }

  ensureBehaviorFromCommand(actionType, sourceLabel = 'Operator Order') {
    let b = this.learnedBehaviors.get(actionType);
    if (!b) {
      b = {
        actionType,
        label: ACTION_LABELS[actionType] || actionType,
        objectKind: actionType === ACTION_TYPES.INSERT_BATTERY ? 'battery' : actionType === ACTION_TYPES.STORE_CRATE ? 'crate' : null,
        targetKind: actionType === ACTION_TYPES.INSERT_BATTERY ? 'socket' : actionType === ACTION_TYPES.REPAIR_MACHINE ? 'junction' : null,
        sequence: [actionType],
        confidence: 0.62,
        mastery: 0.35,
        demonstrations: 1,
        attempts: 0,
        successes: 0,
        failures: 0,
        source: sourceLabel,
        lastUsed: 0,
      };
      this.learnedBehaviors.set(actionType, b);
    } else {
      b.confidence = Math.min(0.99, b.confidence + 0.08);
    }
    return b;
  }

  forgetBehavior(actionType) {
    this.learnedBehaviors.delete(actionType);
    this.recordEpisode({
      kind: 'system',
      actionType,
      summary: `Memory purged: ${ACTION_LABELS[actionType] || actionType}`,
      success: true,
    });
  }

  resetMemory() {
    this.episodicMemory = [];
    this.objectMemory.clear();
    this.learnedBehaviors.clear();
    this.observationBuffer.clear();
    this.obstacleMemory = [];
    this.lastObserved = null;
    this.totalDemonstrationsSeen = 0;
    this.maintenanceMode = false;
    this.objective = 'Memory wiped — awaiting observation or command';
  }
}

export class RobotAISystem {
  constructor(scene, mats, facility, propManager, soundEngine, particles, callbacks) {
    this.scene = scene;
    this.mats = mats;
    this.facility = facility;
    this.props = propManager;
    this.sound = soundEngine;
    this.particles = particles;
    this.callbacks = callbacks || {};

    this.robots = INITIAL_ROBOTS.map((def) => new RobotAgent(def, mats, scene));
    this.byId = new Map(this.robots.map((r) => [r.id, r]));
    this.navGrid = new NavGrid(this.facility, 0.72, 0.54);
    this.taskClaims = new Map(); // claimKey -> robotId (prevents robots piling onto the same task/prop!)
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
    this.time = 0;
  }

  _claim(robot, key) {
    if (!key) return;
    this.taskClaims.set(key, robot.id);
    if (!robot.claims.includes(key)) robot.claims.push(key);
  }

  _releaseClaims(robot) {
    for (const k of robot.claims) {
      if (this.taskClaims.get(k) === robot.id) this.taskClaims.delete(k);
    }
    robot.claims = [];
  }

  _isClaimedByOther(robot, key) {
    const owner = this.taskClaims.get(key);
    return Boolean(owner && owner !== robot.id);
  }

  // ==================== MALFUNCTION / BREAKDOWN & REPAIR ====================
  damageRobot(robotId, reason = 'Servo overload') {
    const r = this.byId.get(robotId);
    if (!r || r.damaged) return false;
    r.damaged = true;
    r.emergencyMode = false;
    r.emergencyStabilizing = false;
    r.activeBehavior = null;
    r.path = [];
    r.speed = 0;
    r.state = 'idle';
    if (r.heldPropId) {
      const p = this.props.getProp(r.heldPropId);
      if (p) this._dropHeld(r, p);
    }
    this._releaseClaims(r);
    r.mood = 'confused';
    r.moodTimer = 999;
    r.objective = `MALFUNCTION (${reason}) — NEEDS REPAIR KIT`;
    r.statusFlashColor = 0xff6238;
    r.statusFlashTimer = 2.0;
    r.recordEpisode({ kind: 'alert', actionType: 'malfunction', summary: `Breakdown: ${reason} — offline until repaired`, success: false });
    this.particles.emitSparks(r.pos.clone().setY(1.1), 22, 0xff8a3d, 4.0);
    this.sound?.playRobotChirp(r.type, 'confused', 0.9);
    return true;
  }

  repairRobot(robotId, actorName = 'Operator') {
    const r = this.byId.get(robotId);
    if (!r || !r.damaged) return false;
    r.damaged = false;
    r.mood = 'happy';
    r.moodTimer = 2.8;
    r.statusFlashColor = 0x58e0b4;
    r.statusFlashTimer = 2.2;
    r.state = 'idle';
    r.decisionTimer = 0.8;
    r.objective = 'Repaired — resuming assigned role';
    r.recordEpisode({ kind: 'action', actionType: 'repaired', summary: `Repaired by ${actorName} using Repair Kit`, success: true });
    this.particles.emitSparks(r.pos.clone().setY(1.15), 22, 0x58e0b4, 3.8);
    this.sound?.playRepairWrench();
    this.sound?.playRobotChirp(r.type, 'happy', 0.9);
    return true;
  }

  triggerRandomBreakdown() {
    const healthy = this.robots.filter((r) => !r.damaged);
    const damagedCount = this.robots.length - healthy.length;
    if (healthy.length === 0 || damagedCount >= 2) return null;
    const pick = healthy[Math.floor(Math.random() * healthy.length)];
    const reasons = ['Actuator jam', 'Capacitor fault', 'Optical desync', 'Power bus short', 'Hydraulic leak'];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    this.damageRobot(pick.id, reason);
    return { robot: pick, reason };
  }

  resetAll(wipePositions = true) {
    for (const r of this.robots) {
      if (r.heldPropId) {
        const p = this.props.getProp(r.heldPropId);
        if (p) p.heldBy = null;
        r.heldPropId = null;
      }
      r.resetMemory();
      r.followMode = r.type === 'companion';
      r.scoutMode = r.type === 'explorer';
      if (wipePositions) {
        const def = INITIAL_ROBOTS.find((d) => d.id === r.id);
        if (def) {
          r.pos.set(def.x, 0, def.z);
          r.rotY = def.rotY || 0;
          r.model.root.rotation.y = r.rotY;
        }
      }
      r.state = 'idle';
      r.path = [];
      r.activeBehavior = null;
      r.emergencyMode = false;
      r.emergencyStabilizing = false;
      r.shutdownAmount = 0;
      r.damaged = false;
      r.speedLevel = 1;
      r.efficiencyLevel = 1;
      this._releaseClaims(r);
      r.avoidNodes.clear();
      r.skipProps.clear();
      r.stuckDuration = 0;
      r.stuckStage = 0;
    }
  }

  serializeAll() {
    return this.robots.map((r) => r.serialize());
  }

  deserializeAll(list) {
    if (!Array.isArray(list)) return;
    for (const item of list) {
      const r = this.byId.get(item.id);
      if (r) r.deserialize(item);
    }
  }

  // ==================== DIRECT OPERATOR COMMAND API ====================
  commandAll(command, options = {}) {
    let count = 0;
    const usedSockets = new Set();
    const usedJunctions = new Set();
    for (const r of this.robots) {
      const opts = { ...options };
      if (command === 'insert_battery' && !opts.socketId) {
        const sock = Array.from(this.facility.sockets.values()).find((s) => !s.powered && !usedSockets.has(s.id));
        if (sock) {
          opts.socketId = sock.id;
          usedSockets.add(sock.id);
        }
      } else if (command === 'repair_junction' && !opts.junctionId) {
        const j = Array.from(this.facility.junctions.values()).find((x) => x.damaged && !usedJunctions.has(x.id));
        if (j) {
          opts.junctionId = j.id;
          usedJunctions.add(j.id);
        }
      }
      const res = this.issueCommand(r.id, command, opts);
      if (res.ok) count++;
    }
    return { ok: count > 0, count };
  }

  issueCommand(robotId, command, options = {}) {
    const r = this.byId.get(robotId);
    if (!r) return { ok: false, msg: 'Unit not found.' };
    if (r.damaged) return { ok: false, msg: `${r.name} is DAMAGED! Repair with a Repair Kit first.` };

    this._releaseClaims(r);
    // Drop any previous conflicting task cleanly unless holding the right object already
    r.activeBehavior = null;
    r.path = [];
    r.stuckDuration = 0;
    r.stuckStage = 0;
    r.commandedCount += 1;
    r.mood = 'happy';
    r.moodTimer = 2.0;
    r.statusFlashColor = 0x58e0b4;
    r.statusFlashTimer = 1.5;

    const releaseWrongHeld = (wantedKind) => {
      if (!r.heldPropId) return;
      const held = this.props.getProp(r.heldPropId);
      if (held && (!wantedKind || held.kind !== wantedKind)) {
        this._dropHeld(r, held);
      }
    };

    if (command === 'stop') {
      r.maintenanceMode = false;
      r.followMode = false;
      r.scoutMode = false;
      releaseWrongHeld(null);
      r.state = 'idle';
      r.decisionTimer = 6.0;
      r.objective = 'Holding position (Operator order)';
      r.recordEpisode({ kind: 'command', actionType: 'stop', summary: 'Operator ordered: Hold position / Stop', success: true });
      this.sound?.playRobotChirp(r.type, 'curious', 0.8);
      return { ok: true, msg: `${r.name} holding position.` };
    }

    if (command === 'follow') {
      r.followMode = true;
      r.maintenanceMode = false;
      r.scoutMode = false;
      r.objective = 'Escorting Operator';
      r.state = 'idle';
      r.decisionTimer = 0.25;
      r.ensureBehaviorFromCommand(ACTION_TYPES.FOLLOW_OPERATOR);
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.FOLLOW_OPERATOR, summary: 'Operator ordered: Follow & observe', success: true });
      this.sound?.playRobotChirp(r.type, 'happy', 0.85);
      return { ok: true, msg: `${r.name} is now following you.` };
    }

    if (command === 'scout') {
      r.scoutMode = true;
      r.followMode = false;
      r.state = 'idle';
      r.decisionTimer = 0.2;
      r.objective = 'Scouting facility rooms';
      r.ensureBehaviorFromCommand(ACTION_TYPES.SCAN_OBJECT);
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.SCAN_OBJECT, summary: 'Operator ordered: Scout & map facility', success: true });
      this.sound?.playRobotChirp(r.type, 'curious', 0.85);
      return { ok: true, msg: `${r.name} scouting facility.` };
    }

    if (command === 'maintain') {
      r.maintenanceMode = true;
      r.followMode = false;
      r.ensureBehaviorFromCommand(ACTION_TYPES.MAINTAIN_FACILITY);
      r.ensureBehaviorFromCommand(ACTION_TYPES.REPAIR_MACHINE);
      r.ensureBehaviorFromCommand(ACTION_TYPES.INSERT_BATTERY);
      r.ensureBehaviorFromCommand(ACTION_TYPES.STORE_CRATE);
      r.ensureBehaviorFromCommand(ACTION_TYPES.OPEN_DOOR);
      r.state = 'idle';
      r.decisionTimer = 0.15;
      r.objective = 'Autonomous Facility Maintenance Mode';
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.MAINTAIN_FACILITY, summary: 'Operator enabled: Full Facility Maintenance Mode', success: true });
      this.sound?.playRobotChirp(r.type, 'learn', 0.9);
      return { ok: true, msg: `${r.name} entered Facility Maintenance Mode.` };
    }

    if (command === 'insert_battery') {
      const sock = options.socketId
        ? this.facility.sockets.get(options.socketId)
        : Array.from(this.facility.sockets.values()).find((s) => !s.powered);
      if (!sock || sock.powered) {
        return { ok: false, msg: 'No empty battery socket available.' };
      }
      releaseWrongHeld('battery');
      const bat = r.heldPropId
        ? this.props.getProp(r.heldPropId)
        : this._findKnownProp(r, 'battery', (p) => p.charged, true);
      if (!bat) return { ok: false, msg: 'No free charged Power Cell available.' };
      const b = r.ensureBehaviorFromCommand(ACTION_TYPES.INSERT_BATTERY);
      r.followMode = false;
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.INSERT_BATTERY, summary: `Operator ordered: Deliver ${bat.label} → ${sock.label}`, success: true });
      this._startTask(r, { kind: 'deliver_battery', prop: bat, socket: sock, behavior: b, forced: true });
      this.sound?.playRobotChirp(r.type, 'happy', 0.9);
      return { ok: true, msg: `${r.name} hauling ${bat.label} → ${sock.label}.` };
    }

    if (command === 'store_crate') {
      releaseWrongHeld('crate');
      const sp = this.facility.salvagePad;
      const crate = r.heldPropId
        ? this.props.getProp(r.heldPropId)
        : this._findKnownProp(
            r,
            'crate',
            (p) => Math.abs(p.mesh.position.x - sp.x) > 1.7 || Math.abs(p.mesh.position.z - sp.z) > 1.5,
            true
          );
      if (!crate) return { ok: false, msg: 'All loose crates are already on the Salvage Pad.' };
      const b = r.ensureBehaviorFromCommand(ACTION_TYPES.STORE_CRATE);
      r.followMode = false;
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.STORE_CRATE, summary: `Operator ordered: Store ${crate.label} in Salvage Bay`, success: true });
      this._startTask(r, { kind: 'store_crate', prop: crate, behavior: b, forced: true });
      this.sound?.playRobotChirp(r.type, 'happy', 0.9);
      return { ok: true, msg: `${r.name} hauling ${crate.label} to Salvage Pad.` };
    }

    if (command === 'repair_junction') {
      const targetJ = options.junctionId
        ? this.facility.junctions.get(options.junctionId)
        : Array.from(this.facility.junctions.values()).find((j) => j.damaged);
      if (!targetJ || !targetJ.damaged) {
        return { ok: false, msg: 'All facility junctions are currently operational.' };
      }
      releaseWrongHeld(null);
      const b = r.ensureBehaviorFromCommand(ACTION_TYPES.REPAIR_MACHINE);
      r.followMode = false;
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.REPAIR_MACHINE, summary: `Operator ordered: Repair ${targetJ.label}`, success: true });
      this._startTask(r, { kind: 'repair_junction', junction: targetJ, behavior: b, forced: true });
      this.sound?.playRobotChirp(r.type, 'happy', 0.9);
      return { ok: true, msg: `${r.name} heading to repair ${targetJ.label}.` };
    }

    if (command === 'open_doors') {
      const closed = Array.from(this.facility.doors.values())
        .filter((d) => !d.locked && !d.open && d.id !== 'DOOR_LAB')
        .sort((a, b) => Math.hypot(a.x - r.pos.x, a.z - r.pos.z) - Math.hypot(b.x - r.pos.x, b.z - r.pos.z))[0];
      if (!closed) return { ok: false, msg: 'No closed unlocked doors nearby.' };
      const b = r.ensureBehaviorFromCommand(ACTION_TYPES.OPEN_DOOR);
      r.followMode = false;
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.OPEN_DOOR, summary: `Operator ordered: Open ${closed.label}`, success: true });
      this._startTask(r, { kind: 'open_door', door: closed, behavior: b, forced: true });
      this.sound?.playRobotChirp(r.type, 'happy', 0.85);
      return { ok: true, msg: `${r.name} moving to open ${closed.label}.` };
    }

    if (command === 'defend_threat') {
      if (!this.facility.pylonActive) return { ok: false, msg: 'Arc Pylon #4 is already neutralized.' };
      releaseWrongHeld('crate');
      const ammo = r.heldPropId
        ? this.props.getProp(r.heldPropId)
        : (this._findKnownProp(r, 'crate', null, true) || this._findKnownProp(r, 'scrap', null, true));
      if (!ammo) return { ok: false, msg: 'No ballast crate or scrap available to throw.' };
      const b = r.ensureBehaviorFromCommand(ACTION_TYPES.DEFEND_THREAT);
      r.followMode = false;
      r.recordEpisode({ kind: 'command', actionType: ACTION_TYPES.DEFEND_THREAT, summary: `Operator ordered: Neutralize Arc Pylon #4 with ${ammo.label}`, success: true });
      this._startTask(r, { kind: 'defend_pylon', prop: ammo, behavior: b, forced: true });
      this.sound?.playRobotChirp(r.type, 'alert', 0.9);
      return { ok: true, msg: `${r.name} engaging Arc Pylon #4!` };
    }

    return { ok: false, msg: 'Unknown command.' };
  }

  // ==================== CRITICAL SYSTEM FAILURE SWARM ====================
  triggerEmergencyFailure(failure) {
    this.activeFailure = failure;
    const fx = failure.standX;
    const fz = failure.standZ;

    // Distribute all HEALTHY robots into distinct clear slots around the failure site! (Damaged bots cannot respond!)
    let idx = 0;
    for (const r of this.robots) {
      if (r.damaged) {
        r.emergencyMode = false;
        r.emergencyStabilizing = false;
        r.objective = 'MALFUNCTION — CANNOT RESPOND';
        r.recordEpisode({ kind: 'alert', actionType: 'emergency', summary: `Missed emergency (${failure.label}) — unit damaged!`, success: false });
        continue;
      }
      this._releaseClaims(r);
      if (r.heldPropId) {
        const prop = this.props.getProp(r.heldPropId);
        if (prop) this._dropHeld(r, prop);
      }
      r.activeBehavior = { kind: 'emergency_rush', failure };
      r.emergencyMode = true;
      r.emergencyStabilizing = false;
      r.shutdownAmount = 0;
      r.mood = 'alert';
      r.moodTimer = 32;
      r.statusFlashColor = 0xff3b3b;
      r.statusFlashTimer = 3.0;

      const ang = (idx * Math.PI * 2) / Math.max(1, this.robots.length);
      idx += 1;
      const desiredX = fx + Math.cos(ang) * (idx === 1 ? 0.65 : 1.75);
      const desiredZ = fz + Math.sin(ang) * (idx === 1 ? 0.65 : 1.75);
      const safe = this.navGrid.findNearestWalkableWorld(desiredX, desiredZ, true);

      r.path = this.navGrid.findPath(r.pos.x, r.pos.z, safe.x, safe.z, true);
      r.targetPos = { x: safe.x, z: safe.z };
      r.state = 'move';
      r.objective = `EMERGENCY: Rush to ${failure.label}`;
      r.stuckDuration = 0;
      r.stuckStage = 0;
      r.lastCheckPos.copy(r.pos);
      r.recordEpisode({ kind: 'alert', actionType: 'emergency', summary: `ALARM! Rushing to ${failure.label}`, success: true });
    }
  }

  clearEmergencyFailure(saved = true) {
    const fail = this.activeFailure;
    this.activeFailure = null;
    for (const r of this.robots) {
      r.emergencyMode = false;
      r.emergencyStabilizing = false;
      r.activeBehavior = null;
      r.path = [];
      if (saved) {
        r.mood = 'happy';
        r.moodTimer = 3.2;
        r.statusFlashColor = 0x58e0b4;
        r.statusFlashTimer = 2.4;
        r.state = 'idle';
        r.decisionTimer = 1.6 + Math.random() * 1.4;
        r.objective = 'Crisis averted — resuming duties';
        if (fail) {
          r.recordEpisode({ kind: 'action', actionType: ACTION_TYPES.REPAIR_MACHINE, summary: `Saved facility from ${fail.label}!`, success: true });
        }
      }
    }
  }

  setShutdownAmount(amount01) {
    for (const r of this.robots) {
      r.shutdownAmount = Math.max(0, Math.min(1, amount01));
      if (amount01 > 0.1) {
        r.state = 'idle';
        r.speed = 0;
        r.path = [];
        r.mood = 'confused';
        r.objective = 'SYSTEM OFFLINE — POWER LOST';
      }
    }
  }

  getEmergencyStats() {
    let stabilizing = 0;
    let totalEffWeight = 0;
    let damagedCount = 0;
    const names = [];
    for (const r of this.robots) {
      if (r.damaged) {
        damagedCount += 1;
        continue;
      }
      if (r.emergencyStabilizing) {
        stabilizing += 1;
        totalEffWeight += r.getWorkSpeedMultiplier();
        names.push(r.name);
      }
    }
    return {
      total: this.robots.length - damagedCount,
      damagedCount,
      stabilizing,
      totalEffWeight,
      enRoute: this.robots.length - damagedCount - stabilizing,
      names,
    };
  }

  // ==================== OBSERVATION & LEARNING ====================
  broadcastAction(event) {
    const actorPos = event.position;
    const isPlayer = event.actorKind === 'player';

    for (const r of this.robots) {
      if (r.id === event.actorId) continue;
      if (!this._canObservePoint(r, actorPos, isPlayer ? 1.05 : 0.92)) continue;
      this._ingestObservation(r, event);
    }
  }

  _canObservePoint(robot, worldPos, rangeMultiplier = 1.0) {
    const eye = robot.getEyePosition(this._tmpA);
    const dx = worldPos.x - eye.x;
    const dz = worldPos.z - eye.z;
    const dist = Math.hypot(dx, dz);
    const maxR = robot.archetype.visionRange * rangeMultiplier;
    if (dist > maxR) return false;

    if (dist > 4.5 && robot.type !== 'companion') {
      const fx = Math.sin(robot.rotY);
      const fz = Math.cos(robot.rotY);
      const dot = (dx * fx + dz * fz) / dist;
      if (dot < robot.archetype.visionCos) return false;
    }

    this._tmpB.set(worldPos.x, Math.max(1.0, worldPos.y || 1.1), worldPos.z);
    return this.facility.hasLineOfSight(eye, this._tmpB);
  }

  _ingestObservation(robot, event) {
    robot.totalDemonstrationsSeen += 1;
    robot.lastObserved = `${event.actorLabel}: ${ACTION_LABELS[event.actionType] || event.actionType}`;
    robot.observingActor = {
      id: event.actorId,
      label: event.actorLabel,
      actionLabel: ACTION_LABELS[event.actionType] || event.actionType,
      timer: 3.4,
      progress: 1,
    };
    robot.lookTarget.set(event.position.x, event.position.y || 1.4, event.position.z);
    robot.hasLookTarget = true;
    robot.mood = 'watching';
    robot.moodTimer = 2.6;

    const buf = robot.observationBuffer.get(event.actorId) || [];
    const now = performance.now();
    const recent = buf.filter((b) => now - b.t < 24000);
    recent.push({ actionType: event.actionType, objectKind: event.objectKind, targetKind: event.targetKind, t: now });
    robot.observationBuffer.set(event.actorId, recent);
    const sequence = recent.slice(-4).map((b) => b.actionType);
    const chainBonus = sequence.length >= 2 ? 0.1 : 0;

    robot.recordEpisode({
      kind: 'observed',
      actor: event.actorLabel,
      actionType: event.actionType,
      objectKind: event.objectKind,
      summary: `Saw ${event.actorLabel} ${ACTION_LABELS[event.actionType] || event.actionType}` + (event.objectLabel ? ` (${event.objectLabel})` : ''),
      success: event.success !== false,
    });

    if (event.objectId) {
      const prop = this.props.getProp(event.objectId);
      if (prop) {
        robot.objectMemory.set(prop.id, {
          id: prop.id,
          kind: prop.kind,
          label: prop.label,
          x: prop.mesh.position.x,
          y: prop.mesh.position.y,
          z: prop.mesh.position.z,
          room: this.facility.getRoomAt(prop.mesh.position.x, prop.mesh.position.z).name,
          lastSeen: Date.now(),
        });
      }
    }

    const existing = robot.learnedBehaviors.get(event.actionType);
    const lr = robot.archetype.learningRate;
    const isSocial = event.actorKind === 'robot';
    const gain = (isSocial ? 0.38 : 0.56) * lr + chainBonus;
    let newlyLearned = false;

    if (!existing) {
      newlyLearned = true;
      const initialConfidence = Math.min(0.86, 0.38 + gain);
      robot.learnedBehaviors.set(event.actionType, {
        actionType: event.actionType,
        label: ACTION_LABELS[event.actionType] || event.actionType,
        objectKind: event.objectKind || null,
        targetKind: event.targetKind || null,
        sequence,
        confidence: initialConfidence,
        mastery: Math.min(0.7, initialConfidence * 0.82),
        demonstrations: 1,
        attempts: 0,
        successes: 0,
        failures: 0,
        source: isSocial ? event.actorLabel : 'Operator',
        lastUsed: 0,
      });
    } else {
      existing.demonstrations += 1;
      existing.confidence = Math.min(0.99, existing.confidence + gain * 0.42);
      existing.mastery = Math.min(1.0, existing.mastery + gain * 0.38);
      if (sequence.length > existing.sequence.length) existing.sequence = sequence;
      if (!existing.objectKind && event.objectKind) existing.objectKind = event.objectKind;
    }

    robot.statusFlashColor = newlyLearned ? 0x66ffdc : 0x83dceb;
    robot.statusFlashTimer = 1.6;
    robot.mood = newlyLearned ? 'learn' : 'watching';
    this.sound?.playRobotChirp(robot.type, newlyLearned ? 'learn' : 'curious', 0.82);

    if (newlyLearned) {
      robot.decisionTimer = Math.min(robot.decisionTimer, 1.3);
      this.callbacks.onLearn?.(robot, robot.learnedBehaviors.get(event.actionType), isSocial);
    }

    if (event.actionType === ACTION_TYPES.INSERT_BATTERY && !robot.hasLearned(ACTION_TYPES.CARRY)) {
      robot.learnedBehaviors.set(ACTION_TYPES.CARRY, {
        actionType: ACTION_TYPES.CARRY,
        label: ACTION_LABELS[ACTION_TYPES.CARRY],
        objectKind: 'battery',
        targetKind: null,
        sequence: [ACTION_TYPES.PICK_UP, ACTION_TYPES.CARRY],
        confidence: Math.min(0.76, 0.38 + gain),
        mastery: 0.42,
        demonstrations: 1,
        attempts: 0,
        successes: 0,
        failures: 0,
        source: isSocial ? event.actorLabel : 'Operator (inferred)',
        lastUsed: 0,
      });
    }
  }

  _scanVisibleEnvironment(robot) {
    const eye = robot.getEyePosition(this._tmpA);
    const maxR = robot.archetype.visionRange;
    for (const p of this.props.props) {
      if (p.heldBy && p.heldBy !== robot.id) continue;
      if (p.socketedIn) continue;
      const dx = p.mesh.position.x - eye.x;
      const dz = p.mesh.position.z - eye.z;
      if (dx * dx + dz * dz > maxR * maxR) continue;
      if (!this.facility.hasLineOfSight(eye, this._tmpB.set(p.mesh.position.x, p.mesh.position.y + 0.3, p.mesh.position.z))) continue;
      robot.objectMemory.set(p.id, {
        id: p.id,
        kind: p.kind,
        label: p.label,
        x: p.mesh.position.x,
        y: p.mesh.position.y,
        z: p.mesh.position.z,
        room: this.facility.getRoomAt(p.mesh.position.x, p.mesh.position.z).name,
        lastSeen: Date.now(),
      });
    }

    // Peer-to-peer memory + skill sync
    if (robot.socialSyncCooldown <= 0) {
      for (const peer of this.robots) {
        if (peer.id === robot.id) continue;
        const d = robot.pos.distanceTo(peer.pos);
        if (d < 5.6 && this.facility.hasLineOfSight(eye, peer.getEyePosition(this._tmpB))) {
          let transferred = 0;
          for (const [oid, om] of peer.objectMemory.entries()) {
            const cur = robot.objectMemory.get(oid);
            if (!cur || om.lastSeen > cur.lastSeen) {
              robot.objectMemory.set(oid, { ...om });
              transferred++;
            }
          }
          let sharedBehavior = null;
          for (const [key, b] of peer.learnedBehaviors.entries()) {
            if (b.mastery >= 0.45 && !robot.learnedBehaviors.has(key)) {
              robot.learnedBehaviors.set(key, {
                ...b,
                confidence: Math.max(0.4, b.confidence * 0.74),
                mastery: Math.max(0.3, b.mastery * 0.68),
                demonstrations: 1,
                attempts: 0,
                successes: 0,
                failures: 0,
                source: `${peer.name} (peer sync)`,
              });
              sharedBehavior = robot.learnedBehaviors.get(key);
              break;
            }
          }
          if (sharedBehavior) {
            robot.socialSyncCooldown = 14.0;
            peer.socialSyncCooldown = 10.0;
            robot.statusFlashColor = 0x83dceb;
            robot.statusFlashTimer = 1.4;
            robot.mood = 'happy';
            robot.moodTimer = 2.0;
            robot.recordEpisode({ kind: 'social', actionType: sharedBehavior.actionType, summary: `Synced [${sharedBehavior.label}] from ${peer.name}`, success: true });
            this.sound?.playRobotChirp(robot.type, 'share', 0.62);
            this.callbacks.onLearn?.(robot, sharedBehavior, true);
          } else if (transferred > 0) {
            robot.socialSyncCooldown = 9.0;
          }
        }
      }
    }
  }

  _findKnownProp(robot, kind, filterFn = null, globalSearch = false) {
    let best = null;
    let bestScore = Infinity;
    for (const om of robot.objectMemory.values()) {
      if (om.kind !== kind) continue;
      if ((robot.skipProps.get(om.id) || 0) > this.time) continue;
      if (this._isClaimedByOther(robot, `prop:${om.id}`)) continue;
      const p = this.props.getProp(om.id);
      if (!p || p.heldBy || p.socketedIn || p.fixed) continue;
      if (filterFn && !filterFn(p)) continue;
      const d = Math.hypot(p.mesh.position.x - robot.pos.x, p.mesh.position.z - robot.pos.z);
      if (d < bestScore) {
        bestScore = d;
        best = p;
      }
    }
    if (best) return best;

    const maxD = globalSearch || robot.maintenanceMode ? 90 : 28;
    for (const p of this.props.props) {
      if (p.kind !== kind || p.heldBy || p.socketedIn || p.fixed) continue;
      if ((robot.skipProps.get(p.id) || 0) > this.time) continue;
      if (this._isClaimedByOther(robot, `prop:${p.id}`)) continue;
      const room = this.facility.getRoomAt(p.mesh.position.x, p.mesh.position.z);
      if (room.id === 'lab' && this.facility.doors.get('DOOR_LAB')?.locked) continue;
      if (filterFn && !filterFn(p)) continue;
      const d = Math.hypot(p.mesh.position.x - robot.pos.x, p.mesh.position.z - robot.pos.z);
      if (d < maxD && d < bestScore) {
        bestScore = d;
        best = p;
      }
    }
    return best;
  }

  _chooseNextTask(robot, playerPos) {
    if (robot.damaged) return;
    this._releaseClaims(robot);

    const candidates = [];
    const now = this.time;
    const cdOk = (key) => now >= (robot.behaviorCooldowns.get(key) || 0);
    const boost = robot.maintenanceMode ? 1.45 : 1.0;

    // 1. Profession check: ENGINEER strongly prioritizes damaged junctions & Relay!
    const damagedJunc = Array.from(this.facility.junctions.values()).find(
      (j) => j.damaged && !this._isClaimedByOther(robot, `junction:${j.id}`)
    );
    if (damagedJunc && (robot.type === 'engineer' || robot.hasLearned(ACTION_TYPES.REPAIR_MACHINE) || robot.maintenanceMode) && cdOk('repair_machine')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.REPAIR_MACHINE) || robot.ensureBehaviorFromCommand(ACTION_TYPES.REPAIR_MACHINE, 'Profession');
      const roleBonus = robot.type === 'engineer' ? 2.1 : 0.72;
      candidates.push({ score: 3.4 * b.confidence * roleBonus * boost, kind: 'repair_junction', junction: damagedJunc, behavior: b });
    }

    // 2. Profession check: WORKER (& Companion/Engineer) haul batteries to UNCLAIMED sockets!
    const emptySocket = Array.from(this.facility.sockets.values()).find(
      (s) => !s.powered && !this._isClaimedByOther(robot, `socket:${s.id}`)
    );
    if (emptySocket && (robot.type === 'worker' || robot.hasLearned(ACTION_TYPES.INSERT_BATTERY) || robot.maintenanceMode) && cdOk('insert_battery')) {
      const bat = robot.heldPropId
        ? this.props.getProp(robot.heldPropId)
        : this._findKnownProp(robot, 'battery', (p) => p.charged);
      if (bat && bat.kind === 'battery' && bat.charged) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.INSERT_BATTERY) || robot.ensureBehaviorFromCommand(ACTION_TYPES.INSERT_BATTERY, 'Profession');
        const roleBonus = robot.type === 'worker' ? 1.85 : robot.type === 'engineer' ? 1.2 : 0.78;
        candidates.push({ score: 3.1 * b.confidence * roleBonus * boost, kind: 'deliver_battery', prop: bat, socket: emptySocket, behavior: b });
      }
    }

    // 3. Profession check: GUARD defends & throws ballast at Arc Pylon #4!
    if (this.facility.pylonActive && !this._isClaimedByOther(robot, 'pylon_defense') && (robot.type === 'guard' || robot.hasLearned(ACTION_TYPES.DEFEND_THREAT)) && cdOk('defend_threat')) {
      const ammo = robot.heldPropId
        ? this.props.getProp(robot.heldPropId)
        : (this._findKnownProp(robot, 'crate') || this._findKnownProp(robot, 'scrap'));
      if (ammo) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.DEFEND_THREAT) || robot.ensureBehaviorFromCommand(ACTION_TYPES.DEFEND_THREAT, 'Profession');
        const roleBonus = robot.type === 'guard' ? 2.4 : 0.55;
        candidates.push({ score: 3.25 * b.confidence * roleBonus, kind: 'defend_pylon', prop: ammo, behavior: b });
      }
    }

    // 4. Profession check: WORKER shelves unclaimed loose cargo crates to Salvage Drop Pad!
    if ((robot.type === 'worker' || robot.hasLearned(ACTION_TYPES.STORE_CRATE) || robot.maintenanceMode) && cdOk('store_crate')) {
      const sp = this.facility.salvagePad;
      const looseCrate = this._findKnownProp(robot, 'crate', (p) => Math.abs(p.mesh.position.x - sp.x) > 1.7 || Math.abs(p.mesh.position.z - sp.z) > 1.5);
      if (looseCrate) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.STORE_CRATE) || robot.ensureBehaviorFromCommand(ACTION_TYPES.STORE_CRATE, 'Profession');
        const roleBonus = robot.type === 'worker' ? 1.95 : 0.55;
        candidates.push({ score: 2.35 * b.confidence * roleBonus * boost, kind: 'store_crate', prop: looseCrate, behavior: b });
      }
    }

    // 5. Carry demonstrated object (skip if busy with profession job!)
    if (!robot.maintenanceMode && robot.type !== 'guard' && (robot.hasLearned(ACTION_TYPES.CARRY) || robot.hasLearned(ACTION_TYPES.PICK_UP)) && cdOk('carry')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.CARRY) || robot.learnedBehaviors.get(ACTION_TYPES.PICK_UP);
      const prefKind = b.objectKind || (robot.type === 'worker' ? 'crate' : 'battery');
      const targetProp = this._findKnownProp(robot, prefKind);
      if (targetProp) {
        candidates.push({ score: 1.25 * b.confidence * (robot.archetype.priorities.carry || 0.7), kind: 'carry_demo', prop: targetProp, behavior: b });
      }
    }

    // 6. Profession check: EXPLORER cycles unclaimed closed doors & scans!
    if ((robot.type === 'explorer' || robot.hasLearned(ACTION_TYPES.OPEN_DOOR) || robot.maintenanceMode) && cdOk('open_door')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.OPEN_DOOR);
      for (const d of this.facility.doors.values()) {
        if (!d.locked && !d.open && d.id !== 'DOOR_LAB' && !this._isClaimedByOther(robot, `door:${d.id}`)) {
          const dist = Math.hypot(d.x - robot.pos.x, d.z - robot.pos.z);
          if (dist < (robot.type === 'explorer' ? 16 : 8.5)) {
            const roleBonus = robot.type === 'explorer' ? 1.75 : 0.7;
            candidates.push({ score: 1.55 * (b?.confidence || 0.72) * roleBonus, kind: 'open_door', door: d, behavior: b });
            break;
          }
        }
      }
    }

    if (candidates.length > 0) {
      candidates.sort((a, b) => b.score - a.score);
      this._startTask(robot, candidates[0]);
      return;
    }

    // Follow operator mode (COMPANION by default — others stay in their own home zones!)
    if (robot.followMode && playerPos) {
      const d = robot.pos.distanceTo(playerPos);
      if (d > 4.2 && d < 32) {
        const room = this.facility.getRoomAt(playerPos.x, playerPos.z);
        if (room.id === 'lab' && this.facility.doors.get('DOOR_LAB')?.locked) {
          robot.objective = 'Waiting outside locked Research Lab';
          robot.state = 'idle';
          robot.decisionTimer = 2.0;
          return;
        }
        const safe = this.facility.getClearStandPosition(playerPos.x + (Math.random() - 0.5) * 2.2, playerPos.z + (Math.random() - 0.5) * 2.2, robot.pos.x, robot.pos.z);
        this._navigateTo(robot, safe.x, safe.z, 'Escorting Operator');
        robot.state = 'follow';
        return;
      }
      robot.state = 'idle';
      robot.objective = robot.maintenanceMode ? 'Maintenance patrol — awaiting faults' : 'Observing operator';
      robot.decisionTimer = 2.2;
      return;
    }

    // Spread-out home-zone patrol nodes (NEVER clustered together!)
    const zoneNodes = {
      worker_atrium: ['atrium_w', 'atrium_s', 'atrium_e', 'atrium_c'],
      worker_storage: ['stg_c', 'stg_w', 'stg_s', 'stg_e', 'stg_n'],
      engineer: ['rly_c', 'rly_e', 'rly_s', 'pwr_sw', 'pwr_se', 'pwr_w'],
      guard: ['sec_c', 'sec_e', 'sec_n', 'sec_s', 'corr_e2', 'corr_e'],
      explorer: ['corr_w2', 'corr_w', 'corr_mw', 'corr_c', 'corr_me', 'stg_n', 'rly_n', 'pwr_s', 'cryo_n'],
      companion: ['atrium_c', 'atrium_s', 'cryo_n'],
    }[robot.homeZone] || ['atrium_c'];

    // Prefer an unclaimed patrol waypoint so bots stay naturally spread out!
    const unclaimed = zoneNodes.filter((nid) => !this._isClaimedByOther(robot, `patrol:${nid}`));
    const pool = unclaimed.length > 0 ? unclaimed : zoneNodes;
    const pickId = pool[Math.floor(Math.random() * pool.length)];
    const node = NAV_NODE_MAP.get(pickId);
    if (node) {
      this._claim(robot, `patrol:${pickId}`);
      const safe = this.navGrid.findNearestWalkableWorld(node.x + (Math.random() - 0.5) * 1.4, node.z + (Math.random() - 0.5) * 1.4, true);
      const roleLabel = robot.type === 'worker' ? 'Logistics sweep' : robot.type === 'engineer' ? 'Grid inspection' : robot.type === 'guard' ? 'Security patrol' : robot.type === 'explorer' ? 'Mapping' : 'Monitoring';
      this._navigateTo(robot, safe.x, safe.z, `${roleLabel}: ${this.facility.getRoomAt(safe.x, safe.z).name}`);
      robot.state = 'wander';
    }
  }

  _startTask(robot, task) {
    // Low confidence realistic mistake only when NOT directly commanded by operator!
    if (!task.forced && task.behavior && task.behavior.confidence < 0.6 && Math.random() < 0.24) {
      if (task.kind === 'deliver_battery' || task.kind === 'store_crate') {
        const wrong = this.props.props.find((p) => !p.fixed && !p.heldBy && !p.socketedIn && p.kind !== task.prop.kind && robot.pos.distanceTo(p.mesh.position) < 9);
        if (wrong) {
          task.prop = wrong;
          task.isMistake = true;
        }
      }
    }

    robot.activeBehavior = task;
    robot.targetPropId = task.prop ? task.prop.id : null;
    robot.targetSocketId = task.socket ? task.socket.id : null;
    robot.targetJunctionId = task.junction ? task.junction.id : null;
    robot.targetDoorId = task.door ? task.door.id : null;

    // Exclusively claim target entities so sibling robots pick DIFFERENT jobs!
    if (task.prop) this._claim(robot, `prop:${task.prop.id}`);
    if (task.socket) this._claim(robot, `socket:${task.socket.id}`);
    if (task.junction) this._claim(robot, `junction:${task.junction.id}`);
    if (task.door) this._claim(robot, `door:${task.door.id}`);
    if (task.kind === 'defend_pylon') this._claim(robot, 'pylon_defense');

    if (task.kind === 'open_door') {
      const panel = task.door.panelPositions[0];
      const safe = this.facility.getClearStandPosition(panel.x, panel.z, robot.pos.x, robot.pos.z);
      this._navigateTo(robot, safe.x, safe.z, `Operating ${task.door.label}`);
      robot.state = 'move';
    } else if (task.kind === 'repair_junction') {
      const j = task.junction;
      this._navigateTo(robot, j.standPos.x, j.standPos.z, `Repairing ${j.label}`);
      robot.state = 'move';
    } else if (task.prop && robot.heldPropId === task.prop.id) {
      this._routeWithHeldObject(robot);
    } else if (task.prop) {
      const safe = this.facility.getClearStandPosition(task.prop.mesh.position.x, task.prop.mesh.position.z, robot.pos.x, robot.pos.z, 0.9, 1.5);
      this._navigateTo(robot, safe.x, safe.z, `Fetching ${task.prop.label}`);
      robot.state = 'move';
    }
  }

  _routeWithHeldObject(robot) {
    const task = robot.activeBehavior;
    if (!task) return;
    if (task.kind === 'deliver_battery' && task.socket) {
      const safe = this.facility.getClearStandPosition(task.socket.anchorWorld.x, task.socket.anchorWorld.z, robot.pos.x, robot.pos.z, 1.15, 1.75);
      this._navigateTo(robot, safe.x, safe.z, `Installing cell → ${task.socket.label}`);
      robot.state = 'move';
    } else if (task.kind === 'store_crate') {
      const sp = this.facility.salvagePad;
      const tx = sp.x + (Math.random() - 0.5) * 1.1;
      const tz = sp.z + (Math.random() - 0.5) * 0.8;
      this._navigateTo(robot, tx, tz, 'Hauling crate → Salvage Pad');
      robot.state = 'move';
    } else if (task.kind === 'defend_pylon') {
      this._navigateTo(robot, this.facility.arcPylon.pos.x, this.facility.arcPylon.pos.z + 5.2, 'Engaging Arc Pylon #4');
      robot.state = 'move';
    } else {
      const dropTargets = [{ x: -2.8, z: 6.2 }, { x: 2.8, z: 2.2 }, { x: -18.5, z: 4.5 }];
      const dt = dropTargets[Math.floor(Math.random() * dropTargets.length)];
      this._navigateTo(robot, dt.x, dt.z, 'Relocating object');
      robot.state = 'move';
    }
  }

  _buildAvoidSet(robot) {
    const set = new Set();
    for (const [id, exp] of robot.avoidNodes.entries()) {
      if (this.time < exp) set.add(id);
      else robot.avoidNodes.delete(id);
    }
    return set;
  }

  _navigateTo(robot, gx, gz, label) {
    const canOpen = robot.hasLearned(ACTION_TYPES.OPEN_DOOR) || robot.type === 'engineer' || robot.type === 'companion' || robot.maintenanceMode || robot.emergencyMode;
    const safe = this.navGrid.findNearestWalkableWorld(gx, gz, canOpen);
    robot.path = this.navGrid.findPath(robot.pos.x, robot.pos.z, safe.x, safe.z, canOpen);
    robot.targetPos = { x: safe.x, z: safe.z };
    robot.objective = label;
    robot.stuckDuration = 0;
    robot.stuckStage = 0;
    robot.yieldTimer = 0;
    robot.lastCheckPos.copy(robot.pos);
  }

  _executeArrival(robot) {
    const task = robot.activeBehavior;
    if (!task) {
      robot.state = 'idle';
      robot.decisionTimer = 1.4;
      return;
    }

    if (task.kind === 'open_door') {
      const door = this.facility.doors.get(task.door.id);
      if (door && !door.locked && !door.open) {
        this.facility.setDoorOpen(door.id, true);
        this.sound?.playDoor(true);
        this._recordAttempt(robot, task.behavior, true, `Opened ${door.label}`);
        this.broadcastAction({
          actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
          actionType: ACTION_TYPES.OPEN_DOOR, objectId: null, objectKind: 'door',
          position: robot.pos.clone(), success: true,
        });
      }
      robot.activeBehavior = null;
      this._releaseClaims(robot);
      robot.behaviorCooldowns.set('open_door', this.time + 12);
      robot.state = 'idle';
      robot.decisionTimer = 1.6;
      return;
    }

    if (task.kind === 'repair_junction') {
      robot.state = 'act';
      robot.actTimer = 2.2 / robot.getWorkSpeedMultiplier();
      robot.mood = 'busy';
      robot.objective = `Welding ${task.junction.label}`;
      return;
    }

    if (task.prop && !robot.heldPropId) {
      const prop = this.props.getProp(task.prop.id);
      if (!prop || prop.heldBy || prop.socketedIn) {
        robot.skipProps.set(task.prop.id, this.time + 15);
        this._recordAttempt(robot, task.behavior, false, `Target missing: ${task.prop.label} — searching alternate`);
        robot.mood = 'confused';
        robot.moodTimer = 1.8;
        robot.activeBehavior = null;
        robot.behaviorCooldowns.set(task.behavior?.actionType || 'carry', this.time + 4);
        robot.state = 'confused';
        robot.actTimer = 1.1;
        return;
      }
      prop.heldBy = robot.id;
      prop.lastMovedBy = robot.id;
      prop.vx = 0; prop.vy = 0; prop.vz = 0;
      robot.heldPropId = prop.id;
      this.sound?.playPickup();
      robot.recordEpisode({ kind: 'action', actionType: ACTION_TYPES.PICK_UP, summary: `Picked up ${prop.label}`, success: true });
      this.broadcastAction({
        actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
        actionType: ACTION_TYPES.PICK_UP, objectId: prop.id, objectKind: prop.kind, objectLabel: prop.label,
        position: robot.pos.clone(), success: true,
      });
      this._routeWithHeldObject(robot);
      return;
    }

    if (robot.heldPropId) {
      const prop = this.props.getProp(robot.heldPropId);
      if (!prop) {
        robot.heldPropId = null;
        robot.activeBehavior = null;
        robot.state = 'idle';
        return;
      }

      if (task.kind === 'deliver_battery' && task.socket) {
        const sock = this.facility.sockets.get(task.socket.id);
        if (sock && !sock.powered && prop.kind === 'battery' && prop.charged && !task.isMistake) {
          prop.heldBy = null;
          robot.heldPropId = null;
          this.callbacks.onRobotInsertBattery?.(robot, prop, sock);
          this._recordAttempt(robot, task.behavior, true, `Installed ${prop.label} → ${sock.label}`);
          this.broadcastAction({
            actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
            actionType: ACTION_TYPES.INSERT_BATTERY, objectId: prop.id, objectKind: 'battery', objectLabel: prop.label,
            targetId: sock.id, targetKind: 'socket', position: robot.pos.clone(), success: true,
          });
          robot.behaviorCooldowns.set('insert_battery', this.time + 5);
        } else {
          this._dropHeld(robot, prop);
          this._recordAttempt(robot, task.behavior, false, task.isMistake ? `Mistake: brought ${prop.label} instead of cell!` : 'Socket occupied');
          robot.mood = 'confused';
          robot.moodTimer = 2.0;
          robot.behaviorCooldowns.set('insert_battery', this.time + 8);
          robot.state = 'confused';
          robot.actTimer = 1.4;
          robot.activeBehavior = null;
          return;
        }
      } else if (task.kind === 'store_crate') {
        this._dropHeld(robot, prop);
        const sp = this.facility.salvagePad;
        const ok = prop.kind === 'crate' && Math.abs(prop.mesh.position.x - sp.x) < 2.6 && Math.abs(prop.mesh.position.z - sp.z) < 2.2;
        this._recordAttempt(robot, task.behavior, ok, ok ? `Shelved ${prop.label} on Salvage Pad` : `Dropped ${prop.label} short of pad`);
        if (ok) {
          this.callbacks.onRobotStoreCrate?.(robot, prop);
          this.broadcastAction({
            actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
            actionType: ACTION_TYPES.STORE_CRATE, objectId: prop.id, objectKind: prop.kind, objectLabel: prop.label,
            position: robot.pos.clone(), success: true,
          });
        }
        robot.behaviorCooldowns.set('store_crate', this.time + 8);
      } else if (task.kind === 'defend_pylon') {
        const target = this.facility.arcPylon.pos;
        const dir = new THREE.Vector3().subVectors(target, prop.mesh.position);
        dir.y += 1.4;
        dir.normalize();
        prop.heldBy = null;
        robot.heldPropId = null;
        prop.vx = dir.x * 11.4;
        prop.vy = dir.y * 5.6 + 2.4;
        prop.vz = dir.z * 11.4;
        prop.spinX = 4.2;
        prop.spinY = 2.0;
        prop.grounded = false;
        this.sound?.playDrop(true, 0.8);
        this._recordAttempt(robot, task.behavior, true, `Hurled ${prop.label} at Arc Pylon #4!`);
        this.broadcastAction({
          actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
          actionType: ACTION_TYPES.DEFEND_THREAT, objectId: prop.id, objectKind: prop.kind, objectLabel: prop.label,
          position: robot.pos.clone(), success: true,
        });
        robot.behaviorCooldowns.set('defend_threat', this.time + 5.5);
      } else {
        this._dropHeld(robot, prop);
        this._recordAttempt(robot, task.behavior, true, `Relocated ${prop.label}`);
        robot.behaviorCooldowns.set('carry', this.time + 14);
      }

      robot.activeBehavior = null;
      this._releaseClaims(robot);
      robot.state = 'idle';
      robot.decisionTimer = robot.maintenanceMode ? 0.9 : 2.0;
    }
  }

  _dropHeld(robot, prop) {
    prop.heldBy = null;
    robot.heldPropId = null;
    const fx = Math.sin(robot.rotY) * 0.9;
    const fz = Math.cos(robot.rotY) * 0.9;
    prop.mesh.position.set(robot.pos.x + fx, 0.35, robot.pos.z + fz);
    prop.vx = fx * 0.55;
    prop.vy = 0.2;
    prop.vz = fz * 0.55;
    prop.grounded = false;
    this.sound?.playDrop(prop.kind === 'crate', 0.55);
  }

  _recordAttempt(robot, behavior, success, summary) {
    if (behavior) {
      behavior.attempts += 1;
      behavior.lastUsed = Date.now();
      if (success) {
        behavior.successes += 1;
        behavior.confidence = Math.min(0.99, behavior.confidence + 0.08);
        behavior.mastery = Math.min(1.0, behavior.mastery + 0.12);
      } else {
        behavior.failures += 1;
        behavior.confidence = Math.max(0.28, behavior.confidence - 0.05);
      }
    }
    robot.recordEpisode({ kind: 'action', actionType: behavior?.actionType || 'unknown', summary, success });
    robot.statusFlashColor = success ? 0x5ff0c8 : 0xe8823c;
    robot.statusFlashTimer = 1.6;
    robot.mood = success ? 'happy' : 'confused';
    robot.moodTimer = 2.0;
    this.sound?.playRobotChirp(robot.type, success ? 'happy' : 'confused', 0.7);
    if (success) this.callbacks.onAutonomousSuccess?.(robot, behavior, summary);
  }

  // Clean A* path recovery (ZERO reversing or flip-flop whisker oscillation!)
  _runStuckRecovery(r, dt) {
    r.stuckSampleTimer += dt;
    if (r.stuckSampleTimer < 0.55) return false;
    const sampleDt = r.stuckSampleTimer;
    r.stuckSampleTimer = 0;

    const moved = r.pos.distanceTo(r.lastCheckPos);
    r.lastCheckPos.copy(r.pos);

    if (moved >= 0.18) {
      r.stuckDuration = Math.max(0, r.stuckDuration - sampleDt * 1.5);
      if (r.stuckDuration < 0.1) r.stuckStage = 0;
      return false;
    }

    r.stuckDuration += sampleDt;

    // Stage 1: Re-run exact A* directly from current world cell to goal!
    if (r.stuckDuration > 1.35 && r.stuckStage < 1) {
      r.stuckStage = 1;
      if (r.targetPos) {
        const canOpen = r.hasLearned(ACTION_TYPES.OPEN_DOOR) || r.type === 'engineer' || r.type === 'companion' || r.maintenanceMode || r.emergencyMode;
        r.path = this.navGrid.findPath(r.pos.x, r.pos.z, r.targetPos.x, r.targetPos.z, canOpen);
      }
      return false;
    }

    // Stage 2: Still trapped on a tight geometry lip — snap cleanly to nearest truly walkable grid cell & continue!
    if (r.stuckDuration > 2.8) {
      const safe = this.navGrid.findNearestWalkableWorld(r.pos.x, r.pos.z, true);
      r.pos.x = safe.x;
      r.pos.z = safe.z;
      r.recoveryCount += 1;
      const roomName = this.facility.getRoomAt(safe.x, safe.z).name;
      if (!r.obstacleMemory.includes(roomName)) {
        r.obstacleMemory.push(roomName);
        if (r.obstacleMemory.length > 6) r.obstacleMemory.shift();
      }
      r.recordEpisode({ kind: 'system', actionType: 'recovery', summary: `A* cell recovery in ${roomName} — resumed route`, success: true });
      if (r.targetPos) {
        const canOpen = r.hasLearned(ACTION_TYPES.OPEN_DOOR) || r.type === 'engineer' || r.type === 'companion' || r.maintenanceMode || r.emergencyMode;
        r.path = this.navGrid.findPath(r.pos.x, r.pos.z, r.targetPos.x, r.targetPos.z, canOpen);
      } else {
        r.path = [];
        r.state = 'idle';
      }
      r.stuckDuration = 0;
      r.stuckStage = 0;
      return true;
    }
    return false;
  }

  update(dt, playerPos) {
    this.time += dt;
    for (const r of this.robots) {
      const distPlayer = playerPos ? r.pos.distanceTo(playerPos) : 10;
      const tickInterval = distPlayer < 16 ? 0.0 : distPlayer < 32 ? 0.06 : 0.16;

      r.aiTickAccum += dt;
      if (r.observingActor) {
        r.observingActor.timer -= dt;
        r.observingActor.progress = Math.max(0, r.observingActor.timer / 3.4);
        if (r.observingActor.timer <= 0) r.observingActor = null;
      }
      if (r.moodTimer > 0) {
        r.moodTimer -= dt;
        if (r.moodTimer <= 0) r.mood = r.state === 'move' ? 'busy' : 'idle';
      }
      if (r.statusFlashTimer > 0) r.statusFlashTimer -= dt;
      if (r.socialSyncCooldown > 0) r.socialSyncCooldown -= dt;

      if (r.aiTickAccum >= tickInterval) {
        const adt = r.aiTickAccum;
        r.aiTickAccum = 0;
        this._updateLogic(r, adt, playerPos);
      }
      this._updateAnimation(r, dt, playerPos);
    }
  }

  _updateLogic(r, dt, playerPos) {
    if (Math.random() < dt * 1.4) this._scanVisibleEnvironment(r);

    if (r.shutdownAmount > 0.05) {
      r.speed = 0;
      return;
    }

    // Broken / malfunctioned robots CANNOT execute tasks or help emergencies until repaired!
    if (r.damaged) {
      r.speed = 0;
      r.sparkCooldown -= dt;
      if (r.sparkCooldown <= 0) {
        r.sparkCooldown = 0.75 + Math.random() * 1.1;
        this.particles.emitSparks(r.pos.clone().setY(1.05), 5, 0xff8c3a, 2.8);
      }
      return;
    }

    if (r.state === 'act') {
      r.actTimer -= dt;
      if (r.emergencyMode && r.activeBehavior?.kind === 'emergency_rush') {
        r.emergencyStabilizing = true;
        r.speed = 0;
        r.objective = `STABILIZING ${r.activeBehavior.failure.label}`;
        // Face the failure point & shower welding repair sparks!
        const fp = r.activeBehavior.failure.pos;
        r.rotY += (Math.atan2(fp.x - r.pos.x, fp.z - r.pos.z) - r.rotY) * Math.min(1, dt * 6);
        if (Math.random() < dt * 7) {
          this.particles.emitSparks(new THREE.Vector3(fp.x, 1.15, fp.z), 3, Math.random() > 0.3 ? 0x62f0ff : 0xffad4a, 2.8);
        }
        return;
      }
      const targetJ = r.activeBehavior?.junction;
      if (targetJ && Math.random() < dt * 6) {
        this.particles.emitSparks(targetJ.sparkEm.pos, 3, 0x78e8ff, 2.3);
      }
      if (r.actTimer <= 0 && r.activeBehavior?.kind === 'repair_junction' && targetJ) {
        this.callbacks.onRobotRepairJunction?.(r, targetJ);
        this._recordAttempt(r, r.activeBehavior.behavior, true, `Repaired ${targetJ.label}`);
        this.broadcastAction({
          actorId: r.id, actorKind: 'robot', actorLabel: r.name,
          actionType: ACTION_TYPES.REPAIR_MACHINE, objectId: null, objectKind: 'junction',
          targetId: targetJ.id, position: r.pos.clone(), success: true,
        });
        r.activeBehavior = null;
        this._releaseClaims(r);
        r.behaviorCooldowns.set('repair_machine', this.time + 6);
        r.state = 'idle';
        r.decisionTimer = r.maintenanceMode ? 0.8 : 1.8;
      }
      r.speed = 0;
      return;
    }

    if (r.state === 'confused') {
      r.actTimer -= dt;
      r.speed = 0;
      if (r.actTimer <= 0) {
        this._releaseClaims(r);
        r.state = 'idle';
        r.decisionTimer = 1.2;
      }
      return;
    }

    if (r.state === 'move' || r.state === 'wander' || r.state === 'follow') {
      if (r.path.length === 0) {
        r.speed = 0;
        if (r.state === 'move') this._executeArrival(r);
        else {
          r.state = 'idle';
          r.decisionTimer = 2.0 + Math.random() * 2.0;
        }
        return;
      }

      const wp = r.path[0];
      if (wp.doorId) {
        const door = this.facility.doors.get(wp.doorId);
        if (door && !door.open) {
          const dDoor = Math.hypot(door.x - r.pos.x, door.z - r.pos.z);
          if (dDoor < 2.8) {
            if (!door.locked && (r.hasLearned(ACTION_TYPES.OPEN_DOOR) || r.type === 'engineer' || r.type === 'companion' || r.maintenanceMode)) {
              this.facility.setDoorOpen(door.id, true);
              this.sound?.playDoor(true);
              r.recordEpisode({ kind: 'action', actionType: ACTION_TYPES.OPEN_DOOR, summary: `Opened ${door.label}`, success: true });
            } else {
              r.path = [];
              r.mood = 'confused';
              r.moodTimer = 1.8;
              r.objective = door.locked ? `${door.label} sealed (needs Keycard)` : `Blocked by ${door.label}`;
              r.state = 'confused';
              r.actTimer = 1.3;
              return;
            }
          }
        }
      }

      const dx = wp.x - r.pos.x;
      const dz = wp.z - r.pos.z;
      const dist = Math.hypot(dx, dz);
      const arriveR = r.path.length === 1 ? (r.emergencyMode ? 2.0 : 1.15) : 0.48;
      if (dist < arriveR) {
        r.path.shift();
        r.stuckDuration = 0;
        if (r.path.length === 0 && r.emergencyMode && r.activeBehavior?.kind === 'emergency_rush') {
          r.state = 'act';
          r.actTimer = 999;
          r.emergencyStabilizing = true;
          r.objective = `STABILIZING ${r.activeBehavior.failure.label}`;
          this.sound?.playRobotChirp(r.type, 'alert', 0.75);
        }
        return;
      }

      // Pure-pursuit heading directly toward the smoothed A* waypoint (zero back-and-forth!)
      const targetYaw = Math.atan2(dx, dz);
      let diff = targetYaw - r.rotY;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      r.rotY += Math.sign(diff) * Math.min(Math.abs(diff), r.archetype.turnSpeed * (r.emergencyMode ? 2.0 : 1.7) * dt);

      // Clean doorway traffic yield instead of bouncing off peers into walls!
      if (r.yieldTimer > 0) {
        r.yieldTimer -= dt;
        r.speed = 0;
        return;
      }
      const fwdX = dx / Math.max(0.01, dist);
      const fwdZ = dz / Math.max(0.01, dist);
      for (const peer of this.robots) {
        if (peer.id === r.id || peer.damaged) continue;
        const pdx = peer.pos.x - r.pos.x;
        const pdz = peer.pos.z - r.pos.z;
        const pd = Math.hypot(pdx, pdz);
        if (pd > 0.01 && pd < 1.35) {
          const aheadDot = (pdx * fwdX + pdz * fwdZ) / pd;
          // Lower-ID unit yields briefly so head-on doorway traffic flows smoothly!
          if (aheadDot > 0.65 && r.id < peer.id) {
            r.yieldTimer = 0.45;
            r.speed = 0;
            return;
          }
        }
      }

      // Smoothly move along exact A* vector toward waypoint (slow down only on sharp turns)
      const turnScale = Math.abs(diff) > 1.1 ? 0.35 : Math.abs(diff) > 0.55 ? 0.72 : 1.0;
      const moveSpeed = r.archetype.speed * r.getSpeedMultiplier() * turnScale * (r.emergencyMode ? 1.38 : r.heldPropId ? 0.88 : 1.0);
      const nx = r.pos.x + fwdX * moveSpeed * dt;
      const nz = r.pos.z + fwdZ * moveSpeed * dt;
      const hit = this.facility.resolveHorizontalCircle(nx, 0.9, nz, 0.46);
      r.pos.x = hit.x;
      r.pos.z = hit.z;
      r.speed = moveSpeed;

      this._runStuckRecovery(r, dt);
      return;
    }

    r.speed = 0;
    r.decisionTimer -= dt;
    if (r.decisionTimer <= 0) {
      r.decisionTimer = r.maintenanceMode ? 1.4 : 2.5 + Math.random() * 1.8;
      this._chooseNextTask(r, playerPos);
    }
  }

  _updateAnimation(r, dt, playerPos) {
    r.animPhase += dt * (r.speed > 0.2 ? 6.8 : 2.1);
    const m = r.model;
    m.root.rotation.y = r.rotY;

    let lookX = null; let lookY = 1.4; let lookZ = null;
    if (r.observingActor && r.hasLookTarget) {
      lookX = r.lookTarget.x; lookY = r.lookTarget.y; lookZ = r.lookTarget.z;
    } else if (playerPos && r.pos.distanceTo(playerPos) < 8.5) {
      lookX = playerPos.x; lookY = playerPos.y + 1.55; lookZ = playerPos.z;
    } else if (r.path.length > 0) {
      lookX = r.path[0].x; lookY = m.visorHeight; lookZ = r.path[0].z;
    }

    let desiredYaw = 0;
    let desiredPitch = 0;
    if (lookX !== null) {
      const worldYaw = Math.atan2(lookX - r.pos.x, lookZ - r.pos.z);
      let rel = worldYaw - r.rotY;
      while (rel > Math.PI) rel -= Math.PI * 2;
      while (rel < -Math.PI) rel += Math.PI * 2;
      desiredYaw = Math.max(-0.95, Math.min(0.95, rel));
      const d = Math.hypot(lookX - r.pos.x, lookZ - r.pos.z);
      desiredPitch = Math.max(-0.35, Math.min(0.35, -Math.atan2(lookY - m.visorHeight, Math.max(0.5, d))));
    }
    if (r.state === 'confused') desiredYaw = Math.sin(r.animPhase * 1.4) * 0.55;
    r.headYaw += (desiredYaw - r.headYaw) * Math.min(1, dt * 5.0);
    r.headPitch += (desiredPitch - r.headPitch) * Math.min(1, dt * 4.5);
    m.head.rotation.y = r.headYaw;
    m.head.rotation.x = r.headPitch;

    const walkAmt = Math.min(1, r.speed / 2.2);
    if (m.leftLeg && m.rightLeg) {
      m.leftLeg.rotation.x = Math.sin(r.animPhase) * 0.45 * walkAmt;
      m.rightLeg.rotation.x = -Math.sin(r.animPhase) * 0.45 * walkAmt;
      m.body.position.y = Math.abs(Math.sin(r.animPhase)) * 0.055 * walkAmt + Math.sin(this.time * 1.8 + r.pos.x) * 0.015;
    } else if (m.hoverRing) {
      m.body.position.y = Math.sin(this.time * 3.1 + r.pos.z) * 0.065 + 0.04;
      m.hoverRing.rotation.z += dt * (1.2 + walkAmt * 3.0);
    } else {
      for (const w of m.wheels) w.rotation.x += dt * r.speed * 4.6;
      m.body.position.y = Math.sin(r.animPhase * 2) * 0.014 * walkAmt;
    }

    if (m.leftArm && m.rightArm) {
      if (r.heldPropId) {
        m.leftArm.pivot.rotation.x += (-1.15 - m.leftArm.pivot.rotation.x) * dt * 8;
        m.rightArm.pivot.rotation.x += (-1.15 - m.rightArm.pivot.rotation.x) * dt * 8;
        m.leftArm.forePivot.rotation.x += (-0.35 - m.leftArm.forePivot.rotation.x) * dt * 8;
        m.rightArm.forePivot.rotation.x += (-0.35 - m.rightArm.forePivot.rotation.x) * dt * 8;
      } else if (r.state === 'act') {
        m.rightArm.pivot.rotation.x = -1.25 + Math.sin(this.time * 14) * 0.18;
        m.leftArm.pivot.rotation.x = -0.6;
      } else if (r.mood === 'learn' || r.mood === 'happy') {
        m.leftArm.pivot.rotation.x = -0.7 + Math.sin(this.time * 9) * 0.35;
        m.rightArm.pivot.rotation.x = -0.7 - Math.sin(this.time * 9) * 0.35;
      } else {
        m.leftArm.pivot.rotation.x = -Math.sin(r.animPhase) * 0.36 * walkAmt;
        m.rightArm.pivot.rotation.x = Math.sin(r.animPhase) * 0.36 * walkAmt;
        m.leftArm.forePivot.rotation.x = -0.18;
        m.rightArm.forePivot.rotation.x = -0.18;
      }
    }

    if (m.radar) m.radar.rotation.y += dt * 1.9;
    if (m.antenna) m.antenna.rotation.z = -0.16 + Math.sin(this.time * 4.5 + r.pos.x) * 0.06;

    if (r.heldPropId) {
      const prop = this.props.getProp(r.heldPropId);
      if (prop) {
        m.carryAnchor.getWorldPosition(this._tmpA);
        prop.mesh.position.set(this._tmpA.x, this._tmpA.y - prop.halfH * 0.5, this._tmpA.z);
        prop.mesh.rotation.set(0, r.rotY, 0);
      }
    }

    if (r.shutdownAmount > 0.01 || r.damaged) {
      // Dramatic dying/malfunction slump pose!
      const s = r.damaged ? 0.62 : r.shutdownAmount;
      m.head.rotation.x += (0.58 * s - m.head.rotation.x) * dt * 3.5;
      m.head.rotation.y += (r.damaged ? Math.sin(this.time * 11) * 0.14 : 0 - m.head.rotation.y) * dt * 5;
      m.body.position.y += (-0.08 * s - m.body.position.y) * dt * 3.0;
      if (m.leftArm && m.rightArm) {
        m.leftArm.pivot.rotation.x += (0.28 * s - m.leftArm.pivot.rotation.x) * dt * 3.0;
        m.rightArm.pivot.rotation.x += (0.28 * s - m.rightArm.pivot.rotation.x) * dt * 3.0;
      }
      if (r.damaged) {
        const blink = Math.sin(this.time * 14) > 0;
        m.statusMat.color.setHex(blink ? 0xff7636 : 0x552211);
        m.statusMat.emissive.setHex(blink ? 0xff6228 : 0x220804);
        m.statusMat.emissiveIntensity = blink ? 2.2 : 0.35;
        m.opticMat.emissiveIntensity = blink ? 1.1 : 0.2;
      } else {
        const alive = Math.max(0, 1 - s);
        m.statusMat.color.setHex(alive > 0.3 ? 0xd43838 : 0x240b0b);
        m.statusMat.emissive.setHex(alive > 0.3 ? 0xd43838 : 0x160404);
        m.statusMat.emissiveIntensity = 1.4 * alive;
        m.opticMat.emissiveIntensity = 2.0 * alive;
      }
      return;
    }

    let col = r.archetype.accent;
    if (r.emergencyMode) col = Math.sin(this.time * 16) > 0 ? 0xff4242 : 0xffaa44;
    else if (r.statusFlashTimer > 0) col = r.statusFlashColor;
    else if (r.observingActor) col = 0xd8f8ff;
    else if (r.maintenanceMode) col = 0x58e0b4;
    else if (r.mood === 'confused') col = 0xd98237;
    else if (r.state === 'act') col = 0x5ff0ff;
    m.statusMat.color.setHex(col);
    m.statusMat.emissive.setHex(col);
    m.statusMat.emissiveIntensity = 1.6 + Math.sin(this.time * (r.emergencyMode ? 14 : r.observingActor ? 9 : 3.2)) * 0.4;
    m.opticMat.emissiveIntensity = 2.1;

    if (m.companionFace) {
      r.blinkTimer -= dt;
      let blink = false;
      if (r.blinkTimer <= 0) {
        blink = r.blinkTimer > -0.14;
        if (r.blinkTimer <= -0.14) r.blinkTimer = 2.6 + Math.random() * 2.5;
      }
      m.setFaceMood(r.mood, blink, this.time);
    }
  }
}
