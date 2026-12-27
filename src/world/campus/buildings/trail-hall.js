import { group, M, scene } from '../../../engine/geometry/context.js';
import { housesTone } from './house-joinery.js';
import { V } from '../../../engine/geometry/math.js';
import { place, emitter } from './design.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { pole, PI, B, quad, rod, face } from '../core/geometry.js';
import { quarryLead } from './trail-stone.js';
import { hallForecourt, hallJunction } from './trail-hall-junction.js';
import { escutcheon } from './trail-hall-carving.js';
import { hallRoof } from './trail-hall-roof.js';
import { polar } from './botany.js';
import {
  ionicColumn,
  rotundaDoor,
  hallSash,
  sashSurround,
  bronzeLantern,
  limestone,
  highlight,
  shade,
  granite,
  bronze,
  light,
  reflected,
} from './trail-hall-portico.js';

const center = new V(590.22, -189.55);
const buff = new M(0xa59880, 0.0215);
const aged = new M(0x998a73, 0.0215);
const stone = new M(0xa69887, 0.0212);
const dark = new M(0x453d35, 0.215);
const atticBrick = new M(0x897d6d, 0.0215);
const soffit = new M(0x685a4d, 0.0212);
const coffer = new M(0x8c806e, 0.0212);
const turn = PI / 2;
const first = 0.216,
  last = turn - first;
const axis = (i) => 0.285 + i * 0.20016;
const bay = (i) => axis(i + 0.5);
const point = (a, r, z) => new V(r * Math.sin(a), -r * Math.cos(a), z);

// A continuous sweep of a rectangular moulding, including its two end
// returns. The same angular breaks are used for all courses of the steps.
function course(low, high, inner, outer, m, from = first, to = last, count = 26, top = m) {
  const lift = Z.scale(high - low);
  let a = point(from, inner, low),
    b = point(from, outer, low);
  quad(a, b, b.add(lift), a.add(lift), m);
  for (let i = 1; i <= count; i++) {
    const t = from + ((to - from) * i) / count;
    const c = point(t, outer, low),
      d = point(t, inner, low);
    quad(b, c, c.add(lift), b.add(lift), m);
    quad(b.add(lift), c.add(lift), d.add(lift), a.add(lift), top);
    quad(a, d, c, b, m);
    quad(a, a.add(lift), d.add(lift), d, m);
    a = d;
    b = c;
  }
  quad(b, a, a.add(lift), b.add(lift), m);
}

function arcSkin(from, to, r, low, high, m) {
  const count = Math.max(1, Math.ceil((to - from) / 0.05));
  const h = Z.scale(high - low);
  for (let j = 0; j < count; j++) {
    const a = point(from + ((to - from) * j) / count, r, low);
    const b = point(from + ((to - from) * (j + 1)) / count, r, low);
    quad(a, b, b.add(h), a.add(h), m);
  }
}

function stairs() {
  // Five 128 mm risers. The tread joints radiate from the hall's centre
  // while the tread outer edges share the analytic walking surface.
  // The surveyed paver and lawn polygons do not meet at every facet.
  // A recessed apron comes out below the first nosing and spans the seam.
  course(0.052, 0.174, 26.677, 27.527, granite);
  course(0.049, 0.17, 27.488, 27.772, shade);
  course(0.143, 0.677, 19.826, 25.488, granite);
  for (let i = 0; i < 5; i++) {
    const top = 0.294 + i * 0.128;
    const r = 26.84 - i * 0.327;
    const back = i === 4 ? 19.826 : r - 0.374;
    course(top - 0.131, top, back, r, i % 2 ? new M(0x756e68, 0.0214) : granite);
    course(top - 0.049, top + 0.001, r - 0.043, r + 0.027, shade);
    course(top - 0.064, top - 0.051, r - 0.022, r + 0.003, dark);
    for (let j = 1; j < 24; j++) {
      const a = first + ((last - first) * j) / 24;
      const p = point(a, r + 0.033, top + 0.003);
      const w = polar(a).scale(0.012);
      face(
        p,
        w,
        polar(a)
          .cross(Z)
          .scale(back - r - 0.039),
        dark,
      );
      face(p, w, Z.scale(-0.121), dark);
    }
  }
  for (const r of [21.842, 23.362, 24.964]) course(0.803, 0.809, r, r + 0.013, shade);
}

