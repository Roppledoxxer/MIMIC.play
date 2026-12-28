// Detailed articulated 3D robot models & procedural animation for all 5 archetypes:
// WORKER, ENGINEER, GUARD, EXPLORER, and COMPANION

import * as THREE from 'three';
import { createBeveledBox } from './geometryUtils.js';

function createCompanionFaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex };
}

function drawCompanionFace(face, mood = 'idle', blink = false, phase = 0) {
  const { ctx, tex } = face;
  ctx.fillStyle = '#07131a';
  ctx.fillRect(0, 0, 256, 128);

  // Subtle scanlines
  ctx.fillStyle = 'rgba(68,200,216,0.08)';
  for (let y = 0; y < 128; y += 8) ctx.fillRect(0, y, 256, 2);

  const colorMap = {
    idle: '#66e2f0',
    watching: '#d6f9ff',
    curious: '#83dceb',
    happy: '#5ff0d0',
    learn: '#78ffea',
    confused: '#e8a254',
    alert: '#e85b5b',
    busy: '#e5bc5b',
  };
  const col = colorMap[mood] || '#66e2f0';
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.shadowColor = col;
  ctx.shadowBlur = 14;

  const drawEye = (cx, cy, w, h, kind) => {
    if (blink && mood === 'idle') {
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.5, cy);
      ctx.lineTo(cx + w * 0.5, cy);
      ctx.stroke();
      return;
    }
    if (kind === 'round') {
      ctx.beginPath();
      ctx.roundRect(cx - w * 0.5, cy - h * 0.5, w, h, 14);
      ctx.fill();
    } else if (kind === 'happy') {
      ctx.beginPath();
      ctx.arc(cx, cy + 10, w * 0.42, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else if (kind === 'ring') {
      ctx.beginPath();
      ctx.arc(cx, cy, w * 0.36 + Math.sin(phase * 8) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'confused') {
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.45, cy - 10);
      ctx.lineTo(cx + w * 0.45, cy + 10);
      ctx.stroke();
    } else if (kind === 'alert') {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 22);
      ctx.lineTo(cx + 22, cy);
      ctx.lineTo(cx, cy + 22);
      ctx.lineTo(cx - 22, cy);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(cx - w * 0.5, cy - h * 0.35, w, h * 0.7, 10);
      ctx.fill();
    }
  };

  if (mood === 'watching' || mood === 'learn') {
    drawEye(82, 64, 48, 48, 'ring');
    drawEye(174, 64, 48, 48, 'ring');
  } else if (mood === 'happy') {
    drawEye(82, 64, 46, 36, 'happy');
    drawEye(174, 64, 46, 36, 'happy');
  } else if (mood === 'curious') {
    drawEye(82, 66, 34, 42, 'round');
    drawEye(174, 58, 42, 52, 'round');
  } else if (mood === 'confused') {
    drawEye(82, 64, 40, 32, 'confused');
    drawEye(174, 64, 34, 38, 'round');
  } else if (mood === 'alert') {
    drawEye(82, 64, 44, 44, 'alert');
    drawEye(174, 64, 44, 44, 'alert');
  } else if (mood === 'busy') {
    drawEye(82, 64, 38, 22, 'slit');
    drawEye(174, 64, 38, 22, 'slit');
  } else {
    drawEye(82, 64, 34, 42, 'round');
    drawEye(174, 64, 34, 42, 'round');
  }

  ctx.shadowBlur = 0;
  tex.needsUpdate = true;
}

