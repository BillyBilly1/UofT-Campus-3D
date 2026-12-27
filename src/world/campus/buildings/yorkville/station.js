import {collegeEntrances} from '../charles/college-station.js';
// Street portals and cut-and-cover box. The openings in site-ground share
// their dimensions with both the exterior guard rails and the walking model.
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  quad,
  face,
  place,
  group,
  emitter,
  pair,
  panel,
  glazing,
  door,
  inscription,
  ash,
  brass,
  charcoal,
  cream,
  zinc,
  lead,
  oak,
} from '../bloor/detail.js';
import {
  street,
  mouths,
  drop,
  run,
  steps,
  hall,
  island,
  piers,
  benches,
  gates,
} from '../../../../simulation/campus/museum.js';

const red = new M(0xd72531, 0.23),
  white = new M(0xf6f0e0, 0.21),
  silver = new M(0xadb3b4, 0.49);
const tile = new M(0xc9bca3, 0.0212),
  floor = new M(0x92887e, 0.0214),
  yellow = new M(0xf4ba23, 0.22);
const teal = new M(0x24675f, 0.38),
  lit = new M(0xfff5db, 1.72),
  black = new M(0x181d21, 0.27);
const cladding = new M(0xb39d95, 0.32);

function sign(text, x, y, z, w, h) {
  B(x - w / 2, y, z, x + w / 2, y + 0.094, z + h, black);
  B(x - w / 2, y - 0.006, z + h - 0.044, x + w / 2, y + 0.07, z + h, red);
  inscription(text, x - w * 0.43, y - 0.016, z + h * 0.234, w * 0.71, h * 0.45, lit);
  const centre = v(x + w * 0.388, y - 0.03, z + h * 0.47);
  rod(centre, centre.add(Y.scale(0.028)), h * 0.285, text === 'BAY' ? teal : yellow, 16);
  inscription(
    text === 'BAY' ? '2' : '1',
    centre.x - h * 0.107,
    y - 0.049,
    z + h * 0.31,
    h * 0.21,
    h * 0.31,
    text === 'BAY' ? white : black,
  );
}
export function subwayPole(x, y, z = 0.19) {
  rod(v(x, y, z), v(x, y, 3.69), 0.053, silver, 10);
  rod(v(x, y, z), v(x, y, 0.48), 0.104, lead, 10);
  for (const s of pair)
    place(v(x, y, 3.62), X.scale(s), () => {
      for (const i of pair) {
        const a = v(i * 0.185, -0.052, 0.12),
          b = v(i * 0.74, -0.052, 0.12);
        // Both sides of the double-faced wing must face the reader.
        const wing = (p, q, r, t, m) => i < 0 ? quad(p, q, r, t, m) : quad(t, r, q, p, m);
        wing(a, b, b.add(v(-i * 0.15, 0, -0.19)), a.add(v(0, 0, -0.19)), white);
        wing(
          a.add(v(0, -0.01, -0.026)),
          b.add(v(-i * 0.072, -0.01, -0.026)),
          b.add(v(-i * 0.176, -0.01, -0.16)),
          a.add(v(0, -0.01, -0.16)),
          red,
        );
      }
      const badge = [[0,-.366],[.207,-.199],[.304,-.057],[.302,.148],[.171,.194],[0,.284],[-.171,.194],[-.302,.148],[-.304,-.057],[-.207,-.199]];
      const pt = (i,k,d) => v(badge[i][0]*k,d,badge[i][1]*k);
      for (let i=0;i<badge.length;i++) {
        const j=(i+1)%badge.length;
        quad(pt(i,1,-.066),pt(j,1,-.066),pt(j,.892,-.072),pt(i,.892,-.072),white);
        quad(pt(i,1,-.066),pt(i,1,0),pt(j,1,0),pt(j,1,-.066),silver);
        quad(pt(i,.892,-.072),pt(j,.892,-.072),v(0,-.072,0),v(0,-.072,0),red);
      }
      inscription('TTC', -0.208, -0.082, -0.099, 0.416, 0.198, lit);
    });
}
function stair(r, top) {
  for (let i = 0; i < steps; i++) {
    const y = (i * run) / steps,
      z = top - ((i + 1) * drop) / steps;
    B(-r, y, z - 0.205, r, y + run / steps, z, i % 2 ? ash : floor);
    B(
      -r + 0.015,
      y - 0.008,
      z - 0.023,
      r - 0.015,
      y + 0.05,
      z + 0.006,
      i % steps === 0 || i === steps - 1 ? yellow : silver,
    );
    B(-r + 0.03, y + 0.075, z, r - 0.03, y + 0.097, z + 0.004, lead);
  }
  for (const s of pair) {
    const x = (r - 0.127) * s;
    for (const z of [0.66, 0.926]) {
      rod(v(x, 0, top + z), v(x, run, top + z - drop), 0.028, silver, 8);
      rod(v(x, -0.31, top + z), v(x, 0, top + z), 0.028, silver, 8);
    }
    for (let j = 0; j <= 6; j++) {
      const y = (j * run) / 6,
        z = top - (j * drop) / 6;
      rod(v(x, y, z + 0.69), v(s * r, y, z + 0.69), 0.021, zinc, 6);
    }
  }
}
function portal(f) {
  const { r, x, y, dir, park, name } = f;
  place(v(x, y), X.scale(dir), () => {
    stair(r, street);
    const paint = park ? charcoal : teal;
    for (const s of pair) {
      const a = s * r,
        b = s * (r + 0.23);
      B(a, -0.12, hall - 0.22, b, run + 0.19, street + 0.18, tile);
      B(a - s * 0.021, -0.18, street + 0.17, b + s * 0.04, street + 0.262 + run, street + 0.235, ash);
      for (let j = 0; j < 8; j++) B(a - s * 0.014, j * 0.9, hall, b, j * 0.9 + 0.012, street - 0.04, ash);
      const t = s * (r + 0.097);
      for (let j = 0; j <= 48; j++) {
        const d = (j * run) / 48,
          h = j % 8 === 0 ? 0.038 : 0.015;
        B(t - h, d - h, 0.415, t + h, d + h, 1.49, paint);
      }
      for (const z of [0.55, 1.396, 1.511]) B(t - 0.046, -0.063, z, t + 0.046, run + 0.14, z + 0.046, paint);
      B(a + 0.026 * s, 0, 0.094, s * (r + 1.1), run + 0.28, street, tile);
      if (park) {
        const t = s * (r + 0.46);
        rod(v(t, -0.73, 0.19), v(t, -0.73, 0.94), 0.106, charcoal, 9);
        rod(v(t, -0.73, 0.89), v(t, -0.73, 1.024), 0.094, lit, 9);
        rod(v(t, -0.73, 1.024), v(t, -0.73, 1.105), 0.103, lead, 9, 0.056);
      }
    }
    B(-r - 0.25, -1.35, 0.08, r + 0.25, 0, street, floor);
    for (let j = 0; j < 3; j++)
      for (let a = -r + 0.09; a < r; a += 0.11)
        B(a, -0.42 + j * 0.106, street, a + 0.052, -0.366 + j * 0.106, street + 0.009, cream);
    B(-r, run, -1.08, r, run + 0.23, 0.47, tile);
    for (let a = -r; a <= r; a += 0.14) B(a, run, 0.45, a + 0.026, run + 0.037, 1.5, paint);
    B(-r - 0.16, run - 0.025, 1.49, r + 0.16, run + 0.105, 1.575, paint);
    sign(name || 'MUSEUM', 0, run - 0.1, 0.81, Math.min(2 * r - 0.1, 2.97), 0.55);
    subwayPole(r + 0.44, 0.054);
    B(-r, run - 0.07, -1.2, r, run, -1.165, lit);
    emitter(v(0, run - 0.65, -1.31), 5.2, 39, 0xffedca, 2);
    if (name) {
      B(-r, run - 0.12, hall, r, run + 0.2, -1.06, teal);
      door(0, run - 0.21, hall, 1.95, 2.4);
      B(-0.76, run - 0.252, -1.608, 0.76, run - 0.211, -1.271, red);
      inscription('NO ENTRY', -0.613, run - 0.27, -1.51, 1.226, 0.154, lit);
    }
  });
}
function gate(x, y, z) {
  B(x - 0.125, y - 0.51, z, x + 0.125, y + 0.51, z + 0.86, zinc);
  B(x - 0.136, y - 0.5, z + 0.86, x + 0.136, y + 0.5, z + 0.98, black);
  B(x - 0.09, y - 0.515, z + 0.63, x + 0.09, y - 0.507, z + 0.784, teal);
  B(x - 0.08, y - 0.408, z + 0.98, x + 0.08, y - 0.26, z + 1.016, new M(0x81b761, 1.3));
  B(x - 0.046, y - 0.37, z + 1.016, x + 0.046, y - 0.293, z + 1.023, charcoal);
}
function concourse() {
  // Street-to-concourse elevator replaces the former west-side south stair.
  place(v(927.98, 436.49), X, () => {
    B(-1.72, 0, 0.09, 1.72, 4.21, 0.254, ash);
    B(-1.66, 3.92, 0.24, 1.66, 4.23, 4.08, zinc);
    for (const s of pair) {
      B(s * 1.62, -0.03, 0.24, s * 1.7, 4.03, 4.07, glazing());
      B(s * 1.62, 0.06, 0.24, s * 0.99, 1.12, 4.06, charcoal);
      for (const y of [0, 1.38, 2.71, 4.06]) B(s * 1.74, y, 0.23, s * 1.58, y + 0.092, 4.12, zinc);
      B(s * 0.994, 0.21, 0.241, s * 0.022, 0.315, 2.72, silver);
      B(s * 0.92, 0.185, 1.38, s * 0.16, 0.23, 2.39, glazing());
    }
    B(-1.67, 0.02, 2.72, 1.67, 0.24, 4.09, zinc);
    B(-1.89, -1.13, 3.66, 1.89, 4.42, 3.89, charcoal);
    B(-1.73, -0.92, 3.627, 1.73, -0.81, 3.66, lit);
    sign('MUSEUM', 0, -0.119, 2.86, 2.97, 0.612);
    subwayPole(-2.08, -0.16);
    emitter(v(0, -0.58, 3.44), 5, 23, 0xffe5bb, 2);
  });
  B(926.38, 445, hall - 0.19, 952.49, 458.22, hall, floor);
  B(926.38, 445, -1.04, 950.11, 458.22, -0.97, ash);
  B(950.11, 448.2, -1.04, 952.49, 458.22, -0.97, ash);
  for (const x of [926.38, 952.49]) B(x - 0.08, 445, hall, x + 0.08, 458.24, -0.98, tile);
  B(929.1, 458.22, hall, 952.56, 458.35, -0.99, tile);
  for (const [l, r] of [
    [926.32, 938.02],
    [941.98, 950.11],
    [952.49, 952.58],
  ])
    B(l, 444.85, hall, r, 445, -0.96, tile);
  B(950.04, 445, hall, 950.11, 448.2, -1.04, tile);
  for (const x of gates) gate(x, 449.8, hall);
  for (const [l, r] of [
    [926.3, 936.85],
    [943.15, 952.54],
  ]) {
    B(l, 449.73, hall, r, 449.84, hall + 0.24, lead);
    B(l, 449.74, hall + 0.24, r, 449.816, hall + 1.47, glazing());
    B(l, 449.71, hall + 1.47, r, 449.85, hall + 1.53, zinc);
  }
  for (const y of [451, 454, 457]) {
    B(926.65, y, -1.11, 952.33, y + 0.18, -1.031, lit);
    for (const x of [929, 935, 941, 948]) emitter(v(x, y, -1.26), 6.6, 42, 0xffeaca, 3);
  }
  for (const x of [944.4, 946, 947.6]) {
    B(x - 0.35, 455, hall, x + 0.35, 457.67, -1.23, charcoal);
    B(x - 0.27, 454.97, hall + 0.93, x + 0.27, 455.014, hall + 1.61, new M(0x6394a1, 1.14));
    B(x - 0.28, 454.91, hall + 0.48, x + 0.28, 455.054, hall + 0.683, zinc);
    B(x - 0.31, 454.95, hall + 1.83, x + 0.31, 455.03, hall + 2.07, red);
  }
  // Tile dados, brushed kick plates, a line diagram and ticket information.
  for (const [x, w] of [
    [929.18, 952.39],
    [926.4, 937.99],
    [942.04, 950.05],
  ]) {
    const s = x === 929.18 ? 1 : -1;
    place(v(s === 1 ? x : w, s === 1 ? 458.194 : 445.018, hall), X.scale(s), () => {
      B(0, -0.033, 0, w - x, 0.017, 0.164, lead);
      B(0, -0.027, 1.932, w - x, 0.013, 2.128, teal);
      for (let a = 0.02; a < w - x; a += 0.602) B(a, -0.012, 0.16, a + 0.009, 0.01, 1.93, ash);
      for (let i = 0; i < 6; i++) B(0, -0.014, 0.183 + 0.29 * i, w - x, 0.01, 0.19 + 0.29 * i, ash);
    });
  }
  for (const x of [933, 950]) {
    B(x - 1.47, 458.067, hall + 0.42, x + 1.47, 458.19, hall + 1.914, charcoal);
    B(x - 1.406, 458.046, hall + 0.491, x + 1.406, 458.07, hall + 1.818, white);
    B(x - 1.39, 458.03, hall + 1.416, x + 1.39, 458.05, hall + 1.816, teal);
    inscription('LINE 1', x - 0.76, 458.012, hall + 1.496, 1.52, 0.227, lit);
    B(x - 1.21, 458.028, hall + 0.981, x + 1.21, 458.047, hall + 1.047, yellow);
    for (let j = -6; j <= 6; j++) {
      const a = x + j * 0.185;
      rod(v(a, 458.008, hall + 1.016), v(a, 458.03, hall + 1.016), j ? 0.037 : 0.062, j ? lead : red, 8);
      B(a - 0.03, 458.02, hall + 0.74, a + 0.035, 458.044, hall + 0.856, ash);
    }
  }
  for (let i = 0; i < 18; i++) B(926.53, 445.12 + i * 0.72, hall, 950.012, 445.132 + i * 0.72, hall + 0.002, ash);
  for (let i = 0; i < 34; i++) B(926.53 + i * 0.71, 445.094, hall, 926.541 + i * 0.71, 458.16, hall + 0.002, ash);
  B(936.19, 449.66, hall + 2.02, 943.81, 449.92, hall + 2.52, black);
  place(v(940, 449.954, hall), X.scale(-1), () => {
    inscription('1  TRAINS', -1.53, -0.02, 2.146, 3.06, 0.244, lit);
    for (const a of pair) rod(v(a * 2.8, 0, 2.414), v(a * 2.8, 0, 2.113), 0.046, yellow, 6);
  });
  inscription('EXIT    QUEENS PARK', 937.164, 449.62, hall + 2.152, 5.67, 0.234, lit);
  sign('MUSEUM', 939, 458.09, -2.34, 4.7, 0.68);
  place(v(940, 445), X.scale(-1), () => {
    stair(1.98, hall);
    sign('TRAINS', 0, -0.11, -1.59, 3.21, 0.46);
  });
  B(938.02, 301.2, hall - 0.24, 941.98, 306, hall, floor);
  for (const x of [938.78, 941.22]) gate(x, 303.8, hall);
  place(v(940, 306), X, () => {
    stair(1.98, hall);
    sign('TRAINS', 0, -0.199, -1.581, 2.76, 0.452);
  });
  place(v(940, 301.35), X.scale(-1), () => sign('EXIT TO PARK', 0, -0.092, -1.608, 3.14, 0.459));
  for (const [lo, hi] of [
    [301.2, 313.2],
    [437.8, 445],
  ]) {
    for (const x of [938.02, 941.98]) B(x - 0.035, lo, island, x + 0.035, hi, -0.95, tile);
    B(938, lo, -1.022, 942, hi, -0.95, ash);
    for (let y = lo + 1; y < hi; y += 2.6) {
      B(938.2, y, -1.11, 941.8, y + 0.149, -1.022, lit);
      emitter(v(940, y, -1.3), 7.6, 62, 0xffe7be, 3);
    }
  }
}
// Inset orange lettering across the track. Give each stroke a dark bevel
// and short engraved marks so it reads across the platform at oblique angles.
const enamel = new M(0xe49123, 0.31),
  edge = new M(0x744423, 0.32);