// In the portico the upper courses are sheltered behind a five-metre
// overhang. Blend their colour continuously into the stained soffit.
function shadedBrick(make) {
  const from = scene.v.length;
  make();
  for (let i = from; i < scene.v.length; ++i) {
    const v = scene.v[i];
    const height = (v.p.z - 3.196) / (12.85 - 3.196);
    v.rgb = housesTone(buff.col, 0.992 - 0.404 * height);
  }
}

// On the curved face each of the five bays has one small sash. The wider
// paired lights sit on the flanking, flat walls inside the portico.
function upperWall(portico, sector) {
  const radius = 20.23;
  if (!portico) return;
  const wall = (a, b, z, h) => shadedBrick(() => arcSkin(a, b, radius, z, h, buff));
  let a = 0;
  for (let i = 0; i < 5; i++) {
    const r = 0.524;
    const t = bay(i),
      w = Math.asin(r / radius);
    const low = 7.069,
      high = 9.182;
    wall(a, t - w, 3.437, 11.358);
    wall(t - w, t + w, 3.437, low);
    wall(t - w, t + w, high, 11.358);
    place(point(t, radius * Math.cos(w), 0), polar(t), () => {
      sashSurround(r, low, high);
      hallSash(0, r, low, high, (sector === 1 && i === 3) || (sector === 0 && i === 2));
    });
    a = t + w;
  }
  wall(a, turn, 3.196, 11.358);
}

function attic() {
  let start = 0;
  for (let i = 0; i < 6; i++) {
    const a = turn / 2 + (i - 2.5) * 0.164;
    const w = Math.asin(0.492 / 20.23);
    arcSkin(start, a - w, 20.23, 15.28, 18.71, atticBrick);
    arcSkin(a - w, a + w, 20.23, 15.28, 16.291, atticBrick);
    arcSkin(a - w, a + w, 20.23, 17.373, 18.71, atticBrick);
    start = a + w;
    place(point(a, 20.225, 16.832), polar(a), () => {
      escutcheon(true);
      for (const s of [-1, 1]) {
        B(s * 1.079, -0.061, -0.955, s * 1.135, 0.084, 0.955, aged);
        B(-1.144, -0.067, s * 0.952, 1.144, 0.102, s * 1.023, aged);
      }
    });
    if (i < 5)
      place(point(a + 0.082, 20.216, 0), polar(a + 0.082), () => {
        B(-0.318, -0.177, 15.272, 0.318, 0.132, 18.503, atticBrick);
        B(-0.383, -0.212, 18.289, 0.383, 0.046, 18.502, stone);
        B(-0.412, -0.256, 18.501, 0.412, 0.099, 18.661, highlight);
        B(-0.397, -0.205, 15.198, 0.397, 0.094, 15.411, stone);
      });
  }
  arcSkin(start, turn, 20.23, 15.28, 18.71, atticBrick);
}

// The wings have angular corner quoins above a pink-buff rusticated plinth.
// Return doors face each other across the loggia. The small exterior light
// on the west side of the south wing has no door under it.
function apseReturn(side, sector) {
  const loggia = (side === 1 && sector !== 2) || (side === -1 && sector !== 0);
  const small = side === -1 && sector === 0;
  const r = small ? 0.531 : 1.019;
  const low = 7.017,
    high = 9.215;
  place(new V(side * 5.823, -22.174), Y.scale(side), () => {
    const a = side === 1 ? -2.866 : -4.127;
    const b = side === 1 ? 4.127 : 2.866;
    const wall = (l, u, z, h) => {
      if (!loggia || z >= 12.85) return B(l, 0, z, u, 0.81, h, buff);
      shadedBrick(() => B(l, 0, z, u, 0.81, Math.min(12.85, h), buff));
      if (h > 12.85) B(l, 0, 12.85, u, 0.81, h, buff);
    };
    if (loggia || small) {
      wall(a, -r, 0.01, 19.222);
      wall(r, b, 0.01, 19.222);
      // The two return doors have a light in each leaf. Cut out the
      // opening to the depth of the reveal before seating the oak pair.
      wall(-r, r, loggia ? 3.472 : 0.01, low);
      wall(-r, r, high, 19.222);
      sashSurround(r, low, high);
      if (loggia) {
        for (const s of [-1, 1]) hallSash(0.519 * s, 0.478, low, high, s === 1, 4);
        B(-0.057, -0.061, low, 0.057, 0.528, high, highlight);
        rotundaDoor(side === 1 ? 0 : 4);
      } else hallSash(0, r, low, high, false);
    } else wall(a, b, 0.01, 19.222);
    for (const [z, h, d, paint] of podium) {
      const u = loggia && z < 3.743 ? 1.073 : 0;
      B(a - 0.006, -d, z, -u, 0.331, h, paint);
      B(u, -d, z, b + 0.006, 0.331, h, paint);
    }
    if (small) {
      B(1.51, -0.068, 7.621, 1.645, 0.047, 7.832, bronze);
      rod(new V(1.574, 0, 7.705), new V(1.574, -0.291, 7.705), 0.034, bronze, 6);
      B(1.401, -0.362, 7.68, 1.748, -0.272, 7.795, bronze);
      B(1.43, -0.361, 7.65, 1.705, -0.274, 7.682, light);
    }
  });
}

