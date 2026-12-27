import {
  M,
  v,
  B,
  tri,
  quad,
  rod,
  pole,
  place,
  segment,
  rectangle,
  faces,
  plate,
  base,
  light,
  pale,
  ash,
  bronze,
  metal,
  slate,
  limestone,
  zinc,
  letters,
  courses,
  sash,
} from './common.js';
import { rooms, band, eaves, hip, gable, dormer, hood, chimney } from './heritage.js';
import { clockFace } from '../../landscape/garden-mike.js';
const buff = new M(0xb6aa8e, 0.0215),
  york = new M(0xad9e8e, 0.0216),
  credit = new M(0xb4a995, 0.0216),
  marble = new M(0xbdb4a5, 0.0216);
function pier(f, x, z, h, m, w = 0.41, d = 0.38) {
  f.ledge(x - w / 2, x + w / 2, z, h, -0.092, d, m);
  for (const at of [z + 0.53, h - 0.17]) f.ledge(x - w * 0.62, x + w * 0.62, at, at + 0.145, -0.115, d + 0.064, light);
}
export {teefy,teefyRoof} from './teefy.js';
export {sorbara,sorbaraRoof} from './sorbara.js';
export function elmsley(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139209) {
    if (f.n.y > 0.9 || f.n.x < -0.9) {
      const n = Math.round(w / 2.68);
      for (let i = 0; i < n; i++)
        sash(f, (w * i) / n, (w * (i + 1)) / n, z, h, 1.53, h - 0.72, marble, light, {
          ratio: 0.235,
          divisions: 1,
          transom: 0.58,
          head: true,
        });
      if (!n) f.panel(0, w, z, h, 0, marble);
    } else {
      f.panel(0, w, z, h, 0, marble);
      if (w > 7) for (let x = 1.31; x < w - 0.562; x += 1.274) f.panel(x - 0.19, x + 0.19, 1.16, 1.98, 0.028, bronze);
    }
  } else if (id === 139207 && z < 0.1) {
    const pitch = w / Math.max(1, Math.round(w / 3.01));
    rooms(
      f,
      z,
      h,
      pts,
      credit,
      [
        [3.81, 1.14, 3.06, pitch, 0.49, 2, 1],
        [7.04, 4.36, 6.31, pitch, 0.49, 2, 1],
        [10.28, 7.61, 9.58, pitch, 0.49, 2, 1],
        [0, 10.84, h - 0.63, pitch, 0.49, 2, 1],
      ],
      pale,
      bronze,
    );
    if (w > 10)
      for (let q = pitch; q < w - 0.21; q += pitch) f.ledge(q - 0.085, q + 0.085, 0.51, h, -0.077, 0.115, york);
  } else if (id === 139208 && f.n.x < -0.9) {
    base(f, z, 4.42, [w / 2], credit);
    f.panel(0, w, 4.42, h, 0, marble);
    letters(f, 'ELMSLEY HALL', w * 0.5, 4.88, 3.39, 0.377, 0.041, bronze);
    hood(f, w * 0.5, w + 0.22, 4.11, 1.77, light);
  } else {
    f.panel(0, w, z, h, 0, york);
    courses(f, 0, w, z, h, marble, 0.019, 1.69, 0.72);
  }
  band(f, h - 0.19, 0.224, light, 0.145);
}
export function elmsleyClock() {
  const p = rectangle(1171.04, 347.21, 1177.29, 353.48);
  faces(p, (f) => {
    const w = f.width;
    f.panel(0, w, 5.57, 28.83, 0, ash);
    courses(f, 0, w, 5.61, 28.79, marble, 0.016, 1.43, 0.55);
    place(f.at(w / 2, 25.19, 0.121), f.u.scale(-1), () => clockFace(v(0, 0, 0)));
    for (const u of [0.23, w - 0.23]) f.ledge(u - 0.12, u + 0.12, 5.49, 28.81, 0, 0.134, light);
    band(f, 28.83, 0.173, light, 0.14);
  });
  plate(p, 28.95, zinc);
  // The open-sided covered walk along the north face has no wall below the canopy.
  B(1170.73, 356.03, 3.28, 1195.09, 358.11, 3.58, marble);
  for (let i = 0; i <= 7; i++) {
    const x = 1171.08 + i * 3.37;
    B(x - 0.144, 357.51, -0.06, x + 0.144, 357.83, 3.29, ash);
  }
}
