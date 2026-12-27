// Split grey rubble courses on St John Henry Newman Chapel. The upper
// opening narrows in each successive bed. Keep the true arch in the wall
// behind the individual stones so no unit can bridge a glazed light.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { splitFace } from '../../../../engine/materials/masonry.js';
import { B, quad, rod, ring } from '../../core/geometry.js';
import { Dice } from '../design.js';
import { skin, sides, stroke, arch, bow } from '../circle-west-masonry.js';

const lime = new M(0xb8b09f, 0.0212);
const shadow = new M(0x393737, 0.0212);
const dressed = new M(0xc8bda9, 0.0212);
const brown = new M(0x9a8d7e, 0.0212);
const iron = new M(0x333338, 0.425);
const metal = new M(0x62666b, 0.49);
const sheet = new M(0x777a7c, 0.419);
const soot = new M(0x202123, 0.176);
const palette = [
  0x616161, 0x5b5858, 0x696663, 0x464749, 0x595951, 0x656057, 0x6e6b64, 0x535151, 0x4a4845, 0x6e6d69, 0x7c766b,
];
const pieces = palette.map((c) => new M(c, splitFace));
const v = (x, y, z) => new V(x, y, z);

function stone(l, r, z, h, d, y = 0) {
  const k = d.sample(0.021, 0.051),
    s = d.sample(-0.008, 0.008);
  const m = d.pick(pieces);
  const A = v(l + 0.009, y - k, z + 0.006),
    B = v(r - 0.008, y - k + s, z + 0.009);
  const C = v(r - 0.011, y - k + s, h - 0.007),
    D = v(l + 0.007, y - k - s, h - 0.008);
  const back = (p) => v(p.x, y + 0.002, p.z);
  if (r - l > 0.215 && (z < 3.8 || d.sample() < 0.35)) {
    const E = v(l + 0.027, y - k - 0.021, z + 0.44 * (h - z));
    const F = v(r - 0.017, y - k - 0.012, z + 0.683 * (h - z));
    quad(A, B, F, E, m);
    quad(E, F, C, D, m);
    quad(A, E, D, D, m);
    quad(B, C, F, F, m);
  } else quad(A, B, C, D, m);
  quad(A, D, back(D), back(A), m);
  quad(B, back(B), back(C), C, m);
  quad(C, back(C), back(D), D, m);
  if (k > 0.032) quad(B, A, back(A), back(B), shadow);
}
function courses(a, b, z, h, openings, seed, extent) {
  const d = new Dice(seed);
  const levels = Array.from(new Set([z, h, ...openings.flatMap((f) => [f.low, f.z, f.z + f.rise])])).sort(
    (x, y) => x - y,
  );
  const ordered = openings.slice().sort((x, y) => x.x - y.x);
  for (let i = 1; i < levels.length; i++) {
    const top = levels[i];
    for (let q = levels[i - 1]; q < top - 0.038; ) {
      let t = q + d.pick([0.128, 0.174, 0.189, 0.195, 0.218, 0.251, 0.271]);
      if (t > top - 0.093) t = top;
      const [l, r] = extent ? extent(t) : [a, b];
      let cursor = l;
      const lay = (limit) => {
        const edge = Math.min(limit, r);
        while (cursor < edge - 0.044) {
          let end = cursor + d.sample(0.253, 0.781);
          if (end > edge - 0.153) end = edge;
          if (t - q > 0.216 && end - cursor > 0.529 && d.sample() < 0.25) {
            const mid = q + (t - q) * 0.463;
            stone(cursor, end, q, mid, d);
            stone(cursor, end, mid, t, d);
          } else stone(cursor, end, q, t, d);
          cursor = end;
        }
      };
      for (const f of ordered) {
        if (q >= f.z + f.rise - 0.001 || t <= f.low + 0.001) continue;
        let radius = f.r;
        if (q > f.z) {
          const u = (q - f.z) / f.rise;
          radius *= f.pointed ? Math.sqrt(4 - 3 * u * u) - 1 : Math.sqrt(1 - u * u);
        }
        lay(f.x - radius);
        cursor = Math.max(cursor, f.x + radius);
      }
      lay(r);
      q = t;
    }
  }
}

