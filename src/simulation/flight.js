import { Vector3, Triangle, MathUtils } from 'three/webgpu';
import { surface as campusGrade } from './campus/grade.js';
import { surface as streetGrade, boundary } from './chinatown/scene.js';
import { verandaContact } from './campus/quad-west.js';
import { sweep, collides } from './barriers.js';

const { clamp, degToRad, smoothstep } = MathUtils;
export const topSpeed = 88 / 3.6;
export const liftoff = 3.25, handoff = 6.25;
const clearance = 0.21;
const campusLimits = { left: -640, right: 1728, bottom: -1680, top: 2151 };
const cell = (x) => Math.floor(x / 8);
const key = (x, y) => x + 2048 * y;

// Reuse the district's architectural silhouette. Its flat position buffer
// includes roofs and glass, including buildings outside the streamed cells.
// Store offsets, not Mesh references or a second copy of the city.
export class Airspace {
  constructor(district, positions) {
    this.limits = district.campus ? campusLimits : boundary;
    this.grade = district.campus ? campusGrade : streetGrade;
    this.boxes = district.w.sim.boxes;
    this.grid = new Map();
    this.positions = positions;
    this.triangle = new Triangle();
    this.nearest = new Vector3();
    // The outline worker already partitions more than a million faces.
    // Index only the blocks a flight visits, once per district. The
    // unindexed form is also supported by independent model previews.
    const blocks = district.outline?.blocks;
    this.pending = blocks ? blocks.bins.slice() : [];
    this.indices = blocks?.indices;
    if (!blocks) this.indexFaces(0, positions.length / 3);
    // A regional parcel has no local triangles. Include precisely the
    // indexed mesh used by the backdrop, with the same omissions and caps.
    // The synchronous path may have constructed the mesh in Skyline.stage.
    const geo = district.background?.mesh?.geometry;
    this.regional = district.campus && (district.outline?.city ?? (geo?.index && {
      positions: geo.attributes.position.array, ids: geo.index.array,
    }));
    if (this.regional) this.indexFaces(0, this.regional.ids.length, true);
  }

  indexFaces(start, count, regional = false) {
    const p = regional ? this.regional.positions : this.positions;
    const indices = regional ? this.regional.ids : this.indices;
    for (let k = start; k < start + count; k += 3) {
      const i = (indices ? indices[k] : k) * 3;
      const b = indices ? 3*indices[k+1] : i+3;
      const c = indices ? 3*indices[k+2] : i+6;
      const x0 = cell(Math.min(p[i], p[b], p[c]) - clearance);
      const x1 = cell(Math.max(p[i], p[b], p[c]) + clearance);
      const y0 = cell(Math.min(p[i + 1], p[b+1], p[c+1]) - clearance);
      const y1 = cell(Math.max(p[i + 1], p[b+1], p[c+1]) + clearance);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const id = key(x, y);
        let group = this.grid.get(id);
        if (!group) this.grid.set(id, (group = []));
        group.push(regional ? ~k : k);
      }
    }
  }

  obstruction(point) {
    const { x, y, z } = point, { left, right, bottom, top } = this.limits;
    if (x < left || x > right || y < bottom || y > top || z > 72) return 'flightLimit';
    // Check sub-grid balcony screening in metres before the skyline
    // broad phase. The distant packet cannot represent millimetre mesh.
    if (this.limits === campusLimits && z < 9 && verandaContact(x,y,z,clearance)) return 'obstacle';
    if (z < 10 || (x>1440 && y>1400 && z<20)) {
      const ground = this.grade(x, y, z - clearance);
      if (z < ground + 0.32 || (z < ground + 2.4 && collides(x, y, this.boxes))) return 'obstacle';
    }
    // A face can extend well beyond the block containing its first vertex.
    // Test every overlapping padded bound before consulting the fine grid.
    for (let i = this.pending.length - 1; i >= 0; i--) {
      const { box: { min, max }, start, count } = this.pending[i];
      if (x < min.x - clearance || x > max.x + clearance ||
          y < min.y - clearance || y > max.y + clearance) continue;
      this.indexFaces(start, count);
      this.pending.splice(i, 1);
    }
    const faces = this.grid.get(key(cell(x), cell(y)));
    if (!faces) return;
    const { triangle, nearest } = this;
    for (const offset of faces) {
      const k = offset < 0 ? ~offset : offset;
      const p = offset < 0 ? this.regional.positions : this.positions;
      const indices = offset < 0 ? this.regional.ids : this.indices;
      const i = (indices ? indices[k] : k) * 3;
      const b = indices ? 3*indices[k+1] : i+3;
      const c = indices ? 3*indices[k+2] : i+6;
      if (z > Math.max(p[i + 2], p[b+2], p[c+2]) + clearance ||
          z < Math.min(p[i + 2], p[b+2], p[c+2]) - clearance) continue;
      triangle.a.fromArray(p, i);
      triangle.b.fromArray(p, b);
      triangle.c.fromArray(p, c);
      triangle.closestPointToPoint(point, nearest);
      if (nearest.distanceToSquared(point) < clearance ** 2) return 'obstacle';
    }
  }

  launchSite(player) {
    const { x, y, yaw, floor } = player.p;
    const ground = this.grade(x, y, floor);
    // Leave room for a crouch and check the entire lift, including lintels.
    for (const distance of [0.93, 0.69]) for (const turn of [0, 32, -32, 65, -65, 100, -100, 145, -145, 180]) {
      const a = degToRad(yaw + turn);
      const p = new Vector3(x + Math.cos(a) * distance, y + Math.sin(a) * distance, 0);
      const base = this.grade(p.x, p.y, ground);
      if (Math.abs(base - ground) > 0.19 || sweep(player.p, p, this.boxes)) continue;
      let clear = true;
      for (let i = 0; i <= 14; i++) {
        p.z = base + 0.36 + i * 0.14;
        if (this.obstruction(p)) {
          clear = false;
          break;
        }
      }
      if (clear) return { pad: p.setZ(base), yaw: yaw + turn, ground, distance };
    }
  }
}

