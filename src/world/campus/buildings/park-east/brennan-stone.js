// Holmes' original wing. Front stations run from right to left as viewed from outside.
import { M, tri, quad, rod, reveal, metal, lamp, pair } from './common.js';
import { Dice } from '../design.js';
import { glazing } from '../interiors.js';

export const dressed = new M(0xd3c4ae, 0.0212),
  field = new M(0xc4b49f, 0.0216),
  coping = new M(0xb7ab97, 0.0212),
  copper = new M(0x55766e, 0.38),
  frame = new M(0x8c918c, 0.37),
  joinery = new M(0x665140, 0.0218),
  glass = glazing();
const blocks = [0x9e9184, 0xb6a18e, 0xb5ada1, 0xccc0ae, 0xc9b59d].map((c) => new M(c, 0.0212));

// Scattered projecting, rough-faced blocks among the sawn courses. Clip them
// at each opening, with a continuous bond datum across neighbouring bays.
export function stone(f, a, b, z, h) {
  if (b - a < 0.001 || h - z < 0.001) return;
  f.panel(a, b, z, h, 0, field);
  const random = new Dice(Math.floor(f.o.x * 943 + a * 137 + z * 383));
  for (let j = Math.floor(z / 0.36); j * 0.36 < h; j++) {
    const low = Math.max(z, j * 0.36) + 0.006,
      high = Math.min(h, (j + 1) * 0.36) - 0.006;
    if (high - low < 0.12) continue;
    for (let x = a; x < b - 0.18; ) {
      let end = Math.min(b, x + random.sample(0.54, 1.48));
      if (random.sample() < 0.295) {
        const d = random.sample(0.011, 0.034),
          mat = random.pick(blocks);
        f.panel(x + 0.008, end - 0.008, low, high, d, mat);
        if (d > 0.024) {
          quad(
            f.at(x + 0.008, high, 0),
            f.at(end - 0.008, high, 0),
            f.at(end - 0.008, high, d),
            f.at(x + 0.008, high, d),
            dressed,
          );
          quad(
            f.at(end - 0.008, low, 0),
            f.at(x + 0.008, low, 0),
            f.at(x + 0.008, low, d),
            f.at(end - 0.008, low, d),
            blocks[0],
          );
        }
      }
      x = end;
    }
  }
}

export function casement(f, a, b, lo, hi, n, bay = false) {
  const pitch = (b - a) / n,
    deep = bay ? 0.41 : 1.43;
  reveal(f, a, b, lo, hi, {
    glass,
    plane: -0.212,
    depth: deep,
    frame,
    divisions: n,
    sill: false,
    blind: !bay,
    tint: bay ? 0x5d5245 : 0x494646,
  });
  for (let i = 0; i <= n; i++) {
    const x = a + i * pitch;
    const r = bay ? 0.112 : i === 0 || i === n ? 0.076 : 0.083;
    f.ledge(x - r, x + r, lo - 0.039, hi + 0.052, -0.223, 0.041, dressed);
    if (i < n) f.panel(x + pitch * 0.5 - 0.014, x + pitch * 0.5 + 0.014, lo, hi, -0.146, frame);
  }
  const rows = Math.ceil((hi - lo) / 0.43);
  for (let i = 1; i < rows; i++) {
    const t = lo + ((hi - lo) * i) / rows;
    f.panel(a, b, t - 0.014, t + 0.014, -0.143, frame);
  }
  if (bay) f.ledge(a - 0.08, b + 0.08, hi - 1.056, hi - 0.875, -0.207, 0.047, dressed);
  else if (hi - lo > 1.54) f.ledge(a, b, lo + (hi - lo) * 0.49, lo + (hi - lo) * 0.49 + 0.069, -0.211, -0.117, frame);
  f.ledge(a - 0.113, b + 0.113, lo - 0.141, lo, -0.245, 0.106, coping);
  f.ledge(a - 0.117, b + 0.117, hi, hi + 0.145, -0.126, 0.044, dressed);
}

export function row(f, a, b, z, h, lo, hi, spans, bay = false) {
  let p = a;
  for (const [x, width, n] of spans) {
    const l = x - width / 2,
      r = x + width / 2;
    stone(f, p, l, z, h);
    stone(f, l, r, z, lo);
    casement(f, l, r, lo, hi, n, bay);
    stone(f, l, r, hi, h);
    p = r;
  }
  stone(f, p, b, z, h);
}

