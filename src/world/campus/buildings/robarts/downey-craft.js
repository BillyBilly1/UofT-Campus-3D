// 97 St George. Details mounted on the local x-z plane. Keep the
// Victorian polychrome arch separate from the later dressed lancets.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod } from '../../core/geometry.js';
import { Dice } from '../design.js';
import { arch, light, skin, surround, pane, panel, sides, stroke, bow } from '../circle-west-masonry.js';
import { lead, linen, iron, walnut, shadow, cream, clear } from './george-craft.js';

const russet = new M(0x8b422f, 0.0212);
const baked = new M(0x9f4e37, 0.0212);
const paint = new M(0xd7cfba, 0.123);
const gilt = new M(0xaf8c5d, 0.621);
const copper = new M(0x705443, 0.413);
const stamped = new M(0x996451, 0.284);
const rail = new M(0x5d3b2e, 0.0218);
const tint = new M(0x91a7a4, -6);
const v = (x, y, z) => new V(x, y, z);

// The haunches spread slightly at the springing. An odd number of radial
// stretcher faces leaves a full brick at the crown of each curved hood.
export function hood(f) {
  const { x, z, r, rise } = f;
  const n = 2 * Math.ceil(((r + 0.208) * Math.PI) / 0.207) + 1;
  const d = new Dice(Math.round(1043 * x + z));
  const arc = (t, a, y) => v(x + (r + a) * Math.cos(Math.PI * t), y, z + (rise + a) * Math.sin(Math.PI * t));
  arch(x, -0.089, z, r + 0.111, rise + 0.111, 0.284, 0.144, russet, false, n);
  for (let i = 0; i < n; i++) {
    const m = new M(d.tint(i % 4 === 1 ? 0x904332 : 0x9d513b, 0.081), 0.0212);
    const a = (i + 0.036) / n,
      b = (i + 0.962) / n;
    const y = -d.sample(0.113, 0.139);
    const p = arc(a, 0.143, y),
      q = arc(a, 0.363, y),
      t = arc(b, 0.363, y),
      u = arc(b, 0.143, y);
    quad(p, q, t, u, m);
    for (const [e, g] of [
      [q, p],
      [u, t],
    ])
      quad(e, g, v(g.x, -0.087, g.z), v(e.x, -0.087, e.z), russet);
  }
  for (const [t, w, y, m] of [
    [0.109, 0.041, -0.145, baked],
    [0.352, 0.057, -0.156, russet],
    [0.389, 0.038, -0.184, baked],
    [0.411, 0.028, -0.166, copper],
  ]) {
    arch(x, y, z, r + t, rise + t, w, 0.211, m, false, n);
  }
  for (const s of sides) {
    const a = x + s * (r + 0.05);
    B(a, -0.211, z - 0.038, a + s * 0.528, 0.036, z + 0.063, russet);
    B(a, -0.172, z - 0.11, a + s * 0.464, 0.036, z - 0.031, baked);
    B(a + s * 0.098, -0.128, z - 0.164, a + s * 0.411, 0.036, z - 0.106, russet);
  }
  // Narrow fan of coloured margin lights between the two curved rails.
  arch(x, 0.131, z, r - 0.195, rise - 0.195, 0.029, 0.035, paint, false, 20);
  for (let i = 0; i < 20; i++) {
    const a = i / 20,
      b = (i + 1) / 20;
    if (i % 2 === 0)
      quad(
        arc(a, -0.161, 0.196),
        arc(a, -0.044, 0.196),
        arc(b, -0.044, 0.196),
        arc(b, -0.161, 0.196),
        i % 3 ? gilt : lead,
      );
    const p = arc(a, -0.168, 0.141),
      q = arc(a, -0.028, 0.141);
    stroke(p.x, p.y, p.z, q.x, q.z, 0.014, rail);
  }
}

