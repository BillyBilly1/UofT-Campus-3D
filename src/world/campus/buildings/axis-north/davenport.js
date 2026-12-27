import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  terrace,
  plant,
  plate,
  grille,
  glazing,
  room,
  rect,
  perimeter,
  arch,
  opening,
  oriel,
  rail,
  pane,
  ash,
  iron,
  ink,
  clay,
  claret,
  bronze,
  brass,
  zinc,
  pewter,
  lead,
  stone,
  sand,
  linen,
  chalk,
  cream,
  lamp,
  emitter,
  pair,
  label,
  flowers,
  canopy,
  awning,
  fern,
  red,
  wine,
  brown,
  slate,
  oak,
  ironstone,
  ice,
  sea,
  concrete,
  curtain,
} from './fabric.js';
import { returns } from './annex.js';
import { scaffold } from './rows.js';
import { one55, td, hazelton, kings, bays, sites } from './plan.js';
const copper = new M(0x9c5847, 0.384),
  rose = new M(0xb2765e, 0.0215),
  darkred = new M(0x823d32, 0.0215),
  brightGreen = new M(0x41c45a, 0.32),
  inox = new M(0x879194, 0.47),
  pear = new M(0xacb8b5, 0.0214),
  granite = new M(0x777371, 0.0214),
  ribbon = new M(0x739096, 0.326);
