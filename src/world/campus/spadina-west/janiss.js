// 720 Spadina Avenue. The April walk from the SE (398s) shows three
// horizontal office lights, a deep cut-back and the bank of scalloped
// south balconies. The March walk (1268s) resolves the shop order.
// See qa/spadina-adversary/north10/revision15.md for the two surveys.
import { block } from '../../../engine/geometry/context.js';
import { typeLine } from '../buildings/bloor-annex/shop-type.js';
import {
  B,
  v,
  M,
  span,
  quad,
  tri,
  panel,
  perimeter,
  crown,
  rod,
  emitter,
  stone,
  lead,
  zinc,
  brass,
  ink,
  oak,
  bronze,
  paint,
  lit,
  iron,
  ash,
  cream,
  glass,
  glow,
  pipe,
  under,
  side,
  line,
  ellipse,
  ring,
  door,
  wall,
  grille,
} from '../spadina-link/detail.js';
import { avenue720 } from './avenue-lobbies.js';

const calcite = new M(0xb6aca3, 0.0214),
  cast = new M(0xada49d, 0.0214),
  chalk = new M(0xd3cac0, 0.0214),
  shadow = new M(0x655e5a, 0.0214),
  bronzed = new M(0x393536, 0.446),
  matt = new M(0x3f4145, 0.37914),
  shade = new M(0x55545a, 0.37914),
  jade = new M(0x648681, 0.37913),
  cocoa = new M(0x594744, 0.0215);
