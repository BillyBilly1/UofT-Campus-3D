import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { quad, rod, pole } from '../core/geometry.js';
import { Tree } from './grove.js';
import { groundAt } from './garden-corridor.js';
import { rootSamples } from './root-contact.js';
import { prototype, polar, chips, tri, sedge } from '../buildings/botany.js';
import { Dice } from '../buildings/design.js';
import { Z } from '../../../simulation/campus/coordinates.js';

// Low cast-iron surrounds for trunks on hard surfaces. All ribs are open
// over the recessed earth. Radii and ironwork are inferred, not surveyed.
function guard(style, fine) {
  const dark = new M(0x3b3733, 0.366);
  const edge = new M(style ? 0x6e6c64 : 0x656761, 0.48);
  const random = new Dice(514677 + style * 47);
  const steps = fine ? 48 : 24;
  const p = (angle, r, h) => polar(angle).scale(r).add(Z.scale(h));
  const rib = (a, r1, r2, width, paint, h) => {
    const side = Z.cross(polar(a)).scale(width / 2),
      u = p(a, r1, h),
      v = p(a, r2, h);
    quad(u.sub(side), v.sub(side), v.add(side), u.add(side), paint);
    if (fine) {
      const low = Z.scale(0.011);
      quad(u.sub(side).sub(low), v.sub(side).sub(low), v.sub(side), u.sub(side), dark);
      quad(v.add(side).sub(low), u.add(side).sub(low), u.add(side), v.add(side), dark);
    }
  };
  for (let i = 0; i < steps; i++) {
    const a = (i * 2 * Math.PI) / steps,
      b = ((i + 1) * 2 * Math.PI) / steps;
    const band = (r, s, h, k, m) => quad(p(a, r, h), p(a, s, k), p(b, s, k), p(b, r, h), m);
    tri(new V(0, 0, 0.029), p(a, 0.72, 0.004), p(b, 0.72, 0.004), new M(random.tint(0x45372e, 0.075), 0.0217));
    band(0.738, 0.738, 0.015, -0.024, dark);
    band(0.723, 0.738, 0.023, 0.015, edge);
    band(0.683, 0.723, 0.023, 0.023, dark);
    band(0.678, 0.683, 0.012, 0.023, edge);
    band(0.326, 0.361, 0.024, 0.024, dark);
    band(0.318, 0.326, 0.018, 0.024, edge);
    const raised = i % (steps / 4) === 0;
    if (style === 0) {
      rib(a, 0.354, 0.691, raised ? 0.041 : fine ? 0.027 : 0.05, raised ? edge : dark, 0.021);
      if (fine) band(0.562, 0.577, 0.018, 0.018, dark);
    } else {
      if (i % (steps / 8) === 0) rib(a, 0.338, 0.695, 0.032, edge, 0.018);
      for (let j = 0; j < (fine ? 6 : 3); j++) {
        const r = 0.375 + j * (fine ? 0.052 : 0.104);
        band(r, r + (fine ? 0.023 : 0.055), 0.022, 0.022, dark);
      }
    }
    if (fine && raised)
      for (const k of [-0.087, 0.087]) {
        const q = p(a + k, 0.704, 0);
        pole(q.x, q.y, 0.023, 0.029, 0.014, edge, 6);
        rod(q.add(Z.scale(0.0293)), q.add(Z.scale(0.0302)), 0.005, dark, 5);
      }
  }
  if (fine) {
    for (let j = 0; j < 34; ++j) {
      const a = random.sample(0, 2 * Math.PI);
      const r = random.sample(0.19, 0.32);
      const at = p(a, r, 0.029 - (0.025 * r) / 0.72);
      if (j % 12 === 0) sedge(at, random, 0.024, 0.043, 5, true, true);
      else chips(at, random, 0.45);
    }
  }
}