function makeSegmentedArm(armorMat, darkMat, steelMat, scale = 1, toolTipMat = null) {
  const pivot = new THREE.Group();

  // Shoulder joint ball + piston collar
  const joint = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.08 * scale, 0.14 * scale, 10), darkMat);
  joint.rotation.z = Math.PI * 0.5;
  pivot.add(joint);

  const upper = new THREE.Mesh(createBeveledBox(0.11 * scale, 0.34 * scale, 0.12 * scale, 0.025, 1), armorMat);
  upper.position.y = -0.18 * scale;
  upper.castShadow = true;
  pivot.add(upper);

  const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.068 * scale, 10, 8), steelMat);
  elbow.position.y = -0.36 * scale;
  pivot.add(elbow);

  const forePivot = new THREE.Group();
  forePivot.position.y = -0.36 * scale;
  pivot.add(forePivot);

  const fore = new THREE.Mesh(createBeveledBox(0.095 * scale, 0.3 * scale, 0.105 * scale, 0.02, 1), darkMat);
  fore.position.y = -0.16 * scale;
  fore.castShadow = true;
  forePivot.add(fore);

  // Mechanical twin gripper pincers
  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.055 * scale, 0.06 * scale, 0.08 * scale, 8), steelMat);
  wrist.position.y = -0.33 * scale;
  forePivot.add(wrist);

  if (toolTipMat) {
    // Engineer precision weld/repair tip
    const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.045 * scale, 0.14 * scale, 8), steelMat);
    nozzle.rotation.x = Math.PI;
    nozzle.position.y = -0.43 * scale;
    forePivot.add(nozzle);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03 * scale, 8, 8), toolTipMat);
    tip.position.y = -0.5 * scale;
    forePivot.add(tip);
  } else {
    const clawL = new THREE.Mesh(new THREE.BoxGeometry(0.028 * scale, 0.13 * scale, 0.05 * scale), steelMat);
    clawL.position.set(-0.042 * scale, -0.42 * scale, 0.015 * scale);
    clawL.rotation.z = 0.2;
    const clawR = new THREE.Mesh(new THREE.BoxGeometry(0.028 * scale, 0.13 * scale, 0.05 * scale), steelMat);
    clawR.position.set(0.042 * scale, -0.42 * scale, 0.015 * scale);
    clawR.rotation.z = -0.2;
    forePivot.add(clawL, clawR);
  }

  return { pivot, forePivot };
}

function makeBipedLeg(armorMat, darkMat, steelMat, scale = 1, thick = 1) {
  const pivot = new THREE.Group();
  const hip = new THREE.Mesh(new THREE.SphereGeometry(0.085 * scale * thick, 10, 8), darkMat);
  pivot.add(hip);

  const thigh = new THREE.Mesh(createBeveledBox(0.16 * scale * thick, 0.36 * scale, 0.18 * scale * thick, 0.03, 1), armorMat);
  thigh.position.y = -0.2 * scale;
  thigh.castShadow = true;
  pivot.add(thigh);

  // Side piston cylinder
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.024 * scale, 0.024 * scale, 0.3 * scale, 6), steelMat);
  piston.position.set(0.095 * scale * thick, -0.2 * scale, -0.04 * scale);
  pivot.add(piston);

  const knee = new THREE.Mesh(new THREE.CylinderGeometry(0.075 * scale * thick, 0.075 * scale * thick, 0.19 * scale * thick, 10), steelMat);
  knee.rotation.z = Math.PI * 0.5;
  knee.position.y = -0.38 * scale;
  pivot.add(knee);

  const shin = new THREE.Mesh(createBeveledBox(0.14 * scale * thick, 0.38 * scale, 0.16 * scale * thick, 0.025, 1), darkMat);
  shin.position.y = -0.57 * scale;
  shin.castShadow = true;
  pivot.add(shin);

  const foot = new THREE.Mesh(createBeveledBox(0.22 * scale * thick, 0.1 * scale, 0.32 * scale, 0.02, 1), armorMat);
  foot.position.set(0, -0.78 * scale, 0.05 * scale);
  foot.castShadow = true;
  pivot.add(foot);

  return pivot;
}

