// Reusable procedural geometry helpers for beveled machinery, pipes, cables, and volumetric cones

import * as THREE from 'three';

export function addPipe(parent, a, b, radius, mat, collarMat = null, segments = 10) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.01) return null;
  const group = new THREE.Group();
  const geo = new THREE.CylinderGeometry(radius, radius, len, segments);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (collarMat && len > 1.2) {
    const collarGeo = new THREE.CylinderGeometry(radius * 1.28, radius * 1.28, 0.14, segments);
    const numCollars = Math.max(2, Math.floor(len / 3.2));
    for (let i = 0; i < numCollars; i++) {
      const f = -0.45 + (0.9 * i) / Math.max(1, numCollars - 1);
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.y = len * f;
      group.add(collar);
    }
  }

  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  group.position.copy(mid);
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(group);
  return group;
}

export function addHangingCable(parent, start, end, sag = 0.85, radius = 0.032, mat) {
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  mid.y -= sag;
  const p1 = new THREE.Vector3().lerpVectors(start, end, 0.25);
  p1.y -= sag * 0.78;
  const p2 = new THREE.Vector3().lerpVectors(start, end, 0.75);
  p2.y -= sag * 0.78;
  const curve = new THREE.CatmullRomCurve3([start, p1, mid, p2, end]);
  const geo = new THREE.TubeGeometry(curve, 16, radius, 6, false);
  const mesh = new THREE.Mesh(geo, mat);
  parent.add(mesh);
  return mesh;
}

export function addLightCone(parent, pos, rotX, rotZ, topR, botR, height, colorHex, opacity = 0.055) {
  const geo = new THREE.CylinderGeometry(topR, botR, height, 18, 1, true);
  geo.translate(0, -height / 2, 0);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const cone = new THREE.Mesh(geo, mat);
  cone.position.copy(pos);
  cone.rotation.set(rotX, 0, rotZ);
  parent.add(cone);
  return cone;
}

export function createBeveledBox(w, h, d, radius = 0.04, segments = 2) {
  const r = Math.min(radius, w * 0.2, h * 0.2, d * 0.2);
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, d - r * 2),
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: segments,
  });
  geo.center();
  return geo;
}

export function createBoxCollider(minX, minY, minZ, maxX, maxY, maxZ, tag = 'solid') {
  return { minX, minY, minZ, maxX, maxY, maxZ, tag };
}

export function createColliderFromCenter(cx, cy, cz, sx, sy, sz, tag = 'solid') {
  return {
    minX: cx - sx * 0.5,
    minY: cy - sy * 0.5,
    minZ: cz - sz * 0.5,
    maxX: cx + sx * 0.5,
    maxY: cy + sy * 0.5,
    maxZ: cz + sz * 0.5,
    tag,
  };
}
