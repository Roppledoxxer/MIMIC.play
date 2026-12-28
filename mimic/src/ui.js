// Minimal sci-fi HUD, diegetic robot observation brackets, learning toasts,
// Futuristic Robot Inspection Terminal, Story Log Reader, Main Menu, Pause Menu, and Settings Menu.

import { ACTION_LABELS, OBJECTIVES_DEF, ROBOT_TYPES } from './constants.js';

export class UIManager {
  constructor(callbacks) {
    this.cb = callbacks;
    this.root = document.getElementById('ui-root');
    this.watchLayer = document.getElementById('watch-layer');
    this.toastBox = document.getElementById('toast-container');
    this.vignette = document.getElementById('vignette-overlay');
    this.hurtOverlay = document.getElementById('hurt-overlay');

    // Screens
    this.mainMenu = document.getElementById('main-menu');
    this.pauseMenu = document.getElementById('pause-menu');
    this.settingsMenu = document.getElementById('settings-menu');
    this.inspectMenu = document.getElementById('inspect-menu');
    this.logModal = document.getElementById('log-modal');
    this.hud = document.getElementById('hud');

    // HUD refs
    this.healthFill = document.getElementById('health-fill');
    this.healthVal = document.getElementById('health-val');
    this.roomNameEl = document.getElementById('room-name');
    this.powerValEl = document.getElementById('power-val');
    this.crosshair = document.getElementById('crosshair');
    this.promptBox = document.getElementById('interact-prompt');
    this.promptText = document.getElementById('prompt-text');
    this.promptSub = document.getElementById('prompt-sub');
    this.objList = document.getElementById('objective-list');
    this.invHeld = document.getElementById('inv-held');
    this.invKey = document.getElementById('inv-key');
    this.invWrench = document.getElementById('inv-wrench');
    this.invLogs = document.getElementById('inv-logs');
    this.continueBtn = document.getElementById('btn-continue');

    // Watch bracket pool
    this.watchEls = new Map();
    this.inspectedRobotId = null;
    this.settingsReturnTo = 'main';

    this._bindButtons();
  }

  _bindButtons() {
    document.getElementById('btn-new-game').addEventListener('click', () => this.cb.onNewGame?.());
    document.getElementById('btn-continue').addEventListener('click', () => this.cb.onContinue?.());
    document.getElementById('btn-main-settings').addEventListener('click', () => this.openSettings('main'));
    document.getElementById('btn-resume').addEventListener('click', () => this.cb.onResume?.());
    document.getElementById('btn-save').addEventListener('click', () => this.cb.onSave?.());
    document.getElementById('btn-load').addEventListener('click', () => this.cb.onLoad?.());
    document.getElementById('btn-pause-settings').addEventListener('click', () => this.openSettings('pause'));
    document.getElementById('btn-restart').addEventListener('click', () => this.cb.onRestart?.());
    document.getElementById('btn-to-main').addEventListener('click', () => this.cb.onToMain?.());
    document.getElementById('btn-settings-close').addEventListener('click', () => this.closeSettings());
    document.getElementById('btn-inspect-close').addEventListener('click', () => this.cb.onCloseOverlay?.());
    document.getElementById('btn-log-close').addEventListener('click', () => this.cb.onCloseOverlay?.());
    document.getElementById('btn-robot-reset-mem').addEventListener('click', () => {
      if (this.inspectedRobotId) this.cb.onResetRobotMemory?.(this.inspectedRobotId);
    });

    // Settings controls
    const bindRange = (id, key, fmt) => {
      const el = document.getElementById(id);
      const val = document.getElementById(`${id}-val`);
      el.addEventListener('input', () => {
        const v = Number(el.value);
        val.textContent = fmt(v);
        this.cb.onSettingChange?.(key, v);
      });
    };
    bindRange('set-sens', 'mouseSensitivity', (v) => `${v.toFixed(1)}×`);
    bindRange('set-fov', 'fov', (v) => `${v}°`);
    bindRange('set-vol', 'volume', (v) => `${Math.round(v * 100)}%`);

    const bindToggle = (id, key) => {
      const el = document.getElementById(id);
      el.addEventListener('change', () => this.cb.onSettingChange?.(key, el.checked));
    };
    bindToggle('set-bob', 'headBob');
    bindToggle('set-bloom', 'bloom');
    bindToggle('set-vignette', 'vignette');

    document.getElementById('set-quality').addEventListener('change', (e) => {
      this.cb.onSettingChange?.('quality', e.target.value);
    });
  }