const redStone = new M(0xafa08e, 0.0212);
const russet = new M(0xa49483, 0.0212);
const podium = [
  [0.051, 1.062, 0.083, stone],
  [1.018, 1.187, 0.171, shade],
  [1.168, 1.343, 0.144, limestone],
  [1.329, 2.059, 0.088, russet],
  [2.053, 2.126, 0.033, shade],
  [2.121, 2.839, 0.088, redStone],
  [2.833, 2.907, 0.033, shade],
  [2.901, 3.616, 0.088, russet],
  [3.611, 3.683, 0.033, shade],
  [3.679, 4.393, 0.088, redStone],
  [4.378, 4.551, 0.154, shade],
  [4.547, 4.698, 0.237, limestone],
  [4.695, 4.753, 0.243, shade],
];
const fascia = [
  [12.821, 13.011, 0.151, shade],
  [13.009, 13.152, 0.228, limestone],
  [13.151, 13.211, 0.307, highlight],
  [13.21, 13.329, 0.231, shade],
  [13.326, 14.038, 0.188, stone],
  [14.036, 14.184, 0.305, limestone],
  [14.181, 14.259, 0.411, shade],
  [14.256, 14.433, 0.583, limestone],
  [14.432, 14.598, 0.623, shade],
  [14.597, 14.773, 0.738, highlight],
  [14.766, 14.833, 0.729, limestone],
];

// On the rounded returns the beds are horizontal but the perpendicular
// joints are radial. Each block has a slightly bevelled arris. Keep a
// recessed, continuous backing for the gaps between neighbouring stones.
function apseStones(radius, sector) {
  let row = 0;
  for (const [z, h, d, paint] of podium) {
    if (h - z < 0.52) {
      course(z, h, radius - 0.45, radius + d, paint, -turn, turn, 48);
      continue;
    }
    const r = radius + d;
    course(z, h, radius - 0.45, r - 0.042, shade, -turn, turn, 48);
    const offset = row % 2 ? 0.5 : 0;
    const count = row === 0 ? 12 : 10;
    for (let i = 0; i < count + offset; ++i) {
      const seed = row * 7.11 + sector + i * 1.453;
      const mat = new M(housesTone(row ? 0xb29a81 : 0x95806e, 0.993 + 0.046 * Math.sin(seed)), 0.0212);
      const lo = (Math.max(0, i - offset) * PI) / count - turn + 0.0011;
      const hi = (Math.min(count, i + 1 - offset) * PI) / count - turn - 0.0011;
      const bottom = z + 0.007,
        top = h - 0.008;
      const levels = [
        [r - 0.038, bottom],
        [r, bottom + 0.031],
        [r, top - 0.026],
        [r - 0.029, top],
      ];
      for (let k = 0; k < 5; ++k) {
        const a = lo + ((hi - lo) * k) / 5;
        const b = lo + ((hi - lo) * (k + 1)) / 5;
        for (let j = 0; j < 3; ++j) {
          const [r0, z0] = levels[j],
            [r1, z1] = levels[j + 1];
          quad(point(a, r0, z0), point(b, r0, z0), point(b, r1, z1), point(a, r1, z1), j === 0 ? shade : mat);
        }
      }
      for (const t of [lo, hi]) {
        const a = point(t, r - 0.053, bottom),
          b = point(t, r, bottom + 0.031);
        const q = [a, b, point(t, r, top - 0.026), point(t, r - 0.053, top)];
        quad(...(t === lo ? q : q.reverse()), shade);
      }
    }
    row++;
  }
}

