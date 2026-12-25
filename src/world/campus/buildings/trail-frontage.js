import { entrances } from './trail-doors.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face } from '../core/geometry.js';
import { glazing, upperPane } from './interiors.js';

// A compact index over the actual vertical faces, including narrow returns
// and the inner walls of courtyards. A second wall crossing a proposed room
// leaves too little space for the reveals and desk. Leave those bays shallow.
function key(oid, x, y) {
  return oid + '/' + Math.round(x * 100) + '/' + Math.round(y * 100);
}

function buckets(row, margin, visit) {
  const [x, y, endX, endY] = row;
  const left = Math.floor((Math.min(x, endX) - margin) / 12);
  const right = Math.floor((Math.max(x, endX) + margin) / 12);
  const bottom = Math.floor((Math.min(y, endY) - margin) / 12);
  const top = Math.floor((Math.max(y, endY) + margin) / 12);
  for (let i = left; i <= right; i++) {
    for (let j = bottom; j <= top; j++) {
      if (visit(i * 4096 + j)) return true;
    }
  }
  return false;
}

export function frontageIndex(rows) {
  const cells = new Map();
  for (const wall of rows) {
    buckets(wall, 0, (id) => {
      if (!cells.has(id)) cells.set(id, []);
      cells.get(id).push(wall);
    });
  }
  const addresses = new Map();
  for (const [oid, x, y, station, kind, node] of entrances) {
    const id = key(oid, x, y);
    if (!addresses.has(id)) addresses.set(id, []);
    addresses.get(id).push({ station, kind, node });
  }
  return (row) => {
    const points = addresses.get(key(row[8], row[0], row[1]));
    return {
      points: row[4] < 0.26 ? points : undefined,
      free(length, depth, height) {
        const [x, y, endX, endY, base] = row;
        const u = (endX - x) / length,
          v = (endY - y) / length;
        return !buckets(row, depth + 0.1, (id) => {
          for (const other of cells.get(id) || []) {
            if (other === row || other[4] > height - 0.12 || other[5] < base + 0.36) continue;
            let lo = 0,
              hi = 1;
            const clip = (a, b, min, max) => {
              const d = b - a;
              if (Math.abs(d) < 1e-7) return a >= min && a <= max;
              const start = (min - a) / d,
                end = (max - a) / d;
              lo = Math.max(lo, Math.min(start, end));
              hi = Math.min(hi, Math.max(start, end));
              return hi >= lo;
            };
            const x0 = other[0] - x,
              y0 = other[1] - y,
              x1 = other[2] - x,
              y1 = other[3] - y;
            if (
              clip(x0 * u + y0 * v, x1 * u + y1 * v, 0.075, length - 0.075) &&
              clip(-x0 * v + y0 * u, -x1 * v + y1 * u, -0.028, depth + 0.02)
            )
              return true;
          }
          return false;
        });
      },
    };
  };
}

// Keep a static, closed envelope even when the window instance falls out of
// view. Its face sits behind the back of the inset room, never across glass.
export function wallPocket(start, span, back, lift, rest, wall) {
  face(start.add(back), span, lift, wall);
  face(start, back, lift, wall);
  face(start.add(span), lift, back, wall);
  face(start, span, back, wall);
  face(start.add(lift), back, span, wall);
  if (rest > 0.001) face(start.add(lift), span, Z.scale(rest), wall);
}

const wood = new M(0x856149, 0.145);
const iron = new M(0x373d40, 0.32);
const paper = new M(0xccc5b0, 0.12);
const plaster = new M(0x64605b, 0.0214);
const shadow = new M(0x393633, 0.18);
const steel = new M(0x817e73, 0.39);
const sill = new M(0xbcb19b, 0.0212);

// The front, four inner faces and glazing are common to both LODs.
// The reveal and interior continue behind the actual pane, with light
// coming from the rear wall through the furniture and blinds.
function opening(l, r, bottom, top, a, b, u, v, depth, wall, tint, pane, plane) {
  face(new V(l, 0, bottom), X.scale(a - l), Z.scale(top - bottom), wall);
  face(new V(b, 0, bottom), X.scale(r - b), Z.scale(top - bottom), wall);
  face(new V(a, 0, bottom), X.scale(b - a), Z.scale(u - bottom), wall);
  face(new V(a, 0, v), X.scale(b - a), Z.scale(top - v), wall);
  face(new V(a, 0, u), Y.scale(depth), Z.scale(v - u), plaster);
  face(new V(b, 0, u), Z.scale(v - u), Y.scale(depth), shadow);
  face(new V(a, 0, u), X.scale(b - a), Y.scale(depth), sill);
  face(new V(a, 0, v), Y.scale(depth), X.scale(b - a), plaster);
  face(new V(a, depth, u), X.scale(b - a), Z.scale(v - u), tint);
  face(new V(a, plane, u), X.scale(b - a), Z.scale(v - u), pane);
}

