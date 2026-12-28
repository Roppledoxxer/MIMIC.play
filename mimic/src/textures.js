// Procedural PBR CanvasTexture generator for MIMIC
// Generates rich albedo, bump, roughness, and emissive textures with surface wear, grime, scratches, rust, and panels.

import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function configureTexture(canvas, { repeatX = 1, repeatY = 1, isColor = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function addGrimeAndScratches(ctx, size, rand, { scratches = 45, grime = 30, rust = 0, dust = 18 } = {}) {
  // Subtle dirt smudges
  for (let i = 0; i < grime; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 10 + rand() * (size * 0.14);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const alpha = 0.04 + rand() * 0.08;
    g.addColorStop(0, `rgba(14,16,19,${alpha})`);
    g.addColorStop(1, 'rgba(14,16,19,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Dust patches
  for (let i = 0; i < dust; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * (size * 0.12);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(185,183,169,${0.02 + rand() * 0.04})`);
    g.addColorStop(1, 'rgba(185,183,169,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Rust streaks
  for (let i = 0; i < rust; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 4 + rand() * 20;
    const h = 10 + rand() * 55;
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, `rgba(116,75,53,${0.25 + rand() * 0.25})`);
    g.addColorStop(1, 'rgba(116,75,53,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - w * 0.5, y, w, h);
  }
  // Fine metallic scratches
  for (let i = 0; i < scratches; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 6 + rand() * 38;
    const ang = (rand() - 0.5) * 1.4;
    ctx.strokeStyle = rand() > 0.35
      ? `rgba(195,205,212,${0.08 + rand() * 0.16})`
      : `rgba(16,18,22,${0.12 + rand() * 0.2})`;
    ctx.lineWidth = 0.6 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
}

export function createMaterialLibrary() {
  const rand = mulberry32(41207);
  const disposables = [];
  const track = (x) => {
    disposables.push(x);
    return x;
  };

  // 1. Industrial Concrete Floor Tiles (512x512 albedo + bump + roughness)
  const buildFloorTiles = (baseHex, accentHex, seed, grimeLevel = 1) => {
    const r = mulberry32(seed);
    const size = 512;
    const cCol = makeCanvas(size);
    const cBump = makeCanvas(size);
    const cRough = makeCanvas(size);
    const ctx = cCol.getContext('2d');
    const btx = cBump.getContext('2d');
    const rtx = cRough.getContext('2d');

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#888';
    btx.fillRect(0, 0, size, size);
    rtx.fillStyle = '#b4b4b4';
    rtx.fillRect(0, 0, size, size);

    // Subtle speckled concrete aggregate
    for (let i = 0; i < 4200; i++) {
      const px = r() * size;
      const py = r() * size;
      const v = r() > 0.5 ? 255 : 0;
      const sz = 1 + r() * 2.2;
      ctx.fillStyle = `rgba(${v},${v},${v},${0.025 + r() * 0.04})`;
      ctx.fillRect(px, py, sz, sz);
      btx.fillStyle = `rgba(${v},${v},${v},0.10)`;
      btx.fillRect(px, py, sz, sz);
    }

    // 2x2 slab grid with bevel seams and edge wear
    const step = size / 2;
    for (let gx = 0; gx < 2; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const x0 = gx * step;
        const y0 = gy * step;
        const shade = (r() - 0.5) * 14;
        ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade / 260})` : `rgba(0,0,0,${-shade / 260})`;
        ctx.fillRect(x0 + 4, y0 + 4, step - 8, step - 8);

        // Bevel highlight
        ctx.strokeStyle = 'rgba(180,192,200,0.12)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x0 + 5, y0 + 5, step - 10, step - 10);

        // Deep seam
        ctx.strokeStyle = 'rgba(10,12,15,0.8)';
        ctx.lineWidth = 5;
        ctx.strokeRect(x0, y0, step, step);
        btx.strokeStyle = '#202020';
        btx.lineWidth = 6;
        btx.strokeRect(x0, y0, step, step);
        rtx.strokeStyle = '#ececec';
        rtx.lineWidth = 6;
        rtx.strokeRect(x0, y0, step, step);

        // Corner bolts
        for (const [bx, by] of [[14, 14], [step - 14, 14], [14, step - 14], [step - 14, step - 14]]) {
          ctx.fillStyle = '#23282e';
          ctx.beginPath();
          ctx.arc(x0 + bx, y0 + by, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = accentHex;
          ctx.beginPath();
          ctx.arc(x0 + bx - 0.8, y0 + by - 0.8, 1.8, 0, Math.PI * 2);
          ctx.fill();
          btx.fillStyle = '#ddd';
          btx.beginPath();
          btx.arc(x0 + bx, y0 + by, 3.5, 0, Math.PI * 2);
          btx.fill();
        }
      }
    }

    // Wet oil sheen patches (lower roughness)
    for (let i = 0; i < 6 * grimeLevel; i++) {
      const px = r() * size;
      const py = r() * size;
      const rad = 28 + r() * 68;
      const rg = rtx.createRadialGradient(px, py, 0, px, py, rad);
      rg.addColorStop(0, 'rgba(42,42,42,0.58)');
      rg.addColorStop(1, 'rgba(180,180,180,0)');
      rtx.fillStyle = rg;
      rtx.fillRect(px - rad, py - rad, rad * 2, rad * 2);

      const cg = ctx.createRadialGradient(px, py, 0, px, py, rad);
      cg.addColorStop(0, 'rgba(12,16,20,0.22)');
      cg.addColorStop(1, 'rgba(12,16,20,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    }

    // Cracks
    for (let c = 0; c < 3 * grimeLevel; c++) {
      let cx = r() * size;
      let cy = r() * size;
      ctx.strokeStyle = 'rgba(12,14,17,0.48)';
      btx.strokeStyle = '#141414';
      ctx.lineWidth = 1.4;
      btx.lineWidth = 2.0;
      ctx.beginPath();
      btx.beginPath();
      ctx.moveTo(cx, cy);
      btx.moveTo(cx, cy);
      for (let s = 0; s < 5; s++) {
        cx += (r() - 0.5) * 44;
        cy += (r() - 0.5) * 44;
        ctx.lineTo(cx, cy);
        btx.lineTo(cx, cy);
      }
      ctx.stroke();
      btx.stroke();
    }

    addGrimeAndScratches(ctx, size, r, { scratches: 40 * grimeLevel, grime: 28 * grimeLevel, rust: 5 * grimeLevel, dust: 20 });

    return {
      map: track(configureTexture(cCol, { isColor: true })),
      bumpMap: track(configureTexture(cBump, { isColor: false })),
      roughnessMap: track(configureTexture(cRough, { isColor: false })),
    };
  };

  // 2. Modular Industrial Wall Panels (512x512)
  const buildWallPanel = (baseHex, trimHex, stripeHex, seed, wear = 1) => {
    const r = mulberry32(seed);
    const size = 512;
    const cCol = makeCanvas(size);
    const cBump = makeCanvas(size);
    const cRough = makeCanvas(size);
    const ctx = cCol.getContext('2d');
    const btx = cBump.getContext('2d');
    const rtx = cRough.getContext('2d');

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#808080';
    btx.fillRect(0, 0, size, size);
    rtx.fillStyle = '#9c9c9c';
    rtx.fillRect(0, 0, size, size);

    // Subtle vertical brushed streaks
    for (let i = 0; i < 600; i++) {
      const x = r() * size;
      const v = r() > 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.03)';
      ctx.fillStyle = v;
      ctx.fillRect(x, 0, 1 + r() * 2, size);
    }

    // Lower wainscot dark metal plate
    ctx.fillStyle = trimHex;
    ctx.fillRect(0, size * 0.62, size, size * 0.38);
    btx.fillStyle = '#9e9e9e';
    btx.fillRect(0, size * 0.62, size, size * 0.38);
    rtx.fillStyle = '#7e7e7e';
    rtx.fillRect(0, size * 0.62, size, size * 0.38);

    // Accent stripe across waist
    if (stripeHex) {
      ctx.fillStyle = stripeHex;
      ctx.fillRect(0, size * 0.585, size, size * 0.03);
      rtx.fillStyle = '#686868';
      rtx.fillRect(0, size * 0.585, size, size * 0.03);
    }

    // Upper recessed ribs
    for (const x of [0, 128, 256, 384]) {
      ctx.fillStyle = 'rgba(0,0,0,0.34)';
      ctx.fillRect(x, 0, 4, size);
      ctx.fillStyle = 'rgba(220,230,240,0.08)';
      ctx.fillRect(x + 4, 0, 2, size);
      btx.fillStyle = '#383838';
      btx.fillRect(x, 0, 5, size);

      // Panel louver vents near bottom
      for (let v = 0; v < 4; v++) {
        const vy = size * 0.72 + v * 14;
        ctx.fillStyle = '#12161b';
        ctx.fillRect(x + 28, vy, 72, 6);
        btx.fillStyle = '#1c1c1c';
        btx.fillRect(x + 28, vy, 72, 6);
      }
      // Rivets
      for (const ry of [18, size * 0.55, size * 0.65, size - 20]) {
        for (const rx of [x + 14, x + 114]) {
          ctx.fillStyle = '#20262c';
          ctx.beginPath();
          ctx.arc(rx, ry, 3, 0, Math.PI * 2);
          ctx.fill();
          btx.fillStyle = '#d0d0d0';
          btx.beginPath();
          btx.arc(rx, ry, 3, 0, Math.PI * 2);
          btx.fill();
        }
      }
    }

    // Bottom grime gradient
    const g = ctx.createLinearGradient(0, size * 0.75, 0, size);
    g.addColorStop(0, 'rgba(10,12,15,0)');
    g.addColorStop(1, `rgba(10,12,15,${0.48 * Math.min(1.4, wear)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, size * 0.75, size, size * 0.25);

    // Top drip stains
    for (let d = 0; d < 12 * wear; d++) {
      const dx = r() * size;
      const dh = 40 + r() * 140;
      const dg = ctx.createLinearGradient(dx, 0, dx, dh);
      dg.addColorStop(0, 'rgba(18,22,26,0.38)');
      dg.addColorStop(1, 'rgba(18,22,26,0)');
      ctx.fillStyle = dg;
      ctx.fillRect(dx, 0, 4 + r() * 12, dh);
    }

    // Slight paint chips along accent edge
    for (let c = 0; c < 35 * wear; c++) {
      ctx.fillStyle = '#2a3036';
      ctx.fillRect(r() * size, size * 0.58 + (r() - 0.5) * 18, 2 + r() * 10, 2 + r() * 5);
    }

    addGrimeAndScratches(ctx, size, r, { scratches: 48 * wear, grime: 20 * wear, rust: 9 * wear, dust: 16 });

    return {
      map: track(configureTexture(cCol, { isColor: true })),
      bumpMap: track(configureTexture(cBump, { isColor: false })),
      roughnessMap: track(configureTexture(cRough, { isColor: false })),
    };
  };

  // 3. Brushed / Scratched Painted Metal (for props, doors, crates, robot armor)
  const buildPaintedMetal = (baseHex, seed, rust = 6, scratches = 50, roughBase = 0.45) => {
    const r = mulberry32(seed);
    const size = 256;
    const cCol = makeCanvas(size);
    const cBump = makeCanvas(size);
    const cRough = makeCanvas(size);
    const ctx = cCol.getContext('2d');
    const btx = cBump.getContext('2d');
    const rtx = cRough.getContext('2d');

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#808080';
    btx.fillRect(0, 0, size, size);
    const rv = Math.round(roughBase * 255);
    rtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rtx.fillRect(0, 0, size, size);

    // Brushed grain
    for (let i = 0; i < 450; i++) {
      const y = r() * size;
      ctx.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.035)';
      ctx.fillRect(0, y, size, 1);
      rtx.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
      rtx.fillRect(0, y, size, 1);
    }

    // Edge wear border
    ctx.strokeStyle = 'rgba(205,215,222,0.22)';
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, size - 6, size - 6);
    btx.strokeStyle = '#9c9c9c';
    btx.lineWidth = 3;
    btx.strokeRect(3, 3, size - 6, size - 6);

    addGrimeAndScratches(ctx, size, r, { scratches, grime: 14, rust, dust: 10 });

    return {
      map: track(configureTexture(cCol, { isColor: true })),
      bumpMap: track(configureTexture(cBump, { isColor: false })),
      roughnessMap: track(configureTexture(cRough, { isColor: false })),
    };
  };

  // 4. Hazard Stripes texture
  const buildHazard = () => {
    const size = 256;
    const c = makeCanvas(size);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1b1e22';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#b99a48';
    ctx.save();
    for (let i = -size; i < size * 2; i += 48) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 24, 0);
      ctx.lineTo(i + 24 - size, size);
      ctx.lineTo(i - size, size);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    addGrimeAndScratches(ctx, size, mulberry32(991), { scratches: 45, grime: 24, rust: 8, dust: 10 });
    return track(configureTexture(c, { isColor: true }));
  };

  // 5. Industrial Floor Grate (with alpha cutouts)
  const buildGrate = () => {
    const size = 256;
    const c = makeCanvas(size);
    const b = makeCanvas(size);
    const ctx = c.getContext('2d');
    const btx = b.getContext('2d');
    ctx.fillStyle = '#161b20';
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#141414';
    btx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#475159';
    btx.fillStyle = '#c8c8c8';
    for (let i = 0; i < size; i += 32) {
      ctx.fillRect(i, 0, 8, size);
      ctx.fillRect(0, i, size, 8);
      btx.fillRect(i, 0, 8, size);
      btx.fillRect(0, i, size, 8);
    }
    ctx.strokeStyle = '#687681';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < size; i += 32) {
      ctx.strokeRect(i + 1, 0, 6, size);
    }
    addGrimeAndScratches(ctx, size, mulberry32(773), { scratches: 28, grime: 18, rust: 14, dust: 8 });
    return {
      map: track(configureTexture(c, { isColor: true })),
      bumpMap: track(configureTexture(b, { isColor: false })),
    };
  };

  // 6. Ceiling Industrial Coffer Panel
  const buildCeiling = () => {
    const size = 256;
    const c = makeCanvas(size);
    const b = makeCanvas(size);
    const ctx = c.getContext('2d');
    const btx = b.getContext('2d');
    ctx.fillStyle = '#20262c';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = '#111519';
    ctx.lineWidth = 8;
    ctx.strokeRect(0, 0, size, size);
    ctx.fillStyle = '#2b323a';
    ctx.fillRect(18, 18, size - 36, size - 36);
    ctx.strokeStyle = '#404a53';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, size - 48, size - 48);
    // Duct slats
    ctx.fillStyle = '#181c20';
    for (let i = 44; i < size - 44; i += 20) {
      ctx.fillRect(40, i, size - 80, 7);
    }
    btx.fillStyle = '#505050';
    btx.fillRect(0, 0, size, size);
    btx.fillStyle = '#909090';
    btx.fillRect(18, 18, size - 36, size - 36);
    addGrimeAndScratches(ctx, size, mulberry32(314), { scratches: 15, grime: 18, rust: 4, dust: 14 });
    return {
      map: track(configureTexture(c, { isColor: true })),
      bumpMap: track(configureTexture(b, { isColor: false })),
    };
  };

  // 7. Signage & Decal builder
  const makeSignTexture = (title, subtitle, accent = '#44C8D8', bg = '#151a20') => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 176);
    ctx.fillStyle = accent;
    ctx.fillRect(8, 8, 26, 176);

    ctx.fillStyle = '#cfd4cf';
    ctx.font = 'bold 46px "Segoe UI", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 54, 74);

    ctx.fillStyle = accent;
    ctx.font = '600 26px Consolas, monospace';
    ctx.fillText(subtitle, 54, 134);

    addGrimeAndScratches(ctx, 192, mulberry32(title.length * 91), { scratches: 18, grime: 8, rust: 2, dust: 6 });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return track(tex);
  };

  // 8. Live Computer Terminal Screen Texture
  const makeScreenTexture = (header, lines, accent = '#44C8D8') => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#071116';
    ctx.fillRect(0, 0, 512, 320);

    // Subtle scanlines
    ctx.fillStyle = 'rgba(68,200,216,0.05)';
    for (let y = 0; y < 320; y += 6) ctx.fillRect(0, y, 512, 2);

    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 300);

    ctx.fillStyle = accent;
    ctx.fillRect(10, 10, 492, 46);
    ctx.fillStyle = '#081217';
    ctx.font = 'bold 26px Consolas, monospace';
    ctx.fillText(header, 24, 42);

    ctx.fillStyle = '#b9e8f0';
    ctx.font = '19px Consolas, monospace';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 26, 94 + idx * 34);
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return track(tex);
  };

  const floorConcreteTex = buildFloorTiles('#3d4349', '#6c7780', 101, 1.1);
  const floorLabTex = buildFloorTiles('#4c545b', '#7da0ab', 202, 0.45);
  const floorPowerTex = buildFloorTiles('#2f353b', '#8f7245', 303, 1.4);

  const wallHubTex = buildWallPanel('#384149', '#23282e', '#44c8d8', 401, 0.8);
  const wallCorrTex = buildWallPanel('#343b42', '#1f242a', '#d98237', 402, 1.1);
  const wallStorageTex = buildWallPanel('#3a3e41', '#26282a', '#b99a48', 403, 1.35);
  const wallLabTex = buildWallPanel('#4b5359', '#2b3238', '#83dceb', 404, 0.55);
  const wallSecTex = buildWallPanel('#33383e', '#202328', '#a83d3d', 405, 1.0);
  const wallPowerTex = buildWallPanel('#2e343a', '#1b1f24', '#d98237', 406, 1.25);

  const steelTex = buildPaintedMetal('#667781', 501, 5, 55, 0.42);
  const darkMetalTex = buildPaintedMetal('#242a31', 502, 6, 45, 0.48);
  const rustMetalTex = buildPaintedMetal('#694534', 503, 28, 60, 0.82);
  const yellowPaintTex = buildPaintedMetal('#b99a48', 504, 10, 62, 0.56);
  const orangePaintTex = buildPaintedMetal('#c6722d', 505, 10, 50, 0.55);
  const redArmorTex = buildPaintedMetal('#8f3434', 506, 8, 52, 0.46);
  const pearlShellTex = buildPaintedMetal('#b9b7a9', 507, 2, 24, 0.34);
  const cyanArmorTex = buildPaintedMetal('#3b7f8c', 508, 4, 34, 0.38);

  const hazardTex = buildHazard();
  const grateTex = buildGrate();
  const ceilingTex = buildCeiling();

  const cloneRepeat = (tex, rx, ry) => {
    const t = tex.clone();
    t.repeat.set(rx, ry);
    t.needsUpdate = true;
    return track(t);
  };

  const makeFloorMat = (texSet, rx, ry, roughness = 0.82, metalness = 0.18) =>
    track(new THREE.MeshStandardMaterial({
      map: cloneRepeat(texSet.map, rx, ry),
      bumpMap: cloneRepeat(texSet.bumpMap, rx, ry),
      bumpScale: 0.035,
      roughnessMap: cloneRepeat(texSet.roughnessMap, rx, ry),
      roughness,
      metalness,
    }));

  const makeWallMat = (texSet, rx, ry) =>
    track(new THREE.MeshStandardMaterial({
      map: cloneRepeat(texSet.map, rx, ry),
      bumpMap: cloneRepeat(texSet.bumpMap, rx, ry),
      bumpScale: 0.04,
      roughnessMap: cloneRepeat(texSet.roughnessMap, rx, ry),
      roughness: 0.72,
      metalness: 0.28,
    }));

  const mats = {
    floorConcrete: makeFloorMat(floorConcreteTex, 4, 4, 0.8, 0.16),
    floorLab: makeFloorMat(floorLabTex, 5, 5, 0.55, 0.2),
    floorPower: makeFloorMat(floorPowerTex, 6, 5, 0.76, 0.26),
    wallHub: makeWallMat(wallHubTex, 2, 1),
    wallCorr: makeWallMat(wallCorrTex, 3, 1),
    wallStorage: makeWallMat(wallStorageTex, 2, 1),
    wallLab: makeWallMat(wallLabTex, 2, 1),
    wallSec: makeWallMat(wallSecTex, 2, 1),
    wallPower: makeWallMat(wallPowerTex, 3, 1),
    ceiling: track(new THREE.MeshStandardMaterial({
      map: cloneRepeat(ceilingTex.map, 4, 4),
      bumpMap: cloneRepeat(ceilingTex.bumpMap, 4, 4),
      bumpScale: 0.03,
      roughness: 0.84,
      metalness: 0.24,
    })),
    grate: track(new THREE.MeshStandardMaterial({
      map: cloneRepeat(grateTex.map, 3, 3),
      bumpMap: cloneRepeat(grateTex.bumpMap, 3, 3),
      bumpScale: 0.05,
      roughness: 0.62,
      metalness: 0.72,
    })),
    hazard: track(new THREE.MeshStandardMaterial({
      map: cloneRepeat(hazardTex, 3, 1),
      roughness: 0.68,
      metalness: 0.22,
    })),
    steel: track(new THREE.MeshStandardMaterial({
      map: steelTex.map,
      bumpMap: steelTex.bumpMap,
      bumpScale: 0.02,
      roughnessMap: steelTex.roughnessMap,
      roughness: 0.45,
      metalness: 0.78,
    })),
    darkMetal: track(new THREE.MeshStandardMaterial({
      map: darkMetalTex.map,
      bumpMap: darkMetalTex.bumpMap,
      bumpScale: 0.02,
      roughnessMap: darkMetalTex.roughnessMap,
      roughness: 0.5,
      metalness: 0.72,
    })),
    rust: track(new THREE.MeshStandardMaterial({
      map: rustMetalTex.map,
      bumpMap: rustMetalTex.bumpMap,
      bumpScale: 0.04,
      roughnessMap: rustMetalTex.roughnessMap,
      roughness: 0.88,
      metalness: 0.45,
    })),
    yellowMetal: track(new THREE.MeshStandardMaterial({
      map: yellowPaintTex.map,
      bumpMap: yellowPaintTex.bumpMap,
      bumpScale: 0.025,
      roughnessMap: yellowPaintTex.roughnessMap,
      roughness: 0.55,
      metalness: 0.48,
    })),
    orangeMetal: track(new THREE.MeshStandardMaterial({
      map: orangePaintTex.map,
      bumpMap: orangePaintTex.bumpMap,
      bumpScale: 0.025,
      roughnessMap: orangePaintTex.roughnessMap,
      roughness: 0.52,
      metalness: 0.46,
    })),
    redArmor: track(new THREE.MeshStandardMaterial({
      map: redArmorTex.map,
      bumpMap: redArmorTex.bumpMap,
      bumpScale: 0.025,
      roughnessMap: redArmorTex.roughnessMap,
      roughness: 0.46,
      metalness: 0.58,
    })),
    pearlShell: track(new THREE.MeshStandardMaterial({
      map: pearlShellTex.map,
      bumpMap: pearlShellTex.bumpMap,
      bumpScale: 0.015,
      roughnessMap: pearlShellTex.roughnessMap,
      roughness: 0.34,
      metalness: 0.25,
    })),
    cyanArmor: track(new THREE.MeshStandardMaterial({
      map: cyanArmorTex.map,
      bumpMap: cyanArmorTex.bumpMap,
      bumpScale: 0.02,
      roughnessMap: cyanArmorTex.roughnessMap,
      roughness: 0.38,
      metalness: 0.55,
    })),
    rubber: track(new THREE.MeshStandardMaterial({
      color: 0x171a1e,
      roughness: 0.92,
      metalness: 0.08,
    })),
    copper: track(new THREE.MeshStandardMaterial({
      color: 0x9c6644,
      roughness: 0.36,
      metalness: 0.85,
    })),
    paper: track(new THREE.MeshStandardMaterial({
      color: 0xc2beae,
      roughness: 0.95,
      metalness: 0.0,
    })),
    glass: track(new THREE.MeshPhysicalMaterial({
      color: 0x9ec9d4,
      transparent: true,
      opacity: 0.26,
      roughness: 0.14,
      metalness: 0.08,
      transmission: 0.0,
      reflectivity: 0.85,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
      depthWrite: false,
    })),
    glassOptic: track(new THREE.MeshPhysicalMaterial({
      color: 0x20353d,
      roughness: 0.08,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.72,
    })),
    emissiveCyan: track(new THREE.MeshStandardMaterial({
      color: 0x44c8d8,
      emissive: 0x44c8d8,
      emissiveIntensity: 1.9,
      roughness: 0.2,
    })),
    emissiveBlue: track(new THREE.MeshStandardMaterial({
      color: 0x83dceb,
      emissive: 0x83dceb,
      emissiveIntensity: 1.7,
      roughness: 0.2,
    })),
    emissiveOrange: track(new THREE.MeshStandardMaterial({
      color: 0xd98237,
      emissive: 0xd98237,
      emissiveIntensity: 1.7,
      roughness: 0.25,
    })),
    emissiveRed: track(new THREE.MeshStandardMaterial({
      color: 0xa83d3d,
      emissive: 0xd44646,
      emissiveIntensity: 1.8,
      roughness: 0.25,
    })),
    emissiveOff: track(new THREE.MeshStandardMaterial({
      color: 0x1e252c,
      emissive: 0x060a0d,
      emissiveIntensity: 0.1,
      roughness: 0.5,
    })),
    makeSignTexture,
    makeScreenTexture,
    makeWallMatClone: (key, rx, ry) => {
      const map = {
        hub: wallHubTex,
        corr: wallCorrTex,
        storage: wallStorageTex,
        lab: wallLabTex,
        sec: wallSecTex,
        power: wallPowerTex,
      };
      return makeWallMat(map[key] || wallCorrTex, rx, ry);
    },
    makeFloorMatClone: (key, rx, ry) => {
      const map = {
        concrete: floorConcreteTex,
        lab: floorLabTex,
        power: floorPowerTex,
      };
      return makeFloorMat(map[key] || floorConcreteTex, rx, ry, key === 'lab' ? 0.54 : 0.8, 0.2);
    },
    dispose: () => {
      for (const item of disposables) {
        item.dispose?.();
      }
    },
  };

  return mats;
}
