// Core MIMIC game orchestrator combining Three.js rendering, post-processing, facility, physics, AI, audio, persistence, and UI

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { ACTION_TYPES, PLAYER_CONFIG, STORY_LOGS, PALETTE } from './constants.js';
import { createMaterialLibrary } from './textures.js';
import { SoundEngine } from './audio.js';
import { ParticleSystem } from './particles.js';
import { Facility } from './facility.js';
import { PropManager } from './objects.js';
import { RobotAISystem } from './ai.js';
import { PlayerController } from './player.js';
import { UIManager } from './ui.js';
import {
  clearGameState,
  hasSavedGame,
  loadGameState,
  loadSettings,
  saveGameState,
  saveSettings,
} from './storage.js';

export class MimicGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.settings = loadSettings();
    this.mode = 'main'; // 'main' | 'play' | 'pause' | 'inspect' | 'log' | 'settings'
    this.completedObjectives = new Set();
    this.logsRead = new Set();
    this.lastTime = performance.now();
    this.autoSaveTimer = 18;
    this.titleCamAngle = 0;
    this.currentTarget = null;
    this.inspectedRobotId = null;

    this._raycaster = new THREE.Raycaster();
    this._centerNDC = new THREE.Vector2(0, 0);
    this._tmpVec = new THREE.Vector3();
    this._tmpLook = new THREE.Vector3();

    this._initThree();
    this._initSystems();
    this._bindInputs();
    this.ui.applySettingsUI(this.settings);
    this.ui.setMode('main', hasSavedGame());

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(PALETTE.deepVoid);
    this.scene.fog = new THREE.FogExp2(0x11171e, 0.024);

    this.camera = new THREE.PerspectiveCamera(this.settings.fov, window.innerWidth / window.innerHeight, 0.1, 110);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: this.settings.quality !== 'low',
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.settings.quality === 'high' ? 1.75 : 1.15));
    this.renderer.shadowMap.enabled = this.settings.quality !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    // Restrained cinematic UnrealBloom post-processing
    try {
      this.composer = new EffectComposer(this.renderer);
      this.renderPass = new RenderPass(this.scene, this.camera);
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.34, // subtle strength — crisp industrial highlights, never garish!
        0.48,
        0.78
      );
      this.bloomPass.enabled = Boolean(this.settings.bloom);
      this.outputPass = new OutputPass();
      this.composer.addPass(this.renderPass);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(this.outputPass);
    } catch (err) {
      console.warn('MIMIC: Post-processing fallback to direct renderer', err);
      this.composer = null;
    }

    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer?.setSize(w, h);
    });
  }

  _initSystems() {
    this.mats = createMaterialLibrary();
    this.sound = new SoundEngine(this.settings.volume);
    this.particles = new ParticleSystem(this.scene);
    this.facility = new Facility(this.scene, this.mats, this.particles);
    this.props = new PropManager(this.scene, this.mats, this.facility);
    this.player = new PlayerController(this.camera, this.facility, this.sound);
    this.player.mouseSensitivity = this.settings.mouseSensitivity;
    this.player.headBobEnabled = this.settings.headBob;

    this.ai = new RobotAISystem(this.scene, this.mats, this.facility, this.props, this.sound, this.particles, {
      onLearn: (robot, behavior, isSocial) => {
        this.completedObjectives.add('teach_robot');
        this.ui.showToast(
          isSocial ? `${robot.name.toUpperCase()} SYNCED MEMORY` : `${robot.name.toUpperCase()} LEARNED`,
          `${behavior.label} (${Math.round(behavior.confidence * 100)}% confidence)${isSocial ? ` ← ${behavior.source}` : ''}`,
          isSocial ? 'blue' : 'cyan'
        );
      },
      onAutonomousSuccess: (robot, behavior, summary) => {
        this.completedObjectives.add('robot_assist');
        this.ui.showToast(`${robot.name.toUpperCase()} ACTED AUTONOMOUSLY`, summary, 'green');
      },
      onRobotInsertBattery: (robot, prop, sock) => {
        this._seatBatteryInSocket(prop, sock, robot.name);
      },
      onRobotRepairRelay: (robot) => {
        this._completeRelayRepair(robot.name);
      },
      onRobotStoreCrate: (robot, prop) => {
        this._checkSalvagePad(prop);
      },
    });

    this.ui = new UIManager({
      onNewGame: () => this.startNewGame(),
      onContinue: () => this.continueSavedGame(),
      onResume: () => this.resumeGame(),
      onSave: () => {
        if (this.saveProgress()) this.ui.showToast('SYSTEM SAVED', 'Player state & all robot memories stored.', 'cyan');
      },
      onLoad: () => {
        if (this.loadProgress()) {
          this.ui.showToast('SYSTEM RESTORED', 'Loaded saved facility and robot memories.', 'cyan');
          this.resumeGame();
        }
      },
      onRestart: () => this.startNewGame(),
      onToMain: () => {
        this.saveProgress();
        this.mode = 'main';
        this.player.enabled = false;
        this._unlockPointer();
        this.ui.hideWatchIndicators();
        this.ui.setMode('main', hasSavedGame());
      },
      onCloseOverlay: () => this.resumeGame(),
      onSelectInspectRobot: (id) => {
        const r = this.ai.byId.get(id);
        if (r) {
          this.inspectedRobotId = id;
          this.ui.renderRobotInspector(r, this.ai.robots);
        }
      },
      onForgetBehavior: (robotId, actionType) => {
        const r = this.ai.byId.get(robotId);
        if (r) {
          r.forgetBehavior(actionType);
          this.ui.renderRobotInspector(r, this.ai.robots);
          this.ui.showToast(`${r.name.toUpperCase()} MEMORY UPDATED`, 'Behavior erased for re-teaching.', 'amber');
        }
      },
      onResetRobotMemory: (robotId) => {
        const r = this.ai.byId.get(robotId);
        if (r) {
          r.resetMemory();
          this.ui.renderRobotInspector(r, this.ai.robots);
          this.ui.showToast(`${r.name.toUpperCase()} WIPED`, 'Ready for fresh demonstrations.', 'amber');
        }
      },
      onSettingChange: (key, value) => this._applySetting(key, value),
    });
  }

  _applySetting(key, value) {
    this.settings[key] = value;
    saveSettings(this.settings);
    if (key === 'mouseSensitivity') this.player.mouseSensitivity = value;
    if (key === 'fov') {
      this.camera.fov = value;
      this.camera.updateProjectionMatrix();
    }
    if (key === 'headBob') this.player.headBobEnabled = value;
    if (key === 'volume') this.sound.setVolume(value);
    if (key === 'bloom' && this.bloomPass) this.bloomPass.enabled = Boolean(value);
    if (key === 'vignette') this.ui.vignette.style.opacity = value ? '1' : '0';
    if (key === 'quality') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, value === 'high' ? 1.75 : value === 'medium' ? 1.25 : 0.9));
      this.renderer.shadowMap.enabled = value !== 'low';
    }
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        if (this.mode === 'play') {
          this.pauseGame();
        } else if (this.mode === 'inspect' || this.mode === 'log') {
          this.resumeGame();
        } else if (this.mode === 'pause') {
          this.resumeGame();
        }
        return;
      }
      if (this.mode === 'play') {
        if (e.code === 'KeyE') this._handleInteract();
        if (e.code === 'KeyF' || e.code === 'Tab') {
          e.preventDefault();
          this._openRobotInspector();
        }
        if (e.code === 'KeyQ') this._dropHeldProp();
      } else if (this.mode === 'inspect' && (e.code === 'KeyF' || e.code === 'Tab')) {
        e.preventDefault();
        this.resumeGame();
      }
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (this.mode !== 'play') return;
      this.sound.unlock();
      if (!this.player.locked) {
        this._lockPointer();
        return;
      }
      if (e.button === 0) {
        // Left click: Use/Install if looking at socket/repair, otherwise Throw held object!
        if (this.player.heldPropId) {
          const prop = this.props.getProp(this.player.heldPropId);
          if (this.currentTarget?.kind === 'socket' && prop?.kind === 'battery') {
            this._handleInteract();
          } else if (this.currentTarget?.kind === 'repair_panel') {
            this._handleInteract();
          } else {
            this._throwHeldProp();
          }
        } else {
          this._handleInteract();
        }
      } else if (e.button === 2) {
        // Right click: Grab / Drop held object
        if (this.player.heldPropId) this._dropHeldProp();
        else if (this.currentTarget?.kind === 'prop') this._handleInteract();
      }
    });
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _lockPointer() {
    try {
      this.canvas.requestPointerLock?.();
    } catch {
      // Headless or browser restriction safe
    }
  }

  _unlockPointer() {
    try {
      if (document.pointerLockElement) document.exitPointerLock?.();
    } catch {
      // Safe
    }
  }

  startNewGame() {
    this.sound.unlock();
    this.sound.playUiClick();
    clearGameState();
    this._resetWorldState();
    this.resumeGame();
    this.ui.showToast('PROJECT MIMIC', 'Demonstrate actions in front of robots to teach them.', 'cyan');
  }

  continueSavedGame() {
    this.sound.unlock();
    this.sound.playUiClick();
    this._resetWorldState();
    this.loadProgress();
    this.resumeGame();
    this.ui.showToast('SESSION RESTORED', 'Robot memories & facility status loaded.', 'cyan');
  }

  _resetWorldState() {
    this.player.reset();
    this.props.resetAll();
    this.ai.resetAll(true);
    this.completedObjectives.clear();
    this.logsRead.clear();

    // Reset facility doors, sockets, relay, pylon, elevator
    this.facility.powerLevel = 0;
    this.facility.relayRepaired = false;
    this.facility.relayPowered = false;
    this.facility.pylonActive = true;
    this.facility.pylonHp = 3;
    this.facility.salvageCount = 0;
    this.facility.relayRepair.repaired = false;
    this.facility.relayRepair.sparkEm.active = true;
    this.facility.relayRepair.lightMat.color.setHex(0xd98237);
    this.facility.relayRepair.lightMat.emissive.setHex(0xd98237);
    this.facility.arcPylon.sparkEm.active = true;
    this.facility.arcPylon.capMat.color.setHex(0xd44646);
    this.facility.arcPylon.capMat.emissive.setHex(0xd44646);
    this.facility.elevator.y = 0;
    this.facility.elevator.targetY = 0;
    this.facility.elevator.group.position.y = 0;
    this.facility.elevator.surface.y = 0;

    for (const s of this.facility.sockets.values()) {
      s.powered = false;
      s.batteryId = null;
      s.rimMat.color.setHex(0xd98237);
      s.rimMat.emissive.setHex(0xd98237);
    }
    for (const d of this.facility.doors.values()) {
      d.open = false;
      d.openAmount = 0;
      d.locked = d.id === 'DOOR_LAB';
      d.statusMat.color.setHex(d.locked ? 0xa83d3d : 0x44c8d8);
      d.statusMat.emissive.setHex(d.locked ? 0xc93f3f : 0x44c8d8);
    }
    this.facility.refreshPowerVisuals();
    this.sound.setReactorLevel(0);
  }

  pauseGame() {
    this.mode = 'pause';
    this.player.enabled = false;
    this._unlockPointer();
    this.ui.hideWatchIndicators();
    this.ui.setMode('pause', hasSavedGame());
  }

  resumeGame() {
    this.mode = 'play';
    this.player.enabled = true;
    this.ui.setMode('play', hasSavedGame());
    this._lockPointer();
  }

  _openRobotInspector(preferredId = null) {
    let targetId = preferredId;
    if (!targetId && this.currentTarget?.kind === 'robot') {
      targetId = this.currentTarget.robot.id;
    }
    if (!targetId) {
      // Nearest robot to player
      let best = this.ai.robots[0];
      let bestD = Infinity;
      for (const r of this.ai.robots) {
        const d = r.pos.distanceTo(this.player.position);
        if (d < bestD) {
          bestD = d;
          best = r;
        }
      }
      targetId = best.id;
    }
    const robot = this.ai.byId.get(targetId);
    if (!robot) return;
    this.inspectedRobotId = targetId;
    this.mode = 'inspect';
    this.player.enabled = false;
    this._unlockPointer();
    this.ui.hideWatchIndicators();
    this.ui.renderRobotInspector(robot, this.ai.robots);
    this.ui.setMode('inspect', hasSavedGame());
    this.sound.playUiClick();
  }

  _raycastTarget() {
    this.camera.updateMatrixWorld();
    this._raycaster.setFromCamera(this._centerNDC, this.camera);
    this._raycaster.far = PLAYER_CONFIG.interactRange + 1.0;

    // 1. Check robots first for inspection prompt
    let bestRobot = null;
    let bestRobotDist = 5.2;
    const eye = this.player.getEyePosition(this._tmpVec);
    const look = this.player.getLookDirection(this._tmpLook);
    for (const r of this.ai.robots) {
      const to = new THREE.Vector3(r.pos.x, r.model.visorHeight * 0.72, r.pos.z).sub(eye);
      const dist = to.length();
      if (dist > bestRobotDist) continue;
      to.normalize();
      if (to.dot(look) > 0.94 && this.facility.hasLineOfSight(eye, r.pos.clone().setY(1.2))) {
        bestRobot = r;
        bestRobotDist = dist;
      }
    }

    // 2. Raycast interactive props & facility controls
    const propMeshes = this.props.props.filter((p) => !p.heldBy && !p.socketedIn).map((p) => p.mesh);
    const hits = this._raycaster.intersectObjects([...propMeshes, ...this.facility.interactables], true);

    let hitObj = null;
    let hitDist = Infinity;
    for (const h of hits) {
      if (h.distance > PLAYER_CONFIG.interactRange + 0.5) continue;
      let node = h.object;
      while (node) {
        if (node.userData?.propId) {
          const prop = this.props.getProp(node.userData.propId);
          if (prop && !prop.heldBy && !prop.socketedIn) {
            hitObj = { kind: 'prop', prop, dist: h.distance };
            hitDist = h.distance;
            break;
          }
        }
        if (node.userData?.interact) {
          const inter = node.userData.interact;
          hitObj = { kind: inter.type, interact: inter, dist: h.distance };
          hitDist = h.distance;
          break;
        }
        node = node.parent;
      }
      if (hitObj) break;
    }

    if (hitObj && hitDist < bestRobotDist + 0.35) {
      return hitObj;
    }
    if (bestRobot) return { kind: 'robot', robot: bestRobot, dist: bestRobotDist };
    return hitObj;
  }

  _buildPrompt(target) {
    const held = this.player.heldPropId ? this.props.getProp(this.player.heldPropId) : null;
    if (!target) {
      if (held) return { primary: `HOLDING: ${held.label}`, secondary: '[LMB] Throw  ·  [RMB / Q] Drop' };
      return null;
    }
    if (target.kind === 'prop') {
      const p = target.prop;
      if (p.kind === 'datapad') return { primary: `[E] Read ${p.label}`, secondary: 'Story Datapad' };
      if (p.kind === 'keycard') return { primary: `[E] Collect ${p.label}`, secondary: 'Unlocks Research Lab' };
      if (p.kind === 'wrench') return { primary: `[E] Take ${p.label}`, secondary: 'Enables Machinery Repair' };
      return { primary: `[E / RMB] Pick up ${p.label}`, secondary: held ? 'Drops current item' : 'Teach robots by holding & moving' };
    }
    if (target.kind === 'door_panel') {
      const d = this.facility.doors.get(target.interact.doorId);
      if (d?.locked) {
        return {
          primary: this.player.hasKeycard ? `[E] Unlock ${d.label}` : `${d.label} [LOCKED]`,
          secondary: this.facility.powerLevel < 1 ? 'Needs Reactor Power or Keycard' : 'Needs Level-3 Keycard',
        };
      }
      return { primary: `[E] ${d?.open ? 'Close' : 'Open'} ${d?.label || 'Door'}`, secondary: 'Nearby robots can learn this' };
    }
    if (target.kind === 'socket') {
      const s = this.facility.sockets.get(target.interact.socketId);
      if (s?.powered) return { primary: `${s.label} [ONLINE]`, secondary: 'Power Cell Active' };
      if (held?.kind === 'battery') return { primary: `[E / LMB] Insert ${held.label}`, secondary: `Energize ${s?.label}` };
      return { primary: `${s?.label} [EMPTY]`, secondary: 'Bring a Charged Power Cell' };
    }
    if (target.kind === 'repair_panel') {
      if (this.facility.relayRepaired) return { primary: 'Auxiliary Relay [REPAIRED]', secondary: 'Insert battery in adjacent socket' };
      if (this.player.hasWrench || held?.kind === 'wrench') {
        return { primary: '[E] Repair Relay Junction', secondary: 'Demonstrates REPAIR to watching robots' };
      }
      return { primary: 'Relay Junction [DAMAGED]', secondary: 'Pick up a Torque Wrench first' };
    }
    if (target.kind === 'terminal') {
      if (target.interact.terminalId === 'sec_console') {
        return {
          primary: this.facility.pylonActive ? '[E] Trigger Arc Suppression' : 'Arc Pylon #4 [NEUTRALIZED]',
          secondary: 'Or throw crates at the pylon',
        };
      }
      return { primary: `[E] Access ${target.interact.label}`, secondary: 'Facility Archive Terminal' };
    }
    if (target.kind === 'elevator') {
      return {
        primary: this.facility.powerLevel > 0 ? '[E] Activate Freight Lift' : 'Freight Lift [NO POWER]',
        secondary: this.facility.powerLevel > 0 ? 'Upper Control Overlook' : 'Restore 1 Reactor Socket first',
      };
    }
    if (target.kind === 'robot') {
      const r = target.robot;
      return {
        primary: `[F / E] Inspect ${r.name} (${r.archetype.title})`,
        secondary: `${r.learnedBehaviors.size} learned  ·  ${r.objective}`,
      };
    }
    return null;
  }

  _handleInteract() {
    const t = this.currentTarget;
    if (!t) return;

    if (t.kind === 'robot') {
      this._openRobotInspector(t.robot.id);
      return;
    }

    if (t.kind === 'prop') {
      const p = t.prop;
      if (p.kind === 'datapad' && p.logId) {
        this._openStoryLog(p.logId);
        return;
      }
      if (p.kind === 'keycard') {
        this.player.hasKeycard = true;
        p.heldBy = 'inventory';
        p.mesh.visible = false;
        this.sound.playPickup();
        this.ui.showToast('KEYCARD ACQUIRED', 'Level-3 Research Lab access granted.', 'cyan');
        this._broadcastPlayerAction(ACTION_TYPES.PICK_UP, p, null);
        return;
      }
      if (p.kind === 'wrench') {
        this.player.hasWrench = true;
        this.ui.showToast('TOOL ACQUIRED', 'Torque Wrench ready — repair damaged junctions.', 'cyan');
      }
      // Pick up physical prop
      if (this.player.heldPropId) this._dropHeldProp();
      p.heldBy = 'player';
      p.lastMovedBy = 'player';
      p.vx = 0; p.vy = 0; p.vz = 0;
      this.player.heldPropId = p.id;
      this.sound.playPickup();
      this._broadcastPlayerAction(ACTION_TYPES.PICK_UP, p, null);
      return;
    }

    if (t.kind === 'door_panel') {
      const d = this.facility.doors.get(t.interact.doorId);
      if (!d) return;
      if (d.locked) {
        if (this.player.hasKeycard || this.facility.powerLevel >= 1) {
          this.facility.unlockDoor(d.id);
          this.facility.setDoorOpen(d.id, true);
          this.sound.playDoor(true);
          this.ui.showToast('DOOR UNLOCKED', d.label, 'cyan');
          this._broadcastPlayerAction(ACTION_TYPES.OPEN_DOOR, null, d.id);
        } else {
          this.sound.playDenied();
          this.ui.showToast('ACCESS DENIED', 'Restore Reactor Power or find Lab Keycard.', 'amber');
        }
        return;
      }
      const next = !d.open;
      this.facility.setDoorOpen(d.id, next);
      this.sound.playDoor(next);
      this._broadcastPlayerAction(ACTION_TYPES.OPEN_DOOR, null, d.id);
      return;
    }

    if (t.kind === 'socket') {
      const s = this.facility.sockets.get(t.interact.socketId);
      if (!s || s.powered) return;
      const held = this.player.heldPropId ? this.props.getProp(this.player.heldPropId) : null;
      if (held && held.kind === 'battery' && held.charged) {
        this.player.heldPropId = null;
        held.heldBy = null;
        this._seatBatteryInSocket(held, s, 'Operator');
        this._broadcastPlayerAction(ACTION_TYPES.INSERT_BATTERY, held, s.id, 'socket');
      } else {
        this.sound.playDenied();
        this.ui.showToast('CELL REQUIRED', 'Carry a charged Power Cell here.', 'amber');
      }
      return;
    }

    if (t.kind === 'repair_panel') {
      if (this.facility.relayRepaired) return;
      const held = this.player.heldPropId ? this.props.getProp(this.player.heldPropId) : null;
      if (this.player.hasWrench || held?.kind === 'wrench') {
        this._completeRelayRepair('Operator');
        this._broadcastPlayerAction(ACTION_TYPES.REPAIR_MACHINE, held, 'RELAY_REPAIR', 'machine');
      } else {
        this.sound.playDenied();
        this.ui.showToast('WRENCH REQUIRED', 'Find a Torque Wrench in Cryo Bay or Relay Room.', 'amber');
      }
      return;
    }

    if (t.kind === 'terminal') {
      if (t.interact.terminalId === 'sec_console') {
        if (this.facility.pylonActive) {
          this.facility.damagePylon(3);
          this.sound.playPowerRestore();
          this.ui.showToast('ARC PYLON #4 NEUTRALIZED', 'Security Bay stabilized.', 'green');
          this._broadcastPlayerAction(ACTION_TYPES.DEFEND_THREAT, null, 'ARC_PYLON', 'threat');
        }
        return;
      }
      if (t.interact.logId) {
        this._openStoryLog(t.interact.logId);
        this._broadcastPlayerAction(ACTION_TYPES.ACTIVATE_TERMINAL, null, t.interact.terminalId, 'terminal');
      }
      return;
    }

    if (t.kind === 'elevator') {
      const res = this.facility.toggleElevator();
      if (res.ok) {
        this.sound.playDoor(res.goingUp);
        this.ui.showToast('FREIGHT LIFT', res.goingUp ? 'Ascending to Control Overlook...' : 'Descending to Reactor floor...', 'cyan');
      } else {
        this.sound.playDenied();
        this.ui.showToast('LIFT OFFLINE', res.reason, 'amber');
      }
    }
  }

  _seatBatteryInSocket(prop, sock, actorName) {
    prop.socketedIn = sock.id;
    prop.heldBy = null;
    prop.vx = 0; prop.vy = 0; prop.vz = 0;
    prop.mesh.position.copy(sock.anchorWorld);
    prop.mesh.rotation.set(0, 0, 0);
    sock.powered = true;
    sock.batteryId = prop.id;
    sock.rimMat.color.setHex(0x44f0d8);
    sock.rimMat.emissive.setHex(0x44f0d8);
    this.particles.emitSparks(sock.anchorWorld, 18, 0x62f5ff, 3.6);

    if (sock.id.startsWith('GEN_SOCK_')) {
      this.facility.powerLevel = ['GEN_SOCK_1', 'GEN_SOCK_2', 'GEN_SOCK_3'].filter((id) => this.facility.sockets.get(id)?.powered).length;
      if (this.facility.powerLevel === 1) {
        this.sound.playPowerRestore();
        this.facility.unlockDoor('DOOR_LAB');
        this.completedObjectives.add('restore_main');
        this.ui.showToast('MAIN REACTOR ONLINE', `Research Lab & Freight Lift unlocked! (${actorName})`, 'cyan');
      } else {
        this.sound.playBatteryInsert();
        this.ui.showToast(`REACTOR ${this.facility.powerLevel}/3 ONLINE`, `Powered by ${actorName}`, 'cyan');
      }
      this.sound.setReactorLevel(this.facility.powerLevel / 3);
    } else if (sock.id === 'RELAY_SOCK') {
      this.facility.relayPowered = true;
      this.sound.playPowerRestore();
      this.ui.showToast('AUXILIARY RELAY ENERGIZED', `East grid node active (${actorName})`, 'cyan');
    }

    this.facility.refreshPowerVisuals();
    if (this.facility.powerLevel >= 3 && this.facility.relayPowered && this.facility.relayRepaired) {
      this.completedObjectives.add('restore_full');
      this.ui.showToast('FULL FACILITY POWER ACHIEVED', 'All reactor sockets and East Relay online!', 'green');
    }
    this.saveProgress();
  }

  _completeRelayRepair(actorName) {
    if (this.facility.relayRepaired) return;
    this.facility.relayRepaired = true;
    this.facility.relayRepair.repaired = true;
    this.facility.relayRepair.sparkEm.active = false;
    this.facility.relayRepair.lightMat.color.setHex(0x44f0d8);
    this.facility.relayRepair.lightMat.emissive.setHex(0x44f0d8);
    this.particles.emitSparks(this.facility.relayRepair.pos, 16, 0x78e8ff, 3.4);
    this.sound.playRepairWrench();
    this.ui.showToast('RELAY REPAIRED', `Junction stabilized by ${actorName}. Insert cell to energize.`, 'cyan');
    if (this.facility.powerLevel >= 3 && this.facility.relayPowered) {
      this.completedObjectives.add('restore_full');
    }
    this.saveProgress();
  }

  _dropHeldProp() {
    if (!this.player.heldPropId) return;
    const p = this.props.getProp(this.player.heldPropId);
    this.player.heldPropId = null;
    if (!p) return;
    p.heldBy = null;
    const look = this.player.getLookDirection(this._tmpLook);
    p.vx = look.x * 1.4;
    p.vy = 0.4;
    p.vz = look.z * 1.4;
    p.grounded = false;
    this.sound.playDrop(p.kind === 'crate', 0.65);

    const stored = this._checkSalvagePad(p);
    this._broadcastPlayerAction(stored ? ACTION_TYPES.STORE_CRATE : ACTION_TYPES.DROP, p, stored ? 'SALVAGE_PAD' : null);
  }

  _throwHeldProp() {
    if (!this.player.heldPropId) return;
    const p = this.props.getProp(this.player.heldPropId);
    this.player.heldPropId = null;
    if (!p) return;
    p.heldBy = null;
    const look = this.player.getLookDirection(this._tmpLook);
    const force = PLAYER_CONFIG.throwForce * (p.kind === 'crate' ? 0.92 : 1.15);
    p.vx = look.x * force;
    p.vy = look.y * force + 2.4;
    p.vz = look.z * force;
    p.spinX = 4.6;
    p.spinY = 2.4;
    p.grounded = false;
    this.sound.playDrop(true, 0.9);
    this._broadcastPlayerAction(ACTION_TYPES.THROW, p, null);
  }

  _checkSalvagePad(prop) {
    if (prop.kind !== 'crate') return false;
    const sp = this.facility.salvagePad;
    const inside = Math.abs(prop.mesh.position.x - sp.x) < sp.w * 0.55 && Math.abs(prop.mesh.position.z - sp.z) < sp.d * 0.55;
    if (inside && !prop.storedInPad) {
      prop.storedInPad = true;
      this.facility.salvageCount += 1;
      sp.mat.emissive.setHex(0x44f0d8);
      sp.mat.emissiveIntensity = 0.75;
      this.ui.showToast('CARGO STORED', `${prop.label} logged on Salvage Pad (${this.facility.salvageCount}).`, 'cyan');
    }
    return inside;
  }

  _openStoryLog(logId) {
    const log = STORY_LOGS[logId];
    if (!log) return;
    this.logsRead.add(logId);
    if (logId === 'lab_terminal') {
      this.completedObjectives.add('discover_truth');
      this.ui.showToast('TRUTH DISCOVERED', 'Project MIMIC archive decrypted!', 'green');
    }
    this.ui.openLog(log);
    this.mode = 'log';
    this.player.enabled = false;
    this._unlockPointer();
    this.ui.hideWatchIndicators();
    this.ui.setMode('log', hasSavedGame());
    this.sound.playUiClick();
  }

  _broadcastPlayerAction(actionType, prop, targetId, targetKind = null) {
    this.ai.broadcastAction({
      actorId: 'player',
      actorKind: 'player',
      actorLabel: 'Operator',
      actionType,
      objectId: prop ? prop.id : null,
      objectKind: prop ? prop.kind : null,
      objectLabel: prop ? prop.label : null,
      targetId,
      targetKind,
      position: this.player.getEyePosition(new THREE.Vector3()),
      success: true,
    });
  }

  saveProgress() {
    return saveGameState({
      player: {
        x: this.player.position.x,
        y: this.player.position.y,
        z: this.player.position.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        health: this.player.health,
        hasKeycard: this.player.hasKeycard,
        hasWrench: this.player.hasWrench,
      },
      world: {
        powerLevel: this.facility.powerLevel,
        relayRepaired: this.facility.relayRepaired,
        relayPowered: this.facility.relayPowered,
        pylonActive: this.facility.pylonActive,
        pylonHp: this.facility.pylonHp,
        salvageCount: this.facility.salvageCount,
        sockets: Array.from(this.facility.sockets.values()).map((s) => ({ id: s.id, powered: s.powered, batteryId: s.batteryId })),
        doors: Array.from(this.facility.doors.values()).map((d) => ({ id: d.id, locked: d.locked, open: d.open })),
        completedObjectives: Array.from(this.completedObjectives),
        logsRead: Array.from(this.logsRead),
      },
      props: this.props.props.map((p) => ({
        id: p.id,
        x: p.mesh.position.x,
        y: p.mesh.position.y,
        z: p.mesh.position.z,
        socketedIn: p.socketedIn,
        storedInPad: p.storedInPad,
        visible: p.mesh.visible,
      })),
      robots: this.ai.serializeAll(),
    });
  }

  loadProgress() {
    const data = loadGameState();
    if (!data) return false;
    try {
      if (data.player) {
        this.player.position.set(data.player.x, data.player.y, data.player.z);
        this.player.yaw = data.player.yaw || 0;
        this.player.pitch = data.player.pitch || 0;
        this.player.health = data.player.health ?? 100;
        this.player.hasKeycard = Boolean(data.player.hasKeycard);
        this.player.hasWrench = Boolean(data.player.hasWrench);
      }
      if (data.world) {
        this.facility.powerLevel = data.world.powerLevel || 0;
        this.facility.relayRepaired = Boolean(data.world.relayRepaired);
        this.facility.relayPowered = Boolean(data.world.relayPowered);
        this.facility.pylonActive = data.world.pylonActive !== false;
        this.facility.pylonHp = data.world.pylonHp ?? 3;
        this.facility.salvageCount = data.world.salvageCount || 0;
        if (this.facility.relayRepaired) {
          this.facility.relayRepair.repaired = true;
          this.facility.relayRepair.sparkEm.active = false;
          this.facility.relayRepair.lightMat.color.setHex(0x44f0d8);
          this.facility.relayRepair.lightMat.emissive.setHex(0x44f0d8);
        }
        if (!this.facility.pylonActive) {
          this.facility.arcPylon.sparkEm.active = false;
          this.facility.arcPylon.capMat.color.setHex(0x44c8d8);
          this.facility.arcPylon.capMat.emissive.setHex(0x44c8d8);
        }
        for (const ds of data.world.doors || []) {
          const d = this.facility.doors.get(ds.id);
          if (d) {
            d.locked = ds.locked;
            d.open = ds.open;
            d.openAmount = ds.open ? 1 : 0;
            d.statusMat.color.setHex(d.locked ? 0xa83d3d : 0x44c8d8);
            d.statusMat.emissive.setHex(d.locked ? 0xc93f3f : 0x44c8d8);
          }
        }
        for (const ss of data.world.sockets || []) {
          const s = this.facility.sockets.get(ss.id);
          if (s) {
            s.powered = ss.powered;
            s.batteryId = ss.batteryId;
            s.rimMat.color.setHex(ss.powered ? 0x44f0d8 : 0xd98237);
            s.rimMat.emissive.setHex(ss.powered ? 0x44f0d8 : 0xd98237);
          }
        }
        this.completedObjectives = new Set(data.world.completedObjectives || []);
        this.logsRead = new Set(data.world.logsRead || []);
        this.facility.refreshPowerVisuals();
        this.sound.setReactorLevel(this.facility.powerLevel / 3);
      }
      for (const ps of data.props || []) {
        const p = this.props.getProp(ps.id);
        if (p) {
          p.mesh.position.set(ps.x, ps.y, ps.z);
          p.socketedIn = ps.socketedIn || null;
          p.storedInPad = Boolean(ps.storedInPad);
          p.mesh.visible = ps.visible !== false;
        }
      }
      this.ai.deserializeAll(data.robots);
      return true;
    } catch (err) {
      console.warn('MIMIC: Failed to apply saved state:', err);
      return false;
    }
  }

  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    if (this.mode === 'main') {
      // Live cinematic menu shot sweeping gently inside Central Observation Atrium looking toward Reactor Hall!
      this.titleCamAngle += dt * 0.11;
      const cx = Math.sin(this.titleCamAngle) * 5.8;
      const cz = 8.4 + Math.cos(this.titleCamAngle * 0.7) * 1.4;
      this.camera.position.set(cx, 2.7, cz);
      this.camera.lookAt(0, 1.85, -3.5);
      this.facility.update(dt, null, null);
      this.ai.update(dt, null);
      this.particles.update(dt);
    } else if (this.mode === 'play') {
      this.player.update(dt);

      // Update held prop floating smoothly in front of camera
      if (this.player.heldPropId) {
        const hp = this.props.getProp(this.player.heldPropId);
        if (hp) {
          const eye = this.player.getEyePosition(this._tmpVec);
          const look = this.player.getLookDirection(this._tmpLook);
          const tx = eye.x + look.x * PLAYER_CONFIG.carryDistance;
          const ty = eye.y + look.y * PLAYER_CONFIG.carryDistance - 0.34;
          const tz = eye.z + look.z * PLAYER_CONFIG.carryDistance;
          hp.mesh.position.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 16));
          hp.mesh.rotation.y += (this.player.smoothYaw - hp.mesh.rotation.y) * Math.min(1, dt * 10);
        }
      }

      const room = this.facility.getRoomAt(this.player.position.x, this.player.position.z);
      if (room.id !== 'cryo') this.completedObjectives.add('exit_cryo');

      this.facility.update(dt, this.player.position, this.player);
      this.props.update(dt, this.sound, this.player.position, (prop, speed) => {
        // Thrown heavy object hits Arc Pylon #4!
        if (this.facility.pylonActive && speed > 3.5) {
          const d = prop.mesh.position.distanceTo(this.facility.arcPylon.pos);
          if (d < 1.95) {
            const destroyed = this.facility.damagePylon(1);
            this.sound.playDrop(true, 1.0);
            prop.vx *= -0.4;
            prop.vz *= -0.4;
            if (destroyed) {
              this.ui.showToast('ARC PYLON #4 NEUTRALIZED', `Disabled with ${prop.label}!`, 'green');
            } else {
              this.ui.showToast('ARC PYLON HIT', `${this.facility.pylonHp} hit(s) remaining`, 'amber');
            }
            if (prop.lastMovedBy === 'player') {
              this._broadcastPlayerAction(ACTION_TYPES.DEFEND_THREAT, prop, 'ARC_PYLON', 'threat');
            }
          }
        }
      });

      // EMP Hazard check when player walks close to active Arc Pylon
      if (this.facility.pylonActive) {
        const dPylon = this.player.position.distanceTo(this.facility.arcPylon.pos);
        if (dPylon < 4.5 && this.facility.arcPylon.pulseTimer < 0.08) {
          this.player.damage(14);
          this.sound.playSpark(0.95);
          this.ui.showToast('EMP DISCHARGE', 'Throw crates or use Suppression Console!', 'amber');
        }
      }

      this.ai.update(dt, this.player.position);
      this.particles.update(dt, this.sound, this.player.position);

      // Update targeting & HUD
      this.currentTarget = this._raycastTarget();
      const heldProp = this.player.heldPropId ? this.props.getProp(this.player.heldPropId) : null;
      this.ui.updateHud({
        health: this.player.health,
        hurtFlash: this.player.hurtFlash,
        roomName: room.name,
        powerLevel: this.facility.powerLevel,
        relayPowered: this.facility.relayPowered,
        heldLabel: heldProp ? heldProp.label : null,
        hasKeycard: this.player.hasKeycard,
        hasWrench: this.player.hasWrench,
        logsRead: this.logsRead.size,
        prompt: this._buildPrompt(this.currentTarget),
        completedObjectives: this.completedObjectives,
      });
      this.ui.updateWatchIndicators(this.ai.robots, this.camera, this.player.position);

      // Periodic auto-save
      this.autoSaveTimer -= dt;
      if (this.autoSaveTimer <= 0) {
        this.autoSaveTimer = 20;
        this.saveProgress();
      }
    } else {
      // Gently animate world ambience behind inspect/log/pause screens
      this.particles.update(dt * 0.4);
    }

    if (this.composer && this.settings.bloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