  applySettingsUI(settings) {
    document.getElementById('set-sens').value = settings.mouseSensitivity;
    document.getElementById('set-sens-val').textContent = `${settings.mouseSensitivity.toFixed(1)}×`;
    document.getElementById('set-fov').value = settings.fov;
    document.getElementById('set-fov-val').textContent = `${settings.fov}°`;
    document.getElementById('set-vol').value = settings.volume;
    document.getElementById('set-vol-val').textContent = `${Math.round(settings.volume * 100)}%`;
    document.getElementById('set-bob').checked = Boolean(settings.headBob);
    document.getElementById('set-bloom').checked = Boolean(settings.bloom);
    document.getElementById('set-vignette').checked = Boolean(settings.vignette);
    document.getElementById('set-quality').value = settings.quality || 'high';
    this.vignette.style.opacity = settings.vignette ? '1' : '0';
  }

  setMode(mode, hasSave = false) {
    this.continueBtn.classList.toggle('hidden', !hasSave);
    this.mainMenu.classList.toggle('hidden', mode !== 'main');
    this.pauseMenu.classList.toggle('hidden', mode !== 'pause');
    this.inspectMenu.classList.toggle('hidden', mode !== 'inspect');
    this.logModal.classList.toggle('hidden', mode !== 'log');
    this.hud.classList.toggle('hidden', mode !== 'play');
    if (mode !== 'settings') this.settingsMenu.classList.add('hidden');
  }

  openSettings(returnTo) {
    this.settingsReturnTo = returnTo;
    this.mainMenu.classList.add('hidden');
    this.pauseMenu.classList.add('hidden');
    this.settingsMenu.classList.remove('hidden');
  }

  closeSettings() {
    this.settingsMenu.classList.add('hidden');
    if (this.settingsReturnTo === 'main') this.mainMenu.classList.remove('hidden');
    else this.pauseMenu.classList.remove('hidden');
  }

  updateHud(state) {
    const hp = Math.round(state.health);
    this.healthFill.style.width = `${hp}%`;
    this.healthFill.classList.toggle('low', hp < 35);
    this.healthVal.textContent = `${hp}`;
    this.hurtOverlay.style.opacity = `${Math.min(0.65, state.hurtFlash * 0.65)}`;

    this.roomNameEl.textContent = state.roomName.toUpperCase();
    const pwrPct = Math.min(100, Math.round(((state.powerLevel + (state.relayPowered ? 1 : 0)) / 4) * 100));
    this.powerValEl.textContent = `${pwrPct}%`;
    this.powerValEl.classList.toggle('online', state.powerLevel > 0);

    // Inventory strip
    this.invHeld.textContent = state.heldLabel ? state.heldLabel : 'EMPTY';
    this.invHeld.parentElement.classList.toggle('active', Boolean(state.heldLabel));
    this.invKey.parentElement.classList.toggle('active', Boolean(state.hasKeycard));
    this.invKey.textContent = state.hasKeycard ? 'LVL-3 KEY' : '—';
    this.invWrench.parentElement.classList.toggle('active', Boolean(state.hasWrench));
    this.invWrench.textContent = state.hasWrench ? 'WRENCH' : '—';
    this.invLogs.textContent = `${state.logsRead}/7`;

    // Crosshair & Interaction prompt
    if (state.prompt) {
      this.crosshair.classList.add('target');
      this.promptBox.classList.remove('hidden');
      this.promptText.textContent = state.prompt.primary;
      this.promptSub.textContent = state.prompt.secondary || '';
      this.promptSub.classList.toggle('hidden', !state.prompt.secondary);
    } else {
      this.crosshair.classList.remove('target');
      this.promptBox.classList.add('hidden');
    }

    // Objectives
    this.objList.innerHTML = '';
    for (const def of OBJECTIVES_DEF) {
      const done = state.completedObjectives.has(def.id);
      const item = document.createElement('div');
      item.className = `obj-item ${done ? 'done' : ''}`;
      item.innerHTML = `<span class="obj-dot"></span><div><div class="obj-title">${def.title}</div>${done ? '' : `<div class="obj-sub">${def.detail}</div>`}</div>`;
      this.objList.appendChild(item);
    }
  }

