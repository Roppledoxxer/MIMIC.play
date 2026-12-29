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
import { TaskDirector } from './tasks.js';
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

    // Economy, Repair Kits & Random Breakdowns (strict min 45s interval!)
    this.credits = 120;
    this.repairKits = 2;
    this.breakdownTimer = 50 + Math.random() * 22;

    // Critical 30s system failure & meltdown cutscene state
    this.activeFailure = null;
    this.nextFailureTimer = 62;
    this.alarmTickAccum = 0;
    this.secondTick = 30;
    this.cutscene = null;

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
        const bonus = Math.round(15 * robot.getCreditMultiplier());
        this.credits += bonus;
        this.ui.showToast(`${robot.name.toUpperCase()} ACTED AUTONOMOUSLY`, `${summary} (+$${bonus})`, 'green');
      },
      onRobotInsertBattery: (robot, prop, sock) => {
        this._seatBatteryInSocket(prop, sock, robot.name);
      },
      onRobotRepairJunction: (robot, junction) => {
        this._completeJunctionRepair(junction.id, robot.name);
      },
      onRobotStoreCrate: (robot, prop) => {
        this._checkSalvagePad(prop, robot.name);
      },
    });

    this.tasks = new TaskDirector(this.facility, this.props, {
      onSpawn: (task) => {
        const prefix = task.owner === 'operator' ? 'OPERATOR ORDER' : task.owner === 'bot' ? 'BOT ORDER' : 'WORK ORDER';
        this.ui.showToast(`${prefix}: ${task.title}`, task.detail, task.owner === 'bot' ? 'green' : 'amber');
        this.sound.playRobotChirp('engineer', 'curious', 0.55);
        // Nudge the assigned profession bot (if healthy) to pick up its own task quickly!
        if (task.assignedBot) {
          const bot = this.ai.byId.get(task.assignedBot);
          if (bot && !bot.damaged && !bot.emergencyMode && bot.state === 'idle') {
            bot.decisionTimer = Math.min(bot.decisionTimer, 0.5);
          }
        }
      },
      onComplete: (task, actorName) => {
        const bot = this.ai.robots.find((r) => r.name === actorName);
        const mult = bot ? bot.getCreditMultiplier() : 1.0;
        const payout = Math.round((task.reward || 40) * mult);
        this.credits += payout;
        this.ui.showToast('TASK COMPLETED', `${task.title} — ${actorName} (+$${payout})`, 'green');
        this.sound.playBatteryInsert();
      },
      onExpire: (task) => {
        this.ui.showToast('TASK EXPIRED', `${task.title} — cycling next check`, 'amber');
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
        this._clearCrisisState();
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
          this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
        }
      },
      onForgetBehavior: (robotId, actionType) => {
        const r = this.ai.byId.get(robotId);
        if (r) {
          r.forgetBehavior(actionType);
          this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
          this.ui.showToast(`${r.name.toUpperCase()} MEMORY UPDATED`, 'Behavior erased for re-teaching.', 'amber');
        }
      },
      onResetRobotMemory: (robotId) => {
        const r = this.ai.byId.get(robotId);
        if (r) {
          r.resetMemory();
          this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
          this.ui.showToast(`${r.name.toUpperCase()} WIPED`, 'Ready for fresh demonstrations.', 'amber');
        }
      },
      onUpgradeRobot: (robotId, stat) => this._upgradeRobot(robotId, stat),
      onBuyRepairKit: () => this._buyRepairKit(),
      onRepairRobot: (robotId) => this._repairRobotWithKit(robotId),
      onIssueCommand: (targetId, command, opts) => this._dispatchCommand(targetId, command, opts),
      onSimulateFailure: () => {
        this.resumeGame();
        this.triggerCriticalFailure();
      },
      onSimulateBreakdown: () => {
        const target = this._getFocusedOrNearestRobot();
        if (target && !target.damaged) {
          this.ai.damageRobot(target.id, 'Diagnostic fault test');
          this.breakdownTimer = Math.max(45, this.breakdownTimer);
          this.ui.showToast(`${target.name.toUpperCase()} MALFUNCTIONED`, 'Walk up & press [E] with a Repair Kit!', 'amber');
        }
        this.resumeGame();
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
        } else if (this.mode === 'inspect' || this.mode === 'log' || this.mode === 'command') {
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
        if (e.code === 'KeyC') {
          e.preventDefault();
          this._openCommandBar();
        }
        if (e.code === 'KeyQ') this._dropHeldProp();
      } else if (this.mode === 'inspect' && (e.code === 'KeyF' || e.code === 'Tab')) {
        e.preventDefault();
        this.resumeGame();
      } else if (this.mode === 'command') {
        if (e.code === 'KeyC') {
          e.preventDefault();
          this.resumeGame();
          return;
        }
        const hotkeys = {
          Digit1: 'insert_battery',
          Digit2: 'store_crate',
          Digit3: 'repair_junction',
          Digit4: 'maintain',
          Digit5: 'follow',
          Digit6: 'defend_threat',
          Digit7: 'scout',
          Digit8: 'open_doors',
          Digit9: 'stop',
        };
        if (hotkeys[e.code]) {
          this._dispatchCommand(this.ui.cmdApplyAll ? 'ALL' : this.ui.cmdRobotId, hotkeys[e.code], {});
          this.resumeGame();
        }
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
    this.tasks.reset();
    this.completedObjectives.clear();
    this.logsRead.clear();
    this.credits = 120;
    this.repairKits = 2;
    this.breakdownTimer = 50 + Math.random() * 22;
    this.activeFailure = null;
    this.nextFailureTimer = 62;
    this.cutscene = null;
    this.facility.setEmergencyVisual(false);
    this.facility.setBlackoutAmount(0);
    this.ai.clearEmergencyFailure(false);
    this.ai.setShutdownAmount(0);
    this.sound.restoreAmbience();
    this.ui.updateFailureBanner(null, null);

    // Reset facility doors, sockets, junctions, pylon, elevator
    this.facility.powerLevel = 0;
    this.facility.relayRepaired = false;
    this.facility.relayPowered = false;
    this.facility.pylonActive = true;
    this.facility.pylonHp = 3;
    this.facility.salvageCount = 0;
    for (const j of this.facility.junctions.values()) {
      this.facility.setJunctionDamaged(j.id, j.id === 'RELAY_REPAIR');
    }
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
    this.ui.renderRobotInspector(robot, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
    this.ui.setMode('inspect', hasSavedGame());
    this.sound.playUiClick();
  }

  _getFocusedOrNearestRobot() {
    if (this.currentTarget?.kind === 'robot') return this.currentTarget.robot;
    let best = this.ai.robots[0];
    let bestD = Infinity;
    for (const r of this.ai.robots) {
      const d = r.pos.distanceTo(this.player.position);
      if (d < bestD) {
        bestD = d;
        best = r;
      }
    }
    return best;
  }

  _openCommandBar() {
    const robot = this._getFocusedOrNearestRobot();
    if (!robot) return;
    this.mode = 'command';
    this.player.enabled = false;
    this._unlockPointer();
    this.ui.hideWatchIndicators();
    this.ui.openCommandBar(robot);
    this.ui.setMode('command', hasSavedGame());
    this.sound.playUiClick();
  }

  _dispatchCommand(targetId, command, opts = {}) {
    if (targetId === 'ALL') {
      const res = this.ai.commandAll(command, opts);
      this.ui.showToast(
        res.ok ? 'SQUAD ORDER ACCEPTED' : 'ORDER UNAVAILABLE',
        res.ok ? `${res.count} unit(s) executing: ${command.replace('_', ' ').toUpperCase()}` : 'No matching target available right now.',
        res.ok ? 'green' : 'amber'
      );
    } else {
      const res = this.ai.issueCommand(targetId, command, opts);
      this.ui.showToast(
        res.ok ? 'ORDER ACCEPTED' : 'ORDER BLOCKED',
        res.msg,
        res.ok ? 'green' : 'amber'
      );
    }
    if (this.mode === 'inspect' && this.inspectedRobotId) {
      const r = this.ai.byId.get(this.inspectedRobotId);
      if (r) this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
    }
    this.sound.playUiClick();
  }

  _upgradeRobot(robotId, stat) {
    const r = this.ai.byId.get(robotId);
    if (!r) return;
    const speedCosts = [0, 50, 85, 130, 190, 0];
    const effCosts = [0, 60, 100, 155, 220, 0];
    if (stat === 'speed') {
      if (r.speedLevel >= 5) return;
      const cost = speedCosts[r.speedLevel];
      if (this.credits < cost) {
        this.sound.playDenied();
        return;
      }
      this.credits -= cost;
      r.speedLevel += 1;
      this.ui.showToast(`${r.name.toUpperCase()} UPGRADED`, `Speed Lv ${r.speedLevel}/5 (+${Math.round((r.getSpeedMultiplier() - 1) * 100)}%)`, 'green');
    } else if (stat === 'efficiency') {
      if (r.efficiencyLevel >= 5) return;
      const cost = effCosts[r.efficiencyLevel];
      if (this.credits < cost) {
        this.sound.playDenied();
        return;
      }
      this.credits -= cost;
      r.efficiencyLevel += 1;
      this.ui.showToast(`${r.name.toUpperCase()} UPGRADED`, `Efficiency Lv ${r.efficiencyLevel}/5 (${r.getWorkSpeedMultiplier().toFixed(2)}× work · ${r.getCreditMultiplier().toFixed(2)}× $)`, 'green');
    }
    this.sound.playBatteryInsert();
    this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
    this.saveProgress();
  }

  _buyRepairKit() {
    if (this.credits < 35) {
      this.sound.playDenied();
      this.ui.showToast('INSUFFICIENT CREDITS', 'Complete tasks or bot jobs to earn $35.', 'amber');
      return;
    }
    this.credits -= 35;
    this.repairKits += 1;
    this.sound.playPickup();
    this.ui.showToast('REPAIR KIT PURCHASED', `Inventory: ${this.repairKits} Repair Kit(s).`, 'cyan');
    if (this.mode === 'inspect' && this.inspectedRobotId) {
      const r = this.ai.byId.get(this.inspectedRobotId);
      if (r) this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
    }
    this.saveProgress();
  }

  _repairRobotWithKit(robotId) {
    const r = this.ai.byId.get(robotId);
    if (!r || !r.damaged) return;
    if (this.repairKits < 1) {
      this.sound.playDenied();
      this.ui.showToast('NO REPAIR KIT', 'Buy a Repair Kit in [F] Terminal for $35!', 'amber');
      return;
    }
    this.repairKits -= 1;
    this.ai.repairRobot(r.id, 'Operator');
    this.credits += 20;
    this.ui.showToast(`${r.name.toUpperCase()} REPAIRED`, `Used 1 Repair Kit · Back online! (+$20 bonus)`, 'green');
    if (this.mode === 'inspect') {
      this.ui.renderRobotInspector(r, this.ai.robots, { credits: this.credits, repairKits: this.repairKits });
    }
    this.saveProgress();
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
          primary: this.player.hasKeycard ? `[E] Unlock ${d.label}` : `${d.label} [KEYCARD REQUIRED]`,
          secondary: 'Requires Level-3 Keycard (Storage Bay B)',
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
      const j = this.facility.junctions.get(target.interact.panelId);
      if (this.activeFailure && this.activeFailure.junctionId === target.interact.panelId) {
        return {
          primary: `[E] EMERGENCY STABILIZE ${j?.label || 'SYSTEM'}`,
          secondary: `${Math.round(this.activeFailure.progress)}% stabilized · ${this.activeFailure.timeLeft.toFixed(1)}s left!`,
        };
      }
      if (!j || !j.damaged) return { primary: `${target.interact.label} [ONLINE]`, secondary: 'No faults detected' };
      if (this.player.hasWrench || held?.kind === 'wrench') {
        return { primary: `[E] Repair ${j.label}`, secondary: 'Demonstrates REPAIR to watching robots' };
      }
      return { primary: `${j.label} [DAMAGED]`, secondary: 'Needs Torque Wrench (or command a bot)' };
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
      if (r.damaged) {
        return {
          primary: this.repairKits > 0 ? `[E] Repair ${r.name} (1 Repair Kit)` : `${r.name} [DAMAGED — NO KITS]`,
          secondary: this.repairKits > 0 ? 'Unit offline until repaired' : 'Buy Repair Kit ($35) inside [F] Terminal',
        };
      }
      return {
        primary: `[F] Inspect/Upgrade ${r.name} (${r.archetype.title})`,
        secondary: `[C] Command  ·  SPD Lv${r.speedLevel} · EFF Lv${r.efficiencyLevel}  ·  ${r.objective}`,
      };
    }
    return null;
  }

  _handleInteract() {
    const t = this.currentTarget;
    // Allow emergency manual stabilization anywhere within 4.2m of active failure site!
    if (this.activeFailure) {
      const fd = Math.hypot(this.player.position.x - this.activeFailure.pos.x, this.player.position.z - this.activeFailure.pos.z);
      if (fd < 4.2 && (!t || t.kind === 'repair_panel' || t.kind === 'socket')) {
        const boost = this.player.hasWrench ? 52 : 34;
        this.activeFailure.progress = Math.min(100, this.activeFailure.progress + boost);
        this.particles.emitSparks(this.activeFailure.pos.clone().setY(1.2), 18, 0x62f5ff, 3.8);
        this.sound.playRepairWrench();
        this.ui.showToast('MANUAL SHUNT APPLIED', `${Math.round(this.activeFailure.progress)}% stabilized!`, 'cyan');
        this._broadcastPlayerAction(ACTION_TYPES.REPAIR_MACHINE, null, this.activeFailure.id, 'failure');
        if (this.activeFailure.progress >= 100) this._resolveCriticalFailure(true);
        return;
      }
    }
    if (!t) return;

    if (t.kind === 'robot') {
      if (t.robot.damaged) {
        this._repairRobotWithKit(t.robot.id);
      } else {
        this._openRobotInspector(t.robot.id);
      }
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
        // Strict keycard lock — reactor power alone NEVER unlocks the Research Lab!
        if (this.player.hasKeycard) {
          this.facility.unlockDoor(d.id);
          this.facility.setDoorOpen(d.id, true);
          this.sound.playDoor(true);
          this.ui.showToast('DOOR UNLOCKED', `${d.label} — Level-3 Keycard accepted`, 'cyan');
          this._broadcastPlayerAction(ACTION_TYPES.OPEN_DOOR, null, d.id);
        } else {
          this.sound.playDenied();
          this.ui.showToast('ACCESS DENIED', 'Level-3 Keycard required (check Storage Bay B).', 'amber');
        }
        return;
      }
      const next = !d.open;
      this.facility.setDoorOpen(d.id, next);
      this.sound.playDoor(next);
      this.tasks.completeByEvent('door', { doorId: d.id }, 'Operator');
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
      const j = this.facility.junctions.get(t.interact.panelId);
      if (!j || !j.damaged) return;
      const held = this.player.heldPropId ? this.props.getProp(this.player.heldPropId) : null;
      if (this.player.hasWrench || held?.kind === 'wrench') {
        this._completeJunctionRepair(j.id, 'Operator');
        this._broadcastPlayerAction(ACTION_TYPES.REPAIR_MACHINE, held, j.id, 'junction');
      } else {
        this.sound.playDenied();
        this.ui.showToast('WRENCH REQUIRED', 'Find a Torque Wrench or command a bot to repair it.', 'amber');
      }
      return;
    }

    if (t.kind === 'terminal') {
      if (t.interact.terminalId === 'sec_console') {
        if (this.facility.pylonActive) {
          this.facility.damagePylon(3);
          this.sound.playPowerRestore();
          this.ui.showToast('ARC PYLON #4 NEUTRALIZED', 'Security Bay stabilized.', 'green');
          this.tasks.completeByEvent('security', {}, 'Operator');
          this._broadcastPlayerAction(ACTION_TYPES.DEFEND_THREAT, null, 'ARC_PYLON', 'threat');
        }
        return;
      }
      if (t.interact.logId) {
        this._openStoryLog(t.interact.logId);
        this.tasks.completeByEvent('terminal', {}, 'Operator');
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
        this.completedObjectives.add('restore_main');
        this.ui.showToast('MAIN REACTOR ONLINE', `Freight Lift unlocked! Lab still requires Keycard. (${actorName})`, 'cyan');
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

    this.tasks.completeByEvent('battery', { socketId: sock.id }, actorName);
    this.facility.refreshPowerVisuals();
    if (this.facility.powerLevel >= 3 && this.facility.relayPowered && this.facility.relayRepaired) {
      this.completedObjectives.add('restore_full');
      this.ui.showToast('FULL FACILITY POWER ACHIEVED', 'All reactor sockets and East Relay online!', 'green');
    }
    this.saveProgress();
  }

  _completeJunctionRepair(junctionId, actorName) {
    const j = this.facility.junctions.get(junctionId);
    if (!j || !j.damaged) return;
    this.facility.setJunctionDamaged(junctionId, false);
    this.particles.emitSparks(j.sparkEm.pos, 16, 0x78e8ff, 3.4);
    this.sound.playRepairWrench();
    this.ui.showToast('JUNCTION REPAIRED', `${j.label} restored by ${actorName}.`, 'cyan');
    this.tasks.completeByEvent('repair', { junctionId }, actorName);
    if (this.facility.powerLevel >= 3 && this.facility.relayPowered && this.facility.relayRepaired) {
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

  _checkSalvagePad(prop, actorName = 'Operator') {
    if (prop.kind !== 'crate') return false;
    const sp = this.facility.salvagePad;
    const inside = Math.abs(prop.mesh.position.x - sp.x) < sp.w * 0.55 && Math.abs(prop.mesh.position.z - sp.z) < sp.d * 0.55;
    if (inside && !prop.storedInPad) {
      prop.storedInPad = true;
      this.facility.salvageCount += 1;
      sp.mat.emissive.setHex(0x44f0d8);
      sp.mat.emissiveIntensity = 0.75;
      this.tasks.completeByEvent('salvage', { propId: prop.id }, actorName);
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
        credits: this.credits,
        repairKits: this.repairKits,
      },
      world: {
        powerLevel: this.facility.powerLevel,
        relayRepaired: this.facility.relayRepaired,
        relayPowered: this.facility.relayPowered,
        pylonActive: this.facility.pylonActive,
        pylonHp: this.facility.pylonHp,
        salvageCount: this.facility.salvageCount,
        sockets: Array.from(this.facility.sockets.values()).map((s) => ({ id: s.id, powered: s.powered, batteryId: s.batteryId })),
        junctions: Array.from(this.facility.junctions.values()).map((j) => ({ id: j.id, damaged: j.damaged })),
        doors: Array.from(this.facility.doors.values()).map((d) => ({ id: d.id, locked: d.locked, open: d.open })),
        completedObjectives: Array.from(this.completedObjectives),
        logsRead: Array.from(this.logsRead),
      },
      tasks: this.tasks.serialize(),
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

  _clearCrisisState() {
    this.activeFailure = null;
    this.cutscene = null;
    this.facility.setEmergencyVisual(false);
    this.facility.setBlackoutAmount(0);
    this.ai.clearEmergencyFailure(false);
    this.ai.setShutdownAmount(0);
    this.sound.restoreAmbience();
    this.ui.updateFailureBanner(null, null);
  }

  loadProgress() {
    const data = loadGameState();
    if (!data) return false;
    this._clearCrisisState();
    try {
      if (data.player) {
        this.player.position.set(data.player.x, data.player.y, data.player.z);
        this.player.yaw = data.player.yaw || 0;
        this.player.pitch = data.player.pitch || 0;
        this.player.health = data.player.health ?? 100;
        this.player.hasKeycard = Boolean(data.player.hasKeycard);
        this.player.hasWrench = Boolean(data.player.hasWrench);
        this.credits = typeof data.player.credits === 'number' ? data.player.credits : 120;
        this.repairKits = typeof data.player.repairKits === 'number' ? data.player.repairKits : 2;
      }
      if (data.world) {
        this.facility.powerLevel = data.world.powerLevel || 0;
        this.facility.relayRepaired = Boolean(data.world.relayRepaired);
        this.facility.relayPowered = Boolean(data.world.relayPowered);
        this.facility.pylonActive = data.world.pylonActive !== false;
        this.facility.pylonHp = data.world.pylonHp ?? 3;
        this.facility.salvageCount = data.world.salvageCount || 0;
        for (const js of data.world.junctions || []) {
          this.facility.setJunctionDamaged(js.id, js.damaged);
        }
        if (data.world.relayRepaired) {
          this.facility.setJunctionDamaged('RELAY_REPAIR', false);
        }
        if (!this.facility.pylonActive) {
          this.facility.arcPylon.sparkEm.active = false;
          this.facility.arcPylon.capMat.color.setHex(0x44c8d8);
          this.facility.arcPylon.capMat.emissive.setHex(0x44c8d8);
        }
        for (const ds of data.world.doors || []) {
          const d = this.facility.doors.get(ds.id);
          if (d) {
            // Never allow saved Lab door open without keycard
            if (ds.id === 'DOOR_LAB' && !this.player.hasKeycard) {
              d.locked = true;
              d.open = false;
              d.openAmount = 0;
            } else {
              d.locked = ds.locked;
              d.open = ds.open;
              d.openAmount = ds.open ? 1 : 0;
            }
            d.statusMat.color.setHex(d.locked ? 0xa83d3d : 0x44c8d8);
            d.statusMat.emissive.setHex(d.locked ? 0xc93f3f : 0x44c8d8);
          }
        }
        if (data.tasks) this.tasks.deserialize(data.tasks);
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
      if (room.id !== 'cryo') {
        this.completedObjectives.add('exit_cryo');
        this.tasks.notifyExitedCryo();
      }
      // Strict defensive guard: Research Lab cannot be entered at all without the Keycard!
      if (room.id === 'lab' && (!this.player.hasKeycard || this.facility.doors.get('DOOR_LAB')?.locked)) {
        this.player.position.set(-22, 0, -8.2);
        this.sound.playDenied();
        this.ui.showToast('ACCESS DENIED', 'Research Lab requires the Level-3 Keycard.', 'amber');
      }

      this.facility.update(dt, this.player.position, this.player);
      this.tasks.update(dt);
      this._updateCriticalFailure(dt);

      // Random robot breakdown scheduler — STRICT minimum interval of 45 seconds!
      if (this.completedObjectives.has('exit_cryo') && !this.activeFailure) {
        this.breakdownTimer -= dt;
        if (this.breakdownTimer <= 0) {
          const res = this.ai.triggerRandomBreakdown();
          if (res) {
            this.ui.showToast(
              `${res.robot.name.toUpperCase()} MALFUNCTIONED!`,
              `${res.reason} — Repair with a Repair Kit [E] so it can work again!`,
              'amber'
            );
          }
          // Minimum 45 seconds before another breakdown can ever occur!
          this.breakdownTimer = 45 + Math.random() * 35;
        }
      }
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
              const actor = prop.lastMovedBy && this.ai.byId.get(prop.lastMovedBy)?.name || 'Operator';
              this.tasks.completeByEvent('security', {}, actor);
              this.ui.showToast('ARC PYLON #4 NEUTRALIZED', `Disabled with ${prop.label} (${actor})!`, 'green');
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
        credits: this.credits,
        repairKits: this.repairKits,
        logsRead: this.logsRead.size,
        prompt: this._buildPrompt(this.currentTarget),
        completedObjectives: this.completedObjectives,
        activeTasks: this.tasks.activeTasks,
        tasksCompleted: this.tasks.completedCount,
      });
      this.ui.updateWatchIndicators(this.ai.robots, this.camera, this.player.position);

      // Periodic auto-save
      this.autoSaveTimer -= dt;
      if (this.autoSaveTimer <= 0) {
        this.autoSaveTimer = 20;
        this.saveProgress();
      }
    } else if (this.mode === 'cutscene' && this.cutscene) {
      this._updateCutscene(dt);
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

  // ==================== 30-SECOND CRITICAL SYSTEM FAILURE & CUTSCENE ====================
  triggerCriticalFailure(forcedId = null) {
    if (this.activeFailure || this.mode === 'cutscene' || this.mode === 'collapsed') return false;
    const sites = [
      { id: 'atrium_collapse', label: 'Atrium Grid Collapse', room: 'Central Atrium', junctionId: 'ATRIUM_JUNC', pos: new THREE.Vector3(-9.35, 1.1, 7.5), standX: -7.5, standZ: 7.5 },
      { id: 'spine_overload', label: 'Spine Conduit Overload', room: 'Main Spine Corridor', junctionId: 'CORR_JUNC', pos: new THREE.Vector3(-12.6, 1.1, -9.35), standX: -12.6, standZ: -7.2 },
      { id: 'relay_cascade', label: 'Relay Cascade Failure', room: 'Auxiliary Relay Room', junctionId: 'RELAY_REPAIR', pos: new THREE.Vector3(25.2, 1.1, 6.2), standX: 23.0, standZ: 6.2 },
      { id: 'reactor_runaway', label: 'Reactor Thermal Runaway', room: 'Reactor Power Hall', junctionId: 'PWR_JUNC', pos: new THREE.Vector3(-11.35, 1.1, -19.2), standX: -9.4, standZ: -19.2 },
    ];
    const pick = forcedId
      ? sites.find((s) => s.id === forcedId) || sites[0]
      : sites[Math.floor(Math.random() * sites.length)];

    this.activeFailure = {
      ...pick,
      timeLeft: 30.0,
      maxTime: 30.0,
      progress: 0,
    };
    this.secondTick = 30;
    this.alarmTickAccum = 0;

    if (pick.junctionId) this.facility.setJunctionDamaged(pick.junctionId, true);
    this.facility.setEmergencyVisual(true, pick.pos, 0);
    this.ai.triggerEmergencyFailure(this.activeFailure);
    this.sound.playAlarmPulse(false);
    this.ui.showToast('CRITICAL SYSTEM FAILURE!', `${pick.label} — 30 seconds! Every bot is rushing to stabilize it!`, 'amber');
    return true;
  }

  _updateCriticalFailure(dt) {
    if (!this.activeFailure) {
      if (this.completedObjectives.has('exit_cryo')) {
        this.nextFailureTimer -= dt;
        if (this.nextFailureTimer <= 0) {
          this.triggerCriticalFailure();
          this.nextFailureTimer = 95 + Math.random() * 25;
        }
      }
      this.ui.updateFailureBanner(null, null);
      return;
    }

    const f = this.activeFailure;
    f.timeLeft -= dt;
    const urgency = Math.max(0, Math.min(1, 1 - f.timeLeft / f.maxTime));
    this.facility.setEmergencyVisual(true, f.pos, urgency);

    // Every healthy robot on site actively stabilizes the failure (scaled by Efficiency upgrade!)
    const stats = this.ai.getEmergencyStats();
    if (stats.totalEffWeight > 0) {
      f.progress = Math.min(100, f.progress + stats.totalEffWeight * 9.5 * dt);
    }

    // Periodic dramatic sparks + alarm klaxon + final 10s heartbeat ticks
    if (Math.random() < dt * (3 + urgency * 7)) {
      this.particles.emitSparks(f.pos, 4, urgency > 0.66 ? 0xff4242 : 0xffaa44, 3.8);
    }
    this.alarmTickAccum -= dt;
    if (this.alarmTickAccum <= 0) {
      this.alarmTickAccum = urgency > 0.66 ? 1.15 : 2.2;
      this.sound.playAlarmPulse(urgency > 0.66);
    }
    const wholeSec = Math.ceil(f.timeLeft);
    if (wholeSec < this.secondTick && wholeSec <= 10 && wholeSec > 0) {
      this.secondTick = wholeSec;
      this.sound.playCountdownTick(wholeSec <= 5);
    }

    this.ui.updateFailureBanner(f, stats);

    if (f.progress >= 100) {
      this._resolveCriticalFailure(true);
    } else if (f.timeLeft <= 0) {
      this._resolveCriticalFailure(false);
    }
  }

  _resolveCriticalFailure(saved) {
    const f = this.activeFailure;
    if (!f) return;
    const stats = this.ai.getEmergencyStats();
    this.ui.updateFailureBanner(null, null);

    if (saved) {
      this.activeFailure = null;
      if (f.junctionId) this.facility.setJunctionDamaged(f.junctionId, false);
      this.facility.setEmergencyVisual(false);
      this.ai.clearEmergencyFailure(true);
      this.sound.playPowerRestore();
      this.particles.emitSparks(f.pos, 28, 0x58e0b4, 4.8);
      const heroes = stats.names.length > 0 ? stats.names.join(', ') : 'Operator';
      this.credits += 80;
      this.ui.showToast('CRISIS AVERTED!', `${f.label} stabilized by ${heroes}! (+$80)`, 'green');
      this.nextFailureTimer = 95 + Math.random() * 25;
      this.saveProgress();
      return;
    }

    // FAILED! Launch cinematic 4-phase 3D meltdown & grid death cutscene!
    this.activeFailure = null;
    this.mode = 'cutscene';
    this.player.enabled = false;
    this._unlockPointer();
    this.ui.hideWatchIndicators();
    this.sound.playSystemCollapse();

    const camMap = {
      atrium_collapse: new THREE.Vector3(-3.8, 2.45, 6.4),
      spine_overload: new THREE.Vector3(-7.6, 2.3, -6.8),
      relay_cascade: new THREE.Vector3(19.0, 2.45, 5.0),
      reactor_runaway: new THREE.Vector3(-5.6, 2.85, -14.8),
    };
    const camAnchor = (camMap[f.id] || new THREE.Vector3(f.standX, 2.5, f.standZ)).clone();
    this.cutscene = {
      t: 0,
      failure: f,
      stats,
      camStart: camAnchor,
      lookTarget: f.pos.clone().setY(1.2),
      sparkTimer: 0,
      ended: false,
    };
    this.ui.setMode('cutscene', hasSavedGame());
    this.ui.setCutsceneFX({ barsIn: true, flash: 0.92, staticAlpha: 0.08, caption: 'GRID OVERLOAD DETECTED — CONTAINMENT LOST' });
    this.particles.emitSparks(f.pos, 42, 0xff5a38, 6.2);
  }

  _updateCutscene(dt) {
    const c = this.cutscene;
    c.t += dt;

    // Gentle decaying explosion camera shake
    const shake = c.t < 2.2 ? (1 - c.t / 2.2) * 0.28 : 0.015;
    const pull = Math.min(2.2, c.t * 0.34);
    const dirBack = new THREE.Vector3().subVectors(c.camStart, c.lookTarget).normalize();
    const camPos = c.camStart.clone().addScaledVector(dirBack, pull);
    const clamped = this.facility.resolveHorizontalCircle(camPos.x, 1.8, camPos.z, 0.55);
    this.camera.position.set(
      clamped.x + (Math.random() - 0.5) * shake,
      camPos.y + Math.sin(c.t * 0.7) * 0.12 + (Math.random() - 0.5) * shake,
      clamped.z + (Math.random() - 0.5) * shake
    );
    this.camera.lookAt(c.lookTarget);

    // Phase 1: Violent overload & spark shower (0..1.8s)
    if (c.t < 1.8) {
      const flash = Math.max(0, 0.92 - c.t * 0.65);
      this.ui.setCutsceneFX({ barsIn: true, flash, staticAlpha: 0.08, caption: 'GRID OVERLOAD DETECTED — CONTAINMENT LOST' });
      c.sparkTimer -= dt;
      if (c.sparkTimer <= 0) {
        c.sparkTimer = 0.14;
        this.particles.emitSparks(c.failure.pos, 16, Math.random() > 0.4 ? 0xff5538 : 0xffbd55, 5.2);
      }
    } else if (c.t < 4.4) {
      // Phase 2: Cascading blackout & robot emergency slump!
      const p = (c.t - 1.8) / 2.6;
      this.facility.setBlackoutAmount(p);
      this.ai.setShutdownAmount(p);
      this.ui.setCutsceneFX({ barsIn: true, flash: 0, staticAlpha: 0.12 + p * 0.22, caption: 'CASCADING BLACKOUT — ALL UNITS OFFLINE' });
      if (Math.random() < dt * 2.5) {
        this.particles.emitSparks(c.failure.pos, 6, 0xff5a3a, 2.5);
      }
    } else if (c.t < 6.4) {
      // Phase 3: Silent dying darkness & Echo's last ping
      this.facility.setBlackoutAmount(1.0);
      this.ai.setShutdownAmount(1.0);
      this.ui.setCutsceneFX({ barsIn: true, flash: 0, staticAlpha: 0.26, caption: 'ECHO: "...power lost... waiting for reboot..."' });
    } else if (!c.ended) {
      // Phase 4: End screen
      c.ended = true;
      this.mode = 'collapsed';
      const quote = c.stats.stabilizing > 0
        ? `"${c.stats.names[0]}: stabilization reached ${Math.round(c.failure.progress)}% — almost held it..."`
        : '"Echo: power lost before any unit could reach the core..."';
      this.ui.showCollapseScreen({
        site: c.failure.label.toUpperCase(),
        botsOnSite: c.stats.stabilizing,
        totalBots: c.stats.total,
        progress: Math.round(c.failure.progress),
        tasksCompleted: this.tasks.completedCount,
        quote,
      }, hasSavedGame());
      this.ui.setMode('collapsed', hasSavedGame());
    }

    this.facility.update(dt, null, null);
    this.ai.update(dt, null);
    this.particles.update(dt);
  }
}