export function rubble(a, b, z, h, holes, seed) {
  skin(a, b, z, h, lime, holes);
  courses(a, b, z, h, holes, seed);
}
export function rake(x, r, z, h, seed) {
  const width = (t) => (r * (h - t)) / (h - z);
  courses(x - r, x + r, z, h, [], seed, (t) => [x - width(t), x + width(t)]);
}

export function capPier(x, h) {
  const d = new Dice(921 + Math.round(x * 337));
  for (let z = 1.569; z < h - 0.139; ) {
    const t = Math.min(h - 0.091, z + d.sample(0.169, 0.302));
    if (t - z < 0.043) break;
    stone(x - 0.279, x + 0.279, z, t, d, -0.598);
    for (const s of sides) {
      const split = d.sample(-0.458, -0.237);
      B(x + s * 0.267, -0.604, z + 0.007, x + s * 0.288, split - 0.009, t - 0.008, d.pick(pieces));
      B(x + s * 0.267, split, z + 0.008, x + s * 0.302, 0.011, t - 0.01, d.pick(pieces));
    }
    z = t;
  }
  B(x - 0.339, -0.678, h - 0.129, x + 0.339, 0.044, h - 0.097, shadow);
  B(x - 0.349, -0.689, h - 0.096, x + 0.349, 0.049, h - 0.037, dressed);
  for (const s of sides) {
    const u = x + s * 0.283;
    rod(v(u, -0.655, h + 0.104), v(u, 0.024, h + 0.679), 0.031, dressed, 5);
  }
}

// A second moulded reveal, staggered stone jambs and a true radial
// voussoir ring. Segments stop at the spring line on each side.
export function moulding(f, w, rich = false) {
  const { x, r, low, z, rise, pointed } = f;
  const n = rich ? 26 : 12;
  const point = (j, off, d) =>
    v(x + (r + off) * Math.cos((Math.PI * j) / n), d, z + (rise + off) * bow(j / n, pointed));
  if (rise > 0.07) {
    for (let j = 0; j < n; j++) {
      const a = j + 0.037,
        b = j + 0.963;
      const t = j === n / 2 || j === n / 2 - 1 ? 0.134 : 0.093;
      const m = [brown, lime, dressed, lime][j % 4];
      quad(point(a, w * 0.574, -0.079), point(a, w, -t), point(b, w, -t), point(b, w * 0.574, -0.079), m);
      quad(point(a, w, -t), point(a, w, 0.006), point(b, w, 0.006), point(b, w, -t), m);
    }
    arch(x, -0.093, z, r + 0.013, rise + 0.011, 0.034, 0.136, dressed, pointed, 16);
    if (rich) arch(x, -0.144, z, r + w + 0.052, rise + w + 0.052, 0.058, 0.185, brown, pointed, 24);
  }
  for (const s of sides) {
    const a = x + s * (r + 0.018);
    B(a, -0.087, low, a + s * 0.038, 0.095, z, dressed);
    const n = Math.ceil((z - low) / 0.327);
    for (let j = 0; j < n; j++) {
      const k = low + ((z - low) * j) / n;
      B(
        x + s * (r + w * 0.53),
        -0.088,
        k + 0.006,
        x + s * (r + w),
        0.009,
        k + (z - low) / n - 0.006,
        j % 4 ? lime : brown,
      );
    }
    if (rich) {
      const u = x + s * (r + w + 0.078);
      B(u - 0.032, -0.121, low, u + 0.032, 0.046, z, dressed);
      B(u - 0.084, -0.168, z - 0.151, u + 0.084, 0.016, z + 0.022, brown);
      rod(v(u, -0.11, z - 0.132), v(u, -0.148, z - 0.296), 0.077, dressed, 7, 0.044);
    }
  }
}

