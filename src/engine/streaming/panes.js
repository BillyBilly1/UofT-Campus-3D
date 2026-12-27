// Surface survey for the reflection camera. Derive a plane from the actual
// triangle, independent of winding, shading normals or district coordinates.
// Keep enough patches to distinguish two ends of a long shop window.
export function measurePanes(p, indices, finish) {
  const bins = new Map();
  for (let i = 0; i < indices.length; i += 3) {
    const ia = indices[i],
      a = 3 * ia,
      b = 3 * indices[i + 1],
      c = 3 * indices[i + 2];
    const ux = p[b] - p[a],
      uy = p[b + 1] - p[a + 1],
      uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a],
      vy = p[c + 1] - p[a + 1],
      vz = p[c + 2] - p[a + 2];
    let nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz,
      nz = ux * vy - uy * vx;
    const area = Math.hypot(nx, ny, nz) / 2;
    const wet = finish[ia] <= -10.99 && finish[ia] >= -11.51;
    const standing = wet && finish[ia] <= -11.485;
    if (area < (wet ? 0.004 : 0.034)) continue;
    if (wet) {
      if (Math.abs(nz) < 1.9 * area) continue;
      nx = ny = 0;
      nz = 1;
    } else {
      if (Math.abs(nz) > area * 0.095) continue;
      const length = Math.hypot(nx, ny);
      const factor = (Math.abs(nx) > Math.abs(ny) ? nx : ny) < 0 ? -1 : 1;
      nx = (nx * factor) / length;
      ny = (ny * factor) / length;
      nz = 0;
    }
    const x = (p[a] + p[b] + p[c]) / 3;
    const y = (p[a + 1] + p[b + 1] + p[c + 1]) / 3;
    const z = (p[a + 2] + p[b + 2] + p[c + 2]) / 3;
    const offset = nx * x + ny * y + nz * z;
    const key = [
      Math.round(Math.atan2(ny, nx) * 100),
      nz,
      +standing,
      Math.round(20 * offset),
      Math.floor(x / 4),
      Math.floor(y / 4),
      Math.floor(z / 4),
    ].join('/');
    let record = bins.get(key);
    if (!record) bins.set(key, (record = { nx, ny, nz, x: 0, y: 0, z: 0, area: 0 }));
    if (standing) record.standing = true;
    record.x += area * x;
    record.y += area * y;
    record.z += area * z;
    record.area += area;
  }
  const result = [];
  for (const patch of bins.values()) {
    if (patch.area < (patch.nz ? 0.022 : 0.117)) continue;
    patch.x /= patch.area;
    patch.y /= patch.area;
    patch.z /= patch.area;
    result.push(patch);
  }
  return result;
}

const cell = 12;
const grid = (a, b) => a * 16384 + b;

