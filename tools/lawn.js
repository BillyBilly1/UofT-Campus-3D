// Sample the authored ground, not the navigation grid. Kept entirely on
// the authoring side. XY is the local Campus frame, Z is in metres.
import { modelCount, diameter } from '../src/world/campus/landscape/tree-sites.js';
import { fields } from '../src/world/campus/landscape/turf.js';
import { axis } from '../src/simulation/campus/plan.js';

const left = -40,
  bottom = -464,
  width = 1440 * 8,
  height = 1184 * 8;
const mask = 8191,
  shift = 1024;

// Both tags are also used for brown mulch, flower beds and hockey pitches.
// Varsity has a green synthetic field. Don't let shoots stick through its lines.
function family(tag, rgb) {
  if (Math.abs(tag - 0.0217) > 0.00001 && Math.abs(tag + 0.693) > 0.00001) return 0;
  const r = (rgb >>> 16) & 255,
    g = (rgb >>> 8) & 255,
    b = rgb & 255;
  if (g < r + 5 || g < b * 1.46 || rgb === 0x416137) return 0;
  return (g < 90 ? 1 : g < 108 ? 2 : 3) << 13;
}

function ground(mesh) {
  const levels = new Uint16Array(width * height);
  const { pages, size, length, words } = mesh.core.raw;
  for (let i = 0; i < length; i += 3) {
    const id = Math.floor(i / size),
      f = pages[id],
      k = (i % size) * 12;
    if (words[id][k + 11]) continue;
    const z = f[k + 2];

    const j = ((i + 1) % size) * 12,
      m = ((i + 2) % size) * 12;
    const g = j > k ? f : pages[id + 1],
      h = m > k ? f : pages[id + 1];
    const x = f[k],
      y = f[k + 1];
    const ux = g[j] - x,
      uy = g[j + 1] - y,
      vx = h[m] - x,
      vy = h[m + 1] - y;
    const area = ux * vy - vx * uy;
    if (area <= 1e-7) continue;
    const uz = g[j + 2] - z,
      vz = h[m + 2] - z;
    // Include overhead building envelopes, even when the pavement plane
    // extends below a hollow shell. Ignore only tiny details far above it.
    if ((Math.min(z, z + uz, z + vz) > 5.8 && area < 0.08) || Math.max(z, z + uz, z + vz) < -0.161) continue;
    // Very narrow metal rails and socket lips can fall between adjacent
    // sample centres. Mark every cell touched by their low projections.
    const tag = f[k + 10];
    const pad = tag >= 0.28 && tag < 1.01 && z > 0.02 && z < 1.24 && area < 0.24 ? 0.5 : 0;
    const x0 = (x - left) * 8 - 0.5,
      y0 = (y - bottom) * 8 - 0.5;
    const minX = Math.max(0, Math.ceil(x0 + 8 * Math.min(0, ux, vx) - pad)),
      maxX = Math.min(width - 1, Math.floor(x0 + 8 * Math.max(0, ux, vx) + pad));
    const minY = Math.max(0, Math.ceil(y0 + 8 * Math.min(0, uy, vy) - pad)),
      maxY = Math.min(height - 1, Math.floor(y0 + 8 * Math.max(0, uy, vy) + pad));
    if (minX > maxX || minY > maxY) continue;
    const dx = (uz * vy - vz * uy) / area,
      dy = (vz * ux - uz * vx) / area;
    // The lower green skirt (.054 m) is outside the surveyed campus.
    const skirt = Math.abs(z - 0.054) < 1e-5 && !uz && !vz;
    const kind =
      dx * dx + dy * dy > 0.38 || z < 0 || z > 4.9 || skirt || area < 0.003
        ? 0
        : family(tag, words[id][k + 8] & 0xffffff);
    const A = -1e-7 - pad * (Math.abs(vx) + Math.abs(vy));
    const B = -1e-7 - pad * (Math.abs(ux) + Math.abs(uy));
    const edge = 8 * area + 1e-7 + pad * (Math.abs(ux - vx) + Math.abs(uy - vy));
    const cap = (z + Math.max(0, uz, vz)) * 1000 + shift;
    for (let row = minY; row <= maxY; row++) {
      const ry = row - y0;
      let a = (minX - x0) * vy - ry * vx,
        b = ry * ux - (minX - x0) * uy,
        idx = row * width + minX;
      let level = (z + ((minX - x0) * dx + ry * dy) * 0.125) * 1000 + shift;
      for (let col = minX; col <= maxX; col++, idx++, a += vy, b -= uy, level += dx * 125) {
        if (a < A || b < B || a + b > edge || (!pad && level < 1)) continue;
        const mm = Math.min(mask, Math.round(pad ? cap : level));
        const current = levels[idx] & mask;
        if (mm > current || (!kind && mm === current)) levels[idx] = mm | kind;
      }
    }
  }
  // The Common and the verge along Willcocks already have hand-shaped
  // swales, wear at shortcuts, individual twigs and their own tuft instances.
  // Exclude the actual planting strips, including their bare shoulders.
  for (const patch of fields) {
    const first = Math.max(0, Math.floor((patch.start - left) * 8));
    const last = Math.min(width - 1, Math.ceil((patch.end - left) * 8) - 1);
    for (let x = first; x <= last; x++) {
      const centre = axis(left + (x + 0.5) / 8) - bottom;
      const low = Math.max(0, Math.floor((centre + patch.lo) * 8));
      const high = Math.min(height, Math.ceil((centre + patch.hi) * 8));
      for (let y = low; y < high; y++) levels[y * width + x] = 0;
    }
  }
  // Instance grass must not grow through cast-iron surrounds, already
  // planted root balls or the soil under a staked sapling. Several kinds
  // of base can share one tree centre. Read their actual prototype extents.
  const radii = new Map();
  const trunks = new Map();
  const centre = (p) => Math.round(p.x * 1000) * 2 ** 21 + Math.round(p.y * 1000);
  for (const tree of mesh.grove.placements) {
    if (tree.model < modelCount) trunks.set(centre(tree.origin), 0);
  }
  for (const part of mesh.grove.placements) {
    const key = centre(part.origin);
    if (!trunks.has(key)) continue;
    if (!radii.has(part.model)) {
      let extent = 0;
      const proto = mesh.grove.high[part.model];
      for (let i = 0; i < proto.length; i++) {
        const p = proto[i].p;
        if (p.z < -0.064 || p.z > 0.12) continue;
        extent = Math.max(extent, p.x * p.x + p.y * p.y);
      }
      radii.set(part.model, Math.sqrt(extent));
    }
    trunks.set(key, Math.max(trunks.get(key), radii.get(part.model) * part.scaleXY));
  }
  for (const tree of mesh.grove.placements) {
    if (tree.model >= modelCount) continue;
    const radius = Math.max(
      tree.grated ? 1.15 : tree.staked ? 0.56 : 0.44,
      diameter[tree.model] * tree.scaleXY * 0.005 + 0.32,
      trunks.get(centre(tree.origin)) + 0.068,
    );
    const cx = (tree.origin.x - left) * 8 - 0.5,
      cy = (tree.origin.y - bottom) * 8 - 0.5,
      r = radius * 8;
    for (let y = Math.max(0, Math.ceil(cy - r)); y <= Math.min(height - 1, cy + r); y++) {
      for (let x = Math.max(0, Math.ceil(cx - r)); x <= Math.min(width - 1, cx + r); x++) {
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) levels[y * width + x] = 0;
      }
    }
  }
  // Small pole sockets and other solid footings may be narrower than a
  // sample. The large collision envelopes are not actual roof footprints.
  for (const box of mesh.boxes) {
    if (box.right - box.left > 2 || box.top - box.bottom > 2) continue;
    const x0 = Math.max(0, Math.ceil((box.left - left) * 8 - 1)),
      x1 = Math.min(width, Math.ceil((box.right - left) * 8));
    const y0 = Math.max(0, Math.ceil((box.bottom - bottom) * 8 - 1)),
      y1 = Math.min(height, Math.ceil((box.top - bottom) * 8));
    if (x1 <= x0) continue;
    for (let row = y0; row < y1; row++) levels.fill(0, width * row + x0, width * row + x1);
  }
  return levels;
}

