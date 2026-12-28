// Sproatt & Rolph, Hart House. Plate references are to the original plans
// and quadrangle photos in The Architectural Forum, January 1924, pp. 12–16,
// plates 1–5. The 2024 ortho supersedes those plates for landscape and roofs.
import { studyBay, orielBay, westArch } from './hart-quad.js';
import { southScreen, stairLamps, westCourt } from './hart-carving.js';
import {
  B,
  M,
  v,
  Z,
  rod,
  quad,
  tri,
  place,
  light,
  metal,
  slate,
  ash,
  brass,
  reveal,
  sash,
  segment,
  shift,
  pair,
  letters,
  emitter,
} from '../park-east/common.js';
import {
  hartWest,
  hartEast,
  hartRampStart,
  hartRampY,
  stairTop,
  approach,
} from '../../../../simulation/campus/park-west.js';
import { blocks, bone, soft, quarryTrim as trim, quarryLead as lead } from '../trail-stone.js';
import { hartGarden } from './hart-court.js';
import { glazing } from '../interiors.js';
import { shrubs } from './music-yard.js';

const wall = new M(0x817364, 0.0216),
  quarry = new M(0x726a60, 0.0216),
  rock = new M(0x958a7c, 0.0216),
  glass = glazing(-7),
  bronze = new M(0x312f2d, 0.31),
  copper = new M(0x659489, 0.36),
  limestone = new M(0xc4b79e, 0.0216),
  shadow = new M(0x393532, 0.0214);
const quadHeight = 10.56;