// Narrow semicircular projection. Only the masonry outside the apertures
// follows the full radius, allowing a true recess behind the glazing bars.
function apseBay(sector) {
  const radius = 4.418;
  const width = 1.043;
  const w = Math.asin(width / radius);
  const chord = radius * Math.cos(w);
  const mid = 4.747,
    top = 12.91;
  const curve = (z, h, r, m) => course(z, h, radius - 0.45, r, m, -turn, turn, 36);
  pole(0, 0, 0.032, top, radius - 0.837, shade, 48);
  apseStones(radius, sector);
  // Solid footing under the curved shell, plus a flat, lead-covered cap.
  pole(0, 0, -0.12, 4.412, radius, stone, 48);
  const exposed = new M(0xb39a76, 0.0215);
  for (const [a, b] of [
    [-turn, -w],
    [w, turn],
  ]) {
    const first = scene.v.length;
    arcSkin(a, b, radius, mid, top, exposed);
    for (let k = first; k < scene.v.length; ++k) {
      const v = scene.v[k];
      const streak = Math.sin(v.p.x * 11.23 + sector) * 0.026;
      v.rgb = housesTone(exposed.col, (v.p.z > 12 ? 0.78 : 1) + streak);
    }
  }
  for (const [a, b] of [
    [mid, 5.021],
    [8.506, 9.989],
    [11.438, top],
  ])
    arcSkin(-w, w, radius, a, b, exposed);
  for (const [z, h, d, paint] of fascia) {
    const start = scene.v.length;
    curve(z, h, radius + d, paint);
    if (z > 14.04) continue;
    for (let k = start; k < scene.v.length; ++k) {
      const v = scene.v[k];
      const a = Math.atan2(v.p.x, -v.p.y);
      const stain = Math.pow(Math.max(0, Math.cos(9 * a + sector) * Math.cos(17 * a)), 2);
      v.rgb = housesTone(v.rgb, 0.919 - stain * 0.28);
    }
  }
  pole(0, 0, 12.825, 16.213, radius - 0.132, aged, 48);
  for (const [z, h, r, paint] of [
    [14.833, 14.939, 4.437, quarryLead],
    [15.998, 16.149, 4.435, shade],
    [16.146, 16.315, 4.607, highlight],
    [16.303, 16.363, 4.586, quarryLead],
  ])
    pole(0, 0, z, h, r, paint, 48);
  place(new V(0, -chord), X, () => {
    for (const [start, end, rows] of [
      [5.021, 8.506, 7],
      [9.989, 11.438, 3],
    ]) {
      for (const s of [-1, 1]) hallSash(s * 0.541, 0.479, start, end, sector === 2, rows, 0.103, rows === 7 ? 2 : 3);
      B(-0.072, -0.055, start, 0.072, 0.611, end, limestone);
      sashSurround(width, start, end);
    }
    B(-1.046, -0.079, 7.45, 1.046, 0.183, 7.573, limestone);
    B(-1.099, -0.113, 7.543, 1.099, 0.052, 7.581, highlight);
    for (const s of [-1, 1]) {
      const x = 1.243 * s;
      B(1.093 * s, -0.121, 4.831, 1.456 * s, 0.392, 11.599, stone);
      B(1.152 * s, -0.157, 4.886, 1.212 * s, 0.135, 11.651, highlight);
      for (const z of [5.842, 6.923, 7.983, 10.697]) B(1.215 * s, -0.129, z, 1.463 * s, -0.082, z + 0.021, shade);
      for (const z of [4.443, 9.091]) {
        B(x - 0.15, -0.265, z, x + 0.15, 0.139, z + 0.253, shade);
        B(x - 0.173, -0.311, z + 0.159, x + 0.173, 0.115, z + 0.302, limestone);
      }
    }
    B(-1.562, -0.323, 4.739, 1.562, 0.314, 4.947, limestone);
    B(-1.594, -0.366, 4.911, 1.594, 0.286, 5.016, highlight);
    // Both lower sill brackets and the short upper pair are visible
    // below the shadow line of the projecting drip (ERA pp. 100–101).
    for (const s of [-1, 1]) {
      for (const z of [4.694, 9.318]) {
        const x = s * 1.121;
        B(x - 0.188, -0.212, z - 0.223, x + 0.188, 0.182, z + 0.016, shade);
        B(x - 0.156, -0.254, z - 0.185, x + 0.156, 0.211, z + 0.009, stone);
        B(x - 0.211, -0.331, z - 0.037, x + 0.211, 0.183, z + 0.084, limestone);
      }
      B(s * 1.376, -0.193, 11.438, s * 1.529, 0.044, 11.647, stone);
      B(s * 1.214, -0.219, 11.661, s * 1.512, 0.013, 11.739, shade);
    }
    B(-1.369, -0.156, 8.647, 1.369, 0.196, 9.195, stone);
    B(-1.216, -0.183, 8.769, 1.216, 0.134, 9.137, limestone);
    B(-1.483, -0.248, 9.195, 1.483, 0.238, 9.388, shade);
    B(-1.613, -0.371, 9.344, 1.613, 0.176, 9.551, limestone);
    B(-1.639, -0.423, 9.508, 1.639, 0.246, 9.615, highlight);
    B(-1.448, -0.163, 9.613, 1.448, 0.299, 9.963, stone);
    B(-1.488, -0.194, 11.537, 1.488, 0.294, 11.761, limestone);
    B(-1.537, -0.257, 11.738, 1.537, 0.316, 11.813, highlight);
  });
  if (sector === 0)
    for (const s of [-1, 1])
      place(point(0.941 * s, radius, 0), polar(0.941 * s), () => {
        rod(new V(0, 0.032, 6.527), new V(0, -0.379, 6.44), 0.087, bronze, 8);
        rod(new V(0, -0.361, 6.455), new V(0, -0.516, 6.409), 0.128, bronze, 12, 0.172);
        rod(new V(0, -0.516, 6.407), new V(0, -0.524, 6.398), 0.143, reflected, 12);
      });
}

