// Local furniture and furnishings visible through the glass. Ground floor
// room depths and contents are estimates, with no change to collision cuts.
import {
  B,
  M,
  v,
  rod,
  rodZ,
  panel,
  glazing,
  text,
  tube,
  ice,
  oak,
  ivory,
  slate,
  zinc,
  brass,
  cream,
  ash,
  iron,
  white,
  ruby,
  coal,
  bronze,
  lamp,
  lead,
  marine,
  forest,
  stone,
  pair,
} from './parts.js';
const tan = new M(0xb77b44, 0.0218),
  flax = new M(0xded6c8, 0.29),
  denim = new M(0x405977, 0.31),
  mist = new M(0xa2c8da, 0.34),
  peach = new M(0xd27f65, 0.29),
  rose = new M(0x992c41, 0.36);
export const clothes = [denim, flax, rose, oak, coal, ivory, slate, peach, stone];
export function rack(l, r, y, palette, h = 1.97, m = iron) {
  for (const x of [l, r]) {
    B(x - 0.067, y - 0.32, 0.218, x + 0.067, y + 0.32, 0.269, m);
    rodZ(x, y, 0.26, h, 0.023, m, 6);
  }
  tube(v(l, y, h), v(r, y, h), 0.032, m);
  for (let i = 0; i < palette.length; i++) {
    const x = l + ((r - l) * (i + 0.5)) / palette.length,
      w = Math.min(0.068, ((r - l) / palette.length) * 0.41),
      z = h - 0.271;
    const hue = palette[i];
    rodZ(x, y, z, h + 0.036, 0.012, brass, 5);
    for (const s of pair) tube(v(x, y, z + 0.11), v(x, y + s * 0.232, z), 0.013, oak);
    B(x - w, y - 0.183, z - (0.723 + 0.091 * (i % 3)), x + w, y + 0.193, z, hue);
    for (const s of pair)
      B(x - w * 0.8, y + s * 0.219 - 0.046, z - 0.312, x + w * 0.8, y + s * 0.219 + 0.046, z - 0.021, hue);
    panel(x - w * 0.81, x + w * 0.81, y - 0.196, z - 0.195, z - 0.135, flax);
  }
}
export function stacks(x, y, n, palette, m = oak) {
  B(x, y, 0.219, x + n * 0.521 + 0.081, y + 0.728, 0.85, m);
  B(x - 0.049, y - 0.041, 0.85, x + n * 0.521 + 0.127, y + 0.762, 0.91, flax);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < 4 + (j % 3); i++) {
      const a = x + 0.067 + 0.521 * j,
        b = 0.915 + 0.067 * i;
      B(a, y + 0.079 + 0.012 * (i % 2), b, a + 0.444, y + 0.568, b + 0.061, palette[(j + i) % palette.length]);
    }
}
export function flasks(a, b, y, count, n, glass = false) {
  const step = (b - a) / count;
  for (const u of [a, b]) B(u - 0.036, y, 0.218, u + 0.036, y + 0.39, 0.35 + 0.43 * n, bronze);
  for (let j = 0; j < n; j++) {
    const z = 0.33 + j * 0.43;
    B(a, y, z, b, y + 0.39, z + 0.049, glass ? ice : oak);
    B(a, y - 0.018, z + 0.036, b, y + 0.026, z + 0.069, glass ? lumenTint : brass);
    for (let i = 0; i < count; i++) {
      const x = a + step * (i + 0.51),
        t = z + 0.056,
        r = Math.min(0.089, 0.35 * step),
        u = (i + j * 3) % 8,
        cap = t + 0.21 + 0.029 * (u % 3),
        mat = glass
          ? [ruby, marine, ivory, forest, peach, slate, ice, rose][u]
          : [bronze, iron, forest][(i + j) % 3];
      if (glass && u % 3 === 1) B(x - r, y + 0.111, t, x + r, y + 0.261, cap, mat);
      else {
        rodZ(x, y + 0.17, t, cap, r, mat, 6);
        rodZ(x, y + 0.17, cap, cap + 0.046, r * 0.443, glass ? white : brass, 6);
      }
      panel(x - r * 0.76, x + r * 0.76, y + 0.073, t + 0.038, t + 0.107, glass ? flax : cream);
    }
  }
}
const lumenTint = new M(0xc0e7ed, 1.4);
export function barrier(l, r, y, z = 0.24) {
  const d = (r - l) / Math.ceil((r - l) / 1.51);
  for (let x = l; x <= r + 0.001; x += d) rodZ(x, y, z, z + 0.97, 0.033, zinc, 6);
  B(l, y - 0.031, z + 0.952, r, y + 0.031, z + 1.008, oak);
  panel(l, r, y, z + 0.086, z + 0.936, glazing(-8));
}
export function bureau(x, y, m = oak) {
  B(x - 1.09, y, 0.22, x + 1.09, y + 0.716, 1.021, m);
  B(x - 1.16, y - 0.04, 1.021, x + 1.16, y + 0.746, 1.094, ivory);
  B(x - 0.074, y + 0.29, 1.097, x + 0.074, y + 0.359, 1.385, ash);
  B(x - 0.374, y + 0.262, 1.187, x + 0.374, y + 0.324, 1.603, iron);
  B(x - 0.238, y + 0.249, 1.346, x + 0.238, y + 0.262, 1.371, zinc);
  for (const s of pair) {
    const u = x + s * 0.623;
    rodZ(u, y - 0.434, 0.218, 0.628, 0.042, iron, 6);
    B(u - 0.202, y - 0.641, 0.619, u + 0.202, y - 0.235, 0.679, slate);
    B(u - 0.202, y - 0.688, 0.637, u + 0.202, y - 0.633, 1.198, slate);
  }
}
export function atm(x, y, m = marine) {
  B(x - 0.56, y, 0.208, x + 0.56, y + 0.553, 2.687, m);
  B(x - 0.467, y - 0.097, 0.612, x + 0.467, y + 0.046, 2.093, lead);
  panel(x - 0.362, x + 0.362, y - 0.115, 1.262, 1.864, lumenTint);
  for (let i = 0; i < 4; i++)
    panel(x - 0.286, x + 0.19 - 0.116 * (i % 2), y - 0.129, 1.347 + i * 0.112, 1.376 + i * 0.112, marine);
  B(x - 0.423, y - 0.267, 1.026, x + 0.413, y - 0.04, 1.121, ice);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      const a = x + i * 0.059 - 0.122,
        b = y - 0.247 + j * 0.054;
      B(a, b, 1.123, a + 0.044, b + 0.04, 1.138, iron);
    }
  B(x - 0.271, y - 0.119, 0.806, x + 0.267, y - 0.088, 0.856, iron);
  text('ATM', x, y - 0.031, 2.363, 0.729, 0.219, white);
}
export function warm(x, y, top, z, m = brass) {
  rodZ(x, y, z + 0.13, top, 0.014, iron, 5);
  rodZ(x, y, z, z + 0.161, 0.187, m, 12, 0.071);
  rodZ(x, y, z - 0.052, z + 0.004, 0.134, lamp, 9);
}
export function booth(x, y, m, style) {
  B(x - 0.76, y, 0.216, x + 0.76, y + 0.514, 0.712, m);
  B(x - 0.76, y + 0.43, 0.673, x + 0.76, y + 0.537, 1.283, m);
  for (let i = 0; i < 5; i++)
    B(x - 0.695 + i * 0.283, y + 0.398, 0.764, x - 0.461 + i * 0.283, y + 0.437, 1.207, m);
  rodZ(x, y - 0.33, 0.219, 0.971, 0.064, bronze, 7);
  if (style === 'round') rodZ(x, y - 0.33, 0.951, 1.024, 0.49, flax, 12);
  else B(x - 0.595, y - 0.68, 0.947, x + 0.595, y + 0.024, 1.024, oak);
  if (style === 'hot') {
    rodZ(x, y - 0.32, 1.026, 1.153, 0.231, ice, 14, 0.283);
    rodZ(x, y - 0.32, 1.151, 1.161, 0.243, rose, 14);
    for (const s of pair) rodZ(x + s * 0.401, y - 0.315, 1.025, 1.098, 0.09, ivory, 7, 0.111);
  } else {
    rodZ(x, y - 0.13, 1.029, 1.213, 0.072, style === 'round' ? brass : ice, 7, 0.056);
    B(x + 0.164, y - 0.247, 1.027, x + 0.239, y - 0.15, 1.18, rose);
  }
}
export function spa(l, r, j, side) {
  const x = (l + r) / 2;
  if (side) {
    if (!j) {
      bureau(x, 3.227, stone);
      return;
    }
    if (j < 4) {
      for (const s of pair) {
        const u = x + s * 0.736;
        B(u - 0.313, 0.793, 0.242, u + 0.313, 2.94, 0.272, slate);
        rod(v(u - 0.304, 1.026, 0.372), v(u + 0.304, 1.026, 0.372), 0.12, s > 0 ? flax : forest, 9);
      }
    } else for (const q of [-1.43, 0, 1.43]) rodZ(x + q, 1.64, 0.23, 2.41, 0.092, brass, 7);
    barrier(l + 0.43, r - 0.43, 3.08);
  } else if (j === 0 || j === 7) {
    for (const s of pair) {
      const a = x + s * 1.57;
      B(a - 0.352, 0.957, 0.214, a + 0.352, 1.629, 0.821, j ? oak : stone);
      rodZ(a, 1.26, 0.821, 1.354, 0.144, j ? brass : coal, 12, 0.239);
    }
  } else if (j < 4) {
    rack(
      l + 0.731,
      r - 0.68,
      1.92,
      j === 1 ? clothes : [rose, peach, flax, denim, slate, oak, coal],
      j === 3 ? 2.42 : 2.15,
    );
    if (j !== 1) stacks(l + 0.91, 0.49, 5, clothes);
  } else if (j === 4 || j === 5) {
    for (const sx of [-1, 1]) {
      const u = x + sx * 0.954;
      rodZ(u, 1.05, 0.22, 0.914, 0.064, iron, 7);
      rodZ(u, 1.05, 0.89, 0.971, 0.549, stone, 14);
      warm(u, 1.21, 4.56, 2.49, bronze);
    }
  } else {
    flasks(l + 0.61, r - 0.63, 2.74, 14, 4, true);
    bureau(x, 1.58, oak);
  }
}
