import {
  v,
  B,
  face,
  X,
  Y,
  quad,
  rod,
  rodZ,
  emitter,
  M,
  group,
  span,
  grid,
  curtain,
  coping,
  vent,
  glazing,
  text,
  panel,
  board,
  display,
  ribbon,
  ice,
  lead,
  ash,
  coal,
  iron,
  white,
  amber,
  red,
  ruby,
  zinc,
  stone,
  ivory,
} from './parts.js';
import { rect, citytv } from './plan.js';
import { eastDundas, dundasHalf, dundasZ, victoriaLine, victoriaHalf, victoriaZ, victoriaRows } from '../../streets/yonge/dundas.js';
import { armMasks } from '../../streets/yonge/ownership.js';
import { outside } from '../../streets/axis/joins.js';
const blue = new M(0x85b1d3, -7),
  neon = new M(0xa1f4fc, 1.67);
function records() {
  // The restored panels face the square from the top of 277 Victoria.
  // The twelve neon tracks are divided into banks on the spinning vinyl.
  const maroon = new M(0x64211d, 0.28),
    cyan = new M(0x77bfce, 1.41);
  span([1690.89, -995.5], [1690.89, -1015.45], (w) => {
    for (let x of [w * 0.25, w * 0.75]) {
      for (let dx of [-3.8, 0, 3.8]) {
        B(x + dx - 0.082, 0.42, 41, x + dx + 0.082, 0.7, 52.87, lead);
        rod(v(x + dx, 0.58, 50.94), v(x + dx, 5, 41.47), 0.073, lead, 6);
      }
      B(x - 4.94, 0, 41.7, x + 4.94, 0.53, 51.31, maroon);
      const p = (a, r, y) => v(x + r * Math.cos(a), y, 46.59 + r * Math.sin(a));
      for (let i = 0; i < 60; i++) {
        const a = (i * Math.PI) / 30,
          b = ((i + 1) * Math.PI) / 30;
        quad(p(a, 0, -0.06), p(a, 4.59, -0.06), p(b, 4.59, -0.06), p(b, 0, -0.06), coal);
        for (let j = 0; j < 12; j++) {
          const r = 1.6 + j * 0.25,
            k = (Math.floor(i / 6) + (j > 5 ? 1 : 0) + (x > 8 ? 3 : 0)) % 5;
          quad(
            p(a, r, -0.133),
            p(a, r + 0.102, -0.133),
            p(b, r + 0.102, -0.133),
            p(b, r, -0.133),
            [neon, lead, cyan, neon, iron][k],
          );
        }
      }
      for (let [msg, z] of [
        ['THATS', 47.24],
        ['ENTERTAINMENT', 45.91],
      ])
        text(msg, x, -0.173, z, msg.length > 6 ? 2.45 : 1.58, 0.32, red);
      B(x - 4.89, -0.31, 51.27, x + 4.89, 0.32, 51.46, zinc);
      text('S A M', x, -0.158, 52.21, 8.38, 1.36, red);
      text('S A M', x, -0.178, 52.21, 8.34, 1.21, amber);
      B(x - 4.94, -0.6, 39.93, x + 4.94, 0.27, 41.68, white);
      text('SAM', x, -0.62, 40.85, 5.07, 1.16, ruby);
      for (let [i, t] of ['YES', 'THIS', 'IS'].entries())
        text(t, x - 3.65, -0.62, 41.23 - i * 0.42, 1, 0.294, coal);
      for (let [i, t] of ['THE', 'RECORD', 'MAN'].entries())
        text(t, x + 3.65, -0.62, 41.23 - i * 0.42, 1.33, 0.29, coal);
      emitter(v(x, -0.83, 46.63), 9, 2.4, 0x9edeee);
    }
  });
}
function offices() {
  group('277 Victoria • Sam the Record Man');
  const base = rect(1691, -1015.4, 1726, -986.4);
  for (let i = 0; i < 4; i++)
    span(base[i], base[(i + 1) % 4], (w) => {
      const n = i % 2 ? 17 : 21;
      curtain(0, w, 0, 0.19, 8.13, n, 2, i === 3 ? [4, 5, 8, 9] : []);
      grid(0, w, 0.035, 8.18, 38.64, n, 8, ice, 0.066, 0.12, { pane: blue });
      for (let x of [0, 0.317, 0.44, 0.579, 0.71, 1])
        B(x * w - 0.63, -0.14, 8.16, x * w + 0.63, 0.51, 38.84, stone);
      for (let [z, h] of [
        [7.83, 0.9],
        [11.73, 1.2],
        [38.65, 2.69],
      ])
        B(0, -0.17, z, w, 1.02, z + h, stone);
      if (i === 3) {
        board(6.63, 13.96, -0.28, 3.29, 0.81, '277 VICTORIA', iron);
        display(21.12, -0.46, 13, 14, 7.8, 2);
      }
    });
  B(1694, -1013, 0.19, 1723, -989, 41.19, lead);
  coping(1691, -1015, 1726, -986.3, 41.27);
  vent(1703, -1009, 41.27, 14.1, 10, 4.12, ash);
  records();
  group('TMU • Victoria Building');
  ribbon(rect(1693, -986.35, 1724, -938), 0.2, 34.5, 9, 1.76, ash, blue, 0.88, ice);
  vent(1701, -971, 34.5, 9, 14.32, 2.12);
  group('33 Dundas East • Citytv');
  for (let i = 0; i < citytv.length; i++)
    span(citytv[i], citytv[(i + 1) % citytv.length], (w) => {
      const n = Math.ceil(w / 1.89);
      curtain(0, w, 0, 0.18, 6.8, n, 1, i === 7 ? [1, 2, 9, 10] : []);
      grid(0, w, 0, 6.81, 19.81, n, 3, lead, 0.13, 0.9, { pane: blue });
    });
  B(1695, -1081, 0.15, 1725, -1067, 19.82, lead);
  ribbon(rect(1692.8, -1079, 1702.36, -1052), 19.82, 26.41, 2, 1.45, zinc, blue);
  for (let y of [-1048, -1056])
    for (let x of [1693, 1696]) {
      B(x - 0.14, y - 0.142, 14, x + 0.14, y + 0.144, 45.8, lead);
      for (let z = 20; z < 44; z += 4)
        rod(v(x, y, z), v(x, y === -1048 ? -1056 : -1048, z + 4), 0.117, iron, 6);
    }
  span([1691.6, -1046.3], [1691.6, -1057.8], (w) => {
    display(w / 2, -0.28, 32.81, w, 25.7, 3);
    board(0, w, -0.16, 45.84, 2.88, 'CITYTV', iron);
  });
}
function crossStreet() {
  group('Victoria Street • eastern end of Dundas');
  const road = new M(0x555457, 0.0213);
  const p = victoriaLine;
  for (let i = 1; i < victoriaRows.length; ++i) {
    const a = victoriaRows[i-1], b = victoriaRows[i];
    for (let k = 0; k < 2; ++k)
      outside([v(...a[k]), v(...b[k]), v(...b[k+1]), v(...a[k+1])], road, armMasks);
  }
  for (let i = 0; i < p.length - 1; i++) {
    span(p[i], p[i + 1], (w) => {
      for (let s of [-victoriaHalf, victoriaHalf]) {
        const a = i === 1 ? 10 : 6,
          b = w - (i === 0 ? 10 : 7);
        // Open the western kerb across the real Dundas Square throat.
        const runs=i===1 && s<0 ? [[a,26.47],[45.11,b]] : [[a,b]];
        for (const [l,r] of runs) {
          B(l, s - 0.1, 0.18, r, s + 0.1, 0.251, stone);
          for (let j = a + 11; j < b; j += 27)
            if(j>=l && j<=r) rodZ(j, s * 0.86, victoriaZ, 0.21, 0.295, iron, 12);
        }
      }
    });
  }
  const q = eastDundas.slice(1);
  for (let i = 0; i < 2; i++) {
    const a = q[i],
      b = q[i + 1];
    for (const [k, t, m] of [
      [0, dundasHalf, road],
      [0, 0.071, ivory],
      ...[-2.3595, -0.8645, 0.8645, 2.3595].map((v) => [v, 0.036, zinc]),
    ]) {
      const c = (p, r) => v(p[0], p[1] + k + r, m === road ? dundasZ : dundasZ + 0.016);
      // Resume the centre stripe past the far curb. The rails carry on.
      const start = m === ivory && !i ? [a[0] + 5.2, a[1] + (b[1] - a[1]) * 5.2 / (b[0] - a[0])] : a;
      quad(c(start, -t), c(b, -t), c(b, t), c(start, t), m);
    }
    for (let d of [-1.612, 1.612]) rod(v(a[0], a[1] + d, 5.755), v(b[0], b[1] + d, 5.755), 0.023, iron, 5);
  }
  for (let d of [-8, 8]) rodZ(1722, -1050 + d, 0.18, 7.33, 0.113, lead);
  rod(v(1722, -1058, 6.5), v(1722, -1042, 6.5), 0.02, iron, 5);
}
export function victoria() {
  offices();
  crossStreet();
}