export function casement(o, r, u, v, wall, tint, k, hash, near) {
  const a = o.x - r,
    b = o.x + r;
  opening(o.x - 1.515, o.x + 1.515, o.z, o.z + 3.78, a, b, u, v, 1.065, wall, tint, glazing(upperPane), 0.041);
  const light = new M(0xbfb9a4, tint.g);
  const left = ((hash >>> 2) & 1) === 0;
  const x = left ? a + 0.14 : b - 0.73;
  const h = u + (k === 4 ? 0.421 : 0.143);
  const style = (hash >>> 11) % 5;
  if (style === 0 || style === 3) {
    // Rows of books, the end of the shelf and its return.
    const x0 = left ? a + 0.05 : b - 0.64;
    const end = style === 3 ? u + 1.21 : u + 0.84;
    face(new V(x0, 0.78, u), X.scale(0.58), Z.scale(end - u), wood);
    face(new V(x0, 0.78, end), X.scale(0.58), Y.scale(0.28), shadow);
    if (near) {
      B(x0, 0.69, u, x0 + 0.034, 1.04, end, wood);
      B(x0 + 0.54, 0.69, u, x0 + 0.58, 1.04, end, wood);
      const covers = [0x524640, 0x77433a, 0x82755d, 0x33494a, 0x4c5661, 0xa99d79];
      for (let j = 0; j < 2; j++) {
        const z = u + 0.184 + j * 0.33;
        B(x0, 0.672, z - 0.029, x0 + 0.56, 0.834, z, wood);
        for (let i = 0; i < 6; i++) {
          const q = x0 + 0.046 + i * 0.077;
          const w = (hash >>> (i + j * 7)) % 6;
          face(new V(q, 0.701, z), X.scale(0.072), Z.scale(0.19 + 0.022 * w), new M(covers[w]));
          if (i % 2) face(new V(q + 0.009, 0.695, z + 0.085), X.scale(0.054), Z.scale(0.014), paper);
        }
      }
    }
  } else if (style === 1) {
    // Folded linen hanging from the head rail.
    const l = left ? a + 0.025 : b - 0.373;
    const folds = near ? 8 : 2;
    for (let j = 0; j < folds; j++) {
      face(
        new V(l + (j * 0.341) / folds, j % 2 ? 0.274 : 0.349, u + 0.026),
        new V(0.341 / folds, j % 2 ? 0.075 : -0.075, 0),
        Z.scale(v - u - 0.032),
        j % 2 ? new M(0x888377) : new M(0xc3b394),
      );
    }
  } else {
    // A study desk and its reading light. Keep the coarse silhouette at range.
    face(new V(x, 0.534, h), X.scale(0.61), Z.scale(0.056), wood);
    face(new V(x, 0.534, h + 0.056), X.scale(0.61), Y.scale(0.463), wood);
    face(new V(x + 0.125, 0.719, h + 0.3), X.scale(0.192), Z.scale(0.104), light);
    face(new V(x + 0.214, 0.78, h + 0.05), X.scale(0.018), Z.scale(0.262), steel);
    if (near) {
      B(x + 0.161, 0.712, h + 0.053, x + 0.279, 0.845, h + 0.079, iron);
      B(x + 0.103, 0.7, h + 0.397, x + 0.339, 0.842, h + 0.433, iron);
      B(x + 0.36, 0.605, h + 0.056, x + 0.529, 0.832, h + 0.089, paper);
      B(x + 0.354, 0.604, h + 0.089, x + 0.542, 0.836, h + 0.105, iron);
      B(x, 0.543, u, x + 0.039, 0.965, h, wood);
      B(x + 0.56, 0.543, u, x + 0.599, 0.965, h, wood);
    }
  }
  if (near && k >= 4) {
    face(new V(a + 0.29, 0.49, v - 0.178), X.scale(2 * r - 0.58), Y.scale(0.243), light);
    face(new V(a + 0.29, 0.49, v - 0.178), X.scale(2 * r - 0.58), Z.scale(0.043), iron);
  }
}

// A real door can straddle a window grid line. Reserve both cells in that
// case, retaining the surveyed centre and avoiding a neighbouring window.
export function portals(points, scale, count) {
  const spans = [];
  for (const { station, kind, node } of points || []) {
    const margin = kind === 1 && scale > 2 ? 1.162 : 0.786;
    const left = Math.max(0, Math.floor((station - margin) / scale));
    const right = Math.min(count, Math.ceil((station + margin) / scale));
    if (left >= right || station < 0 || station >= count * scale) continue;
    const last = spans.at(-1);
    if (last && left < last.end) {
      // Two doors very close together usually describe a pair of leaves.
      // Split a shared bay only if there is room for separate frames.
      if (station - last.station < 1.47) continue;
      const split = (last.station + station) / 2;
      last.right = split;
      const end = Math.max(last.end, right);
      spans.push({ left: split, right: end * scale, start: last.end, end, station, kind, node });
    } else {
      spans.push({ left: left * scale, right: right * scale, start: left, end: right, station, kind, node });
    }
  }
  return spans;
}

