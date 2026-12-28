// North range of the quadrangle. The winter elevation of the college,
// the quadrangle panorama and the 2022/25 orthos resolve six canted bays,
// five small triangular roof lights and unequal glazed stair halls. The
// west hall straddles a walk. The east one has steps and a pair of doors.
import {
  v,
  X,
  Y,
  Z,
  B,
  face,
  quad,
  rod,
  pole,
  place,
  M,
  elevation,
  stonework,
  opening,
  along,
  turn,
  ash,
  light,
  grey,
  dark,
  bed,
  lead,
  iron,
  bronze,
  copper,
  patina,
  oak,
  sides,
  lamp,
} from './stone.js';
import { hip } from './pitched.js';
import { chimney, drain, slatePlane } from './skyline.js';
import { glazing, upperPane } from '../interiors.js';
import { tri } from '../botany.js';
import { base, northStair, northTreads } from '../../../../simulation/campus/trinity.js';
const start = 692.38,
  end = 713.251;
const width = (end - start) / 6;
const eaves = 12.408,
  ridge = 17.963,
  depth = 13.893;
const mint = new M(0x679087, 0.417);
const clay = new M(0x807978, 0.0212);
const metal = new M(0x242530, 0.39);
const wood = new M(0x886041, 0.0218);
const glass = () => glazing(upperPane);

function shoulder(u, w) {
  // Half-hipped cap with two bevelled cheeks over a tall pair of lights.
  const l = 0.762,
    r = 1.36,
    d = 0.735;
  const lo = 12.223,
    hi = 13.487,
    peak = 13.797;
  const v0 = v(0, 0.919, peak);
  const a = v(-l, 0, hi),
    b = v(l, 0, hi);
  tri(a, b, v0, mint);
  rod(a, b, 0.062, bed, 5);
  rod(a.add(Z.scale(0.041)), b.add(Z.scale(0.041)), 0.042, patina, 5);
  for (const s of sides) {
    const L = v(s * l, 0, hi),
      R = v(s * r, d, lo);
    const q = v(s * 0.866, 2.332, eaves + (2.041 * (ridge - eaves)) / (depth / 2));
    const foot = v(s * r, 2.332, q.z);
    slatePlane(L, R, q, v0, patina);
    slatePlane(R, foot, q, q, patina);
    rod(L, R, 0.099, ash, 5);
    rod(L.add(Z.scale(0.088)), R.add(Z.scale(0.093)), 0.033, patina, 5);
    rod(L, v0, 0.024, patina, 6);
    rod(q, v0, 0.027, mint, 5);
    // Each sloping stone cheek continues the bedding on the front face.
    const A = s < 0 ? R : L,
      D = s < 0 ? L : R;
    along(A.x, A.y, D.x, D.y, (len) => {
      stonework(0, len, 0.101, lo, w * 17 + (s + 1) / 2, [], true, 0.234);
      for (let j = 0; j < 6; j++) {
        const t = j / 6,
          p = (j + 1) / 6;
        const x0 = s > 0 ? 0 : len * t,
          x1 = s > 0 ? len * (1 - t) : len;
        const y0 = s > 0 ? 0 : len * p,
          y1 = s > 0 ? len * (1 - p) : len;
        const h = lo + t * (hi - lo),
          k = lo + p * (hi - lo);
        quad(
          v(x0, -0.023, h),
          v(x1, -0.023, h),
          v(y1, -0.023, k - 0.002),
          v(y0, -0.023, k - 0.002),
          j % 2 ? grey : bed,
        );
      }
      B(0, -0.071, 0.331, len, 0.061, 0.454, bed);
      B(0, -0.061, 1.155, len, 0.061, 1.246, ash);
    });
    const A0 = s > 0 ? r : -width / 2,
      B0 = s > 0 ? width / 2 : -r;
    place(v(0, d), X, () => stonework(A0, B0, 0.079, 12.541, 211 + w, [], true, 0.295));
  }
  slatePlane(
    v0,
    v(-0.866, 2.332, eaves + (2.041 * (ridge - eaves)) / (depth / 2)),
    v(0.866, 2.332, eaves + (2.041 * (ridge - eaves)) / (depth / 2)),
  );
  if (u === 0 || u === 5) {
    // A dark terminal is visible on the end cappings.
    pole(0, 0.213, 13.471, 13.64, 0.155, patina, 8);
    turn(0, 0.213, 13.632, 13.849, 0.109, 0.056, iron, 7);
    turn(0, 0.213, 13.842, 14.123, 0.054, 0.119, metal, 7);
    turn(0, 0.213, 14.085, 14.416, 0.108, 0.024, iron, 7);
    for (const s of sides) rod(v(0, 0.213, 13.952), v(s * 0.161, 0.217, 14.219), 0.039, metal, 5);
  }
}

