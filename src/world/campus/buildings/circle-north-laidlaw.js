// ERA Architects 2025, image 3, and the 171 walk at 634 seconds.
// The east end of Laidlaw turns onto a long north wall. The museum
// banners hang against the corner bay above ground-floor paired arches.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole, ring } from '../core/geometry.js';
import { place, Dice } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { tri } from './botany.js';
import { masonry, arch, windowBay, shaft, corbels, shadow, salt, cream, lead } from './circle-north-stone.js';

const sides = [-1, 1];
const ashlar = new M(0x948b80, 0.0212),
  dark = new M(0x2c1914, 0.189);
const white = new M(0xe8e1d8, 0.198);

function face(w, lights, seed, door = null) {
  B(0.191, 0.813, 0.032, w - 0.19, 1.393, 14.188, shadow);
  masonry(
    -0.022,
    w + 0.024,
    0,
    0.026,
    14.181,
    door === null ? lights : [...lights, [door, 0, 3.489, 1.156, 1.129]],
    seed,
    0x777267,
    0.196,
  );
  for (const [i, row] of lights.entries()) windowBay(row, 3888 + i + seed, 0.717);
  corbels(0.091, w - 0.095, 13.359, 13.359, Math.round(w / 0.518), ashlar, 0.142);
  B(-0.031, -0.318, 13.887, w + 0.023, 0.861, 14.182, salt);
  B(-0.04, -0.387, 14.1, w + 0.051, 0.687, 14.238, lead);
  // Alternate short and long corner stones on each face. A deep end
  // closure would cover the first metre of blocks on the return.
  for (const x of [0, w]) {
    B(x - 0.082, -0.066, 0.031, x + 0.079, 0.22, 14.135, ashlar);
    const d = new Dice(Math.floor(x * 1236 + 8121));
    for (let i = 0; i < 32; i++) {
      const u = x + (x === 0 ? 1 : -1) * (i % 2 ? 0.357 : 0.249),
        z = 0.022 + i * 0.439;
      B(x + (x === 0 ? -0.128 : 0.128), -0.102, z, u, 0.196, z + 0.431, new M(d.tint(0xa39b8d, 0.083), 0.0212));
    }
  }
}

function museumBanner(x, side, bottom = 5.019, top = 13.477) {
  const w = side === 0 ? 0.719 : 0.613;
  const mat = new M(side < 0 ? 0x885397 : 0xbd3837, 0.169);
  for (const z of [bottom, top]) {
    rod(new V(x - w - 0.091, -0.493, z), new V(x + w + 0.095, -0.493, z), 0.036, white, 5);
    for (const s of sides) rod(new V(x + s * w, -0.493, z), new V(x + s * w, 0.033, z), 0.031, lead, 5);
  }
  for (let j = 0; j < 7; j++) {
    const p = (t) => new V(x - w + (2 * w * t) / 7, -0.493 + 0.018 * Math.sin(t * 1.874), bottom);
    const up = Z.scale(top - bottom);
    quad(p(j), p(j + 1), p(j + 1).add(up), p(j).add(up), mat);
  }
  const z = bottom + 0.445;
  if (side < 0) inscription('ART', x - 0.481, -0.542, z + 0.287, 0.737, 0.282, white);
  inscription(side > 0 ? 'U OF T' : 'MUSEUM', x - 0.536, -0.542, z, 1.061, 0.234, white);
}

function head(w, door) {
  const c = w * 0.5;
  const windows = [];
  for (const s of sides) {
    if (!door) windows.push([c + s * 0.811, 1.117, 3.382, 0.534, 0.626, 'plain']);
    windows.push([c + s * 0.758, 6.182, 8.365, 0.531, 0.653, 'plain']);
  }
  for (let i = -1; i <= 1; i++) windows.push([c + i * 1.159, 10.382, 11.937, 0.375, 0.472, 'plain']);
  const x = c + 0.103;
  face(w, windows, door ? 38772 : 38775, door ? x : null);
  if (door) {
    museumDoor(x);
    museumBanner(w - 1.239, 0, 4.021, 6.601);
  } else {
    shaft(c, -0.211, 1.091, 3.347, 0.192, cream);
    for (const s of sides) museumBanner(c + s * (w / 2 - 1.195), s);
  }
}

