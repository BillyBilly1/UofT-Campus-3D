// The City Room is hollow. Four timber balconies, the suspended stair and
// their supports can be seen through the two uninterrupted returns.
import {
  flag,
  M,
  B,
  X,
  Y,
  Z,
  v,
  quad,
  rod,
  rodZ,
  face,
  panel,
  group,
  ice,
  ash,
  zinc,
  cream,
  lead,
  iron,
  lumen,
  lamp,
  oak,
  brass,
  stone,
  glazing,
  grid,
  text,
  tiers,
  elevation,
  sides,
  emitter,
  coping,
  vent,
  canopy,
  door,
} from './detail.js';
const basalt = new M(0x535050, 0.0215),
  cedar = new M(0xa56738, 0.0218),
  maple = new M(0xc78a52, 0.0218),
  fog = new M(0x9db9bb, 0.43),
  green = new M(0x225e4c, 0.33);
function curtain(w, h, doors) {
  const n = Math.ceil(w / 2.28);
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n,
      x = (a + b) / 2,
      d = doors.includes(i);
    if (d) door(x, 0.033, 0.211, b - a - 0.036, 2.89, zinc);
    for (let j = 0; j < 6; j++) {
      const z = j ? (h * j) / 6 : d ? 3.101 : 0.191,
        t = (h * (j + 1)) / 6;
      panel(a, b, 0.031, z, t, glazing());
      B(a, -0.048, t - 0.071, b, 0.069, t + 0.033, lead);
      if (j % 2 === 1) B(a, 0.48, t - 0.133, b, 0.651, t + 0.029, zinc);
    }
    B(a - 0.041, -0.064, 0.154, a + 0.041, 0.14, h, lead);
    B(a - 0.038, 0.12, 0.154, a + 0.038, 0.631, h, glazing(-8));
    if (i % 3 === 0) {
      rodZ(a, 1.23, 0.16, h, 0.129, zinc);
      for (let j = 1; j < 6; j++) rod(v(a, 0.093, (h * j) / 6), v(a, 1.21, (h * j) / 6 + 0.592), 0.045, zinc, 6);
    }
  }
}
function ramp(x, y, z, dy, dz, w) {
  const n = Math.ceil(dz / 0.18);
  for (let i = 0; i < n; i++) {
    let a = y + (dy * i) / n,
      b = y + (dy * (i + 1)) / n,
      t = z + (dz * (i + 1)) / n;
    B(x, a, t - 0.09, x + w, b, t, glazing(-8));
    B(x, a, t - 0.063, x + w, a + 0.068, t + 0.021, ice);
  }
  for (let q of [x, x + w]) {
    const a = v(q, y, z),
      b = v(q, y + dy, z + dz);
    quad(a, b, b.add(Z.scale(1.24)), a.add(Z.scale(1.24)), glazing(-8));
    for (let h of [-0.14, 1.24])
      rod(a.add(Z.scale(h)), b.add(Z.scale(h)), h > 0 ? 0.052 : 0.118, h > 0 ? ice : zinc, 6);
    for (let i = 0; i <= 6; i++) rodZ(q, y + (i * dy) / 6, z + (dz * i) / 6, 22.81, 0.023, ice, 5);
  }
}
function balcony(z, j) {
  // Bowed oak parapets, recessed vertical slats and a curved inner wall.
  function pt(i, k, h) {
    return v(1012.06 + k - 4.19 * Math.sin((Math.PI * i) / 35), -1521.1 + (46.17 * i) / 35, h);
  }
  for (let i = 0; i < 35; i++) {
    let panelAt = (d, a, t, m) => quad(pt(i + 1, d, a), pt(i, d, a), pt(i, d, t), pt(i + 1, d, t), m);
    panelAt(-1.43, z - 0.29, z + 0.848, i % 4 === 1 ? maple : cedar);
    panelAt(-1.464, z + 0.848, z + 1.372, glazing(-8));
    panelAt(-1.46, z - 0.277, z - 0.158, lamp);
    if (j > 0) {
      for (let k = 0; k < 7; k++) {
        let t = i + (k + 0.5) / 7;
        rod(pt(t, -1.449, z - 0.132), pt(t, -1.449, z + 0.825), 0.018, oak, 4);
      }
      if (i % 2 === 1) {
        let a = pt(i, 0, z - 0.349);
        rodZ(a.x, a.y, z - 0.349, z - 0.285, 0.126, lumen, 9);
      }
    }
    panelAt(1.62, z, z + 4.29, i % 2 ? oak : cedar);
    quad(pt(i, -1.43, z), pt(i, 2, z), pt(i + 1, 2, z), pt(i + 1, -1.43, z), maple);
    rod(pt(i, -1.461, z + 1.39), pt(i + 1, -1.461, z + 1.39), 0.039, brass, 5);
    if (i % 4 === 0) rod(pt(i, 1.41, z + 0.03), pt(i, 1.41, z + 4.16), 0.12, lead, 6);
    if (i % 9 === 2) {
      let p = pt(i, -2.21, z + 0.982);
      emitter(p, 7.71, 1.653, 0xffc079);
    }
  }
}
export function opera() {
  group('Four Seasons Centre • University City Room');
  B(996.6, -1522, 0.061, 1016, -1474, 0.217, stone);
  elevation(996.6, -1474, 3, () => curtain(48, 22.84, [1, 2, 3, 4]));
  elevation(1008.6, -1474, 2, () => curtain(12, 22.84, [0, 1, 2, 3]));
  elevation(996.6, -1522, 0, () => curtain(18.4, 22.84, []));
  // Red-and-white flag on the recessed corner, and the foyer counters.
  rodZ(996.84, -1519.86, 0.183, 25.61, 0.072, zinc);
  flag(996.84, -1519.86, 25.61, false, 3.566);
  for (let i = 0; i < 8; i++) {
    const y = -1518 + i * 3.776;
    B(1005.14, y, 0.211, 1006.2, y + 3.14, 1.114, oak);
    B(1005.06, y - 0.16, 1.115, 1006.5, y + 3.27, 1.202, maple);
    B(1005.014, y + 0.09, 0.853, 1005.145, y + 3.14, 0.917, lamp);
  }
  for (let j = 0; j < 5; j++) balcony(0.36 + j * 4.31, j);
  ramp(999, -1482, 0.217, -16, 4.48, 2.51);
  ramp(1001.61, -1498, 4.69, 16, 4.37, 2.24);
  ramp(1001.61, -1482, 9.06, -16, 4.37, 2.24);
  ramp(999, -1498, 13.43, 16, 4.36, 2.51);
  for (let [y, z] of [
    [-1501, 4.69],
    [-1482, 9.06],
    [-1501, 13.43],
    [-1482, 17.79],
  ])
    B(999, y, z - 0.13, 1009.8, y + 3, z, glazing(-8));
  for (let i = 0; i < 19; i++) {
    let y = -1519 + i * 1.087,
      z = 0.225 + 0.244 * i;
    B(999.2, y, 0.218, 1008, y + 1.087, z, cedar);
    B(999.2, y + 0.991, z, 1008, y + 1.091, z + 0.044, maple);
  }
  B(995.98, -1522.34, 22.82, 1016, -1467.49, 23.62, basalt);
  for (let x = 997; x < 1009; x += 2.15)
    for (let y = -1521; y < -1468; y += 2.74) {
      rodZ(x, y, 22.71, 22.82, 0.17, lumen, 8);
      if (y > -1476) emitter(v(x, y, 22.66), 5.32, 1.09, 0xffe1b2);
    }
  for (let y = -1522; y < -1467; y += 1.28) B(996.13, y, 22.773, 1014, y + 0.033, 22.83, lead);
  elevation(996.6, -1474, 3, () => canopy(-0.24, 13.6, 0, 3.66, 3.47, lead));
  elevation(1009, -1474, 2, () => canopy(0, 12.7, 0, 3.66, 3.47, lead));
  for (let j = 0; j < 8; j++) {
    const y = -1474.775 - j * 1.597,
      x = 997.41 + j * 1.425;
    B(993.579, y, 3.411, 996.45, y + 0.058, 3.468, lumen);
    B(x, -1473.98, 3.411, x + 0.068, -1470.932, 3.468, lumen);
    if (j % 3 === 1) {
      emitter(v(995.38, y, 3.33), 4.493, 1.178, 0xffdfab);
      emitter(v(x, -1472, 3.33), 4.493, 1.178, 0xffdfab);
    }
  }
  group('Four Seasons Centre • Queen marquee and rehearsal rooms');
  // The marquee faces University, perpendicular to the rehearsal-room
  // glazing. Two poster colour fields are visible in clip 184 at 520 s.
  elevation(1008.6, -1458, 3, () => {
    panel(0, 16, 0, 3.62, 18.57, basalt);
    for (let x of [0, 13.9]) B(x, 0, 0.172, x + 2.1, 1.117, 3.634, basalt);
    for (let j = 0; j < 5; j++) door(3.28 + j * 2.36, 0.531, 0.21, 2.34, 3.423, zinc);
    for (let x of [2.041, 13.89]) B(x, -0.032, 0.167, x + 0.061, 0.66, 3.65, zinc);
    panel(2.09, 13.91, 4.26, 0.186, 3.65, cedar);
    B(1.933, -0.267, 3.471, 14.07, 0.736, 3.799, lead);
    B(2.11, -0.29, 3.538, 13.89, -0.207, 3.642, lamp);
    B(2.761, -0.138, 7.11, 13.239, 0.058, 13.42, iron);
    // The titles of the two seasonal posters are not readable on the source.
    // Use the observed teal architectural profile and warm sunset silhouettes.
    for (let j = 0; j < 25; j++) {
      let z = 7.23 + j * 0.243;
      panel(2.874, 8, -0.149, z, z + 0.245, new M(0x163136 + j * 0x010101, 0.31));
      panel(8.08, 13.123, -0.151, z, z + 0.245, new M(0x54211f + j * 0x050507, 0.31));
    }
    for (let i = 0; i < 3; i++) {
      let x = 4.27 + i * 1.26;
      B(x - 0.12, -0.182, 7.648, x + 0.12, -0.159, 11.24, new M(0x346160, 0.414));
      for (let z of [7.54, 11.27]) panel(x - 0.229, x + 0.229, -0.193, z, z + 0.166, fog);
    }
    for (let j = 0; j < 19; j++) {
      let x = 8.104 + j * 0.26;
      panel(x, x + 0.265, -0.199, 7.33, 9.89 + 0.24 * Math.cos(j * 0.3) + 0.17 * Math.sin(j), bronzeTone);
    }
    panel(8.017, 8.511, -0.209, 7.21, 13.31, iron);
    text('FOUR SEASONS CENTRE', 8.55, -0.129, 16.49, 10.36, 0.893, lumen);
    text('FOR THE PERFORMING ARTS', 8.55, -0.138, 15.46, 10.37, 0.491, ice);
    text('CANADIAN OPERA COMPANY', 8, -0.129, 5.19, 9.42, 0.34, ice);
    for (let j = 0; j < 3; j++) {
      let a = v(2.761, -0.191, 15.11 + j * 0.248);
      quad(a, a.add(v(0.647, 0, 0.41)), a.add(v(0.897, 0, 0.12)), a.add(v(0.38, 0, 0.059)), ice);
    }
    for (let i = 0; i < 4; i++) {
      let x = 2.414 + i * 3.593;
      rod(v(x, 0.013, 18.48), v(x, -1.029, 18.16), 0.039, iron, 6);
      B(x - 0.254, -1.136, 18.059, x + 0.251, -0.933, 18.223, lead);
      B(x - 0.233, -1.133, 18.024, x + 0.234, -0.951, 18.07, lumen);
      emitter(v(x, -0.614, 17.87), 4.139, 1.29, 0xe4f1ee);
    }
  });
  elevation(1028, -1458, 2, () => {
    grid(0, 19.282, 0, 0.172, 14.671, 10, 3, lead, 0.064, 0.246, { depth: 4.74, trim: lead, pane: glazing() });
    B(0, 0, 14.66, 19.302, 0.26, 18.56, basalt);
  });
  B(1008.64, -1474, 3.61, 1008.89, -1458, 18.58, basalt);
  B(1008.6, -1474, 0.18, 1009.76, -1473.98, 3.66, basalt);
  B(1008.6, -1458.03, 0.18, 1009.76, -1458, 3.66, basalt);
  B(1008.53, -1474.32, 3.67, 1009.16, -1457.74, 3.73, lead);
  B(1008.53, -1474.27, 18.53, 1009.16, -1457.74, 18.69, zinc);
  B(1008.61, -1474, 0.133, 1015.14, -1458, 0.217, ash);
  B(1008.6, -1474, 18.52, 1028, -1458, 18.76, basalt);
  B(1015, -1524, 0.12, 1028, -1463.09, 18.43, basalt);
  elevation(1052.8, -1458, 2, () => {
    grid(0, 24.8, 0, 0.181, 14.65, 13, 2, lead, 0.079, 0.149, { depth: 5.5, trim: lead, pane: glazing() });
    for (let i = 0; i < 11; i++) {
      let x = 1.18 + i * 2.22;
      B(x - 0.7, 0.51, 0.419, x + 0.7, 0.716, 2.81, iron);
      panel(x - 0.635, x + 0.635, 0.5, 0.493, 2.7, [new M(0x426e8a), bronzeTone, cedar][i % 3]);
    }
  });
  B(1028, -1524, 0.116, 1052.8, -1464.14, 14.58, basalt);
  B(1028, -1464.14, 14.58, 1052.8, -1458, 14.73, basalt);
  B(1052.8, -1524, 0.102, 1089, -1460.5, 14.61, basalt);
  B(1089, -1494, 0.126, 1101, -1460.5, 14.61, basalt);
  elevation(1101, -1458, 2, () => {
    for (const z of [5.65, 11.23]) grid(0, 48.2, 0, z, z + 1.69, 25, 1, lead, 0.054, 0.06, { depth: 1.42 });
    for (const [a, b] of [
      [0.125, 5.65],
      [7.34, 11.23],
      [12.92, 14.6],
    ])
      panel(0, 48.2, 0, a, b, basalt);
    for (let j = 0; j < 10; j++) {
      let x = 3.6 + j * 3.65;
      B(x - 0.89, -0.218, 0.642, x + 0.89, -0.08, 3.37, iron);
      panel(x - 0.78, x + 0.78, -0.225, 0.765, 3.28, j % 2 ? bronzeTone : oak);
    }
  });
  for (let x of [1052.8, 1101]) B(x - 0.09, -1460.58, 0.123, x + 0.082, -1458, 14.61, basalt);
  B(1052.8, -1460.62, 14.6, 1101, -1458, 14.69, lead);
  group('Four Seasons Centre • hall vault and fly tower');
  // Barrel roof over R. Fraser Elliott Hall. The stage house rises behind.
  for (let j = 0; j < 22; j++) {
    const at = (x, k) => v(x, -1521.8 + (56.7 * k) / 22, 18.32 + 11.24 * Math.sin((k * Math.PI) / 22));
    const a = at(1015, j),
      b = at(1015, j + 1),
      c = at(1055, j + 1),
      d = at(1055, j);
    quad(a, d, c, b, basalt);
    rod(a, d, 0.075, lead, 5);
    for (let x of [1015, 1055]) quad(v(x, a.y, 14.51), v(x, b.y, 14.51), at(x, j + 1), at(x, j), basalt);
  }
  // Richmond service apron, timber loading gates and roof-light strips.
  elevation(1015, -1524, 0, () => {
    for (let j = 0; j < 5; j++) {
      const a = 4.36 + j * 12.59;
      B(a, -0.42, 0.191, a + 6.71, -0.06, 5.57, lead);
      for (let k = 0; k < 24; k++) panel(a + 0.27, a + 6.46, -0.442, 0.39 + 0.203 * k, 0.562 + 0.203 * k, zinc);
      canopy(a - 0.19, a + 6.94, 0, 5.79, 2.32);
    }
    for (let y of [7.44, 10.92])
      grid(0, 73.91, -0.247, y, y + 1.66, 32, 1, lead, 0.106, 0.094, { depth: 0.205, reveal: 0.1 });
  });
  for (let i = 0; i < 5; i++) {
    let y = -1498 + i * 7.41;
    B(1089.003, y, 0.22, 1089.125, y + 6.77, 12.364, lead);
    B(1089.129, y + 0.214, 0.216, 1089.158, y + 6.531, 12.12, basalt);
  }
  B(1054.6, -1518, 14.57, 1074, -1476, 38.5, basalt);
  coping(1054.6, -1518, 1074, -1476, 38.5);
  for (let y of [-1515, -1508, -1501, -1494]) vent(1076, y, 14.62, 8.6, 3.47, 3.28);
  for (let y = -1516; y < -1477; y += 4.12) B(1073.98, y, 14.61, 1074.157, y + 0.083, 38.48, lead);
}
const bronzeTone = new M(0x8e4e43, 0.29);
export function construction() {
  group('Ontario Line • Queen and University green enclosure');
  // Green acoustic shed at the northeast corner, with a protected
  // pedestrian tunnel along Queen (clip 184 at 536, 552 and 568 seconds).
  B(996.8, -1435.7, 0.128, 1024.5, -1390.2, 21.46, green);
  for (const [x, y, d, w] of [
    [996.8, -1390.2, 3, 45.5],
    [996.8, -1435.7, 0, 27.7],
    [1024.5, -1435.7, 1, 45.5],
    [1024.5, -1390.2, 2, 27.7],
  ])
    elevation(x, y, d, () => {
      for (let t = 0.16; t < w; t += 0.389) B(t, -0.034, 0.17, t + 0.026, 0, 21.46, green);
      for (const k of [2.74, 10.42, 21.35]) B(0, -0.062, k, w, 0.061, k + 0.099, zinc);
      for (let t = 5; t < w; t += 15.63) {
        B(t - 1.49, -0.121, 14.75, t + 1.49, -0.049, 17.317, ice);
        for (let z = 14.88; z < 17.261; z += 0.184) B(t - 1.38, -0.143, z, t + 1.38, -0.119, z + 0.119, lead);
      }
      if (d === 3 || d === 1) {
        panel(w * 0.64 - 3.52, w * 0.64 + 3.52, -0.066, 0.19, 6.12, iron);
        B(w * 0.64 - 3.59, -0.171, 6.12, w * 0.64 + 3.59, 0.117, 6.29, stone);
        for (let i = -2; i <= 2; i++)
          B(w * 0.64 + i * 1.32 - 0.59, -0.199, 0.19, w * 0.64 + i * 1.32 + 0.59, -0.069, 1.69, new M(0x344d76));
      }
    });
  B(996.43, -1436.15, 21.46, 1024.81, -1389.87, 21.94, green);
  for (let i = 0; i <= 13; i++) {
    const x = 996.8 + 2.12 * i;
    for (let y of [-1438.37, -1435.91]) rodZ(x, y, 0.14, 3.79, 0.054, zinc);
    rod(v(x, -1438.37, 3.34), v(x, -1435.91, 3.34), 0.063, zinc);
    B(x, -1438.55, 3.46, x + 2.11, -1435.81, 3.56, ash);
    B(x + 0.37, -1437.32, 3.36, x + 1.71, -1437.22, 3.443, lumen);
    if (i % 3 === 1) emitter(v(x + 1, -1437.27, 3.23), 4.1, 1.37, 0xffefcb);
  }
  group('Ontario Line • Simcoe secondary entrance');
  const steel = new M(0xd4a42e, 0.43);
  B(875.4, -1489, 0.178, 887.5, -1458.8, 8.47, ash);
  for (let j = 0; j < 3; j++) {
    let x = 875.3 + j * 4.06;
    for (let y of [-1458.64, -1462.2]) {
      B(x - 0.147, y - 0.143, 0.157, x + 0.147, y + 0.193, 11.81, steel);
      for (let k = 0; k < 4; k++) {
        let z = 2.54 + k * 2.32;
        B(x, y - 0.182, z, x + 4.06, y + 0.182, z + 0.207, steel);
        rod(v(x, y, z), v(x + 4.06, y, z + 2.32), 0.15, steel, 4);
      }
    }
    B(x, -1458.31, 0.14, x + 4.06, -1458.2, 2.73, j === 2 ? bronzeTone : steel);
  }
  for (let j = 0; j < 6; j++) {
    const y = -1459.1 - j * 5;
    B(887.518, y - 5, 0.124, 887.662, y, 2.79, j % 3 === 0 ? bronzeTone : lead);
    B(887.56, y - 0.14, 0.118, 887.74, y + 0.113, 11.85, steel);
    for (let k = 0; k < 4; k++) {
      let z = 2.54 + k * 2.32;
      B(887.56, y - 5, z, 887.81, y, z + 0.19, steel);
      rod(v(887.734, y, z), v(887.734, y - 5, z + 2.32), 0.133, steel, 4);
    }
  }
  B(887.32, -1458.7, 0.18, 887.66, -1458.47, 11.94, steel);
}
