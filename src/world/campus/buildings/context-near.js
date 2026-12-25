// The original pedestrian viewpoints stop at Willcocks and St George.
// A side street, a laneway and a courtyard need the same opening depth
// when approached from the opposite direction. Keep each survey wall on
// its own plane, give the room a checked depth, and retain all roof caps.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { routes, links } from '../../../simulation/campus/plan.js';
import { paths } from '../../../simulation/campus/north-routes.js';
import { lineDist } from '../../../simulation/campus/paths.js';
import { contains } from './context-skin.js';
import { Dice, place } from './design.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { B, quad, face, rod } from '../core/geometry.js';
import { labBay } from './lab-bays.js';

const routesToFront = [
  ...routes,
  ...links,
  ...paths.map((q) => [q.x, q.y, q.u, q.v]),
  [144.71, -415, 144.71, 320],
  [0, -89, 0, 192],
  [12, 41, 121, 41],
  [2, -40, 115, -40],
  [58, 206.4, 319, 206.4],
  [319, -131, 318, 307],
  [465, -281, 462, 341],
  [533, 90, 533, 247],
  [486, 134, 547, 134],
  [42, -102, 160, -102],
];
const stone = new M(0xc2b6a4, 0.0212),
  alloy = new M(0x767778, 0.421),
  frame = new M(0x34373a, 0.296);
const board = new M(0x353839, 0.225),
  cream = new M(0xcfc7b8, 0.0214),
  ruled = new M(0xb9aa9d, 0.128);
const spadinaShops = new Set([139092, 139093, 139098, 139102, 139591]);
const centre = new Set([138806, 138807, 138808, 138811, 138812, 138813, 138814]);
const instruments = { sites: new Set(), faces: 0, windows: 0, shops: 0 };
export function contextTotals() {
  const { sites, faces, windows, shops } = instruments;
  return { sites: sites.size, faces, windows, shops };
}

function within(w, p, depth) {
  // Do not open through a very narrow return or back outside on a corner.
  const d = Math.min(w.width * 0.24, Math.max(0.35, depth * 0.6));
  return [d, w.width * 0.5, w.width - d].every((x) => contains(p, w.at(x, 0, -depth)));
}

function reach(w) {
  let best = 100;
  for (const t of [0.089, 0.5, 0.911]) {
    const p = w.at(t * w.width, 0, 2.52);
    for (const path of routesToFront) {
      const d = lineDist(p.x, p.y, path);
      if (d < best) best = d;
    }
  }
  return best;
}

function pane(w, a, b, z, h, room, dice, house, near) {
  const back = room;
  const trim = house ? new M(dice.pick([0xc6bdb0, 0x9e8c78, 0xd9cbb4, 0xb8aa8b]), 0.0218) : frame;
  const inner = new M(dice.pick([0x4a4440, 0x50494a, 0x514e4a, 0x4f5151, 0x393737, 0x61584e]), 0.12);
  for (const x of [a, b]) {
    const origin = w.at(x, z);
    face(origin, w.n.scale(-back), Z.scale(h - z), ruled);
    w.panel(x - 0.039, x + 0.039, z, h, 0.012, trim);
  }
  for (const level of [z, h]) face(w.at(a, level), w.u.scale(b - a), w.n.scale(-back), stone);
  w.panel(a, b, z, h, -back, inner);
  w.panel(a, b, z, h, -0.071, glazing(z < 3 ? shopPane : upperPane));
  const cross = z + (h - z) * (house ? 0.574 : 0.713);
  w.panel(a, b, cross - 0.027, cross + 0.034, 0.017, trim);
  if (b - a > 1.29 || house) w.panel((a + b) / 2 - 0.024, (a + b) / 2 + 0.024, z, h, 0.019, trim);
  w.ledge(a - 0.116, b + 0.11, z - 0.098, z + 0.012, -0.107, 0.146, stone);
  w.panel(a - 0.058, b + 0.058, h - 0.012, h + 0.077, 0.042, trim);
  if (dice.sample() < 0.676) {
    const t = h - (h - z) * dice.sample(0.101, 0.713);
    w.panel(a, b, t, h, -0.226, new M(dice.pick([0x918c7d, 0x968c76, 0x665e53, 0xb9ac9b, 0x9e9a96])));
    w.panel(a, b, t, t + 0.024, -0.209, board);
    if (near) for (let v = t + 0.11; v < h; v += 0.166) w.panel(a, b, v, v + 0.014, -0.219, new M(0x7c776e, 0.118));
  }
  if (near) {
    w.ledge(a + 0.029, b - 0.031, z + 0.123, z + 0.181, -back + 0.023, -back * 0.531, new M(0x82674e, 0.0218));
    const centre = dice.sample(a + 0.091, b - 0.313);
    const paint = new M(dice.pick([0x67524b, 0x685740, 0x543d38]));
    w.panel(centre, centre + 0.248, z + 0.183, z + 0.447, -back * 0.642, paint);
    w.panel(centre + 0.047, centre + 0.2, z + 0.264, z + 0.29, -back * 0.623, cream);
  }
  if (dice.sample() < 0.225) w.panel(a + 0.154, b - 0.121, h - 0.181, h - 0.144, -back * 0.827, new M(0xffd4a4, 1.367));
  instruments.windows++;
}