const first = 4.563;
const podium = 15.113;
// The survey polygons describe upper surfaces as well as the ground
// footprint. Keep all three roof heights over their own occupied parts,
// above the low retail arms, with 138453 (56 m) continuing through the two.
export function janissDatum(p) {
  if (p.id === 138455 || p.id === 138457) p.height = podium;
}
function scars(l, r, z, h, n) {
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n;
    panel(x - 0.009, x + 0.009, -0.202, z, h, shadow);
    for (const a of [h - 0.281, h - 0.49]) {
      B(x - 0.18, -0.233, a, x + 0.18, -0.19, a + 0.059, calcite);
      panel(x - 0.168, x + 0.168, -0.235, a - 0.039, a, shadow);
    }
  }
}
function ribbon(w, z, depth, count, top, piers, daylight) {
  const lo = z + 1.201,
    hi = z + 2.448,
    d = depth;
  // Recessed fixed panes and short operable transoms. Undercroft
  // and sill project differently at each successive ribbon.
  B(0, d - 0.191, z, w, 0.245, lo + 0.018, cast);
  B(0, d - 0.191, hi, w, 0.245, top, calcite);
  B(0, d - 0.227, lo - 0.056, w, 0.184, lo + 0.016, bronzed);
  B(0, d - 0.142, hi - 0.054, w, 0.181, hi + 0.004, bronzed);
  panel(0, w, d + 2.554, lo, hi, matt);
  under(0, w, d - 0.069, d + 2.601, lo, ash);
  under(0, w, d - 0.029, d + 2.601, hi, lead, true);
  side(0, d - 0.181, d + 2.61, lo, hi, cast);
  side(w, d - 0.181, d + 2.61, lo, hi, cast, true);
  panel(0, w, d + 0.06, lo, hi, glass);
  for (let i = 0; i <= count; i++) {
    const x = (i * w) / count;
    B(x - 0.035, d - 0.074, lo, x + 0.035, d + 0.094, hi, bronzed);
    if (i === count) break;
    const r = ((i + 1) * w) / count;
    if (piers.includes(i)) {
      B(x, d - 0.06, lo + 0.559, r, d + 0.091, lo + 0.623, iron);
      panel(x + 0.041, r - 0.041, d + 0.083, lo + 0.621, hi, shade);
    }
    if (daylight.includes(i)) {
      panel(x + 0.056, r - 0.052, d + 0.359, lo + 0.321, hi - 0.04, jade);
      B(x + 0.063, d + 0.334, lo + 0.31, r - 0.061, d + 0.404, lo + 0.343, lead);
      B(x + 0.123, d + 0.821, hi - 0.142, r - 0.118, d + 1.24, hi - 0.076, glow);
    }
  }
}
function office720(w, n, piers, daylight, hasTower = false) {
  ribbon(w, first, 0, n, first + 3.061, piers, daylight);
  ribbon(w, first + 3.061, -0.263, n, first + 6.133, piers, daylight);
  ribbon(w, first + 6.133, -0.011, n, podium, piers, daylight);
  if (!hasTower) scars(0, w, first + 8.581, podium, Math.max(2, Math.round(w / 3.656)));
}
export function slab720(w, base, h) {
  office720(w, 9, [0, 1, 5, 7], [2, 3, 4], true);
  // Deliberately blind concrete gable, stepping around the continuous
  // head slot. No east-facing balcony stack above the commercial floor.
  const a = w * 0.545,
    b = w * 0.667;
  B(0, -0.137, podium - 0.013, a, 0.199, h, cast);
  B(b, -0.393, podium + 2.129, w, 0.268, h, calcite);
  B(b, -0.091, podium - 0.034, w, 0.211, podium + 2.151, shadow);
  B(a, 0.127, podium - 0.104, b, 0.292, h, shadow);
  B(a, -0.139, podium - 1.013, b, 0.18, podium + 2.263, cast);
  B(a, -0.058, h - 2.184, b, 0.221, h, calcite);
  B(0, -0.174, h - 0.068, w, 0.156, h + 0.016, stone);
  for (const x of [w * 0.214, w * 0.431, w * 0.856]) {
    const d = x > b ? -0.398 : -0.141;
    panel(x - 0.012, x + 0.012, d, podium + 2.145, h, shadow);
    for (const z of [h - 0.846, h - 1.122, h - 1.37])
      B(x - 0.167, d - 0.039, z, x + 0.167, d + 0.032, z + 0.084, cast);
  }
  // Recessed machine vent under the short northern projection.
  panel(b + 0.129, w - 0.126, -0.099, podium + 0.164, podium + 1.372, ink);
  for (const r of [b + 0.221, b + 0.221 + (w - b - 0.442) / 2, w - 0.221])
    B(r - 0.034, -0.16, podium + 0.164, r + 0.034, -0.069, podium + 1.371, lead);
}
// A continuous curved concrete parapet with a short splayed return on
// both sides. Top, back and edge thickness remain visible in high views.
function lip(a, b, z, d) {
  const h = 1.028,
    nr = 8;
  const points = [];
  for (let i = 0; i <= nr; i++) {
    const u = i / nr,
      x = a + (b - a) * u,
      y = d + 0.409 * (2 * u - 1) ** 2;
    points.push([x, y]);
  }
  for (let j = 0; j < nr; j++) {
    const [x, y] = points[j],
      [r, t] = points[j + 1];
    const l = v(x, y, z),
      right = v(r, t, z),
      leftIn = v(x, y + 0.144, z),
      rightIn = v(r, t + 0.144, z),
      up = v(0, 0, h);
    quad(l, right, right.add(up), l.add(up), chalk);
    quad(rightIn, leftIn, leftIn.add(up), rightIn.add(up), calcite);
    quad(l.add(up), right.add(up), rightIn.add(up), leftIn.add(up), stone);
  }
  side(a, d + 0.409, d + 0.559, z, z + h, cast, true);
  side(b, d + 0.409, d + 0.559, z, z + h, cast);
}
function deck(w, low, high, levels, bays, depth) {
  const steps = (high - low) / levels;
  const cut = [0];
  const total = bays.reduce((a, b) => a + b);
  for (let value of bays) cut.push(cut.at(-1) + (value * w) / total);
  for (const x of cut) {
    B(x - 0.092, -depth + 0.016, low - 0.179, x + 0.092, 0.394, high, cast);
  }
  for (let j = 0; j < levels; j++) {
    const z = low + steps * j,
      t = z + steps;
    B(-0.041, -depth + 0.055, z - 0.171, w + 0.046, 0.183, z + 0.069, calcite);
    for (let i = 0; i < bays.length; i++) {
      const a = cut[i] + 0.091,
        r = cut[i + 1] - 0.091;
      const x = a + 0.304,
        b = r - 0.301,
        mid = (x + b) * 0.5;
      panel(a, x, 0.011, z, t, shadow);
      panel(b, r, 0.011, z, t, shadow);
      panel(x, b, 0.011, t - 0.527, t, shadow);
      panel(x, b, 0.149, z + 0.019, t - 0.508, glass);
      panel(x, b, 1.645, z + 0.03, t - 0.51, matt);
      side(x, -0.017, 1.699, z, t - 0.51, lead);
      side(b, -0.017, 1.699, z, t - 0.51, lead, true);
      under(x, b, -0.013, 1.702, z + 0.053, ash);
      under(x, b, -0.013, 1.702, t - 0.515, lead, true);
      for (const s of [x, mid, b]) B(s - 0.045, -0.026, z + 0.029, s + 0.045, 0.201, t - 0.491, bronzed);
      if (b - x > 6)
        for (const s of [(mid + x) / 2, (mid + b) / 2])
          panel(s - 0.038, s + 0.038, 0.096, z + 0.066, t - 0.525, iron);
      lip(a + 0.073, r - 0.073, z + 0.071, -depth + 0.132);
    }
  }
}
function south720(w, h) {
  // South wing, OID 138455. The city records a 25.09 m ledge below
  // the upper 138456 balconies; the east and west ends of it are open.
  const storey = 25.09,
    cap = h - 3.149;
  B(-0.089, -2.107, podium - 0.016, 0.217, 0.098, storey, calcite);
  B(w - 0.224, -2.107, podium - 0.016, w + 0.079, 0.098, storey, calcite);
  B(0, -2.028, storey - 1.976, w, 0.22, storey, cast);
  B(0, -0.154, podium - 0.02, w, 0.173, storey - 2.011, cast);
  B(0, -2.025, podium + 3.859, w, 0.136, podium + 4.276, calcite);
  for (const x of [8.227, 14.519, 20.85, 27.158, 33.47])
    B(x - 0.104, -1.918, podium, x + 0.104, 0.275, storey, calcite);
  for (const x of [2.218, 11.621, 16.342, 24.723, 30.592, 35.144]) {
    B(x, -0.205, podium + 4.264, x + 3.947, -0.143, podium + 7.027, ink);
    panel(x + 0.074, x + 3.856, -0.21, podium + 4.329, podium + 6.963, glass);
    panel(x + 1.965, x + 2.011, -0.216, podium + 4.329, podium + 6.977, lead);
  }
  deck(w, storey, cap, 9, [8.227, 6.292, 6.331, 6.308, 6.312, 8.334], 2.098);
  const a = w * 0.1968,
    b = w * 0.8;
  B(0, -2.107, cap - 0.129, w, 0.184, h - 1.177, cast);
  B(a, -2.123, h - 1.211, b, 0.214, h, calcite);
  B(0, -0.094, h - 1.223, a, 0.176, h, shadow);
  B(b, -0.094, h - 1.223, w, 0.176, h, shadow);
  for (let j = 0; j <= 8; j++) {
    const x = a + ((b - a) * j) / 8;
    panel(x - 0.016, x + 0.016, -2.128, cap, h, shadow);
    for (const y of [h - 0.641, h - 2.174, h - 2.386])
      B(x - 0.176, -2.168, y, x + 0.176, -2.112, y + 0.084, cast);
  }
  for (const x of [a * 0.5, w - a * 0.5])
    for (const z of [h - 1.77, h - 1.998]) B(x - 0.181, -2.152, z, x + 0.181, -2.081, z + 0.103, calcite);
}
// The aerial image shows a second, lower apartment bar on the north
// behind the eastern slab. Its edge recedes to the service core at
// x=110. OID 138453 already occupies the centre, down to the street.
export function returnDeck720() {
  const top = 41.89;
  const body = [
    [77.61, 499.97],
    [77.54, 493.63],
    [79.11, 492.3],
    [82.75, 492.2],
    [84.53, 490.8],
    [84.62, 488.18],
    [90.83, 488.32],
    [90.78, 489.86],
    [85.97, 489.81],
    [86.21, 497.1],
    [110.07, 496.98],
    [110.095, 499.878],
  ];
  crown(body, top, calcite, 0.176);
  perimeter(body, (w, i) => {
    if (i === 11) {
      deck(w, podium + 0.227, top - 1.271, 8, [7.819, 6.022, 6.02, 6.018, 6.55], 2.02);
      B(-0.074, -2.024, top - 1.342, w + 0.079, 0.136, top, cast);
    } else if (i === 0 || i === 10) B(0, -0.022, podium - 0.04, w, 0.146, top, cast);
  });
  // Narrow eastern service cheek beneath the stepped head of the bar.
  B(110.061, 492.157, podium - 0.05, 111.166, 497.005, top, calcite);
  B(109.961, 489.72, podium - 0.052, 111.183, 492.173, top, cast);
  B(105.179, 488.069, podium - 0.04, 111.12, 489.725, top, calcite);
}
// Ground-floor measurements use the southern corner as the zero point.
// The passage to the apartments is immediately north of Pita Land.
function shopShell(a, b, posts, entry, skin, liner, depth, level = first) {
  const h = level - 1.126,
    sill = 0.219;
  panel(a, b, depth, sill - 0.062, h + 0.013, liner);
  under(a, b, -0.013, depth + 0.036, sill - 0.021, stone);
  under(a, b, -0.03, depth + 0.036, h + 0.001, skin, true);
  B(a, -0.098, h, b, 0.363, level, skin);
  B(a, -0.081, 0.118, a + 0.166, depth + 0.064, h + 0.009, skin);
  B(b - 0.172, -0.081, 0.118, b, depth + 0.064, h + 0.009, skin);
  B(a, -0.369, h - 0.029, b, 0.256, h + 0.088, iron);
  for (let j = 0; j < posts.length - 1; j++) {
    const l = a + posts[j],
      r = a + posts[j + 1];
    B(l - 0.038, -0.011, sill - 0.047, l + 0.038, 0.236, h + 0.038, bronzed);
    if (j === entry) {
      B(l - 0.061, 0.038, 0.144, l + 0.061, 0.561, h, iron);
      B(r - 0.061, 0.038, 0.144, r + 0.061, 0.561, h, iron);
      door((l + r) / 2, 0.511, 0.182, r - l - 0.083, 2.401, bronzed);
      panel(l, r, 0.522, 2.551, h + 0.001, glass);
      B(l, 0.465, 2.544, r, 0.56, 2.607, bronzed);
      B(l, -0.198, 0.148, r, 0.542, 0.202, zinc);
    } else {
      B(l, -0.014, sill - 0.108, r, 0.231, 0.356, bronzed);
      panel(l, r, 0.089, 0.342, h, glass);
      B(l, 0.018, 2.565, r, 0.145, 2.637, bronzed);
    }
  }
  for (const y of [1.26, depth - 0.914]) B(a + 0.712, y, h - 0.054, b - 0.712, y + 0.203, h + 0.014, glow);
}
function pharmacy720(w) {
  const white = 9.234;
  shopShell(0, white, [0.144, 1.74, 3.46, 5.21, 7.369, 9.078], 3, bronzed, cream, 4.58);
  B(1.749, -0.198, 3.564, white - 0.305, 0.122, 4.456, iron);
  panel(1.845, white - 0.398, -0.204, 3.613, 4.391, cream);
  // A broad, unlettered light box and still-empty white interior at
  // the south corner. Do not put the old Beer Store brand on the glass.
  B(0.334, 2.422, 0.196, 3.768, 3.476, 1.17, stone);
  B(0.311, 2.401, 1.163, 3.808, 3.477, 1.214, cream);
  B(6.876, 4.461, 0.223, 8.484, 4.586, 2.573, concreteMat);
  B(5.71, -0.331, 3.174, 6.412, 0.072, 3.446, bronzed);
  panel(5.789, 6.339, -0.338, 3.224, 3.393, lit.gold);
  shopShell(white, w, [0.157, 1.49, 2.983, 4.556, w - white - 0.164], 1, bronzed, stone, 4.668);
  const x = (w + white) / 2;
  B(white + 0.18, -0.227, 3.533, w - 0.081, 0.121, 4.507, paint.maroon);
  panel(white + 0.191, w - 0.093, -0.238, 3.579, 3.994, ink);
  line('PHARMACY', x, -0.248, 4.043, w - white - 0.667, 0.35, cream, 1, 0.013);
  line('PRESCRIPTION', x, -0.251, 3.681, 3.757, 0.17, cream);
  B(white + 3.167, 1.092, 0.199, w - 0.242, 1.921, 1.254, stone);
  B(white + 3.121, 1.031, 1.244, w - 0.194, 1.957, 1.304, cream);
  for (let k = 0; k < 4; k++) {
    const z = 0.839 + 0.424 * k;
    B(white + 0.261, 4.182, z, w - 0.271, 4.669, z + 0.063, lead);
    for (const [u, b, m] of [
      [0.367, 1.163, cream],
      [1.24, 2.16, paint.white],
      [2.231, 3.777, paint.ivory],
      [4.291, 5.673, cream],
    ]) {
      B(white + u, 4.199, z + 0.062, white + b, 4.488, z + 0.324, m);
      panel(white + u, white + b, 4.194, z + 0.117, z + 0.155, paint.sky);
    }
  }
}
const concreteMat = new M(0x999696, 0.0214);
function pita720(w) {
  const b = 7.322;
  shopShell(0, b, [0.153, 1.624, 3.108, 4.656, 5.838, 7.164], 4, ink, stone, 5.076);
  const m = b / 2;
  B(0.079, -0.274, 3.434, b - 0.037, 0.129, 4.523, paint.ink);
  line('PITA LAND', m + 0.422, -0.297, 4.114, 5.361, 0.577, lit.red, 1, 0.024, 0.185);
  B(1.673, -0.338, 3.691, b - 0.47, -0.269, 3.768, lit.white);
  // Shawarma pictogram, black/red projecting valance, coloured rope
  // light on the inside of the glass. Lettering below the name illegible.
  for (const [x, y, t] of [
    [0.636, 0.183, 0.314],
    [1.162, 0.233, 0.426],
  ]) {
    quad(
      v(x - y, -0.334, 4.363),
      v(x - y * 0.483, -0.334, 3.74),
      v(x + y * 0.5, -0.334, 3.74),
      v(x + y, -0.334, 4.363),
      x > 1 ? lit.red : lit.white,
    );
    panel(x - 0.026, x + 0.026, -0.343, 4.362, 4.472, lit.white);
  }
  B(0.127, -0.771, 3.282, b - 0.113, 0.111, 3.485, paint.wine);
  panel(0.223, b - 0.19, -0.782, 3.301, 3.367, paint.rose);
  for (let j = 0; j < 3; j++) {
    const x = 0.191 + j * 1.471;
    const p = (u) => v(x + u * 1.471, 0.214, 2.531 - 0.475 * Math.sin(u * Math.PI));
    for (let k = 0; k < 7; k++) rod(p(k / 7), p((k + 1) / 7), 0.021, lit.mint, 4);
  }
  B(4.821, 0.186, 1.841, 5.693, 0.244, 2.469, ink);
  ring(5.259, 0.175, 2.181, 0.39, 0.216, lit.rose, 0.022, 14);
  line('OPEN', 5.261, 0.157, 2.181, 0.592, 0.137, lit.rose);
  B(0.316, 1.642, 0.166, 4.243, 2.662, 1.126, oak);
  B(0.274, 1.571, 1.109, 4.287, 2.722, 1.181, zinc);
  B(0.304, 1.588, 1.182, 4.247, 1.639, 1.681, glass);
  for (const x of [0.399, 1.454, 2.715, 4.15]) B(x, 1.576, 1.164, x + 0.041, 1.74, 1.716, iron);
  // Offset the hood and isolate the two spits from the pick-up
  // opening. The trays are recessed under the sneeze guard.
  B(.388,3.983,2.494,2.934,5.061,2.777,zinc);
  B(.513,4.023,2.466,2.791,4.109,2.511,glow);
  B(.484,4.821,2.771,2.832,5.052,3.444,lead);
  B(.349,1.675,1.183,3.123,2.307,1.266,lead);
  for(const [x,width,m,t] of [[.414,.44,paint.leaf,.084],[.914,.369,paint.wine,.054],[1.384,.631,cream,.035],[2.091,.381,paint.spruce,.051],[2.527,.492,wall.brown,.073]]){
    B(x,1.699,1.261,x+width,2.241,1.323,zinc);
    B(x+.02,1.728,1.314,x+width-.021,2.217,1.314+t,m);
  }
  B(3.439,2.135,1.18,3.787,2.393,1.231,iron);
  B(3.548,2.232,1.218,3.676,2.313,1.607,iron);
  B(3.297,2.187,1.432,3.949,2.273,1.841,ink);
  panel(3.347,3.901,2.179,1.479,1.788,jade);
  B(4.722,4.029,.198,5.538,5.071,1.173,cocoa);
  B(4.671,3.988,1.151,5.573,5.043,1.222,stone);
  for(const z of [1.234,1.33,1.426])B(4.796,4.125,z,5.237,4.492,z+.093,cream);
  B(0.332, 4.377, 0.197, 4.753, 5.091, 1.351, zinc);
  for (const x of [1.14, 2.338]) {
    pipe(x, 4.239, 1.348, 2.544, 0.018, iron);
    rod(v(x, 4.239, 1.404), v(x, 4.239, 2.326), 0.201, wall.brown, 9, 0.334);
  }
  for (const x of [3.182, 4.406, 5.642]) {
    B(x, 4.952, 2.089, x + 1.127, 5.084, 3.134, ink);
    panel(x + 0.053, x + 1.065, 4.941, 2.148, 3.066, cream);
    panel(x + 0.052, x + 1.065, 4.937, 2.938, 3.068, paint.wine);
  }
  emitter(v(3.317, 0.454, 2.72), 5.67, 32, 0xffddac, 2);
  span([b, 0], [w, 0], (length) => avenue720(length, first));
}
function clinic720(w) {
  const x = w * 0.5;
  // D93, 409 and 425s. The two plaques are directory signs. Do not
  // invent a suite name on the glass or letter the illegible fine print.
  shopShell(0, w, [0.16, 1.715, 3.117, 5.015, 6.344, w - 0.154], 2, bronzed, shadow, 4.614);
  B(0.316, -0.232, 3.588, x - 0.193, 0.037, 4.389, ink);
  panel(0.404, x - 0.278, -0.238, 3.639, 4.332, paint.white);
  ellipse(0.841, -0.246, 3.978, 0.514, 0.555, paint.wine);
  line('U', 0.841, -0.249, 3.978, 0.223, 0.239, lit.white);
  for (const t of [3.853, 3.942, 4.031]) panel(1.219, x - 0.636, -0.241, t, t + 0.04, paint.blue);
  B(x + 0.112, -0.221, 3.611, w - 0.168, 0.075, 4.384, paint.white);
  panel(x + 0.159, w - 0.222, -0.239, 3.661, 4.336, paint.wine);
  line('DOCTORS', x + 2.021, -0.251, 4.049, 2.946, 0.304, cream, 1, 0.013);
  panel(x + 0.314, w - 0.527, -0.245, 3.762, 3.788, cream);
  B(0.219, 2.126, 0.205, 2.876, 3.043, 1.149, oak);
  B(0.208, 2.036, 1.126, 2.915, 3.096, 1.236, stone);
  // Reception has a low screen, file pockets and a private return.
  // No patient details, inferred seating and material finishes.
  B(1.282,2.324,1.233,1.694,2.578,1.294,bronzed);
  B(1.453,2.429,1.284,1.548,2.487,1.674,zinc);
  B(1.123,2.342,1.447,1.886,2.453,1.938,ink);
  B(.332,2.891,1.234,.439,3.09,2.321,brass);
  B(2.645,2.891,1.234,2.719,3.092,2.317,brass);
  panel(.386,2.677,2.967,1.546,2.31,glass);
  B(.291,2.889,2.306,2.768,3.123,2.367,glow);
  for(const [u,t,m] of [[2.126,.268,jade],[2.247,.313,cream],[2.358,.24,iron],[2.46,.325,paint.maroon]])
    B(u,2.343,1.235,u+.092,2.669,1.235+t,m);
  B(.171,4.162,.197,3.264,4.547,2.882,jade);
  B(3.211,3.667,.197,3.329,4.576,2.872,cream);
  B(3.328,4.533,.195,4.484,4.621,2.511,cocoa);
  B(3.422,4.486,1.297,3.773,4.552,2.372,stone);
  B(4.32,4.471,1.186,4.397,4.545,1.526,brass);
  // Leave a clear approach from the street door to the back opening.
  B(5.224,1.421,.196,w-.302,1.801,.603,bronzed);
  B(5.27,1.73,.559,w-.267,1.884,1.289,jade);
  for(const u of [5.263,6.039,6.814]){
    B(u,1.172,.568,u+.707,1.776,.711,jade);
    B(u+.667,1.185,.677,u+.714,1.746,.928,brass);
  }
  B(w-.388,2.04,.196,w-.184,3.773,2.598,cream);
  B(w - 2.121, 3.919, 0.173, w - 0.188, 4.651, 2.367, oak);
  for (const k of [1.331, 1.705, 2.036]) B(w - 2.131, 3.727, k, w - 0.18, 4.035, k + 0.057, brass);
  panel(w - 1.63, w - 0.349, 4.091, 1.13, 2.12, shade);
  B(x - 1.478, 0.357, 3.224, x + 1.478, 1.537, 3.412, glow);
}
function podiumEnds(w, z, h, piers) {
  if (z > 0 || w < 4) {
    panel(0, w, 0, z - 0.013, h, cast);
    return;
  }
  B(0, 0, 0.081, w, 0.288, first, cocoa);
  if (piers) {
    office720(w, 24, [0, 1, 6, 11, 14, 18, 22], [2, 3, 4, 8, 12, 17, 20, 21]);
    for (let i = 1; i < 6; i++) {
      const x = (i * w) / 6;
      B(x - 0.131, -0.508, first - 0.199, x + 0.132, 0.048, first + 8.499, stone);
    }
    for (const x of [1.892, 5.446, 9.111, 12.683, 16.315]) grille(x, x + 2.453, -0.032, 2.144, 3.067, ink);
  } else {
    office720(w, Math.round(w / 1.965), [1, 4, 11], [0, 2]);
    grille(0.413, Math.min(w - 0.246, 4.277), -0.021, 1.119, 2.421, ink);
  }
}
export function janiss(id, i, z, h, w) {
  if (id === 138456) {
    if (i === 13) {
      pita720(w);
      slab720(w, first, h);
    } else if (i === 14) south720(w, h);
    else if (i === 15) {
      podiumEnds(w, 0, podium, false);
      B(0, -0.032, podium, w, 0.075, h, calcite);
      for (let u = 2; u < w; u += 3.418) panel(u, u + 0.017, -0.04, podium, h, shadow);
    } else panel(0, w, 0, z - 0.018, h, cast);
  } else if (id === 138455 && i === 1) {
    pharmacy720(w);
    office720(w, 10, [3, 5, 8], [0, 2, 4, 7]);
  } else if (id === 138457 && i === 3) {
    clinic720(w);
    office720(w, 5, [1, 3], [2]);
  } else podiumEnds(w, z, h, id === 138455 && i === 2);
}
function loungeMark(x, y, z, r) {
  ellipse(x, y, z, r * 1.896, r * 2, brass, 22);
  ellipse(x, y - 0.008, z, r * 1.53, r * 1.67, paint.bronze, 22);
  ring(x, y - 0.016, z, r * 0.683, r * 0.712, lit.gold, r * 0.051, 20);
  const pt = (u, t) => v(x + u * r, y - 0.024, z + r * t);
  for (const k of [-1, 1]) {
    tri(pt(0, -0.478), pt(-k * 0.449, 0.394), pt(0, 0.143), lit.gold);
    tri(pt(0, 0.143), pt(-k * 0.148, 0.295), pt(0, 0.552), lit.gold);
  }
  panel(x - 0.456 * r, x + 0.456 * r, y - 0.029, z - 0.444 * r, z - 0.331 * r, lit.gold);
}
export function royalLounge(w) {
  B(0.103, -0.299, 3.151, w - 0.097, 0.011, 4.421, bronzed);
  B(0.077, -0.332, 4.338, w - 0.082, 0.157, 4.461, ink);
  const mid = w * 0.489;
  // D93 at 424.991s. The two serif words flank the emblem on one
  // centreline. Their widths are estimated from the adjacent cap heights.
  // Use the measured spans directly, avoiding the generic short-run clamp.
  const centre = 3.777;
  typeLine('ROYAL', mid - 2.158, -0.33, centre, 3.447, 0.686, lit.white, 4, 0.033);
  typeLine('LOUNGE', mid + 2.391, -0.33, centre, 3.915, 0.686, lit.white, 4, 0.033);
  rod(v(mid,-.297,centre),v(mid,-.343,centre),.251,paint.bronze,12);
  loungeMark(mid, -0.344, centre, 0.301);
  // Dark perimeter of the covered corner. The old leasing notice and
  // freestanding brass lamps are both absent in the two 2026 recordings.
  B(0.157, -1.399, 3.061, w - 0.106, 0.131, 3.177, ink);
  for (const x of [1.76, 4.973, 8.216]) B(x - 0.152, -1.151, 3.038, x + 0.15, -0.996, 3.089, glow);
  for (const x of [4.469, 8.343]) {
    B(x - 0.29, 1.089, 1.166, x + 0.28, 1.29, 2.926, paint.wine);
    B(x - 0.349, 1.108, 2.266, x + 0.328, 1.568, 2.514, glow);
  }
  // N14 1253s and D93 425s show the sign behind the projecting roof.
  // Preserve this occlusion. The window bar and seating are inferred.
  B(3.791,2.206,.62,6.639,2.371,2.852,cocoa);
  for(const z of [1.425,1.984]){
    B(3.822,1.952,z,6.576,2.237,z+.054,brass);
    B(3.867,2.017,z-.042,6.562,2.084,z,glow);
    const row=z<1.5?[[4.86,.351,paint.bottle],[5.483,.429,brass],[5.721,.349,paint.green],[6.15,.39,iron]]:[[4.091,.291,cream],[4.947,.406,brass],[5.258,.322,paint.bottle],[5.771,.365,cream]];
    for(const [u,t,m] of row){
      B(u,2.034,z+.053,u+.116,2.175,z+t-.097,m);
      B(u+.034,2.071,z+t-.102,u+.084,2.134,z+t,m);
    }
  }
  // A water pipe on the counter, a reconstruction based on the documented use.
  rod(v(5.442,.89,1.213),v(5.442,.89,1.329),.127,jade,7,.158);
  rod(v(5.442,.89,1.327),v(5.442,.89,1.529),.158,jade,7,.053);
  rod(v(5.442,.89,1.52),v(5.442,.89,1.856),.037,brass,6);
  rod(v(5.442,.89,1.795),v(5.442,.89,1.826),.138,brass,8);
  rod(v(5.442,.89,1.828),v(5.442,.89,1.935),.041,wall.rust,6,.086);
  rod(v(5.437,.871,1.584),v(5.232,.727,1.472),.019,ink,5);
  rod(v(5.232,.727,1.472),v(5.152,.759,1.233),.019,ink,5);
  B(6.998,1.531,.619,w-.182,2.286,1.086,paint.maroon);
  B(7.043,2.144,1.059,w-.234,2.318,1.779,paint.wine);
  for(const u of [7.46,9.211]){
    B(u-.052,1.281,.618,u+.052,1.392,1.329,iron);
    B(u-.315,1.137,1.313,u+.308,1.583,1.387,oak);
  }
  emitter(v(4.116, -0.439, 2.617), 6.89, 31, 0xffcf98, 2);
}
function pickets(x, y, u, t, h, round = false) {
  span([x, y], [u, t], (w) => {
    const n = Math.max(1, Math.round(w / 0.138));
    B(0, -0.077, 0.114, w, 0.075, 0.236, stone);
    for (const z of [0.29, h - 0.041]) B(0, -0.036, z, w, 0.037, z + 0.044, ink);
    for (let k = 0; k <= n; k++) {
      const s = (k * w) / n,
        end = k === 0 || k === n,
        q = end ? 0.041 : 0.018;
      B(s - q, -q, 0.219, s + q, q, h + (end ? 0.097 : 0), ink);
    }
    if (round) {
      B(0, -0.03, h - 0.34, w, 0.03, h - 0.301, ink);
      for (let k = 0; k < n - 1; k += 2) {
        const mid = ((k + 1) * w) / n;
        ring(mid, -0.03, h - 0.171, 0.115, 0.115, ink, 0.014, 10);
      }
    }
  });
  block(x - 0.051, y - 0.051, u + 0.051, t + 0.051);
}
function directory() {
  const x = 124.67,
    y = 478.881;
  B(x - 0.093, y - 0.116, 0.16, x + 0.097, y + 0.119, 4.783, bronzed);
  block(x - 0.128, y - 0.141, x + 0.125, y + 0.146);
  span([x + 0.69, y + 0.186], [x - 0.694, y + 0.186], (w) => {
    const c = w / 2;
    B(0.054, 0.003, 3.799, w - 0.053, 0.149, 4.276, iron);
    line('720', c, -0.023, 4.037, 0.857, 0.298, lit.white);
    const rows = [
      ['PITA LAND', 0.118, paint.red],
      ['The Copy Place', 0.109, cream],
      ['Monthly Parking', 0.106, cream],
      ['SPADINA HEALTH CENTRE', 0.074, cream],
      ['Spadina Bloor', 0.101, cream],
      ['ULTRASOUND X-RAY', 0.084, cream],
    ];
    for (const [k, [name, t, m]] of rows.entries()) {
      const z = 3.611 - k * 0.235;
      B(-0.052, 0.007, z, w + 0.05, 0.169, z + 0.228, bronzed);
      B(-0.052, -0.023, z, w + 0.05, 0.028, z + 0.013, iron);
      line(name, c, -0.027, z + 0.116, w - 0.033, t, m);
    }
  });
}
export function avenueCourts() {
  // West sidewalk, unobstructed from the rear of the patio to the curb.
  // Each rail is blocked in world space. The two straight passages into
  // the shops and one into 710 are intentionally much wider than a leaf.
  for (const y of [442.231, 455.147]) pickets(121.128, y, 126.15, y, 1.429);
  pickets(126.15, 442.231, 126.15, 446.772, 1.429);
  pickets(126.15, 450.337, 126.15, 455.147, 1.429);
  for (const y of [444.842, 447.038, 448.87, 450.34, 452.52]) {
    B(121.061, y, 0.189, 126.16, y + 0.015, 0.191, ash);
  }
  // Pita Land's low railing returns to the jamb beside the bright
  // vestibule. Keep the approach to each shop open on the main axis.
  pickets(124.318, 479.862, 124.318, 484.779, 1.283);
  pickets(124.318, 484.779, 120.344, 484.779, 1.283);
  pickets(124.318, 473.044, 124.318, 474.918, 1.283);
  directory();
  // Decorative iron panel and sign seen from the north at 1259s.
  pickets(124.717, 493.288, 124.717, 495.814, 1.392, true);
  pickets(124.717, 499.865, 124.717, 502.593, 1.392, true);
  pickets(124.717, 505.473, 124.717, 510.317, 1.392, true);
  pickets(124.717, 510.317, 117.064, 510.317, 1.392, true);
  span([124.677, 502.424], [122.893, 502.424], (w) => {
    B(0.051, -0.087, 0.181, 0.138, 0.092, 2.143, ink);
    B(w - 0.141, -0.082, 0.181, w - 0.053, 0.116, 2.157, ink);
    B(0, -0.101, 1.439, w, 0.118, 2.546, ink);
    loungeMark(w / 2, -0.117, 2.177, 0.285);
    line('ROYAL LOUNGE', w / 2, -0.137, 1.548, w - 0.154, 0.197, lit.white);
  });
  block(122.885, 502.315, 124.732, 502.529);
  // Hip-high dark cladding encloses the smaller covered dining section.
  B(120.217, 505.643, 0.163, 120.397, 510.251, 1.217, ink);
  block(120.22, 505.641, 120.392, 510.258);
  for (let i = 0; i < 8; i++)
    B(120.394, 505.651, 0.213 + i * 0.12, 120.417, 510.159, 0.244 + i * 0.12, bronzed);
  for (const y of [505.761, 510.148]) B(120.231, y - 0.081, 0.17, 120.401, y + 0.071, 3.177, ink);
  B(116.738, 505.671, 3.103, 120.462, 510.256, 3.235, ink);
  for (const x of [117.443, 118.722, 119.747])
    B(x - 0.065, 505.794, 3.056, x + 0.061, 510.149, 3.12, bronzed);
}
