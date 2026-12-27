// Rear of the south range and Tower Road. Profile lines follow the
// UC renewal photographs, not the much larger portal on the Circle.
import { flue as earthenware } from './flues.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, quad, rod, pole, ring } from '../core/geometry.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { arch, stone, shadow, honey, cream, lead, salt, iron, shaft } from './circle-north-stone.js';
import { tri } from './botany.js';

const p = (x, y, z) => new V(x, y, z),
  pair = [-1, 1],
  pi = Math.PI;
const bronze = new M(0x957745, 0.43),
  oak = new M(0x513526, 0.0218);
const buff = new M(0xb6a27f, 0.0212),
  brown = new M(0x756654, 0.0212);
const flint = new M(0x494342, 0.0212),
  ash = new M(0x9f9482, 0.0212);

// The triangular joints and coloured voussoirs sit between the two
// arches. The lift flanks the lower triple lights, on the west.
export function courtHead(c) {
  const at = (r, a, y) => p(c + r * Math.cos(a), y, 4.305 + r * 0.912 * Math.sin(a));
  for (let j = 0; j < 23; j++) {
    const a = ((j + 0.025) * pi) / 23,
      b = ((j + 0.975) * pi) / 23;
    const i = at(1.941, a, -0.302),
      k = at(1.941, b, -0.302),
      t = at(2.212, (a + b) / 2, -0.327);
    tri(i, t, k, j % 2 ? ash : buff);
    tri(t, at(2.212, a, -0.301), i, j % 3 ? brown : flint);
    tri(k, at(2.212, b, -0.301), t, j % 3 ? brown : flint);
  }
  arch(c, -0.343, 4.303, 2.205, 2.016, 0.086, 0.188, brown, 23);
  // Radial spandrel. Each key projects individually.
  for (let j = 0; j < 15; j++) {
    const x = (j - 7) * 0.203,
      z = 5.269 - 0.056 * Math.abs(j - 7);
    const h = 0.087 + Math.sqrt(Math.max(0, 1 - (x / 1.9) ** 2)) * 0.65;
    const q = p(c + x, -0.146, z);
    quad(
      q.add(p(-0.087, 0, 0)),
      q.add(p(0, 0, -h * 0.57)),
      q.add(p(0.087, 0, 0)),
      q.add(p(0, 0, h * 0.57)),
      j % 2 ? buff : brown,
    );
  }
  for (const s of pair) {
    const x = c + s * 1.926;
    for (const z of [2.285, 4.041, 10.916, 12.962]) {
      pole(x, -0.181, z, z + 0.073, 0.176, ash, 10);
      for (let j = -2; j <= 2; j++) {
        const a = j * 0.664;
        const u = (r, h) => p(x + r * Math.sin(a), -0.181 - r * Math.cos(a), h);
        rod(u(0.137, z + 0.036), u(0.181, z + 0.131), 0.019, buff, 5, 0.043);
      }
    }
    // The diagonal moulding is interrupted by a series of shallow blind voussoirs.
    for (let j = 0; j < 4; j++) {
      const x = c + s * (2.217 + j * 0.459),
        z = 12.534 - j * 0.462;
      B(x - 0.111, -0.208, z - 0.594, x + 0.111, -0.056, z + 0.036, brown);
      B(x - 0.139, -0.236, z - 0.628, x + 0.139, -0.051, z - 0.503, ash);
    }
    for (let i = 0; i < 8; i++) {
      const q = p(c + s * (4.692 - i * 0.571), -0.192, 14.341 + i * 0.532);
      B(q.x - 0.15, -0.204, q.z - 0.278, q.x + 0.15, 0.097, q.z - 0.062, brown);
      B(q.x - 0.175, -0.234, q.z - 0.141, q.x + 0.175, 0.085, q.z - 0.017, ash);
    }
  }
  ring(p(c, -0.198, 13.213), X, Z, 0.831, 0.034, bronze, 28);
  ring(p(c, -0.191, 13.213), X, Z, 0.289, 0.032, iron, 16);
  for (let j = 0; j < 16; j++) {
    const a = (pi * j) / 8;
    rod(
      p(c + 0.285 * Math.cos(a), -0.203, 13.213 + 0.285 * Math.sin(a)),
      p(c + 0.84 * Math.cos(a), -0.203, 13.213 + 0.84 * Math.sin(a)),
      0.016,
      bronze,
      4,
    );
  }
}

