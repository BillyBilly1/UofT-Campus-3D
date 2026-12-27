import {
  B,
  v,
  quad,
  rod,
  rodZ,
  M,
  group,
  glazing,
  emitter,
  span,
  panel,
  display,
  board,
  tube,
  menu,
  rail,
  text,
  door,
  grid,
  coping,
  canopy,
  slate,
  lead,
  zinc,
  ice,
  iron,
  oak,
  white,
  amber,
  violet,
  marine,
  ruby,
  stone,
  lamp,
  brass,
  lumen,
  forest,
  ash,
  coal,
} from './parts.js';
import { stair, stairZ, jets, masts, canopyPosts, edge, crest, floor } from './plan.js';
const granite = [0x757276, 0x69696d, 0x74777b, 0x7b7a7b, 0x6b696d].map((c) => new M(c, 0.0214));
const inox = new M(0xb9bcbd, 0.54),
  glow = new M(0x7eacff, 1.51);
function plazaSurface() {
  // The transverse joints and pale inlays follow the rise of the slab.
  for (let i = 0; i < 50; i++) {
    const x = 1590 + i * 1.6,
      u = x + 1.6;
    const top = (q, j) => (j < 22 ? -1050.88 + ((edge(q) - 9 + 1050.88) * j) / 22 : edge(q) - 9 + (j - 22) * 1.5);
    for (let j = 0; j < 28; j++) {
      const pt = (q, k, h = 0) => v(q, top(q, k), floor(q, top(q, k)) + h);
      const a = pt(x, j),
        b = pt(u, j),
        c = pt(u, j + 1),
        d = pt(x, j + 1);
      quad(a, b, c, d, granite[(j * j + 3 * i + j * i) % 5]);
      quad(pt(x, j, 0.007), pt(u, j, 0.007), pt(u, j + 0.012, 0.007), pt(x, j + 0.012, 0.007), slate);
      const k = x + (i % 5 === 0 ? 0.087 : 0.016);
      quad(pt(x, j, 0.008), pt(k, j, 0.008), pt(k, j + 1, 0.008), pt(x, j + 1, 0.008), i % 5 === 0 ? ice : slate);
    }
    for (let j = 0; j < 8; j++) {
      const s = (q, n) => v(q, -1054 + j * 0.39, 0.211 + ((crest(q) - 0.211) * n) / 8);
      const a = s(x, j + 1),
        b = s(u, j + 1),
        v1 = v(0, 0.39, 0);
      quad(s(x, j), s(u, j), b, a, granite[1]);
      quad(a, b, b.add(v1), a.add(v1), granite[(i + j) % 5]);
      quad(a, b, b.add(v(0, 0.035, 0.009)), a.add(v(0, 0.035, 0.009)), zinc);
    }
  }
  for (let x of [1607.5, 1622.5, 1637.5]) {
    const a = v(x, -1054, 0.22),
      b = v(x, -1050.9, crest(x)),
      d = v(0, 0, 0.94);
    for (let p of [a, b]) tube(p, p.add(d), 0.032);
    for (let h of [0.57, 0.94]) tube(a.add(v(0, 0, h)), b.add(v(0, 0, h)), 0.033);
  }
}
function fountain(x, y, i) {
  let z = floor(x, y) + 0.031;
  const spray = new M(0xc4dae3, -8.62 - (z + 0.017) * 0.1);
  B(x - 0.55, y - 0.25, z - 0.072, x + 0.55, y + 0.25, z, lead);
  for (let k = -9; k <= 9; k++)
    B(x + k * 0.055 - 0.014, y - 0.238, z, x + k * 0.055 + 0.014, y + 0.238, z + 0.017, inox);
  // Three rows, ten nozzles each at two inch centres. Maximum envelope of
  // the coordinated sequence. The water is translucent, never collision.
  for (let j = -1; j <= 1; j++)
    for (let k = 0; k < 10; k++) {
      let u = x + (k - 4.5) * 0.0508,
        l = y + j * 0.0508;
      let h = 1.86 + 0.12 * Math.cos(i * 0.61) + 0.042 * ((k * 3 + i + j + 3) % 5);
      let a = v(u, l, z + 0.017),
        t = a.add(v(0.081 * h, -0.026 * h, h));
      quad(a.add(v(-0.007, 0, 0)), a.add(v(0.007, 0, 0)), t.add(v(0.028, 0, 0)), t.add(v(-0.028, 0, 0)), spray);
      quad(a.add(v(0, -0.007, 0)), a.add(v(0, 0.007, 0)), t.add(v(0, 0.028, 0)), t.add(v(0, -0.028, 0)), spray);
      if (k % 3 === 1) rod(t, t.add(v(0.019, 0, 0.09)), 0.013, spray, 4, 0.005);
    }
  for (let s of [-1, 1]) rodZ(x + 0.39 * s, y, z + 0.017, z + 0.03, 0.049, glow, 8);
}
function mast(x, y) {
  const z = crest(x),
    p = (t) => v(x, y + 5.04 * t * t, z + t * 18);
  B(x - 0.46, y - 0.46, z - 0.1, x + 0.46, y + 0.46, z + 0.24, slate);
  for (let i = 0; i < 14; i++) rod(p(i / 14), p((i + 1) / 14), 0.238 - 0.01 * i, lead, 10, 0.228 - 0.01 * i);
  for (let i = 0; i < 4; i++) {
    let a = p(1 - i * 0.047);
    tube(a.add(v(-1.25, 0, 0)), a.add(v(1.25, 0, 0)), 0.081);
    for (let s of [-1, 1]) {
      const b = a.add(v(s * 0.83, 0, 0));
      rod(b, b.add(v(0, 0.55, -0.27)), 0.147, iron, 8, 0.241);
      rod(b.add(v(0, 0.55, -0.27)), b.add(v(0, 0.59, -0.29)), 0.217, white, 8);
    }
  }
  emitter(p(0.91), 22, 19, 0xf4edff);
  for (let i = 0; i < 3; i++)
    B(x - 2.8, y - 1.3, z - 0.125 + i * 0.18, x + 2.8, y - 0.49, z + 0.049 + i * 0.18, i === 2 ? stone : ash);
}
function canopyRoof() {
  // Two edges taper differently. Zinc standing seams on top, longitudinal
  // light lines and wood battens below. A single row of braced columns.
  const P = (i, j, z = 0) =>
    v(
      1602 + i * 69.65 + 3.13 * j * (1 - i),
      -1008 - 13.08 * i - (13.23 * Math.max(i - 0.61, 0)) / 0.39 + ((1 - i) * 9.25 + 5.21 * i) * j,
      5.19 + 0.64 * Math.sin(j * Math.PI) + z,
    );
  for (let i = 0; i < 28; i++) {
    let a = i / 28,
      b = (i + 1) / 28;
    for (let j = 0; j < 8; j++) {
      const u = j / 8,
        t = (j + 1) / 8;
      quad(P(a, u), P(b, u), P(b, t), P(a, t), inox);
      quad(P(a, u, -0.29), P(a, t, -0.29), P(b, t, -0.29), P(b, u, -0.29), j % 2 ? oak : brass);
      if (j === 0 || j === 7) {
        const k = j === 0 ? 0 : 1;
        quad(P(a, k, -0.29), P(b, k, -0.29), P(b, k), P(a, k), zinc);
        tube(P(a, k, -0.22), P(b, k, -0.22), 0.047, violet);
      }
      if (!i || i === 27) {
        let q = !i ? 0 : 1;
        quad(P(q, u, -0.29), P(q, u), P(q, t), P(q, t, -0.29), ice);
      }
    }
    tube(P(a, 0, 0.01), P(a, 1, 0.01), 0.018, lead);
    tube(P(a, 0, -0.34), P(a, 1, -0.34), 0.064, zinc);
  }
  for (let [x, y] of canopyPosts) {
    rodZ(x, y, 0.1, 5.26, 0.234, lead, 12, 0.18);
    rodZ(x, y, 0.14, 0.57, 0.306, zinc);
    for (let s of [-1, 1]) tube(v(x, y, 3.64), v(x + s * 0.95, y + s * 1.5, 5.07), 0.109);
    emitter(v(x, y - 1.47, 4.59), 6, 2.14, 0xffd6ae);
  }
}
function station() {
  B(1610.5, -1007.6, 0.08, 1628, -998.67, 4.22, slate);
  span([1610.5, -1008], [1628, -1008], (w) => {
    grid(0, 6, 0, 0.22, 4.1, 5, 1, lead, 0.096, 0.2);
    for (let x of [7.25, 9.5]) door(x, 0.04, 0.22, 2.2, 2.84, zinc);
    board(6, 10.7, -0.14, 3.1, 0.87, 'GREEN P', forest);
    for (let k = 0; k < 32; k++) B(10.67 + 0.21 * k, -0.037, 0.23, 10.753 + 0.21 * k, 0.44, 4.12, oak);
    menu(11.44, 13.48, -0.114, 1, 1.42, marine, white);
  });
  span([1628, -998.64], [1610.5, -998.64], (w) => {
    panel(0, w, 0, 0.19, 4.18, iron);
    grid(0, 11, -0.06, 0.21, 4, 8, 1, iron, 0.09, 0.236);
    door(13.3, -0.11, 0.19, 2.25, 2.74);
    board(11, w, -0.18, 3, 0.77, 'TTC   ELEVATOR', ruby);
  });
  const [west, east, south, north] = stair;
  // An eleven-riser first flight and a landing. No fare hall or tunnels.
  B(west, south, -1.75, east, north, stairZ(11), coal);
  for (let k = 0; k < 11; k++) {
    const y = south + k * 0.308,
      h = stairZ(k + 1);
    if (k < 10) B(west, y, -1.62, east, y + 0.308, h, granite[k % 3]);
    B(west, y - 0.014, h - 0.037, east, y + 0.061, h + 0.008, k === 0 || k === 10 ? amber : ice);
    for (let j = 0; j < 3; j++) B(west, y + 0.073 + j * 0.041, h, east, y + 0.084 + j * 0.041, h + 0.005, slate);
  }
  B(west, south - 0.064, -1.67, east, south, 0.19, slate);
  B(west - 0.12, north, -1.64, east + 0.12, north + 0.19, 0.362, slate);
  for (let k = 0; k < 6; k++)
    B(west, north - 0.028, -1.47 + k * 0.286, east, north, -1.214 + k * 0.286, granite[k % 4]);
  for (let x of [1602.4, 1607.7]) {
    B(x - 0.096, south, -1.63, x + 0.096, north + 0.09, 0.365, iron);
    rodZ(x, south + 0.14, 0.16, 3.6, 0.093, iron);
    B(x - 0.045, -1008, 0.36, x + 0.045, north, 1.2, glazing());
    B(x - 0.07, -1008, 1.19, x + 0.07, north, 1.24, ice);
    for (let k = 0; k < 4; k++) rodZ(x, south + 0.18 + k * 1.286, 0.34, 1.24, 0.033, zinc);
  }
  B(west - 0.079, north, 0.35, east + 0.093, north + 0.064, 1.207, glazing());
  B(west - 0.1, north - 0.032, 1.19, east + 0.11, north + 0.112, 1.24, ice);
  board(1602.23, 1607.86, -1007.98, 2.96, 0.7, 'TTC   TMU', iron);
  B(1602.23, -1007.991, 3.61, 1607.86, -1007.7, 3.69, amber);
  for (const x of [west + 0.203, 1605.01, east - 0.203]) {
    const pt = (k, z) => v(x, south + 0.308 * k, stairZ(k) + z);
    for (const z of [0.708, 0.964]) {
      tube(pt(0, z), pt(11, z), 0.043, ice);
      tube(pt(0, z), v(x, south - 0.363, stairZ(0) + z), 0.043, ice);
      tube(pt(11, z), v(x, north, stairZ(11) + z), 0.043, ice);
    }
    for (const k of [0, 3, 7, 11])
      rodZ(x, south + 0.308 * k - 0.024, stairZ(k) - 0.054, stairZ(k) + 0.96, 0.042, zinc);
  }
  for (const x of [1603.74, 1606.31]) {
    B(x - 1.02, south - 0.51, 0.181, x + 1.02, south - 0.089, 0.205, amber);
    for (let k = 0; k < 18; k++)
      for (let j = 0; j < 3; j++)
        rodZ(x - 0.932 + k * 0.108, south - 0.407 + j * 0.107, 0.204, 0.213, 0.022, stone, 6);
    B(x - 0.71, north - 0.051, -0.666, x + 0.71, north + 0.035, -0.56, lumen);
    emitter(v(x, north - 0.41, -0.349), 4.52, 28, 0xffe4bd);
  }
  // The corner pylon is independent of the shelter and faces four ways.
  for (let x of [1594.4, 1596, 1597]) rodZ(x, -1008, 0.18, 10, 0.29, zinc, 14, 0.23);
  B(1590.29, -1013.07, 5.2, 1599.95, -1003.49, 5.54, lead);
  for (let j = 0; j < 4; j++) {
    let P = (t) => [
      1595.1 + 5.52 * Math.cos((t * Math.PI) / 2 + 0.26),
      -1008.34 + 5.52 * Math.sin((t * Math.PI) / 2 + 0.26),
    ];
    span(P(j), P(j + 1), (w) => {
      display(w / 2, 0.02, 7.86, w - 0.31, 4.19, j);
      B(0, -0.17, 10.28, w, 0.19, 10.41, violet);
    });
  }
  B(1590.5, -1012.8, 10.43, 1599.64, -1003.89, 10.63, iron);
  B(1599, -1052.1, 0.16, 1602, -1049.8, 2.96, ruby);
  span([1602, -1049.72], [1599, -1049.72], (w) => {
    panel(0.13, 2.87, 0, 1.11, 2.39, glazing());
    B(0.05, -0.22, 1.05, 2.95, 0.12, 1.16, ice);
    board(0, w, -0.077, 2.47, 0.53, 'SIGHTSEEING', ruby, white);
  });
}
function stage() {
  B(1641, -1053.5, 0.146, 1647.8, -1048, 3.59, lead);
  B(1645.7, -1047.9, 0.14, 1666, -1034.7, 2.32, slate);
  B(1645.56, -1047.98, 2.32, 1666.1, -1034.56, 2.47, ash);
  for (let s of [-1047.7, -1034.94]) {
    for (let x of [1646, 1665.5]) {
      for (let k of [-0.25, 0.25]) rodZ(x + k, s, 2.38, 8.82, 0.099, zinc);
      for (let i = 0; i < 12; i++) tube(v(x - 0.25, s, 2.47 + i * 0.52), v(x + 0.25, s, 2.9 + i * 0.52), 0.033);
    }
    for (let z of [8.4, 8.96]) tube(v(1645.7, s, z), v(1666, s, z), 0.077);
  }
  for (let i = 0; i < 20; i++) {
    let t = i / 20,
      u = (i + 1) / 20;
    const p = (a, b) =>
      v(1645.02 + 21.74 * a, -1048.69 + 14.86 * b, 8.94 + 0.97 * Math.sin(b * Math.PI) + 0.34 * Math.cos(a * 3.14));
    for (let j = 0; j < 6; j++) quad(p(t, j / 6), p(u, j / 6), p(u, (j + 1) / 6), p(t, (j + 1) / 6), coal);
    tube(p(t, 0), p(t, 1), 0.055, iron);
    if (i % 2 === 0) {
      B(1645.8 + i, -1035, 7.81, 1646.12 + i, -1034.5, 8.35, iron);
      B(1645.87 + i, -1035, 7.78, 1646.03 + i, -1034.58, 7.81, lumen);
    }
  }
  span([1665.8, -1047.64], [1646, -1047.64], (w) => {
    display(w * 0.5, 0.32, 5.5, 11.2, 5.5, 1);
    text('SANKOFA SQUARE', w * 0.5, -13.1, 1.97, 9, 0.32, ice);
  });
  for (let x of [1646.4, 1664.6])
    for (let j = 0; j < 6; j++) B(x - 0.34, -1035.54, 7.7 - 0.24 * j, x + 0.34, -1034.96, 7.92 - 0.24 * j, iron);
}
export function plaza() {
  group('Sankofa Square • granite rise and south flights');
  plazaSurface();
  group('Sankofa Square • fountain arrays and lighting masts');
  jets.forEach(([x, y], i) => fountain(x, y, i));
  for (let x of masts) mast(x, -1049);
  group('Sankofa Square • TTC entrance and zinc canopy');
  canopyRoof();
  station();
  group('Sankofa Square • stage and rigging');
  stage();
}
