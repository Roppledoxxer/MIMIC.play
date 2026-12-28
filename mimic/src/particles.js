// Pooled GPU-efficient particle systems for dust motes, sparks, steam, and active tech motes

import * as THREE from 'three';

function makeSoftDotTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, inner);
  g.addColorStop(0.45, inner.replace(',1)', ',0.45)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.dotTex = makeSoftDotTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
    this.steamTex = makeSoftDotTexture('rgba(210,224,232,1)', 'rgba(180,200,210,0)');

    // 1. Ambient floating dust motes (bounded facility volume)
    this.dustCount = 460;
    const dPos = new Float32Array(this.dustCount * 3);
    this.dustSeed = new Float32Array(this.dustCount);
    for (let i = 0; i < this.dustCount; i++) {
      dPos[i * 3] = (Math.random() - 0.5) * 62;
      dPos[i * 3 + 1] = 0.4 + Math.random() * 5.8;
      dPos[i * 3 + 2] = -28 + Math.random() * 52;
      this.dustSeed[i] = Math.random() * Math.PI * 2;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    const dMat = new THREE.PointsMaterial({
      color: 0xb7c9d4,
      map: this.dotTex,
      size: 0.085,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dustPoints = new THREE.Points(dGeo, dMat);
    this.scene.add(this.dustPoints);

    // 2. Pooled spark bursts
    this.maxSparks = 220;
    this.sparks = Array.from({ length: this.maxSparks }, () => ({
      active: false,
      life: 0,
      maxLife: 0.5,
      px: 0, py: -99, pz: 0,
      vx: 0, vy: 0, vz: 0,
    }));
    const sPos = new Float32Array(this.maxSparks * 3);
    const sCol = new Float32Array(this.maxSparks * 3);
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    const sMat = new THREE.PointsMaterial({
      size: 0.14,
      map: this.dotTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.sparkPoints = new THREE.Points(this.sparkGeo, sMat);
    this.sparkPoints.frustumCulled = false;
    this.scene.add(this.sparkPoints);

    // 3. Pooled steam / energy puffs
    this.maxSteam = 120;
    this.steams = Array.from({ length: this.maxSteam }, () => ({
      active: false,
      life: 0,
      maxLife: 1.5,
      px: 0, py: -99, pz: 0,
      vx: 0, vy: 0, vz: 0,
      r: 0.8, g: 0.9, b: 0.95,
    }));
    const stPos = new Float32Array(this.maxSteam * 3);
    const stCol = new Float32Array(this.maxSteam * 3);
    this.steamGeo = new THREE.BufferGeometry();
    this.steamGeo.setAttribute('position', new THREE.BufferAttribute(stPos, 3));
    this.steamGeo.setAttribute('color', new THREE.BufferAttribute(stCol, 3));
    const stMat = new THREE.PointsMaterial({
      size: 0.72,
      map: this.steamTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    this.steamPoints = new THREE.Points(this.steamGeo, stMat);
    this.steamPoints.frustumCulled = false;
    this.scene.add(this.steamPoints);

    this.steamEmitters = [];
    this.sparkEmitters = [];
    this.time = 0;
  }

  addSteamEmitter(pos, dir, interval = 0.22, color = [0.75, 0.85, 0.9]) {
    this.steamEmitters.push({ pos: pos.clone(), dir: dir.clone(), interval, timer: Math.random() * interval, color });
  }

  addSparkEmitter(pos, interval = 1.6, hex = 0xffa64c) {
    this.sparkEmitters.push({ pos: pos.clone(), interval, timer: Math.random() * interval, hex, active: true });
  }

  emitSparks(pos, count = 14, hex = 0xffad55, speed = 3.8) {
    const col = new THREE.Color(hex);
    let spawned = 0;
    for (let i = 0; i < this.maxSparks && spawned < count; i++) {
      const p = this.sparks[i];
      if (!p.active) {
        p.active = true;
        p.life = 0;
        p.maxLife = 0.28 + Math.random() * 0.42;
        p.px = pos.x + (Math.random() - 0.5) * 0.14;
        p.py = pos.y + (Math.random() - 0.5) * 0.14;
        p.pz = pos.z + (Math.random() - 0.5) * 0.14;
        p.vx = (Math.random() - 0.5) * speed;
        p.vy = 1.2 + Math.random() * speed * 0.85;
        p.vz = (Math.random() - 0.5) * speed;
        const idx = i * 3;
        this.sparkGeo.attributes.color.array[idx] = col.r;
        this.sparkGeo.attributes.color.array[idx + 1] = col.g;
        this.sparkGeo.attributes.color.array[idx + 2] = col.b;
        spawned++;
      }
    }
    this.sparkGeo.attributes.color.needsUpdate = true;
  }

  emitSteam(pos, dir, color = [0.75, 0.85, 0.9]) {
    for (let i = 0; i < this.maxSteam; i++) {
      const p = this.steams[i];
      if (!p.active) {
        p.active = true;
        p.life = 0;
        p.maxLife = 1.3 + Math.random() * 0.9;
        p.px = pos.x + (Math.random() - 0.5) * 0.12;
        p.py = pos.y + (Math.random() - 0.5) * 0.12;
        p.pz = pos.z + (Math.random() - 0.5) * 0.12;
        p.vx = dir.x * (0.7 + Math.random() * 0.55) + (Math.random() - 0.5) * 0.22;
        p.vy = dir.y * (0.7 + Math.random() * 0.55) + 0.18 + Math.random() * 0.25;
        p.vz = dir.z * (0.7 + Math.random() * 0.55) + (Math.random() - 0.5) * 0.22;
        p.r = color[0];
        p.g = color[1];
        p.b = color[2];
        return;
      }
    }
  }

  update(dt, soundEngine = null, playerPos = null) {
    this.time += dt;

    // Gentle dust drift
    const dArr = this.dustPoints.geometry.attributes.position.array;
    for (let i = 0; i < this.dustCount; i++) {
      const idx = i * 3;
      const seed = this.dustSeed[i];
      dArr[idx] += Math.sin(this.time * 0.25 + seed) * dt * 0.08;
      dArr[idx + 1] += Math.cos(this.time * 0.22 + seed * 1.4) * dt * 0.05;
      dArr[idx + 2] += Math.sin(this.time * 0.18 + seed * 0.9) * dt * 0.06;
    }
    this.dustPoints.geometry.attributes.position.needsUpdate = true;

    // Emitters
    for (const em of this.steamEmitters) {
      em.timer -= dt;
      if (em.timer <= 0) {
        em.timer = em.interval + Math.random() * 0.1;
        this.emitSteam(em.pos, em.dir, em.color);
      }
    }
    for (const em of this.sparkEmitters) {
      if (!em.active) continue;
      em.timer -= dt;
      if (em.timer <= 0) {
        em.timer = em.interval * (0.65 + Math.random() * 0.9);
        this.emitSparks(em.pos, 9, em.hex, 3.2);
        if (soundEngine && playerPos) {
          const d = playerPos.distanceTo(em.pos);
          if (d < 15) soundEngine.playSpark(Math.max(0.1, 1 - d / 15) * 0.55);
        }
      }
    }

    // Update sparks
    const sPos = this.sparkGeo.attributes.position.array;
    const sCol = this.sparkGeo.attributes.color.array;
    for (let i = 0; i < this.maxSparks; i++) {
      const p = this.sparks[i];
      const idx = i * 3;
      if (!p.active) {
        sPos[idx + 1] = -999;
        continue;
      }
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        sPos[idx + 1] = -999;
        continue;
      }
      p.vy -= 9.5 * dt;
      p.px += p.vx * dt;
      p.py += p.vy * dt;
      p.pz += p.vz * dt;
      if (p.py < 0.04) {
        p.py = 0.04;
        p.vy = Math.abs(p.vy) * 0.35;
        p.vx *= 0.6;
        p.vz *= 0.6;
      }
      const fade = 1 - p.life / p.maxLife;
      sPos[idx] = p.px;
      sPos[idx + 1] = p.py;
      sPos[idx + 2] = p.pz;
      sCol[idx] *= 0.985;
      sCol[idx + 1] *= 0.97;
      sCol[idx + 2] *= 0.94 + fade * 0.02;
    }
    this.sparkGeo.attributes.position.needsUpdate = true;
    this.sparkGeo.attributes.color.needsUpdate = true;

    // Update steam
    const stPos = this.steamGeo.attributes.position.array;
    const stCol = this.steamGeo.attributes.color.array;
    for (let i = 0; i < this.maxSteam; i++) {
      const p = this.steams[i];
      const idx = i * 3;
      if (!p.active) {
        stPos[idx + 1] = -999;
        continue;
      }
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        stPos[idx + 1] = -999;
        continue;
      }
      p.px += p.vx * dt;
      p.py += p.vy * dt;
      p.pz += p.vz * dt;
      p.vx *= 0.96;
      p.vz *= 0.96;
      const t = p.life / p.maxLife;
      const fade = Math.sin(t * Math.PI);
      stPos[idx] = p.px;
      stPos[idx + 1] = p.py;
      stPos[idx + 2] = p.pz;
      stCol[idx] = p.r * fade;
      stCol[idx + 1] = p.g * fade;
      stCol[idx + 2] = p.b * fade;
    }
    this.steamGeo.attributes.position.needsUpdate = true;
    this.steamGeo.attributes.color.needsUpdate = true;
  }

  dispose() {
    this.dotTex.dispose();
    this.steamTex.dispose();
    this.dustPoints.geometry.dispose();
    this.dustPoints.material.dispose();
    this.sparkGeo.dispose();
    this.sparkPoints.material.dispose();
    this.steamGeo.dispose();
    this.steamPoints.material.dispose();
  }
}