export function oakPortal(x) {
  const z = 2.936,
    point = (a, r, d) => p(x + r * Math.cos(a), d, z + 1.028 * r * Math.sin(a));
  // Cut the arch shoulders back to the door stops. Leaving a rectangular
  // patch of oak behind the spandrels made the transom appear square.
  for (let j = 0; j < 20; j++) {
    const a = (pi * j) / 20,
      b = (pi * (j + 1)) / 20;
    const q = point(a, 0.988, -0.026),
      u = point(b, 0.988, -0.026);
    quad(q, p(q.x, -0.026, 4.067), p(u.x, -0.026, 4.067), u, brown);
    const k = point(a, 0.891, 0.164),
      l = point(b, 0.891, 0.164);
    tri(p(x, 0.164, z), k, l, shadow);
    if (j % 2 === 0) rod(point(a, 0.213, 0.124), point(a, 0.911, 0.124), 0.021, oak, 5);
    const t = point((a + b) / 2, 1.167, -0.329);
    rod(t, t.add(p(0, -0.068, 0)), 0.051, j % 4 ? buff : honey, 7, 0.029);
  }
  arch(x, 0.068, z, 0.884, 0.919, 0.086, 0.112, oak, 19);
  B(x - 0.98, 0.066, 2.789, x + 0.98, 0.205, 2.943, oak);
  B(x - 0.957, 0.042, 2.89, x + 0.957, 0.121, 2.948, bronze);
  B(x - 0.037, 0.092, 0.211, x + 0.037, 0.194, 2.849, oak);
  for (const s of pair) {
    const u = x + s * 0.784;
    B(x + s * 0.824, 0.092, 0.23, x + s * 0.951, 0.191, 2.837, oak);
    for (const h of [0.479, 1.964, 2.513]) {
      B(u + s * 0.107, 0.079, h - 0.044, x + s * 0.153, 0.172, h + 0.044, iron);
      for (const d of [0.214, 0.428, 0.724]) rod(p(x + s * d, 0.086, h), p(x + s * d, 0.047, h), 0.025, bronze, 7);
      for (const sign of pair)
        for (let j = 0; j < 8; j++) {
          const path = (t) => p(x + s * (0.317 - 0.111 * Math.sin(t)), 0.058, h + sign * 0.092 * (1 - Math.cos(t)));
          rod(path((j * pi) / 6), path(((j + 1) * pi) / 6), 0.014, iron, 5);
        }
    }
    const k = x + s * 0.147;
    B(k - 0.061, 0.067, 1.087, k + 0.061, 0.153, 1.548, iron);
    for (const h of [1.184, 1.466]) rod(p(k, 0.078, h), p(k, -0.071, h), 0.029, bronze, 8);
    pole(k, -0.074, 1.158, 1.49, 0.027, bronze, 8);
  }
  for (const z of [3.287, 3.643]) B(x - 0.114, -0.153, z, x + 0.114, 0.202, z + 0.041, iron);
  for (const s of pair) B(x + s * 0.086, -0.162, 3.291, x + s * 0.107, 0.182, 3.659, iron);
}

// Close inspection of Tower Road shows narrow dark rolls around the
// grouped arches and corbel feet set into the long stone string.
export function eastOrders(openings) {
  for (const [x, z, h, r, rise] of openings) {
    if (z < 2.9 || rise < 0.5) continue;
    const top = z > 8;
    arch(x, -0.259, h, r + 0.201, rise + 0.203, 0.082, 0.164, top ? brown : flint, 15);
    for (const s of pair) {
      const q = x + s * (r + 0.131);
      if (top) shaft(q, -0.193, z + 0.092, h - 0.047, 0.073, ash);
      for (const u of [h - 0.227, h - 0.095]) B(q - 0.121, -0.286, u, q + 0.121, -0.016, u + 0.071, top ? buff : ash);
    }
    for (let i = 0; i < 9; i++) {
      const a = ((i + 0.5) * pi) / 9;
      const u = p(x + (r + 0.243) * Math.cos(a), -0.246, h + (rise + 0.244) * Math.sin(a));
      rod(u, u.add(p(0, -0.047, 0)), 0.038, i === 4 ? buff : ash, 5, 0.022);
    }
  }
}

export function flue(x) {
  for (let j = 0; j < 10; j++) {
    const z = 14.2 + j * 0.354;
    B(x - 0.46, -0.229, z, x + 0.457, 0.758, z + 0.344, j % 3 ? stone : flint);
  }
  for (const z of [14.41, 16.72, 17.46]) B(x - 0.516, -0.277, z, x + 0.522, 0.796, z + 0.128, brown);
  for (const s of pair) B(x + s * 0.249 - 0.098, -0.328, 17.061, x + s * 0.249 + 0.098, -0.162, 17.815, ash);
  B(x - 0.56, -0.34, 18.032, x + 0.554, 0.889, 18.196, lead);
  // A continuous masonry shoulder carries the octagonal socket.
  B(x - 0.481, -0.254, 17.699, x + 0.48, 0.804, 17.916, flint);
  B(x - 0.529, -0.289, 17.893, x + 0.514, 0.842, 18.071, ash);
  pole(x, 0.316, 18.188, 18.246, 0.282, brown, 8);
  pole(x, 0.316, 18.233, 18.282, 0.218, ash, 8);
  earthenware(x, 0.316, 18.277, 0.447, 0.162, { material: brown, rim: flint, sides: 10 });
}
