// Dynamic Work Order / Task Director for MIMIC
// Spawns rotating facility maintenance, power, salvage, and operator/bot tasks so the facility feels alive.

const TASK_TEMPLATES = [
  {
    id: 'repair_atrium',
    kind: 'repair',
    junctionId: 'ATRIUM_JUNC',
    owner: 'bot',
    assignedBot: 'UNIT-E1',
    assignedName: 'Gauge',
    reward: 45,
    title: 'Gauge [ENG]: Atrium Conduit Junction',
    detail: 'Repair sparking junction on the Atrium west pillar (Wrench or Gauge).',
  },
  {
    id: 'repair_corridor',
    kind: 'repair',
    junctionId: 'CORR_JUNC',
    owner: 'bot',
    assignedBot: 'UNIT-E1',
    assignedName: 'Gauge',
    reward: 50,
    title: 'Gauge [ENG]: Spine Power Junction',
    detail: 'Repair the Main Corridor junction to stabilize corridor voltage.',
  },
  {
    id: 'repair_storage',
    kind: 'repair',
    junctionId: 'STG_JUNC',
    owner: 'coop',
    assignedBot: 'UNIT-E1',
    assignedName: 'Gauge',
    reward: 45,
    title: 'Fault: Storage Lift Junction',
    detail: 'Repair Storage Bay north junction (Operator wrench or Engineer).',
  },
  {
    id: 'repair_power',
    kind: 'repair',
    junctionId: 'PWR_JUNC',
    owner: 'operator',
    assignedBot: null,
    assignedName: 'Operator',
    reward: 55,
    title: 'Operator: Coolant Valve Panel',
    detail: 'Check & repair the Reactor Hall west coolant junction.',
  },
  {
    id: 'salvage_crate',
    kind: 'salvage',
    owner: 'bot',
    assignedBot: 'UNIT-W1',
    assignedName: 'Mule',
    reward: 35,
    title: 'Mule [WORK]: Clear Cargo Crate',
    detail: 'Haul an unstored cargo crate onto the Salvage Pad in Bay B.',
  },
  {
    id: 'salvage_crate_2',
    kind: 'salvage',
    owner: 'bot',
    assignedBot: 'UNIT-W2',
    assignedName: 'Fork',
    reward: 35,
    title: 'Fork [WORK]: Stage Salvage Crate',
    detail: 'Move a spare crate into Storage Bay B drop pad.',
  },
  {
    id: 'power_socket',
    kind: 'battery',
    owner: 'coop',
    assignedBot: 'UNIT-W1',
    assignedName: 'Mule',
    reward: 55,
    title: 'Grid: Deliver Power Cell',
    detail: 'Install a charged Power Cell into an offline Reactor or Relay socket.',
  },
  {
    id: 'cycle_door',
    kind: 'door',
    owner: 'bot',
    assignedBot: 'UNIT-X1',
    assignedName: 'Scout',
    reward: 30,
    title: 'Scout [EXPLORE]: Cycle Bulkhead',
    detail: 'Operate any closed unlocked bulkhead panel to verify pneumatics.',
  },
  {
    id: 'terminal_diag',
    kind: 'terminal',
    owner: 'operator',
    assignedBot: null,
    assignedName: 'Operator',
    reward: 40,
    title: 'Operator: Audit Terminal Logs',
    detail: 'Access any facility computer terminal to refresh telemetry.',
  },
  {
    id: 'pylon_surge',
    kind: 'security',
    owner: 'bot',
    assignedBot: 'UNIT-G1',
    assignedName: 'Aegis',
    reward: 65,
    title: 'Aegis [GUARD]: Suppress Arc Pylon',
    detail: 'Neutralize Arc Pylon #4 with ballast or the Security Console.',
  },
];

export class TaskDirector {
  constructor(facility, propManager, callbacks = {}) {
    this.facility = facility;
    this.props = propManager;
    this.cb = callbacks; // onSpawn(task), onComplete(task, actorName), onExpire(task)
    this.activeTasks = [];
    this.completedCount = 0;
    this.spawnTimer = 11.0; // First dynamic task arrives shortly after entering facility!
    this.seq = 1;
    this.hasExitedCryo = false;
  }