  // Diegetic floating brackets projected over robots when observing or nearby!
  updateWatchIndicators(robots, camera, playerPos) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (const r of robots) {
      let el = this.watchEls.get(r.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'watch-marker';
        el.innerHTML = `<div class="watch-ring"></div><div class="watch-tag"></div>`;
        this.watchLayer.appendChild(el);
        this.watchEls.set(r.id, el);
      }
      const dist = playerPos.distanceTo(r.pos);
      const show = (r.observingActor && dist < 24) || (r.mood === 'learn' && dist < 22) || dist < 6.0;
      if (!show) {
        el.style.opacity = '0';
        continue;
      }

      const v = r.pos.clone();
      v.y = r.model.visorHeight + 0.55;
      v.project(camera);
      if (v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05) {
        el.style.opacity = '0';
        continue;
      }
      const sx = (v.x * 0.5 + 0.5) * w;
      const sy = (-v.y * 0.5 + 0.5) * h;
      el.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, -100%)`;
      el.style.opacity = '1';

      const tag = el.querySelector('.watch-tag');
      el.classList.toggle('watching', Boolean(r.observingActor));
      el.classList.toggle('learned', r.mood === 'learn');
      if (r.mood === 'learn') {
        tag.textContent = `${r.name.toUpperCase()} · LEARNED`;
      } else if (r.observingActor) {
        tag.textContent = `${r.name.toUpperCase()} · WATCHING`;
      } else if (r.mood === 'confused') {
        tag.textContent = `${r.name.toUpperCase()} · CONFUSED?`;
      } else {
        tag.textContent = `${r.name.toUpperCase()} [${r.type.toUpperCase()}]`;
      }
    }
  }

  hideWatchIndicators() {
    for (const el of this.watchEls.values()) el.style.opacity = '0';
  }

  showToast(title, detail = '', tone = 'cyan') {
    const t = document.createElement('div');
    t.className = `toast toast-${tone}`;
    t.innerHTML = `<div class="toast-title">${title}</div>${detail ? `<div class="toast-detail">${detail}</div>` : ''}`;
    this.toastBox.prepend(t);
    while (this.toastBox.children.length > 4) this.toastBox.lastChild.remove();
    setTimeout(() => t.classList.add('out'), 4100);
    setTimeout(() => t.remove(), 4700);
  }

  openLog(log) {
    document.getElementById('log-title').textContent = log.title;
    document.getElementById('log-meta').textContent = `${log.author}  ·  ${log.timestamp}`;
    const bodyEl = document.getElementById('log-body');
    bodyEl.innerHTML = '';
    for (const para of log.body) {
      const p = document.createElement('p');
      p.textContent = para;
      bodyEl.appendChild(p);
    }
  }

  renderRobotInspector(robot, allRobots) {
    this.inspectedRobotId = robot.id;

    // Robot switcher tabs
    const tabs = document.getElementById('inspect-tabs');
    tabs.innerHTML = '';
    for (const r of allRobots) {
      const b = document.createElement('button');
      b.className = `tab-btn ${r.id === robot.id ? 'active' : ''}`;
      b.innerHTML = `<span class="dot" style="background:${r.archetype.accentHex}"></span>${r.name}`;
      b.addEventListener('click', () => this.cb.onSelectInspectRobot?.(r.id));
      tabs.appendChild(b);
    }

    document.getElementById('insp-name').textContent = `${robot.id} // ${robot.name.toUpperCase()}`;
    const badge = document.getElementById('insp-type');
    badge.textContent = robot.archetype.title;
    badge.style.color = robot.archetype.accentHex;
    badge.style.borderColor = robot.archetype.accentHex;