export class Reflectors {
  constructor() {
    this.grid = new Map();
    this.members = new WeakMap();
    this.groups = [];
  }
  add(owner, patches) {
    if (!patches?.length) return;
    let list = this.members.get(owner);
    if (!list) this.members.set(owner, (list = []));
    for (const patch of patches) {
      const key = grid(Math.floor(patch.x / cell), Math.floor(patch.y / cell));
      let set = this.grid.get(key);
      if (!set) this.grid.set(key, (set = new Set()));
      patch.d = patch.x * patch.nx + patch.y * patch.ny + patch.z * patch.nz;
      patch.key = key;
      patch.margin = Math.min(3.1, Math.sqrt(patch.area) * 0.59);
      set.add(patch);
      list.push(patch);
    }
  }
  remove(owner) {
    const list = this.members.get(owner);
    if (!list) return;
    for (const patch of list) {
      const set = this.grid.get(patch.key);
      set.delete(patch);
      if (set.size === 0) this.grid.delete(patch.key);
    }
    this.members.delete(owner);
  }
  // A prototype window is given the same basis as its actual mesh.
  instances(owner, sites, prototypes) {
    for (let i = 0; i < sites.length; i += 9) {
      const samples = prototypes.get(sites[i + 7]);
      if (!samples) continue;
      const cos = Math.cos(sites[i + 3]),
        sin = Math.sin(sites[i + 3]),
        s = sites[i + 4],
        h = sites[i + 5];
      this.add(
        owner,
        samples.map((q) => ({
          x: sites[i] + s * (cos * q.x - sin * q.y),
          y: sites[i + 1] + s * (sin * q.x + cos * q.y),
          z: sites[i + 2] + h * q.z,
          nx: cos * q.nx - sin * q.ny,
          ny: sin * q.nx + cos * q.ny,
          nz: q.nz,
          area: q.area * Math.abs(s * (q.nz ? s : h)),
        })),
      );
    }
  }
  select(eye, dir, previous, wet, aspect, zoom, mirrorFar = 72) {
    let glass = null,
      pool = null,
      best = 0.0028,
      sheen = 0.00019;
    const groups = this.groups;
    let count = 0;
    const a = Math.floor(eye.x / cell),
      b = Math.floor(eye.y / cell);
    const halfX = aspect / 1.49 / zoom,
      halfY = 1 / 1.49 / zoom;
    const f = Math.hypot(dir.x, dir.y) || 1;
    const cos = dir.x / f,
      sin = dir.y / f;
    for (let i = a - 2; i <= a + 2; ++i)
      for (let j = b - 2; j <= b + 2; ++j) {
        const candidates = this.grid.get(grid(i, j));
        if (!candidates) continue;
        for (const q of candidates) {
          if (q.nz && !wet && !q.standing) continue;
          const x = q.x - eye.x,
            y = q.y - eye.y,
            z = q.z - eye.z;
          const d2 = x * x + y * y + z * z;
          if (d2 > (q.standing ? 35 * 35 : 22 * 22) || d2 < 0.001) continue;
          const along = x * dir.x + y * dir.y + z * dir.z;
          const margin = q.margin;
          if (along < -margin) continue;
          const right = Math.abs(x * sin - y * cos);
          const up = Math.abs(z * f - (x * cos + y * sin) * dir.z);
          const edge = Math.max(0, right - along * halfX, up - along * halfY);
          if (edge >= margin) continue;
          const signed = q.nx * x + q.ny * y + q.nz * z;
          const distance = Math.abs(signed);
          if (distance < 0.125) continue;
          // The loose centroid test can admit an entire plane behind
          // the camera. Require the furthest reflected frustum corner
          // to lie on the viewer’s side before using an oblique near plane.
          const forward = Math.sign(signed) * (q.nx * dir.x + q.ny * dir.y + q.nz * dir.z);
          const across = Math.abs(q.nx * sin - q.ny * cos);
          const upright = Math.abs(q.nz * f - (q.nx * cos + q.ny * sin) * dir.z);
          if (forward + across * halfX + upright * halfY <= distance / mirrorFar + 0.0001) continue;
          // Approximate the projected solid angle and prefer the centre
          // of the view. Hysteresis avoids flickering at a glazed corner.
          const inv = 1 / Math.sqrt(d2);
          const front = Math.max(0, along) * inv;
          const projected = q.area * distance * inv;
          const coverage = 1 - (edge / margin) ** 2;
          const score = (projected * (0.155 + front * front) * coverage) / (d2 + 0.5);
          if (q.nz) {
            if (score > sheen) {
              sheen = score;
              pool = q;
            }
          } else {
            // A long shopfront has multiple spatial samples. Keep its
            // score continuous when one narrow opening leaves the view.
            let k = 0;
            while (k < count && !samePlane(q, groups[k].patch)) ++k;
            const group = (groups[k] ??= {});
            if (k === count) {
              group.patch = q;
              group.peak = group.sum = score;
              count++;
            } else {
              group.sum += score;
              if (score > group.peak) {
                group.peak = score;
                group.patch = q;
              }
            }
          }
        }
      }
    let alternate = null,
      other = 0,
      primary = 0;
    for (let k = 0; k < count; k++) {
      const g = groups[k];
      let score = g.sum;
      if (samePlane(g.patch, previous)) score *= 2;
      if (score > best) {
        if (primary > other) {
          other = primary;
          alternate = glass;
        }
        best = score;
        primary = g.sum;
        glass = g.patch;
      } else if (g.sum > other) {
        other = g.sum;
        alternate = g.patch;
      }
      // Never retain streamed patches through scratch space.
      g.patch = null;
    }
    // A second already-visible plane must be illuminated before it
    // outranks the primary. Weight uses unboosted apparent area.
    const fraction = (other - 0.0012) / Math.max(0.002, primary);
    const t = Math.max(0, Math.min(1, (fraction - 0.096) / 0.356));
    return { glass, pool, alternate: glass && t > 0 ? alternate : null, fill: t * t * (3 - 2 * t) };
  }
}

export function samePlane(a, b) {
  if (!a || !b) return false;
  const cosine = a.nx * b.nx + a.ny * b.ny + a.nz * b.nz;
  if (Math.abs(cosine) <= 0.99997) return false;
  const x = b.x - a.x,
    y = b.y - a.y,
    z = b.z - a.z;
  return Math.abs(x * a.nx + y * a.ny + z * a.nz) < 0.075 && Math.abs(x * b.nx + y * b.ny + z * b.nz) < 0.075;
}