export function buildRobotModel(type, mats) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const head = new THREE.Group();
  const statusMat = new THREE.MeshStandardMaterial({
    color: 0x44c8d8,
    emissive: 0x44c8d8,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });
  const opticMat = new THREE.MeshStandardMaterial({
    color: 0x83dceb,
    emissive: 0x44c8d8,
    emissiveIntensity: 2.2,
    roughness: 0.12,
  });

  const carryAnchor = new THREE.Object3D();
  let leftArm = null;
  let rightArm = null;
  let leftLeg = null;
  let rightLeg = null;
  let wheels = [];
  let radar = null;
  let antenna = null;
  let hoverRing = null;
  let companionFace = null;
  let visorHeight = 1.35;

  if (type === 'worker') {
    visorHeight = 1.28;
    // Heavy tracked/wheeled industrial base
    const base = new THREE.Mesh(createBeveledBox(0.86, 0.28, 0.92, 0.05, 2), mats.darkMetal);
    base.position.y = 0.28;
    base.castShadow = true;
    base.receiveShadow = true;
    body.add(base);

    // Dual wheel pods with visible hubs
    for (const sx of [-0.46, 0.46]) {
      const guard = new THREE.Mesh(createBeveledBox(0.14, 0.34, 0.88, 0.03, 1), mats.yellowMetal);
      guard.position.set(sx, 0.32, 0);
      body.add(guard);
      for (const sz of [-0.28, 0.28]) {
        const w = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 14), mats.rubber);
        tire.rotation.z = Math.PI * 0.5;
        tire.castShadow = true;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.18, 8), mats.steel);
        hub.rotation.z = Math.PI * 0.5;
        w.add(tire, hub);
        w.position.set(sx, 0.18, sz);
        root.add(w);
        wheels.push(w);
      }
    }

    // Rear hazard bumper
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.14, 0.09), mats.hazard);
    bumper.position.set(0, 0.28, -0.49);
    body.add(bumper);

    // Hydraulic waist cylinder
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.2, 12), mats.steel);
    waist.position.y = 0.5;
    body.add(waist);

    // Compact sturdy yellow torso
    const torso = new THREE.Mesh(createBeveledBox(0.76, 0.62, 0.62, 0.06, 2), mats.yellowMetal);
    torso.position.y = 0.88;
    torso.castShadow = true;
    torso.receiveShadow = true;
    body.add(torso);

    // Chest grill + status bar
    const grill = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.06), mats.darkMetal);
    grill.position.set(0, 0.84, 0.3);
    body.add(grill);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.04), statusMat);
    bar.position.set(0, 1.07, 0.31);
    body.add(bar);

    // Dorsal power pack + pistons
    const pack = new THREE.Mesh(createBeveledBox(0.54, 0.48, 0.26, 0.04, 1), mats.darkMetal);
    pack.position.set(0, 0.9, -0.36);
    body.add(pack);
    for (const px of [-0.2, 0.2]) {
      const pis = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 8), mats.steel);
      pis.position.set(px, 0.92, -0.46);
      body.add(pis);
    }

    // Head turret
    head.position.set(0, 1.32, 0.05);
    const helm = new THREE.Mesh(createBeveledBox(0.44, 0.26, 0.38, 0.05, 2), mats.yellowMetal);
    helm.castShadow = true;
    head.add(helm);
    const visorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.08), mats.darkMetal);
    visorFrame.position.set(0, 0.01, 0.18);
    head.add(visorFrame);
    for (const ox of [-0.09, 0.09]) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.06, 12), opticMat);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(ox, 0.01, 0.21);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.glassOptic);
      glass.position.set(ox, 0.01, 0.22);
      head.add(lens, glass);
    }
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.1, 10), statusMat);
    beacon.position.set(0, 0.18, -0.05);
    head.add(beacon);
    body.add(head);

    leftArm = makeSegmentedArm(mats.yellowMetal, mats.darkMetal, mats.steel, 1.05);
    leftArm.pivot.position.set(-0.46, 1.06, 0.05);
    rightArm = makeSegmentedArm(mats.yellowMetal, mats.darkMetal, mats.steel, 1.05);
    rightArm.pivot.position.set(0.46, 1.06, 0.05);
    body.add(leftArm.pivot, rightArm.pivot);

    carryAnchor.position.set(0, 0.78, 0.68);
    body.add(carryAnchor);
  } else if (type === 'engineer') {
    visorHeight = 1.62;
    opticMat.color.setHex(0x83dceb);
    opticMat.emissive.setHex(0x44c8d8);

    // Tall precision bipedal chassis
    leftLeg = makeBipedLeg(mats.cyanArmor, mats.darkMetal, mats.steel, 0.96, 0.9);
    leftLeg.position.set(-0.2, 0.84, 0);
    rightLeg = makeBipedLeg(mats.cyanArmor, mats.darkMetal, mats.steel, 0.96, 0.9);
    rightLeg.position.set(0.2, 0.84, 0);
    root.add(leftLeg, rightLeg);

    const pelvis = new THREE.Mesh(createBeveledBox(0.5, 0.22, 0.36, 0.04, 1), mats.darkMetal);
    pelvis.position.y = 0.88;
    body.add(pelvis);

    const torso = new THREE.Mesh(createBeveledBox(0.62, 0.64, 0.44, 0.05, 2), mats.cyanArmor);
    torso.position.y = 1.28;
    torso.castShadow = true;
    body.add(torso);

    // Dorsal diagnostic tank
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.56, 12), mats.steel);
    tank.position.set(0, 1.32, -0.32);
    body.add(tank);
    const gaugeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.04), statusMat);
    gaugeStrip.position.set(0, 1.32, -0.45);
    body.add(gaugeStrip);

    // Chest diagnostic ring
    const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 8, 18), statusMat);
    chestRing.position.set(0, 1.32, 0.23);
    body.add(chestRing);

    head.position.set(0, 1.72, 0.04);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.16, 10), mats.darkMetal);
    neck.position.y = -0.1;
    head.add(neck);
    const cranium = new THREE.Mesh(createBeveledBox(0.32, 0.28, 0.38, 0.06, 2), mats.steel);
    cranium.castShadow = true;
    head.add(cranium);
    const monoEye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), opticMat);
    monoEye.position.set(0, 0.0, 0.18);
    const lensRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 8, 16), mats.darkMetal);
    lensRing.position.set(0, 0.0, 0.19);
    const finL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.26, 0.14), mats.cyanArmor);
    finL.position.set(-0.18, 0.06, -0.02);
    finL.rotation.x = -0.25;
    const finR = finL.clone();
    finR.position.x = 0.18;
    head.add(monoEye, lensRing, finL, finR);
    body.add(head);

    const toolGlow = new THREE.MeshStandardMaterial({
      color: 0x83dceb,
      emissive: 0x44c8d8,
      emissiveIntensity: 2.5,
    });
    leftArm = makeSegmentedArm(mats.cyanArmor, mats.darkMetal, mats.steel, 0.98);
    leftArm.pivot.position.set(-0.39, 1.48, 0);
    rightArm = makeSegmentedArm(mats.cyanArmor, mats.darkMetal, mats.steel, 0.98, toolGlow);
    rightArm.pivot.position.set(0.39, 1.48, 0);
    body.add(leftArm.pivot, rightArm.pivot);

    carryAnchor.position.set(0, 1.1, 0.65);
    body.add(carryAnchor);
  } else if (type === 'guard') {
    visorHeight = 1.66;
    opticMat.color.setHex(0xe84848);
    opticMat.emissive.setHex(0xd43838);
    statusMat.color.setHex(0xc93f3f);
    statusMat.emissive.setHex(0xc93f3f);

    leftLeg = makeBipedLeg(mats.darkMetal, mats.darkMetal, mats.steel, 1.04, 1.28);
    leftLeg.position.set(-0.27, 0.88, 0);
    rightLeg = makeBipedLeg(mats.darkMetal, mats.darkMetal, mats.steel, 1.04, 1.28);
    rightLeg.position.set(0.27, 0.88, 0);
    root.add(leftLeg, rightLeg);

    const pelvis = new THREE.Mesh(createBeveledBox(0.68, 0.26, 0.48, 0.04, 1), mats.darkMetal);
    pelvis.position.y = 0.94;
    body.add(pelvis);

    const chest = new THREE.Mesh(createBeveledBox(0.92, 0.72, 0.62, 0.07, 2), mats.darkMetal);
    chest.position.y = 1.38;
    chest.castShadow = true;
    body.add(chest);

    // Crimson armor breastplate & sloped pauldrons
    const plate = new THREE.Mesh(createBeveledBox(0.66, 0.48, 0.14, 0.04, 1), mats.redArmor);
    plate.position.set(0, 1.4, 0.3);
    body.add(plate);
    for (const sx of [-0.56, 0.56]) {
      const pauldron = new THREE.Mesh(createBeveledBox(0.32, 0.32, 0.46, 0.05, 2), mats.redArmor);
      pauldron.position.set(sx, 1.62, 0);
      pauldron.rotation.z = sx < 0 ? 0.28 : -0.28;
      pauldron.castShadow = true;
      body.add(pauldron);
      const strobe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.06), statusMat);
      strobe.position.set(sx, 1.78, 0.16);
      body.add(strobe);
    }

    head.position.set(0, 1.84, 0.06);
    const helm = new THREE.Mesh(createBeveledBox(0.42, 0.28, 0.42, 0.05, 2), mats.darkMetal);
    helm.castShadow = true;
    const slit = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.06), opticMat);
    slit.position.set(0, 0.01, 0.21);
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.36), mats.redArmor);
    crest.position.set(0, 0.15, -0.02);
    head.add(helm, slit, crest);
    body.add(head);

    leftArm = makeSegmentedArm(mats.redArmor, mats.darkMetal, mats.steel, 1.2);
    leftArm.pivot.position.set(-0.62, 1.5, 0.04);
    rightArm = makeSegmentedArm(mats.redArmor, mats.darkMetal, mats.steel, 1.2);
    rightArm.pivot.position.set(0.62, 1.5, 0.04);
    body.add(leftArm.pivot, rightArm.pivot);

    carryAnchor.position.set(0, 1.15, 0.78);
    body.add(carryAnchor);
  } else if (type === 'explorer') {
    visorHeight = 1.24;
    opticMat.color.setHex(0x83dceb);
    opticMat.emissive.setHex(0x44c8d8);
    statusMat.color.setHex(0x83dceb);
    statusMat.emissive.setHex(0x44c8d8);

    // Lightweight hovering tri-skid frame
    hoverRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 10, 22), statusMat);
    hoverRing.rotation.x = Math.PI * 0.5;
    hoverRing.position.y = 0.22;
    body.add(hoverRing);

    const lowerPod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.22, 0.24, 14), mats.darkMetal);
    lowerPod.position.y = 0.42;
    body.add(lowerPod);

    // Three stabilizer fins
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const fin = new THREE.Mesh(createBeveledBox(0.08, 0.28, 0.26, 0.02, 1), mats.orangeMetal);
      fin.position.set(Math.sin(ang) * 0.34, 0.55, Math.cos(ang) * 0.34);
      fin.rotation.y = ang;
      body.add(fin);
    }

    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 14), mats.pearlShell);
    shell.scale.set(1.0, 0.92, 1.15);
    shell.position.y = 0.85;
    shell.castShadow = true;
    body.add(shell);

    const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 8, 22), mats.orangeMetal);
    stripe.rotation.x = Math.PI * 0.5;
    stripe.position.y = 0.85;
    body.add(stripe);

    // Head dome with triple optics + rotating radar dish + twin antennae
    head.position.set(0, 1.24, 0.12);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), mats.darkMetal);
    dome.castShadow = true;
    head.add(dome);
    const mainLens = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), opticMat);
    mainLens.position.set(0, 0.02, 0.21);
    const sideL = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), statusMat);
    sideL.position.set(-0.12, 0.06, 0.18);
    const sideR = sideL.clone();
    sideR.position.x = 0.12;
    head.add(mainLens, sideL, sideR);

    // Rotating radar dish
    radar = new THREE.Group();
    radar.position.set(0, 0.27, -0.06);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.18, 8), mats.steel);
    mast.position.y = 0.06;
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.04, 0.06, 14), mats.pearlShell);
    dish.position.set(0, 0.16, 0.04);
    dish.rotation.x = 0.85;
    radar.add(mast, dish);
    head.add(radar);

    antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.42, 6), mats.steel);
    antenna.position.set(0.18, 0.34, -0.14);
    antenna.rotation.z = -0.16;
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), statusMat);
    antTip.position.y = 0.22;
    antenna.add(antTip);
    head.add(antenna);
    body.add(head);

    leftArm = makeSegmentedArm(mats.pearlShell, mats.darkMetal, mats.steel, 0.72);
    leftArm.pivot.position.set(-0.4, 0.86, 0.08);
    rightArm = makeSegmentedArm(mats.pearlShell, mats.darkMetal, mats.steel, 0.72);
    rightArm.pivot.position.set(0.4, 0.86, 0.08);
    body.add(leftArm.pivot, rightArm.pivot);

    carryAnchor.position.set(0, 0.65, 0.6);
    body.add(carryAnchor);
  } else {
    // COMPANION ("Echo") — expressive friendly pearl/cyan rounded chassis
    visorHeight = 1.25;
    hoverRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.036, 10, 24), statusMat);
    hoverRing.rotation.x = Math.PI * 0.5;
    hoverRing.position.y = 0.24;
    body.add(hoverRing);

    const lowerHull = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 12), mats.darkMetal);
    lowerHull.scale.set(1, 0.75, 1);
    lowerHull.position.y = 0.45;
    body.add(lowerHull);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.38, 22, 16), mats.pearlShell);
    torso.scale.set(1.02, 1.15, 0.94);
    torso.position.y = 0.82;
    torso.castShadow = true;
    body.add(torso);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.045, 10, 20), mats.darkMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.y = 1.12;
    body.add(collar);

    const heart = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.02, 8, 16), statusMat);
    heart.position.set(0, 0.84, 0.36);
    body.add(heart);

    // Expressive rounded visor head
    head.position.set(0, 1.32, 0.04);
    const helm = new THREE.Mesh(createBeveledBox(0.56, 0.38, 0.4, 0.12, 3), mats.pearlShell);
    helm.castShadow = true;
    head.add(helm);

    companionFace = createCompanionFaceTexture();
    drawCompanionFace(companionFace, 'idle', false, 0);
    const faceMat = new THREE.MeshStandardMaterial({
      map: companionFace.tex,
      emissiveMap: companionFace.tex,
      emissive: 0xffffff,
      emissiveIntensity: 1.35,
      roughness: 0.12,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.22), faceMat);
    screen.position.set(0, 0.0, 0.205);
    head.add(screen);

    // Cute ear sensor nubs
    for (const sx of [-0.31, 0.31]) {
      const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.08, 10), mats.cyanArmor);
      ear.rotation.z = Math.PI * 0.5;
      ear.position.set(sx, 0.02, 0);
      head.add(ear);
    }
    body.add(head);

    leftArm = makeSegmentedArm(mats.pearlShell, mats.cyanArmor, mats.steel, 0.72);
    leftArm.pivot.position.set(-0.44, 0.94, 0.04);
    rightArm = makeSegmentedArm(mats.pearlShell, mats.cyanArmor, mats.steel, 0.72);
    rightArm.pivot.position.set(0.44, 0.94, 0.04);
    body.add(leftArm.pivot, rightArm.pivot);

    carryAnchor.position.set(0, 0.72, 0.58);
    body.add(carryAnchor);
  }

  // Subtle floating ground contact shadow disc
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x050709,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });
  const contactShadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), shadowMat);
  contactShadow.rotation.x = -Math.PI * 0.5;
  contactShadow.position.y = 0.02;
  root.add(contactShadow);

  return {
    root,
    body,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    wheels,
    radar,
    antenna,
    hoverRing,
    statusMat,
    opticMat,
    carryAnchor,
    companionFace,
    visorHeight,
    setFaceMood: (mood, blink, phase) => {
      if (companionFace) drawCompanionFace(companionFace, mood, blink, phase);
    },
  };
}
