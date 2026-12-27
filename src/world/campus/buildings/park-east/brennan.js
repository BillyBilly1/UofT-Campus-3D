// 81 St Mary St. South and west façades belong to Holmes' stone hall.
// The diagonal block and exposed-aggregate screens belong to the later addition.
import { rod, metal } from './common.js';
import { stone, row, arch, drain, dressed, copper } from './brennan-stone.js';
import { portal } from './brennan-door.js';
import { peak } from './brennan-roof.js';
import { annex } from './brennan-annex.js';
export { brennanRoof } from './brennan-roof.js';

function refectory(f, z, h) {
  const pitch = f.width / 5;
  for (let i = 0; i < 5; i++) {
    const a = i * pitch,
      b = a + pitch,
      m = (a + b) / 2;
    row(f, a, b, z, 5.381, 2.126, 4.361, [[m, 2.514, 3]]);
    const r = 0.493,
      u = m - 0.763,
      v = m + 0.763;
    stone(f, a, u - r, 5.381, h);
    stone(f, v + r, b, 5.381, h);
    stone(f, u + r, v - r, 5.381, h);
    for (const x of [u, v]) {
      stone(f, x - r, x + r, 5.381, 6.352);
      arch(f, x, r, 6.352, 11.626, h);
    }
  }
  drain(f, 0.233, h);
  drain(f, f.width - 0.215, h);
}
function wing(f, z, h, n, full = true) {
  const w = f.width;
  function run(a, b, l, r, count, width) {
    const spans = Array.from({ length: n }, (_, i) => [((i + 0.5) * w) / n, width, count]);
    row(f, 0, w, a, b, l, r, spans);
  }
  const width = Math.min(1.98, (w / n) * 0.562),
    nLight = width > 1.264 ? 2 : 1;
  if (z < 1) {
    run(z, 4.586, 1.578, 3.695, nLight, width);
    run(4.586, 8.786, 5.562, 7.883, nLight, width);
    run(8.786, h, 10.09, 12.328, nLight, width);
  } else run(z, h, z + 0.816, h - 1.21, nLight, width);
  if (full && w > 6) drain(f, w - 0.31, h);
}

export function brennan(f, z, h, pts, id) {
  if (id !== 139205) return annex(f, z, h, id);
  const w = f.width,
    south = f.n.y < -0.94,
    west = f.n.x < -0.94;
  let gable = false;
  if (south && f.o.x > 1193 && w > 18) refectory(f, z, h);
  else if (south && pts.length) {
    portal(f);
    peak(f, h, 19.389, true, 14.93);
    gable = true;
  } else if (west && f.o.x < 1183.5) {
    // The blank gable is pierced by paired windows, not a projecting glass bay.
    const bays = [
      [3.268, 1.787, 2],
      [w - 3.268, 1.787, 2],
    ];
    row(f, 0, w, z, 5.071, 1.81, 4.294, bays);
    row(f, 0, w, 5.071, 9.541, 6.309, 8.635, bays);
    row(f, 0, w, 9.541, h, 10.784, 12.783, bays);
    peak(f, h, 19.37);
    gable = true;
  } else if (south && f.o.x > 1220 && w > 7) {
    wing(f, z, h, 2);
    peak(f, h, 19.389, true);
    gable = true;
  } else if (f.n.y > 0.92 && w > 25) {
    // The flat west addition conceals the two lower courses along this face.
    stone(f, 0, 1.59, z, 7.376);
    wing(f, 7.377, h, 7);
  } else if (w < 2.18 || (f.n.y > 0.94 && w < 10)) stone(f, 0, w, z, h);
  else {
    wing(f, z, h, Math.max(1, Math.round(w / 3.71)));
  }
  if (!gable) {
    f.ledge(-0.016, w + 0.016, h - 0.264, h - 0.121, -0.076, 0.132, dressed);
    f.ledge(-0.036, w + 0.036, h - 0.126, h + 0.056, -0.08, 0.202, copper);
    rod(f.at(0, h, 0.18), f.at(w, h, 0.18), 0.065, metal, 6);
  }
}
