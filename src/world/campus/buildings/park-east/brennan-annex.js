// Gow Hastings, student services entry from the north-west court.
// The deeply chamfered precast openings sit above a recessed glazed lounge.
import { M, plate, quad, rod, letters, metal, light, lamp, reveal, shift, pair, zinc } from './common.js';
import { stone, copper, glass, frame, joinery } from './brennan-stone.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { block } from '../../../../engine/geometry/context.js';
const concrete = new M(0xb5b1a6, 0.0214),
  soffit = new M(0xc5bda9, 0.0214),
  rim = new M(0x868780, 0.0214),
  shadow = new M(0x665e57, 0.0214),
  blue = new M(0x1b4d7a, 0.27),
  blind = new M(0xc7ae7f, -1.146);

function fins(f, z, h, n) {
  const pitch = f.width / n;
  for (let i = 0; i < n; i++) {
    const x = i * pitch,
      y = x + pitch,
      m = (x + y) / 2;
    const p = m - 0.316 * pitch,
      q = m + 0.316 * pitch,
      a = p + 0.103,
      b = q - 0.103;
    const l = z + 0.781,
      t = h - 0.761;
    f.panel(x, p, z, h, 0, concrete);
    f.panel(q, y, z, h, 0, concrete);
    f.panel(p, q, z, l, 0, concrete);
    f.panel(p, q, t, h, 0, concrete);
    f.panel(x, x + 0.019, z, h, 0.008, rim);
    quad(f.at(p, l), f.at(p, t), f.at(a, t - 0.132, -0.243), f.at(a, l + 0.182, -0.243), rim);
    quad(f.at(q, l), f.at(b, l + 0.182, -0.243), f.at(b, t - 0.132, -0.243), f.at(q, t), soffit);
    quad(f.at(p, l), f.at(a, l + 0.182, -0.243), f.at(b, l + 0.182, -0.243), f.at(q, l), soffit);
    quad(f.at(q, t), f.at(b, t - 0.132, -0.243), f.at(a, t - 0.132, -0.243), f.at(p, t), shadow);
    const g = shift(f, -0.243);
    reveal(g, a, b, l + 0.182, t - 0.132, {
      depth: 1.386,
      plane: -0.042,
      frame,
      transom: 0.244,
      blind: false,
      sill: false,
    });
    if (i % 5 !== 2 && i % 3 !== 0) g.panel(a + 0.017, b - 0.017, l + 0.205, t - 0.158, -0.456, blind);
  }
}
function forecourt(f, entry) {
  const w = f.width;
  const depth = entry ? 6.42 : 2.376;
  const paver = new M(0xaea99f, 0.0214);
  f.ledge(0, w, 0.041, 0.158, 0.078, depth, rim);
  const n = Math.round(w / 1.931);
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n;
    for (let j = 0; j < depth; j += 2.14) {
      f.ledge(a + 0.012, a + w / n - 0.012, 0.157, 0.17, Math.max(0.112, j + 0.011), Math.min(depth, j + 2.13), paver);
    }
  }
  if (!entry) return;
  plate(
    [
      [1201.79, 315.84],
      [1197.231, 320.36],
      [1203.464, 317.53],
    ],
    0.168,
    paver,
  );
  for (const m of [5.081, 12.384]) {
    const p = f.at(m, 0.111, 0.266);
    objects.push(new ObjectValue(11, p.x, p.y, p.z, Math.atan2(-f.u.y, -f.u.x), 2, 1));
    for (const d of [-0.625, 0, 0.625]) {
      const c = f.at(m + d, 0, 0.266);
      block(c.x - 0.263, c.y - 0.263, c.x + 0.263, c.y + 0.263);
    }
  }
}
function lobby(f, entry) {
  forecourt(f, entry);
  const w = f.width,
    n = Math.round(w / 1.711),
    pitch = w / n;
  const g = shift(f, -0.817);
  f.ledge(0, w, 2.868, 3.076, -1.231, 0.044, soffit);
  for (const a of [0, w]) {
    const side = [f.at(a, 0.046), f.at(a, 2.869), g.at(a, 2.869), g.at(a, 0.046)];
    quad(...(a === 0 ? side : side.reverse()), shadow);
  }
  f.ledge(0, w, 0.027, 0.159, -0.876, 0.099, concrete);
  for (let i = 0; i < n; i++) {
    const a = i * pitch,
      b = a + pitch,
      m = (a + b) / 2;
    // A shared corner pier closes the two returns of the recessed lobby.
    const corner = entry ? i === n - 1 : i === 0;
    if (corner) {
      g.ledge(a, b, 0.063, 2.88, -0.424, 0.013, rim);
      continue;
    }
    const door = entry && i === Math.floor(n * 0.78),
      base = door ? 0.161 : 0.515;
    g.ledge(a, b, -0.109, base, -0.12, 0.076, rim);
    reveal(g, a, b, base, 2.856, {
      glass,
      frame,
      plane: -0.099,
      divisions: door ? 2 : 1,
      transom: 0.831,
      blind: false,
      depth: 2.34,
      sill: false,
      tint: 0x8c745d,
    });
    g.ledge(a - 0.049, a + 0.049, base, 2.868, -0.134, 0.063, metal);
    if (door) {
      for (const s of pair) rod(g.at(m + s * 0.116, 0.989, 0.047), g.at(m + s * 0.116, 1.464, 0.047), 0.023, metal, 6);
    } else if (entry ? i < n - 2 : i > 1) {
      g.ledge(a + 0.147, b - 0.15, 0.704, 0.821, -1.684, -0.797, joinery);
      g.ledge(a + 0.274, b - 0.283, 0.612, 1.093, -1.91, -1.843, shadow);
      g.ledge(a + 0.111, a + 0.215, 0.57, 2.763, -2.291, -2.126, joinery);
    }
    if (i % 3 !== 2) g.ledge(a + 0.323, b - 0.196, 2.634, 2.702, -1.884, -0.711, lamp);
    if (entry && i >= n - 4) {
      g.panel(a + 0.041, b - 0.042, 0.953, 1.269, 0.008, blue);
      if (i === n - 3) letters(g, 'STUDENT SERVICES', m, 1.074, pitch * 0.856, 0.106, 0.019, light);
    }
    if (i % 3 === 1) f.ledge(m - 0.101, m + 0.101, 2.848, 2.87, -0.501, -0.27, lamp);
  }
  for (const p of [0.92, w * 0.324, w * 0.665, w - 0.763])
    f.ledge(p - 0.276, p + 0.276, 0.119, 2.884, -0.926, -0.245, rim);
}
export function annex(f, z, h, id) {
  const w = f.width;
  if (id === 139202) {
    stone(f, 0, w, Math.max(z, 7.256), h);
    if (z < 1) stone(f, 0, w, z, 7.256);
    f.ledge(0, w, h - 0.12, h + 0.12, -0.132, 0.142, copper);
    return;
  }
  if (id === 139206 && z < 0 && w > 16) {
    const front = f.n.x < -0.5 && f.n.y > 0.6;
    if (front || f.n.y > 0.57) {
      lobby(f, front);
      f.ledge(0, w, h + 0.154, h + 0.539, -0.172, 0.085, copper);
      for (let k = 0; k < w; k += 0.452) f.ledge(k, k + 0.024, h + 0.148, h + 0.567, -0.082, 0.114, metal);
      fins(f, 3.076, h, front ? 20 : Math.round(w / 1.018));
    } else {
      const n = Math.round(w / 4.07),
        pitch = w / n;
      for (let i = 0; i < n; i++) {
        const a = pitch * i,
          b = a + pitch,
          l = a + 0.68,
          r = b - 0.68;
        stone(f, a, l, z, h);
        stone(f, r, b, z, h);
        stone(f, l, r, z, 1.234);
        stone(f, l, r, 3.256, 4.637);
        stone(f, l, r, 6.67, h);
        for (const y of [1.234, 4.637]) {
          reveal(f, l, r, y, y + 2.022, { glass, plane: -0.189, divisions: 3, transom: 0.667, depth: 1.541, frame });
          f.ledge(l - 0.12, r + 0.12, y - 0.164, y, -0.113, 0.101, light);
          for (const s of pair) {
            const u = (l + r) / 2 + (s * (r - l)) / 6;
            f.ledge(u - 0.06, u + 0.06, y, y + 2.025, -0.193, 0.044, concrete);
          }
        }
      }
    }
  } else {
    stone(f, 0, w, z, h);
    if (w > 2.74 && h > z + 1.25) {
      const a = w / 2 - 0.836,
        b = w / 2 + 0.836;
      f.ledge(a, b, h - 1.114, h - 0.228, -0.05, 0.061, metal);
      for (let j = 0; j < 8; j++)
        f.ledge(a - 0.036, b + 0.036, h - 1.085 + j * 0.103, h - 1.052 + j * 0.103, 0.054, 0.127, zinc);
    }
  }
  f.ledge(-0.035, w + 0.035, h - 0.104, h + 0.114, -0.17, 0.101, concrete);
  f.ledge(-0.046, w + 0.046, h + 0.109, h + 0.154, -0.21, 0.121, zinc);
}
