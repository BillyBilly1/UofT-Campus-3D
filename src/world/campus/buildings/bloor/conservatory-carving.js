// Ihnatowycz Hall. Former McMaster Hall's recessed round-headed portal,
// quatrefoil-like glazing and battered masonry piers as seen from Bloor.
import {
  B,
  M,
  Z,
  v,
  place,
  rod,
  panel,
  arch,
  lip,
  cream,
  basalt,
  brick,
  lead,
  slate,
  brass,
  oak,
  pair,
} from './detail.js';
const iron = new M(0x372827, 0.365),
  brown = new M(0x633727, 0.0218),
  red = new M(0x994732, 0.0215);
const stone = new M(0xa89985, 0.0216);
const shades = [0x89776b, 0x9a8877, 0x9d8e7e, 0x84786b].map((c) => new M(c, 0.0216));
const blue = new M(0x537573, 0.45),
  gold = new M(0xbc9667, 0.36);
const rust = [0x85655c, 0x765954, 0x896960, 0x84635a, 0x866b61].map((c) => new M(c, 0.0216));
function ring(x, y, z, r, m, w) {
  const at = (a) => v(x + r * Math.cos(a), y, z + r * Math.sin(a));
  for (let i = 0; i < 18; i++) rod(at((i * Math.PI) / 9), at(((i + 1) * Math.PI) / 9), w, m, 5);
}
function stainedGlass() {
  // The central roundel with two semicircular lights is visible from
  // both sides in the Conservatory's restored main staircase photographs.
  arch(0, 1.16, 3.974, 1.432, 0.072, 0.106, brown, 20);
  ring(0, 1.105, 4.817, 0.489, iron, 0.062);
  ring(0, 1.098, 4.817, 0.409, gold, 0.026);
  for (const s of pair) {
    const c = s * 0.684;
    arch(c, 1.159, 4.016, 0.61, 0.083, 0.062, brown, 14);
    ring(c, 1.068, 4.312, 0.16, blue, 0.021);
    ring(s * 0.642, 1.109, 4.869, 0.087, gold, 0.027);
    for (let j = 0; j <= 6; j++) {
      const p = v(c + 0.563 * Math.cos((j * Math.PI) / 6), 1.097, 4.036 + 0.563 * Math.sin((j * Math.PI) / 6));
      rod(v(c, 1.114, 4.315), p, 0.014, j % 2 ? iron : gold, 4);
    }
    for (const offset of [0.43, 1.122]) {
      const x = s * offset;
      arch(x, 1.135, 3.326, 0.252, 0.092, 0.067, brown, 14);
      B(x - 0.252, 1.063, 3.579, x + 0.252, 1.141, 3.8, brown);
      for (const t of pair) B(x + t * 0.294 - 0.042, 1.068, 2.332, x + t * 0.294 + 0.042, 1.14, 3.332, brown);
      for (const z of [1.43, 1.948]) {
        B(x - 0.293, 1.046, z, x + 0.293, 1.113, z + 0.37, brown);
        B(x - 0.266, 1.029, z + 0.019, x + 0.266, 1.058, z + 0.342, oak);
        B(x - 0.226, 1.016, z + 0.046, x + 0.226, 1.054, z + 0.317, brown);
      }
    }
    for (const t of [0.167, 0.781, 1.503]) B(s * t - 0.061, 1.079, 2.335, s * t + 0.061, 1.146, 3.815, brown);
  }
  B(-1.584, 1.049, 2.269, 1.584, 1.147, 2.366, brown);
}
function carvedBand(x, depth, z) {
  B(x - 0.316, -depth + 0.065, z - 0.248, x + 0.316, 0.037, z + 0.014, stone);
  B(x - 0.336, -depth, z + 0.002, x + 0.336, 0.031, z + 0.072, cream);
  B(x - 0.352, -depth - 0.011, z + 0.068, x + 0.352, 0.013, z + 0.101, basalt);
  for (const s of pair) {
    let prev;
    for (let i = 0; i < 13; i++) {
      const a = (i / 12) * Math.PI * 2.014,
        r = 0.103 - i * 0.005;
      const p = v(x + s * (0.161 + r * Math.cos(a)), -depth + 0.018, z - 0.109 + r * Math.sin(a));
      if (prev) rod(prev, p, 0.024, stone, 4);
      prev = p;
    }
    for (let j = 0; j < 3; j++)
      rod(
        v(x + s * (0.031 + j * 0.064), -depth + 0.044, z - 0.219),
        v(x + s * (0.055 + j * 0.08), -depth + 0.006, z - 0.142),
        0.027,
        stone,
        4,
        0.014,
      );
  }
}
export function portal() {
  stainedGlass();
  for (const s of pair) {
    for (const x of [1.84, 2.394, 2.861]) carvedBand(x * s, 0.418, 3.926);
    for (let j = 0; j < 8; j++) {
      const z = 0.136 + j * 0.313;
      for (const [a, b] of [
        [1.563, 2.309],
        [2.315, 3.019],
      ]) {
        const d = (j + Math.floor(a)) % 4;
        B(s > 0 ? a : -b, -0.323 - 0.012 * d, z, s > 0 ? b : -a, 0.029, z + 0.303, shades[d]);
      }
    }
    B(s * 2.297 - 0.747, -0.397, 2.601, s * 2.297 + 0.747, 0.036, 2.762, stone);
    for (const r of [1.801, 2.736]) {
      B(s * r - 0.224, -0.284, 4.016, s * r + 0.224, 0.09, 5.971, red);
      for (const z of [4.136, 4.286, 5.716, 5.913]) B(s * r - 0.242, -0.307, z, s * r + 0.242, 0.066, z + 0.064, brick);
    }
    const x = s * 2.725;
    for (const z of [6.906, 7.457]) {
      B(x - 0.257, -0.273, z, x + 0.257, 0.262, z + 0.106, stone);
      B(x - 0.21, -0.243, z + 0.107, x + 0.21, 0.246, z + 0.173, basalt);
    }
    B(x - 0.188, -0.209, 7.016, x + 0.188, 0.222, 7.451, brick);
  }
  for (const z of [5.968, 6.166]) B(-2.657, -0.208, z, 2.657, 0.051, z + 0.066, red);
  // The ten arched perforations of the parapet have open reveals.
  for (let j = -5; j < 5; j++) {
    const x = (j + 0.5) * 0.486;
    B(x - 0.243, -0.219, 6.889, x - 0.117, 0.082, 7.39, brick);
    B(x + 0.117, -0.219, 6.889, x + 0.243, 0.082, 7.39, brick);
    arch(x, -0.037, 7.196, 0.116, 0.112, 0.19, red, 7);
    B(x - 0.239, -0.228, 7.359, x + 0.239, 0.084, 7.465, brick);
  }
  lip(-2.975, 2.975, -0.092, 7.507, 0.209, stone);
  for (const s of pair) {
    const x = s * 2.782;
    B(x - 0.162, 0.001, 6.879, x + 0.163, 2.568, 7.437, brick);
    B(x - 0.228, -0.052, 7.411, x + 0.221, 2.59, 7.511, stone);
  }
}
export function dressedBay(a, b, y, bays, centre, raised) {
  const pitch = (b - a) / bays;
  if (!centre) {
    for (let j = 0; j < 6; j++) {
      const z = 0.23 + j * 0.298;
      for (let i = 0; i < bays; i++) {
        const x = a + pitch * (i + 0.5),
          u = pitch * 0.5;
        for (const s of pair) {
          const k = (i + j * 3 + 5 + s) % 4;
          const start = x + s * (u + 0.545) * 0.5;
          const r = (u - 0.545) * 0.5 - 0.006;
          panel(start - r, start + r, y - 0.02 - k * 0.007, z, z + 0.287, shades[k]);
        }
      }
    }
  }
  for (const z of centre ? [10.886, 14.331, 18.98] : [6.417, 10.886, 14.331]) {
    const n = Math.ceil((b - a) / 0.294);
    for (let j = 0; j < n; j++) {
      const x = a + ((b - a) * (j + 0.5)) / n;
      B(x - 0.072, y - 0.172, z, x + 0.072, y + 0.012, z + 0.208, red);
      B(x-.081,y-.184,z+.135,x+.081,y-.169,z+.178,brick);
      B(x-.063,y-.17,z-.035,x+.063,y-.116,z,basalt);
    }
    B(a, y - 0.143, z + 0.19, b, y + 0.047, z + 0.277, brick);
  }
  for (let i = 0; i < bays; i++) {
    const x = a + pitch * (i + 0.5);
    if (!centre) arch(x, y, 5.366, 0.738, 0.101, 0.072, red, 14);
    if (!raised) {
      for (const s of pair) {
        const u = x + s * (pitch * 0.25 + 0.373);
        const span = pitch * 0.25 - 0.392;
        if (span < 0.045) continue;
        for (let j = 0; j < 34; j++) {
          const z = 2.181 + 0.356 * j,
            k = (i * 13 + j * 7 + 11 + s * j) % 5;
          panel(u - span, u + span, y - 0.027 - k * 0.007, z, z + 0.329, rust[k]);
        }
      }
      arch(x, y, 10.512, 0.376, 0.122, 0.159, brick, 12);
    }
    for (const z of [7.452, 11.515]) {
      const side = x - 0.708;
      B(side, y - 0.154, z, side + 1.416, y + 0.036, z + 0.071, stone);
    }
  }
  if (raised) {
    for (const t of [a + 0.143, b - 0.143]) {
      for (const z of [6.531, 10.736, 14.966, 18.553]) B(t - 0.19, y - 0.194, z, t + 0.19, y + 0.014, z + 0.136, stone);
      B(t - 0.179, y - 0.174, 18.844, t + 0.179, y + 0.166, 19.092, lead);
    }
  }
}
export function spire() {
  // Octagonal timber belfry with an overhanging, slightly flared skirt.
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4,
      n = v(Math.cos(a), Math.sin(a));
    const c = v(0, 1.07, 21.27).add(n.scale(1.354));
    place(c, Z.cross(n), () => {
      B(-0.516, -0.089, 0.038, 0.516, 0.162, 2.06, stone);
      B(-0.389, -0.148, 0.235, 0.389, -0.076, 1.898, iron);
      for (let j = 0; j < 8; j++) B(-0.346, -0.178, 0.371 + 0.17 * j, 0.346, -0.133, 0.432 + 0.17 * j, slate);
      B(-0.551, -0.199, 1.936, 0.561, 0.071, 2.107, lead);
    });
  }
  rod(v(0, 1.07, 23.79), v(0, 1.07, 24.522), 1.629, slate, 8, 1.247);
  rod(v(0, 1.07, 28.421), v(0, 1.07, 28.613), 0.124, brass, 8, 0.072);
}