// On the raised ravine banks, deform only the small patch of leaf litter
// and soil. Keep trunks, stakes and the rest of the canopy upright.
function fitBank(g, base, q) {
  const c = Math.cos(base.yaw) * base.scaleXY;
  const s = Math.sin(base.yaw) * base.scaleXY;
  const number = g.high.length;
  for (const set of [g.high, g.low]) {
    const copy = set[base.model].slice();
    for (const vert of copy) {
      const p = vert.p;
      const x = q.x + c * p.x - s * p.y,
        y = q.y + s * p.x + c * p.y;
      const dh = groundAt(x, y) - q.bank;
      p.z += dh / base.scaleZ;
      const gx = (groundAt(x + 0.02, y) - groundAt(x - 0.02, y)) * 25;
      const gy = (groundAt(x, y + 0.02) - groundAt(x, y - 0.02)) * 25;
      const n = vert.n;
      vert.n = new V(
        n.x - (n.z * (gx * c + gy * s)) / base.scaleZ,
        n.y - (n.z * (gy * c - gx * s)) / base.scaleZ,
        n.z,
      ).unit();
    }
    set.push(copy);
  }
  base.model = number;
}
export function groundTrees(mesh) {
  const g = mesh.grove;
  const patches = rootSamples(mesh);
  const stock = [];
  const result = { trees: patches.length, seated: 0, slopes: 0, slotted: 0, existing: 0, skipped: 0, blocked: 0 };
  for (const { tree, centre: q, rim, r, width } of patches) {
    const stable = rim.filter((v) => Math.abs(v.floor - q.floor) < 0.021).length;
    if (q.over != null) {
      ++result.blocked;
      continue;
    }
    if (q.bank > 0.101 && Math.abs(q.floor - q.bank) < 0.078 && q.tag === 0.0217) {
      tree.origin.z = q.floor - 0.008;
      if (tree.base) {
        tree.base.origin.z = q.floor;
        if (!tree.staked && !tree.grated) fitBank(g, tree.base, q);
      }
      ++result.slopes;
      continue;
    }
    if (!Number.isFinite(q.floor) || stable < 4 || q.group?.includes('Queen’s Park Crescent West / Wellesley')) {
      ++result.skipped;
      continue;
    }
    const soil = q.tag === 0.0217 || q.tag === -0.693;
    const mineral =
      [0.0213, 0.0214, 0.0221, 0.0222, 0.0223, 0.0224].includes(q.tag) ||
      (q.tag === 0 && q.group?.includes('Spadina × Harbord'));
    const lower = q.tag === 0 && q.floor < 0 && q.z > 0 && q.z - q.floor < 0.265;
    if (!soil && !mineral && !lower) continue;
    if (Math.abs(tree.origin.z - q.floor) > 0.014) {
      tree.origin.z = q.floor - 0.006;
      if (tree.base) tree.base.origin.z = q.floor;
      ++result.seated;
    }
    if (tree.grated) {
      ++result.existing;
      continue;
    }
    if (
      !mineral ||
      // An asphalt hit needs a placement review. Never add an automatic
      // iron grate in the travel lane as a side effect of ground seating.
      q.tag===.0213 ||
      stable < 7 ||
      (!tree.base && tree.detailDistance !== 62) ||
      r > 0.295 ||
      Math.hypot(q.sx, q.sy) > 0.018
    )
      continue;
    if (q.group?.includes('Temerty') && q.x > 697 && q.x < 704) continue;
    const style = Math.abs(Math.trunc(q.x * 14.41 + q.y * 0.747)) % 2;
    if (stock[style] == null) stock[style] = prototype(g, (fine) => guard(style, fine));
    const extent = Math.max(0.641, r / 0.283, width / 0.787);
    let base = tree.base;
    if (tree.staked || !base) {
      base = new Tree();
      g.placements.push(base);
    }
    base.origin = new V(q.x, q.y, q.floor);
    base.scaleZ = 1;
    base.yaw = tree.yaw;
    base.detailDistance = 13.5;
    base.scaleXY = extent;
    base.model = stock[style];
    ++result.slotted;
  }
  mesh.roots = result;
}