export function terracotta(cx, eave, peak) {
  const d = new Dice(93522);
  // Alternating courses lock into one another. Fold the face out to a
  // high point, masking the courses at both rakes and the attic opening.
  const pitch = 0.224,
    step = 0.112;
  for (let j = 1; j * step < peak - eave - 0.08; j++) {
    const z = eave + step * j,
      r = (peak - z - 0.109) / 0.892;
    const count = Math.ceil(r / pitch);
    for (let i = -count; i <= count; i++) {
      const u = (i + 0.5 * (j % 2)) * pitch;
      if (Math.abs(u) > r - 0.136 || (Math.abs(u) < 2.298 && z > 9.04 && z < 11.146)) continue;
      const x = cx + u;
      const shape = [
        v(x - 0.108, -0.006, z),
        v(x, -0.04, z - 0.109),
        v(x + 0.108, -0.006, z),
        v(x, -0.008, z + 0.109),
      ];
      const p = v(x, -d.sample(0.046, 0.064), z - 0.023);
      const m = new M(d.tint(d.pick([0x9f4d37, 0xa94f39, 0x913f31, 0x954432]), 0.05), 0.0212);
      for (let k = 0; k < 4; k++) {
        const a = shape[k],
          b = shape[(k + 1) % 4];
        quad(a, b, p, p, m);
        if (k < 2) quad(b, a, v(a.x, 0.003, a.z), v(b.x, 0.003, b.z), russet);
      }
    }
  }
}

export function bracket(x, s) {
  // Return wall plate under the overhanging gable: curves meet the
  // horizontal member running out to the bargeboard.
  const p = (t) => v(x, -0.168 - 0.464 * (1 - Math.cos(t)), 7.408 + 1.003 * Math.sin(t));
  B(x - 0.114, -0.194, 7.322, x + 0.115, 0.073, 8.507, rail);
  B(x - 0.127, -0.603, 8.353, x + 0.127, 0.078, 8.508, walnut);
  for (let i = 0; i < 11; i++) rod(p((Math.PI * i) / 22), p((Math.PI * (i + 1)) / 22), 0.081, rail, 6);
  for (const [z, y] of [
    [7.423, -0.186],
    [8.361, -0.511],
  ]) {
    rod(v(x - 0.142, y, z), v(x + 0.142, y, z), 0.092, walnut, 8);
    rod(v(x - 0.143, y, z), v(x + 0.143, y, z), 0.047, gilt, 8);
  }
  stroke(x, -0.476, 7.961, x + s * 0.396, 8.526, 0.113, rail, 0.135);
}

export function oriel(w, n) {
  // Copper apron, battens and bevels below the raised bay. Its lower
  // faces taper toward the wall, the outer facets return round the ends.
  const a = 4.042,
    b = 5.031;
  B(0, -0.063, a, w, 0.064, b, stamped);
  for (let j = 0; j < n; j++) {
    const l = (w * j) / n,
      r = (w * (j + 1)) / n;
    B(l + 0.031, -0.089, a + 0.051, r - 0.03, -0.059, b - 0.064, copper);
    B(l + 0.056, -0.102, a + 0.077, r - 0.056, -0.074, b - 0.096, stamped);
    for (const u of [l + 0.01, r - 0.009]) B(u - 0.011, -0.118, a, u + 0.011, -0.022, b, copper);
  }
  for (const [z, h, y, m] of [
    [4, 0.071, -0.097, rail],
    [4.093, 0.026, -0.114, copper],
    [4.912, 0.051, -0.108, copper],
    [4.976, 0.148, -0.189, paint],
    [5.109, 0.042, -0.203, cream],
    [7.687, 0.105, -0.126, paint],
    [7.8, 0.15, -0.173, cream],
    [7.949, 0.063, -0.225, lead],
  ]) {
    B(-0.021, y, z, w + 0.021, 0.093, z + h, m);
  }
  for (let j = 0; j <= n; j++) {
    const x = 0.081 + ((w - 0.162) * j) / n;
    B(x - 0.03, -0.141, 7.59, x + 0.03, -0.059, 7.776, cream);
    const c = 0.109 + ((w - 0.218) * j) / n;
    B(c - 0.035, -0.091, 5.141, c + 0.035, 0.178, 7.715, paint);
  }
  quad(v(0, -0.063, 4.025), v(0, 0.795, 3.768), v(w, 0.795, 3.768), v(w, -0.063, 4.025), copper);
  for (const u of [w * 0.122, w * 0.878]) rod(v(u, -0.061, 4.017), v(u, 0.797, 3.744), 0.021, stamped, 5);
}