function frame(f, a, b, lo, hi, n = 2, profile = trim) {
  const r = b - a;
  // Bronze casements behind the stone mullions. Stop the lead at each jamb.
  for (let j = 0; j < n; j++) {
    const x = a + (r * (j + 0.5)) / n,
      half = r / (2 * n) - 0.066;
    for (const s of pair) {
      f.ledge(x + s * half - 0.021, x + s * half + 0.021, lo, hi, -0.195, -0.126, bronze);
      f.panel(x + s * half * 0.33 - 0.009, x + s * half * 0.33 + 0.009, lo, hi, -0.141, bronze);
    }
    const rows = Math.max(4, Math.round((hi - lo) / 0.313));
    for (let k = 1; k < rows; k++) {
      const z = lo + ((hi - lo) * k) / rows;
      f.panel(x - half, x + half, z, z + 0.014, -0.139, bronze);
    }
  }
  for (const x of [a, b]) f.ledge(x - 0.088, x + 0.088, lo - 0.111, hi + 0.123, -0.203, 0.14, profile);
  f.ledge(a - 0.169, b + 0.169, lo - 0.142, lo + 0.033, -0.178, 0.202, profile);
  f.ledge(a - 0.17, b + 0.17, hi - 0.018, hi + 0.172, -0.179, 0.174, profile);
  for (let i = 1; i < n; i++) {
    const x = a + (i * r) / n;
    f.ledge(x - 0.068, x + 0.068, lo, hi, -0.173, 0.08, profile);
  }
  for (const h of [lo + (hi - lo) * 0.317, lo + (hi - lo) * 0.689]) f.panel(a, b, h, h + 0.037, -0.099, bronze);
  if (hi - lo > 2.15)
    f.ledge(a, b, hi - (hi - lo) * 0.299, hi - (hi - lo) * 0.299 + 0.114, -0.181, 0.084, profile);
}
function straight(f, a, b, z, h, width, lo, hi, n = 2, profile = trim) {
  const x = (a + b) / 2,
    w = Math.min(width, b - a - 0.426);
  if (w < 0.493) return f.panel(a, b, z, h, 0, wall);
  sash(f, a, b, z, h, lo, hi, wall, null, {
    ratio: w / (b - a),
    divisions: n,
    plane: -0.177,
    frame: bronze,
    blind: false,
    transom: 0,
  });
  frame(f, x - w * 0.5, x + w * 0.5, lo, hi, n, profile);
}
// All three types share a continuous stone reveal running into the
// curved soffit. An opening through the south range has no glazing.
function ogive(f, x, w, z, spring, rise, h, n, mode = 'glass', profile = trim) {
  const r = w * 0.5,
    l = x - r,
    b = x + r,
    open = mode === 'pass',
    door = mode === 'door';
  const depth = open ? 0.613 : door ? (w < 2.3 ? 2.074 : 0.584) : 0.207;
  const count = w > 3.12 ? 16 : 10;
  const head = (i, g, d, t) => {
    const u = -Math.cos((Math.PI * i) / count),
      k = Math.abs(u);
    const a = rise < r * 0.606 ? Math.sqrt(1 - k * k) : Math.sqrt(1 - k) * (1 + 0.196 * k);
    return f.at(x + (r + g) * u, t ?? spring + (rise + g) * a, d);
  };
  if (door) {
    // The soffit follows the arch to the fanlight. A rectangular reveal
    // would put a horizontal lid across the opening at springing height.
    f.panel(l, b, z, spring, -depth, glass);
    f.panel(l, b, z, spring, -depth - 2.713, shadow);
    for (const u of [l, b]) f.ledge(u - 0.034, u + 0.034, z, spring, -depth - 2.72, -depth + 0.043, bronze);
    f.ledge(l, b, z - 0.124, z, -depth - 2.72, 0.033, quarry);
    for (const s of pair) {
      const u = x + s * 0.897;
      f.ledge(u - 0.074, u + 0.074, z, spring, -depth - 1.926, -depth - 1.79, trim);
      f.ledge(u - 0.076, u + 0.076, z + 0.369, z + 1.609, -depth - 1.184, -depth - 1.061, lead);
    }
  } else if (!open)
    reveal(f, l, b, z, spring, {
      frame: bronze,
      plane: -depth,
      glass,
      depth: 1.442,
      divisions: n,
      transom: 0,
      sill: true,
      blind: false,
    });
  const reach = door ? 0.245 : 0.141;
  for (let i = 0; i < count; i++) {
    const j = i + 1;
    quad(head(j, 0, 0), head(i, 0, 0), head(i, 0, 0, h), head(j, 0, 0, h), wall);
    quad(head(i, 0, 0.125), head(j, 0, 0.125), head(j, 0, -depth), head(i, 0, -depth), profile);
    quad(
      head(i, 0, 0.126),
      head(j, 0, 0.126),
      head(j, reach, 0.126),
      head(i, reach, 0.126),
      i % 3 === 2 ? bone : profile,
    );
    quad(head(j, reach, 0.126), head(i, reach, 0.126), head(i, reach, 0), head(j, reach, 0), soft);
    if (!open) {
      const inner = -depth - 0.346;
      tri(f.at(x, spring, -depth), head(j, 0, -depth), head(i, 0, -depth), glass);
      tri(f.at(x, spring, inner), head(j, 0, inner), head(i, 0, inner), shadow);
      quad(head(i, 0, -depth), head(j, 0, -depth), head(j, 0, inner), head(i, 0, inner), bronze);
      if (door) rod(head(i, 0, -depth + 0.041), head(j, 0, -depth + 0.041), 0.057, bronze, 6);
    }
  }
  for (const u of [l, b]) f.ledge(u - 0.119, u + 0.119, z, spring, -depth, 0.129, profile);
  if (open) return;
  if (!door) f.ledge(l - 0.19, b + 0.19, z - 0.167, z + 0.036, -depth, 0.214, bone);
  const spacing = w / n;
  for (let i = 1; i < n; i++) {
    const u = l + spacing * i,
      k = Math.abs(u - x) / r;
    const top = spring + rise * (rise < r * 0.606 ? Math.sqrt(1 - k * k) : Math.sqrt(1 - k) * (1 + 0.196 * k));
    f.ledge(
      u - 0.056,
      u + 0.056,
      z,
      top - 0.011,
      -depth - 0.02,
      door ? -depth + 0.298 : 0.062,
      door ? bronze : profile,
    );
  }
  if (door) {
    const lintel = Math.min(spring - 0.036, z + 2.291);
    f.ledge(l, b, lintel - 0.116, lintel + 0.039, -depth - 0.06, -depth + 0.169, bronze);
    for (const s of pair) {
      const u = x + s * 0.136;
      rod(f.at(u, z + 0.904, -depth + 0.226), f.at(u, z + 1.427, -depth + 0.226), 0.025, brass, 6);
    }
  } else {
    const transom = spring - (spring - z) * 0.216;
    f.ledge(l, b, transom, transom + 0.114, -depth, 0.049, profile);
    for (let t = z + 0.32; t < spring - 0.146; t += 0.62) f.panel(l, b, t, t + 0.028, -depth + 0.061, bronze);
    for (let i = 0; i < n; i++) {
      const a = l + spacing * i,
        c = a + spacing / 2;
      f.panel(c - 0.013, c + 0.013, z, spring, -depth + 0.059, bronze);
      for (const s of pair) {
        const u = c + s * spacing * 0.436;
        f.line(u, spring - 0.367, c, spring + 0.111, -depth + 0.088, 0.046, bone);
      }
    }
  }
}
function lancet(f, a, b, z, h, width, lo, spring, top, n = 2, mode = 'glass', profile) {
  const l = (a + b - width) / 2,
    r = l + width;
  f.panel(a, l, z, h, 0, wall);
  f.panel(r, b, z, h, 0, wall);
  f.panel(l, r, z, lo, 0, wall);
  ogive(f, (l + r) / 2, width, lo, spring, top - spring, h, n, mode, profile);
}
function parapet(f, h, depth = 0.28) {
  f.ledge(0, f.width, h - 0.963, h - 0.818, -0.021, 0.108, soft);
  f.ledge(0, f.width, h - 0.166, h + 0.088, -0.248, depth, trim);
  f.ledge(0, f.width, h + 0.088, h + 0.141, -0.216, depth + 0.038, bone);
}
function pier(f, x, w, h = quadHeight, d = 0.417) {
  f.ledge(x - w * 0.5, x + w * 0.5, -0.076, h, -0.112, d, quarry);
  f.ledge(x - w * 0.56, x + w * 0.56, 0.109, 0.738, -0.092, d + 0.141, soft);
  for (const t of [2.704, 5.315, h - 0.911, h - 0.161])
    f.ledge(x - w * 0.562, x + w * 0.562, t, t + 0.153, -0.019, d + 0.083, trim);
  for (const s of pair)
    f.ledge(x + w * s * 0.42 - 0.041, x + w * s * 0.42 + 0.041, 5.441, h - 0.82, d - 0.12, d + 0.034, rock);
}
function gablet(f, c, w, z, t, d = 3.178) {
  const a = c - w / 2,
    b = c + w / 2,
    apex = f.at(c, t, 0.132),
    top = f.at(c, t, -d);
  // Return the trim into a genuine paired opening below the two verges.
  const high = z + (t - z) * 0.507;
  const half = 0.821;
  studyBay(f, c - half, c + half, z, high + 0.263, z + 0.162, high, 2, 0.964, 'attic');
  const y = t - (t - z) * half * 2 / w;
  f.panel(c - half, c + half, high + 0.263, y, 0.02, quarry);
  for (const sign of pair) {
    const foot = f.at(c + sign * w / 2, z, 0.02);
    const mid = f.at(c + sign * half, z, 0.02);
    const knee = f.at(c + sign * half, y, 0.02);
    if (sign > 0) tri(foot, mid, knee, quarry);
    else tri(mid, foot, knee, quarry);
  }
  f.wedge(c - half, c + half, y, t, 0.02, quarry);
  tri(f.at(a, z, -d), f.at(b, z, -d), top, quarry);
  for (const s of pair) {
    const x = c + (s * w) / 2,
      p = f.at(x, z, 0.132),
      r = f.at(x, z, -d);
    const qs = [p, apex, top, r];
    quad(...(s > 0 ? qs : qs.reverse()), slate);
    rod(p, apex, 0.146, bone, 6);
    rod(p.sub(Z.scale(0.181)), apex.sub(Z.scale(0.181)), 0.079, trim, 6);
  }

}
function corbel(f, c, z, width, d, material = trim) {
  for (let i = 0; i < 4; i++) {
    const u = width * (0.23 + 0.088 * i);
    f.ledge(
      c - u,
      c + u,
      z - 0.844 + 0.211 * i,
      z - 0.625 + 0.211 * i,
      -0.069,
      d * (i + 1) * 0.25,
      i % 2 ? material : soft,
    );
  }
}
function oriel(f, a, b, z, h, depth = 0.667) {
  const c = (a + b) * 0.5;
  f.panel(a, b, z, h, 0, quarry);
  const g = shift(f, depth, a + 0.266, b - 0.266);
  const r = g.width / 2;
  corbel(f, c, z + 1.069, g.width + 0.182, depth + 0.083, bone);
  for (const s of pair) {
    const l = c + s * r;
    f.ledge(l - 0.086, l + 0.086, z + 0.982, h - 0.341, -0.018, depth, trim);
    f.ledge(l - 0.169, l + 0.169, z + 0.816, z + 1.088, -0.072, depth + 0.119, limestone);
  }
  straight(g, 0, g.width, z + 1.023, h - 0.437, g.width - 0.298, z + 1.213, h - 0.769, 3, bone);
  f.ledge(a + 0.172, b - 0.172, h - 0.573, h - 0.229, -0.045, depth + 0.177, bone);
  f.ledge(a + 0.257, b - 0.257, h - 0.234, h - 0.142, -0.067, depth + 0.186, copper);
}
// The 2025 renewal photos show a glazed door in the west arch with a
// long gallery receding behind it. The inner door and the one on Tower
// Road stay closed. The south passage continues to be the through-route.
function westPassage(f) {
  const c = f.width / 2,
    a = c - 1.715,
    b = c + 1.715;
  westArch(f);
  const glassDoor = glazing(-6);
  f.panel(a, b, 0.171, 2.184, -0.478, glassDoor);
  f.panel(a, b, 0.179, 2.096, -17.819, new M(0x243d31, 0.35));
  for (const x of [a, c - 0.891, c, c + 0.891, b])
    f.ledge(x - 0.052, x + 0.052, 0.171, 2.192, -0.523, -0.389, metal);
  f.ledge(a, b, 2.105, 2.225, -0.498, -0.353, metal);
  for (const s of pair) {
    rod(f.at(c + s * 0.104, 1.021, -0.293), f.at(c + s * 0.104, 1.616, -0.293), 0.032, brass, 7);
  }
  f.ledge(a, b, 0.107, 0.175, -17.979, -0.071, stoneWalk);
  f.ledge(a, b, 4.184, 4.391, -17.938, -0.365, quarry);
  for (const x of [a, b]) f.ledge(x - 0.149, x + 0.149, 0.102, 4.235, -17.951, -0.565, wall);
  f.ledge(a, b, 0.104, 4.236, -17.927, -17.86, soft);
  for (const x of [a, c, b]) f.ledge(x - 0.084, x + 0.084, 0.171, 2.872, -17.817, -17.707, shadow);
  for (const d of [2.713, 6.497, 10.281, 14.065]) {
    const g = shift(f, -d, a, b);
    for (const x of [0, g.width]) g.ledge(x - 0.138, x + 0.149, 0.162, 4.193, -0.091, 0.136, bone);
    g.ledge(0, g.width, 3.806, 4.188, -0.09, 0.149, trim);
    const mid = g.width * 0.5;
    rod(g.at(mid, 3.683), g.at(mid, 3.884), 0.028, bronze, 6);
    rod(g.at(mid, 3.334), g.at(mid, 3.699), 0.131, new M(0xffeccc, 1.2), 8);
    for (const t of [3.292, 3.67]) rod(g.at(mid, t), g.at(mid, t + 0.069), 0.163, bronze, 8);
    for (let i = 0; i < 6; i++) {
      const x = mid + 0.132 * Math.cos(i * Math.PI / 3);
      const y = 0.132 * Math.sin(i * Math.PI / 3);
      rod(g.at(x, 3.324, y), g.at(x, 3.689, y), 0.012, metal, 5);
    }
    if (d < 12) emitter(g.at(g.width * 0.5, 3.562, 0.181), 4.987, 1.627, 0xffdfa4, 3);
  }
}
const stoneWalk = new M(0xaca69c, 0.0214);
function upperLights(f) {
  const w = f.width;
  // The sloped screens over the basement are on the tall north wall.
  for (let i = 0; i < 10; i++) {
    const c = ((i + 0.5) * w) / 10;
    if (i === 5 || i < 3) continue;
    const l = c - 1.532,
      r = c + 1.532;
    const p = (x, t) => f.at(x, 1.132 - 0.851 * t, 0.026 + 0.91 * t);
    quad(p(l, 0), p(r, 0), p(r, 1), p(l, 1), glass);
    f.panel(l, r, 0.264, 1.116, 0.056, shadow);
    for (let j = 0; j <= 3; j++) {
      const a = l + ((r - l) * j) / 3;
      rod(p(a, 0), p(a, 1), 0.043, lead, 6);
    }
    for (const t of [0, 1]) rod(p(l, t), p(r, t), 0.059, lead, 6);
  }
  for (const [a, b] of [
    [19.12, 31.707],
    [35.34, 51.731],
  ]) {
    for (let x = a; x < b; x += 0.282) rod(f.at(x, 0.146, 1.127), f.at(x, 0.862, 1.127), 0.014, bronze, 4);
    for (const z of [0.327, 0.797]) rod(f.at(a, z, 1.127), f.at(b, z, 1.127), 0.024, bronze, 6);
  }
}
function attic(f) {
  const w = f.width;
  const h = 10.725;
  f.panel(0, w, 10.529, h, 0, quarry);
  for (let i = 0; i < 4; i++) {
    const c = 1.382 + (i * (w - 2.752)) / 3;
    const g = shift(f, -0.871, c - 0.836, c + 0.836);
    straight(g, 0, g.width, h, 12.074, 1.057, h + 0.162, 11.873, 2);
    g.ledge(-0.088, g.width + 0.088, 12.014, 12.146, -2.875, 0.128, lead);
    for (const x of [0, g.width]) g.ledge(x - 0.067, x + 0.067, h, 12.094, -2.369, 0.012, rock);
  }
  const p = f.at(0, h),
    q = f.at(w, h),
    a = f.at(0, 12.753, -5.845),
    b = f.at(w, 12.753, -5.845);
  quad(q, p, a, b, new M(0x6b7375, 0.248));
  tri(p, a, f.at(0, h, -5.845), wall);
  tri(q, f.at(w, h, -5.845), b, wall);
  quad(a, f.at(0, h, -5.845), f.at(w, h, -5.845), b, lead);
}