// One centimetre of unsupported vertical separation is already visible
// on a grass blade. Keep a full empty guard cell before a change of surface.
function interior(heights, k) {
  const here = heights[k],
    z = here & mask;
  if (here <= mask) return 0;
  const sx = Math.round(((heights[k + 1] & mask) - (heights[k - 1] & mask)) * 0.5);
  const sy = Math.round(((heights[k + width] & mask) - (heights[k - width] & mask)) * 0.5);
  if (Math.abs(sx) > 84 || Math.abs(sy) > 84) return 0;
  // No shared blade root over steps, hard edges or sharply folded terrain.
  const radius = sx || sy ? 2 : 1;
  for (let row = -radius; row <= radius; row++)
    for (let col = -radius; col <= radius; col++) {
      const neighbour = heights[k + row * width + col];
      if (!(neighbour > mask) || Math.abs((neighbour & mask) - z - sx * col - sy * row) > 3) return 0;
    }
  return here | ((sx & 255) << 16) | (sy << 24);
}

export function lawn(zone, mesh) {
  if (zone !== 'Campus') throw Error('The lawn grid is in Campus coordinates');
  const levels = ground(mesh),
    stats = [0, 0, 0, 0],
    words = [0x47525732, 0];
  const tile = new Int32Array(4096);
  for (let row = 0; row < height; row += 64) {
    for (let col = 0; col < width; col += 64) {
      let count = 0,
        p = 0;
      for (let j = 0; j < 64; j++) {
        const first = (row + j) * width + col;
        for (let i = 0; i < 64; i++) {
          const value = interior(levels, first + i);
          tile[p++] = value;
          if (value) {
            count++;
            stats[(value >>> 13) & 3]++;
          }
        }
      }
      if (!count) continue;
      const x = col / 8 + left,
        y = row / 8 + bottom;
      words.push((x << 16) | (y & 65535), 0);
      const start = words.length;
      for (let i = 0; i < 4096; ) {
        const a = i,
          value = tile[i++];
        while (i < 4096 && value === tile[i]) i++;
        const slope = value >>> 16;
        words.push(((i - a) << 16) | (value & 65535) | (slope ? 0x80000000 : 0));
        if (slope) words.push(slope);
      }
      words[start - 1] = words.length - start;
      words[1]++;
    }
  }
  console.log(
    'Campus grass in m², dark, medium, open',
    stats.slice(1).map((q) => q / 64),
    words[1],
    'tiles',
    4 * words.length,
    'bytes',
  );
  return new Uint8Array(Uint32Array.from(words).buffer);
}
