// Hospital and office components, in metres. Each clockwise survey edge has
// an outward normal. For the interiors keep outward offsets negative.
import {
  M,
  v,
  B,
  rod,
  plate,
  faces,
  segment,
  reveal,
  shop,
  letters,
  metal,
  ash,
  zinc,
  light,
  bronze,
  aluminium,
  lamp,
  emitter,
} from '../park-east/common.js';
import { hedge } from '../design.js';
import { survey } from './survey.js';
export * from '../park-east/common.js';
export const stone = new M(0xc2b8a5, 0.0216),
  trim = new M(0xded5c4, 0.0212),
  mortar = new M(0x968e7f, 0.0214),
  concrete = new M(0xbcbab3, 0.0214),
  buff = new M(0xc49b66, 0.0215),
  gold = new M(0xc2a476, 0.44),
  granite = new M(0x4a4647, 0.3),
  wood = new M(0x79472a, 0.0218),
  cloud = new M(0xa1bec4, -6),
  prism = new M(0x6c939f, -6),
  teal = new M(0x35586a, -7),
  blue = new M(0x164b84, 0.25),
  red = new M(0xb42230, 0.19),
  ice = new M(0xe1e5e5, 0.36),
  ink = new M(0x1f272c, 0.34),
  warm = new M(0xffefcf, 1.31);
export const edge = (key, i) => {
  const p = survey[key][1];
  return segment(p[i], p[(i + 1) % p.length]);
};
export function shell(key, fn, roof = granite, base) {
  const [h, p, b] = survey[key],
    lo = base ?? b;
  plate(p, h, roof);
  if (lo > 1) plate(p, lo, ash, true);
  faces(p, (f, i) => fn(f, i, lo, h));
}
export function coping(f, h, m = aluminium, d = 0.134) {
  f.ledge(-0.008, f.width + 0.008, h - 0.188, h + 0.184, -0.18, d, m);
  f.ledge(-0.026, f.width + 0.026, h + 0.183, h + 0.238, -0.22, d + 0.041, metal);
}
// Ward windows: light falls on the wall and privacy curtain behind the
// glass. Choose whole rooms, so adjacent panes share the same atmosphere.
const wardCool = new M(0x8a9ea4, 1.375),
  wardWarm = new M(0xab916c, 1.376);