function trackName() {
  const strokes = [
    [
      [0, 0],
      [0, 1],
      [0.42, 0.36],
      [0.84, 1],
      [0.84, 0],
    ],
    [
      [0, 1],
      [0, 0.24],
      [0.09, 0.08],
      [0.26, 0],
      [0.55, 0],
      [0.73, 0.08],
      [0.82, 0.24],
      [0.82, 1],
    ],
    [
      [0.78, 0.85],
      [0.63, 0.98],
      [0.25, 1],
      [0.06, 0.88],
      [0.05, 0.68],
      [0.19, 0.57],
      [0.63, 0.43],
      [0.78, 0.32],
      [0.77, 0.14],
      [0.6, 0.014],
      [0.23, 0],
      [0.033, 0.13],
    ],
    [
      [0.77, 1],
      [0.04, 1],
      [0.04, 0],
      [0.77, 0],
    ],
    [
      [0.04, 0.49],
      [0.64, 0.49],
    ],
  ];
  for (const [j, g] of [0, 1, 2, 3, 1, 0].entries()) {
    const path = strokes[g];
    const point = ([x, z]) => v(j * 1.41 + x * 1.315 - 4.06, -0.012, 0.635 + z * 1.47);
    function stroke(p, q) {
      const u = q.sub(p).unit();
      const n = v(u.z, 0, -u.x);
      for (const [w, back, mat] of [
        [0.127, 0, edge],
        [0.105, -0.008, enamel],
      ]) {
        const a = p.add(v(0, back)).sub(u.scale(w * 0.66)),
          b = q.add(v(0, back)).add(u.scale(w * 0.66));
        const r = n.scale(w);
        quad(a.add(r), b.add(r), b.sub(r), a.sub(r), mat);
      }
      for (let d = 0.11; d < q.sub(p).len() - 0.05; d += 0.17) {
        const a = p.add(u.scale(d)).add(v(0, -0.019));
        face(a.sub(n.scale(0.057)), n.scale(0.114), u.scale(0.015), edge);
        face(a, n.scale(0.017), u.scale(0.067), edge);
      }
    }
    for (let i = 1; i < path.length; i++) stroke(point(path[i - 1]), point(path[i]));
    if (g === 3) stroke(point(strokes[4][0]), point(strokes[4][1]));
  }
}
const sandstone = new M(0xd6bf91, 0.0216),
  volcanic = new M(0x57505a, 0.0216);