  reset() {
    this.activeTasks = [];
    this.completedCount = 0;
    this.spawnTimer = 11.0;
    this.seq = 1;
    this.hasExitedCryo = false;
  }

  notifyExitedCryo() {
    if (this.hasExitedCryo) return;
    this.hasExitedCryo = true;
    this.spawnTimer = Math.min(this.spawnTimer, 3.5);
  }

  serialize() {
    return {
      completedCount: this.completedCount,
      seq: this.seq,
      activeTasks: this.activeTasks.map((t) => ({ ...t })),
    };
  }

  deserialize(data) {
    if (!data) return;
    this.completedCount = data.completedCount || 0;
    this.seq = data.seq || 1;
    this.activeTasks = Array.isArray(data.activeTasks) ? data.activeTasks : [];
    for (const t of this.activeTasks) {
      if (t.kind === 'repair' && t.junctionId) {
        this.facility.setJunctionDamaged(t.junctionId, true);
      }
    }
  }

  _canUseTemplate(tpl) {
    if (this.activeTasks.some((t) => t.templateId === tpl.id)) return false;
    if (tpl.kind === 'repair') {
      const j = this.facility.junctions.get(tpl.junctionId);
      if (!j || j.damaged) return false;
      return true;
    }
    if (tpl.kind === 'battery') {
      return Array.from(this.facility.sockets.values()).some((s) => !s.powered);
    }
    if (tpl.kind === 'salvage') {
      const sp = this.facility.salvagePad;
      return this.props.props.some(
        (p) => p.kind === 'crate' && !p.socketedIn && !p.heldBy &&
          (Math.abs(p.mesh.position.x - sp.x) > 2.2 || Math.abs(p.mesh.position.z - sp.z) > 2.0)
      );
    }
    if (tpl.kind === 'security') {
      return this.facility.pylonActive;
    }
    return true;
  }

  spawnTask(forcedId = null) {
    if (this.activeTasks.length >= 3) return null;
    const pool = forcedId
      ? TASK_TEMPLATES.filter((t) => t.id === forcedId && this._canUseTemplate(t))
      : TASK_TEMPLATES.filter((t) => this._canUseTemplate(t));
    if (pool.length === 0) return null;

    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const task = {
      uid: `TASK-${this.seq++}`,
      templateId: tpl.id,
      kind: tpl.kind,
      owner: tpl.owner, // 'operator' | 'bot' | 'coop'
      assignedBot: tpl.assignedBot || null,
      assignedName: tpl.assignedName || null,
      reward: tpl.reward || 40,
      title: tpl.title,
      detail: tpl.detail,
      junctionId: tpl.junctionId || null,
      timeLeft: tpl.owner === 'operator' ? 120 : 145,
      maxTime: tpl.owner === 'operator' ? 120 : 145,
    };

    if (task.kind === 'repair' && task.junctionId) {
      this.facility.setJunctionDamaged(task.junctionId, true);
    }

    this.activeTasks.push(task);
    this.cb.onSpawn?.(task);
    return task;
  }

  completeByEvent(kind, meta = {}, actorName = 'Operator') {
    for (let i = this.activeTasks.length - 1; i >= 0; i--) {
      const t = this.activeTasks[i];
      if (t.kind !== kind) continue;
      if (kind === 'repair' && t.junctionId && meta.junctionId && t.junctionId !== meta.junctionId) {
        continue;
      }
      this.activeTasks.splice(i, 1);
      this.completedCount += 1;
      this.cb.onComplete?.(t, actorName);
      return t;
    }
    return null;
  }

  update(dt) {
    // Tick active task countdowns
    for (let i = this.activeTasks.length - 1; i >= 0; i--) {
      const t = this.activeTasks[i];
      t.timeLeft -= dt;
      if (t.timeLeft <= 0) {
        this.activeTasks.splice(i, 1);
        this.cb.onExpire?.(t);
      }
    }

    // Periodically generate new tasks so both operator and bots stay busy!
    if (this.hasExitedCryo && this.activeTasks.length < 3) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnTask();
        this.spawnTimer = 28 + Math.random() * 18;
      }
    }
  }
}