export function laidlaw() {
  lane();
  const width = 58.222,
    corner = 7.481,
    count = 16,
    span = width - corner;
  place(new V(668.734, 79.746), new V(-0.158, 8.632).unit(), () => head(8.674, true));
  place(new V(668.584, 88.367), new V(-58.19, -1.03).unit(), () => {
    head(corner, false);
    place(X.scale(corner), X, () => {
      const rows = [];
      for (let i = 0; i < count; i++) {
        const x = (span * (i + 0.5)) / count;
        rows.push([x, 0.334, 0.919, 0.701, 0.695, 'plain']);
        rows.push([x, 3.511, 5.207, 0.633, 0, 'plain']);
        rows.push([x, 8.412, 11.246, 0.944, 1.087, 'grand']);
      }
      face(span, rows, 25136);
      for (let i = 0; i < count; i++) {
        const x = (span * (i + 0.5)) / count;
        // Deep, paired shaft heads along the north walk. The short
        // shadow bands stay confined to the projecting stone.
        for (const s of sides) {
          const t = x + s * 1.104;
          shaft(t, -0.157, 8.357, 11.241, 0.12, ashlar);
          for (const z of [8.484, 11.037]) pole(t, -0.157, z, z + 0.044, 0.151, salt, 9);
          B(t - 0.217, -0.392, 11.272, t + 0.217, 0.016, 11.34, cream);
          for (const dx of [-0.106, 0, 0.106])
            rod(new V(t + dx * 0.48, -0.262, 11.084), new V(t + dx, -0.331, 11.216), 0.025, salt, 5, 0.049);
          B(x + s * 0.69, -0.176, 3.384, x + s * 0.757, 0.04, 5.342, salt);
        }
        B(x - 0.827, -0.24, 5.208, x + 0.827, 0.106, 5.347, ashlar);
        B(x - 0.849, -0.293, 5.343, x + 0.849, 0.118, 5.39, salt);
        B(x - 0.043, -0.031, 8.39, x + 0.043, 0.143, 12.318, cream);
        for (const z of [9.44, 11.124]) B(x - 0.933, -0.083, z, x + 0.933, 0.096, z + 0.071, cream);
        if (i % 4 === 2) {
          B(x - 0.146, -0.279, 5.561, x + 0.159, 0.076, 5.869, lead);
          B(x - 0.11, -0.299, 5.579, x + 0.122, -0.166, 5.769, white);
        }
      }
      B(-0.087, -0.181, 8.197, span + 0.021, 0.091, 8.367, ashlar);
    });
  });
}