// Foiled crown within the main lancet. Pale stone against a second,
// darker recess leaves real openings to the leaded lights beyond.
export function cusped(x, z, r, y, m = dressed) {
  for (const s of sides) {
    const q = [
      [0, 0],
      [0.236, -0.186],
      [0.307, -0.415],
      [0.282, -0.527],
      [0.523, -0.414],
      [0.713, -0.481],
      [0.812, -0.633],
      [0.77, -0.79],
      [0.728, -0.857],
      [0.96, -0.982],
    ];
    for (let i = 1; i < q.length; i++) {
      const a = q[i - 1],
        b = q[i];
      stroke(x + s * r * a[0], y, z + r * a[1], x + s * r * b[0], z + r * b[1], 0.034, m, 0.063);
    }
  }
}
export function crown(x, y, z, r) {
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const p = v(x + r * 0.4 * Math.cos(a), y, z + r * 0.4 * Math.sin(a));
    ring(p, v(1, 0, 0), v(0, 0, 1), r * 0.393, r * 0.055, dressed, 10);
  }
}

export function doorRelief(x, r, low, z, rise) {
  const f = { x, r, low, z, rise, pointed: true };
  moulding(f, 0.216, true);
  const n = 12;
  const tones = [0x44312c, 0x513932, 0x5c3f31, 0x4c3027].map((c) => new M(c, 0.0218));
  for (let j = 0; j < n; j++) {
    const a = x - r + (2 * j * r) / n,
      b = a + (2 * r) / n;
    const h =
      z + rise * bow(Math.acos(Math.min(1, Math.max(Math.abs(a - x), Math.abs(b - x)) / r)) / Math.PI, true);
    B(a + 0.007, 0.212, low, b - 0.007, 0.253, h, tones[j % 4]);
    for (const t of [low + 0.498, z - 0.411])
      rod(v((a + b) / 2, 0.144, t), v((a + b) / 2, 0.115, t), 0.022, iron, 7);
  }
  for (const s of sides) {
    for (const t of [low + 0.498, z - 0.411]) {
      const a = x + s * 0.14,
        b = x + s * (r - 0.033);
      B(a, 0.132, t - 0.039, b, 0.219, t + 0.039, iron);
      for (const d of sides) {
        const p = (k) => v(a + s * (0.102 + 0.178 * Math.cos(k)), 0.129, t + d * 0.152 * Math.sin(k));
        for (let j = 0; j < 7; j++) rod(p(j * 0.318), p((j + 1) * 0.318), 0.013, metal, 5);
      }
    }
    const k = x + s * 0.161;
    B(k - 0.057, 0.127, low + 0.718, k + 0.057, 0.218, low + 1.119, iron);
    ring(v(k, 0.071, low + 0.94), v(1, 0, 0), v(0, 0, 1), 0.086, 0.014, brown, 12);
  }
}

export function gutter(x, a, b, z, s) {
  B(x - 0.094, a, z - 0.122, x + 0.094, b, z - 0.026, metal);
  B(x - 0.103, a, z - 0.041, x + 0.103, b, z + 0.011, sheet);
  for (let y = a + 0.178; y < b; y += 1.214) B(x - 0.109, y, z - 0.133, x + 0.109, y + 0.064, z + 0.048, iron);
  for (const y of [a + 0.762, b - 0.892]) {
    const u = x - s * 0.031;
    const p = (k, h) => v(k, y, h);
    rod(p(x, z - 0.119), p(u, z - 0.48), 0.064, metal, 8);
    rod(p(u, z - 0.479), p(u, 0.389), 0.056, metal, 8);
    for (let k = 0.493; k < z - 0.46; k += 1.843) rod(p(u, k), p(u, k + 0.059), 0.077, iron, 8);
    rod(p(u, 0.4), p(u + s * 0.208, 0.232), 0.059, metal, 8);
    rod(p(u + s * 0.203, 0.238), p(u + s * 0.221, 0.219), 0.049, soot, 8);
  }
}
