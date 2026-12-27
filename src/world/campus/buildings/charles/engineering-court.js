// The three blocks between King's College Road and Rosebrugh share service
// walls. Split by actual perimeter, preserving the stone College Street model
// and the existing Mining stair in college-steps.js. See ACO 2292, 3131, 5063.
import {
  M,
  B,
  v,
  X,
  Y,
  rod,
  place,
  quad,
  plate,
  rectangle,
  sash,
  door,
  reveal,
  letters,
  light,
  flat,
  zinc,
  bronze,
  slate,
  cream,
  pale,
  ash,
  metal,
  shift,
  segment,
} from '../park-east/common.js';
import { archBand, band } from '../park-east/heritage.js';
import { hip, arch, opening, panel, lights, inscription, curtain, glazing } from './parts.js';
import { block } from '../../../../engine/geometry/context.js';
const sandstone = new M(0xafa291, 0.0216);
const clay = new M(0x904a3a, 0.0215),
  plum = new M(0x75483b, 0.0215);
const lintel = new M(0x8b7762, 0.0216),
  copper = new M(0x42675f, 0.37);
function oculus(f, x, z, r, m) {
  rod(f.at(x, z, 0), f.at(x, z, 0.154), r, m, 20);
  rod(f.at(x, z, 0.144), f.at(x, z, 0.17), r * 0.867, metal, 20);
  for (const angle of [0, Math.PI / 2]) {
    const d = f.u.scale(r * Math.cos(angle)).add(v(0, 0, r * Math.sin(angle)));
    const c = f.at(x, z, 0.174);
    rod(c.sub(d), c.add(d), 0.041, m, 5);
  }
}
function brickWindows(f, a, b, z, t, n, high) {
  const w = (b - a) / n;
  for (let j = 0; j < n; j++) {
    const x = a + j * w,
      c = x + w * 0.5;
    sash(f, x, x + w, z, t, z + 0.46, t - 0.38, clay, lintel, {
      ratio: high ? 0.436 : 0.347,
      divisions: 2,
      depth: 1.55,
      frame: pale,
      plane: -0.18,
      transom: 0.53,
    });
    for (const y of [z + 0.985, t - 0.94]) f.ledge(c - w * 0.173, c + w * 0.173, y, y + 0.036, -0.19, -0.086, pale);
    if (w > 2.74)
      for (let k = -1; k <= 1; k++) {
        const u = c + k * 0.258;
        f.ledge(u - 0.088, u + 0.088, t - 0.37, t - 0.177, -0.064, 0.057, lintel);
      }
  }
}
export function haultain(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (id === 138665) {
    if (f.n.y < -0.98) {
      f.panel(0, w, 0.03, 4.38, 0, clay);
      f.ledge(0.073, w - 0.073, 4.32, 7.48, -0.71, 0.16, plum);
      sash(f, 0, w, 7.46, 12.31, 7.99, 11.54, clay, lintel, { ratio: 0.316, frame: pale, divisions: 3, transom: 0.72 });
      archBand(f, w / 2, 10.941, 0.93, 0.167, 0.14, lintel);
      f.panel(0, w, 12.31, h, 0, clay);
      for (const s of [-1, 1]) {
        const x = w / 2 + s * 1.03;
        oculus(f, x, 14.78, 0.559, cream);
        for (let i = 0; i < 24; i++) {
          const a = s < 0 ? 0.1 : w - 0.34;
          f.ledge(a, a + 0.236, 0.17 + i * 0.49, 0.49 + i * 0.49, 0, 0.127, plum);
        }
      }
      for (const z of [16.73, 17.19, 17.65, 18.11, 18.57]) f.ledge(0.33, w - 0.33, z, z + 0.16, 0, 0.089, plum);
    } else f.panel(0, w, z, h, 0, clay);
    return flat(f, h, copper, 0.17);
  }
  if (p.y > -305.23) {
    // Northern lab return behind Rosebrugh, interrupted by the duct bridge.
    if (w < 1.7 || z > 1) {
      f.panel(0, w, z, h, 0, clay);
      return;
    }
    for (let i = 0; i < 3; i++) {
      const a = (i * h) / 3,
        b = ((i + 1) * h) / 3;
      sash(f, 0, w, a, b, a + 1.34, b - 0.49, plum, sandstone, {
        ratio: 0.87,
        frame: ash,
        divisions: Math.max(2, Math.round(w / 1.41)),
        transom: 0.78,
      });
    }
    flat(f, h, ash);
    return;
  }
  const front = f.n.y < -0.99;
  const n = front ? 3 : w > 18 ? 8 : Math.max(1, Math.round(w / 3.53));
  for (let j = 0; j < 4; j++) {
    const a = j * 3.23,
      b = a + 3.23;
    brickWindows(f, 0, w, a, b, n, front);
  }
  f.panel(0, w, 12.91, h, 0, plum);
  for (const [a, d, m] of [
    [0.36, 0.062, lintel],
    [12.85, 0.21, plum],
    [13.14, 0.32, metal],
    [13.39, 0.331, copper],
  ])
    f.ledge(-0.09, w + 0.11, a, a + 0.16, -0.072, d, m);
  for (let x = 0.17; x < w; x += 0.438) f.ledge(x - 0.074, x + 0.074, 12.79, 13.08, 0.092, 0.242, lintel);
  if (front && p.x > 706) {
    const c = w - 3.82;
    door(shift(f, 0.23), c, 0.17, 2.79, 1.03, bronze);
    f.ledge(c - 1.66, c + 1.66, 2.86, 3.09, -0.11, 1.18, copper);
  }
  if (w > 14) {
    for (const x of [1.41, w - 1.9]) rod(f.at(x, 0.16, 0.157), f.at(x, 13.47, 0.157), 0.073, zinc, 7);
  }
}
export function haultainRoof() {
  B(716.21, -335.24, 0.037, 724.16, -306.01, 0.163, ash);
  B(719.91, -316.21, 0.163, 720.13, -306.01, 0.166, sandstone);
  for (let y = -332; y < -306.2; y += 1.42) B(716.21, y, 0.163, 724.16, y + 0.021, 0.168, lintel);
  B(701.38, -336.96, 19.94, 706.91, -330.37, 20.16, copper);
  // Hard-surfaced service lane and the low block under the bridge.
  plate(
    [
      [683.65, -337.19],
      [716.6, -336.81],
      [718.51, -353.91],
      [683.68, -356.74],
    ],
    0.155,
    new M(0x797975, 0.0214),
  );
  for (const y of [-340.32, -343.6, -346.84, -350.08, -353.37]) B(684.12, y, 0.155, 716.3, y + 0.026, 0.159, zinc);
  for (const x of [703.15, 704.93]) {
    B(x - 0.081, -341.95, 0.16, x + 0.081, -341.73, 3.92, metal);
    block(x - 0.099, -341.95, x + 0.099, -341.73);
    rod(v(x, -341.83, 2.91), v(x, -340.12, 3.975), 0.076, metal, 6);
    rod(v(x, -341.83, 2.91), v(x, -343.41, 3.975), 0.076, metal, 6);
  }
  // Enclosed first-floor passage, with daylight below and the slanted former
  // survey alignment at the Mining end represented by its actual abutment.
  place(v(704.04, -336.86), Y.scale(-1), () => {
    const length = 17.18;
    B(-0.071, -1.18, 3.88, length, 1.18, 4.26, lintel);
    B(0, -1.23, 6.958, length, 1.23, 7.21, copper);
    for (const side of [-1, 1])
      place(v(side < 0 ? 0 : length, 1.101 * side), X.scale(-side), () => {
        for (let j = 0; j < 3; j++) {
          const a = (j * length) / 3,
            b = ((j + 1) * length) / 3,
            c = (a + b) / 2;
          panel(a, c - 1.06, 0, 4.24, 6.99, clay);
          panel(c + 1.06, b, 0, 4.24, 6.99, clay);
          panel(c - 1.06, c + 1.06, 0, 4.24, 5.1, clay);
          panel(c - 1.06, c + 1.06, 0, 6.49, 6.99, clay);
          lights(c - 1.06, c + 1.06, 5.1, 6.49, 3, cream, 0, 0.73);
          B(c - 1.19, -0.132, 4.98, c + 1.19, 0.11, 5.12, lintel);
        }
      });
  });
  for (const x of [691.87, 715.62]) B(x - 0.42, -308.91, 13.31, x + 0.53, -307.73, 15.66, clay);
}
export { mechanical, mechanicalRoof } from './mechanical.js';
// South and west street fronts are detailed separately by lassonde().
// Do not put the generic ochre envelope back over those existing openings.
export function miningCourt(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (id !== 138673) {
    if (id === 138670 && f.n.x > 0.91) return;
    if (id === 138671) return; // Replaced by the closed connector to Haultain.
    f.panel(0, w, z, h, 0, lintel);
    for (let x = 0.28; x < w - 0.2; x += 1.34) f.ledge(x - 0.044, x + 0.044, z, h, -0.16, 0.041, ash);
    flat(f, h, ash, 0.09);
    return;
  }
  if ((p.y < -376 && f.n.y < -0.99) || (p.x < 666.2 && f.n.x < -0.99)) return;
  const stone = new M(0x926c59, 0.0216);
  const east = f.n.x > 0.95 && w > 10;
  if (w < 3.4) f.panel(0, w, z, 17.38, 0, plum);
  else {
    const n = east ? 4 : Math.max(1, Math.round(w / 4.29));
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      if (pts.length && i === Math.floor(pts[0] / (w / n))) {
        const mid = (a + b) / 2,
          r = Math.min(1.094, (b - a) * 0.4);
        door(f, mid, 0.131, 3.124, r, bronze);
        f.panel(a, mid - r, z, 3.124, 0, stone);
        f.panel(mid + r, b, z, 3.124, 0, stone);
        f.ledge(mid - r - 0.18, mid + r + 0.18, 0.02, 0.145, -0.51, 0.83, ash);
      } else if (z < 1.4)
        sash(f, a, b, z, 3.124, 0.86, 2.43, stone, lintel, { ratio: 0.41, divisions: 2, frame: bronze });
      else f.panel(a, b, z, 3.124, 0, stone);
      sash(f, a, b, 3.124, 7.71, 4.02, 6.91, stone, lintel, {
        ratio: 0.611,
        divisions: 2,
        frame: bronze,
        plane: -0.243,
      });
      sash(f, a, b, 7.71, 12.45, 8.89, 11.75, plum, stone, { ratio: 0.52, head: true, divisions: 2, frame: bronze });
      sash(f, a, b, 12.45, 17.32, 12.91, 15.68, plum, stone, { ratio: 0.52, head: true, divisions: 2, frame: bronze });
    }
  }
  for (const h of [3.08, 7.77, 8.062, 16.67]) f.ledge(0, w, h - 0.08, h + 0.097, -0.11, 0.257, stone);
  f.ledge(-0.11, w + 0.11, 16.97, 17.39, -0.21, 0.518, copper);
  f.ledge(-0.09, w + 0.09, 17.34, 17.47, -0.27, 0.59, slate);
}
export function miningRoof() {
  // The original shared edge (138670/138671) is not exposed in the survey.
  const edge = segment([702.87, -354.79], [702.54, -342.34]);
  edge.panel(0, edge.width, -0.12, 2.586, 0, lintel);
  edge.ledge(0, edge.width, 2.43, 2.67, -0.09, 0.13, zinc);
  // Three projecting gables, two rows of skylights and a roof monitor.
  const iron = new M(0x454448, 0.33),
    ashlar = new M(0x916958, 0.0216);
  hip(666.01, -376.18, 746.68, -356.36, 17.32, 22.42, 7.24, slate);
  for (const [x, y, r, t] of [
    [674.66, -380.63, 8.61, -340.58],
    [706.41, -379.34, 8.58, -353.83],
    [737.66, -380.42, 8.91, -353.33],
  ]) {
    place(v(x, y), Y, () => hip(0, -r, t - y, r, 17.32, 22.42, 5.78, slate));
    place(v(x, y), X, () => {
      const apex = v(0, -0.413, 21.86);
      quad(v(-r, -0.413, 17.26), v(r, -0.413, 17.26), apex, apex, plum);
      for (const s of [-1, 1]) {
        const a = v(s * r, -0.41, 17.36),
          b = apex;
        rod(a, b, 0.224, copper, 7);
        rod(a.sub(v(0, 0, 0.35)), b.sub(v(0, 0, 0.35)), 0.13, ashlar, 6);
        const c = v(0, 6.03, 22.56);
        const e = v(s * r, 4, 17.33);
        quad(a, b, c, e, slate);
        quad(e, c, b, a, slate);
        for (let i = 1; i < 18; i++) {
          const p = a.add(b.sub(a).scale(i / 18));
          B(p.x - 0.065, -0.539, p.z - 0.53, p.x + 0.065, -0.421, p.z - 0.31, ashlar);
        }
      }
      rod(v(0, -0.417, 19.21), v(0, -0.616, 19.21), 0.589, lintel, 14);
      rod(v(0, -0.62, 19.21), v(0, -0.648, 19.21), 0.418, iron, 14);
    });
  }
  for (const x of [684.62, 716.24]) {
    for (let i = 0; i < 7; i++) {
      const a = x + i * 1.46,
        lo = v(a, -372.53, 21.85),
        hi = v(a, -370.11, 22.62);
      quad(lo, lo.add(X.scale(1.393)), hi.add(X.scale(1.393)), hi, glazing(-7));
      rod(lo, hi, 0.061, iron, 5);
    }
  }
  B(670.42, -355.61, 20.54, 680.39, -347.18, 23.79, metal);
  for (let x = 670.62; x < 680.2; x += 0.456) B(x, -355.78, 21.69, x + 0.066, -355.53, 23.87, zinc);
  B(669.95, -355.99, 23.74, 680.85, -346.94, 24.04, slate);
  for (const [x, y] of [
    [666.82, -346.18],
    [719.77, -355.72],
    [742.55, -358.43],
  ]) {
    B(x - 0.593, y - 0.922, 17.16, x + 0.593, y + 0.922, 22.62, clay);
    B(x - 0.721, y - 1.01, 22.62, x + 0.721, y + 1.013, 22.91, ashlar);
  }
  for (const x of [702.97, 709.85]) block(x - 0.294, -384.68, x + 0.31, -379.48);
}
