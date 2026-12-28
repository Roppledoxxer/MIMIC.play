// Interactive physical objects (Batteries, Crates, Wrenches, Keycards, Canisters, Datapads, Scrap)
// Plus carry/drop/throw physics with wall, floor, and target collisions.

import * as THREE from 'three';
import { createBeveledBox } from './geometryUtils.js';

export function createPropMesh(def, mats) {
  const g = new THREE.Group();
  let glowMat = null;

  if (def.kind === 'battery') {
    const charged = def.charged !== false;
    glowMat = new THREE.MeshStandardMaterial({
      color: charged ? 0x44c8d8 : 0xd98237,
      emissive: charged ? 0x44c8d8 : 0xd98237,
      emissiveIntensity: charged ? 2.1 : 0.65,
      roughness: 0.2,
    });
    // Industrial power cell housing
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.1, 14), mats.darkMetal);
    bottom.position.y = 0.05;
    bottom.castShadow = true;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 14), mats.darkMetal);
    top.position.y = 0.56;
    top.castShadow = true;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.42, 14), glowMat);
    core.position.y = 0.305;
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 14), mats.glassOptic);
    sleeve.position.y = 0.305;

    g.add(bottom, top, core, sleeve);
    // 4 protective cage ribs
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.035), mats.steel);
      rib.position.set(Math.sin(ang) * 0.18, 0.305, Math.cos(ang) * 0.18);
      rib.rotation.y = ang;
      g.add(rib);
    }
    // Copper terminal cap + grab handle
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.06, 10), mats.copper);
    cap.position.y = 0.63;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 8, 12, Math.PI), mats.yellowMetal);
    handle.position.y = 0.6;
    g.add(cap, handle);
  } else if (def.kind === 'crate') {
    const s = def.scale || 1.0;
    const body = new THREE.Mesh(createBeveledBox(0.68 * s, 0.62 * s, 0.68 * s, 0.035, 1), mats.yellowMetal);
    body.position.y = 0.31 * s;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Reinforced dark corner brackets & band
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.71 * s, 0.12 * s, 0.71 * s), mats.darkMetal);
    band.position.y = 0.31 * s;
    g.add(band);

    for (const sx of [-0.32 * s, 0.32 * s]) {
      for (const sz of [-0.32 * s, 0.32 * s]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09 * s, 0.64 * s, 0.09 * s), mats.darkMetal);
        post.position.set(sx, 0.31 * s, sz);
        g.add(post);
      }
    }
    // Recessed tag plate
    const tag = new THREE.Mesh(new THREE.BoxGeometry(0.32 * s, 0.11 * s, 0.04 * s), mats.hazard);
    tag.position.set(0, 0.45 * s, 0.345 * s);
    g.add(tag);
  } else if (def.kind === 'wrench') {
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.032, 0.48), mats.steel);
    shaft.position.y = 0.04;
    shaft.castShadow = true;
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.042, 0.2), mats.orangeMetal);
    grip.position.set(0, 0.04, -0.15);
    const jawL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.036, 0.12), mats.steel);
    jawL.position.set(-0.045, 0.04, 0.25);
    jawL.rotation.y = 0.22;
    const jawR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.036, 0.12), mats.steel);
    jawR.position.set(0.045, 0.04, 0.25);
    jawR.rotation.y = -0.22;
    g.add(shaft, grip, jawL, jawR);
  } else if (def.kind === 'canister') {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.56, 14), mats.orangeMetal);
    cyl.position.y = 0.28;
    cyl.castShadow = true;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), mats.steel);
    cap.position.y = 0.56;
    const band1 = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.05, 14), mats.darkMetal);
    band1.position.y = 0.16;
    const band2 = band1.clone();
    band2.position.y = 0.44;
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.014, 6, 12), mats.redArmor);
    valve.rotation.x = Math.PI * 0.5;
    valve.position.y = 0.72;
    g.add(cyl, cap, band1, band2, valve);
  } else if (def.kind === 'keycard') {
    glowMat = new THREE.MeshStandardMaterial({
      color: 0x83dceb,
      emissive: 0x44c8d8,
      emissiveIntensity: 1.8,
    });
    const card = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 0.14), mats.pearlShell);
    card.position.y = 0.03;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.035), glowMat);
    stripe.position.set(0, 0.031, -0.03);
    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.03), mats.yellowMetal);
    chip.position.set(-0.06, 0.031, 0.025);
    g.add(card, stripe, chip);
  } else if (def.kind === 'datapad') {
    glowMat = new THREE.MeshStandardMaterial({
      color: 0x44c8d8,
      emissive: 0x44c8d8,
      emissiveIntensity: 1.35,
    });
    const frame = new THREE.Mesh(createBeveledBox(0.32, 0.032, 0.24, 0.015, 1), mats.darkMetal);
    frame.position.y = 0.028;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.18), glowMat);
    scr.rotation.x = -Math.PI * 0.5;
    scr.position.y = 0.046;
    g.add(frame, scr);
  } else {
    // salvage scrap block
    const block = new THREE.Mesh(createBeveledBox(0.42, 0.34, 0.42, 0.04, 1), mats.steel);
    block.position.y = 0.17;
    block.castShadow = true;
    const rustCap = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.3), mats.rust);
    rustCap.position.y = 0.35;
    g.add(block, rustCap);
  }

  // Soft tag for raycast lookup
  g.traverse((ch) => {
    ch.userData.propId = def.id;
  });

  return { group: g, glowMat };
}