// #167, 165 s. Thin bands of concrete turn round the recessed glass base
// at the north-east corner. Preserve the visible warm free-standing deck.
function harbord(w, p, z, h) {
  const west = w.n.x < -0.92,
    south = w.n.y < -0.92;
  const shop = spadinaShops.has(p.id) && (w.n.x > 0.817 || south);
  const lab = centre.has(p.id) && (west || south);
  // The 1.94 m setback joins the east shop return at right angles. Its
  // corner pier occupies the whole recess, so it cannot accept a window.
  if (shop && p.id === 139102 && south && w.width < 2.27 && z < 0.129 && h >= 4.28) {
    const W = w.width;
    w.panel(0, W, 0.016, 3.784, 0, new M(0x813f34, 0.0215));
    w.ledge(0, W, 0.051, 0.336, -0.013, 0.038, stone);
    w.ledge(0.032, W, 3.596, 3.828, -0.027, 0.121, alloy);
    w.ledge(0.023, W, 3.088, 3.604, -0.037, 0.093, new M(0x553430, 0.246));
    const c = W * 0.506;
    w.ledge(c - 0.432, c + 0.432, 0.678, 1.037, 0.011, 0.061, frame);
    for (let i = 0; i < 6; i++) {
      const v = 0.711 + i * 0.051;
      w.ledge(c - 0.401, c + 0.401, v, v + 0.022, 0.05, 0.089, alloy);
    }
    // Wrap the corner cap without tenant or street names inferred from afar.
    w.ledge(c - 0.248, c + 0.248, 2.046, 2.309, 0.012, 0.057, frame);
    w.ledge(c - 0.216, c + 0.216, 2.083, 2.268, 0.051, 0.079, new M(0xf1dcc0, 1.53));
    w.ledge(c - 0.269, c + 0.269, 2.283, 2.334, 0.04, 0.146, alloy);
    return 3.784;
  }
  if (!(shop || lab) || w.width < 2.27 || z > 0.129 || h < 4.28) return false;
  const W = w.width;
  const top = shop ? 3.784 : 4.378;
  const material = shop ? new M(0x813f34, 0.0215) : cream;
  const depth = within(w, p, 1.49) ? 1.411 : within(w, p, 0.872) ? 0.781 : 0.422;
  const fascia = shop ? new M(0x542c27, 0.247) : frame;
  place(w.at(W, 0), w.u.scale(-1), () => {
    B(0, -0.006, -0.076, W, depth, 0.236, stone);
    B(0, -0.028, top - 0.695, W, depth, top, material);
    B(0, -0.288, top - 0.169, W, 0.063, top + 0.079, alloy);
    const n = Math.max(1, Math.round(W / (shop ? 4.738 : 5.462)));
    for (let i = 0; i < n; i++) {
      const l = (i * W) / n,
        r = ((i + 1) * W) / n;
      const door = shop || i % 4 === 0;
      const color = shop ? new M([0x542522, 0x582728, 0x4a3631, 0x553430, 0x372d25][(i + p.id) % 5], 0.25) : frame;
      B(l, -0.023, 0.173, l + 0.176, depth, top - 0.484, material);
      B(r - 0.104, -0.004, 0.167, r, depth, top - 0.601, material);
      const a = l + 0.162,
        b = r - 0.099;
      const d = shop ? 0.14 : 0.238;
      labBay(a, b, d, door ? 0.227 : 0.517, top - 0.646, depth, i * 1477 + p.id, door ? 'entry' : 'desk');
      if (!door) B(a, 0.004, 0.221, b, depth, 0.529, cream);
      const leaves = door ? 1 : Math.max(2, Math.ceil((b - a) / 1.58));
      if (door) {
        const stop = a + Math.min(1.186, (b - a) * 0.507);
        B(stop - 0.053, d - 0.114, 0.215, stop + 0.052, d + 0.09, top - 0.601, frame);
        B(stop - 0.149, d - 0.217, 0.971, stop - 0.124, d - 0.105, 1.614, alloy);
        B(a, d - 0.142, 0.242, stop, d + 0.061, 0.393, color);
        B(stop, d - 0.101, 0.231, b, d + 0.068, 0.581, material);
      } else {
        for (let j = 1; j < leaves; j++) {
          const x = a + (j * (b - a)) / leaves;
          B(x - 0.035, d - 0.053, 0.429, x + 0.034, d + 0.052, top - 0.59, frame);
        }
      }
      B(a, d - 0.091, 2.601, b, d + 0.141, 2.686, frame);
      if (shop) {
        B(l + 0.016, -0.266, top - 0.726, r - 0.013, 0.121, top - 0.147, color);
        B(l + 0.018, -0.292, top - 0.181, r - 0.011, -0.136, top - 0.133, alloy);
        B(l + 0.038, -0.408, top - 0.758, r - 0.043, -0.014, top - 0.681, fascia);
        for (const t of [a + 0.25, b - 0.249])
          B(t - 0.079, -0.304, top - 0.797, t + 0.078, -0.117, top - 0.747, new M(0xffe2b6, 1.369));
      }
      if (lab && west && p.id === 138806 && i % 3 === 1) {
        B(a + 0.193, -0.728, 0.119, b - 0.142, -0.06, 1.139, board);
        for (let k = 0; k < 12; k++) {
          const v = 0.181 + k * 0.081;
          B(a + 0.176, -0.768, v, b - 0.127, -0.693, v + 0.069, new M(k % 3 ? 0x966c49 : 0x866148, 0.0218));
        }
        B(a + 0.172, -0.787, 1.106, b - 0.131, 0.007, 1.171, stone);
      }
      instruments.shops++;
    }
    if (lab) {
      B(-0.073, -0.841, top - 0.214, W + 0.055, 0.167, top + 0.137, alloy);
      B(-0.068, -0.813, top - 0.242, W + 0.037, -0.227, top - 0.189, cream);
      for (let x = 1.161; x < W - 0.091; x += 2.271)
        B(x - 0.291, -0.651, top - 0.286, x + 0.265, -0.557, top - 0.229, new M(0xffe8c8, 1.413));
    }
  });
  return top;
}