function bank() {
  group('达文波特路口道明银行 · 165 Avenue Road / Toronto Dominion');
  perimeter(td, (w, i) => {
    const main = i >= 4 || i === 0,
      west = i === 7,
      count = Math.max(1, Math.round(w / 4.52));
    if (main && w >= 3.5 && i !== 5 && i !== 6) {
      const n = west ? 4 : count;
      if (west) {
        room(0, w * 0.675, 4.3, 'TD', 'desk', rose, brightGreen, 5, 1, chalk, 0, 0.451);
        room(w * 0.675, w, 4.3, 'MIAMI FADES', 'desk', rose, ink, 3, 2);
        label('165', w * 0.678, -0.16, 1.834, 0.407, 0.181, cream);
      } else if (i === 4) room(0, w, 4.3, 'TD CANADA TRUST', 'desk', rose, brightGreen, n * 2, 2);
      else room(0, w, 4.3, '', 'desk', rose, null, n * 2, 1);
      for (let j = 0; j < n; j++) {
        const x = (j * w) / n;
        B(x - 0.36, -0.266, 0.144, x + 0.36, 0.71, 4.354, rose);
        for (let z of [0.65, 1.61, 2.08, 3.27]) B(x - 0.371, -0.278, z, x + 0.371, 0.732, z + 0.143, darkred);
        if (i === 4 || (west && j < 2)) {
          const l = x + 0.434,
            r = x + w / n - 0.44;
          quad(v(l, -0.662, 3.284), v(r, -0.662, 3.284), v(r, -0.083, 4.086), v(l, -0.083, 4.086), brightGreen);
          B(l, -0.714, 3.118, r, -0.59, 3.294, brightGreen);
          if (j === 0) label('TD', (l + r) / 2, -0.72, 3.125, 0.351, 0.123);
        }
      }
      if (west) {
        B(4.31, -0.029, 0.12, 5.58, 0.02, 2.3, fern);
        B(4.42, -0.083, 0.79, 5.45, 0.042, 1.868, zinc);
        panel(4.58, 5.28, -0.093, 1.27, 1.751, ink);
        B(4.66, -0.266, 1.018, 5.19, -0.063, 1.079, iron);
        label('TD', 4.97, -0.044, 1.994, 0.439, 0.2);
      }
    } else if (i === 5 || i === 6) {
      curtain(0, w, 0.26, 0.18, 4.338, 2, 1, [0]);
      B(0, -0.198, 3.351, w, 0.244, 4.302, brightGreen);
      label('TD', w * 0.5, -0.218, 3.557, 0.81, 0.553);
    } else panel(0, w, 0, 0.1, 4.3, rose);
    const load = w < 2.4;
    if (load) panel(0, w, 0, 4.3, 21.04, rose);
    else {
      for (let j = 0; j < 5; j++) {
        const lo = 4.3 + j * 3.348,
          t = lo + 3.348;
        const n = j === 0 ? count : Math.max(1, Math.round(w / 3.72)),
          pitch = w / n;
        for (let k = 0; k < n; k++) {
          const a = pitch * k,
            b = a + pitch,
            margin = pitch * (j === 0 ? 0.069 : 0.207);
          panel(a, a + margin, 0, lo, t, rose);
          panel(b - margin, b, 0, lo, t, rose);
          panel(a + margin, b - margin, 0, lo, lo + 0.798, rose);
          panel(a + margin, b - margin, 0, t - 0.643, t, rose);
          pane(a + margin, b - margin, lo + 0.798, t - 0.643, j === 0 ? 3 : 2, iron, 0, j + k, 1.38, 0.723);
          B(a + margin - 0.042, -0.112, lo + 0.694, b - margin + 0.042, 0.17, lo + 0.798, claret);
        }
        if (!j || j === 4) B(0, -0.06, t - 0.571, w, 0.036, t - 0.476, darkred);
      }
    }
    B(0, -0.183, 4.25, w, 0.173, 4.426, darkred);
    if (i === 7 || i === 4) {
      for (let k = 0; k <= count; k++) {
        const x = (k * w) / count;
        B(x - 0.132, -0.093, 4.39, x + 0.132, 0.135, 20.863, rose);
        for (let z = 4.456; z < 20.71; z += 0.237) B(x - 0.138, -0.101, z, x + 0.138, -0.072, z + 0.063, darkred);
      }
    }
  });
  terrace(td, 21.04, brown);
  plant(963.21, 1294.51, 21.04, 6.03, 4.12, 3.67);
}
function redTower() {
  group('铜色柱廊 · 155 Avenue Road');
  // The W facade rises over a recessed two-storey lobby and garage.
  perimeter(one55, (w, i) => {
    if (i === 6) {
      const n = 7,
        pitch = w / n;
      room(0, 10.02, 5.98, '', 'empty', copper, null, 4, 2);
      room(10.02, 31.61, 5.98, '', 'desk', copper, null, 9, 3);
      room(31.61, 37.35, 5.98, '', 'empty', copper, null, 2, 1);
      for (let j = 0; j < 6; j++) {
        const x = 0.43 + j * pitch;
        rod(v(x, -0.395, 0.159), v(x, -0.395, 5.93), 0.336, copper, 16);
        rod(v(x, -0.395, 0.164), v(x, -0.395, 0.788), 0.35, pewter, 16);
        B(x - 0.633, -0.729, 0.104, x + 0.633, -0.023, 0.177, concrete);
      }
      for (let x of [10.64, 15.14, 21.72, 28.38]) flowers(x, -0.713, 1.26, cream);
      panel(37.35, w, 5.46, 0.103, 5.98, iron);
      grille(37.49, w - 0.141, 5.12, 0.169, 3.936, iron);
      for (const x of [37.35, w - 0.123]) B(x, -0.017, 0.078, x + 0.126, 5.56, 5.905, cream);
      B(37.38, -0.085, 4.594, w, 5.566, 5.98, copper);
      label('155 AVENUE', (w + 37.35) / 2, -0.103, 4.864, 5.72, 0.446, brass);
      B(37.72, -0.156, 4.661, w - 0.32, -0.085, 4.71, lamp);
      B(-0.193, -1.005, 5.909, w + 0.081, 0.895, 6.232, copper);
    } else returns(w, 0.13, 6.23, 2, copper, Math.ceil(w / 3.03), 1);
    const n = 9,
      dy = (32.8 - 6.23) / n;
    for (let j = 0; j < n; j++) {
      const z = 6.23 + dy * j,
        h = z + dy,
        k = Math.max(1, Math.round(w / (i === 6 ? 3.76 : 3.31)));
      panel(0, w, 0, z, z + 0.748, i === 6 ? copper : iron);
      for (let a = 0; a < k; a++) {
        const l = (w * a) / k,
          r = (w * (a + 1)) / k;
        pane(l + 0.064, r - 0.064, z + 0.748, h, 2, iron, 0, a + j, 1.31, 0.6);
        B(l - 0.072, -0.169, z, l + 0.072, 0.198, h, copper);
        if (i === 6 && (a === 1 || a === 5 || a === 9) && j > 0) {
          B(l, -1.072, z, r, 0.021, z + 0.142, concrete);
          rail(l, r, -1.04, z + 0.138, 1.021, iron, true);
        }
      }
    }
  });
  terrace(one55, 32.8, copper);
  plant(948.78, 1245.74, 32.8, 11.63, 32.44, 4.14, iron);
}
function retirement() {
  group('黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place');
  perimeter(hazelton, (w, i) => {
    if (i === 3) {
      room(0, 8.49, 4.45, 'BENJAMIN MOORE', 'paint', granite, red, 4, 1);
      room(8.49, 15.79, 4.45, 'RENNER', 'paint', granite, ink, 3, 0);
      room(15.79, 22.14, 4.45, 'COLOUR X', 'paint', granite, ink, 3, 2);
      room(22.14, 28.91, 4.45, 'HAZELTON PLACE', 'desk', granite, ink, 3, 1, brass);
      room(28.91, w, 4.45, '', 'desk', granite, null, 4, 0);
      for (const x of [0, 8.49, 15.79, 22.14, 28.91, w]) {
        B(x - 0.221, -0.479, 0.156, x + 0.221, 0.149, 5.38, granite);
        B(x - 0.31, -0.588, 4.548, x + 0.31, 0.051, 4.776, linen);
        B(x - 0.141, -0.593, 3.23, x + 0.141, -0.48, 3.731, lamp);
      }
      for (const x of [22.76, 24.13, 27.73, 31.48, 34.01, 36.32, 38.05]) flowers(x, -0.48, 1.093);
      const p = (a, d) =>
        v(25.71 + 2.31 * Math.cos((a * Math.PI) / 16), -d, 3.423 + 1.12 * Math.sin((a * Math.PI) / 16));
      for (let k = 0; k < 16; k++) {
        quad(p(k, 0), p(k, 1.748), p(k + 1, 1.748), p(k + 1, 0), ink);
        rod(p(k, 1.748), p(k + 1, 1.748), 0.038, brass, 6);
      }
      B(0, -0.053, 4.44, w, 0.272, 5.069, iron);
      B(0.073, -0.757, 5.06, w - 0.044, 0.16, 5.445, granite);
      for (let j = 0; j < 10; j++) B((w * j) / 10 - 0.11, -0.185, 5.42, (w * j) / 10 + 0.11, 0.196, 9.14, granite);
      pane(0.18, w - 0.18, 5.444, 8.98, 18, zinc);
      B(0, -0.086, 8.98, w, 0.211, 9.986, granite);
      label('HAZELTON PLACE', 4.34, -0.098, 9.25, 7.34, 0.383, cream);
    } else returns(w, 0.118, 9.98, 2, granite, Math.round(w / 4), 2);
  });
  terrace(hazelton, 9.98, granite);
  const top = rect(961.2, 1115.8, 999.16, 1155.92);
  perimeter(top, (w, i) => {
    const n = i === 3 ? 11 : i === 0 || i === 2 ? 9 : 12;
    for (let j = 0; j < 7; j++) {
      const z = 10 + j * 3.06;
      returns(w, z, z + 3.06, 1, granite, n, 2);
      if (i === 3 || i === 1)
        for (let k of [0, 1, 5, 8, 10]) {
          const a = (w * k) / n,
            b = a + w / n;
          B(a, -1.176, z, b, 0.194, z + 0.189, stone);
          rail(a, b, -1.096, z + 0.189, 1.032, zinc, true);
        }
    }
    for (let k = 0; k <= n; k++) B((w * k) / n - 0.093, -0.263, 10, (w * k) / n + 0.094, 0.113, 31.42, linen);
  });
  terrace(top, 31.42, granite);
  plant(968.71, 1123.1, 31.42, 21.78, 20.67, 3.91);
  group('韦伯斯特街工地 · The Webley / 121 Avenue Road');
  // Cut 53, 1106–1133: low white hoarding here, not the proposed completed building.
  const fence = rect(...sites[8]);
  perimeter(fence, (w, i) => {
    for (let j = 0; j < w; j += 2.41) B(j, -0.062, 0.12, Math.min(w, j + 2.396), 0.116, 3.514, chalk);
    if (i === 3 || i === 2) {
      label('THE WEBLEY', w * 0.47, -0.081, 0.838, w * 0.86, 1.417, iron);
      label('PRESENTATION CENTRE', w * 0.48, -0.084, 2.84, 6.73, 0.261, ink);
    }
  });
  const block = rect(964.54, 1169.48, 1008.07, 1186.12);
  perimeter(block, (w, i) => returns(w, 0.108, 8.184, 2, clay, Math.round(w / 3.73)));
  terrace(block, 8.184, lead);
  for (let x = 966; x < 1006; x += 9.33) {
    const a = v(x, 1169.4, 8.18),
      b = v(x, 1186.32, 8.18),
      p = v(x, 1178.1, 10.57),
      d = X.scale(9.12);
    quad(a, a.add(d), p.add(d), p, slate);
    quad(p, p.add(d), b.add(d), b, lead);
    tri(a, p, b, clay);
    tri(b.add(d), p.add(d), a.add(d), clay);
  }
}
function apartments() {
  group('一百零三号公寓与花池 · 103 Avenue Road');
  const slab = [
    [951.03, 1083.13],
    [966.01, 1083.07],
    [966.22, 1087.46],
    [997.19, 1087.33],
    [1011.02, 1088.61],
    [1009.09, 1102.88],
    [966.01, 1103.11],
    [965.96, 1107.31],
    [951.02, 1107.28],
  ];
  perimeter(slab, (w, i) => {
    if (i === 8) {
      room(0, w * 0.32, 3.76, '', 'desk', brown, null, 3, 1);
      grille(w * 0.32, w * 0.64, 1.67, 0.088, 3.7, iron);
      room(w * 0.64, w, 3.76, '103', 'desk', ash, iron, 4, 2);
      for (let j = 0; j < 5; j++) {
        const a = (w * j) / 4;
        B(a - 0.215, -1.38, 0.089, a + 0.213, -0.93, 3.86, ash);
      }
      awning(w * 0.67, w * 0.97, 0, 3.23, 1.93, iron);
      for (let j = 0; j < 2; j++) {
        const a = 1.436 + 15.82 * j;
        B(a, -3.242, 0.071, a + 5.731, -1.581, 0.524, stone);
        for (let k = 0; k < 6; k++) flowers(a + 0.46 + k * 0.92, -2.229, 0.92, fern);
      }
    } else returns(w, 0.084, 3.76, 1, brown, Math.max(1, Math.round(w / 3.56)));
    for (let j = 0; j < 9; j++) {
      const z = 3.76 + 2.858 * j;
      returns(w, z, z + 2.858, 1, pear, Math.max(1, Math.round(w / 3.44)), 2);
      if (i === 8 || i === 2 || i === 5) {
        B(0, -1.297, z, w, 0.043, z + 0.197, concrete);
        B(0.022, -1.333, z + 0.198, w - 0.022, -1.182, z + 1.14, sea);
        B(0, -1.353, z + 1.112, w, -1.21, z + 1.166, zinc);
      }
    }
  });
  terrace(slab, 29.48, ash);
  plant(959.69, 1092.14, 29.48, 5.97, 4.22, 6.724);
  group('九十九号与汽车展厅 · 99 and 101 Avenue Road');
  perimeter(kings, (w, i) => {
    if (i === 3) {
      room(0, 14.37, 5.04, '', 'empty', linen, null, 5, 1);
      // A red frame and glazed two-height display without a conjectural wordmark.
      B(3.45, 1.31, 0.211, 11.58, 3.34, 0.39, red);
      B(3.45, 3.096, 0.291, 11.58, 3.39, 4.173, red);
      B(14.37, 0, 0.103, 14.86, 0.39, 5.13, linen);
      room(14.86, 21.82, 5.04, '99', 'desk', linen, ink, 3, 1, brass);
      awning(15.16, 21.52, 0.01, 3.796, 1.886, ink);
      grille(21.82, w, 4.59, 0.106, 4.039, iron);
      B(21.82, -0.052, 4.021, w, 4.783, 5.07, linen);
      for (const x of [0, 14.438, 21.91, w]) {
        B(x - 0.298, -0.348, 0.116, x + 0.301, 0.322, 5.275, linen);
        B(x - 0.349, -0.396, 0.106, x + 0.356, 0.371, 1.331, stone);
      }
    } else returns(w, 0.119, 5.04, 1, linen);
    returns(w, 5.04, 36.03, 10, linen, Math.round(w / 3.677), 1);
    for (let j = 0; j <= 6; j++) B((w * j) / 6 - 0.162, -0.149, 5, (w * j) / 6 + 0.162, 0.416, 35.86, stone);
    for (const z of [5.01, 8.02, 29.69, 35.49]) B(-0.131, -0.229, z, w + 0.127, 0.212, z + 0.251, cream);
  });
  terrace(kings, 36.03, stone);
  const east = rect(...sites[7]);
  perimeter(east, (w) => returns(w, 0.107, 32.54, 10, stone));
  terrace(east, 32.54);
  plant(963.01, 1054.98, 36.03, 4.181, 12.877, 2.641);
  group('八十九号外架 · 89 Avenue construction');
  const site = rect(...sites[6]);
  perimeter(site, (w, i) => {
    if (i === 3) {
      scaffold(w, 8.87);
      B(0, -0.039, 0.081, w, 0.209, 3.63, ink);
      label('89 AVENUE', w * 0.5, -0.061, 1.41, w - 0.52, 0.756, chalk);
    } else panel(0, w, 0, 0.087, 4.097, concrete);
    const n = 19,
      h = 3.63;
    for (let k = 0; k < n; k++) {
      const z = 4.09 + h * k,
        complete = k < 9;
      B(-0.043, -0.17, z, w + 0.049, 0.733, z + 0.323, concrete);
      if (complete) returns(w, z + 0.322, z + h, 1, linen, Math.max(1, Math.round(w / 3.61)), 1);
      else {
        for (let a = 0.22; a < w; a += 4.163) B(a - 0.22, 0.042, z + 0.303, a + 0.21, 0.527, z + h, concrete);
        B(0, -0.141, z + 0.357, w, 0.035, z + 1.42, k % 3 ? new M(0x587668, 0.35) : new M(0x71a088, 0.33));
      }
    }
  });
  for (let i = 9; i <= 19; i++) plate(site, 4.09 + 3.63 * i + 0.31, concrete);
  plant(975.71, 1039.07, 73.37, 9.427, 5.23, 2.063);
}
function pears() {
  group('皮尔斯公寓 · Pears on the Avenue');
  const base = rect(852.2, 1374.9, 917.99, 1411.67);
  perimeter(base, (w, i) => {
    room(0, w, 4.17, '', 'empty', ash, null, Math.round(w / 2.38), 2);
    returns(w, 4.17, 10.01, 2, ice, Math.round(w / 3.487), 2);
  });
  terrace(base, 10.01, pewter);
  const p = [
    [874.3, 1378.2],
    [914.78, 1378.2],
    [917.91, 1380.47],
    [917.89, 1402.61],
    [914.92, 1404.61],
    [874.29, 1404.61],
  ];
  perimeter(p, (w, i) => {
    const n = Math.round(w / 3.21);
    returns(w, 10.01, 71.53, 19, ice, n, 2);
    if (i === 0 || i === 2 || i === 4)
      for (let j = 0; j < 19; j++) {
        const z = 10.01 + (61.52 * j) / 19;
        const l = i === 0 ? w * 0.426 : 0,
          b = i === 4 ? w * 0.533 : w;
        B(l, -1.206, z, b, 0.056, z + 0.173, chalk);
        rail(l, b, -1.137, z + 0.174, 0.984, ink, true);
      }
  });
  terrace(p, 71.53, pewter);
  plant(882.37, 1383.21, 71.53, 17.09, 14.553, 3.54);
}
export function davenport() {
  bank();
  redTower();
  retirement();
  apartments();
  pears();
}