export function createInitialProps() {
  return [
    // Cryo Wakeup Bay — immediately visible charged battery + wrench + datapad!
    { id: 'BAT_1', kind: 'battery', label: 'Power Cell #01', x: 2.8, y: 0.92, z: 18.2, charged: true, mass: 2.0 },
    { id: 'WRENCH_1', kind: 'wrench', label: 'Torque Wrench', x: 2.2, y: 0.92, z: 17.6, mass: 1.2 },
    { id: 'PAD_WAKE', kind: 'datapad', label: 'Log 01 // Wake Protocol', x: -1.8, y: 0.92, z: 18.5, logId: 'wake_pad', fixed: true },
    { id: 'CRATE_W1', kind: 'crate', label: 'Supply Crate', x: 4.5, y: 0.0, z: 15.2, mass: 3.5, scale: 0.92 },

    // Central Atrium — crate & salvage ready for teaching Worker "Mule"
    { id: 'CRATE_A1', kind: 'crate', label: 'Cargo Crate A1', x: -3.2, y: 0.0, z: 6.2, mass: 3.8, scale: 1.0 },
    { id: 'CRATE_A2', kind: 'crate', label: 'Cargo Crate A2', x: 4.6, y: 0.0, z: 1.4, mass: 3.8, scale: 0.95 },

    // Storage & Salvage Bay — rich clutter + 2 charged batteries + Keycard!
    { id: 'BAT_2', kind: 'battery', label: 'Power Cell #02', x: -24.5, y: 0.0, z: 10.6, charged: true, mass: 2.0 },
    { id: 'BAT_3', kind: 'battery', label: 'Power Cell #03', x: -26.8, y: 0.0, z: 1.8, charged: true, mass: 2.0 },
    { id: 'CRATE_S1', kind: 'crate', label: 'Salvage Crate S1', x: -19.2, y: 0.0, z: 9.2, mass: 3.6, scale: 1.0 },
    { id: 'CRATE_S2', kind: 'crate', label: 'Salvage Crate S2', x: -18.5, y: 0.0, z: 1.2, mass: 3.6, scale: 1.0 },
    { id: 'CRATE_S3', kind: 'crate', label: 'Salvage Crate S3', x: -25.2, y: 0.0, z: 5.5, mass: 3.5, scale: 0.95 },
    { id: 'SCRAP_1', kind: 'scrap', label: 'Alloy Core', x: -21.0, y: 0.0, z: 2.4, mass: 2.5 },
    { id: 'KEY_LAB', kind: 'keycard', label: 'Lab Access Keycard', x: -27.8, y: 0.92, z: 12.8, mass: 0.3 },
    { id: 'PAD_STG', kind: 'datapad', label: 'Log 03 // Emergent Drift', x: -16.8, y: 0.92, z: 11.4, logId: 'storage_pad', fixed: true },
    { id: 'CAN_1', kind: 'canister', label: 'Coolant Canister', x: -29.0, y: 0.0, z: 8.4, mass: 2.6 },

    // Auxiliary Relay Room — repair wrench + battery for relay + canister
    { id: 'BAT_4', kind: 'battery', label: 'Power Cell #04', x: 27.6, y: 0.0, z: 11.4, charged: true, mass: 2.0 },
    { id: 'WRENCH_2', kind: 'wrench', label: 'Engineer Wrench', x: 24.4, y: 0.92, z: 2.0, mass: 1.2 },
    { id: 'CAN_2', kind: 'canister', label: 'Pressurized Coolant', x: 28.4, y: 0.0, z: 1.4, mass: 2.6 },
    { id: 'PAD_RLY', kind: 'datapad', label: 'Log 04 // Repair Cascade', x: 26.2, y: 0.92, z: 7.4, logId: 'relay_pad', fixed: true },

    // Reactor Power Hall — spare battery up on the Overlook Catwalk!
    { id: 'BAT_5', kind: 'battery', label: 'Reserve Cell #05', x: -6.5, y: 3.82, z: -26.4, charged: true, mass: 2.0 },
    { id: 'CRATE_P1', kind: 'crate', label: 'Heavy Crate P1', x: -8.6, y: 0.0, z: -15.4, mass: 4.0, scale: 1.0 },

    // Security Bay — crates for throwing at Arc Pylon + incident log
    { id: 'CRATE_G1', kind: 'crate', label: 'Counterweight Crate', x: 18.8, y: 0.0, z: -16.8, mass: 3.4, scale: 0.9 },
    { id: 'CRATE_G2', kind: 'crate', label: 'Ballast Crate', x: 25.4, y: 0.0, z: -17.2, mass: 3.4, scale: 0.9 },
    { id: 'SCRAP_2', kind: 'scrap', label: 'Iron Ballast', x: 20.5, y: 0.0, z: -14.2, mass: 2.8 },
    { id: 'PAD_SEC', kind: 'datapad', label: 'Log 05 // Incident #77', x: 16.4, y: 0.92, z: -13.6, logId: 'security_pad', fixed: true },
  ];
}

