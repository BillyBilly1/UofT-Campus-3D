// 22 Elm. Offset T of room slabs behind the Yonge row. The city mesh joins
// BMO and two other sites at roof level, so use only the hotel portions of
// 142107–142117 for the upper outline. Side bays are inferred from photos.
import {
  B,
  M,
  v,
  group,
  rodZ,
  rod,
  panel,
  curtain,
  text,
  door,
  lumen,
  emitter,
  ivory,
  ash,
  iron,
  stone,
  zinc,
  bronze,
  lead,
  oak,
} from '../axis-civic/detail.js';
import { crown, perimeter, lights, rect } from '../charles/parts.js';
import { chelseaBase } from './plan.js';
const clay = new M(0x966854, 0.0215),
  taupe = new M(0xb6997e, 0.0216),
  seat = new M(0x52674c, 0.023);
function portico(w) {
  const x = w / 2;
  B(x - 11, -6.87, 4.02, x + 11, 0.57, 4.44, iron);
  for (const k of [-10.52, -6.03, 6.03, 10.52]) {
    rodZ(x + k, -6.31, 0.14, 4.06, 0.223, ivory, 12);
    rodZ(x + k, -6.31, 0.14, 0.54, 0.274, zinc, 12);
    rod(v(x + k, -5.996, 4.438), v(x + k, 0.04, 6.21), 0.038, lead, 6);
    B(x + k - 0.794, -5.33, 0.16, x + k + 0.794, -4.22, 0.714, bronze);
    B(x + k - 0.708, -5.22, 0.71, x + k + 0.708, -4.31, 1.147, seat);
  }
  for (let j = -10; j <= 10; j++) B(x + j - 0.036, -6.84, 3.927, x + j + 0.036, 0, 4.044, j % 3 ? zinc : lumen);
  B(x-6.2,-6.887,4.34,x+6.2,-6.546,5.258,bronze);
  for (const s of [-1,1]) {
    const u=x+s*8.597;
    B(u-1.077,.816,.211,u+1.078,1.872,.599,oak);
    B(u-1.083,.773,.582,u+1.087,1.872,.795,ivory);
    B(u-1.077,1.69,.795,u+1.078,1.967,1.38,taupe);
    B(u-2.264,2.681,.197,u+2.264,3.129,3.201,bronze);
    for(let j=0;j<10;j++)B(u-2.146+.421*j,2.599,.292,u-2.053+.421*j,2.729,3.166,oak);
  }
  text('CHELSEA HOTEL', x, -6.934, 4.75, 10.35, 0.802, lumen);
  for (const k of [-4, 0, 4]) {
    door(x + k, -0.118, 0.234, 2.462, 2.64, iron);
    emitter(v(x + k, -3.11, 3.89), 8.1, 47, 0xffefca);
  }
}
function receiving(w) {
  B(0, 0.01, 0.08, w, 0.61, 5.2, stone);
  for (let i = 0; i < 3; i++) {
    const x = 1.4 + i * 5.11;
    B(x, -0.11, 0.21, x + 4.36, 0.082, 4.63, iron);
    for (let k = 0; k < 23; k++) {
      const z = 0.36 + 0.172 * k;
      B(x + 0.18, -0.148, z, x + 4.18, -0.084, z + 0.149, k === 8 ? lead : zinc);
    }
    B(x - 0.27, -0.67, 4.54, x + 4.67, 0.05, 4.76, iron);
    B(x + 1.2, -0.58, 4.486, x + 3.03, -0.42, 4.541, lumen);
    for (const a of [x - 0.17, x + 4.53]) rodZ(a, -0.78, 0.146, 1.043, 0.075, new M(0xe2a02c, 0.3));
  }
}
export function chelsea() {
  group('22 Elm Street • Chelsea Hotel and Walton loading court');
  perimeter(chelseaBase, (w, i) => {
    const bay = Math.max(1, Math.round(w / 2.14));
    if (i === 3) receiving(w);
    else if ([0, 8, 2].includes(i)) {
      curtain(0, w, 0.14, 0.116, 5.202, bay, 1, [], 3.66);
      if (i === 0) portico(w);
    } else {
      B(0, 0, 0.074, w, 0.38, 5.211, clay);
      for (let k = 1; k < bay; k += 2)
        B((w * k) / bay - 0.56, -0.032, 2.57, (w * k) / bay + 0.56, 0.032, 4.231, lead);
    }
    B(0, -0.212, 5.18, w, 0.261, 5.834, taupe);
    if (w > 2.9) lights(0, w, 5.834, 9.314, bay, iron);
    else panel(0, w, 0, 5.834, 9.314, clay);
    B(0, -0.17, 9.314, w, 0.413, 10.21, ivory);
    for (let j = 0; j <= bay; j += 2) {
      const x = (w * j) / bay;
      B(x - 0.133, -0.153, 5.83, x + 0.133, 0.237, 9.32, stone);
    }
  });
  crown(chelseaBase, 10.24, ivory);
  const top = [
    [1426, -707.91],
    [1467.35, -708.42],
    [1467.83, -763.51],
    [1488.38, -763.91],
    [1485.97, -705.05],
    [1532.11, -704.92],
    [1531.93, -685.06],
    [1524.56, -685.42],
    [1524.52, -684.06],
    [1426, -684.75],
  ];
  perimeter(top, (w, i) => {
    const n = Math.max(1, Math.round(w / 3.47));
    const end = [2, 5, 6, 7, 9].includes(i);
    if (end) {
      panel(0, w, 0, 10.22, 77.84, clay);
      for (let j = 0; j <= n; j++) B((w * j) / n - 0.18, -0.28, 10.21, (w * j) / n + 0.18, 0.15, 77.93, taupe);
      for (let k = 0; k < 23; k++) B(0, -0.075, 10.23 + 2.938 * k, w, 0.05, 10.42 + 2.938 * k, bronze);
      return;
    }
    for (let j = 0; j <= n; j++) {
      const x = (w * j) / n;
      B(x - 0.127, -0.136, 10.21, x + 0.127, 0.349, 77.86, j % 5 ? taupe : clay);
      if (j % 4 === 0) B(x - 0.11, -1.21, 10.239, x + 0.11, 0.11, 77.872, ivory);
    }
    for (let k = 0; k < 23; k++) {
      const z = 10.23 + 2.938 * k;
      B(0, -1.232, z, w, 0.11, z + 0.249, ivory);
      B(0, -1.184, z + 0.283, w, -1.09, z + 1.023, bronze);
      B(0, -1.205, z + 1.216, w, -1.07, z + 1.271, zinc);
      panel(0, w, 0, z + 2.538, z + 2.95, taupe);
      for (let j = 0; j < n; j++) {
        const x = (j * w) / n;
        lights(x + 0.108, x + w / n - 0.108, z + 0.249, z + 2.538, 3, iron, 0.04, 1.34);
        B(x - 0.026, -1.203, z + 0.248, x + 0.026, -1.123, z + 1.245, ivory);
        if ((j + 3 * k) % 7 === 1) B(x + 0.314, 0.513, z + 0.29, x + 2.91, 0.582, z + 2.524, oak);
      }
    }
  });
  crown(top, 77.976, ivory, 0.515);
  for (const [a, b, c, d, h] of [
    [1468, -762, 1486, -747, 80.23],
    [1472, -719, 1482, -689, 80.15],
    [1494, -698, 1512, -691, 79.92],
  ]) {
    B(a, b, 77.96, c, d, h, stone);
    for (let i = 0; i < 8; i++)
      B(a + 0.24, b - 0.074, 78.22 + 0.173 * i, c - 0.24, b + 0.002, 78.31 + 0.173 * i, lead);
    crown(rect(a, b, c, d), h + 0.06, ash);
    for(let x=a+2.31;x<c-1.61;x+=4.197) {
      rodZ(x,b+2.45,h+.064,h+.547,1.42,zinc,16);
      rodZ(x,b+2.45,h+.548,h+.593,1.26,iron,16);
      for(let j=-3;j<=3;j++)B(x-1.18,b+2.42+.281*j,h+.594,x+1.18,b+2.483+.281*j,h+.679,zinc);
    }
  }
}