function apse(sector) {
  B(-5.093, -25.04, 0.021, 5.093, -18.047, 19.201, buff);
  for (const s of [-1, 1]) apseReturn(s, sector);
  for (const [z, h, d, paint] of [...podium, ...fascia]) {
    B(-5.823 - d, -25.04 - d, z, 5.823 + d, -24.116, h, paint);
    if (z > 12) B(-5.823 - d, -24.116, z, 5.823 + d, -17.841, h, paint);
  }
  for (const s of [-1, 1]) {
    const x = s * 5.219;
    for (let j = 0; j < 13; j++) {
      const z = 4.806 + 0.611 * j;
      const tone = j % 4 ? buff : aged;
      const length = j % 2 ? 1.223 : 0.879;
      B(s * (5.921 - length), -25.196, z, s * 5.921, -24.908, z + 0.573, tone);
      B(s * 5.789, -24.91, z, s * 5.921, -25.04 + 2.083 - length, z + 0.573, tone);
    }
    B(x - 0.621, -25.377, 12.692, x + 0.621, -24.898, 12.908, limestone);
    place(new V(s * 4.135, -25.107, 17.148), X, () => escutcheon(false));
  }
  for (let j = 0; j < 6; ++j) {
    const z = 15.172 + j * 0.519;
    B(-5.896, -25.139, z, 5.896, -18.129, z + 0.475, buff);
  }
  for (const [z, h, d, paint] of [
    [18.264, 18.381, 0.174, shade],
    [18.378, 18.568, 0.305, limestone],
    [18.564, 18.726, 0.366, shade],
    [18.722, 18.912, 0.421, highlight],
    [18.908, 19.13, 0.468, limestone],
    [19.128, 19.227, 0.482, quarryLead],
  ])
    B(-5.823 - d, -25.04 - d, z, 5.823 + d, -17.928, h, paint);
  place(new V(0, -23.718), X, () => apseBay(sector));
}

function cofferedCeiling() {
  // Radial architraves follow the entablature. Spacing is derived from the
  // six column axes. A recessed light washes the curved outer soffit.
  for (let i = 0; i < 6; i++) {
    const a = axis(i);
    place(point(a, 22.548, 0), polar(a), () => {
      B(-0.163, -2.212, 12.697, 0.163, 2.269, 12.865, coffer);
      B(-0.096, -2.156, 12.657, 0.096, 2.236, 12.699, soffit);
    });
  }
  for (const r of [20.629, 22.757, 24.728]) {
    course(12.678, 12.865, r - 0.094, r + 0.094, coffer);
    course(12.643, 12.71, r - 0.066, r + 0.066, soffit);
  }
  course(12.779, 12.85, 25.482, 25.763, reflected);
  course(13.078, 13.182, 25.728, 25.974, highlight);
  course(13.225, 13.274, 25.521, 25.691, shade);
  course(14.071, 14.236, 25.579, 25.789, limestone);
  for (let i = 0; i < 59; i++) {
    const a = 0.235 + i * 0.01877;
    place(point(a, 25.755, 0), polar(a), () => B(-0.096, -0.081, 14.199, 0.096, 0.161, 14.373, highlight));
  }
  for (let i = 0; i < 5; i++) {
    const a = bay(i);
    const p = point(a, 23.771, 12.712);
    pole(p.x, p.y, 12.743, 12.849, 0.181, bronze, 10);
    pole(p.x, p.y, 12.711, 12.761, 0.129, light, 10);
    if (i % 2 === 0) emitter(p.sub(Z.scale(0.153)), 12.2, 41, 0xffdfb6, 5);
  }
}