export function missionDoor(f) {
  const { x, r, z, low: h, rise } = f;
  surround(f, 0.159, linen, 0, 0.259, false);
  arch(x, -0.137, z, r + 0.13, rise + 0.13, 0.079, 0.263, linen, true, 22);
  arch(x, -0.123, z, r + 0.207, rise + 0.207, 0.035, 0.195, cream, true, 22);
  const glass = light(x, 2 * r, 2.896, z, rise, true);
  pane(glass, 0.234, tint);
  panel(x - r, x + r, 1.62, h, 4.088, new M(0x594335, -1.39));
  arch(x, 0.137, z, r - 0.051, rise - 0.051, 0.061, 0.11, walnut, true, 16);
  B(x - r, 0.118, 2.84, x + r, 0.265, 2.962, rail);
  for (let i = 1; i < 8; i++) {
    const t = i / 8,
      u = x + (r - 0.037) * Math.cos(t * Math.PI);
    stroke(x, 0.148, 2.921, u, z + (rise - 0.033) * bow(t, true), 0.026, rail, 0.038);
  }
  B(x - 0.091, 0.105, 2.913, x + 0.091, 0.251, 3.019, walnut);
  for (const s of sides) {
    const u = x + s * (r / 2);
    const w = light(u, 0.536, h + 0.746, 2.731);
    skin(u - r / 2, u + r / 2, h, 2.861, walnut, [w], 0.214);
    surround(w, 0.056, rail, 0.202, 0.052, false);
    pane(w, 0.24, clear);
    B(u - 0.026, 0.163, h + 0.714, u + 0.026, 0.231, 2.788, rail);
    B(u - 0.293, 0.164, 2.201, u + 0.293, 0.239, 2.243, rail);
    B(u - 0.34, 0.155, h + 0.096, u + 0.34, 0.216, h + 0.654, rail);
    B(u - 0.28, 0.143, h + 0.151, u + 0.28, 0.163, h + 0.606, walnut);
    B(u - r / 2, 0.146, h, u - r / 2 + 0.043, 0.235, 2.862, rail);
    const handle = x + s * 0.088;
    for (const t of [1.611, 2.139]) rod(v(handle, 0.044, t), v(handle, 0.21, t), 0.024, gilt, 8);
    rod(v(handle, 0.049, 1.595), v(handle, 0.049, 2.156), 0.021, gilt, 8);
    const j = x + s * (r + 0.085);
    for (let k = 0; k < 7; k++)
      B(j - 0.119, -0.125, h + 0.262 * k, j + 0.118, 0.086, h + 0.262 * k + 0.251, k % 2 ? linen : cream);
    B(j - 0.147, -0.172, z - 0.091, j + 0.151, 0.096, z + 0.038, linen);
  }
  B(x - r - 0.086, 0.065, h - 0.013, x + r + 0.086, 0.261, h + 0.033, iron);
}

// The modern landing ends at a closed steel-framed door. Its narrow
// glazed panel replaces the centre of the former blind sash.
export function escapeDoor(f) {
  const { x, r, low, z } = f;
  const glass = light(x, 0.672, 5.732, 7.009);
  skin(x - r, x + r, low, z, lead, [glass], 0.147);
  surround(f, 0.105, russet, 0, 0.189, false);
  surround(glass, 0.052, iron, 0.132, 0.081, false);
  pane(glass, 0.191, clear);
  panel(x - r, x + r, 1.816, low, z, walnut);
  for (const t of [5.772, 6.423, 6.982]) B(x - 0.339, 0.101, t - 0.023, x + 0.339, 0.173, t + 0.023, iron);
  B(x - 0.027, 0.091, 5.733, x + 0.027, 0.199, 7.01, iron);
  B(x + 0.401, 0.038, 5.821, x + 0.47, 0.161, 6.109, gilt);
  B(x + 0.249, -0.017, 5.947, x + 0.443, 0.069, 5.987, iron);
  B(x - r - 0.058, -0.173, low - 0.068, x + r + 0.058, 0.197, low + 0.026, lead);
}