function column(y, i) {
  // A stylised cycle of red lacquer, fluted limestone and three reliefs.
  // All decoration is fixed architectural detailing on the load-bearing core.
  const z = island,
    k = i % 5;
  const m = [sandstone, cream, volcanic, new M(0xad3531, 0.26), oak][k];
  const drum = (h, t, a, b, mat) => rod(v(940, y, z + h), v(940, y, z + t), a, mat, 20, b);
  B(939.39, y - 0.61, z, 940.61, y + 0.61, z + 0.095, tile);
  if (k === 1 || k === 3) {
    drum(0.095, 0.26, 0.53, 0.49, cream);
    drum(0.26, 3.13, 0.465, 0.388, m);
    drum(3.12, 3.45, 0.396, 0.622, k === 3 ? teal : m);
    if (k === 1)
      for (let j = 0; j < 18; j++) {
        const a = (j * Math.PI) / 9,
          dir = v(Math.cos(a), Math.sin(a));
        rod(v(940, y, z + 0.26).add(dir.scale(0.451)), v(940, y, z + 3.14).add(dir.scale(0.38)), 0.06, m, 7);
      }
    for (const h of [0.25, 3.08, 3.16, 3.38])
      drum(h, h + 0.059, h > 3.3 ? 0.64 : 0.51, h > 3.3 ? 0.64 : 0.51, k === 3 ? brass : m);
  } else {
    B(939.62, y - 0.37, z + 0.09, 940.38, y + 0.37, z + 3.44, m);
    for (const side of pair)
      place(v(940, y, z), Y.scale(side), () => {
        const tint = k === 0 ? ash : k === 2 ? charcoal : lead;
        for (const a of pair) {
          B(a * 0.31, -0.432, 0.107, a * 0.04, -0.35, 1.18, m);
          for (const h of [0.27, 0.42, 0.81, 1.038, 1.161])
            B(a * 0.32, -0.45, h, a * 0.036, -0.426, h + 0.012, tint);
          rod(
            v(a * 0.335, -0.376, 1.695),
            v(a * (k === 2 ? 0.34 : 0.07), -0.512, k === 0 ? 1.876 : 1.348),
            0.112,
            m,
            10,
            0.088,
          );
          B(a * 0.372, -0.376, 2.08, a * 0.302, -0.519, 2.84, m);
          for (let j = 0; j < 8; j++)
            B(a * 0.377, -0.527, 2.17 + j * 0.078, a * 0.296, -0.503, 2.191 + j * 0.078, k === 0 ? brass : tint);
        }
        B(-0.327, -0.444, 1.28, 0.327, -0.369, 1.974, m);
        rod(v(0, -0.39, 2.021), v(0, -0.39, 2.704), 0.172, m, 12, 0.276);
        for (const a of pair) {
          rod(v(a * 0.051, -0.591, 2.398), v(a * 0.185, -0.544, 2.437), 0.022, tint, 6);
          rod(v(a * 0.054, -0.604, 2.456), v(a * 0.214, -0.516, 2.501), 0.034, m, 7);
        }
        rod(v(0, -0.622, 2.289), v(0, -0.592, 2.434), 0.055, m, 8, 0.032);
        B(-0.083, -0.597, 2.194, 0.083, -0.559, 2.22, tint);
        if (k === 0) rod(v(0, -0.531, 1.83), v(0, -0.575, 2.088), 0.08, brass, 9, 0.056);
        if (k === 2) B(-0.388, -0.48, 1.657, 0.388, -0.43, 1.922, tint);
        B(-0.391, -0.571, 2.585, 0.391, -0.342, 3.153, m);
        for (let j = -7; j <= 7; j++) B(j * 0.049, -0.587, 2.64, j * 0.049 + 0.015, -0.569, 3.1, tint);
        for (const h of [1.19, 1.96, 2.58, 3.095]) B(-0.386, -0.471, h, 0.386, -0.372, h + 0.054, tint);
      });
  }
  B(939.375, y - 0.625, z + 3.435, 940.625, y + 0.625, z + 3.56, k === 3 ? teal : m);
}
function platformFurniture() {
  // Shared positions with the movement model, leaving both edges open.
  for (const y of benches) {
    place(v(940, y, island), Y, () => {
      B(-1.56, -0.085, 0, 1.56, 0.085, 0.912, cream);
      B(-1.59, -0.094, 0.91, 1.59, 0.094, 0.944, zinc);
      for (const s of pair) {
        for (const x of [-1.39, 0, 1.39]) {
          B(x - 0.042, 0.105 * s, 0, x + 0.042, 0.436 * s, 0.404, lead);
          rod(v(x, 0.393 * s, 0.45), v(x, 0.393 * s, 0.621), 0.024, zinc, 8);
          rod(v(x, 0.393 * s, 0.621), v(x, 0.082 * s, 0.621), 0.024, zinc, 8);
        }
        for (let j = 0; j < 5; j++) {
          const a = -1.55 + j * 0.62;
          B(a, 0.076 * s, 0.4, a + 0.61, 0.512 * s, 0.46, tile);
          B(a, 0.085 * s, 0.459, a + 0.61, 0.112 * s, 0.895, tile);
        }
      }
    });
  }
  // Northbound is east of the island. Set the two faces independently
  // so both approaches read the same destination above a given track.
  for (const y of [329.8, 370, 423.08]) {
    for (const side of pair) {
      const x = 940 + side * 2.315;
      B(x - 1.246, y - 0.06, island + 2.414, x + 1.246, y + 0.06, island + 2.997, black);
      for (const s of pair) {
        rod(v(x + s, y, island + 2.991), v(x + s, y, island + 3.48), 0.022, zinc, 6);
        place(v(x, y, island), X.scale(s), () => {
          B(-1.245, -0.07, 2.941, 1.245, -0.058, 2.998, yellow);
          inscription(side > 0 ? 'NORTHBOUND' : 'SOUTHBOUND', -0.905, -0.076, 2.763, 1.81, 0.102, cream);
          inscription(side > 0 ? 'TO VAUGHAN' : 'FINCH VIA UNION', -1.08, -0.076, 2.531, 2.16, 0.147, lit);
        });
      }
    }
  }
}
function platform() {
  const z = island;
  B(935.93, 313.2, z - 1.12, 944.07, 437.8, z, floor);
  B(931, 313.2, z + 3.56, 949, 437.8, z + 3.81, cream);
  for (const y of [313.2, 437.8]) {
    B(938.02, y - 0.101, z + 3.56, 941.98, y + 0.101, -0.992, tile);
    B(931, y - 0.12, z - 1.25, 938.02, y + 0.12, z + 3.57, black);
    B(941.98, y - 0.12, z - 1.25, 949, y + 0.12, z + 3.57, black);
  }
  for (let y = 314; y < 437.8; y += 1.18) B(936.24, y, z, 943.76, y + 0.014, z + 0.003, ash);
  for (const s of pair) {
    const x = 940 + s * 6.44;
    B(x - 2.41, 313.2, z - 1.4, x + 2.41, 437.8, z - 1.18, lead);
    B(x + s * 2.4, 313.2, z - 1.18, x + s * 2.6, 437.8, z + 3.57, cladding);
    B(x + s * 2.35, 313.2, z + 2.91, x + s * 2.42, 437.8, z + 3.02, lit);
    for (const h of [0.29, 2.57]) B(x + s * 2.394, 313.2, z + h, x + s * 2.405, 437.8, z + h + 0.019, lead);
    for (let y = 313.27; y < 437.8; y += 1.336)
      B(x + s * 2.39, y, z - 0.97, x + s * 2.4, y + 0.014, z + 3.36, lead);
    for (const t of pair)
      B(x + t * 0.74 - 0.047, 313.2, z - 1.075, x + t * 0.74 + 0.047, 437.8, z - 0.937, silver);
    for (let y = 313.35; y < 437.8; y += 0.64) B(x - 1.31, y, z - 1.18, x + 1.31, y + 0.17, z - 1.07, oak);
    B(940 + s * 3.59, 313.2, z, 940 + s * 4.06, 437.8, z + 0.023, yellow);
    for (let y = 313.4; y < 437.72; y += 0.23)
      B(940 + s * 3.66, y, z + 0.023, 940 + s * 4, y + 0.05, z + 0.031, cream);
    for (const t of [2.1, 3.22, 5.4])
      B(940 + s * t, 313.2, z + 3.46, 940 + s * (t + 0.22), 437.8, z + 3.56, t === 5.4 ? zinc : lit);
    for (let y = 316; y < 437; y += 3.8) {
      B(940 + s * 1.76, y, z + 3.44, 940 + s * 1.81, y + 3.8, z + 3.55, zinc);
      for (let j = 0; j < 2; j++) {
        B(940 + s * 1.98, y + j * 1.86, z + 3.263, 940 + s * 2.66, y + j * 1.86 + 1.71, z + 3.524, white);
        B(940 + s * 2.064, y + j * 1.86 + 0.062, z + 3.231, 940 + s * 2.58, y + j * 1.86 + 1.646, z + 3.264, lit);
      }
      B(x - 3.4, y, z + 3.28, x + 2.39, y + 0.126, z + 3.45, tile);
      emitter(v(940 + s * 2.34, y, z + 3.22), 7.55, 76, 0xffedcc, 3);
    }
    for (let y = 324; y < 434; y += 17.9) place(v(x + s * 2.386, y, z), Y.scale(-s), trackName);
  }
  piers.forEach(column);
  platformFurniture();
  for (const y of [315, 353, 394, 435])
    for (const s of pair)
      place(v(940, y), X.scale(s), () => {
        const exit = (y === 435 && s > 0) || (y === 315 && s < 0);
        sign(exit ? 'EXIT' : 'MUSEUM', 0, -0.12, z + 2.51, 3.2, 0.54);
        for (const x of [-1.32, 1.32]) B(x, -0.08, z + 3.05, x + 0.034, 0, z + 3.56, zinc);
      });
}
export function museumStation() {
  group('博物馆站与公园南口 · Museum Station and Queen’s Park exit');
  for (const f of mouths.slice(0, 4)) portal(f);
  concourse();
  platform();
}
export function queensParkStation() {
  group('女王公园站与学院街 · Queen’s Park Station at College');
  portal(mouths[4]);
  collegeEntrances(sign,subwayPole);
}
export function bayStation() {
  group('贝街站布洛尔街入口 · Bay Station at 110 Bloor');
  portal(mouths[5]);
}
