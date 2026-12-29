// Complete abandoned futuristic research facility for MIMIC
// Single source of truth for architectural geometry, PBR materials, doors, windows, elevator, machines, lights, and collisions.

import * as THREE from 'three';
import { DOORS, JUNCTION_DEFS, ROOMS, PALETTE } from './constants.js';
import {
  addPipe,
  addHangingCable,
  addLightCone,
  createBeveledBox,
  createBoxCollider,
  createColliderFromCenter,
} from './geometryUtils.js';

export class Facility {
  constructor(scene, mats, particles) {
    this.scene = scene;
    this.mats = mats;
    this.particles = particles;
    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.colliders = []; // Static solid AABBs { minX, minY, minZ, maxX, maxY, maxZ, tag }
    this.sightBlockers = []; // Solid opaque walls/closed doors for robot LOS
    this.surfaces = []; // Walkable elevated decks { minX, maxX, minZ, maxZ, y, id }
    this.interactables = []; // Raycastable panels, sockets, terminals, buttons
    this.doors = new Map();
    this.sockets = new Map();
    this.junctions = new Map();
    this.flickerLights = [];
    this.roomLights = [];
    this.conduitMats = [];
    this.cameras = [];
    this.turbineRotor = null;
    this.turbineCoreMat = null;
    this.holoRing = null;
    this.holoNodes = [];
    this.labCoreRings = [];
    this.arcPylon = null;
    this.elevator = null;
    this.salvagePad = null;
    this.relayRepair = null;
    this.secConsole = null;
    this.powerLevel = 0; // 0..3 reactor sockets
    this.relayRepaired = false;
    this.relayPowered = false;
    this.pylonActive = true;
    this.pylonHp = 3;
    this.salvageCount = 0;
    this.time = 0;
    this.emergencyActive = false;
    this.emergencyUrgency = 0;
    this.blackoutAmount = 0;
    this.failureMarker = null;
    this.failureLight = null;

    this._buildRooms();
    this._buildWallsAndDoors();
    this._buildArchitectureDetails();
    this._buildCryoBay();
    this._buildAtrium();
    this._buildStorageBay();
    this._buildRelayRoom();
    this._buildCorridor();
    this._buildPowerHall();
    this._buildResearchLab();
    this._buildSecurityBay();
    this._buildWallJunctions();
    this._buildLighting();
    this._buildFailureBeacon();
  }

  _addCollider(minX, minY, minZ, maxX, maxY, maxZ, blocksSight = true, tag = 'wall') {
    const c = createBoxCollider(minX, minY, minZ, maxX, maxY, maxZ, tag);
    this.colliders.push(c);
    if (blocksSight) this.sightBlockers.push(c);
    return c;
  }

