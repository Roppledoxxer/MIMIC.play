// Exact 2D walkable Grid A* Navigation Mesh with corner-cut prevention, wall-margin costs,
// dynamic door awareness, and thick-capsule path smoothing (zero back-and-forth oscillation!).

import { ROOMS } from './constants.js';

class MinHeap {
  constructor() {
    this.data = [];
  }
  get size() {
    return this.data.length;
  }
  push(item) {
    this.data.push(item);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].f <= this.data[i].f) break;
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
      i = p;
    }
  }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      const n = this.data.length;
      while (true) {
        const l = i * 2 + 1;
        const r = l + 1;
        let smallest = i;
        if (l < n && this.data[l].f < this.data[smallest].f) smallest = l;
        if (r < n && this.data[r].f < this.data[smallest].f) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

export class NavGrid {
  constructor(facility, cellSize = 0.72, clearanceRadius = 0.54) {
    this.facility = facility;
    this.cellSize = cellSize;
    this.clearance = clearanceRadius;
    this.minX = -33.0;
    this.maxX = 33.0;
    this.minZ = -31.0;
    this.maxZ = 27.0;
    this.cols = Math.ceil((this.maxX - this.minX) / cellSize);
    this.rows = Math.ceil((this.maxZ - this.minZ) / cellSize);
    this.size = this.cols * this.rows;

    this.staticBlocked = new Uint8Array(this.size);
    this.wallPenalty = new Float32Array(this.size);
    this.doorAtCell = new Map(); // cellIdx -> doorId

    // Reusable typed buffers for ultra-fast GC-free A*
    this._gScore = new Float32Array(this.size);
    this._cameFrom = new Int32Array(this.size);
    this._closed = new Uint32Array(this.size);
    this._stamp = 1;

    this._bake();
  }

  _inBounds(cx, cz) {
    return cx >= 0 && cx < this.cols && cz >= 0 && cz < this.rows;
  }

  _idx(cx, cz) {
    return cz * this.cols + cx;
  }

  _worldToCell(x, z) {
    return {
      cx: Math.max(0, Math.min(this.cols - 1, Math.floor((x - this.minX) / this.cellSize))),
      cz: Math.max(0, Math.min(this.rows - 1, Math.floor((z - this.minZ) / this.cellSize))),
    };
  }

  _cellToWorld(cx, cz) {
    return {
      x: this.minX + (cx + 0.5) * this.cellSize,
      z: this.minZ + (cz + 0.5) * this.cellSize,
    };
  }

  _isInsideAnyRoom(x, z) {
    for (let i = 0; i < ROOMS.length; i++) {
      const r = ROOMS[i];
      if (x >= r.xMin - 0.05 && x <= r.xMax + 0.05 && z >= r.zMin - 0.05 && z <= r.zMax + 0.05) {
        return true;
      }
    }
    return false;
  }

  _isStaticallyClear(x, z, radius) {
    const cols = this.facility.colliders;
    const y = 0.9;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (c.tag === 'door') continue; // Doors evaluated dynamically!
      if (y < c.minY - 0.1 || y > c.maxY + 0.1) continue;
      const closestX = Math.max(c.minX, Math.min(x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(z, c.maxZ));
      const dx = x - closestX;
      const dz = z - closestZ;
      if (dx * dx + dz * dz < radius * radius) return false;
    }
    return true;
  }

  _bake() {
    for (let cz = 0; cz < this.rows; cz++) {
      for (let cx = 0; cx < this.cols; cx++) {
        const i = this._idx(cx, cz);
        const w = this._cellToWorld(cx, cz);
        if (!this._isInsideAnyRoom(w.x, w.z) || !this._isStaticallyClear(w.x, w.z, this.clearance)) {
          this.staticBlocked[i] = 1;
        }
      }
    }

    // Add gentle center-lane preference so robots naturally cruise down the middle of hallways & doorways
    for (let cz = 0; cz < this.rows; cz++) {
      for (let cx = 0; cx < this.cols; cx++) {
        const i = this._idx(cx, cz);
        if (this.staticBlocked[i]) continue;
        let nearWall = 0;
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dz === 0) continue;
            const nx = cx + dx;
            const nz = cz + dz;
            if (!this._inBounds(nx, nz) || this.staticBlocked[this._idx(nx, nz)]) {
              nearWall++;
            }
          }
        }
        this.wallPenalty[i] = nearWall * 0.42;
      }
    }

    // Tag door threshold cells so A* dynamically respects locked/closed doors & labels crossing waypoints
    for (const d of this.facility.doors.values()) {
      const hw = (d.axis === 'x' ? d.width : 1.0) * 0.52;
      const hd = (d.axis === 'x' ? 1.0 : d.width) * 0.52;
      for (let cz = 0; cz < this.rows; cz++) {
        for (let cx = 0; cx < this.cols; cx++) {
          const w = this._cellToWorld(cx, cz);
          if (w.x >= d.x - hw && w.x <= d.x + hw && w.z >= d.z - hd && w.z <= d.z + hd) {
            const i = this._idx(cx, cz);
            this.doorAtCell.set(i, d.id);
          }
        }
      }
    }
  }

  _isWalkableCell(cx, cz, canOpenDoors, tempBlocked = null) {
    if (!this._inBounds(cx, cz)) return false;
    const i = this._idx(cx, cz);
    if (this.staticBlocked[i]) return false;
    if (tempBlocked && tempBlocked.has(i)) return false;
    const doorId = this.doorAtCell.get(i);
    if (doorId) {
      const d = this.facility.doors.get(doorId);
      if (d && d.locked) return false;
      if (d && !d.open && !canOpenDoors) return false;
    }
    return true;
  }

  findNearestWalkableCell(x, z, canOpenDoors = true, maxRing = 14) {
    const start = this._worldToCell(x, z);
    if (this._isWalkableCell(start.cx, start.cz, canOpenDoors)) return start;

    let best = null;
    let bestD = Infinity;
    for (let r = 1; r <= maxRing; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const cx = start.cx + dx;
          const cz = start.cz + dz;
          if (!this._isWalkableCell(cx, cz, canOpenDoors)) continue;
          const w = this._cellToWorld(cx, cz);
          const dist = Math.hypot(w.x - x, w.z - z);
          if (dist < bestD) {
            bestD = dist;
            best = { cx, cz };
          }
        }
      }
      if (best) return best;
    }
    return start;
  }

  findNearestWalkableWorld(x, z, canOpenDoors = true) {
    const c = this.findNearestWalkableCell(x, z, canOpenDoors);
    return this._cellToWorld(c.cx, c.cz);
  }

  hasCapsuleLineClearance(ax, az, bx, bz, canOpenDoors) {
    const dist = Math.hypot(bx - ax, bz - az);
    const steps = Math.max(2, Math.ceil(dist / (this.cellSize * 0.45)));
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const px = ax + (bx - ax) * t;
      const pz = az + (bz - az) * t;
      const c = this._worldToCell(px, pz);
      if (!this._isWalkableCell(c.cx, c.cz, canOpenDoors)) return false;
      // Do not skip across a closed door without keeping a door waypoint!
      const i = this._idx(c.cx, c.cz);
      if (this.doorAtCell.has(i)) return false;
    }
    return true;
  }

  _smoothPath(rawPoints, canOpenDoors) {
    if (rawPoints.length <= 2) return rawPoints;
    const out = [rawPoints[0]];
    let anchor = 0;
    while (anchor < rawPoints.length - 1) {
      // Keep any door threshold point verbatim so the robot triggers the door smoothly!
      if (rawPoints[anchor + 1].doorId) {
        out.push(rawPoints[anchor + 1]);
        anchor += 1;
        continue;
      }
      let farthest = anchor + 1;
      for (let probe = rawPoints.length - 1; probe > anchor + 1; probe--) {
        if (rawPoints[probe].doorId) continue;
        if (this.hasCapsuleLineClearance(rawPoints[anchor].x, rawPoints[anchor].z, rawPoints[probe].x, rawPoints[probe].z, canOpenDoors)) {
          farthest = probe;
          break;
        }
      }
      out.push(rawPoints[farthest]);
      anchor = farthest;
    }
    return out;
  }

  findPath(startX, startZ, goalX, goalZ, canOpenDoors = true) {
    const startCell = this.findNearestWalkableCell(startX, startZ, true);
    const goalCell = this.findNearestWalkableCell(goalX, goalZ, canOpenDoors);
    const startIdx = this._idx(startCell.cx, startCell.cz);
    const goalIdx = this._idx(goalCell.cx, goalCell.cz);

    if (startIdx === goalIdx) {
      const w = this._cellToWorld(goalCell.cx, goalCell.cz);
      return [{ x: w.x, z: w.z, doorId: this.doorAtCell.get(goalIdx) || null }];
    }

    this._stamp = (this._stamp + 1) | 0;
    if (this._stamp > 0x7ffffff0) {
      this._closed.fill(0);
      this._stamp = 1;
    }
    const stamp = this._stamp;
    this._gScore.fill(Infinity);
    this._cameFrom.fill(-1);

    const open = new MinHeap();
    this._gScore[startIdx] = 0;
    const h0 = Math.hypot(goalCell.cx - startCell.cx, goalCell.cz - startCell.cz);
    open.push({ idx: startIdx, cx: startCell.cx, cz: startCell.cz, f: h0 });

    const dirs = [
      [1, 0, 1.0], [-1, 0, 1.0], [0, 1, 1.0], [0, -1, 1.0],
      [1, 1, 1.4142], [-1, 1, 1.4142], [1, -1, 1.4142], [-1, -1, 1.4142],
    ];

    let found = false;
    let expanded = 0;
    while (open.size > 0 && expanded < 4800) {
      const cur = open.pop();
      if (this._closed[cur.idx] === stamp) continue;
      this._closed[cur.idx] = stamp;
      expanded++;

      if (cur.idx === goalIdx) {
        found = true;
        break;
      }

      const baseG = this._gScore[cur.idx];
      for (let d = 0; d < 8; d++) {
        const dx = dirs[d][0];
        const dz = dirs[d][1];
        const nx = cur.cx + dx;
        const nz = cur.cz + dz;
        if (!this._isWalkableCell(nx, nz, canOpenDoors)) continue;

        // Prevent diagonal corner cutting!
        if (dx !== 0 && dz !== 0) {
          if (!this._isWalkableCell(cur.cx + dx, cur.cz, canOpenDoors)) continue;
          if (!this._isWalkableCell(cur.cx, cur.cz + dz, canOpenDoors)) continue;
        }

        const nIdx = this._idx(nx, nz);
        if (this._closed[nIdx] === stamp) continue;

        // Small cost bump if traversing a closed unlocked door so already-open routes are slightly preferred
        let doorCost = 0;
        const doorId = this.doorAtCell.get(nIdx);
        if (doorId) {
          const dr = this.facility.doors.get(doorId);
          if (dr && !dr.open) doorCost = 1.8;
        }

        const tentativeG = baseG + dirs[d][2] + this.wallPenalty[nIdx] + doorCost;
        if (tentativeG < this._gScore[nIdx]) {
          this._gScore[nIdx] = tentativeG;
          this._cameFrom[nIdx] = cur.idx;
          const h = Math.hypot(goalCell.cx - nx, goalCell.cz - nz);
          open.push({ idx: nIdx, cx: nx, cz: nz, f: tentativeG + h });
        }
      }
    }

    if (!found) return [];

    // Reconstruct raw grid path
    const raw = [];
    let curIdx = goalIdx;
    while (curIdx !== -1 && curIdx !== startIdx) {
      const cz = Math.floor(curIdx / this.cols);
      const cx = curIdx - cz * this.cols;
      const w = this._cellToWorld(cx, cz);
      raw.unshift({ x: w.x, z: w.z, doorId: this.doorAtCell.get(curIdx) || null });
      curIdx = this._cameFrom[curIdx];
    }

    // Deduplicate consecutive identical door thresholds & smooth straight stretches
    const smoothed = this._smoothPath(raw, canOpenDoors);
    return smoothed;
  }
}