function roofTriangle(x) {
  const d = 2.438,
    h = eaves + ((d - 0.319) * (ridge - eaves)) / (depth / 2);
  const a = v(x - 0.719, d, h),
    b = v(x + 0.719, d, h),
    c = v(x, d, h + 0.819);
  tri(a, b, c, iron);
  const back = v(x, 3.593, h + 0.784);
  for (const t of [a, b]) {
    rod(t, c, 0.067, ash, 5);
    rod(t.add(Y.scale(-0.047)), c.add(Y.scale(-0.047)), 0.039, light, 5);
    slatePlane(t, c, back, back, patina);
  }
  rod(a, b, 0.056, light, 5);
  rod(c, back, 0.044, mint, 5);
  for (let j = 0; j < 5; j++) {
    const h0 = h + 0.094 + j * 0.124;
    const r = 0.521 - 0.098 * j;
    B(x - r, d - 0.041, h0, x + r, d + 0.037, h0 + 0.051, lead);
  }
}
function run(back) {
  const seed = back ? 6341 : 6382;
  for (let i = 0; i < 6; i++) {
    place(v((i + 0.5) * width, 0), X, () => {
      const lights = [
        opening(0, 0.625, 1.679, 3.592),
        opening(0, 0.628, 5.315, 7.16),
        opening(0, 0.628, 8.975, 10.958),
      ];
      for (const o of lights) {
        if (o.z > 5 && (seed + i + Math.round(o.z)) % 5 === 0) o.casement = i % 2 ? 0 : 1;
      }
      elevation(-0.762, 0.762, 0.086, 13.491, seed + i, lights);
      shoulder(i, seed + i);
      for (const z of [0.33, 1.156]) B(-0.79, -0.083, z, 0.79, 0.082, z + 0.107, z > 1 ? ash : bed);
    });
    if (i) roofTriangle(i * width);
    if (i === 1 || i === 5) drain(i * width, 0.736, 12.46);
  }
}