function west(f) {
  // Three stepped oriels and gables. The central portal leads into the
  // enclosed west gallery, unlike the clear south arch at x733.
  const w = f.width,
    l = (w - 5.748) / 2,
    r = w - l;
  for (let i = 0; i < 3; i++) {
    const c = (w * (i + 0.5)) / 3;
    gablet(f, c, 5.122, quadHeight, 13.762, 4.13);
    const half = i === 1 ? 2.203 : 1.432;
    orielBay(f, c - half, c + half, 4.707, 10.091, true, i === 1);
    if (i === 1) continue;
    for (let j = 0; j < 3; j++) {
      const a = (i === 0 ? 0 : r) + (l * j) / 3;
      studyBay(f, a, a + l / 3, -0.14, 4.707, 1.084, 3.533, 2, 1.308);
    }
  }
  lancet(f, l, r, -0.14, 4.707, 3.549, 0.171, 2.168, 4.228, 4, 'pass', bone);
  westPassage(f);
  westCourt(f);
  attic(f);
  for (let i = 0; i <= 3; i++) {
    const a = Math.max(0, (w * (i - 0.5)) / 3 + (i === 2 ? 2.203 : 1.432)),
      b = Math.min(w, (w * (i + 0.5)) / 3 - (i === 1 ? 2.203 : 1.432));
    studyBay(f, a, b, 4.707, 10.091, 5.343, 7.974, 2, 1.296, 'oriel');
  }
  f.panel(0, w, 10.091, quadHeight, 0, wall);
  parapet(f, quadHeight);
  for (const [u, t] of [[0, w / 6 - 1.252], [w / 6 + 1.252, w / 2 - 1.271], [w / 2 + 1.271, w * 5 / 6 - 1.252], [w * 5 / 6 + 1.252, w]])
    f.ledge(u, t, 8.196, 8.289, -0.043, 0.127, trim);
  emitter(f.at(w * 0.5, 3.375, -0.346), 3.736, 2.6, 0xffddaf, 4);
}
function bayEnd(f, a, b) {
  const c = (a + b) / 2;
  for (const u of [a, b - 0.693]) f.panel(u, u + 0.693, -0.14, quadHeight, 0, wall);
  const p = [f.at(a + 0.693, 0), f.at(c - 1.156, 0, 1.19), f.at(c + 1.156, 0, 1.19), f.at(b - 0.693, 0)];
  for (let j = 0; j < 3; j++) {
    const g = segment([p[j].x, p[j].y], [p[j + 1].x, p[j + 1].y]);
    const n = j === 1 ? 2 : 1;
    lancet(g, 0, g.width, -0.14, 9.382, g.width - 0.47, 0.741, 7.029, 8.665, n, 'glass', bone);
    for (const z of [2.947, 5.467]) g.ledge(0, g.width, z, z + 0.128, -0.175, 0.091, bone);
    // The corner windows fold around the hall, with secondary lancets
    // enclosed inside a continuous leaded head on all three faces.
    for (let k = 0; k < n; k++) {
      const p = (g.width - 0.47) / n;
      const x = 0.235 + (k + 0.5) * p;
      for (let i = 1; i < 5; i++)
        g.panel(x + p * (i / 5 - 0.5) - 0.012, x + p * (i / 5 - 0.5) + 0.012, 0.75, 7.028, -0.132, bronze);
      for (const s of pair) {
        const a = x + s * p * 0.202;
        for (let i = 0; i < 8; i++) {
          const point = j => g.at(a + p * 0.188 * Math.cos(j * Math.PI / 8), 6.966 + 0.486 * Math.sin(j * Math.PI / 8), 0.027);
          rod(point(i), point(i + 1), 0.042, trim, 6);
        }
      }
    }
    g.panel(0, g.width, 9.382, 9.595, 0, trim);
    g.ledge(-0.06, g.width + 0.06, 9.56, 9.735, -0.057, 0.162, bone);
    tri(f.at(c, 9.692, -0.018), g.at(g.width, 9.691), g.at(0, 9.691), lead);
  }
  // Close the angular bay behind the curved fanlights, including the
  // gap between the side returns which used to show sky from the court.
  f.ledge(a + 0.48, b - 0.48, 0.062, 9.439, -2.473, -2.329, shadow);
  for (const x of [a + 0.572, b - 0.572]) f.ledge(x - 0.152, x + 0.152, 0.062, 9.443, -2.46, 0.029, wall);
  f.ledge(a + 0.537, b - 0.537, 9.392, 9.489, -2.462, 0.016, trim);
  f.panel(a + 0.693, b - 0.693, 9.423, quadHeight, 0, wall);
  gablet(f, c, b - a + 0.112, quadHeight, 14.411, 5.751);
}
function south(f) {
  const w = f.width;
  bayEnd(f, 0, 6.18);
  // Keep the south arcade open, maintaining the existing player's path.
  lancet(f, 6.18, 10.02, -0.14, 4.816, 3.292, -0.14, 2.474, 4.382, 1, 'pass', bone);
  studyBay(f, 6.18, 10.02, 4.816, 7.97, 5.001, 7.246, 2, 1.421);
  studyBay(f, 6.18, 10.02, 7.97, quadHeight, 8.671, 9.929, 2, 1.238, 'attic');
  // Two oriels align with the paired lower lights. The intervening
  // windows are triplets below, pairs above, then a row of short attic
  // lights. Centres checked against the roof plan and the bronze's axis.
  const divisions = [10.02, 12.97, 17.34, 21.77, 25.99, 30.21, 34.64, 39.01, 44.61];
  for (let i = 0; i < divisions.length - 1; i++) {
    const a = divisions[i], b = divisions[i + 1];
    const projecting = i === 2 || i === 5;
    const pairBelow = projecting || i === 0;
    studyBay(f, a, b, -0.146, 4.069, 1.006, 3.362, pairBelow ? 2 : 3, pairBelow ? 1.396 : 2.128,
      projecting ? 'basement' : 'study');
    if (projecting) orielBay(f, a, b, 4.069, 8.393, false);
    else studyBay(f, a, b, 4.069, 8.393, 4.965, 7.274, 2, 1.533);
    studyBay(f, a, b, 8.393, quadHeight, 8.741, 9.964, projecting ? 2 : 3, projecting ? 1.193 : 1.76, 'attic');
    if (projecting) gablet(f, (a + b) * 0.5, 4.39, quadHeight, 13.391);
  }
  bayEnd(f, 44.61, 52.838);
  for (let i = 0; i < 3; i++) {
    const a = 52.838 + ((w - 52.838) * i) / 3;
    const b = a + (w - 52.838) / 3;
    studyBay(f, a, b, -0.14, 4.12, 1.131, 3.459, 2, 1.338);
    studyBay(f, a, b, 4.12, 8.097, 4.915, 7.337, 2, 1.267);
    studyBay(f, a, b, 8.097, quadHeight, 8.665, 9.921, 2, 1.114, 'attic');
  }
  f.ledge(6.22, 44.589, 8.302, 8.395, -0.096, 0.135, soft);
  parapet(f, quadHeight);
}
function north(f) {
  const w = f.width,
    c = w * 0.55;
  for (let i = 0; i < 10; i++) {
    const a = (i * w) / 10,
      b = ((i + 1) * w) / 10;
    if (i === 5) {
      lancet(f, a, b, -0.14, 4.711, 1.861, 0.152, 2.412, 3.628, 3, 'door');
      lancet(f, a, b, 4.711, quadHeight, 1.231, 5.296, 8.412, 9.074, 2);
      f.ledge(a + 0.268, b - 0.268, quadHeight - 0.923, quadHeight + 1.738, -0.198, 0.23, wall);
      for (const x of [a + 0.192, b - 0.192]) pier(f, x, 0.394, quadHeight + 1.628, 0.473);
      f.ledge(a + 0.164, b - 0.164, quadHeight + 1.717, quadHeight + 1.87, -0.156, 0.407, bone);
    } else {
      const gallery = i < 3;
      lancet(
        f,
        a,
        b,
        -0.14,
        4.711,
        gallery ? 3.424 : 3.215,
        gallery ? 0.204 : 1.519,
        gallery ? 2.373 : 3.543,
        gallery ? 4.164 : 3.916,
        gallery ? 3 : 4,
        gallery ? 'door' : 'glass',
      );
      if (gallery) lancet(f, a, b, 4.711, quadHeight, 2.101, 5.437, 8.197, 9.318, 2);
      else {
        for (const l of [a, (a + b) / 2])
          lancet(f, l, l + (b - a) / 2, 4.711, quadHeight, 1.049, 5.419, 8.342, 9.122, 1);
      }
    }
    if (i > 0) pier(f, a, 0.672, quadHeight - 0.609, i > 3 ? 0.549 : 0.269);
  }
  f.ledge(c - 1.161, c + 1.161, 0.084, 0.261, -0.011, 1.237, soft);
  upperLights(f);
  parapet(f, quadHeight);
}
function east(f) {
  const w = f.width,
    n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i * w) / n,
      b = ((i + 1) * w) / n;
    lancet(f, a, b, -0.14, 4.727, 2.74, 0.165, 2.479, 4.117, 3, 'door');
    lancet(f, a, b, 4.727, quadHeight, 2.03, 5.496, 8.095, 9.266, 2);
    f.ledge(a, b, 0.13, 0.235, -0.053, 0.481, trim);
  }
  parapet(f, quadHeight);
}
function theatre(f, z, h) {
  const w = f.width;
  if (w < 2.01) return f.panel(0, w, z, h, 0, wall);
  const n = Math.max(1, Math.round(w / 4.422));
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    if (z < 0) straight(f, a, b, z, h, 1.811, 0.936, 3.211, 2);
    else straight(f, a, b, z, h, 2.324, 5.857, 8.568, 3);
  }
  if (z > 0) parapet(f, h);
}
function poolAccess(f, z, h) {
  const w = f.width;
  const mid = f.at(w * 0.5, 0);
  // The two cross passages are open, with a narrow pier along the
  // north edge. A deep vestibule there would emerge into the lane.
  if (z < 0 && w > 5 && f.n.y > 0.9 && mid.y > 158) {
    f.panel(0, w, z, h, 0, wall);
    for (const i of [0, 1, 2]) {
      const x = ((i + 0.5) * w) / 3;
      f.ledge(x - 0.46, x + 0.46, 1.537, 3.341, -0.12, 0.062, trim);
      f.panel(x - 0.341, x + 0.341, 1.716, 3.211, 0.067, bronze);
      for (let j = 0; j < 9; j++)
        f.ledge(x - 0.352, x + 0.352, 1.711 + j * 0.166, 1.756 + j * 0.166, 0.062, 0.117, lead);
    }
  } else if (z < 0 && w > 5 && f.n.y > 0.9) {
    lancet(f, 0, w, z, h, 3.064, 0.164, 2.394, 4.022, 4, 'door');
    letters(f, 'HART HOUSE', w / 2, 4.341, w * 0.656, 0.234, 0.028, bone);
  } else if (w > 5 && h - z > 5.601) {
    lancet(f, 0, w, z, h, 2.156, z + 0.832, h - 2.223, h - 1.162, 2);
    parapet(f, h, 0.162);
  } else {
    f.panel(0, w, z, h, 0, wall);
    if (z > 4.1) parapet(f, h, 0.143);
  }
}
function turret(x, y) {
  const p = (i, r, h) => v(x + r * Math.cos((i * Math.PI) / 4), y + r * Math.sin((i * Math.PI) / 4), h);
  rod(v(x, y, -0.11), v(x, y, 10.436), 1.201, quarry, 8);
  for (const [lo, hi, r, m] of [
    [0.31, 1.091, 1.31, rock],
    [10.213, 10.451, 1.24, trim],
    [10.451, 10.622, 1.296, bone],
    [14.947, 15.117, 1.288, bone],
    [15.117, 15.428, 1.212, trim],
  ])
    rod(v(x, y, lo), v(x, y, hi), r, m, 8);
  for (let i = 0; i < 8; i++) {
    const a = p(i, 1.241, 0),
      b = p(i - 1, 1.241, 0),
      g = segment([a.x, a.y], [b.x, b.y]);
    g.panel(0, g.width, 10.536, 15.272, 0, trim);
    const c = g.width * 0.5;
    g.panel(c - 0.119, c + 0.119, 10.701, 13.633, 0.016, shadow);
    g.wedge(c - 0.119, c + 0.119, 13.631, 13.876, 0.018, shadow);
    g.ledge(c - 0.149, c + 0.151, 14.186, 14.543, -0.02, 0.073, quarry);
    rod(p(i, 1.257, 10.527), p(i, 1.257, 15.013), 0.069, bone, 6);
  }
}
function gymnasium(f, z, h) {
  const w = f.width;
  if (f.n.y < -0.9) {
    // Plate 2. The stair towers terminate the great south light.
    lancet(f, 0, w, z, h, 6.382, 2.74, 8.897, 12.33, 6, 'glass', bone);
    for (const t of [5.017, 7.43, 8.849]) f.ledge(w / 2 - 3.247, w / 2 + 3.247, t, t + 0.139, -0.16, 0.128, trim);
    for (let i = 0; i < 6; i++) {
      const x = w / 2 + (i - 2.5) * 1.063;
      for (const s of pair) {
        f.line(x + s * 0.451, 7.849, x, 8.623, 0.073, 0.102, bone);
        f.line(x + s * 0.45, 5.908, x, 6.347, 0.047, 0.073, rock);
      }
    }
    for (let x = 0.86; x < w - 0.36; x += 0.826) corbel(f, x, 13.3, 0.619, 0.352);
    f.wedge(0, w, h, 15.873, 0, wall);
    for (const x of [0, w]) rod(f.at(x, h, 0.181), f.at(w * 0.5, 15.887, 0.181), 0.149, bone, 6);
    for (const s of pair) {
      const p = f.at(w * 0.5 + s * 5.119, 0, 0.47);
      turret(p.x, p.y);
    }
    f.ledge(0.541, w - 0.541, 13.176, 13.371, -0.096, 0.361, bone);
  } else if (w > 27) {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      const s = Math.max(7.957, z);
      if (z < 7.831) straight(f, a, b, z, s, 2.618, 2.086, 5.354, 3);
      lancet(f, a, b, s, h, 2.61, 8.114, 11.332, 12.862, 3);
      if (i > 0) f.ledge(a - 0.413, a + 0.413, z, 13.213, -0.058, 0.369, quarry);
    }
    parapet(f, h);
  } else {
    f.panel(0, w, z, h, 0, wall);
    f.ledge(0, w, h - 0.294, h + 0.041, -0.086, 0.216, trim);
  }
}
function baths(f, z, h) {
  const w = f.width,
    p = f.at(w * 0.5, 0);
  if (w < 2.62 || z > 0 || (p.y < 136 && f.n.y < -0.929 && p.x < 804)) {
    f.panel(0, w, z, h, 0, quarry);
    return;
  }
  if (p.y > 148 && f.n.y > 0.9) {
    // Four spans flanking the pool. Glazing is high on this side.
    for (let i = 0; i < 5; i++) {
      const a = (i * w) / 5,
        b = ((i + 1) * w) / 5;
      lancet(f, a, b, z, h, 2.034, 3.041, 5.704, 6.763, 2);
      pier(f, a, 0.454, 7.39, 0.487);
    }
  } else if (p.x > 818.3) {
    lancet(f, 0, w, z, h, 4.061, 2.98, 5.378, 7.106, 4);
    for (const x of [1.003, w - 1.003]) pier(f, x, 0.691, h - 0.408, 0.636);
  } else if (p.y < 137.6 && w > 8.46) {
    for (let i = 0; i < 3; i++) {
      const a = (w * i) / 3,
        b = (w * (i + 1)) / 3;
      if (i === 1 && p.y > 111 && p.y < 126) {
        f.panel(a, b, z, 4.093, 0, quarry);
        f.ledge(a + 0.399, b - 0.399, 0.151, 3.16, -0.096, 0.079, bronze);
        for (let j = 0; j < 11; j++)
          f.ledge(a + 0.443, b - 0.441, 0.307 + j * 0.245, 0.355 + j * 0.245, 0.036, 0.141, lead);
      } else straight(f, a, b, z, 4.093, 1.175, 0.881, 2.231, 2);
      straight(f, a, b, 4.093, h, 1.747, 4.414, 6.461, 3);
    }
  } else f.panel(0, w, z, h, 0, wall);
  f.ledge(0, w, 0.45, 0.687, -0.019, 0.12, rock);
  parapet(f, h);
}
function lane(f, z, h) {
  const w = f.width;
  if (w < 7.31) {
    poolAccess(f, z, h);
    return;
  }
  for (let i = 0; i < 5; i++) {
    const a = (i * w) / 5,
      b = ((i + 1) * w) / 5;
    if (z < 0) straight(f, a, b, z, h, 2.024, 1.387, 3.467, 3);
    else lancet(f, a, b, z, h, 2.717, 5.403, 8.201, 9.449, 3);
    if (i > 0) f.ledge(a - 0.317, a + 0.317, z, h, -0.063, 0.442, quarry);
  }
  if (z > 4.1) parapet(f, h);
}
function commonRoom(f, z, h) {
  const n = 3;
  for (let i = 0; i < n; i++) {
    const a = (i * f.width) / n,
      b = ((i + 1) * f.width) / n;
    if (z < 0) lancet(f, a, b, z, h, 2.839, 0.632, 2.673, 4.42, 3, 'door');
    else lancet(f, a, b, z, h, 2.149, 5.442, 8.233, 9.484, 2);
  }
  if (z > 0) parapet(f, h);
}
// Canted front bays from the surveyed changes in azimuth. The upright
// front lights occupy two floors. Each set is separated by a carved sill
// rather than running continuously across the library and the dining room.
function libraryFront(f) {
  const w = f.width,
    p = f.at(w * 0.5, 0);
  const projected = p.y < 95.211;
  const n = Math.max(1, Math.round(w / 3.29));
  const carved = projected && w > 1.86;
  for (let j = 0; j < n; j++) {
    const a = (j * w) / n,
      b = ((j + 1) * w) / n,
      c = (a + b) * 0.5,
      lights = projected ? (carved ? 3 : 1) : 2;
    const span = projected ? w - 0.49 : 1.743;
    if (carved) {
      f.panel(a, b, -0.14, 2.67, 0, wall);
      f.ledge(a, b, 0.517, 2.717, -0.075, 0.083, quarry);
    } else straight(f, a, b, -0.14, 2.67, Math.min(1.286, w - 0.591), 0.864, 1.937, 2);
    straight(
      f,
      a,
      b,
      2.67,
      6.461,
      span,
      projected ? 2.967 : 3.261,
      projected ? 5.773 : 5.337,
      lights,
      projected ? bone : trim,
    );
    straight(
      f,
      a,
      b,
      6.461,
      10.51,
      span,
      projected ? 6.741 : 6.892,
      projected ? 9.631 : 9.004,
      lights,
      projected ? bone : trim,
    );
    // Keep fieldstone relief on the blank piers but never through a glass opening.
    place(f.at(b, 0), f.u.scale(-1), () => {
      const l = (b - a - span) * 0.5 - 0.103;
      blocks(0, b - a, -0.029, 0.173, 0.667, 0x6b625a, 11 + j, 0.251);
      for (const x of [0, b - a - l]) blocks(x, x + l, -0.019, 2.683, 9.713, 0x73695d, 97 + j, 0.257);
      if (!projected) blocks(0, b - a, -0.026, 5.679, 6.688, 0x706457, 81 + j, 0.231);
    });
    if (projected) {
      for (let i = 0; i < lights; i++) {
        const x = c + ((i + 0.5) / lights - 0.5) * span;
        f.ledge(x - 0.176, x + 0.176, 5.991, 6.417, -0.061, 0.143, quarry);
        for (const s of pair) {
          f.line(x + s * 0.175, 6.319, x, 6.481, 0.168, 0.049, bone);
          f.line(x + s * 0.174, 6.123, x, 5.963, 0.168, 0.042, bone);
          f.line(x + s * 0.228, 9.289, x, 9.604, 0.014, 0.045, bone);
        }
      }
    }
  }
  f.ledge(0, w, 2.453, 2.641, -0.057, 0.157, trim);
  f.ledge(0, w, 10.263, 10.723, -0.093, 0.114, quarry);
  parapet(f, 10.741);
  if (projected) {
    f.ledge(0, w, 5.866, 6.007, -0.013, 0.226, trim);
    f.ledge(0, w, 6.546, 6.712, -0.02, 0.231, bone);
    f.ledge(0, w, 9.76, 9.939, -0.073, 0.248, bone);
  }
}