// Two tangent circular arcs. A round head is the special case eccentricity=0.
// Continuous soffit goes all the way back to the glass, including the apex.
export function arch(f, x, r, z, spring, top, door = false) {
  const c = door ? 0.288 : 0.036,
    theta = Math.acos(c / (r + c));
  const depth = door ? 0.35 : 0.237,
    steps = door ? 24 : 12;
  function arc(i, t, d, level) {
    const u = (i * 2) / steps - 1,
      a = (1 - Math.abs(u)) * theta;
    return f.at(
      x + (u < 0 ? -1 : 1) * (Math.abs(u) < 1e-8 ? 0 : (r + c + t) * Math.cos(a) - c),
      level ?? spring + (r + c + t) * Math.sin(a),
      d,
    );
  }
  const pane = -depth,
    l = x - r,
    b = x + r;
  const back = door ? -3.53 : -1.53;
  f.panel(l, b, z, spring, pane, glass);
  f.panel(l, b, z, top, back, door ? new M(0x897a6a, -1.25) : new M(0x58483a, 0.21));
  // Recessed jambs and a real ceiling, floor and side walls behind the panes.
  for (const u of [l, b]) {
    const left = u === l,
      d = left ? 0 : back,
      other = left ? back : 0;
    quad(f.at(u, z, d), f.at(u, spring, d), f.at(u, spring, other), f.at(u, z, other), coping);
    quad(
      f.at(u, spring, Math.min(d, pane)),
      f.at(u, top, Math.min(d, pane)),
      f.at(u, top, Math.min(other, pane)),
      f.at(u, spring, Math.min(other, pane)),
      coping,
    );
  }
  quad(f.at(l, z, back), f.at(b, z, back), f.at(b, z), f.at(l, z), coping);
  quad(f.at(b, top, back), f.at(l, top, back), f.at(l, top, pane), f.at(b, top, pane), coping);
  const ribs = door
    ? [
        [0, 0.091, 0.07],
        [0.091, 0.197, 0.112],
        [0.197, 0.263, 0.082],
        [0.263, 0.39, 0.148],
        [0.39, 0.436, 0.179],
      ]
    : [[0, 0.126, 0.048]];
  for (let i = 0; i < steps; i++) {
    const j = i + 1;
    quad(arc(j, 0, 0), arc(i, 0, 0), arc(i, 0, 0, top), arc(j, 0, 0, top), field);
    quad(arc(i, 0, 0), arc(j, 0, 0), arc(j, 0, pane), arc(i, 0, pane), coping);
    const panePoints = [arc(j, 0, pane, spring), arc(i, 0, pane, spring), arc(i, 0, pane), arc(j, 0, pane)];
    if (i === 0) tri(panePoints[0], panePoints[1], panePoints[3], glass);
    else if (j === steps) tri(panePoints[0], panePoints[1], panePoints[2], glass);
    else quad(...panePoints, glass);
    quad(
      arc(i, 0, pane + 0.046),
      arc(j, 0, pane + 0.046),
      arc(j, -0.062, pane + 0.046),
      arc(i, -0.062, pane + 0.046),
      frame,
    );
    for (const [k, [s, t, d]] of ribs.entries()) {
      const mat = k === 2 ? blocks[0] : i % 4 === 0 ? coping : dressed;
      const p = i + (door && i % 2 === 0 ? 0.029 : 0);
      quad(arc(j, s, d), arc(p, s, d), arc(p, t, d), arc(j, t, d), mat);
      quad(arc(i, s, d), arc(j, s, d), arc(j, s, 0), arc(i, s, 0), mat);
      quad(arc(j, t, d), arc(i, t, d), arc(i, t, 0), arc(j, t, 0), mat);
    }
  }
  for (const sign of pair) {
    for (const [k, [s, t, d]] of ribs.entries()) {
      const u = x + sign * s + sign * r,
        v = x + sign * t + sign * r;
      f.ledge(Math.min(u, v), Math.max(u, v), z, spring, -0.048, d, k === 2 ? blocks[0] : dressed);
    }
    const u = x + sign * (r - 0.024);
    f.ledge(u - 0.031, u + 0.031, z, spring, pane, pane + 0.057, frame);
    if (door) {
      const p = x + sign * (r + 0.335);
      f.ledge(p - 0.151, p + 0.151, spring - 0.187, spring + 0.046, 0.015, 0.212, coping);
      f.ledge(p - 0.174, p + 0.174, z, z + 0.274, 0.017, 0.227, coping);
    }
  }
  const h = spring + Math.sqrt(r * (r + 2 * c));
  f.ledge(x - (door ? 0.054 : 0.018), x + (door ? 0.054 : 0.018), z, h - 0.048, pane - 0.017, pane + 0.069, frame);
  if (door) {
    for (const u of [z + 0.09, z + 0.865, z + 1.612, spring + 0.48])
      f.ledge(l + 0.036, b - 0.036, u - 0.041, u + 0.041, pane - 0.028, pane + 0.051, frame);
    f.ledge(l + 0.115, b - 0.112, top - 0.137, top - 0.074, back + 0.6, -1.372, lamp);
    for (const u of [z + 0.086, z + 2.33]) f.ledge(l, b, u, u + 0.184, back, back + 0.067, joinery);
    for (const u of [l + 0.142, b - 0.142]) f.ledge(u - 0.076, u + 0.076, z, top, back, back + 0.133, joinery);
  } else {
    for (let j = 1; j <= 11; j++) {
      const t = z + ((spring - z) * j) / 11;
      f.panel(l, b, t - 0.016, t + 0.016, pane + 0.061, frame);
    }
    for (const d of [-0.5, 0.5]) f.panel(x + r * d - 0.012, x + r * d + 0.012, z, spring, pane + 0.065, frame);
    f.ledge(l - 0.144, b + 0.144, z - 0.142, z, -0.275, 0.134, dressed);
    f.ledge(l, b, z + 0.286, z + 0.361, -1.4, -0.68, joinery);
    f.ledge(l + 0.074, b - 0.074, h - 0.234, h - 0.166, -1.46, -1.21, lamp);
  }
}

export function drain(f, x, h) {
  rod(f.at(x, 0.35, 0.16), f.at(x, h, 0.16), 0.065, copper, 8);
  rod(f.at(x, 0.35, 0.16), f.at(x, 0.246, 0.48), 0.069, copper, 7);
  for (let z = 1.128; z < h; z += 2.511) f.ledge(x - 0.084, x + 0.084, z, z + 0.056, 0.026, 0.239, metal);
  f.ledge(x - 0.114, x + 0.114, h - 0.277, h, -0.035, 0.285, copper);
}