function stairWindow(n, west) {
  const r = west ? 1.753 : 2.097,
    low = 4.445,
    h = 12.195;
  const dx = (2 * r) / n,
    dz = (h - low) / 4;
  // A masonry opening, subdivided by real mullions and transoms.
  // The landing edges are behind the screen, not attached to the glass.
  for (let i = 0; i <= n; i++) {
    const x = -r + i * dx;
    B(x - 0.052, -0.157, low, x + 0.052, 0.228, h, ash);
    B(x - 0.026, -0.192, low, x + 0.026, -0.147, h, light);
  }
  for (let j = 0; j <= 4; j++) {
    const z = low + j * dz;
    B(-r - 0.113, -0.137, z - 0.066, r + 0.113, 0.224, z + 0.088, ash);
    B(-r - 0.131, -0.197, z - 0.04, r + 0.131, -0.024, z + 0.008, light);
    if (j === 4) continue;
    const tone = new M(j % 2 === 0 ? 0x7e8f96 : 0x96a4a9, (west && j === 2) || (!west && j === 1) ? 0.37918 : 0.18);
    B(-r - 0.182, 2.693, z, r + 0.182, 2.981, z + dz, tone);
    B(-r - 0.164, 0.47, z - 0.141, r + 0.164, 2.841, z + 0.062, bed);
    for (let i = 0; i < n; i++) {
      const x = -r + dx * i,
        a = x + 0.09,
        b = x + dx - 0.09;
      const open = (i + 3 * j + n) % 8 === 0;
      if (!open) face(v(a, 0.085, z + 0.111), X.scale(b - a), Z.scale(dz - 0.208), glass());
      for (const k of [a, b]) B(k - 0.026, -0.041, z + 0.071, k + 0.026, 0.161, z + dz - 0.033, bronze);
      for (const k of [z + 0.111, z + dz - 0.097]) B(a, -0.042, k - 0.023, b, 0.145, k + 0.023, bronze);
      if (open) {
        const y = (b - a) * 0.353;
        const A = v(a, 0.037, z + 0.129),
          D = v(a + Math.sqrt((b - a) ** 2 - (y + 0.037) ** 2), -y, z + 0.129),
          t = Z.scale(dz - 0.247);
        quad(A, D, D.add(t), A.add(t), glass());
        // Projecting casement stays, hinges and the little diagonal catch.
        rod(v(b - 0.184, 0.024, z + 0.114), D, 0.012, bronze, 5);
        for (const q of [0.032, dz - 0.361]) pole(a, 0.038, z + q, z + q + 0.183, 0.027, bronze, 6);
        rod(D.add(v(0.033, 0, 0.612)), D.add(v(0.074, 0.059, 0.732)), 0.014, bronze, 5);
        for (const p of [A, D]) rod(p, p.add(t), 0.023, light, 4);
        for (const f of [v(), t]) rod(A.add(f), D.add(f), 0.022, ash, 5);
      }
    }
    // A short returning flight behind each landing.
    const sign = j % 2 ? -1 : 1;
    for (let k = 0; k < 11; k++) {
      const x = sign * (k - 5) * 0.271,
        y = 1.691;
      B(x - 0.142, y, z + (dz * k) / 11 - 0.108, x + 0.142, y + 0.841, z + (dz * k) / 11, clay);
      if (k % 2 === 0) pole(x, y - 0.017, z + (dz * k) / 11, z + (dz * k) / 11 + 0.978, 0.026, bronze, 6);
    }
    rod(v(-1.355 * sign, 1.674, z + 0.947), v(1.355 * sign, 1.674, z + 0.947 + (dz * 10) / 11), 0.039, wood, 6);
    B(-0.423, 0.777, z + dz - 0.199, 0.421, 0.966, z + dz - 0.144, lamp);
  }
  for (const s of sides) {
    B(s * (r + 0.049), -0.04, low, s * (r + 0.169), 2.821, h, ash);
    B(s * (r + 0.066), -0.201, low - 0.236, s * (r + 0.213), 0.276, h + 0.104, light);
  }
  B(-r - 0.203, 0.016, h - 0.009, r + 0.203, 2.92, h + 0.284, bed);
  B(-r - 0.211, -0.173, h + 0.001, r + 0.211, 0.921, h + 0.269, ash);
  B(-r - 0.216, -0.248, h + 0.24, r + 0.216, 0.723, h + 0.33, light);
  B(-r - 0.245, -0.251, h + 0.293, r + 0.245, 1.221, h + 0.409, patina);
  doorLantern(0, -0.357, 5.327);
}
function doorLantern(x, y, z) {
  B(x - 0.032, y - 0.077, z + 0.21, x + 0.032, y + 0.378, z + 0.289, iron);
  pole(x, y, z - 0.42, z + 0.286, 0.198, iron, 6);
  for (let i = 0; i < 6; i++) {
    const f = (a) => v(x + 0.21 * Math.cos(a), y + 0.21 * Math.sin(a), z - 0.349);
    const a = f((i * Math.PI) / 3),
      b = f(((i + 1) * Math.PI) / 3),
      t = Z.scale(0.53);
    quad(a, b, b.add(t), a.add(t), lamp);
    rod(a, b, 0.025, iron, 5);
    rod(a, a.add(t), 0.024, iron, 4);
  }
  turn(x, y, z + 0.183, z + 0.367, 0.287, 0.077, iron, 6);
  turn(x, y, z - 0.553, z - 0.376, 0.066, 0.235, iron, 6);
}
function stairHall(west) {
  const r = west ? 1.753 : 2.097;
  const l = west ? -2.16 : start + width * 6 - northStair.x;
  const b = west ? 2.163 : 718.493 - northStair.x;
  const z = west ? 4.509 : 0.078;
  stonework(l, -r - 0.053, z, 12.751, west ? 635 : 366);
  stonework(r + 0.053, b, z, 12.751, west ? 634 : 368);
  stairWindow(west ? 4 : 5, west);
  B(-r - 0.094, -0.136, 4.127, r + 0.094, 2.973, 4.436, bed);
  B(-r - 0.205, -0.196, 4.313, r + 0.205, 1.317, 4.486, ash);
  B(-r - 0.194, -0.225, 4.286, r + 0.194, 0.826, 4.356, light);
  for (const s of sides) {
    const x = s * (r - 0.116);
    B(x - 0.08, -0.077, z > 3 ? 0.121 : z, x + 0.08, 0.111, 4.318, ash);
    for (const h of [0.364, 3.984]) B(x - 0.101, -0.119, h, x + 0.101, 0.123, h + 0.124, light);
  }
  if (west) return;
  const landing = base + northTreads.length * northStair.rise;
  B(-r, 0, 0.061, r, 0.816, landing, bed);
  B(-r, -0.015, landing - 0.068, r, 0.839, landing, light);
  B(-r, 0.836, landing, r, 1.131, 4.225, dark);
  for (const s of sides) {
    B(s * (r - 0.142), -0.052, 0.148, s * (r + 0.164), 0.866, 4.157, ash);
    B(s * 1.451, 0.051, landing, s * (r - 0.111), 0.821, 4.169, bed);
    const a = 0.018 * s,
      b = 1.426 * s;
    B(a, 0.182, landing, b, 0.387, 4.162, oak);
    for (const x of [0.091, 1.339]) B((x - 0.073) * s, 0.124, landing + 0.054, (x + 0.073) * s, 0.204, 4.062, wood);
    for (const z of [1.199, 1.612, 2.278, 2.935, 3.574, 3.996])
      B(0.104 * s, 0.122, z, 1.362 * s, 0.249, z + 0.088, wood);
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 3; i++) {
        const x = (0.216 + i * 0.352) * s,
          y = 1.773 + j * 0.652;
        B(x, 0.149, y, x + s * 0.313, 0.187, y + 0.443, bronze);
        B(x + 0.016 * s, 0.137, y + 0.023, x + 0.292 * s, 0.169, y + 0.425, lead);
      }
    const x = 0.167 * s;
    pole(x, 0.089, landing + 0.858, landing + 1.312, 0.024, wood, 7);
    for (const z of [landing + 0.889, landing + 1.288]) rod(v(x, 0.081, z), v(x, 0.183, z), 0.027, bronze, 6);
  }
  B(-r, -0.138, 4.081, r, 0.814, 4.236, dark);
}