    document.getElementById('insp-desc').textContent = robot.archetype.description;
    document.getElementById('insp-state').textContent = robot.state.toUpperCase();
    document.getElementById('insp-obj').textContent = robot.objective;
    document.getElementById('insp-last').textContent = robot.lastObserved || 'None yet — perform an action in sight.';
    document.getElementById('insp-demos').textContent = String(robot.totalDemonstrationsSeen);

    const prog = robot.getOverallProgress();
    document.getElementById('insp-prog-val').textContent = `${prog}%`;
    document.getElementById('insp-prog-bar').style.width = `${prog}%`;

    // Learned behaviors
    const behEl = document.getElementById('insp-behaviors');
    behEl.innerHTML = '';
    if (robot.learnedBehaviors.size === 0) {
      behEl.innerHTML = `<div class="empty-note">No behaviors recorded yet. Demonstrate pickups, doors, batteries, repairs, crates, or throws within ${robot.name}'s line of sight.</div>`;
    } else {
      for (const b of robot.learnedBehaviors.values()) {
        const card = document.createElement('div');
        card.className = 'beh-card';
        const seqTxt = (b.sequence || [b.actionType]).map((s) => ACTION_LABELS[s] || s).join(' → ');
        card.innerHTML = `
          <div class="beh-head">
            <strong>${b.label}</strong>
            <span class="beh-src">src: ${b.source}</span>
          </div>
          <div class="beh-seq">${seqTxt}</div>
          <div class="beh-stats">
            <span>CONF ${Math.round(b.confidence * 100)}%</span>
            <span>MAST ${Math.round(b.mastery * 100)}%</span>
            <span>OK ${b.successes} / FAIL ${b.failures}</span>
            <button class="mini-purge" data-act="${b.actionType}">FORGET</button>
          </div>
          <div class="mini-bar"><div style="width:${Math.round(b.mastery * 100)}%"></div></div>
        `;
        card.querySelector('.mini-purge').addEventListener('click', () => {
          this.cb.onForgetBehavior?.(robot.id, b.actionType);
        });
        behEl.appendChild(card);
      }
    }

    // Spatial object memory
    const objEl = document.getElementById('insp-objects');
    objEl.innerHTML = '';
    if (robot.objectMemory.size === 0) {
      objEl.innerHTML = `<div class="empty-note">No objects scanned yet.</div>`;
    } else {
      for (const om of Array.from(robot.objectMemory.values()).slice(0, 10)) {
        const row = document.createElement('div');
        row.className = 'mem-row';
        row.innerHTML = `<span class="mem-kind">${om.kind.toUpperCase()}</span><span>${om.label}</span><span class="mem-room">${om.room}</span>`;
        objEl.appendChild(row);
      }
    }

    // Episodic memory stream
    const epEl = document.getElementById('insp-episodes');
    epEl.innerHTML = '';
    if (robot.episodicMemory.length === 0) {
      epEl.innerHTML = `<div class="empty-note">Episodic log empty.</div>`;
    } else {
      for (const ep of robot.episodicMemory.slice(0, 12)) {
        const row = document.createElement('div');
        row.className = `ep-row ${ep.success === false ? 'fail' : ''}`;
        row.innerHTML = `<span class="ep-time">${ep.timeStr || ''}</span><span>${ep.summary}</span>`;
        epEl.appendChild(row);
      }
    }
  }
}