export function nearby(w, p, style, base, h, seed) {
  if (w.width < 1.77 || h < 3.115 || h - base < 1.757) return false;
  const home = p.height < 11.6 && p.left < 128;
  const stacked = p.id >= 139593 && p.id <= 139599;
  const shop = spadinaShops.has(p.id);
  const screen = centre.has(p.id);
  const special = screen || stacked || shop;
  const hub = w.at(w.width / 2, 0);
  if (!special && (hub.x < -83 || hub.y < -455 || hub.y > 346 || hub.x > 570)) return false;
  const distance = special ? 1 : reach(w);
  if (!special && distance > 34.1) return false;
  const W = w.width;
  const depth = within(w, p, 0.967) ? 0.896 : within(w, p, 0.581) ? 0.498 : 0;
  if (!depth) return false;
  const wall = screen
    ? new M(0x756f6a, 0.0214)
    : stacked
      ? new M(0xd8d7d1, 0.0214)
      : shop
        ? new M(0x773e32, 0.0215)
        : style.brick;
  const dice = new Dice((seed ^ 3151466259) >>> 0);
  const first = harbord(w, p, base, h);
  const low = first || base - 0.068;
  const count = Math.max(1, Math.round(W / (screen ? 3.491 : home ? 2.905 : 3.462)));
  const pitch = W / count;
  const floors = Math.max(1, Math.round((h - low) / (screen ? 3.744 : home ? 3.146 : 3.432)));
  const step = (h - low) / floors;
  w.ledge(0, W, h - 0.093, h + 0.14, -0.017, 0.209, stone);
  for (let j = 0; j < floors; j++) {
    const bottom = low + j * step;
    const z = bottom + step * (screen ? 0.082 : stacked ? 0.206 : 0.284);
    const head = bottom + step * (screen ? 0.918 : 0.834);
    const row = screen ? frame : wall;
    w.panel(0, W, bottom, z, 0, row);
    w.panel(0, W, head, bottom + step, 0, row);
    for (let i = 0; i < count; i++) {
      const l = i * pitch,
        r = l + pitch;
      const gap = pitch * (screen ? 0.057 : stacked ? 0.128 : home ? 0.288 : 0.216);
      const a = l + gap,
        b = r - gap;
      w.panel(l, a, z, head, 0, row);
      w.panel(b, r, z, head, 0, row);
      if (j < 3 || special) pane(w, a, b, z, head, depth, dice, home, j === 0 && distance < 19);
      else {
        w.panel(a, b, z, head, -0.21, new M(dice.pick([0x53534e, 0x534a44, 0x393a3c]), 0.16));
        w.panel(a, b, z, head, -0.023, glazing(upperPane));
        for (const t of [a, b]) face(w.at(t, z), w.n.scale(-0.21), Z.scale(head - z), stone);
        for (const t of [z, head]) face(w.at(a, t), w.u.scale(b - a), w.n.scale(-0.21), stone);
        w.panel((l + r) / 2 - 0.031, (l + r) / 2 + 0.031, z, head, 0.021, frame);
        instruments.windows++;
      }
    }
    if (screen) {
      const levels = j % 2 ? 3 : 2;
      for (let k = 0; k < levels; k++) {
        const v = bottom + (step * k) / levels;
        w.ledge(-0.04, W + 0.042, v - 0.077, v + 0.043, -0.11, 0.723, alloy);
        w.panel(0, W, v - 0.055, v + 0.038, 0.729, ruled);
      }
    }
    if (shop || stacked) w.ledge(0.016, W - 0.013, bottom - 0.047, bottom + 0.072, -0.058, 0.116, shop ? stone : cream);
  }
  if (base < 0.3 && !first) w.panel(0, W, 0.029, 0.535, 0.022, stone);
  if (W > 3.331 && distance < 26 && !screen && !stacked) {
    const a = W - 0.219;
    rod(w.at(a, 0.226, 0.123), w.at(a, h + 0.031, 0.123), 0.051, alloy, 7);
    for (let v = 0.397; v < h - 0.063; v += 2.915) w.ledge(a - 0.072, a + 0.071, v, v + 0.049, 0.005, 0.188, frame);
  }
  instruments.sites.add(p.id);
  instruments.faces++;
  return true;
}
