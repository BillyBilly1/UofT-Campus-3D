// The roof seen from across Harbord. The raised hall has long clerestories
// above deep, patinated sills. Lower roof equipment is gathered near the
// re-entrant corners. Drain strainers and service connections are inferred.
import { edges, quad, rod, M, bronze, lamp, shade, zinc, stone, sill, black, entry } from './cast.js';
import { stripStone, exposedAggregate } from '../../../../engine/materials/masonry.js';
import { laps } from './roofscape.js';
import { solarRoof } from './benson-solar.js';

export const buff = new M(0xb6a186, stripStone);
export const felt = new M(0x57534e, 0.0213);
export const coping = new M(0x719789, 0.45);
const drip = new M(0x465f55, 0.5);
const maple = new M(0xb08c65, 0.0218);
const wallPad = new M(0x374b4e, 0.128);
const metal = new M(0xc0c2be, 0.52);
const concrete = new M(0x99958e, exposedAggregate);

export function thinCap(f, z, d = 0) {
  const w = f.width;
  f.ledge(-0.059, w + 0.059, z - 0.109, z - 0.023, d - 0.38, d + 0.072, drip);
  f.ledge(-0.074, w + 0.074, z - 0.024, z + 0.067, d - 0.413, d + 0.093, coping);
  f.ledge(-0.076, w + 0.076, z - 0.034, z - 0.016, d + 0.088, d + 0.113, drip);
  const count = Math.ceil(w / 2.13);
  for (let j = 1; j < count; j++) {
    const x = (j * w) / count;
    f.ledge(x - 0.017, x + 0.017, z - 0.027, z + 0.083, d - 0.405, d + 0.101, drip);
    f.ledge(x - 0.011, x + 0.011, z + 0.08, z + 0.091, d - 0.407, d + 0.1, coping);
  }
}

export function copingFlashing(f, a, b, z, depth) {
  const p = (x, d, h) => f.at(x, z + h, d);
  const count = Math.max(1, Math.round((b - a) / 1.38));
  for (let j = 0; j < count; j++) {
    const x = a + (j * (b - a)) / count,
      y = x + (b - a) / count;
    quad(p(x, depth, 0.049), p(y, depth, 0.049), p(y, 0.169, -0.018), p(x, 0.169, -0.018), coping);
    rod(p(x, depth, 0.052), p(x, 0.169, -0.012), 0.014, drip, 4);
  }
  f.ledge(a, b, z - 0.116, z - 0.013, -0.137, 0.186, coping);
  f.ledge(a, b, z - 0.124, z - 0.102, 0.123, 0.197, drip);
}

// The alternating lengths of the rough buff strips are visible at
// eye height. Model projecting stones and broad recessed movement joints.
export function splitCourses(f, a, b, z, h, d = 0) {
  const tones = [0xb2a085, 0xbfac90, 0xa9957f, 0xb09d86, 0xc3b098].map((c) => new M(c, stripStone));
  const pitch = 0.117;
  const beat = (j) => Math.abs(Math.sin(j * 22.187 + f.o.y * 1.277));
  for (let j = Math.ceil(z / pitch); (j + 1) * pitch < h; j++) {
    const lo = j * pitch + 0.006,
      hi = lo + 0.104;
    for (let x = a + beat(j) * 1.13; x < b - 0.37; x += 1.14 + beat(x) * 1.17) {
      const w = Math.min(b - x, 0.31 + 0.586 * beat(x + lo));
      const t = d + 0.016 + 0.021 * beat(x - j),
        m = tones[Math.floor(5 * beat(x + hi)) % 5];
      const A = f.at(x, lo, t),
        E = f.at(x + w, lo, t - 0.007),
        D = f.at(x + 0.009, hi, t - 0.008),
        C = f.at(x + w - 0.006, hi, t + 0.005);
      quad(E, A, D, C, m);
      quad(D, f.at(x, hi, d), f.at(x + w, hi, d), C, m);
      quad(E, C, f.at(x + w, hi, d), f.at(x + w, lo, d), m);
      quad(A, f.at(x, lo, d), f.at(x, hi, d), D, m);
    }
  }
  const count = Math.round((b - a) / 8.41);
  for (let i = 1; i < count; i++) {
    const x = a + (i * (b - a)) / count;
    f.ledge(x - 0.011, x + 0.011, z, h, d - 0.006, d + 0.011, concrete);
  }
}
export function footCourse(f, a, b) {
  const w = b - a,
    n = Math.max(1, Math.round(w / 1.761));
  f.ledge(a, b, -0.104, 0.393, -0.121, 0.051, concrete);
  for (let j = 0; j < n; j++)
    f.ledge(a + (w * j) / n + 0.007, a + (w * (j + 1)) / n - 0.007, 0.352, 0.438, 0, 0.083, stone);
  f.ledge(a, b, 0.422, 0.449, -0.006, 0.081, drip);
}

