import { Elm, Sugar, Norway } from '../../landscape/tree-sites.js';
import { Tree } from '../../landscape/grove.js';
// Looking west from the Innis quad. The two red-brick frames sit either
// side of a narrower recessed stair. Green fabric stops below the first
// light, with three distinct parts and an inset at the central doorway.
import { B, M, v, rod, quad, segment, metal, zinc, light, ash, lamp, emitter, pair } from '../park-east/common.js';
import { entry, curtain, reveal } from './cast.js';
import { fit } from '../quad/core/fittings.js';
import { innisTables, innisStandards } from '../../../../simulation/campus/innis.js';
const clay = new M(0xa85439, 0.0215),
  limestone = new M(0xccc0b0, 0.0216),
  sand = new M(0xbdae9d, 0.0216),
  rail = new M(0x272727, 0.361),
  red = new M(0x994f42, 0.377),
  canvas = new M(0x226753, 0.212),
  welting = new M(0x377660, 0.27),
  bench = new M(0x53443a, 0.0218),
  slab = new M(0xb7a99e, 0.0213);
function canopy(f, a, b, d) {
  const p = (x) => f.at(x, 3.927, d),
    q = (x) => f.at(x, 3.034, 2.297);
  quad(p(a), q(a), q(b), p(b), canvas);
  quad(p(b), q(b), q(a), p(a), canvas);
  f.ledge(a, b, 2.812, 3.053, 2.231, 2.291, canvas);
  for (let j = 0; j <= 4; j++) {
    const x = a + ((b - a) * j) / 4;
    rod(p(x), q(x), 0.018, welting, 4);
    if (j % 2 === 0) rod(f.at(x, 2.845, d), q(x), 0.025, rail, 6);
  }
  rod(q(a), q(b), 0.022, light, 5);
  rod(f.at(a, 2.829, 2.222), f.at(b, 2.829, 2.222), 0.042, rail, 5);
}
function brickFrame(f, z, h) {
  const w = f.width;
  f.ledge(0, w, 3.74, 4.203, -0.285, 0.108, clay);
  for (const x of [0, w - 0.814]) {
    f.ledge(x, x + 0.814, 4.187, 10.281, -0.281, 0.164, clay);
    f.ledge(x, x + 0.814, 10.279, h, -0.261, 0.143, limestone);
  }
  for (const [j, t] of [4.191, 7.196, 10.218].entries()) {
    const a = 0.801,
      b = w - a,
      m = w / 2;
    const top = t + (j === 2 ? 1.859 : 1.942);
    for (const [l, r] of [
      [a, m - 0.871],
      [m + 0.871, b],
    ]) {
      reveal(f, l, r, t, top, {
        frame: rail,
        plane: -0.087,
        depth: 2.608,
        divisions: 2,
        sill: false,
        blind: false,
      });
      f.ledge(l - 0.036, r + 0.036, t - 0.072, t + 0.012, -0.101, 0.146, zinc);
      f.ledge(l + 0.112, r - 0.131, t + 0.653, t + 0.715, -1.626, -0.911, bench);
    }
    f.ledge(m - 0.877, m + 0.877, t, top, -0.304, 0.011, red);
    for (let k = 1; k < 6; k++) f.panel(m - 0.873, m + 0.873, t + 0.33 * k, t + 0.33 * k + 0.024, 0.027, rail);
    f.ledge(a, b, top, j === 2 ? h : t + 3.024, -0.236, 0.059, j === 1 ? clay : limestone);
    f.ledge(a - 0.026, b + 0.026, top - 0.042, top + 0.024, -0.305, 0.081, metal);
  }
  for (const x of [0, w - 0.575]) {
    f.ledge(x, x + 0.575, z, 1.474, -0.302, 0.093, sand);
    for (let j = 0; j < 6; j++) f.panel(x, x + 0.575, 0.296 + j * 0.19, 0.311 + j * 0.19, 0.098, light);
    f.ledge(x, x + 0.575, 1.466, 3.819, -0.307, 0.089, clay);
  }
  curtain(f, 0.568, w - 0.568, 0.168, 3.761, 4, -0.221, 4.562, { frame: rail, light: false, split: 0.717 });
}
function courtFace(f, z, h) {
  if (f.width > 6) brickFrame(f, z, h);
  else if (f.width > 2.3) {
    entry(f, f.width / 2, 0.17, f.width, 3.268, '', -0.266);
    f.ledge(0, f.width, 3.255, 4.137, -0.326, 0.047, limestone);
    for (const a of [4.126, 7.167, 10.149]) {
      curtain(f, 0, f.width, a, a + 2.3, 3, -0.151, 3.872, { frame: rail, split: 0.263, light: false });
      f.ledge(0, f.width, a + 2.289, Math.min(h, a + 3.048), -0.244, 0.016, limestone);
    }
  } else f.ledge(0, f.width, z, h, -0.181, 0.071, clay);
  f.ledge(0, f.width, h - 0.096, h + 0.112, -0.246, 0.193, zinc);
}
function table(fine) {
  for (const [x, r, z, n] of [
    [0, 0.448, 0.768, 6],
    [-0.782, 0.179, 0.454, 3],
    [0.782, 0.179, 0.454, 3],
  ]) {
    const step = (r * 2) / (fine ? n : 1);
    for (let i = 0; i < (fine ? n : 1); i++)
      B(x - r + i * step, -1.16, z - 0.066, x - r + (i + 1) * step - 0.012, 1.16, z, bench);
  }
  for (const y of [-0.851, 0.851]) {
    B(-0.921, y - 0.053, 0.323, 0.922, y + 0.056, 0.401, rail);
    for (const s of pair) rod(v(s * 0.588, y, 0.032), v(s * 0.269, y, 0.716), 0.067, rail, 4);
  }
}
function plaza() {
  const f = segment([493.983, 442.005], [493.766, 426.815]);
  for (const [a, b, d] of [
    [0.077, 5.247, 0.093],
    [5.336, 9.841, -0.881],
    [9.931, 15.126, 0.103],
  ])
    canopy(f, a, b, d);
  B(493.05, 426.433, 0.055, 500.565, 442.434, 0.17, slab);
  B(500.564, 433.259, 0.061, 509.194, 435.507, 0.17, slab);
  for (let x = 494.69; x < 509; x += 1.653) {
    const w = x < 500.565 ? 7.976 : 1.118;
    B(x, 434.404 - w, 0.166, x + 0.018, 434.404 + w, 0.179, ash);
  }
  for (let y = 427.641; y < 442.259; y += 1.96) B(493.991, y, 0.162, 500.557, y + 0.023, 0.181, ash);
  for (const [x, y] of innisTables) fit(table, v(x, y, 0.171), 0, 1, 1, 73);
  for (const [x, y, h] of innisStandards) {
    const r = h > 2 ? 0.363 : 0.166;
    rod(v(x, y, 0.069), v(x, y, 0.318), 0.135, rail, 8, 0.096);
    rod(v(x, y, 0.29), v(x, y, h - r * 0.491), h > 2 ? 0.058 : 0.072, rail, 8);
    for (let j = 0; j < 4; j++) {
      const rr = (i) => r * (0.364 + 0.598 * Math.sin(i * 0.691));
      rod(
        v(x, y, h - r + j * r * 0.344),
        v(x, y, h - r + (j + 1) * r * 0.344),
        rr(j),
        j < 3 ? lamp : rail,
        10,
        rr(j + 1),
      );
    }
    rod(v(x, y, h + 0.374 * r), v(x, y, h + 0.677 * r), r * 0.944, rail, 10, 0.068);
    if (h > 2) {
      for (const s of pair) {
        rod(v(x, y + s * 0.103, 0.292), v(x, y + s * 0.103, h - 0.413), 0.022, metal, 6);
        rod(v(x, y + s * 0.103, h - 0.413), v(x, y + s * r, h + 0.05), 0.023, metal, 6);
      }
      emitter(v(x, y, h - 0.076), 4.176, 18, 0xffecce, 3);
    }
  }
}
export function innisCourt(f, z, h, id) {
  if (id !== 138331 || f.o.x < 492.85 || f.o.y > 442.1 || f.o.y < 426.78 || z > 0) return false;
  if (f.n.x > 0.99 && f.width > 6 && f.o.y > 441.8) plaza();
  courtFace(f, z, h);
  return true;
}

// The taller canopy is on the north lawn, beyond the lamp and benches.
// Do not put a trunk through the middle of the paved route to the doors.
export function innisTrees(grove) {
  for (const [type, x, y, scale, height, angle] of [
    [Norway, 501.441, 442.239, 0.664, 0.78, 1.093],
    [Elm, 511.339, 440.318, 0.73, 0.818, 2.992],
    [Sugar, 507.886, 427.237, 0.621, 0.577, 4.063],
  ])
    grove.placements.push(new Tree(type, v(x, y, 0.103), angle, scale, height, 58, true));
}