  _addMeshBox(w, h, d, x, y, z, mat, { collide = true, blocksSight = true, castShadow = false, receiveShadow = true, tag = 'solid' } = {}) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    this.root.add(mesh);
    if (collide) {
      this._addCollider(x - w / 2, y - h / 2, z - d / 2, x + w / 2, y + h / 2, z + d / 2, blocksSight, tag);
    }
    return mesh;
  }

  _buildRooms() {
    const floorMap = {
      cryo: 'floorLab',
      hub: 'floorConcrete',
      corridor: 'floorConcrete',
      storage: 'floorConcrete',
      maintenance: 'floorPower',
      lab: 'floorLab',
      power: 'floorPower',
      security: 'floorConcrete',
    };

    for (const r of ROOMS) {
      const w = r.xMax - r.xMin;
      const d = r.zMax - r.zMin;
      const cx = (r.xMin + r.xMax) * 0.5;
      const cz = (r.zMin + r.zMax) * 0.5;

      const fKey = floorMap[r.theme] === 'floorLab' ? 'lab' : floorMap[r.theme] === 'floorPower' ? 'power' : 'concrete';
      const fMat = this.mats.makeFloorMatClone(fKey, Math.max(1, Math.round(w / 4)), Math.max(1, Math.round(d / 4)));
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), fMat);
      floor.rotation.x = -Math.PI * 0.5;
      floor.position.set(cx, 0, cz);
      floor.receiveShadow = true;
      this.root.add(floor);

      const cMat = this.mats.ceiling.clone();
      cMat.map = this.mats.ceiling.map.clone();
      cMat.map.repeat.set(Math.max(1, Math.round(w / 3.5)), Math.max(1, Math.round(d / 3.5)));
      cMat.map.needsUpdate = true;
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), cMat);
      ceil.rotation.x = Math.PI * 0.5;
      ceil.position.set(cx, r.height, cz);
      this.root.add(ceil);
    }
  }

  // Helper to build a wall segment along X (fixed z) or Z (fixed x), supporting door openings and glass windows
  _buildWallSegment(axis, fixedCoord, start, end, height, wallMatKey, openings = []) {
    const t = 0.56;
    const sorted = [...openings].sort((a, b) => a.pos - b.pos);
    let cursor = start;

    const placeSolid = (s, e, y0, y1, isGlass = false) => {
      const len = e - s;
      const h = y1 - y0;
      if (len < 0.05 || h < 0.05) return;
      const mid = (s + e) * 0.5;
      const cy = (y0 + y1) * 0.5;

      if (isGlass) {
        const gW = axis === 'x' ? len : 0.08;
        const gD = axis === 'x' ? 0.08 : len;
        const gx = axis === 'x' ? mid : fixedCoord;
        const gz = axis === 'x' ? fixedCoord : mid;
        const glass = new THREE.Mesh(new THREE.BoxGeometry(gW, h, gD), this.mats.glass);
        glass.position.set(gx, cy, gz);
        this.root.add(glass);
        // Glass blocks movement but NOT robot line-of-sight!
        this._addCollider(gx - gW / 2 - 0.14, y0, gz - gD / 2 - 0.14, gx + gW / 2 + 0.14, y1, gz + gD / 2 + 0.14, false, 'glass');

        // Window vertical mullions
        const num = Math.max(1, Math.floor(len / 2.6));
        for (let i = 1; i < num; i++) {
          const mp = s + (len * i) / num;
          const mx = axis === 'x' ? mp : fixedCoord;
          const mz = axis === 'x' ? fixedCoord : mp;
          const mul = new THREE.Mesh(new THREE.BoxGeometry(axis === 'x' ? 0.12 : 0.22, h, axis === 'x' ? 0.22 : 0.12), this.mats.darkMetal);
          mul.position.set(mx, cy, mz);
          this.root.add(mul);
        }
        return;
      }

      const w = axis === 'x' ? len : t;
      const d = axis === 'x' ? t : len;
      const x = axis === 'x' ? mid : fixedCoord;
      const z = axis === 'x' ? fixedCoord : mid;
      const mat = this.mats.makeWallMatClone(wallMatKey, Math.max(1, Math.round(len / 4.2)), 1);
      this._addMeshBox(w, h, d, x, cy, z, mat, { collide: true, blocksSight: true, receiveShadow: true });
    };

    for (const op of sorted) {
      const s = op.pos - op.width * 0.5;
      const e = op.pos + op.width * 0.5;
      placeSolid(cursor, s, 0, height, false);
      if (op.type === 'window') {
        placeSolid(s, e, 0, op.sill ?? 1.15, false);
        placeSolid(s, e, op.sill ?? 1.15, op.top ?? 3.3, true);
        placeSolid(s, e, op.top ?? 3.3, height, false);
        // Sill metal trim
        const mx = axis === 'x' ? op.pos : fixedCoord;
        const mz = axis === 'x' ? fixedCoord : op.pos;
        const sw = axis === 'x' ? op.width + 0.12 : t + 0.12;
        const sd = axis === 'x' ? t + 0.12 : op.width + 0.12;
        const sillMesh = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.12, sd), this.mats.steel);
        sillMesh.position.set(mx, op.sill ?? 1.15, mz);
        this.root.add(sillMesh);
        const topMesh = sillMesh.clone();
        topMesh.position.y = op.top ?? 3.3;
        this.root.add(topMesh);
      } else {
        // Door or open archway transom
        placeSolid(s, e, op.height, height, false);
      }
      cursor = e;
    }
    placeSolid(cursor, end, 0, height, false);
  }

  _buildWallsAndDoors() {
    // Cryo outer walls
    this._buildWallSegment('x', 26, -8.3, 8.3, 4.8, 'lab');
    this._buildWallSegment('z', -8, 12, 26, 4.8, 'lab');
    this._buildWallSegment('z', 8, 12, 26, 4.8, 'lab');
    // Cryo <-> Atrium wall (z=12) with DOOR_WAKE + observation glass windows
    this._buildWallSegment('x', 12, -10, 10, 6.8, 'hub', [
      { type: 'window', pos: -4.8, width: 3.4, sill: 1.2, top: 3.2 },
      { type: 'door', pos: 0, width: 3.2, height: 3.2 },
      { type: 'window', pos: 4.8, width: 3.4, sill: 1.2, top: 3.2 },
    ]);

    // Atrium outer side walls (z: -4..12) with doors to Storage & Relay transfer halls + windows!
    this._buildWallSegment('z', -10, -4, 12, 6.8, 'hub', [
      { type: 'window', pos: -0.6, width: 3.2, sill: 1.3, top: 3.3 },
      { type: 'door', pos: 4, width: 3.2, height: 3.2 },
      { type: 'window', pos: 8.6, width: 3.2, sill: 1.3, top: 3.3 },
    ]);
    this._buildWallSegment('z', 10, -4, 12, 6.8, 'hub', [
      { type: 'window', pos: -0.6, width: 3.2, sill: 1.3, top: 3.3 },
      { type: 'door', pos: 4, width: 3.2, height: 3.2 },
      { type: 'window', pos: 8.6, width: 3.2, sill: 1.3, top: 3.3 },
    ]);

    // Transfer halls (x: -14..-10 & 10..14, z: 1..7)
    this._buildWallSegment('x', 1, -14.3, -9.7, 4.6, 'corr');
    this._buildWallSegment('x', 7, -14.3, -9.7, 4.6, 'corr');
    this._buildWallSegment('x', 1, 9.7, 14.3, 4.6, 'corr');
    this._buildWallSegment('x', 7, 9.7, 14.3, 4.6, 'corr');

    // Storage Bay walls (x: -32..-14, z: -4..16)
    this._buildWallSegment('z', -32, -4, 16, 5.8, 'storage');
    this._buildWallSegment('x', 16, -32.3, -13.7, 5.8, 'storage');
    this._buildWallSegment('z', -14, -4, 16, 5.8, 'storage', [
      { type: 'door', pos: 4, width: 3.6, height: 3.3 }, // open archway into transfer hall
    ]);

    // Relay Bay walls (x: 14..32, z: -4..16)
    this._buildWallSegment('z', 32, -4, 16, 5.8, 'power');
    this._buildWallSegment('x', 16, 13.7, 32.3, 5.8, 'power');
    this._buildWallSegment('z', 14, -4, 16, 5.8, 'power', [
      { type: 'door', pos: 4, width: 3.6, height: 3.3 },
    ]);

    // South wall of Main Corridor (z = -4, x: -32..32)
    this._buildWallSegment('x', -4, -32.3, -14, 5.8, 'storage', [
      { type: 'door', pos: -22, width: 3.2, height: 3.2 },
    ]);
    this._buildWallSegment('x', -4, -14, -10, 5.0, 'corr');
    this._buildWallSegment('x', -4, -10, 10, 6.8, 'hub', [
      { type: 'window', pos: -5.4, width: 4.0, sill: 1.1, top: 3.5 },
      { type: 'door', pos: 0, width: 3.4, height: 3.3 },
      { type: 'window', pos: 5.4, width: 4.0, sill: 1.1, top: 3.5 },
    ]);
    this._buildWallSegment('x', -4, 10, 14, 5.0, 'corr');
    this._buildWallSegment('x', -4, 14, 32.3, 5.8, 'power', [
      { type: 'door', pos: 22, width: 3.2, height: 3.2 },
    ]);

    // Corridor outer ends
    this._buildWallSegment('z', -32, -10.3, -3.7, 5.0, 'corr');
    this._buildWallSegment('z', 32, -10.3, -3.7, 5.0, 'corr');

    // North wall of Main Corridor (z = -10, x: -32..32) — observation glass into Lab, Power Hall & Security!
    this._buildWallSegment('x', -10, -32.3, -12, 5.6, 'lab', [
      { type: 'window', pos: -27.4, width: 4.0, sill: 1.15, top: 3.3 },
      { type: 'door', pos: -22, width: 3.2, height: 3.2 },
      { type: 'window', pos: -16.6, width: 4.0, sill: 1.15, top: 3.3 },
    ]);
    this._buildWallSegment('x', -10, -12, 12, 8.6, 'power', [
      { type: 'window', pos: -6.8, width: 5.8, sill: 1.1, top: 4.3 },
      { type: 'door', pos: 0, width: 3.8, height: 3.5 },
      { type: 'window', pos: 6.8, width: 5.8, sill: 1.1, top: 4.3 },
    ]);
    this._buildWallSegment('x', -10, 12, 32.3, 5.6, 'sec', [
      { type: 'window', pos: 16.6, width: 4.0, sill: 1.15, top: 3.3 },
      { type: 'door', pos: 22, width: 3.2, height: 3.2 },
      { type: 'window', pos: 27.4, width: 4.0, sill: 1.15, top: 3.3 },
    ]);

    // Lab outer walls (x: -32..-12, z: -28..-10)
    this._buildWallSegment('z', -32, -28.3, -10, 5.6, 'lab');
    this._buildWallSegment('x', -28, -32.3, -12, 5.6, 'lab');
    this._buildWallSegment('z', -12, -30.3, -10, 8.6, 'power'); // divider between Lab & Power Hall

    // Power Hall north wall
    this._buildWallSegment('x', -30, -12.3, 12.3, 8.6, 'power');

    // Security outer walls (x: 12..32, z: -28..-10)
    this._buildWallSegment('z', 12, -30.3, -10, 8.6, 'power');
    this._buildWallSegment('z', 32, -28.3, -10, 5.6, 'sec');
    this._buildWallSegment('x', -28, 12, 32.3, 5.6, 'sec');

    // Build interactive sliding doors with frames, locks, and dual-side wall panels
    for (const def of DOORS) {
      this._createDoor(def);
    }
  }

  _createDoor(def) {
    const group = new THREE.Group();
    group.position.set(def.x, 0, def.z);
    if (def.axis === 'z') group.rotation.y = Math.PI * 0.5;
    this.root.add(group);

    // Beveled armored frame
    const postGeo = createBeveledBox(0.32, def.height + 0.16, 0.78, 0.04, 1);
    const leftPost = new THREE.Mesh(postGeo, this.mats.darkMetal);
    leftPost.position.set(-def.width * 0.5 - 0.12, def.height * 0.5 + 0.08, 0);
    const rightPost = leftPost.clone();
    rightPost.position.x = def.width * 0.5 + 0.12;
    const lintel = new THREE.Mesh(createBeveledBox(def.width + 0.62, 0.36, 0.82, 0.04, 1), this.mats.darkMetal);
    lintel.position.set(0, def.height + 0.18, 0);
    const hazStrip = new THREE.Mesh(new THREE.BoxGeometry(def.width + 0.2, 0.12, 0.84), this.mats.hazard);
    hazStrip.position.set(0, def.height + 0.02, 0);
    group.add(leftPost, rightPost, lintel, hazStrip);

    // Split sliding armored blast leaves
    const leafW = def.width * 0.5 - 0.01;
    const leafGeo = createBeveledBox(leafW, def.height - 0.04, 0.22, 0.03, 1);
    const leafMat = def.id === 'DOOR_PWR' ? this.mats.yellowMetal : def.id === 'DOOR_LAB' ? this.mats.cyanArmor : this.mats.steel;
    const leftLeaf = new THREE.Mesh(leafGeo, leafMat);
    leftLeaf.position.set(-leafW * 0.5 - 0.01, def.height * 0.5, 0);
    leftLeaf.castShadow = true;
    const rightLeaf = new THREE.Mesh(leafGeo, leafMat);
    rightLeaf.position.set(leafW * 0.5 + 0.01, def.height * 0.5, 0);
    rightLeaf.castShadow = true;

    // Small reinforcement bars & glass slit per leaf
    const stripeMat = this.mats.darkMetal;
    for (const lf of [leftLeaf, rightLeaf]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(leafW * 0.85, 0.14, 0.26), stripeMat);
      bar.position.y = -0.35;
      lf.add(bar);
      const slit = new THREE.Mesh(new THREE.BoxGeometry(leafW * 0.45, 0.46, 0.25), this.mats.glass);
      slit.position.y = 0.42;
      lf.add(slit);
    }
    group.add(leftLeaf, rightLeaf);

    // Dynamic lock/status light bar above door (both sides)
    const statusMat = new THREE.MeshStandardMaterial({
      color: def.locked ? 0xa83d3d : 0x44c8d8,
      emissive: def.locked ? 0xc93f3f : 0x44c8d8,
      emissiveIntensity: 2.0,
    });
    const lightBar = new THREE.Mesh(new THREE.BoxGeometry(def.width * 0.65, 0.1, 0.88), statusMat);
    lightBar.position.set(0, def.height + 0.36, 0);
    group.add(lightBar);

    // Dual-side wall control panels
    const panelPositions = [
      { lx: def.width * 0.5 + 0.48, lz: 0.38, ry: 0 },
      { lx: -(def.width * 0.5 + 0.48), lz: -0.38, ry: Math.PI },
    ];
    const panelMeshes = [];
    for (const pp of panelPositions) {
      const box = new THREE.Mesh(createBeveledBox(0.28, 0.44, 0.12, 0.02, 1), this.mats.darkMetal);
      box.position.set(pp.lx, 1.32, pp.lz);
      box.rotation.y = pp.ry;
      const btn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.06), statusMat);
      btn.position.set(0, 0.04, 0.06);
      box.add(btn);
      box.userData.interact = { type: 'door_panel', doorId: def.id, label: def.label };
      btn.userData.interact = { type: 'door_panel', doorId: def.id, label: def.label };
      group.add(box);
      this.interactables.push(box, btn);
      panelMeshes.push(box);
    }

    // Colliders that disable smoothly when open
    const cw = def.axis === 'x' ? def.width : 0.45;
    const cd = def.axis === 'x' ? 0.45 : def.width;
    const col = this._addCollider(def.x - cw / 2, 0, def.z - cd / 2, def.x + cw / 2, def.height, def.z + cd / 2, true, 'door');

    const worldPanels = panelMeshes.map((pm) => {
      const v = new THREE.Vector3();
      pm.getWorldPosition(v);
      return v;
    });

    this.doors.set(def.id, {
      ...def,
      group,
      leftLeaf,
      rightLeaf,
      leafW,
      statusMat,
      openAmount: def.open ? 1 : 0,
      collider: col,
      panelPositions: worldPanels,
      autoCloseTimer: 0,
    });
  }

  setDoorOpen(doorId, isOpen) {
    const d = this.doors.get(doorId);
    if (!d) return false;
    if (d.locked && isOpen) return false;
    if (d.open === isOpen) return true;
    d.open = isOpen;
    d.autoCloseTimer = isOpen ? 16 : 0;
    return true;
  }

  unlockDoor(doorId) {
    const d = this.doors.get(doorId);
    if (!d) return;
    d.locked = false;
    d.statusMat.color.setHex(0x44c8d8);
    d.statusMat.emissive.setHex(0x44c8d8);
  }

  _addSign(title, subtitle, accent, x, y, z, rotY = 0, w = 2.6, h = 0.92) {
    const tex = this.mats.makeSignTexture(title, subtitle, accent);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: 0xffffff,
      emissiveIntensity: 0.48,
      roughness: 0.4,
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), [
      this.mats.darkMetal, this.mats.darkMetal, this.mats.darkMetal, this.mats.darkMetal, mat, this.mats.darkMetal,
    ]);
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    this.root.add(sign);
  }

  _addWorkbench(x, z, rotY = 0, w = 2.2, d = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const top = new THREE.Mesh(createBeveledBox(w, 0.1, d, 0.02, 1), this.mats.steel);
    top.position.y = 0.87;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(top);
    const legGeo = new THREE.BoxGeometry(0.1, 0.84, 0.1);
    for (const sx of [-w * 0.44, w * 0.44]) {
      for (const sz of [-d * 0.4, d * 0.4]) {
        const leg = new THREE.Mesh(legGeo, this.mats.darkMetal);
        leg.position.set(sx, 0.42, sz);
        g.add(leg);
      }
    }
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.05, d * 0.78), this.mats.darkMetal);
    shelf.position.y = 0.25;
    g.add(shelf);
    this.root.add(g);

    const hw = Math.abs(Math.cos(rotY)) * (w * 0.5) + Math.abs(Math.sin(rotY)) * (d * 0.5);
    const hd = Math.abs(Math.sin(rotY)) * (w * 0.5) + Math.abs(Math.cos(rotY)) * (d * 0.5);
    this._addCollider(x - hw, 0, z - hd, x + hw, 0.92, z + hd, false, 'bench');
    this.surfaces.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd, y: 0.92, id: 'bench' });
  }

  _addTerminal(id, label, x, z, rotY, header, lines, accent = '#44C8D8', logId = null) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    this.root.add(g);

    const ped = new THREE.Mesh(createBeveledBox(0.95, 1.05, 0.62, 0.04, 1), this.mats.darkMetal);
    ped.position.y = 0.525;
    ped.castShadow = true;
    g.add(ped);

    const deck = new THREE.Mesh(createBeveledBox(1.02, 0.08, 0.56, 0.02, 1), this.mats.steel);
    deck.position.set(0, 1.06, 0.14);
    deck.rotation.x = 0.2;
    g.add(deck);

    // Keyboard detail
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.02, 0.22), this.mats.rubber);
    kb.position.set(0, 1.11, 0.22);
    kb.rotation.x = 0.2;
    g.add(kb);

    // Screen housing + emissive CanvasTexture display
    const frame = new THREE.Mesh(createBeveledBox(1.08, 0.72, 0.12, 0.03, 1), this.mats.darkMetal);
    frame.position.set(0, 1.5, -0.14);
    frame.rotation.x = -0.14;
    g.add(frame);

    const scrTex = this.mats.makeScreenTexture(header, lines, accent);
    const scrMat = new THREE.MeshStandardMaterial({
      map: scrTex,
      emissiveMap: scrTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.95,
      roughness: 0.18,
    });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.6), scrMat);
    scr.position.set(0, 1.5, -0.075);
    scr.rotation.x = -0.14;
    g.add(scr);

    const data = { type: 'terminal', terminalId: id, logId, label };
    g.traverse((ch) => {
      ch.userData.interact = data;
      this.interactables.push(ch);
    });
    this._addCollider(x - 0.55, 0, z - 0.4, x + 0.55, 1.85, z + 0.4, false, 'terminal');
    return g;
  }

  _addBatterySocket(id, label, x, y, z, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    this.root.add(g);

    const base = new THREE.Mesh(createBeveledBox(0.96, 0.36, 0.96, 0.05, 1), this.mats.darkMetal);
    base.position.y = 0.18;
    base.castShadow = true;
    g.add(base);

    const cradle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.22, 16), this.mats.steel);
    cradle.position.y = 0.44;
    g.add(cradle);

    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xd98237,
      emissive: 0xd98237,
      emissiveIntensity: 1.5,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.036, 8, 20), rimMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.54;
    g.add(ring);

    // Back pylon indicator
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.14), this.mats.darkMetal);
    mast.position.set(0, 0.72, -0.36);
    g.add(mast);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.04), rimMat);
    bar.position.set(0, 0.82, -0.28);
    g.add(bar);

    const data = { type: 'socket', socketId: id, label };
    g.traverse((ch) => {
      ch.userData.interact = data;
      this.interactables.push(ch);
    });
    this._addCollider(x - 0.5, y, z - 0.5, x + 0.5, y + 1.25, z + 0.5, false, 'socket');

    const anchorWorld = new THREE.Vector3(x, y + 0.42, z);
    const sock = { id, label, group: g, rimMat, anchorWorld, powered: false, batteryId: null };
    this.sockets.set(id, sock);
    return sock;
  }

  _buildArchitectureDetails() {
    // Instanced structural pillars / steel I-beam ribs along corridor & atrium for low draw calls
    const beamGeo = new THREE.BoxGeometry(0.45, 5.0, 0.45);
    const positions = [
      // Corridor ribs
      [-28, 2.5, -4.3], [-16, 2.5, -4.3], [-6, 2.5, -4.3], [6, 2.5, -4.3], [16, 2.5, -4.3], [28, 2.5, -4.3],
      [-28, 2.5, -9.7], [-16, 2.5, -9.7], [-11.6, 2.5, -9.7], [11.6, 2.5, -9.7], [16, 2.5, -9.7], [28, 2.5, -9.7],
      // Atrium corner structural columns
      [-9.5, 3.4, -3.5], [9.5, 3.4, -3.5], [-9.5, 3.4, 11.5], [9.5, 3.4, 11.5],
      // Storage bay columns
      [-31.4, 2.9, 1.5], [-31.4, 2.9, 10.5], [-14.6, 2.9, 11.5],
      // Relay room columns
      [31.4, 2.9, 1.5], [31.4, 2.9, 10.5], [14.6, 2.9, 11.5],
    ];
    const inst = new THREE.InstancedMesh(beamGeo, this.mats.darkMetal, positions.length);
    const dummy = new THREE.Object3D();
    positions.forEach((p, idx) => {
      dummy.position.set(p[0], p[1], p[2]);
      if (p[1] > 3) dummy.scale.set(1.25, 1.38, 1.25);
      else dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    this.root.add(inst);

    // Instanced floor debris / loose bolts / scattered paper pages for abandoned mood
    const paperGeo = new THREE.BoxGeometry(0.24, 0.008, 0.32);
    const paperSpots = [
      [-2.1, 15.6], [1.4, 14.2], [-3.8, 8.2], [2.9, 6.4], [-1.2, -1.8],
      [-17.4, 6.8], [-23.1, 3.2], [18.2, 8.4], [-19.2, -6.5], [14.6, -7.2],
      [-20.5, -16.8], [19.4, -14.8], [-3.6, -16.2],
    ];
    const papers = new THREE.InstancedMesh(paperGeo, this.mats.paper, paperSpots.length);
    paperSpots.forEach((pt, idx) => {
      dummy.position.set(pt[0], 0.01, pt[1]);
      dummy.rotation.set(0, idx * 1.13, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      papers.setMatrixAt(idx, dummy.matrix);
    });
    papers.instanceMatrix.needsUpdate = true;
    this.root.add(papers);

    // Overhead industrial pipes running through the main corridor spine & Atrium
    addPipe(this.root, new THREE.Vector3(-31, 4.35, -5.2), new THREE.Vector3(31, 4.35, -5.2), 0.16, this.mats.steel, this.mats.darkMetal);
    addPipe(this.root, new THREE.Vector3(-31, 4.55, -8.8), new THREE.Vector3(31, 4.55, -8.8), 0.22, this.mats.rust, this.mats.darkMetal);
    addPipe(this.root, new THREE.Vector3(-9.2, 5.6, -3.5), new THREE.Vector3(-9.2, 5.6, 11.5), 0.18, this.mats.steel, this.mats.darkMetal);
    addPipe(this.root, new THREE.Vector3(9.2, 5.6, -3.5), new THREE.Vector3(9.2, 5.6, 11.5), 0.18, this.mats.rust, this.mats.darkMetal);

    // Hanging sagging cables
    addHangingCable(this.root, new THREE.Vector3(-8, 4.4, -5.2), new THREE.Vector3(-2, 4.4, -6.2), 0.72, 0.036, this.mats.rubber);
    addHangingCable(this.root, new THREE.Vector3(12, 4.5, -8.5), new THREE.Vector3(19, 4.5, -7.2), 0.85, 0.04, this.mats.rubber);
    addHangingCable(this.root, new THREE.Vector3(-22, 5.1, 2.0), new THREE.Vector3(-16, 5.1, 5.2), 1.05, 0.035, this.mats.rubber);
    addHangingCable(this.root, new THREE.Vector3(17, 5.0, 2.0), new THREE.Vector3(24, 5.0, 6.2), 0.95, 0.04, this.mats.rubber);

    // Security wall cameras that subtly pan toward the player
    const camSpots = [
      { x: -9.4, y: 3.9, z: 9.8, baseRot: -Math.PI * 0.75 },
      { x: 9.4, y: 3.9, z: -2.6, baseRot: Math.PI * 0.25 },
      { x: 0, y: 4.1, z: -4.55, baseRot: Math.PI },
      { x: 13.0, y: 4.1, z: -11.0, baseRot: -Math.PI * 0.25 },
    ];
    for (const cs of camSpots) {
      const mount = new THREE.Group();
      mount.position.set(cs.x, cs.y, cs.z);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), this.mats.darkMetal);
      mount.add(bracket);
      const head = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.34), this.mats.pearlShell);
      body.position.set(0, -0.08, 0.14);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), this.mats.emissiveRed);
      led.position.set(0.06, -0.04, 0.31);
      head.add(body, led);
      mount.add(head);
      this.root.add(mount);
      this.cameras.push({ head, pos: new THREE.Vector3(cs.x, cs.y, cs.z), baseRot: cs.baseRot });
    }

    // Power conduits embedded on floors linking Relay & Reactor to Atrium!
    const makeConduit = (x, z, w, d) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x26323a,
        emissive: 0xd98237,
        emissiveIntensity: 0.35,
        roughness: 0.4,
      });
      this.conduitMats.push(mat);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, d), mat);
      mesh.position.set(x, 0.015, z);
      this.root.add(mesh);
    };
    makeConduit(0, -10.5, 0.28, 12);
    makeConduit(0, -0.5, 0.28, 8);
    makeConduit(10.5, -7, 21, 0.26);
    makeConduit(-10.5, -7, 21, 0.26);
    makeConduit(22, -1.5, 0.26, 12);
  }

  _buildCryoBay() {
    // Player wakeup Cryo Pod (left of spawn view!)
    const pod = new THREE.Group();
    pod.position.set(-4.2, 0, 20.6);
    pod.rotation.y = 0.55;
    this.root.add(pod);

    const base = new THREE.Mesh(createBeveledBox(1.5, 0.55, 2.7, 0.06, 2), this.mats.darkMetal);
    base.position.y = 0.275;
    base.castShadow = true;
    pod.add(base);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 2.25), this.mats.pearlShell);
    pad.position.y = 0.58;
    pod.add(pad);
    const glowBed = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 2.0), this.mats.emissiveCyan);
    glowBed.position.y = 0.64;
    pod.add(glowBed);

    // Open hinged glass canopy
    const glassArc = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 2.15, 16, 1, true, 0, Math.PI), this.mats.glass);
    glassArc.rotation.z = Math.PI * 0.5;
    glassArc.rotation.y = Math.PI * 0.5;
    glassArc.position.set(-0.55, 1.32, 0);
    pod.add(glassArc);
    this._addCollider(-5.3, 0, 19.3, -3.1, 1.8, 21.9, false, 'cryopod');

    // Cryo Workbench right of spawn (holds Battery #01 and Wrench #01)
    this._addWorkbench(2.5, 18.0, Math.PI * 0.5, 2.4, 1.0);
    this._addWorkbench(-1.8, 18.5, 0, 1.6, 0.85);

    // Grate floor accent
    const grate = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 6.2), this.mats.grate);
    grate.rotation.x = -Math.PI * 0.5;
    grate.position.set(0, 0.015, 17.5);
    this.root.add(grate);

    this._addSign('CRYO BAY 01', 'AIRLOCK -> ATRIUM', '#44C8D8', 0, 3.85, 12.35, 0, 2.8, 0.82);

    // Escaping gentle steam near cryo pod base
    this.particles.addSteamEmitter(new THREE.Vector3(-4.8, 0.5, 21.3), new THREE.Vector3(0.4, 0.8, 0.2), 0.28, [0.68, 0.88, 0.96]);
    addLightCone(this.root, new THREE.Vector3(-4.2, 4.7, 20.6), 0, 0, 0.55, 2.3, 4.6, PALETTE.coldCyan, 0.045);
  }

  _buildAtrium() {
    // Iconic central holographic facility routing table
    const table = new THREE.Group();
    table.position.set(0, 0, 4.2);
    this.root.add(table);

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.85, 0.88, 8), this.mats.darkMetal);
    plinth.position.y = 0.44;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    table.add(plinth);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.08, 10, 24), this.mats.steel);
    rim.rotation.x = Math.PI * 0.5;
    rim.position.y = 0.9;
    table.add(rim);
    const glassPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.06, 20), this.mats.glassOptic);
    glassPlate.position.y = 0.9;
    table.add(glassPlate);

    // Rotating hologram ring + 4 status nodes (3 reactor sockets + relay)
    this.holoRing = new THREE.Group();
    this.holoRing.position.y = 1.65;
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.022, 8, 36), this.mats.emissiveCyan);
    r1.rotation.x = Math.PI * 0.5;
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.018, 8, 28), this.mats.emissiveBlue);
    r2.rotation.x = Math.PI * 0.35;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), this.mats.emissiveCyan);
    this.holoRing.add(r1, r2, core);
    table.add(this.holoRing);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const mat = new THREE.MeshStandardMaterial({ color: 0xd98237, emissive: 0xd98237, emissiveIntensity: 1.8 });
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mat);
      node.position.set(Math.sin(ang) * 0.95, 1.35, Math.cos(ang) * 0.95);
      table.add(node);
      this.holoNodes.push(mat);
    }
    this._addCollider(-1.85, 0, 2.35, 1.85, 1.15, 6.05, false, 'holotable');

    // Atrium main status terminal
    this._addTerminal(
      'atrium_terminal',
      'Facility Status Terminal',
      3.4, 8.8, -0.55,
      'HELIX OS // GRID',
      ['POWER: 12% RESERVE', 'REACTOR: 0/3 CELLS', 'EAST RELAY: OFFLINE', 'LAB DOOR: LOCKED', 'PRESS [E] TO READ LOG'],
      '#44C8D8',
      'atrium_terminal'
    );

    // Directional signage above doors
    this._addSign('REACTOR HALL', 'MAIN SPINE CORRIDOR', '#D98237', 0, 4.35, -3.65, 0, 3.4, 0.96);
    this._addSign('STORAGE BAY B', 'SALVAGE & CELLS', '#B99A48', -9.62, 4.25, 4, Math.PI * 0.5, 3.0, 0.88);
    this._addSign('EAST RELAY', 'MAINTENANCE & GRID', '#44C8D8', 9.62, 4.25, 4, -Math.PI * 0.5, 3.0, 0.88);
    this._addSign('CRYO BAY 01', 'WAKE SECTOR', '#83DCEB', 0, 4.25, 11.65, Math.PI, 2.8, 0.84);

    // Vaulted ceiling steel trusses
    for (const tz of [-1.2, 4.0, 9.2]) {
      const truss = new THREE.Mesh(new THREE.BoxGeometry(19.6, 0.42, 0.48), this.mats.darkMetal);
      truss.position.set(0, 6.42, tz);
      this.root.add(truss);
    }

    // Subtle volumetric skylight cone
    addLightCone(this.root, new THREE.Vector3(0, 6.7, 4.2), 0, 0, 1.35, 3.8, 6.4, PALETTE.paleBlue, 0.042);
  }

  _buildStorageBay() {
    // Tall industrial storage shelving racks
    const rackSpots = [
      { x: -29.2, z: 1.5, rotY: Math.PI * 0.5 },
      { x: -29.2, z: 6.2, rotY: Math.PI * 0.5 },
      { x: -29.2, z: 11.2, rotY: Math.PI * 0.5 },
      { x: -16.6, z: 14.0, rotY: 0 },
      { x: -22.2, z: 14.0, rotY: 0 },
    ];
    for (const rs of rackSpots) {
      const r = new THREE.Group();
      r.position.set(rs.x, 0, rs.z);
      r.rotation.y = rs.rotY;
      for (const sx of [-1.5, 1.5]) {
        for (const sz of [-0.55, 0.55]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.4, 0.1), this.mats.darkMetal);
          post.position.set(sx, 1.7, sz);
          r.add(post);
        }
      }
      for (const sy of [0.3, 1.35, 2.4, 3.35]) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.25), this.mats.steel);
        shelf.position.y = sy;
        r.add(shelf);
      }
      // Static background decorative crates on upper shelves
      const dec1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 0.78), this.mats.rust);
      dec1.position.set(-0.75, 1.72, 0);
      const dec2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.6, 0.75), this.mats.darkMetal);
      dec2.position.set(0.65, 2.74, 0);
      r.add(dec1, dec2);
      this.root.add(r);

      const hw = Math.abs(Math.cos(rs.rotY)) * 1.6 + Math.abs(Math.sin(rs.rotY)) * 0.65;
      const hd = Math.abs(Math.sin(rs.rotY)) * 1.6 + Math.abs(Math.cos(rs.rotY)) * 0.65;
      this._addCollider(rs.x - hw, 0, rs.z - hd, rs.x + hw, 3.4, rs.z + hd, false, 'rack');
    }

    // Workbenches holding Keycard & Datapad
    this._addWorkbench(-27.8, 12.8, Math.PI * 0.5, 2.0, 0.9);
    this._addWorkbench(-16.8, 11.4, Math.PI * 0.5, 1.8, 0.9);

    // Interactive Salvage Drop Pad (teaches Worker robots to store crates!)
    const padX = -22.5;
    const padZ = 10.6;
    const pad = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 2.6), this.mats.hazard);
    pad.position.set(padX, 0.04, padZ);
    this.root.add(pad);
    const padInnerMat = new THREE.MeshStandardMaterial({
      color: 0x26323a,
      emissive: 0xb99a48,
      emissiveIntensity: 0.4,
      roughness: 0.5,
    });
    const padInner = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.09, 2.0), padInnerMat);
    padInner.position.set(padX, 0.045, padZ);
    this.root.add(padInner);
    for (const bx of [-1.45, 1.45]) {
      for (const bz of [-1.15, 1.15]) {
        const bol = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.55, 8), this.mats.yellowMetal);
        bol.position.set(padX + bx, 0.28, padZ + bz);
        this.root.add(bol);
      }
    }
    this.salvagePad = { x: padX, z: padZ, w: 3.0, d: 2.4, mat: padInnerMat };
    this._addSign('SALVAGE PAD', 'DROP CRATES HERE', '#B99A48', padX, 2.9, 15.65, Math.PI, 2.8, 0.78);
    this._addSign('STORAGE BAY B', 'NORTH LINK', '#B99A48', -22, 4.1, -3.65, 0, 2.6, 0.76);
  }

  _buildRelayRoom() {
    // Heavy copper/steel transformer bank
    const bank = new THREE.Mesh(createBeveledBox(3.4, 2.6, 1.8, 0.08, 2), this.mats.darkMetal);
    bank.position.set(27.6, 1.3, 6.2);
    bank.castShadow = true;
    this.root.add(bank);
    for (let i = 0; i < 3; i++) {
      const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.1, 14), this.mats.copper);
      coil.position.set(26.5 + i * 1.1, 1.3, 5.2);
      this.root.add(coil);
    }
    this._addCollider(25.8, 0, 4.9, 29.4, 2.6, 7.2, true, 'transformer');

    // Damaged sparking Repair Panel (Wrench / Engineer target!)
    const repGroup = new THREE.Group();
    repGroup.position.set(25.2, 0, 6.2);
    const repBox = new THREE.Mesh(createBeveledBox(0.95, 1.65, 0.95, 0.04, 1), this.mats.rust);
    repBox.position.y = 0.825;
    repBox.castShadow = true;
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.1, 0.06), this.mats.orangeMetal);
    door.position.set(-0.48, 0.9, 0.25);
    door.rotation.y = -0.8;
    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xd98237,
      emissive: 0xd98237,
      emissiveIntensity: 2.0,
    });
    const ind = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 0.14), lightMat);
    ind.position.set(-0.5, 1.15, 0);
    repGroup.add(repBox, door, ind);
    const repData = { type: 'repair_panel', panelId: 'RELAY_REPAIR', label: 'Auxiliary Relay Junction' };
    repGroup.traverse((ch) => {
      ch.userData.interact = repData;
      this.interactables.push(ch);
    });
    this.root.add(repGroup);
    this._addCollider(24.6, 0, 5.6, 25.8, 1.7, 6.8, false, 'repair');

    const sparkPos = new THREE.Vector3(24.75, 1.15, 6.2);
    const sparkEm = { pos: sparkPos, interval: 1.5, timer: 0.4, hex: 0xffa44a, active: true };
    this.particles.sparkEmitters.push(sparkEm);
    this.relayRepair = {
      id: 'RELAY_REPAIR',
      label: 'Auxiliary Relay Junction',
      group: repGroup,
      lightMat,
      sparkEm,
      pos: new THREE.Vector3(23.2, 0.9, 6.2),
      standPos: new THREE.Vector3(23.2, 0, 6.2),
      repaired: false,
      damaged: true,
    };
    this.junctions.set('RELAY_REPAIR', this.relayRepair);

    // Relay Battery Socket
    this._addBatterySocket('RELAY_SOCK', 'Auxiliary Relay Socket', 22.8, 0, 9.2, -Math.PI * 0.5);

    this._addWorkbench(24.4, 2.0, 0, 2.2, 1.0);
    this._addWorkbench(26.2, 7.4, Math.PI * 0.5, 1.6, 0.85);
    this.particles.addSteamEmitter(new THREE.Vector3(31.2, 2.8, 8.8), new THREE.Vector3(-0.9, 0.2, 0), 0.24, [0.8, 0.86, 0.9]);
    this._addSign('AUXILIARY RELAY', 'REPAIR + INSERT CELL', '#44C8D8', 22, 4.1, -3.65, 0, 3.0, 0.82);
  }

  _buildCorridor() {
    this._addSign('RESEARCH LAB', 'RESTRICTED // LEVEL 3', '#83DCEB', -22, 4.0, -9.6, 0, 2.8, 0.78);
    this._addSign('REACTOR HALL', 'AUTHORIZED PERSONNEL', '#D98237', 0, 4.2, -9.6, 0, 3.4, 0.86);
    this._addSign('SECURITY BAY', 'CAUTION: ARC HAZARD', '#A83D3D', 22, 4.0, -9.6, 0, 2.8, 0.78);
    // Floor warning hazard thresholds
    for (const dx of [-22, 0, 22]) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.65), this.mats.hazard);
      strip.rotation.x = -Math.PI * 0.5;
      strip.position.set(dx, 0.018, -9.15);
      this.root.add(strip);
    }
  }

  _buildPowerHall() {
    // Towering Fusion Turbine Core centerpiece
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, -20.5);
    this.root.add(coreGroup);

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.9, 0.75, 12), this.mats.darkMetal);
    plinth.position.y = 0.375;
    plinth.receiveShadow = true;
    coreGroup.add(plinth);
    const hazRing = new THREE.Mesh(new THREE.CylinderGeometry(3.96, 3.96, 0.16, 20), this.mats.hazard);
    hazRing.position.y = 0.1;
    coreGroup.add(hazRing);

    // Core glowing plasma tube
    this.turbineCoreMat = new THREE.MeshStandardMaterial({
      color: 0xd98237,
      emissive: 0xd98237,
      emissiveIntensity: 0.9,
      roughness: 0.18,
    });
    const plasma = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 7.2, 20), this.turbineCoreMat);
    plasma.position.y = 4.2;
    coreGroup.add(plasma);
    const outerGlass = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.48, 6.8, 20), this.mats.glassOptic);
    outerGlass.position.y = 4.2;
    coreGroup.add(outerGlass);

    // Spinning rotor fins & heavy magnetic coils
    this.turbineRotor = new THREE.Group();
    this.turbineRotor.position.y = 4.0;
    for (const ry of [-1.8, 0, 1.8]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.22, 10, 24), this.mats.steel);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.y = ry;
      ring.castShadow = true;
      this.turbineRotor.add(ring);
    }
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI * 2) / 6;
      const fin = new THREE.Mesh(createBeveledBox(0.32, 4.9, 0.55, 0.04, 1), this.mats.darkMetal);
      fin.position.set(Math.sin(ang) * 2.05, 0, Math.cos(ang) * 2.05);
      fin.rotation.y = ang;
      fin.castShadow = true;
      this.turbineRotor.add(fin);
    }
    coreGroup.add(this.turbineRotor);

    // Massive overhead coolant pipes connecting reactor to walls
    addPipe(this.root, new THREE.Vector3(-11.8, 6.9, -20.5), new THREE.Vector3(-2.0, 6.9, -20.5), 0.42, this.mats.steel, this.mats.darkMetal);
    addPipe(this.root, new THREE.Vector3(11.8, 6.9, -20.5), new THREE.Vector3(2.0, 6.9, -20.5), 0.42, this.mats.steel, this.mats.darkMetal);
    addPipe(this.root, new THREE.Vector3(0, 7.2, -29.8), new THREE.Vector3(0, 7.2, -22.2), 0.45, this.mats.rust, this.mats.darkMetal);

    // Collide with reactor base
    this._addCollider(-3.6, 0, -24.1, 3.6, 8.2, -16.9, true, 'reactor');

    // 3 Battery Sockets encircling the south apron of the reactor!
    this._addBatterySocket('GEN_SOCK_1', 'Reactor Socket Alpha', -3.6, 0, -15.2, 0.35);
    this._addBatterySocket('GEN_SOCK_2', 'Reactor Socket Beta', 0.0, 0, -14.8, 0);
    this._addBatterySocket('GEN_SOCK_3', 'Reactor Socket Gamma', 3.6, 0, -15.2, -0.35);

    // Elevated Control Overlook Catwalk (North end, y = 3.8m)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.24, 5.2), this.mats.grate);
    deck.position.set(0, 3.68, -27.2);
    deck.receiveShadow = true;
    this.root.add(deck);
    this.surfaces.push({ minX: -11.6, maxX: 11.6, minZ: -29.8, maxZ: -24.6, y: 3.8, id: 'catwalk' });
    // Safety railings along catwalk south edge (gap on east side for elevator!)
    const rail = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.08, 0.08), this.mats.yellowMetal);
    rail.position.set(-2.3, 4.82, -24.68);
    const railMid = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.05, 0.05), this.mats.steel);
    railMid.position.set(-2.3, 4.3, -24.68);
    this.root.add(rail, railMid);
    for (let rx = -11; rx <= 6.8; rx += 2.9) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.05, 0.08), this.mats.yellowMetal);
      post.position.set(rx, 4.3, -24.68);
      this.root.add(post);
    }
    this._addCollider(-11.6, 3.8, -24.8, 7.2, 5.0, -24.5, false, 'railing');

    // Overlook Archive Terminal (elevated reward!)
    this._addTerminal(
      'overlook_terminal',
      'Overlook Telemetry Archive',
      -2.0, -27.8, 0,
      'MIMIC // OVERLOOK',
      ['SURFACE LINK: READY', 'REACTOR OUTPUT: NOMINAL', 'ECOSYSTEM: ACTIVE', 'READ ARCHIVE [E]'],
      '#83DCEB',
      'overlook_terminal'
    );
    // Shift overlook terminal surface support height visually
    const lastTerm = this.root.children[this.root.children.length - 1];
    lastTerm.position.y = 3.8;
    // Update its collider Y range
    this.colliders[this.colliders.length - 1].minY = 3.8;
    this.colliders[this.colliders.length - 1].maxY = 5.6;

    // Working Vertical Freight Elevator (East side of Power Hall, connects y=0 to y=3.8!)
    const elX = 9.2;
    const elZ = -22.2;
    const platGroup = new THREE.Group();
    platGroup.position.set(elX, 0, elZ);
    const floorPlat = new THREE.Mesh(createBeveledBox(3.4, 0.22, 3.8, 0.04, 1), this.mats.darkMetal);
    floorPlat.position.y = -0.11;
    floorPlat.receiveShadow = true;
    platGroup.add(floorPlat);
    const hazRim = new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.08, 3.86), this.mats.hazard);
    hazRim.position.y = -0.02;
    platGroup.add(hazRim);
    // Back guide rail columns
    for (const gx of [elX - 1.75, elX + 1.75]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 8.2, 0.22), this.mats.steel);
      col.position.set(gx, 4.1, elZ - 1.85);
      this.root.add(col);
    }
    // Elevator control console right on the platform
    const elCtrl = new THREE.Mesh(createBeveledBox(0.38, 1.1, 0.34, 0.03, 1), this.mats.darkMetal);
    elCtrl.position.set(1.25, 0.55, 0.9);
    const elBtnMat = new THREE.MeshStandardMaterial({ color: 0xd98237, emissive: 0xd98237, emissiveIntensity: 1.6 });
    const elBtn = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.08), elBtnMat);
    elBtn.position.set(0, 0.22, 0.16);
    elCtrl.add(elBtn);
    elCtrl.userData.interact = { type: 'elevator', label: 'Freight Lift' };
    elBtn.userData.interact = { type: 'elevator', label: 'Freight Lift' };
    this.interactables.push(elCtrl, elBtn);
    platGroup.add(elCtrl);
    this.root.add(platGroup);

    // Bottom wall call button
    const callBot = new THREE.Mesh(createBeveledBox(0.34, 0.5, 0.18, 0.02, 1), this.mats.darkMetal);
    callBot.position.set(7.25, 1.25, -20.2);
    callBot.userData.interact = { type: 'elevator', label: 'Call Freight Lift' };
    this.interactables.push(callBot);
    this.root.add(callBot);

    const surf = { minX: elX - 1.7, maxX: elX + 1.7, minZ: elZ - 1.9, maxZ: elZ + 1.9, y: 0, id: 'elevator' };
    this.surfaces.push(surf);
    this.elevator = {
      group: platGroup,
      btnMat: elBtnMat,
      surface: surf,
      y: 0,
      targetY: 0,
      lowY: 0,
      highY: 3.8,
      x: elX,
      z: elZ,
    };

    // Volumetric glow cone down onto reactor turbine
    addLightCone(this.root, new THREE.Vector3(0, 8.5, -20.5), 0, 0, 1.8, 5.2, 8.0, PALETTE.coldCyan, 0.055);
    this.particles.addSteamEmitter(new THREE.Vector3(-4.2, 3.6, -22.2), new THREE.Vector3(0.5, 0.3, 0.4), 0.32, [0.78, 0.88, 0.96]);
  }

  _buildResearchLab() {
    // Rows of illuminated server racks
    for (const rz of [-16.5, -22.5]) {
      for (const rx of [-29.2, -15.2]) {
        const rack = new THREE.Mesh(createBeveledBox(1.25, 2.8, 2.4, 0.04, 1), this.mats.darkMetal);
        rack.position.set(rx, 1.4, rz);
        rack.castShadow = true;
        this.root.add(rack);
        for (let b = 0; b < 5; b++) {
          const led = new THREE.Mesh(
            new THREE.BoxGeometry(1.28, 0.08, 0.45),
            b % 2 === 0 ? this.mats.emissiveCyan : this.mats.emissiveBlue
          );
          led.position.set(rx, 0.55 + b * 0.46, rz + (b % 3 - 1) * 0.55);
          this.root.add(led);
        }
        this._addCollider(rx - 0.7, 0, rz - 1.3, rx + 0.7, 2.8, rz + 1.3, true, 'server');
      }
    }

    // Centerpiece Mimic Neural Core glass tank with orbiting rings
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 0.8, 16), this.mats.pearlShell);
    ped.position.set(-22, 0.4, -19.5);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 3.2, 18), this.mats.glassOptic);
    tube.position.set(-22, 2.4, -19.5);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.15, 0.5, 16), this.mats.darkMetal);
    cap.position.set(-22, 4.1, -19.5);
    this.root.add(ped, tube, cap);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55 + i * 0.14, 0.024, 8, 28), this.mats.emissiveCyan);
      ring.position.set(-22, 2.35, -19.5);
      this.root.add(ring);
      this.labCoreRings.push(ring);
    }
    this._addCollider(-23.4, 0, -20.9, -20.6, 4.2, -18.1, false, 'labcore');

    // Final Discovery Story Terminal!
    this._addTerminal(
      'lab_terminal',
      'MIMIC Core Archive Terminal',
      -22, -25.2, 0,
      'DR. VANCE // FINAL LOG',
      ['SUBJECT: PROJECT MIMIC', 'WHY YOU WOKE ALONE', 'THE SIX UNITS SAVED YOU', 'PRESS [E] TO DECRYPT'],
      '#83DCEB',
      'lab_terminal'
    );
    addLightCone(this.root, new THREE.Vector3(-22, 5.5, -19.5), 0, 0, 1.0, 2.8, 5.4, PALETTE.paleBlue, 0.06);
  }

  _buildSecurityBay() {
    // Malfunctioning Arc Pylon #4 (can be neutralized by thrown crates/scrap OR suppression console!)
    const px = 22.0;
    const pz = -21.8;
    const g = new THREE.Group();
    g.position.set(px, 0, pz);
    const base = new THREE.Mesh(createBeveledBox(1.5, 0.65, 1.5, 0.06, 1), this.mats.darkMetal);
    base.position.y = 0.325;
    base.castShadow = true;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 2.6, 10), this.mats.redArmor);
    shaft.position.y = 1.9;
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xd44646,
      emissive: 0xd44646,
      emissiveIntensity: 2.6,
    });
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), capMat);
    orb.position.y = 3.35;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 8, 20), capMat);
    halo.rotation.x = Math.PI * 0.5;
    halo.position.y = 2.65;
    g.add(base, shaft, orb, halo);
    this.root.add(g);

    const sparkEm = { pos: new THREE.Vector3(px, 3.2, pz), interval: 0.9, timer: 0.2, hex: 0xff5a5a, active: true };
    this.particles.sparkEmitters.push(sparkEm);
    this.arcPylon = { group: g, orb, halo, capMat, sparkEm, pos: new THREE.Vector3(px, 1.6, pz), pulseTimer: 3.5 };
    this._addCollider(px - 0.85, 0, pz - 0.85, px + 0.85, 3.6, pz + 0.85, true, 'pylon');

    // Suppression Override Console
    const consoleGrp = this._addTerminal(
      'sec_console',
      'Arc Suppression Console',
      15.8, -19.2, Math.PI * 0.5,
      'SECURITY // PYLON #4',
      ['STATUS: EMP SURGE', 'DAMAGE: CRITICAL', 'USE [E] TO SUPPRESS', 'OR THROW BALLAST'],
      '#D96A55',
      null
    );
    this.secConsole = consoleGrp;
    this._addWorkbench(16.4, -13.6, 0, 1.8, 0.9);
  }

  _buildWallJunctions() {
    for (const def of JUNCTION_DEFS) {
      if (!def.wallMounted) continue;
      const g = new THREE.Group();
      g.position.set(def.x, 0, def.z);
      g.rotation.y = def.rotY;

      const body = new THREE.Mesh(createBeveledBox(0.92, 1.18, 0.38, 0.04, 1), this.mats.darkMetal);
      body.position.y = 1.25;
      body.castShadow = true;
      g.add(body);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.96, 0.06), this.mats.steel);
      trim.position.set(0, 1.25, 0.19);
      g.add(trim);

      const lightMat = new THREE.MeshStandardMaterial({
        color: 0x44c8d8,
        emissive: 0x44c8d8,
        emissiveIntensity: 1.6,
      });
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.08), lightMat);
      strip.position.set(0.22, 1.28, 0.21);
      g.add(strip);

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.08), this.mats.yellowMetal);
      handle.position.set(-0.22, 1.24, 0.22);
      g.add(handle);

      const interactData = { type: 'repair_panel', panelId: def.id, label: def.label };
      g.traverse((ch) => {
        ch.userData.interact = interactData;
        this.interactables.push(ch);
      });
      this.root.add(g);

      const sparkPos = new THREE.Vector3(def.x, 1.25, def.z);
      const sparkEm = { pos: sparkPos, interval: 1.65, timer: 0.3, hex: 0xffa44a, active: false };
      this.particles.sparkEmitters.push(sparkEm);

      this.junctions.set(def.id, {
        id: def.id,
        label: def.label,
        room: def.room,
        group: g,
        lightMat,
        sparkEm,
        pos: new THREE.Vector3(def.standX, 0.9, def.standZ),
        standPos: new THREE.Vector3(def.standX, 0, def.standZ),
        repaired: true,
        damaged: false,
      });
    }
  }

  setJunctionDamaged(id, damaged) {
    const j = this.junctions.get(id);
    if (!j) return false;
    j.damaged = Boolean(damaged);
    j.repaired = !damaged;
    j.sparkEm.active = Boolean(damaged);
    const col = damaged ? 0xd98237 : 0x44f0d8;
    j.lightMat.color.setHex(col);
    j.lightMat.emissive.setHex(col);
    if (id === 'RELAY_REPAIR') this.relayRepaired = !damaged;
    return true;
  }

  hasCircleClearance(x, z, radius = 0.56, y = 0.9) {
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (c.disabled) continue;
      if (y < c.minY - 0.1 || y > c.maxY + 0.1) continue;
      const cx = Math.max(c.minX, Math.min(x, c.maxX));
      const cz = Math.max(c.minZ, Math.min(z, c.maxZ));
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < radius * radius) return false;
    }
    return true;
  }

  getClearStandPosition(tx, tz, fromX = tx, fromZ = tz, minDist = 1.05, maxDist = 2.0) {
    if (this.hasCircleClearance(tx, tz, 0.58)) {
      return { x: tx, z: tz };
    }
    const baseAngle = Math.atan2(fromZ - tz, fromX - tx);
    for (const dist of [minDist, minDist + 0.45, maxDist, maxDist + 0.5]) {
      for (let i = 0; i < 12; i++) {
        const off = i === 0 ? 0 : (i % 2 === 1 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 6);
        const cx = tx + Math.cos(baseAngle + off) * dist;
        const cz = tz + Math.sin(baseAngle + off) * dist;
        if (this.hasCircleClearance(cx, cz, 0.6)) {
          return { x: cx, z: cz };
        }
      }
    }
    return { x: tx, z: tz };
  }

  _buildLighting() {
    // Cool ambient hemisphere so dark rooms remain legible and richly colored
    const hemi = new THREE.HemisphereLight(0x6c8ca0, 0x1a1e24, 0.72);
    this.scene.add(hemi);

    // Subtle directional bounce fill
    const dir = new THREE.DirectionalLight(0x9fc2d4, 0.35);
    dir.position.set(14, 24, 18);
    this.scene.add(dir);

    const addLamp = (x, y, z, color, intensity, distance, { castShadow = false, flicker = false, room = 'always' } = {}) => {
      const light = new THREE.PointLight(color, intensity, distance, 1.5);
      light.position.set(x, y, z);
      if (castShadow) {
        light.castShadow = true;
        light.shadow.mapSize.set(1024, 1024);
        light.shadow.bias = -0.001;
      }
      this.scene.add(light);

      // Physical ceiling fixture mesh
      const fix = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.34), this.mats.darkMetal);
      fix.position.set(x, Math.min(y + 0.25, 8.4), z);
      const bulbMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.8,
      });
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.22), bulbMat);
      bulb.position.y = -0.05;
      fix.add(bulb);
      this.root.add(fix);

      const rec = {
        light,
        bulbMat,
        baseIntensity: intensity,
        baseColor: color,
        room,
        phase: Math.random() * 10,
      };
      this.roomLights.push(rec);
      if (flicker) this.flickerLights.push(rec);
      return rec;
    };

    // Cryo Bay — cyan pod glow + warm orange emergency door light
    addLamp(-4.2, 3.6, 20.4, PALETTE.coldCyan, 14, 14);
    addLamp(2.0, 4.1, 14.5, PALETTE.warningOrange, 11, 13, { flicker: true });

    // Central Atrium — hero shadowed cyan hub light + warm corner beacons
    addLamp(0, 6.0, 4.2, PALETTE.paleBlue, 32, 24, { castShadow: true });
    addLamp(-7.5, 4.4, 8.5, PALETTE.warningOrange, 8, 12);
    addLamp(7.5, 4.4, 0.5, PALETTE.coldCyan, 9, 13);

    // Storage Bay — warm industrial tungsten + amber racks
    addLamp(-22.5, 5.1, 5.5, 0xd8a86a, 24, 22, { castShadow: true });
    addLamp(-27.0, 4.8, 12.0, PALETTE.warningOrange, 11, 14, { flicker: true });

    // Relay Room — sparking orange/amber contrast + teal transformer hum
    addLamp(22.5, 5.1, 5.5, PALETTE.warningOrange, 20, 20, { flicker: true });
    addLamp(26.5, 4.8, 10.5, PALETTE.coldCyan, 10, 14);

    // Main Spine Corridor — atmospheric alternating orange & cyan rhythm
    addLamp(-22, 4.4, -7, PALETTE.warningOrange, 12, 16);
    addLamp(-10, 4.4, -7, PALETTE.coldCyan, 10, 15, { flicker: true });
    addLamp(0, 4.5, -7, 0xbfd9e5, 16, 18);
    addLamp(10, 4.4, -7, PALETTE.warningOrange, 10, 15);
    addLamp(22, 4.4, -7, PALETTE.emergencyRed, 11, 16, { flicker: true });

    // Reactor Power Hall — dramatic orange dormant → bright cyan energized!
    addLamp(0, 7.6, -20.5, PALETTE.warningOrange, 30, 32, { room: 'power' });
    addLamp(-6.5, 4.8, -15.0, PALETTE.coldCyan, 10, 15);
    addLamp(6.5, 6.2, -26.5, PALETTE.paleBlue, 12, 16, { room: 'power' });

    // Research Lab — cool clean blue/white science lighting
    addLamp(-22, 4.9, -19.5, PALETTE.paleBlue, 26, 22, { room: 'lab' });
    addLamp(-22, 4.8, -13.5, 0xcce8f0, 10, 14, { room: 'lab' });

    // Security Bay — ominous crimson hazard light
    addLamp(22, 4.9, -21.0, PALETTE.emergencyRed, 22, 20, { flicker: true });
    addLamp(16, 4.6, -15.0, PALETTE.warningOrange, 10, 14);
  }

  _buildFailureBeacon() {
    const grp = new THREE.Group();
    grp.visible = false;
    const mat = new THREE.MeshBasicMaterial({
      color: 0xff3b3b,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.48, 32), mat);
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.y = 0.08;
    const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.72, 28), mat);
    ring2.rotation.x = -Math.PI * 0.5;
    ring2.position.y = 0.12;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 1.15, 4.2, 20, 1, true), new THREE.MeshBasicMaterial({
      color: 0xff3b3b,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }));
    col.position.y = 2.1;
    grp.add(ring, ring2, col);
    this.root.add(grp);
    this.failureMarker = { grp, ring, ring2, mat };

    this.failureLight = new THREE.PointLight(0xff2e2e, 0, 22, 1.4);
    this.failureLight.position.set(0, 2.4, 0);
    this.scene.add(this.failureLight);
  }

  setEmergencyVisual(active, worldPos = null, urgency = 0) {
    this.emergencyActive = Boolean(active);
    this.emergencyUrgency = urgency;
    if (this.failureMarker) {
      this.failureMarker.grp.visible = Boolean(active && worldPos);
      if (worldPos) {
        this.failureMarker.grp.position.set(worldPos.x, 0, worldPos.z);
        this.failureLight.position.set(worldPos.x, 2.4, worldPos.z);
      }
    }
    if (!active && this.failureLight) {
      this.failureLight.intensity = 0;
      for (const rl of this.roomLights) {
        rl.light.color.setHex(rl.baseColor);
        rl.bulbMat.color.setHex(rl.baseColor);
        rl.bulbMat.emissive.setHex(rl.baseColor);
        rl.light.intensity = rl.baseIntensity;
        rl.bulbMat.emissiveIntensity = 1.8;
      }
      this.refreshPowerVisuals();
    }
  }

  setBlackoutAmount(amount01) {
    this.blackoutAmount = Math.max(0, Math.min(1, amount01));
    const alive = 1 - this.blackoutAmount;
    for (const rl of this.roomLights) {
      rl.light.intensity = rl.baseIntensity * alive;
      rl.bulbMat.emissiveIntensity = 1.8 * alive;
    }
    for (const cm of this.conduitMats) {
      cm.emissiveIntensity = Math.max(0.0, 0.7 * alive);
    }
    if (this.turbineCoreMat) {
      this.turbineCoreMat.emissiveIntensity = Math.max(0.0, 1.4 * alive);
    }
    if (this.failureLight) {
      this.failureLight.intensity = this.blackoutAmount < 0.85 ? 24 * alive : 4 * (1 - this.blackoutAmount) * 6;
    }
  }

  getRoomAt(x, z) {
    for (const r of ROOMS) {
      if (x >= r.xMin && x <= r.xMax && z >= r.zMin && z <= r.zMax) return r;
    }
    return ROOMS[1];
  }

  getSurfaceHeight(x, z, currentY = 0) {
    let best = 0;
    for (const s of this.surfaces) {
      if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ) {
        if (s.y <= currentY + 0.55 && s.y > best) {
          best = s.y;
        }
      }
    }
    return best;
  }

  resolveHorizontalCircle(x, y, z, radius) {
    let rx = x;
    let rz = z;
    let collided = false;
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (c.disabled) continue;
      if (y < c.minY - 0.1 || y > c.maxY + 0.1) continue;
      const closestX = Math.max(c.minX, Math.min(rx, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(rz, c.maxZ));
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const dSq = dx * dx + dz * dz;
      if (dSq < radius * radius) {
        collided = true;
        if (dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const push = radius - d;
          rx += (dx / d) * push;
          rz += (dz / d) * push;
        } else {
          // Inside box fallback — push toward nearest face
          const l = Math.abs(rx - c.minX);
          const r = Math.abs(c.maxX - rx);
          const f = Math.abs(rz - c.minZ);
          const b = Math.abs(c.maxZ - rz);
          const m = Math.min(l, r, f, b);
          if (m === l) rx = c.minX - radius;
          else if (m === r) rx = c.maxX + radius;
          else if (m === f) rz = c.minZ - radius;
          else rz = c.maxZ + radius;
        }
      }
    }
    return { x: rx, z: rz, collided };
  }

  hasLineOfSight(a, b) {
    const ax = a.x; const ay = a.y; const az = a.z;
    const bx = b.x; const by = b.y; const bz = b.z;
    const dx = bx - ax; const dy = by - ay; const dz = bz - az;
    const lenSq = dx * dx + dy * dy + dz * dz;
    if (lenSq < 0.01) return true;

    for (let i = 0; i < this.sightBlockers.length; i++) {
      const c = this.sightBlockers[i];
      if (c.disabled) continue;
      // Ray-AABB slab intersection t in [0, 1]
      let tmin = 0;
      let tmax = 1;
      if (Math.abs(dx) < 1e-6) {
        if (ax < c.minX || ax > c.maxX) continue;
      } else {
        let t1 = (c.minX - ax) / dx;
        let t2 = (c.maxX - ax) / dx;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (Math.abs(dz) < 1e-6) {
        if (az < c.minZ || az > c.maxZ) continue;
      } else {
        let t1 = (c.minZ - az) / dz;
        let t2 = (c.maxZ - az) / dz;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (Math.abs(dy) < 1e-6) {
        if (ay < c.minY || ay > c.maxY) continue;
      } else {
        let t1 = (c.minY - ay) / dy;
        let t2 = (c.maxY - ay) / dy;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      return false;
    }
    return true;
  }

  refreshPowerVisuals() {
    const poweredRatio = Math.min(1, this.powerLevel / 3);
    if (this.turbineCoreMat) {
      const col = this.powerLevel === 0 ? 0xd98237 : this.powerLevel === 1 ? 0x62b7c7 : 0x44d8ea;
      this.turbineCoreMat.color.setHex(col);
      this.turbineCoreMat.emissive.setHex(col);
      this.turbineCoreMat.emissiveIntensity = 0.8 + poweredRatio * 1.9;
    }
    for (const cm of this.conduitMats) {
      cm.emissive.setHex(this.powerLevel > 0 ? 0x44c8d8 : 0xd98237);
      cm.emissiveIntensity = this.powerLevel > 0 ? 0.85 + poweredRatio * 1.2 : 0.3;
    }
    // Holo table node indicators: 0..2 = reactor sockets, 3 = relay
    ['GEN_SOCK_1', 'GEN_SOCK_2', 'GEN_SOCK_3', 'RELAY_SOCK'].forEach((sid, idx) => {
      const s = this.sockets.get(sid);
      const hm = this.holoNodes[idx];
      if (hm && s) {
        hm.color.setHex(s.powered ? 0x44f0d8 : 0xd98237);
        hm.emissive.setHex(s.powered ? 0x44f0d8 : 0xd98237);
      }
    });
    // Lights boost when reactor comes online
    for (const rl of this.roomLights) {
      if (rl.room === 'power') {
        const col = this.powerLevel > 0 ? PALETTE.coldCyan : PALETTE.warningOrange;
        rl.light.color.setHex(col);
        rl.bulbMat.color.setHex(col);
        rl.bulbMat.emissive.setHex(col);
        rl.baseIntensity = this.powerLevel > 0 ? 34 + poweredRatio * 20 : 28;
      } else if (rl.room === 'lab') {
        rl.baseIntensity = this.powerLevel > 0 ? 30 : 12;
      }
    }
    if (this.elevator) {
      const col = this.powerLevel > 0 ? 0x44c8d8 : 0xd98237;
      this.elevator.btnMat.color.setHex(col);
      this.elevator.btnMat.emissive.setHex(col);
    }
  }

  toggleElevator() {
    if (this.powerLevel < 1) return { ok: false, reason: 'Requires Reactor Power (1+ cell).' };
    if (!this.elevator) return { ok: false, reason: 'Unavailable.' };
    this.elevator.targetY = Math.abs(this.elevator.targetY - this.elevator.lowY) < 0.2
      ? this.elevator.highY
      : this.elevator.lowY;
    return { ok: true, goingUp: this.elevator.targetY > this.elevator.lowY };
  }

  damagePylon(amount = 1) {
    if (!this.pylonActive) return false;
    this.pylonHp = Math.max(0, this.pylonHp - amount);
    this.particles.emitSparks(this.arcPylon.pos, 22, 0xff6255, 5.2);
    if (this.pylonHp <= 0) {
      this.pylonActive = false;
      this.arcPylon.sparkEm.active = false;
      this.arcPylon.capMat.color.setHex(0x44c8d8);
      this.arcPylon.capMat.emissive.setHex(0x44c8d8);
      this.arcPylon.capMat.emissiveIntensity = 0.7;
      return true;
    }
    return false;
  }

  update(dt, playerPos, playerObj) {
    this.time += dt;

    // 1. Animate sliding doors & update collider state
    for (const d of this.doors.values()) {
      const target = d.open ? 1 : 0;
      d.openAmount += (target - d.openAmount) * Math.min(1, dt * 5.2);
      const slide = d.openAmount * (d.leafW * 0.94);
      d.leftLeaf.position.x = -d.leafW * 0.5 - 0.01 - slide;
      d.rightLeaf.position.x = d.leafW * 0.5 + 0.01 + slide;
      d.collider.disabled = d.openAmount > 0.72;
    }

    // 2. Spin turbine core & hologram & lab core rings (slows/dies during blackout!)
    const gridAlive = 1 - this.blackoutAmount;
    if (this.turbineRotor) {
      const speed = this.emergencyActive
        ? (3.6 + this.emergencyUrgency * 4.5) * gridAlive
        : (0.18 + this.powerLevel * 1.45) * gridAlive;
      this.turbineRotor.rotation.y += dt * speed;
    }
    if (this.holoRing) {
      this.holoRing.visible = this.blackoutAmount < 0.88;
      this.holoRing.rotation.y += dt * (0.55 * gridAlive);
      this.holoRing.position.y = 1.65 + Math.sin(this.time * 1.8) * 0.07;
    }
    this.labCoreRings.forEach((ring, i) => {
      ring.rotation.x += dt * (0.4 + i * 0.25) * gridAlive;
      ring.rotation.y += dt * (0.3 + i * 0.18) * gridAlive;
    });

    // 3. Smooth vertical elevator movement (carries player if standing on deck!)
    if (this.elevator) {
      const prevY = this.elevator.y;
      const diff = this.elevator.targetY - prevY;
      if (Math.abs(diff) > 0.005) {
        const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 2.1);
        this.elevator.y += step;
        this.elevator.group.position.y = this.elevator.y;
        this.elevator.surface.y = this.elevator.y;
        if (playerObj) {
          const px = playerObj.position.x;
          const pz = playerObj.position.z;
          const s = this.elevator.surface;
          if (px >= s.minX && px <= s.maxX && pz >= s.minZ && pz <= s.maxZ && Math.abs(playerObj.position.y - prevY) < 0.35) {
            playerObj.position.y += step;
          }
        }
      }
    }

    // 4. Flickering abandoned lights / emergency crimson alarm pulse
    if (this.emergencyActive && this.blackoutAmount < 0.05) {
      const freq = 3.2 + this.emergencyUrgency * 5.8;
      const pulse = 0.45 + 0.55 * Math.abs(Math.sin(this.time * freq));
      for (const rl of this.roomLights) {
        rl.light.color.setHex(0xd43838);
        rl.bulbMat.color.setHex(0xe84848);
        rl.bulbMat.emissive.setHex(0xd43838);
        rl.light.intensity = rl.baseIntensity * (0.45 + pulse * 0.72);
        rl.bulbMat.emissiveIntensity = 1.0 + pulse * 1.4;
      }
      if (this.failureMarker && this.failureMarker.grp.visible) {
        this.failureMarker.ring.scale.setScalar(0.88 + pulse * 0.34);
        this.failureMarker.ring2.scale.setScalar(1.2 - pulse * 0.3);
        this.failureMarker.mat.opacity = 0.42 + pulse * 0.48;
        this.failureLight.intensity = 18 + pulse * 26;
      }
    } else if (this.blackoutAmount < 0.05) {
      for (const fl of this.flickerLights) {
        const n = Math.sin(this.time * 17 + fl.phase) * Math.sin(this.time * 5.3 + fl.phase * 2.1);
        const dip = n > 0.86 ? 0.22 : n > 0.72 ? 0.65 : 1.0;
        fl.light.intensity = fl.baseIntensity * dip;
        fl.bulbMat.emissiveIntensity = 1.8 * dip;
      }
    }

    // 5. Wall security cameras track player subtly
    if (playerPos) {
      for (const cam of this.cameras) {
        const d = cam.pos.distanceTo(playerPos);
        if (d < 14) {
          const targetYaw = Math.atan2(playerPos.x - cam.pos.x, playerPos.z - cam.pos.z);
          cam.head.rotation.y += (targetYaw - cam.head.rotation.y) * Math.min(1, dt * 1.8);
        } else {
          cam.head.rotation.y = cam.baseRot + Math.sin(this.time * 0.55) * 0.45;
        }
      }
    }

    // 6. Active Arc Pylon halo pulse & hazard tick
    if (this.arcPylon && this.pylonActive) {
      this.arcPylon.halo.rotation.z += dt * 2.6;
      this.arcPylon.halo.position.y = 2.65 + Math.sin(this.time * 4.5) * 0.22;
      this.arcPylon.pulseTimer -= dt;
      if (this.arcPylon.pulseTimer <= 0) {
        this.arcPylon.pulseTimer = 3.6;
        this.particles.emitSparks(this.arcPylon.pos.clone().add(new THREE.Vector3(0, 1.4, 0)), 18, 0xff5a5a, 4.8);
      }
    }
  }
}