export function gymBay(f, a, b, z, h, variant) {
  const w = b - a;
  // Maple wall bars, ribbed acoustic pads, a girder with actual open
  // webs, and suspended strip lights behind each double-height bay.
  const rear = -3.35;
  f.ledge(a + 0.022, b - 0.022, z + 0.154, z + 0.204, rear, -0.29, maple);
  for (let j = 0; j < 6; j++) {
    const x = a + (j * w) / 6 + 0.037,
      r = x + w / 6 - 0.058;
    f.ledge(x, r, z + 0.269, z + 1.127, rear - 0.021, rear + 0.13, j % 3 === 0 ? shade : wallPad);
    f.ledge(x, r, z + 1.136, z + 1.206, rear - 0.023, rear + 0.161, maple);
  }
  for (const x of [a + w * 0.32, a + w * 0.68]) {
    for (const side of [-1, 1])
      f.ledge(
        x + side * 0.411 - 0.028,
        x + side * 0.411 + 0.028,
        z + 0.31,
        h - 1.008,
        rear + 0.209,
        rear + 0.357,
        maple,
      );
    for (let j = 0; j < 10; j++)
      rod(
        f.at(x - 0.416, z + 0.387 + j * 0.306, rear + 0.301),
        f.at(x + 0.416, z + 0.387 + j * 0.306, rear + 0.301),
        0.026,
        maple,
        5,
      );
  }
  for (const d of [-1.327, -2.894]) {
    for (const y of [h - 0.16, h - 0.826]) f.ledge(a, b, y - 0.058, y + 0.058, d - 0.069, d + 0.069, metal);
    for (let j = 0; j < 12; j++) {
      const p = (k) => f.at(a + (w * k) / 12, h - (k % 2 ? 0.826 : 0.16), d);
      rod(p(j), p(j + 1), 0.041, metal, 5);
    }
    const x = (a + b) * 0.5;
    for (const k of [-1, 1])
      rod(f.at(x + k * 0.873, h - 0.821, d), f.at(x + k * 0.873, h - 1.068, d), 0.013, zinc, 4);
    f.ledge(x - 1.037, x + 1.037, h - 1.131, h - 1.059, d - 0.162, d + 0.162, metal);
    f.ledge(x - 1.011, x + 1.011, h - 1.168, h - 1.129, d - 0.128, d + 0.128, variant === 2 ? stone : lamp);
  }
}