// Existing collisions follow the surveyed plane. These entrances are shut.
// Only the overhead light and the shallow handles project onto the street.
export function glazedDoor(spec, z, total, depth, k, wall) {
  const { left, right, station, kind, node } = spec;
  const available = Math.min(station - left, right - station);
  const service = kind === 2,
    historic = k === 2 || k === 3;
  const double = !service && available > 1.035;
  const radius = Math.min(available - 0.072, double ? (kind === 1 ? 1.221 : 0.939) : 0.565);
  const u = 0.17,
    v = Math.min(z + total - 0.22, kind === 1 ? 3.135 : 2.879);
  const head = Math.min(v - 0.116, u + 2.14);
  const a = station - radius,
    b = station + radius;
  const frame = historic ? new M(0x503626, 0.238) : service ? new M(0x555957, 0.29) : iron;
  const trim = historic ? sill : new M(0xa3a198, 0.0212);
  const recess = new M(0x4a443e, 0.3791 + (node % 64) * 0.00001);
  opening(left, right, z, z + total, a, b, u, v, depth, wall, recess, glazing(), 0.018);
  const grip = historic ? new M(0xbd965a, 0.51) : steel;
  // Vestibule. Three panels frame a dim glazed inner set of doors.
  face(new V(a, depth - 0.035, u), X.scale(2 * radius), Z.scale(head - u), new M(0x414343, 0.21));
  for (const x of [a + 0.036, station, b - 0.036]) {
    B(x - 0.024, depth - 0.123, u, x + 0.024, depth - 0.02, head, frame);
  }
  B(a, depth - 0.094, head - 0.074, b, depth - 0.036, head + 0.022, trim);
  B(a, -0.112, u - 0.064, b, 0.215, u + 0.014, steel);
  for (const x of [a, b]) {
    B(x - 0.084, -0.129, u - 0.06, x + 0.084, 0.036, v + 0.073, trim);
    B(x - 0.037, -0.065, u, x + 0.037, 0.076, v, frame);
    B(x - 0.03, -0.137, u, x + 0.03, -0.116, v, frame);
  }
  B(a, -0.068, head - 0.046, b, 0.075, head + 0.026, frame);
  B(a - 0.108, -0.159, v - 0.03, b + 0.108, 0.052, v + 0.117, trim);
  B(a - 0.086, -0.214, v + 0.095, b + 0.086, 0.026, v + 0.137, steel);
  const leaves = double ? 2 : 1;
  for (let i = 0; i < leaves; i++) {
    const l = a + (i * (b - a)) / leaves,
      r = a + ((i + 1) * (b - a)) / leaves;
    const handle = double && i === 1 ? l + 0.106 : r - 0.106;
    B(l, -0.059, u, r, 0.014, u + 0.22, frame);
    B(l, -0.063, u, l + 0.049, 0.05, head, frame);
    B(r - 0.049, -0.064, u, r, 0.05, head, frame);
    B(l + 0.042, -0.049, u + 0.955, r - 0.042, 0.058, u + 1.02, frame);
    B(l + 0.063, -0.074, u + 0.024, r - 0.063, -0.058, u + 0.124, grip);
    if (service || historic) {
      B(l + 0.042, -0.052, u + 0.105, r - 0.042, 0.014, u + 0.98, frame);
      B(l + 0.12, -0.066, u + 0.233, r - 0.12, -0.055, u + 0.824, service ? steel : wood);
      if (service) {
        B(l + 0.05, -0.038, u + 1.02, r - 0.053, 0.001, head - 0.045, frame);
        face(new V(l + 0.19, -0.046, u + 1.31), X.scale(r - l - 0.38), Z.scale(0.48), shadow);
      }
    } else {
      for (let j = 0; j < 5; j++) {
        face(new V(l + 0.142 + (j * (r - l - 0.26)) / 5, -0.013, u + 1.292), X.scale(0.046), Z.scale(0.046), paper);
      }
    }
    for (const high of [u + 0.794, u + 1.27])
      B(handle - 0.016, -0.154, high - 0.018, handle + 0.016, -0.039, high + 0.018, grip);
    B(handle - 0.018, -0.17, u + 0.768, handle + 0.018, -0.137, u + 1.293, grip);
  }
  if (double && head + 0.06 < v) B(station - 0.033, -0.046, head, station + 0.033, 0.011, v, frame);
  if (available > radius + 0.38) {
    const x = b + 0.237;
    B(x - 0.085, -0.075, u + 1.034, x + 0.085, 0.011, u + 1.264, steel);
    B(x - 0.057, -0.09, u + 1.066, x + 0.057, -0.069, u + 1.234, iron);
    face(new V(x - 0.022, -0.096, u + 1.197), X.scale(0.046), Z.scale(0.009), new M(0x6d9b78, 0.37942));
  }
  if (kind === 1) {
    B(a - 0.204, -0.508, v + 0.042, b + 0.204, 0.066, v + 0.146, frame);
    B(a - 0.215, -0.534, v + 0.126, b + 0.215, 0.048, v + 0.166, steel);
    B(a + 0.146, -0.465, v + 0.027, b - 0.146, -0.299, v + 0.046, new M(0xeee0c1, 0.37936));
  }
}