export class PropManager {
  constructor(scene, mats, facility) {
    this.scene = scene;
    this.mats = mats;
    this.facility = facility;
    this.props = [];
    this.byId = new Map();
    this.spawnAll(createInitialProps());
  }

  spawnAll(defs) {
    for (const def of defs) {
      this.spawn(def);
    }
  }

  spawn(def) {
    const { group, glowMat } = createPropMesh(def, this.mats);
    group.position.set(def.x, def.y, def.z);
    if (def.rotY) group.rotation.y = def.rotY;
    this.scene.add(group);
    const prop = {
      id: def.id,
      kind: def.kind,
      label: def.label,
      mass: def.mass || 2.0,
      scale: def.scale || 1.0,
      charged: def.charged !== false,
      logId: def.logId || null,
      fixed: Boolean(def.fixed),
      mesh: group,
      glowMat,
      vx: 0, vy: 0, vz: 0,
      spinX: 0, spinY: 0,
      grounded: true,
      heldBy: null, // 'player' or robot.id
      socketedIn: null,
      storedInPad: false,
      radius: def.kind === 'crate' ? 0.38 : def.kind === 'battery' ? 0.22 : 0.2,
      halfH: def.kind === 'crate' ? 0.31 : def.kind === 'battery' ? 0.3 : 0.08,
      basePos: new THREE.Vector3(def.x, def.y, def.z),
      lastMovedBy: null,
    };
    this.props.push(prop);
    this.byId.set(prop.id, prop);
    return prop;
  }

  resetAll() {
    for (const p of this.props) {
      this.scene.remove(p.mesh);
    }
    this.props = [];
    this.byId.clear();
    this.spawnAll(createInitialProps());
  }

  getProp(id) {
    return this.byId.get(id) || null;
  }

  update(dt, soundEngine, playerPos, onImpact) {
    for (const p of this.props) {
      if (p.fixed || p.heldBy || p.socketedIn) continue;

      const speedSq = p.vx * p.vx + p.vy * p.vy + p.vz * p.vz;
      if (p.grounded && speedSq < 0.002) {
        p.vx = 0; p.vy = 0; p.vz = 0;
        continue;
      }

      p.vy -= 17.5 * dt;
      let nx = p.mesh.position.x + p.vx * dt;
      let ny = p.mesh.position.y + p.vy * dt;
      let nz = p.mesh.position.z + p.vz * dt;

      // Support height check (benches, catwalk, elevator, floor)
      const supportY = this.facility.getSurfaceHeight(nx, nz, p.mesh.position.y + 0.12);
      if (ny <= supportY) {
        if (Math.abs(p.vy) > 2.2) {
          if (soundEngine && playerPos) {
            const dist = playerPos.distanceTo(p.mesh.position);
            if (dist < 22) {
              soundEngine.playDrop(p.kind === 'crate', Math.max(0.15, 1 - dist / 22));
            }
          }
          p.vy = -p.vy * 0.25;
          p.vx *= 0.62;
          p.vz *= 0.62;
          p.grounded = false;
        } else {
          p.vy = 0;
          p.vx *= 0.72;
          p.vz *= 0.72;
          p.grounded = true;
        }
        ny = supportY;
        p.mesh.rotation.x *= 0.78;
        p.mesh.rotation.z *= 0.78;
      } else {
        p.grounded = false;
        p.mesh.rotation.x += p.spinX * dt;
        p.mesh.rotation.y += p.spinY * dt;
      }

      // Solid wall / door collision push-out
      const hit = this.facility.resolveHorizontalCircle(nx, ny + 0.25, nz, p.radius);
      if (hit.collided) {
        nx = hit.x;
        nz = hit.z;
        const speed = Math.hypot(p.vx, p.vz);
        if (speed > 2.5 && soundEngine && playerPos) {
          const dist = playerPos.distanceTo(p.mesh.position);
          if (dist < 20) soundEngine.playDrop(p.kind === 'crate', 0.45);
        }
        p.vx *= -0.35;
        p.vz *= -0.35;
      }

      p.mesh.position.set(nx, ny, nz);

      // Projectile impact callback (e.g., thrown crate hits Arc Pylon!)
      if (onImpact && speedSq > 8.0) {
        onImpact(p, Math.sqrt(speedSq));
      }

      // Air drag
      const drag = p.grounded ? 0.85 : 0.992;
      p.vx *= drag;
      p.vz *= drag;
      p.spinX *= 0.94;
      p.spinY *= 0.94;
    }
  }
}