// Surveyed axis. Preserve the stairs at the centre of the north walk.
// Terminate the raised west stair above the open covered passage.
export function courtStairs() {
  place(v(690.217, 342.907), X, () => stairHall(true));
  place(v(northStair.x, northStair.door), X, () => stairHall(false));
}
function link(x, w) {
  hip(x, 350.039, X, w, 14.113, 12.632, 16.541, 0);
  for (const s of sides) {
    const u = x + s * (w / 2 - 0.079);
    for (const d of sides) {
      const a = v(u, 350.039 + d * 7.109, 12.569),
        b = v(u, 350.039, 16.674);
      rod(a, b, 0.124, ash, 6);
      rod(a.add(Z.scale(0.092)), b.add(Z.scale(0.092)), 0.056, lead, 4);
    }
  }
}

function vent() {
  // Small copper ridge ventilator over the centre six rooms.
  place(v(702.861, 350.013, ridge), X, () => {
    pole(0, 0, -0.392, 0.143, 0.487, patina, 8);
    pole(0, 0, 0.098, 0.188, 0.526, copper, 8);
    pole(0, 0, 0.177, 0.814, 0.326, iron, 8);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      pole(0.39 * Math.cos(a), 0.39 * Math.sin(a), 0.142, 0.857, 0.051, mint, 5);
    }
    for (let j = 0; j < 4; j++) turn(0, 0, 0.224 + j * 0.138, 0.316 + j * 0.138, 0.398, 0.347, patina, 8);
    turn(0, 0, 0.795, 1.161, 0.537, 0.089, copper, 8);
    turn(0, 0, 1.095, 1.509, 0.085, 0.026, patina, 7);
  });
}

export function northRange() {
  // The top of the copper sill follows the two shoulders. Wing roofs
  // drop below the main ridge over the stairs, as in the quad panorama.
  hip((start + end) / 2, 350.013, X, end - start + 0.12, depth, eaves, ridge, 0);
  place(v(start, 342.748), X, () => run(false));
  place(v(end, 357.278), X.scale(-1), () => run(true));
  // Returns either side of the inset roof. Both sides remain visible
  // from above the shoulders of the two projecting staircase halls.
  for (const s of sides) {
    const x = s < 0 ? start : end;
    for (const y of [343.067, 356.961]) B(x - 0.072, y - 0.278, 0.103, x + 0.072, y + 0.282, 12.567, grey);
  }
  link(690.217, 4.629);
  link(715.831, 5.339);
  hip(
    676.914,
    350.011,
    X,
    22.694,
    13.639,
    12.666,
    17.226,
    0,
    [],
    [669.477, 672.833, 676.096, 679.427, 682.627, 685.986],
  );
  hip(
    732.762,
    350.013,
    X,
    28.861,
    14.43,
    12.721,
    17.446,
    0,
    [720.828, 724.801, 728.763],
    [721.021, 724.698, 728.482, 736.144, 739.759, 743.402],
  );
  // Split ridges leave the outer flues above the roof and the little
  // centre ventilator silhouetted against the northern garden.
  vent();
  for (const [x, y] of [
    [738.068, 344.179],
    [730.693, 346.791],
  ]) {
    const h = (u, t) =>
      Math.max(
        17.446 - (Math.abs(t - 350.013) * 4.725) / 7.215,
        12.774 + Math.min(1 - Math.abs(u - 737.632) / 7.113, (351.408 - t) / 5.641) * 4.475,
      );
    chimney(x, y, x < 735 ? 18.374 : 18.619, h);
  }
}