function portico() {
  stairs();
  course(12.848, 13.165, 19.926, 25.824, soffit);
  course(13.148, 14.351, 19.812, 25.647, stone);
  course(14.335, 14.496, 19.914, 25.899, highlight);
  course(14.496, 14.636, 19.464, 26.107, limestone);
  course(14.631, 14.764, 19.453, 26.121, highlight, first, last, 26, new M(0x9c9891, 0.0214));
  cofferedCeiling();
  for (let i = 0; i < 6; i++) {
    const a = axis(i);
    place(point(a, 24.862, 0), polar(a), () => ionicColumn(i));
    if (i === 5) continue;
    const t = bay(i);
    if (i > 0 && i < 4) place(point(t, 20.586, 0), polar(t), () => rotundaDoor(i));
    if (i === 1 || i === 4) place(point(a, 20.564, 0), polar(a), bronzeLantern);
  }
}

// Interrupted rustication over the lower drum. Courses above the shoulder
// of each carved doorway are cut wider, so no band crosses a pediment.
function baseTrim() {
  for (const [z, h, d, paint] of podium) {
    let start = 0;
    for (let i = 1; i <= 3; i++) {
      const angle = bay(i),
        gap = z > 3.6 ? 0.069 : 0.052;
      const end = angle - gap;
      course(z, h, 20.018, 20.431 + d, paint, start, end, Math.max(3, Math.ceil((end - start) * 21)));
      start = angle + gap;
    }
    course(z, h, 20.018, 20.431 + d, paint, start, turn, Math.max(4, Math.ceil((turn - start) * 21)));
  }
}

export function convocation() {
  group('Convocation Hall / curved Ionic loggias and standing-seam copper dome');
  place(center, X, () => {
    pole(0, 0, -0.21, 3.233, 19.419, stone, 96);
    pole(0, 0, 3.182, 18.983, 17.282, shade, 96);
    course(3.183, 18.967, 17.221, 19.302, shade, 0, PI, 48);
    course(11.219, 12.851, 19.26, 20.23, soffit, 0, PI, 48);
    course(12.851, 15.311, 19.26, 20.23, buff, 0, PI, 48);
    course(18.613, 19.427, 15.47, 20.23, buff, 0, PI, 48);
    for (const z of [11.213, 14.638, 15.076, 18.644, 19.187]) {
      course(z, z + 0.257, 20.152, 20.659, limestone, 0, PI, 48);
      course(z + 0.188, z + 0.247, 20.636, 20.752, highlight, 0, PI, 48);
    }
    course(19.414, 19.508, 15.986, 20.406, new M(0x726f69, 0.0214), 0, PI, 48);
    for (let sector = 0; sector < 4; sector++)
      place(new V(), polar(sector * turn), () => {
        const main = sector < 2;
        if (main) baseTrim();
        upperWall(main, sector);
        if (sector !== 3) apse(sector);
        if (main) {
          portico();
          attic();
        }
      });
    hallRoof();
  });
  hallJunction();
  hallForecourt();
  for (const s of [-1, 1]) {
    const n = new V(Math.SQRT1_2, Math.SQRT1_2);
    const u = Z.cross(n);
    place(center.add(n.scale(29.021)).add(u.scale(6.929 * s)), u, () => {
      B(-4.95, -0.296, 0.071, 4.95, 0.296, 0.574, granite);
      B(-4.973, -0.324, 0.572, 4.973, 0.324, 0.639, new M(0xb9ac9e, 0.0214));
      for (let i = -3; i <= 3; i++) B(i * 1.317, -0.326, 0.574, i * 1.317 + 0.011, 0.326, 0.642, shade);
    });
  }
}
