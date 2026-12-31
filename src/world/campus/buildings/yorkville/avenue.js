import {collegePavement,universityMouth} from '../../downtown/streets/college-paving.js';
import { cutSlab, offLane } from '../../streets/survey-cuts.js';
// OSM 5213459, 30679706, 244248087 and 244093699. The centreline
// continues as Avenue Road north of Bloor. Widths from the paired walks.
import {
  B,
  M,
  X,
  Y,
  v,
  quad,
  rod,
  group,
  pair,
  zinc,
  ash,
  charcoal,
  lamp,
  cream,
  glazing,
  emitter,
  inscription,
  place,
  oak,
} from '../bloor/detail.js';
import { siteAxis, crown, avenueGrade } from '../../../../simulation/campus/site-levels.js';
import { cutEmit } from '../site-ground.js';
import { street } from '../../../../simulation/campus/museum.js';
const granite = new M(0x999694, 0.0214),
  joint = new M(0x686969, 0.0214),
  asphalt = new M(0x545558, 0.0213);
const mark = new M(0xdeddd6, 0.121),
  amber = new M(0xe2ad37, 0.12),
  green = new M(0x215445, 0.33);
const stone = [0xbab6ad, 0xb3b0aa, 0xb6b1ac, 0xbeb9b2].map((c) => new M(c, 0.0214));
const axis = [
  [940.61, 356.81],
  [940.29, 361.38],
  [939.78, 392.15],
  [939.68, 459.06],
  [939.12, 484],
  [938.55, 516.64],
  [938.6, 525.81],
  [937.85, 573.86],
  [937.79, 615.79],
  [937.64, 627.67],
  [937.52, 640.29],
  [938.09, 703.56],
];
function centre(y) {
  for (let i = 1; i < axis.length; i++) {
    const [a, b] = axis[i - 1],
      [u, w] = axis[i];
    if (y <= w) return a + ((u - a) * (y - b)) / (w - b);
  }
  return 938.09;
}
// Clip the NEW paving too. In particular the top tread may not be covered
// by a second slab after the public path network has been cut.
export function paving(x, y, u, w, z = street, m = stone[0]) {
  const a = v(x, y, z),
    b = v(u, y, z),
    c = v(u, w, z),
    d = v(x, w, z);
  cutEmit(a, b, c, m);
  cutEmit(a, c, d, m);
}
function strip(y, t, a, b, z, m) {
  const p = (x, y) => v(centre(y) + x, y, z);
  quad(p(a, y), p(b, y), p(b, t), p(a, t), m);
}
function signal(x, y, s, title, angle = 0) {
  place(v(x, y), v(Math.cos(angle), Math.sin(angle)), () => {
    rod(v(0, 0, 0.1), v(0, 0, 7.64), 0.113, green, 10, 0.078);
    for (const z of [0.25, 0.57, 2.97, 6.17]) rod(v(0, 0, z), v(0, 0, z + 0.117), 0.136, green, 10);
    rod(v(0, 0, 6.4), v(s * 4.65, 0, 6.38), 0.068, zinc, 8);
    rod(v(0, 0, 7.35), v(s * 3.8, 0, 6.4), 0.029, zinc, 7);
    for (const t of [0.36, 4.49]) {
      const l = s * t;
      rod(v(l, 0, 6.34), v(l, 0, 6.58), 0.078, lead, 8);
      B(l - 0.23, -0.148, 5.23, l + 0.23, 0.15, 6.49, amber);
      B(l - 0.18, -0.174, 5.26, l + 0.18, -0.148, 6.46, charcoal);
      for (let i = 0; i < 3; i++) {
        const z = 6.25 - 0.387 * i;
        rod(
          v(l, -0.24, z),
          v(l, -0.159, z),
          0.137,
          i === (angle ? 2 : 0) ? new M(i ? 0x44be85 : 0xf34125, 1.68) : new M(0x282625),
          12,
        );
        B(l - 0.143, -0.37, z + 0.122, l + 0.143, -0.16, z + 0.15, charcoal);
      }
    }
    B(-0.23, -0.35, 2.29, 0.23, -0.076, 2.87, charcoal);
    for (let i = -1; i <= 1; i++)
      B(i * 0.057 - 0.02, -0.361, 2.49, i * 0.057 + 0.026, -0.349, 2.704, new M(0xf7942f, 1.47));
    B(-0.095, -0.146, 1, 0.095, 0, 1.29, amber);
    rod(v(0, -0.166, 1.12), v(0, -0.133, 1.12), 0.052, zinc, 9);
    B(-1.38, -0.106, 4.206, 1.38, 0.08, 4.648, new M(0x184a74, 0.28));
    inscription(title, -1.255, -0.128, 4.291, 2.51, 0.234, mark);
  });
}
function streetlight(x, y, s) {
  rod(v(x, y, 0.19), v(x, y, 8.06), 0.104, green, 9, 0.062);
  rod(v(x, y, 0.14), v(x, y, 0.82), 0.168, green, 9, 0.126);
  for (const z of [6.78, 7.96]) rod(v(x, y, z), v(x + s * 2.86, y, 8.29), 0.041, zinc, 7);
  B(x + s * 2.36, y - 0.21, 8.24, x + s * 3.28, y + 0.21, 8.384, charcoal);
  B(x + s * 2.48, y - 0.167, 8.19, x + s * 3.22, y + 0.167, 8.24, lamp);
  emitter(v(x + s * 2.83, y, 8.11), 17, 108, 0xffe0bd);
}
function shelter(x, y, s) {
  place(v(x, y), Y.scale(s), () => {
    for (const t of [-2.49, 0, 2.49]) {
      B(t - 0.044, 1.48, 0.164, t + 0.044, 1.59, 2.77, zinc);
      B(t - 0.036, 0, 2.654, t + 0.036, 1.74, 2.742, ash);
    }
    B(-2.66, -0.46, 2.711, 2.66, 1.81, 2.786, glazing(-8));
    B(-2.66, -0.52, 2.68, 2.66, -0.45, 2.83, charcoal);
    B(-2.46, 1.5, 0.43, 2.46, 1.54, 2.6, glazing(-8));
    for (const z of [1.17, 1.27, 2.25]) B(-2.45, 1.467, z, 2.45, 1.49, z + 0.03, cream);
    for (const t of [-2.49, 2.49]) B(t - 0.02, 0.12, 0.37, t + 0.02, 1.47, 2.73, glazing(-8));
    for (const t of [-1.24, 1.24]) B(t - 0.068, 0.84, 0.19, t + 0.068, 1.31, 0.65, lead);
    for (let j = 0; j < 5; j++) B(-1.54, 0.84 + j * 0.09, 0.65, 1.54, 0.92 + j * 0.09, 0.711, oak);
    B(1.61, 1.38, 0.69, 2.39, 1.48, 2.19, cream);
    B(1.61, 1.365, 1.97, 2.39, 1.38, 2.21, new M(0xb8222e));
    inscription('TTC', 1.72, 1.353, 2, 0.56, 0.138, mark);
    for (let i = 0; i < 7; i++)
      B(1.67, 1.359, 0.88 + i * 0.126, 2.28, 1.375, 0.9 + i * 0.126, i === 3 ? green : ash);
  });
}
const lead = new M(0x414342, 0.32);
// The ROM-side rail, street litter bins and wall-side seating follow the
// walking footage. Individual furniture positions are inferred.
function streetFurniture() {
  for (const [x, y, s] of [
    [928.82, 473, 1],
    [928.09, 516, 1],
    [928.15, 561, 1],
    [928.1, 606, 1],
    [947.92, 486, -1],
    [947.93, 583, -1],
  ]) {
    place(v(x, y, 0.19), Y.scale(-s), () => {
      const black = new M(0x242929, 0.36);
      B(-0.46, -0.216, 0.026, 0.46, 0.226, 0.929, lead);
      for (let j = -9; j <= 9; j++) B(j * 0.049 - 0.017, -0.246, 0.069, j * 0.049 + 0.017, 0.244, 0.879, black);
      for (const t of pair) {
        B(t * 0.43, -0.264, 0.041, t * 0.489, 0.261, 1.032, black);
        B(t * 0.392, -0.26, 0.938, t * 0.022, 0.26, 1.139, charcoal);
        B(t * 0.312, -0.266, 0.971, t * 0.104, -0.256, 1.087, t < 0 ? new M(0x417494, 0.31) : ash);
        B(t * 0.31, -0.247, 0.346, t * 0.107, -0.245, 0.551, zinc);
      }
      B(-0.529, -0.29, 1.115, 0.529, 0.29, 1.172, black);
    });
  }
  for (const y of [510.2, 517.5, 549.9, 558, 585.2, 592.4]) {
    place(v(922.38, y, 0.18), Y, () => {
      for (const x of [-0.8, 0.8]) {
        B(x - 0.064, -0.33, 0, x + 0.064, 0.22, 0.39, charcoal);
        B(x - 0.108, -0.36, 0.362, x + 0.108, 0.23, 0.44, lead);
        rod(v(x, 0.14, 0.29), v(x, 0.272, 0.945), 0.035, lead, 7);
      }
      for (let j = 0; j < 6; j++) B(-1.136, -0.37 + j * 0.089, 0.418, 1.136, -0.291 + j * 0.089, 0.483, oak);
      for (let j = 0; j < 4; j++)
        B(-1.136, 0.128 + j * 0.021, 0.58 + j * 0.101, 1.136, 0.196 + j * 0.021, 0.665 + j * 0.101, oak);
      for (const x of [-1.02, 0, 1.02]) {
        rod(v(x, -0.297, 0.451), v(x, -0.297, 0.657), 0.026, lead, 7);
        rod(v(x, -0.297, 0.657), v(x, 0.181, 0.657), 0.025, lead, 7);
      }
    });
  }
  for (const station of [383, 421, 485, 529, 576, 595])
    for (const s of pair) {
      const y = s < 0 && station === 529 ? 518 : station;
      const cx = centre(y);
      const x = cx + s * 9.17;
      place(v(x, y, 0.19), X.scale(-s), () => {
        rod(v(0, 0, 0), v(0, 0, 3.16), 0.039, zinc, 8);
        B(-0.244, -0.072, 2.05, 0.244, -0.035, 2.94, silver);
        B(-0.227, -0.08, 2.069, 0.227, -0.072, 2.92, cream);
        B(-0.221, -0.087, 2.68, 0.221, -0.08, 2.914, green);
        inscription('P', -0.068, -0.092, 2.722, 0.139, 0.147, cream);
        for (let j = 0; j < 3; j++) B(-0.16, -0.088, 2.171 + j * 0.113, 0.16, -0.08, 2.206 + j * 0.113, lead);
      });
      const a = cx + s * 5.62;
      rod(v(a, y, 0.162), v(a, y, 0.179), 0.339, lead, 18);
      rod(v(a, y, 0.179), v(a, y, 0.182), 0.296, ash, 18);
      for (let j = -3; j <= 3; j++)
        B(a - 0.177, y + j * 0.061 - 0.011, 0.182, a + 0.177, y + j * 0.061 + 0.011, 0.186, lead);
      // White bike-lane stencil on both sides.
      place(v(cx + s * 7.214, y + 5, 0.178), X.scale(s), () => {
        for (const t of pair) {
          const p = (j) => v(0.271 * Math.cos((j * Math.PI) / 9), t * 0.62 + 0.324 * Math.sin((j * Math.PI) / 9));
          for (let j = 0; j < 18; j++) rod(p(j), p(j + 1), 0.018, mark, 4);
        }
        for (const a of [-0.168, 0.168]) rod(v(0, -0.62), v(a, 0.191), 0.028, mark, 4);
        rod(v(0, 0.62), v(0.168, 0.191), 0.029, mark, 4);
        rod(v(-0.224, 0.19), v(0.225, 0.19), 0.028, mark, 4);
        B(-0.043, 1.283, 0, 0.043, 2.47, 0.004, mark);
        for (const t of pair) rod(v(0, 2.459), v(t * 0.283, 2.055), 0.042, mark, 4);
      });
    }
}
export function avenue() {
  group('女王公园大道与布洛尔街口 · Queen’s Park to Avenue Road');
  for (const [a, b] of [
    [356.81, 618.6],
    [637.5, 703.56],
  ]) {
    for (let y = a, j = 0; y < b; y += 1.75, j++) {
      const t = Math.min(b, y + 1.75);
      const start = a < 620 ? y : Math.max(y, 638.68);
      const finish = a < 620 ? Math.min(t, 616.37) : t;
      if (start < finish) strip(start, finish, -8.62, 8.62, 0.171, asphalt);
      for (const s of pair) {
        const band = (x, u, z, m) => strip(y, t, s > 0 ? x : -u, s > 0 ? u : -x, z, m);
        if (Math.abs(y - 459) > 6 && Math.abs(y - 627.7) > 17 && Math.abs(y - 356) > 6) {
          band(0.066, 0.169, 0.175, amber);
          if (j % 4 < 2) band(3.02, 3.125, 0.176, mark);
          band(6.39, 6.504, 0.176, mark);
          if (j % 3) band(7.94, 8.018, 0.174, joint);
        }
        if (s > 0 && y > 452.3 && y < 464.6) continue;
        const x = centre(y),
          u = centre(t);
        const edge = s * 8.62;
        quad(v(x + edge, y, 0.025), v(u + edge, t, 0.025), v(u + edge, t, 0.205), v(x + edge, y, 0.205), ash);
        band(8.62, 8.94, 0.205, granite);
        // Joints and two rows of offset slabs on the ROM side.
        const w = s > 0 ? 14.82 : 15.14;
        paving(x + Math.min(s * w, s * 8.94) - 0.036, y, x + Math.max(s * w, s * 8.94) + 0.036, t, 0.189, joint);
        for (let k = 0; k < 3; k++) {
          const l = 8.94 + ((w - 8.94) * k) / 3,
            r = l + (w - 8.94) / 3;
          paving(
            x + (s > 0 ? l : -r) + 0.008,
            y + 0.006,
            x + (s > 0 ? r : -l) - 0.008,
            t - 0.006,
            street,
            stone[(j * 13 + k * 7 + (j % 3)) % 4],
          );
        }
        if (j % 9 === 1) {
          band(8.13, 8.5, 0.176, charcoal);
          for (let k = 0; k < 9; k++) band(8.15 + k * 0.039, 8.165 + k * 0.039, 0.18, zinc);
        }
      }
    }
  }
  for (const s of pair) {
    for (let j = 0; j < 8; j++) {
      const y = s < 0 && j === 5 ? 543.63 : 378 + j * 31;
      streetlight(centre(y) + s * 9.28, y, -s);
    }
    for (let j = 0; j < 3; j++) streetlight(937.9 + s * 9.16, 648 + j * 23, -s);
  }
  paving(949, 452, 962, 465, 0.171, asphalt);
  paving(923, 467, 925.3, 563, 0.184, granite);
  paving(910, 562, 924.2, 617.62, 0.181, stone[1]);
  paving(923, 615, 929.15, 620, 0.195, stone[2]);
  paving(946.4, 615, 952.8, 620, 0.195, stone[2]);
  paving(921.1, 432, 925.3, 469, 0.185, granite);
  paving(954.18, 420, 957.24, 452, 0.184, granite);
  paving(935, 288, 945, 305.8, 0.186, stone[2]);
  paving(938.53, 259, 941.65, 288, 0.178, granite);
  for (const x of [934.86, 944.91])
    for (const y of [290, 294, 298, 302, 306]) B(x, y, 0.09, x + 0.135, y + 0.135, 0.64, lead);
  // Through junction: replace both raised sidewalk crossings and paint
  // zebra bars across all four arms, without a continuous curb blocking it.
  // Bloor owns the crown across the intersection. Both arms descend
  // from their normal grades to the edges of that crowned surface.
  for (const s of pair) {
    const y = s < 0 ? 616.37 : 638.68;
    const end = k => v(centre(y) + k * 8.62, y, .171);
    const mouth = k => {
      const x = 937.64 + k * 8.8;
      return v(x, siteAxis(x) + s * 7.13, crown(7.13));
    };
    for (const k of [-1, 0]) {
      if (s === 1 && k === 0) {
        // The east Bloor sidewalk ends square at x=946.44. Keep that
        // normal up to the first Avenue curb, which starts at y=637.5.
        const y0 = 637.5, left = centre(y0) + 8.62;
        const toe = v(left, y0, avenueGrade(left, y0));
        const edge = v(946.44, y0, avenueGrade(946.44, y0));
        quad(mouth(0), mouth(1), edge, toe, asphalt);
        quad(mouth(0), toe, end(1), end(0), asphalt);
        continue;
      }
      const corners = [mouth(k), mouth(k + 1), end(k + 1), end(k)];
      quad(...(s > 0 ? corners : corners.reverse()), asphalt);
    }
  }
  const cross = (x, d) => v(x, siteAxis(x) + d, crown(d) + 0.005);
  for (const x of [924.54, 947.93])
    for (let i = 0; i < 16; i++) {
      const a = -6.96 + i * 0.896,
        b = a + 0.434;
      quad(cross(x, a), cross(x + 3.29, a), cross(x + 3.29, b), cross(x, b), mark);
    }
  for (const y of [616.37, 635.23, 452.7, 351.2])
    for (let i = 0; i < 18; i++) {
      const x = centre(y) - 8.44 + i * 0.958;
      if (y > 600) {
        const at = (u,t) => v(u, t, avenueGrade(u,t) + .005);
        quad(at(x,y), at(x+.437,y), at(x+.437,y+3.45), at(x,y+3.45), mark);
      } else B(x, y, 0.132, x + 0.437, y + 3.45, 0.192, mark);
    }
  for (const s of pair) {
    signal(937.63 + s * 9.68, 627.7 + s * 8.63, -1, 'BLOOR ST W', s > 0 ? 0 : Math.PI);
    signal(937.63 - s * 10.1, 627.7 + s * 9.22, 1, s > 0 ? 'AVENUE RD' : 'QUEENS PARK', (s * Math.PI) / 2);
  }
  streetFurniture();
  shelter(928.22, 481, 1);
  shelter(949.58, 410, -1);
  // The short post-and-rail boundary seen in clip 171 on the ROM lawn.
  for (const [a, b] of [
    [471, 502],
    [567, 602],
  ]) {
    for (let y = a; y < b; y += 2.44) {
      B(922.42, y, 0.09, 922.51, y + 0.096, 0.61, lead);
      B(922.421, y, 0.52, 922.512, Math.min(b, y + 2.44), 0.604, green);
    }
  }
}
export function university() {
  group('大学大道与学院街路口 · University Avenue at College');
  // Paired carriageways and the fork into Queen's Park Crescent. Preserve
  // the measured west and east arcs, the lawns and the Wellesley underpass.
  for (const [x, dx] of [
    [937.3, -0.01],
    [957.9, -0.019],
  ]) {
    for (let i = 0; i < 23; i++) {
      const y = -458 + i * 5.5,
        c = x + (y + 398) * dx;
      // The three interface edges share vertices with College. Preserve
      // the carriageways beyond the junction and all legacy markings.
      if(y===-414)universityMouth(x,asphalt,cutEmit);
      if(y+5.5<=-414||y>=-384)paving(c-6.68,y,c+6.68,y+5.5,.167,asphalt);
      else if(y+5.5> -384)paving(c-6.68,-384,c+6.68,y+5.5,.167,asphalt);
      if (Math.abs(y + 399) > 16)
        for (const s of pair) B(c + s * 2.17, y, 0.167, c + s * 2.17 + 0.097, y + 3.18, 0.171, mark);
    }
  }
  for (const [x, y, a] of [
    [937, -332, 0.69],
    [957, -332, -0.49],
  ]) {
    place(v(x, y), v(Math.cos(a), Math.sin(a)), () => {
      B(-6.02, -4, 0.102, 6.02, 45.8, 0.173, asphalt);
      for (let i = 0; i < 7; i++) B(-0.048, i * 6, 0.173, 0.048, i * 6 + 3.2, 0.178, mark);
    });
  }
  for (const [x, u] of [
    [921.44, 930.93],
    [964.13, 974.9],
  ])
    for (const [y, w] of [
      [-458, -409],
      [-389, -327],
    ]) {
      paving(x, y, u, w, 0.187, stone[2]);
      for (let j = y; j < w; j += 2.15) paving(x, j, u, j + 0.017, 0.19, granite);
    }
  for (const [x, y, u, t] of [
    [900, -389, 930.86, -384],
    [963.8, -389, 1004, -377],
    [899, -414, 930.85, -408.98],
    [963.9, -418, 1018, -409],
    [971, -433, 984, -417.85],
  ])
    paving(x, y, u, t, 0.184, stone[1]);
  // Flaring Elizabeth/Dr Emily Stowe and College share real edges.
  // Neither MaRS forecourt now projects up through either arm.
  cutSlab(1002.921,-386.441,.017,1192.83,-377.633,.158,stone[1]);
  cutSlab(1217.5,-386.441,.017,1325.47,-377.633,.158,stone[1]);
  cutSlab(1158.123,-425.157,.051,1192.83,-407.675,.16,stone[2]);
  cutSlab(1217.5,-425.157,.051,1344.62,-407.675,.16,stone[2]);
  cutSlab(1192.83,-385.52,.069,1196.82,-377.633,.158,stone[1]);
  cutSlab(1209.78,-385.52,.062,1217.5,-377.633,.177,stone[2]);
  B(1209.78,-377.633,.062,1213.65,-327.361,.177,stone[2]);
  collegePavement({offLane,asphalt,stone,mark,signal,streetlight});
  for (const [l, r] of [
    [-384, -344],
  ]) {
    B(944.11, l, 0.06, 951.45, r, 0.243, granite);
    B(944.41, l + 0.35, 0.241, 951.15, r - 0.35, 0.26, new M(0x677342, 0.0217));
    for (let y = l + 4; y < r; y += 9) {
      rod(v(947.88, y, 0.26), v(947.88, y, 6.21), 0.104, lead, 8, 0.071);
      for (const s of pair) rod(v(947.88, y, 6.1), v(947.88 + s * 1.24, y, 6.45), 0.05, zinc, 7);
    }
  }
}
const silver = new M(0xb5b5b6, 0.48);
