// Genuine Observation, Memory, Sequence Learning, Social Transfer & Autonomous Decision-Making AI for MIMIC
// Every learned behavior comes strictly from observed player or peer robot actions — zero scripted fake learning!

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

function buildNavGraph() {
  const nodes = new Map();
  const adj = new Map();
  for (const n of NAV_NODES) {
    nodes.set(n.id, n);
    adj.set(n.id, []);
  }
  for (const [a, b, doorId] of NAV_EDGES) {
    const na = nodes.get(a);
    const nb = nodes.get(b);
    if (!na || !nb) continue;
    const cost = Math.hypot(nb.x - na.x, nb.z - na.z);
    adj.get(a).push({ to: b, cost, doorId: doorId || null });
    adj.get(b).push({ to: a, cost, doorId: doorId || null });
  }
  return { nodes, adj };
}

const NAV = buildNavGraph();

function nearestNavNode(x, z) {
  let best = null;
  let bestD = Infinity;
  for (const n of NAV.nodes.values()) {
    const d = Math.hypot(n.x - x, n.z - z);
    if (d < bestD) {
      bestD = d;
      best = n;
    }
  }
  return best;
}

function findPath(startX, startZ, goalX, goalZ, facility, canOpenDoors) {
  const start = nearestNavNode(startX, startZ);
  const goal = nearestNavNode(goalX, goalZ);
  if (!start || !goal) return [];
  if (start.id === goal.id) return [{ x: goalX, z: goalZ, doorId: null }];

  // Dijkstra shortest path respecting locked doors
  const dist = new Map([[start.id, 0]]);
  const prev = new Map();
  const open = new Set([start.id]);

  while (open.size > 0) {
    let cur = null;
    let curD = Infinity;
    for (const id of open) {
      const d = dist.get(id) ?? Infinity;
      if (d < curD) {
        curD = d;
        cur = id;
      }
    }
    if (cur === goal.id) break;
    open.delete(cur);

    for (const edge of NAV.adj.get(cur) || []) {
      let extra = 0;
      if (edge.doorId) {
        const door = facility.doors.get(edge.doorId);
        if (door && door.locked) continue;
        if (door && !door.open && !canOpenDoors) extra = 18; // prefers already-open paths if it doesn't know open_door
      }
      const nd = curD + edge.cost + extra;
      if (nd < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, nd);
        prev.set(edge.to, { from: cur, doorId: edge.doorId });
        open.add(edge.to);
      }
    }
  }

  if (!prev.has(goal.id)) return [];
  const waypoints = [{ x: goalX, z: goalZ, doorId: null }];
  let cur = goal.id;
  while (cur !== start.id) {
    const step = prev.get(cur);
    if (!step) break;
    const node = NAV.nodes.get(cur);
    waypoints.unshift({ x: node.x, z: node.z, doorId: step.doorId });
    cur = step.from;
  }
  return waypoints;
}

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

    // Observation & Learning state (GENUINE DATA!)
    this.observingActor = null; // { id, label, timer, progress }
    this.observationBuffer = new Map(); // actorId -> recent actions array
    this.episodicMemory = []; // last 24 observed/executed events
    this.objectMemory = new Map(); // propId -> { id, kind, x, y, z, room, lastSeen }
    this.learnedBehaviors = new Map(); // actionType -> behavior record
    this.lastObserved = null;
    this.totalDemonstrationsSeen = 0;
    this.socialSyncCooldown = 5.0;

    // Execution state machine
    this.state = 'idle'; // 'idle' | 'move' | 'act' | 'follow' | 'confused' | 'wander' | 'wait_door'
    this.objective = 'Awaiting observation';
    this.activeBehavior = null;
    this.path = [];
    this.targetPos = null;
    this.targetDoorId = null;
    this.targetPropId = null;
    this.targetSocketId = null;
    this.heldPropId = null;
    this.decisionTimer = 1.0 + Math.random() * 1.8;
    this.actTimer = 0;
    this.stuckTimer = 0;
    this.lastCheckPos = new THREE.Vector3(def.x, 0, def.z);
    this.behaviorCooldowns = new Map();
    this.aiTickAccum = Math.random() * 0.15;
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
    if (this.episodicMemory.length > 24) this.episodicMemory.length = 24;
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
      lastObserved: this.lastObserved,
      totalDemonstrationsSeen: this.totalDemonstrationsSeen,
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
    this.lastObserved = data.lastObserved || null;
    this.totalDemonstrationsSeen = data.totalDemonstrationsSeen || 0;
  }

  getOverallProgress() {
    if (this.learnedBehaviors.size === 0) return 0;
    let sum = 0;
    for (const b of this.learnedBehaviors.values()) sum += b.mastery;
    return Math.min(100, Math.round((sum / Math.max(4, this.learnedBehaviors.size)) * 100));
  }

  hasLearned(actionType) {
    return this.learnedBehaviors.has(actionType);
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
    this.lastObserved = null;
    this.totalDemonstrationsSeen = 0;
    this.objective = 'Memory wiped — awaiting observation';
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
    this.callbacks = callbacks || {}; // onLearn, onAutonomousSuccess, onRobotEvent, onToast

    this.robots = INITIAL_ROBOTS.map((def) => new RobotAgent(def, mats, scene));
    this.byId = new Map(this.robots.map((r) => [r.id, r]));
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
    this.time = 0;
  }

  resetAll(wipePositions = true) {
    for (const r of this.robots) {
      if (r.heldPropId) {
        const p = this.props.getProp(r.heldPropId);
        if (p) p.heldBy = null;
        r.heldPropId = null;
      }
      r.resetMemory();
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

  // Broadcast ANY real player or robot action into the world so observing robots learn organically!
  broadcastAction(event) {
    const actorPos = event.position;
    const isPlayer = event.actorKind === 'player';

    for (const r of this.robots) {
      if (r.id === event.actorId) continue;
      if (!this._canObservePoint(r, actorPos, isPlayer ? 1.0 : 0.9)) continue;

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

    // Facing check — relaxed when close (< 4.5m) or Companion type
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

    // Store action sequence window per actor (detects real multi-step demonstrations!)
    const buf = robot.observationBuffer.get(event.actorId) || [];
    const now = performance.now();
    const recent = buf.filter((b) => now - b.t < 20000);
    recent.push({ actionType: event.actionType, objectKind: event.objectKind, targetKind: event.targetKind, t: now });
    robot.observationBuffer.set(event.actorId, recent);

    const sequence = recent.slice(-3).map((b) => b.actionType);

    // Record episodic memory
    robot.recordEpisode({
      kind: 'observed',
      actor: event.actorLabel,
      actionType: event.actionType,
      objectKind: event.objectKind,
      summary: `Saw ${event.actorLabel} ${ACTION_LABELS[event.actionType] || event.actionType}` + (event.objectLabel ? ` (${event.objectLabel})` : ''),
      success: event.success !== false,
    });

    // Also update spatial object memory if an object was involved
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

    // Create or reinforce learned behavior!
    const existing = robot.learnedBehaviors.get(event.actionType);
    const lr = robot.archetype.learningRate;
    const isSocial = event.actorKind === 'robot';
    const gain = (isSocial ? 0.36 : 0.52) * lr;
    let newlyLearned = false;

    if (!existing) {
      newlyLearned = true;
      const initialConfidence = Math.min(0.82, 0.38 + gain);
      robot.learnedBehaviors.set(event.actionType, {
        actionType: event.actionType,
        label: ACTION_LABELS[event.actionType] || event.actionType,
        objectKind: event.objectKind || null,
        targetKind: event.targetKind || null,
        sequence,
        confidence: initialConfidence,
        mastery: Math.min(0.65, initialConfidence * 0.8),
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
      if (sequence.length > existing.sequence.length) {
        existing.sequence = sequence;
      }
      if (!existing.objectKind && event.objectKind) existing.objectKind = event.objectKind;
    }

    // Subtle audio + visual learning reaction!
    robot.statusFlashColor = newlyLearned ? 0x66ffdc : 0x83dceb;
    robot.statusFlashTimer = 1.6;
    robot.mood = newlyLearned ? 'learn' : 'watching';
    if (this.sound) {
      this.sound.playRobotChirp(robot.type, newlyLearned ? 'learn' : 'curious', 0.85);
    }

    // Trigger decision refresh quickly when learning something actionable!
    if (newlyLearned) {
      robot.decisionTimer = Math.min(robot.decisionTimer, 1.4);
      this.callbacks.onLearn?.(robot, robot.learnedBehaviors.get(event.actionType), isSocial);
    }

    // Imply PICK_UP / CARRY automatically as precursor steps when observing INSERT_BATTERY or STORE_CRATE
    if (event.actionType === ACTION_TYPES.INSERT_BATTERY && !robot.hasLearned(ACTION_TYPES.CARRY)) {
      robot.learnedBehaviors.set(ACTION_TYPES.CARRY, {
        actionType: ACTION_TYPES.CARRY,
        label: ACTION_LABELS[ACTION_TYPES.CARRY],
        objectKind: 'battery',
        targetKind: null,
        sequence: [ACTION_TYPES.PICK_UP, ACTION_TYPES.CARRY],
        confidence: Math.min(0.75, 0.36 + gain),
        mastery: 0.4,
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
      if (!this.facility.hasLineOfSight(eye, this._tmpB.set(p.mesh.position.x, p.mesh.position.y + 0.3, p.mesh.position.z))) {
        continue;
      }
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

    // Peer robot spatial memory + behavior sharing when close (< 5.2m)!
    if (robot.socialSyncCooldown <= 0) {
      for (const peer of this.robots) {
        if (peer.id === robot.id) continue;
        const d = robot.pos.distanceTo(peer.pos);
        if (d < 5.2 && this.facility.hasLineOfSight(eye, peer.getEyePosition(this._tmpB))) {
          let transferred = 0;
          // Share object locations
          for (const [oid, om] of peer.objectMemory.entries()) {
            const cur = robot.objectMemory.get(oid);
            if (!cur || om.lastSeen > cur.lastSeen) {
              robot.objectMemory.set(oid, { ...om });
              transferred++;
            }
          }
          // Share high-mastery behaviors from peer (especially Scout / Companion / Engineer!)
          let sharedBehavior = null;
          for (const [key, b] of peer.learnedBehaviors.entries()) {
            if (b.mastery >= 0.48 && !robot.learnedBehaviors.has(key)) {
              robot.learnedBehaviors.set(key, {
                ...b,
                confidence: Math.max(0.38, b.confidence * 0.72),
                mastery: Math.max(0.28, b.mastery * 0.65),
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
            robot.recordEpisode({
              kind: 'social',
              actionType: sharedBehavior.actionType,
              summary: `Synced [${sharedBehavior.label}] from ${peer.name}`,
              success: true,
            });
            this.sound?.playRobotChirp(robot.type, 'share', 0.6);
            this.callbacks.onLearn?.(robot, sharedBehavior, true);
          } else if (transferred > 0) {
            robot.socialSyncCooldown = 9.0;
          }
        }
      }
    }
  }

  _findKnownProp(robot, kind, filterFn = null) {
    // Prefer remembered props first, falling back to any nearby visible prop of matching kind
    let best = null;
    let bestScore = Infinity;
    for (const om of robot.objectMemory.values()) {
      if (om.kind !== kind) continue;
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

    // Slight fallback: if robot already learned this task, search real facility positions while roaming
    if (robot.type === 'worker' || robot.type === 'engineer' || robot.type === 'guard' || robot.type === 'companion') {
      for (const p of this.props.props) {
        if (p.kind !== kind || p.heldBy || p.socketedIn || p.fixed) continue;
        if (filterFn && !filterFn(p)) continue;
        const d = Math.hypot(p.mesh.position.x - robot.pos.x, p.mesh.position.z - robot.pos.z);
        if (d < 22 && d < bestScore) {
          bestScore = d;
          best = p;
        }
      }
    }
    return best;
  }

  _chooseNextTask(robot, playerPos) {
    // Evaluate utility of EVERY genuinely learned behavior!
    const candidates = [];
    const now = this.time;

    const cdOk = (key) => now >= (robot.behaviorCooldowns.get(key) || 0);

    // 1. Insert Battery into empty Reactor or Relay socket
    const emptySocket = Array.from(this.facility.sockets.values()).find((s) => !s.powered);
    if (emptySocket && robot.hasLearned(ACTION_TYPES.INSERT_BATTERY) && cdOk('insert_battery')) {
      const bat = robot.heldPropId
        ? this.props.getProp(robot.heldPropId)
        : this._findKnownProp(robot, 'battery', (p) => p.charged);
      if (bat && bat.kind === 'battery' && bat.charged) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.INSERT_BATTERY);
        const prio = robot.archetype.priorities.insert_battery || 1;
        candidates.push({
          score: 3.1 * b.confidence * prio,
          kind: 'deliver_battery',
          prop: bat,
          socket: emptySocket,
          behavior: b,
        });
      }
    }

    // 2. Repair Auxiliary Relay junction panel
    if (!this.facility.relayRepaired && robot.hasLearned(ACTION_TYPES.REPAIR_MACHINE) && cdOk('repair_machine')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.REPAIR_MACHINE);
      const prio = robot.archetype.priorities.repair_machine || 1;
      candidates.push({
        score: 3.0 * b.confidence * prio,
        kind: 'repair_relay',
        behavior: b,
      });
    }

    // 3. Defend / Throw ballast at active Arc Pylon!
    if (this.facility.pylonActive && robot.hasLearned(ACTION_TYPES.DEFEND_THREAT) && cdOk('defend_threat')) {
      const ammo = robot.heldPropId
        ? this.props.getProp(robot.heldPropId)
        : (this._findKnownProp(robot, 'crate') || this._findKnownProp(robot, 'scrap'));
      if (ammo) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.DEFEND_THREAT);
        const prio = robot.archetype.priorities.defend_threat || 1;
        candidates.push({
          score: 3.2 * b.confidence * prio,
          kind: 'defend_pylon',
          prop: ammo,
          behavior: b,
        });
      }
    }

    // 4. Haul crate to Salvage Drop Pad
    if (robot.hasLearned(ACTION_TYPES.STORE_CRATE) && cdOk('store_crate')) {
      const sp = this.facility.salvagePad;
      const looseCrate = this._findKnownProp(robot, 'crate', (p) => {
        return Math.abs(p.mesh.position.x - sp.x) > 1.7 || Math.abs(p.mesh.position.z - sp.z) > 1.5;
      });
      if (looseCrate) {
        const b = robot.learnedBehaviors.get(ACTION_TYPES.STORE_CRATE);
        const prio = robot.archetype.priorities.store_crate || 1;
        candidates.push({
          score: 2.0 * b.confidence * prio,
          kind: 'store_crate',
          prop: looseCrate,
          behavior: b,
        });
      }
    }

    // 5. Carry / move a visible loose prop (if player taught PICK_UP / CARRY!)
    if ((robot.hasLearned(ACTION_TYPES.CARRY) || robot.hasLearned(ACTION_TYPES.PICK_UP)) && cdOk('carry')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.CARRY) || robot.learnedBehaviors.get(ACTION_TYPES.PICK_UP);
      const prefKind = b.objectKind || (robot.type === 'worker' ? 'crate' : 'battery');
      const targetProp = this._findKnownProp(robot, prefKind);
      if (targetProp) {
        const prio = robot.archetype.priorities.carry || 0.8;
        candidates.push({
          score: 1.45 * b.confidence * prio,
          kind: 'carry_demo',
          prop: targetProp,
          behavior: b,
        });
      }
    }

    // 6. Open closed unlocked doors nearby if learned!
    if (robot.hasLearned(ACTION_TYPES.OPEN_DOOR) && cdOk('open_door')) {
      const b = robot.learnedBehaviors.get(ACTION_TYPES.OPEN_DOOR);
      for (const d of this.facility.doors.values()) {
        if (!d.locked && !d.open && d.id !== 'DOOR_LAB') {
          const dist = Math.hypot(d.x - robot.pos.x, d.z - robot.pos.z);
          if (dist < 8.5) {
            candidates.push({
              score: 1.55 * b.confidence * (robot.archetype.priorities.open_door || 1),
              kind: 'open_door',
              door: d,
              behavior: b,
            });
            break;
          }
        }
      }
    }

    // Pick highest utility candidate
    if (candidates.length > 0) {
      candidates.sort((a, b) => b.score - a.score);
      const chosen = candidates[0];
      this._startTask(robot, chosen);
      return;
    }

    // Default archetype behaviors when idle (keeps world alive & believable!)
    if (robot.type === 'companion' && playerPos) {
      const d = robot.pos.distanceTo(playerPos);
      if (d > 4.2 && d < 28) {
        const target = new THREE.Vector3(playerPos.x + (Math.random() - 0.5) * 2.2, 0, playerPos.z + (Math.random() - 0.5) * 2.2);
        this._navigateTo(robot, target.x, target.z, 'Following operator');
        robot.state = 'follow';
        return;
      }
      robot.state = 'idle';
      robot.objective = 'Observing operator';
      robot.decisionTimer = 2.0;
      return;
    }

    // Patrol / wander by room affinities
    const preferredNodes = {
      worker: ['atrium_w', 'stg_c', 'stg_e', 'atrium_c', 'stg_s'],
      engineer: ['rly_c', 'rly_w', 'rly_n', 'pwr_s', 'atrium_e'],
      guard: ['sec_s', 'sec_c', 'corr_e', 'corr_c'],
      explorer: ['corr_c', 'corr_w', 'corr_e', 'stg_c', 'rly_c', 'atrium_c', 'pwr_s', 'cryo_n'],
    }[robot.type] || ['atrium_c', 'corr_c'];

    const pickId = preferredNodes[Math.floor(Math.random() * preferredNodes.length)];
    const node = NAV.nodes.get(pickId);
    if (node) {
      const jx = node.x + (Math.random() - 0.5) * 1.4;
      const jz = node.z + (Math.random() - 0.5) * 1.4;
      this._navigateTo(robot, jx, jz, robot.type === 'explorer' ? `Scanning ${this.facility.getRoomAt(jx, jz).name}` : `Patrolling ${this.facility.getRoomAt(jx, jz).name}`);
      robot.state = 'wander';
    }
  }

  _startTask(robot, task) {
    // Realistic imperfection: if low confidence (< 0.62), robot might hesitate or grab wrong nearby prop!
    if (task.behavior && task.behavior.confidence < 0.62 && Math.random() < 0.28) {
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
    robot.targetDoorId = task.door ? task.door.id : null;

    if (task.kind === 'open_door') {
      const panel = task.door.panelPositions[0];
      this._navigateTo(robot, panel.x, panel.z, `Operating ${task.door.label}`);
      robot.state = 'move';
    } else if (task.kind === 'repair_relay') {
      this._navigateTo(robot, this.facility.relayRepair.pos.x, this.facility.relayRepair.pos.z, 'Repairing Auxiliary Relay');
      robot.state = 'move';
    } else if (task.prop && robot.heldPropId === task.prop.id) {
      this._routeWithHeldObject(robot);
    } else if (task.prop) {
      this._navigateTo(robot, task.prop.mesh.position.x, task.prop.mesh.position.z, `Fetching ${task.prop.label}`);
      robot.state = 'move';
    }
  }

  _routeWithHeldObject(robot) {
    const task = robot.activeBehavior;
    if (!task) return;
    if (task.kind === 'deliver_battery' && task.socket) {
      this._navigateTo(robot, task.socket.anchorWorld.x, task.socket.anchorWorld.z, `Installing power cell → ${task.socket.label}`);
      robot.state = 'move';
    } else if (task.kind === 'store_crate') {
      const sp = this.facility.salvagePad;
      this._navigateTo(robot, sp.x + (Math.random() - 0.5) * 1.1, sp.z + (Math.random() - 0.5) * 0.8, 'Hauling crate to Salvage Pad');
      robot.state = 'move';
    } else if (task.kind === 'defend_pylon') {
      this._navigateTo(robot, this.facility.arcPylon.pos.x, this.facility.arcPylon.pos.z + 5.2, 'Engaging Arc Pylon #4');
      robot.state = 'move';
    } else {
      // Carry demo: drop near Atrium hub or another clear room
      const dropTargets = [{ x: -2.6, z: 4.5 }, { x: 2.8, z: 2.2 }, { x: -18.5, z: 4.5 }];
      const dt = dropTargets[Math.floor(Math.random() * dropTargets.length)];
      this._navigateTo(robot, dt.x, dt.z, 'Relocating object (demonstrated)');
      robot.state = 'move';
    }
  }

  _navigateTo(robot, gx, gz, label) {
    const canOpen = robot.hasLearned(ACTION_TYPES.OPEN_DOOR) || robot.type === 'engineer' || robot.type === 'companion';
    robot.path = findPath(robot.pos.x, robot.pos.z, gx, gz, this.facility, canOpen);
    robot.targetPos = { x: gx, z: gz };
    robot.objective = label;
    robot.stuckTimer = 0;
    robot.lastCheckPos.copy(robot.pos);
  }

  _executeArrival(robot) {
    const task = robot.activeBehavior;
    if (!task) {
      robot.state = 'idle';
      robot.decisionTimer = 1.6;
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
      robot.behaviorCooldowns.set('open_door', this.time + 12);
      robot.state = 'idle';
      robot.decisionTimer = 1.8;
      return;
    }

    if (task.kind === 'repair_relay') {
      robot.state = 'act';
      robot.actTimer = 2.4;
      robot.mood = 'busy';
      robot.objective = 'Welding Relay Junction';
      return;
    }

    // If not holding prop yet -> pick it up!
    if (task.prop && !robot.heldPropId) {
      const prop = this.props.getProp(task.prop.id);
      if (!prop || prop.heldBy || prop.socketedIn) {
        this._recordAttempt(robot, task.behavior, false, `Target missing: ${task.prop.label}`);
        robot.mood = 'confused';
        robot.moodTimer = 2.2;
        robot.activeBehavior = null;
        robot.behaviorCooldowns.set(task.behavior.actionType, this.time + 8);
        robot.state = 'confused';
        robot.actTimer = 1.6;
        return;
      }
      prop.heldBy = robot.id;
      prop.lastMovedBy = robot.id;
      prop.vx = 0; prop.vy = 0; prop.vz = 0;
      robot.heldPropId = prop.id;
      this.sound?.playPickup();
      robot.recordEpisode({
        kind: 'action',
        actionType: ACTION_TYPES.PICK_UP,
        summary: `Picked up ${prop.label}`,
        success: true,
      });
      this.broadcastAction({
        actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
        actionType: ACTION_TYPES.PICK_UP, objectId: prop.id, objectKind: prop.kind, objectLabel: prop.label,
        position: robot.pos.clone(), success: true,
      });
      this._routeWithHeldObject(robot);
      return;
    }

    // Holding prop & arrived at destination!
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
          this._recordAttempt(robot, task.behavior, true, `Installed ${prop.label} into ${sock.label}`);
          this.broadcastAction({
            actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
            actionType: ACTION_TYPES.INSERT_BATTERY, objectId: prop.id, objectKind: 'battery', objectLabel: prop.label,
            targetId: sock.id, targetKind: 'socket', position: robot.pos.clone(), success: true,
          });
          robot.behaviorCooldowns.set('insert_battery', this.time + 7);
        } else {
          // Mistake / wrong object or already filled!
          this._dropHeld(robot, prop);
          this._recordAttempt(robot, task.behavior, false, task.isMistake ? `Mistake: brought ${prop.label} instead of battery!` : 'Socket unavailable');
          robot.mood = 'confused';
          robot.moodTimer = 2.5;
          robot.behaviorCooldowns.set('insert_battery', this.time + 10);
          robot.state = 'confused';
          robot.actTimer = 1.8;
          robot.activeBehavior = null;
          return;
        }
      } else if (task.kind === 'store_crate') {
        this._dropHeld(robot, prop);
        const sp = this.facility.salvagePad;
        const ok = prop.kind === 'crate' && Math.abs(prop.mesh.position.x - sp.x) < 2.2 && Math.abs(prop.mesh.position.z - sp.z) < 1.9;
        this._recordAttempt(robot, task.behavior, ok, ok ? `Shelved ${prop.label} on Salvage Pad` : `Dropped wrong item (${prop.label})`);
        if (ok) {
          this.callbacks.onRobotStoreCrate?.(robot, prop);
          this.broadcastAction({
            actorId: robot.id, actorKind: 'robot', actorLabel: robot.name,
            actionType: ACTION_TYPES.STORE_CRATE, objectId: prop.id, objectKind: prop.kind, objectLabel: prop.label,
            position: robot.pos.clone(), success: true,
          });
        }
        robot.behaviorCooldowns.set('store_crate', this.time + 14);
      } else if (task.kind === 'defend_pylon') {
        // Throw held prop toward the Arc Pylon!
        const target = this.facility.arcPylon.pos;
        const dir = new THREE.Vector3().subVectors(target, prop.mesh.position);
        dir.y += 1.4;
        dir.normalize();
        prop.heldBy = null;
        robot.heldPropId = null;
        prop.vx = dir.x * 11.2;
        prop.vy = dir.y * 5.6 + 2.4;
        prop.vz = dir.z * 11.2;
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
        robot.behaviorCooldowns.set('defend_threat', this.time + 6.5);
      } else {
        this._dropHeld(robot, prop);
        this._recordAttempt(robot, task.behavior, true, `Moved ${prop.label}`);
        robot.behaviorCooldowns.set('carry', this.time + 16);
      }

      robot.activeBehavior = null;
      robot.state = 'idle';
      robot.decisionTimer = 2.2;
    }
  }

  _dropHeld(robot, prop) {
    prop.heldBy = null;
    robot.heldPropId = null;
    const fx = Math.sin(robot.rotY) * 0.9;
    const fz = Math.cos(robot.rotY) * 0.9;
    prop.mesh.position.set(robot.pos.x + fx, 0.35, robot.pos.z + fz);
    prop.vx = fx * 0.6;
    prop.vy = 0.2;
    prop.vz = fz * 0.6;
    prop.grounded = false;
    this.sound?.playDrop(prop.kind === 'crate', 0.6);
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
        behavior.confidence = Math.max(0.28, behavior.confidence - 0.06);
      }
    }
    robot.recordEpisode({
      kind: 'action',
      actionType: behavior?.actionType || 'unknown',
      summary,
      success,
    });
    robot.statusFlashColor = success ? 0x5ff0c8 : 0xe8823c;
    robot.statusFlashTimer = 1.6;
    robot.mood = success ? 'happy' : 'confused';
    robot.moodTimer = 2.2;
    this.sound?.playRobotChirp(robot.type, success ? 'happy' : 'confused', 0.7);
    if (success) {
      this.callbacks.onAutonomousSuccess?.(robot, behavior, summary);
    }
  }

  update(dt, playerPos) {
    this.time += dt;

    for (const r of this.robots) {
      // Distance-based AI throttling for silky desktop performance
      const distPlayer = playerPos ? r.pos.distanceTo(playerPos) : 10;
      const tickInterval = distPlayer < 16 ? 0.0 : distPlayer < 32 ? 0.08 : 0.2;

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

      // Smooth visual / procedural animation every frame
      this._updateAnimation(r, dt, playerPos);
    }
  }

  _updateLogic(r, dt, playerPos) {
    // Periodic vision scan (every ~0.8s)
    if (Math.random() < dt * 1.4) {
      this._scanVisibleEnvironment(r);
    }

    if (r.state === 'act') {
      r.actTimer -= dt;
      if (Math.random() < dt * 5) {
        this.particles.emitSparks(this.facility.relayRepair.pos, 3, 0x78e8ff, 2.2);
      }
      if (r.actTimer <= 0 && r.activeBehavior?.kind === 'repair_relay') {
        this.callbacks.onRobotRepairRelay?.(r);
        this._recordAttempt(r, r.activeBehavior.behavior, true, 'Repaired Auxiliary Relay Junction');
        r.activeBehavior = null;
        r.behaviorCooldowns.set('repair_machine', this.time + 20);
        r.state = 'idle';
        r.decisionTimer = 2.0;
      }
      r.speed = 0;
      return;
    }

    if (r.state === 'confused') {
      r.actTimer -= dt;
      r.speed = 0;
      if (r.actTimer <= 0) {
        r.state = 'idle';
        r.decisionTimer = 1.5;
      }
      return;
    }

    if (r.state === 'move' || r.state === 'wander' || r.state === 'follow') {
      if (r.path.length === 0) {
        r.speed = 0;
        if (r.state === 'move') this._executeArrival(r);
        else {
          r.state = 'idle';
          r.decisionTimer = 2.2 + Math.random() * 2.5;
        }
        return;
      }

      const wp = r.path[0];
      // Check if waypoint requires opening a door ahead!
      if (wp.doorId) {
        const door = this.facility.doors.get(wp.doorId);
        if (door && !door.open) {
          const dDoor = Math.hypot(door.x - r.pos.x, door.z - r.pos.z);
          if (dDoor < 2.6) {
            if (!door.locked && (r.hasLearned(ACTION_TYPES.OPEN_DOOR) || r.type === 'engineer' || r.type === 'companion')) {
              this.facility.setDoorOpen(door.id, true);
              this.sound?.playDoor(true);
              r.recordEpisode({ kind: 'action', actionType: ACTION_TYPES.OPEN_DOOR, summary: `Opened ${door.label}`, success: true });
            } else {
              // Blocked by closed door — pause confused & re-plan!
              r.path = [];
              r.mood = 'confused';
              r.moodTimer = 2.0;
              r.objective = `Blocked by ${door.label}`;
              r.state = 'confused';
              r.actTimer = 1.4;
              return;
            }
          }
        }
      }

      const dx = wp.x - r.pos.x;
      const dz = wp.z - r.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < (r.path.length === 1 ? 1.15 : 0.7)) {
        r.path.shift();
        return;
      }

      // Smooth turn toward waypoint
      const targetYaw = Math.atan2(dx, dz);
      let diff = targetYaw - r.rotY;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      r.rotY += Math.sign(diff) * Math.min(Math.abs(diff), r.archetype.turnSpeed * dt);

      // Gentle obstacle avoidance separation from peer robots
      let sepX = 0; let sepZ = 0;
      for (const peer of this.robots) {
        if (peer.id === r.id) continue;
        const pdx = r.pos.x - peer.pos.x;
        const pdz = r.pos.z - peer.pos.z;
        const pd = Math.hypot(pdx, pdz);
        if (pd > 0.01 && pd < 1.35) {
          sepX += (pdx / pd) * (1.35 - pd) * 1.4;
          sepZ += (pdz / pd) * (1.35 - pd) * 1.4;
        }
      }

      const moveSpeed = r.archetype.speed * (r.heldPropId ? 0.85 : 1.0);
      const nx = r.pos.x + (Math.sin(r.rotY) * moveSpeed + sepX) * dt;
      const nz = r.pos.z + (Math.cos(r.rotY) * moveSpeed + sepZ) * dt;
      const hit = this.facility.resolveHorizontalCircle(nx, 0.9, nz, 0.52);
      r.pos.x = hit.x;
      r.pos.z = hit.z;
      r.speed = moveSpeed;

      // Keep stuck detector healthy
      r.stuckTimer += dt;
      if (r.stuckTimer > 2.8) {
        const moved = r.pos.distanceTo(r.lastCheckPos);
        if (moved < 0.35) {
          r.path = [];
          r.state = 'confused';
          r.actTimer = 1.1;
          r.mood = 'confused';
          r.moodTimer = 1.6;
          r.objective = 'Path obstructed — recalculating';
        }
        r.stuckTimer = 0;
        r.lastCheckPos.copy(r.pos);
      }

      // Interrupt wander if player is close and watching? Just turn head naturally (handled in animation!)
      return;
    }

    // Idle state — make decisions
    r.speed = 0;
    r.decisionTimer -= dt;
    if (r.decisionTimer <= 0) {
      r.decisionTimer = 2.6 + Math.random() * 2.0;
      this._chooseNextTask(r, playerPos);
    }
  }

  _updateAnimation(r, dt, playerPos) {
    r.animPhase += dt * (r.speed > 0.2 ? 6.8 : 2.1);
    const m = r.model;
    m.root.rotation.y = r.rotY;

    // Head tracking (observing actor > nearby player > waypoint)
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
    if (r.state === 'confused') {
      desiredYaw = Math.sin(r.animPhase * 1.4) * 0.55;
    }
    r.headYaw += (desiredYaw - r.headYaw) * Math.min(1, dt * 5.0);
    r.headPitch += (desiredPitch - r.headPitch) * Math.min(1, dt * 4.5);
    m.head.rotation.y = r.headYaw;
    m.head.rotation.x = r.headPitch;

    // Legs / Wheels / Hover bounce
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

    // Arms (holding object vs repairing vs learning wave vs walking swing)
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

    // Radar dish & antenna spin (Explorer)
    if (m.radar) m.radar.rotation.y += dt * 1.9;
    if (m.antenna) m.antenna.rotation.z = -0.16 + Math.sin(this.time * 4.5 + r.pos.x) * 0.06;

    // Position held prop physically between robot's gripper claws!
    if (r.heldPropId) {
      const prop = this.props.getProp(r.heldPropId);
      if (prop) {
        m.carryAnchor.getWorldPosition(this._tmpA);
        prop.mesh.position.set(this._tmpA.x, this._tmpA.y - prop.halfH * 0.5, this._tmpA.z);
        prop.mesh.rotation.set(0, r.rotY, 0);
      }
    }

    // Status LED & Companion expressive OLED face
    let col = r.archetype.accent;
    if (r.statusFlashTimer > 0) col = r.statusFlashColor;
    else if (r.observingActor) col = 0xd8f8ff;
    else if (r.mood === 'confused') col = 0xd98237;
    else if (r.state === 'act') col = 0x5ff0ff;
    m.statusMat.color.setHex(col);
    m.statusMat.emissive.setHex(col);
    m.statusMat.emissiveIntensity = 1.6 + Math.sin(this.time * (r.observingActor ? 9 : 3.2)) * 0.4;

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