export function hart(f, z, h, points, id) {
  if (id === 138588) return poolAccess(f, z, h);
  if (id === 138589) return gymnasium(f, z, h);
  if (id === 138591) return baths(f, z, h);
  const p = f.at(f.width * 0.5, 0),
    a = f.at(f.width, 0);
  // Preserve the original detailed ivy, entrance and west facade.
  if (
    z < 0 &&
    Math.abs(a.x - 705.28) < 0.03 &&
    Math.abs(a.y - 124.95) < 0.02 &&
    Math.abs(f.o.x - 705.31) < 0.03 &&
    Math.abs(f.o.y - 122.67) < 0.02
  )
    return;
  if (f.n.x < -0.9 && a.x < 709 && a.y < 157) return f.panel(0, f.width, z, h, 0, wall);
  // The two layers have different horizontal seams around the passages.
  // Build the four complete room elevations once, below.
  if (p.x >= 725.2 && p.x <= 785.04 && p.y > 113.32 && p.y < 134.591) return;
  if (p.x > 735.22 && p.x < 770.52 && p.y < 95.798 && f.n.y < -0.51) {
    if (z < 0) libraryFront(f);
    return;
  }
  if (p.x > 725 && p.x < 778.23 && p.y < 99.57 && f.n.y < -0.8) {
    if (p.y < 92) return;
    return f.panel(0, f.width, z, h, 0, wall);
  }
  if (p.x > 778.32 && f.n.y < -0.9 && p.y < 100.01) return commonRoom(f, z, h);
  if (p.y > 153.18 && p.x >= 712.59) return lane(f, z, h);
  if (p.x > 730.7 && p.x < 736.27 && p.y > 95.42) {
    f.panel(0, f.width, z, h, 0, quarry);
    f.ledge(0, f.width, 0.451, 0.743, -0.01, 0.084, rock);
    for (let t = 0.646; t < f.width; t += 3.063) f.ledge(t - 0.126, t + 0.128, 0.613, 4.782, -0.026, 0.127, trim);
    return;
  }
  if (p.x < 705.86 && p.y < 101.01) return f.panel(0, f.width, z, h, 0, wall);
  theatre(f, z, h);
}
function court() {
  const path = new M(0xafaaa1, 0.0214),
    joints = new M(0x887f74, 0.0214);
  for (const [x, u] of [
    [725.413, 734.331],
    [767.923, 784.983],
  ]) {
    B(x, 113.431, 0.074, u, 134.537, 0.179, path);
    for (let i = 0; i < 18; i++) {
      const y = 113.562 + i * 1.186;
      B(x, y, 0.174, u, y + 0.013, 0.184, joints);
    }
    for (let a = x + 0.116; a < u; a += 1.47) B(a, 113.43, 0.178, a + 0.014, 134.54, 0.184, joints);
  }
  for (const [x, u] of [
    [734.209, 750.203],
    [752.766, 767.904],
  ]) {
    for (const [y, t] of [
      [113.569, 123.431],
      [126.107, 134.452],
    ]) {
      B(x, y, 0.085, u, t, 0.166, new M(0x577341, 0.0217));
      B(x, y, 0.118, u, y + 0.118, 0.211, path);
      B(x, t - 0.115, 0.119, u, t, 0.211, path);
      for (const a of [x, u]) B(a - 0.049, y, 0.109, a + 0.049, t, 0.213, path);
    }
  }
  // Low stone retaining edges leave the established cross routes open.
  for (const x of [734.183, 768.319])
    for (const [a, b] of [
      [116.672, 122.638],
      [126.812, 132.103],
    ]) {
      B(x - 0.229, a, 0.15, x + 0.229, b, 0.668, wall);
      B(x - 0.268, a - 0.077, 0.665, x + 0.268, b + 0.077, 0.744, trim);
      for (const y of [a, b]) {
        B(x - 0.398, y - 0.398, 0.117, x + 0.398, y + 0.398, 0.832, quarry);
        B(x - 0.436, y - 0.436, 0.805, x + 0.436, y + 0.436, 0.946, limestone);
        rod(v(x, y, 0.944), v(x, y, 1.093), 0.612, trim, 4, 0.129);
      }
    }
  for (const [x, u] of [
    [736, 740.57],
    [745.179, 749.417],
    [753.124, 758.971],
    [761.881, 767.076],
  ])
    shrubs(x, u, 114.076, 0.186, 0.291);
  B(749.297, 122.664, 0.162, 753.747, 126.559, 0.184, stoneWalk);
  B(748.668, 123.441, 0.161, 754.359, 125.993, 0.189, stoneWalk);
  for (const x of [749.127, 753.91])
    for (const y of [122.307, 127.08]) {
      rod(v(x, y, 0.157), v(x, y, 0.532), 0.181, ash, 9, 0.368);
      rod(v(x, y, 0.508), v(x, y, 0.616), 0.387, light, 9);
      for (let i = 0; i < 7; i++) {
        const a = v(x + 0.241 * Math.cos(i), y + 0.241 * Math.sin(i), 0.724 + 0.094 * (i % 3));
        rod(v(x, y, 0.602), a, 0.11, new M(0x476639, 0.0217), 5, 0.16);
        rod(a, a.add(Z.scale(0.074)), 0.102, new M(i % 2 ? 0xd4a343 : 0xa43b3b, 0.0217), 6);
      }
    }
}
function poolGlass() {
  const x0 = 791.756,
    x1 = 813.925,
    y = 144.109;
  for (const s of pair) {
    const p = (x, t) => v(x, y + s * t, 9.829 - 0.439 * t);
    for (let i = 0; i < 19; i++) {
      const x = x0 + ((x1 - x0) * i) / 19,
        u = x0 + ((x1 - x0) * (i + 1)) / 19;
      const pts = [p(x, 0), p(u, 0), p(u, 3.816), p(x, 3.816)];
      quad(...(s > 0 ? pts : pts.reverse()), glass);
      rod(p(x, 0), p(x, 3.836), 0.048, lead, 6);
    }
    for (const t of [1.811, 2.761, 3.815]) rod(p(x0, t), p(x1, t), 0.05, trim, 6);
  }
  B(x0 - 0.091, y - 3.914, 7.992, x1 + 0.071, y + 3.928, 8.105, shadow);
  for (const x of [x0, x1]) {
    const pts = [v(x, y - 3.817, 8.119), v(x, y + 3.817, 8.119), v(x, y, 9.839)];
    tri(...(x === x1 ? pts : pts.reverse()), lead);
  }
}
export function hartCourt() {
  west(segment([725.37, 134.47], [725.44, 113.39]));
  east(segment([784.94, 113.48], [784.88, 134.55]));
  north(segment([784.88, 134.55], [725.37, 134.47]));
  south(segment([725.44, 113.39], [784.94, 113.48]));
  court();
  hartGarden();
  for (const [x, u, y] of [
    [735.72, 741.761, 94.641],
    [747.275, 755.847, 94.342],
    [762.184, 768.942, 94.679],
  ])
    shrubs(x, u, y, 0.142, 0.729);
  poolGlass();
  // A shallow paired pitch with a copper centre strap over the gym.
  for (const s of pair) {
    const y0 = 98.083,
      y1 = 135.1,
      x = 797.053;
    const p = (y, t) => v(x + s * t, y, 15.916 - t * 0.241);
    const pts = [p(y0, 0), p(y1, 0), p(y1, 6.688), p(y0, 6.688)];
    quad(...(s < 0 ? pts : pts.reverse()), new M(0x7c7774, 0.381));
    for (let y = y0; y < y1; y += 1.142) rod(p(y, 0), p(y, 6.711), 0.029, lead, 5);
    const a = p(y1, 6.688);
    tri(a, p(y1, 0), v(x, y1, 14.161), quarry);
  }
  B(796.422, 98.075, 15.789, 797.672, 135.108, 15.978, copper);
  for (const [x, y, w, d] of [
    [805.183, 103.665, 6.786, 2.481],
    [806.627, 107.174, 6.887, 2.981],
    [807.412, 115.844, 6.729, 4.148],
    [805.638, 121.476, 3.224, 4.283],
    [810.13, 126.033, 3.274, 4.821],
  ]) {
    B(x, y, 8.01, x + w, y + d, 9.197, lead);
    B(x - 0.097, y - 0.083, 9.181, x + w + 0.104, y + d + 0.089, 9.341, ash);
    for (let a = x + 0.211; a < x + w - 0.479; a += 0.442)
      B(a, y - 0.049, 8.307, a + 0.139, y + 0.011, 9.024, shadow);
  }
  for (let i = 0; i < 6; i++) {
    const x = 749.079 + i * 0.828;
    B(x - 0.254, 153.074, 10.477, x + 0.253, 153.803, 16.317, wall);
    B(x - 0.327, 152.923, 16.247, x + 0.307, 153.923, 16.479, bone);
    B(x - 0.184, 153.117, 16.474, x + 0.176, 153.671, 16.504, shadow);
  }
  for (const [x, y] of [
    [735.714, 144.441],
    [750.362, 147.029],
  ]) {
    rod(v(x, y, 15.082), v(x, y, 16.741), 0.292, lead, 8);
    rod(v(x, y, 16.729), v(x, y, 17.039), 0.458, copper, 8, 0.096);
  }
}
// Separate thresholds correspond to the two marked flights in the survey.
// The historic west door has a flush triple light and a recessed stone
// surround. The east door has a projecting oriel on stepped corbels.
export function hartPorch(east) {
  const w = 6.772,
    c = w / 2,
    f = segment(east ? [777.263, 91.341] : [732.338, 91.396], east ? [770.491, 91.341] : [725.566, 91.396]);
  const stair = east ? hartEast : hartWest,
    h = stairTop(stair),
    r = east ? 1.247 : 1.096;
  const m = east ? 5.271 : 5.674,
    t = east ? 11.941 : 11.787;
  for (const [a, b] of [
    [0.012, c - r - 0.154],
    [c + r + 0.154, w - 0.012],
  ]) {
    place(f.at(b, 0), f.u.scale(-1), () =>
      blocks(0, b - a, -0.021, 0.294, 10.445, 0x726b5c, Math.round(a * 2003), 0.284),
    );
  }
  lancet(f, 0, w, -0.14, m, r * 2, h, h + 1.857, h + 3.244, 2, 'door', bone);
  for (const s of pair) {
    const u = c + s * (r + 0.187);
    f.ledge(u - 0.091, u + 0.091, h, h + 1.993, -0.03, 0.232, bone);
    f.ledge(u - 0.193, u + 0.193, h + 1.771, h + 1.963, -0.098, 0.302, trim);
    f.ledge(c + s * (r + 0.296) - 0.141, c + s * (r + 0.296) + 0.141, h, h + 0.442, -0.044, 0.292, trim);
  }
  if (east) {
    oriel(f, c - 1.733, c + 1.733, m, t, 0.811);
    const g = shift(f, 0.851);
    for (let j = -1; j <= 1; j++) {
      const u = c + j * 0.792;
      g.ledge(u - 0.356, u + 0.356, 6.341, 6.861, -0.083, 0.113, trim);
      for (const s of pair) g.line(u + s * 0.237, 6.766, u, 6.403, 0.131, 0.065, bone);
    }
  } else {
    lancet(f, 0, w, m, t, 2.941, 5.991, 8.197, 9.957, 3, 'glass', limestone);
    southScreen(f, c, h);
    stairLamps(f, c, stair.half, stair.y - stair.count * stair.tread);
  }
  f.ledge(0, w, 10.438, t, -6.947, -0.028, wall);
  // The parapet returns to the flat rear roof. Close the sloping cap
  // and its far cheek above the visible masonry.
  const a = f.at(0, t, 0.014),
    b = f.at(w, t, 0.014),
    top = f.at(c, t + 0.976, 0.014),
    rear = f.n.scale(-6.969);
  quad(a, a.add(rear), top.add(rear), top, lead);
  quad(top, top.add(rear), b.add(rear), b, lead);
  // Rolled lead seams over both shallow falls, tucked behind the parapet.
  for (const p of [a, top, b]) rod(p, p.add(rear), p === top ? 0.064 : 0.045, metal, 7);
  for (let i = 1; i < 10; i++) {
    const seam = rear.scale(i / 10).add(Z.scale(0.011));
    for (const p of [a, b]) rod(p.add(seam), top.add(seam), 0.022, metal, 5);
  }
  tri(a.add(rear), b.add(rear), top.add(rear), wall);
  parapet(f, t);
  f.wedge(0, w, t, t + 0.976, 0.009, wall);
  for (const x of [0, w]) rod(f.at(x, t, 0.192), f.at(c, t + 0.981, 0.192), 0.124, bone, 6);
  emitter(f.at(c, h + 2.511, -0.196), 4.184, 2.497, 0xffdb95, 3);
  const landingY = stair.y,
    foot = stair.y - stair.count * stair.tread,
    x = stair.x,
    half = stair.half;
  B(x - half, landingY, 0.068, x + half, 91.893, h, rock);
  for (let j = 0; j < stair.count; j++) {
    const y = landingY - j * stair.tread,
      z = h - j * stair.rise;
    B(x - half, y - stair.tread, 0.031, x + half, y, z - 0.056, rock);
    B(x - half - 0.017, y - stair.tread - 0.011, z - 0.059, x + half + 0.016, y, z, trim);
  }
  for (const s of pair) {
    const u = x + s * (half - 0.144);
    const a = v(u, foot, approach + 0.919),
      b = v(u, landingY, h + 0.919);
    rod(a, b, 0.034, bronze, 7);
    rod(a.sub(Z.scale(0.276)), b.sub(Z.scale(0.276)), 0.026, bronze, 6);
    for (let j = 0; j <= 4; j++) {
      const t = a.add(b.sub(a).scale(j / 4));
      rod(t.sub(Z.scale(1.004)), t, 0.032, bronze, 6);
    }
    if (!east || s > 0) {
      const y = x + s * (half + 0.136);
      B(y - 0.193, landingY, 0.085, y + 0.193, 91.267, h + 0.516, wall);
      B(y - 0.246, landingY - 0.016, h + 0.475, y + 0.246, 91.276, h + 0.626, bone);
    }
  }
  if (east) {
    const a = hartRampStart,
      b = x - half,
      c = hartRampY,
      d = c + 1.689;
    quad(v(a, c, approach), v(b, c, h), v(b, d, h), v(a, d, approach), ash);
    for (const y of [c, d]) {
      const edge = v(a, y, approach),
        end = v(b, y, h),
        pa = v(a, y, 0.128),
        pb = v(b, y, 0.128);
      const pts = [pa, pb, end, edge];
      quad(...(y === c ? pts : pts.reverse()), quarry);
      for (const t of [0.571, 0.982]) rod(edge.add(Z.scale(t)), end.add(Z.scale(t)), 0.034, metal, 7);
      for (let j = 0; j <= 8; j++) {
        const t = edge.add(end.sub(edge).scale(j / 8));
        rod(t, t.add(Z.scale(0.986)), 0.03, metal, 6);
      }
    }
  }
}
export function hartCasement(f, a, b, lo, hi, n) {
  reveal(f, a, b, lo, hi, { plane: -0.177, frame: bronze, divisions: n, glass, depth: 1.51 });
  frame(f, a, b, lo, hi, n);
}