function ward(f, a, b, l, r, d) {
  const q = f.at((a + b) * 0.5, l);
  if (q.y > -515 || q.y < -803 || b - a < 0.5) return;
  const code = Math.abs(Math.round(q.x * 1.69 + q.y * 2.57 + l * 7.15));
  if ((code * code + code * 5 + 17) % 37 > 9) return;
  const m = code % 5 < 2 ? wardWarm : wardCool;
  f.panel(a + 0.063, b - 0.063, l + 0.036, r - 0.032, d - 0.85, m);
  const span = (b - a) * (0.24 + 0.065 * (code % 4));
  f.panel(a + 0.062, a + span, l + 0.033, r - 0.032, d - 0.446, code % 3 ? light : ash);
  f.panel(a + span + 0.028, b - 0.072, r - 0.219, r - 0.144, d - 0.499, lamp);
}
// A return or a ribbon of glazed offices. Continuous head, deep recess,
// grouped lights and individual blinds at mullions.
export function ribbon(f, z, h, n, m = stone, glass = prism, spacing = 1.56, frame = aluminium, ratio = 0.59) {
  const w = f.width;
  if (w < 1.12 || h - z < 2.15) {
    f.panel(0, w, z, h, 0, m);
    return;
  }
  const pitch = (h - z) / n;
  for (let j = 0; j < n; j++) {
    const a = z + j * pitch,
      b = a + pitch,
      l = a + pitch * (0.9 - ratio),
      r = b - pitch * 0.1;
    f.panel(0, w, a, l, 0, m);
    f.panel(0, w, r, b, 0, m);
    reveal(f, 0, w, l, r, {
      glass,
      frame,
      transom: j === 0 ? 0.71 : 0,
      divisions: Math.max(1, Math.round(w / spacing)),
      plane: -0.124,
      depth: 1.68,
      tint: 0x35414a,
      blind: false,
      sill: false,
    });
    const panes = Math.max(1, Math.round(w / spacing));
    for (let k = 0; k < panes; k += 2) ward(f, (k * w) / panes, (Math.min(k + 2, panes) * w) / panes, l, r, -0.124);
    f.ledge(0, w, l - 0.085, l + 0.012, -0.168, 0.078, frame);
    if (j === 0 || j === n - 1) f.ledge(0, w, r - 0.018, r + 0.051, -0.098, 0.107, metal);
    for (let i = 0; i < w - 0.65; i += spacing * 3.75) {
      const mid = Math.min(w, i + spacing * 2.02);
      if ((j + Math.round(i / spacing)) % 5 === 1) f.panel(i, mid, l + (r - l) * 0.51, r, -0.52, concrete);
      if ((j + Math.round(i / spacing)) % 6 === 2) f.panel(i, mid, r - 0.21, r - 0.144, -1.1, lamp);
    }
  }
}
// Coursed individual openings. One reveal per room, set back from a
// structural pier. The sill projects beyond the stone.
export function bays(
  f,
  z,
  h,
  levels,
  count,
  wall = stone,
  {
    ratio = 0.57,
    height = 0.57,
    glass = prism,
    frame = bronze,
    bar = 0,
    depth = 0.22,
    sill = light,
    lintel = false,
  } = {},
) {
  const w = f.width,
    step = w / count,
    dy = (h - z) / levels;
  if (step < 1.08 || dy < 1.8) {
    f.panel(0, w, z, h, 0, wall);
    return;
  }
  for (let j = 0; j < levels; j++) {
    const a = z + j * dy,
      b = a + dy,
      l = a + dy * (0.89 - height),
      r = b - dy * 0.11;
    f.panel(0, w, a, l, 0, wall);
    f.panel(0, w, r, b, 0, wall);
    let prev = 0;
    for (let i = 0; i < count; i++) {
      const start = (i + 0.5 - ratio / 2) * step,
        end = (i + 0.5 + ratio / 2) * step;
      f.panel(prev, start, l, r, 0, wall);
      prev = end;
      reveal(f, start, end, l, r, {
        frame,
        plane: -depth,
        depth: 1.44,
        glass,
        divisions: bar,
        transom: bar ? 0.72 : 0,
        sill: false,
        blind: true,
      });
      ward(f, start, end, l, r, -depth);
      if (sill) f.ledge(start - 0.054, end + 0.054, l - 0.09, l + 0.01, -depth - 0.02, 0.093, sill);
      if (lintel) f.ledge(start - 0.091, end + 0.091, r - 0.019, r + 0.112, -depth - 0.02, 0.056, lintel);
    }
    f.panel(prev, w, l, r, 0, wall);
  }
}
export function screen(f, z, h, levels, count, g = cloud, frame = metal, panel = aluminium) {
  const w = f.width;
  if (w < 0.21) {
    f.panel(0, w, z, h, 0, frame);
    return;
  }
  for (let j = 0; j < levels; j++) {
    const l = z + ((h - z) * j) / levels,
      r = z + ((h - z) * (j + 1)) / levels;
    reveal(f, 0, w, l, r, { glass: g, divisions: count, plane: -0.066, depth: 2.13, frame, blind: false, sill: false });
    f.panel(0, w, l, l + (r - l) * 0.214, -0.038, panel);
    f.panel(0, w, l + (r - l) * 0.214, l + (r - l) * 0.214 + 0.069, 0.008, frame);
    f.ledge(0, w, r - 0.093, r, -0.11, 0.051, frame);
    for (let k = 1; k < count; k += 3) {
      const x = (k * w) / count;
      f.panel(x - 0.118, x + 0.118, l, r, -1.6, light);
      if ((k + j) % 4 === 2) f.panel(x, Math.min(w, x + 1.71), r - 0.24, r - 0.173, -1.244, warm);
      if ((k + j) % 5 === 3) f.panel(x, Math.min(w, x + 1.66), l + (r - l) * 0.44, r, -0.63, ash);
    }
  }
  for (let j = 0; j <= count; j++) {
    const x = (w * j) / count;
    f.ledge(x - 0.035, x + 0.035, z, h, -0.076, 0.082, frame);
  }
}
export function vents(f, z, h, m = metal) {
  f.panel(0, f.width, z, h, 0, m);
  for (let t = z + 0.14; t < h - 0.1; t += 0.269) f.ledge(0.036, f.width - 0.036, t, t + 0.061, -0.018, 0.097, zinc);
  for (let t = 0; t < f.width; t += 1.56) f.ledge(t, t + 0.046, z, h, -0.055, 0.129, aluminium);
}
export function plant(x, y, z, r, n = 2) {
  for (let j = 0; j < n; j++) {
    const c = x + j * r * 2.43;
    B(c - r * 1.08, y - r * 1.12, z - 0.05, c + r * 1.08, y + r * 1.12, z + 0.61, zinc);
    for (let k = 0; k < 3; k++) B(c - r, y - r * 1.132, z + 0.2 + k * 0.09, c + r, y - r, z + 0.233 + k * 0.09, metal);
    rod(v(c, y, z + 0.61), v(c, y, z + 0.73), r, aluminium, 14);
    rod(v(c, y, z + 0.72), v(c, y, z + 0.79), r * 0.87, ink, 14);
    for (let a = 0; a < 6; a++)
      rod(
        v(c, y, z + 0.81),
        v(c + r * 0.81 * Math.cos(a * 1.0472), y + r * 0.81 * Math.sin(a * 1.0472), z + 0.823),
        0.058,
        zinc,
        5,
      );
  }
}
export function hood(f, x, z, w, d, m = metal) {
  const a = x - w / 2,
    b = x + w / 2;
  f.ledge(a, b, z, z + 0.229, -0.151, d, m);
  f.ledge(a - 0.035, b + 0.035, z + 0.228, z + 0.292, -0.198, d + 0.041, aluminium);
  const k = Math.ceil(w / 1.316);
  for (let i = 0; i <= k; i++) {
    const t = a + (i * w) / k;
    f.ledge(t - 0.04, t + 0.04, z - 0.092, z, -0.11, d - 0.088, zinc);
    if (i % 3 === 1) f.ledge(t - 0.044, t + 0.044, z - 0.125, z - 0.091, 0.18, d - 0.314, lamp);
  }
  for (const t of [a + 0.251, b - 0.251])
    rod(f.at(t, z + 0.27, d - 0.102), f.at(t, z + 1.455, 0.126), 0.028, aluminium, 6);
  emitter(f.at(x, z - 0.33, d * 0.62), 6.66, 13, 0xffedce);
}
// Continuous room and rear wall behind the shop. Display equipment and
// hanging lights sit inside the four jamb surfaces, not in the pavement.
export function store(f, name, panel, text, kind, h = 4.54, door = 0.63) {
  const w = f.width;
  shop(
    f,
    0.176,
    h - 0.89,
    w > 2.8 ? [w * door] : [],
    metal,
    kind === 'bank' ? 2.17 : 1.412,
    kind === 'cafe' ? 0x83573e : 0x546069,
  );
  f.ledge(0, w, h - 0.91, h, -0.13, 0.18, panel);
  f.ledge(0, w, h - 0.93, h - 0.897, -0.024, 0.235, aluminium);
  for (const x of [0.033, w - 0.033]) f.ledge(x - 0.045, x + 0.045, 0.17, h, -0.32, 0.144, metal);
  if (name) letters(f, name, w * 0.5, h - 0.697, Math.min(w * 0.87, name.length * 0.322), 0.449, 0.202, text);
  const side = door > 0.5 ? 0.224 : 0.776,
    x = w * side,
    rad = Math.min(w * 0.154, 1.28);
  if (kind === 'cafe') {
    f.ledge(x - rad, x + rad, 0.369, 1.024, -2.42, -1.46, wood);
    f.ledge(x - rad - 0.08, x + rad + 0.08, 1.024, 1.103, -2.52, -1.33, light);
    for (let j = -1; j <= 1; j++) {
      const t = x + j * rad * 0.73;
      rod(f.at(t, 1.12, -1.65), f.at(t, 1.32, -1.65), 0.083, trim, 8, 0.093);
      rod(f.at(t, h - 0.91, -1.74), f.at(t, h - 1.37, -1.74), 0.016, ink, 5);
      rod(f.at(t, h - 1.37, -1.74), f.at(t, h - 1.525, -1.74), 0.076, warm, 8, 0.144);
    }
  } else if (kind === 'bank') {
    f.ledge(x - 0.55, x + 0.55, 0.26, 2.17, -2, -1.26, panel);
    f.panel(x - 0.39, x + 0.39, 1.24, 1.85, -1.25, ink);
    f.panel(x - 0.29, x + 0.29, 1.31, 1.79, -1.24, cloud);
    f.ledge(x - 0.38, x + 0.38, 1.067, 1.168, -1.34, -0.98, aluminium);
  } else {
    for (let j = 0; j < 3; j++) {
      const a = 0.68 + j * 0.47;
      f.ledge(x - rad, x + rad, a, a + 0.065, -2, -1.29, ash);
      for (let i = 0; i < 6; i++) {
        const t = x - rad + ((i + 0.13) * rad) / 3;
        f.ledge(t, t + 0.243 * rad, a + 0.067, a + 0.29, -1.86, -1.36, [trim, blue, gold, red][(i + 2 * j) % 4]);
      }
    }
  }
}
export function bushes(f, a, b, d, width = 0.88) {
  f.ledge(a, b, 0.151, 0.511, d, d + width, stone);
  f.ledge(a - 0.068, b + 0.068, 0.51, 0.578, d - 0.037, d + width + 0.037, light);
  hedge(
    f.at(a + 0.221, 0.551, d + width * 0.52),
    f.at(b - 0.221, 0.551, d + width * 0.52),
    width * 0.89,
    0.536,
    0x5f793f,
    7,
  );
}
export function sign(f, name, sub, logo, w, m = stone, fg = blue) {
  f.ledge(0, w, 0.184, 0.387, -0.736, 0, granite);
  f.ledge(0, w, 0.386, 2.048, -0.713, 0.082, m);
  f.panel(0, w, 0.386, 2.048, -0.717, m);
  letters(f, name, w * 0.51, 1.025, w * 0.894, 0.309, 0.119, fg);
  letters(f, sub, w * 0.684, 0.664, w * 0.562, 0.161, 0.123, ink);
  letters(f, logo, w * 0.156, 1.523, w * 0.193, 0.303, 0.133, fg);
  for (const x of [w * 0.16, w * 0.84]) {
    rod(f.at(x, 0.205, 0.504), f.at(x, 0.412, 0.504), 0.064, ink, 6);
    rod(f.at(x, 0.411, 0.504), f.at(x, 0.477, 0.453), 0.084, warm, 8);
  }
}
export function spanLink(p, q, width, z, h, panels, g = prism) {
  const a = v(...p),
    b = v(...q),
    dir = b.sub(a).unit(),
    n = v(-dir.y, dir.x).scale(width / 2);
  const ring = [a.add(n), b.add(n), b.sub(n), a.sub(n)].map((pt) => [pt.x, pt.y]);
  plate(ring, h, zinc);
  plate(ring, z, ash, true);
  faces(ring, (f, i) => {
    if (i % 2 === 0) screen(f, z, h, 2, panels, g, aluminium, metal);
    else f.panel(0, f.width, z, h, 0, metal);
  });
}