export function balcony(f, a, b, index) {
  // Floor flags, baluster shoes, two horizontal ribs and the shadow
  // of the soffit at the recessed line of the gym gallery.
  const w = b - a;
  for (let j = 0; j < 8; j++) {
    const x = a + (j * w) / 8;
    f.ledge(x + 0.009, x + w / 8 - 0.009, 2.979, 3.013, -1.989, 0.208, sill);
  }
  for (let j = 1; j < 7; j++) {
    const x = a + (j * w) / 6;
    f.ledge(x - 0.067, x + 0.067, 3.011, 3.087, 0.042, 0.171, bronze);
    f.ledge(x - 0.026, x + 0.026, 3.024, 4.097, 0.084, 0.133, metal);
  }
  for (let j = 1; j < 30; j++) {
    const x = a + (j * w) / 30;
    if (j % 5) f.ledge(x - 0.011, x + 0.011, 3.114, 4.049, 0.083, 0.113, zinc);
  }
  for (let j = 0; j < 5; j++) {
    const x = a + (w * (j + 0.5)) / 5;
    f.ledge(x - 0.102, x + 0.102, 6.203, 6.292, -1.151, -0.547, bronze);
    f.ledge(x - 0.081, x + 0.081, 6.186, 6.205, -1.096, -0.61, index % 2 || j % 2 ? lamp : sill);
  }
  f.ledge(a, b, 6.192, 6.303, 0.014, 0.153, metal);
  f.ledge(a, b, 6.169, 6.204, 0.118, 0.192, drip);
}

export function roof(high, low) {
  const band = (ring, h, green) => {
    edges(ring, (f, i) => {
      if (!green && i < 3) return;
      const w = f.width;
      thinCap(f, h + 0.19, 0.061);
      f.ledge(0, w, h - 0.043, h + 0.135, -0.31, 0.106, concrete);
      quad(
        f.at(0, h + 0.008, -0.463),
        f.at(w, h + 0.008, -0.463),
        f.at(w, h + 0.104, -0.289),
        f.at(0, h + 0.104, -0.289),
        felt,
      );
    });
  };
  band(high, 13.91, true);
  band(low, 11.42, false);
  laps(high, 13.91, 0, 1, 1.034);
  // Courses are clipped to each exposed portion of the low perimeter.
  laps(
    [
      [261.92, 113.52],
      [262, 134.54],
      [307.89, 134.54],
      [307.89, 113.92],
    ],
    11.42,
    1,
    0,
    1.13,
  );
  laps(
    [
      [297.29, 135.01],
      [297.29, 193.89],
      [307.81, 193.89],
      [308.016, 135.01],
    ],
    11.42,
    0,
    1,
    1.062,
  );
  solarRoof();
}

export function westReturn(f, i) {
  const w = f.width;
  if (i === 5) {
    // The lower return lies in the narrow joint against the Athletic
    // Centre. Keep the masonry blind where the two buildings abut.
    f.panel(0, w, -0.149, 11.42, 0, buff);
    for (let x = 1.09; x < w; x += 6.151) {
      f.ledge(x - 0.047, x + 0.047, 0, 11.295, -0.018, 0.088, concrete);
      f.ledge(x - 0.013, x + 0.013, 0.18, 11.246, 0.088, 0.092, shade);
    }
  } else if (i === 3) {
    f.panel(0, w, 2.879, 11.42, 0, buff);
    f.panel(0, 1.422, -0.139, 2.879, 0, buff);
    f.panel(4.067, w, -0.139, 2.879, 0, buff);
    entry(f, 2.7445, 0.146, 2.645, 2.879);
    f.ledge(1.123, 4.351, 2.875, 3.022, -0.221, 0.612, concrete);
    f.ledge(1.106, 4.372, 3.012, 3.082, -0.241, 0.633, coping);
    splitCourses(f, 0, w, 3.158, 7.619);
    footCourse(f, 0, 1.422);
    footCourse(f, 4.067, w);
  } else {
    f.panel(0, w, -0.149, 11.42, 0, buff);
    splitCourses(f, 0, w, 0.47, 4.83);
    footCourse(f, 0, w);
    if (i === 7) {
      for (const t of [2.175, 6.33, 9.814]) {
        f.ledge(0.957, 3.173, t, t + 0.691, 0.011, 0.063, metal);
        f.panel(1.017, 3.113, t + 0.062, t + 0.633, 0.074, black);
        for (let j = 0; j < 6; j++)
          f.ledge(1.014, 3.119, t + 0.079 + j * 0.093, t + 0.124 + j * 0.093, 0.063, 0.124, zinc);
      }
    }
  }
}