// The leaves are recessed behind three carved orders. The visible upper
// light is a traceried fan. The panel positions are reconstructed from
// the shadows in ERA photograph 3, including the paired bottom step.
function museumDoor(x) {
  const jamb = new M(0x867e71, 0.0212),
    oak = new M(0x4b3324, 0.182),
    brass = new M(0xcfac76, 0.438);
  B(x - 1.196, 0.532, 0.109, x + 1.196, 0.743, 3.51, dark);
  for (const s of sides) {
    B(x + s * 1.145, -0.088, 0.132, x + s * 1.362, 0.656, 3.501, jamb);
    for (let j = 0; j < 8; j++) {
      const z = 0.236 + 0.403 * j;
      B(x + s * 1.127, -0.186, z, x + s * 1.429, 0.559, z + 0.399, j % 3 ? ashlar : salt);
    }
    B(x + s * 0.015, 0.469, 0.319, x + s * 1.134, 0.538, 3.491, oak);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 5; i++) {
        const a = x + s * (0.099 + j * 0.51),
          z = 0.416 + i * 0.599;
        B(a, 0.427, z, a + s * 0.427, 0.478, z + 0.548, dark);
        B(a + s * 0.046, 0.397, z + 0.046, a + s * 0.381, 0.436, z + 0.501, oak);
        B(a + s * 0.076, 0.376, z + 0.081, a + s * 0.347, 0.419, z + 0.465, new M(0x35261e, 0.188));
        if (i === 0 || i === 3) {
          B(a - 0.018, 0.347, z + 0.259, a + s * 0.453, 0.383, z + 0.291, lead);
          for (const offset of [0.068, 0.389])
            rod(new V(a + s * offset, 0.354, z + 0.275), new V(a + s * offset, 0.329, z + 0.275), 0.028, brass, 7);
        }
      }
    B(x + s * 0.083, 0.321, 1.266, x + s * 0.183, 0.423, 1.643, brass);
    rod(new V(x + s * 0.127, 0.314, 1.462), new V(x + s * 0.136, 0.231, 1.462), 0.038, brass, 8, 0.066);
    B(x + s * 1.109, -0.43, 0.121, x + s * 1.775, 0.408, 0.492, ashlar);
    B(x + s * 1.129, -0.465, 3.333, x + s * 1.78, 0.109, 3.464, jamb);
  }
  B(x - 1.311, -0.757, 0.036, x + 1.299, 0.658, 0.228, ashlar);
  B(x - 1.177, -0.411, 0.225, x + 1.176, 0.663, 0.336, salt);
  B(x - 1.143, 0.294, 3.438, x + 1.143, 0.618, 3.518, jamb);
  for (let i = 0; i < 3; i++) {
    const r = 1.145 + i * 0.209,
      y = -0.243 - i * 0.128;
    arch(x, y, 3.489, r, r * 0.972, 0.229, 0.891, i === 0 ? cream : salt, 21);
    for (const s of sides) {
      const u = x + s * (r + 0.129);
      shaft(u, y + 0.073, 0.327, 3.369, 0.131, i === 0 ? cream : salt);
      for (const z of [0.553, 3.139]) pole(u, y + 0.073, z, z + 0.061, 0.165, jamb, 9);
    }
  }
  for (let j = 0; j < 32; j++) {
    const at = (r, t) =>
      new V(x + r * Math.cos((t * Math.PI) / 32), -0.418, 3.489 + r * 0.974 * Math.sin((t * Math.PI) / 32));
    rod(at(1.335, j), at(1.174, j + 0.5), 0.047, ashlar, 5);
    rod(at(1.174, j + 0.5), at(1.335, j + 1), 0.047, ashlar, 5);
  }
  const at = (i) =>
    new V(x + 1.145 * Math.cos((i * Math.PI) / 22), 0.452, 3.489 + 1.127 * Math.sin((i * Math.PI) / 22));
  for (let i = 0; i < 22; i++) {
    const a = at(i),
      b = at(i + 1);
    tri(new V(x, 0.452, 3.489), a, b, dark);
    quad(a, new V(a.x, 0, 4.639), new V(b.x, 0, 4.639), b, ashlar);
  }
  for (const [k, z, r] of [
    [0, 4.012, 0.396],
    [-0.736, 3.765, 0.217],
    [0.736, 3.765, 0.217],
  ]) {
    const c = new V(x + k, 0.352, z);
    ring(c, X, Z, r, 0.041, ashlar, 17);
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3;
      ring(c.add(new V(r * 0.592 * Math.cos(a), -0.022, r * 0.592 * Math.sin(a))), X, Z, r * 0.32, 0.021, ashlar, 8);
    }
  }
  arch(x, 0.295, 3.489, 1.068, 1.036, 0.086, 0.183, ashlar, 19);
}

// Narrow stone paving, low wheel racks and wayfinding plaques visible
// along the service lane. Keep the continuous path to Back Campus clear.
function lane() {
  const pavement = [0xa5a194, 0xb7afa0, 0xa9a499, 0xbdb4a6].map((c) => new M(c, 0.0212));
  const d = new Dice(77712);
  function path(n, w, r) {
    B(0, -w, 0.062, n, 0.142, 0.168, salt);
    const step = n / Math.ceil(n / 0.934);
    for (let j = 0; j < Math.ceil(n / 0.934); j++)
      for (let i = 0; i < r; i++) {
        B(
          j * step + 0.004,
          -w + (w * i) / r + 0.004,
          0.164,
          (j + 1) * step - 0.004,
          -w + (w * (i + 1)) / r - 0.004,
          0.177,
          d.pick(pavement),
        );
      }
  }
  place(new V(668.734, 79.748), new V(-0.158, 8.632).unit(), () => path(8.61, 3.718, 5));
  place(new V(672.33, 88.442), new V(-58.19, -1.03).unit(), () => {
    path(61.994, 2.619, 4);
    for (const i of [8.292, 9.352, 10.412, 11.472, 12.532, 13.592, 14.652]) {
      for (const y of [-0.567, -1.166]) pole(i, y, 0.169, 0.889, 0.029, lead, 7);
      const pt = (k) =>
        new V(i, -0.866 - 0.302 * Math.cos((k * Math.PI) / 10), 0.884 + 0.304 * Math.sin((k * Math.PI) / 10));
      for (let j = 0; j < 10; j++) rod(pt(j), pt(j + 1), 0.029, lead, 6);
    }
    for (const x of [10.036, 11.987]) {
      B(x - 0.198, -0.245, 1.843, x + 0.201, 0.031, 2.448, lead);
      inscription('P', x - 0.092, -0.261, 2.143, 0.193, 0.207, white);
      B(x - 0.136, -0.258, 1.947, x + 0.137, -0.245, 1.974, white);
    }
  });
}