export class Flight {
  constructor(space, site) {
    this.space = space;
    this.site = site;
    this.position = site.pad.clone();
    this.velocity = new Vector3();
    this.target = new Vector3();
    this.yaw = site.yaw;
    this.pitch = -4;
    this.roll = 0;
    this.turn = 0;
    this.elapsed = 0;
    this.timer = 0;
    this.speed = 0;
    this.pose = new Float64Array(5);
    this.lift(0);
  }

  get launching() {
    return this.elapsed < handoff;
  }

  lift(time) {
    this.elapsed = time;
    const rise = smoothstep(time, liftoff, 4.85);
    this.position.z = this.site.pad.z + 0.062 + rise * 2.2 + 0.048 * Math.sin(Math.PI * rise);
  }

  look(yaw, pitch) {
    if (this.launching) return;
    this.yaw += yaw;
    this.turn = clamp(this.turn + yaw, -16, 16);
    this.pitch = clamp(this.pitch + pitch, -88, 86);
  }

  update(seconds, mask) {
    const dt = clamp(seconds, 0, 0.15);
    if (this.launching) {
      this.timer += Math.max(0, Math.min(dt, this.elapsed + dt - liftoff));
      this.lift(Math.min(this.elapsed + dt, handoff));
      return;
    }
    this.timer += seconds;
    const pressed = (bit) => Number(!!(mask & bit));
    this.look(105 * dt * (pressed(16) - pressed(32)), 84 * dt * (pressed(64) - pressed(128)));
    const forward = pressed(1) - pressed(2);
    const right = pressed(8) - pressed(4);
    const climb = pressed(512) - pressed(1024);
    const a = degToRad(this.yaw);
    const target = this.target.set(
      forward * Math.cos(a) + right * Math.sin(a),
      forward * Math.sin(a) - right * Math.cos(a),
      climb,
    );
    // Normalise all three axes together. A diagonal climb gets the same
    // speed budget as straight flight. Pitch controls the camera independently.
    target.setLength(mask & 256 ? topSpeed : 10);
    const v = this.velocity;
    const delta = v.distanceTo(target);
    if (delta) v.lerp(target, Math.min(1, (target.lengthSq() ? 16 : 28) * dt / delta));
    v.clampLength(0, topSpeed);
    const bank = -right * (mask & 256 ? 0.28 : 0.16) + this.turn * 0.013;
    this.roll = MathUtils.damp(this.roll, bank, 6, dt);
    this.turn *= Math.exp(-8 * dt);
    // At 88 km/h a slow frame can cross an entire wall. Resolve small
    // steps axis by axis, so a glancing collision still slides along it.
    const steps = Math.max(1, Math.ceil((v.length() * dt) / 0.12));
    const p = this.position;
    this.warning = '';
    for (let i = 0; i < steps; i++) {
      for (const axis of ['z', 'x', 'y']) {
        if (Math.abs(v[axis]) < 1e-7) continue;
        const before = p[axis];
        p[axis] += v[axis] * dt / steps;
        const reason = this.space.obstruction(p);
        if (reason) {
          this.warning = reason;
          p[axis] = before;
          v[axis] = 0;
        }
      }
    }
    this.speed = v.length() * 3.6;
  }

  camera() {
    this.position.toArray(this.pose);
    this.pose[3] = this.yaw;
    this.pose[4] = this.pitch;
    return this.pose;
  }
}
