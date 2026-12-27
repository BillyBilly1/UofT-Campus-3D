import { frostFlight, landing } from '../../../../simulation/campus/civic-stairs.js';
import { block } from '../../../../engine/geometry/context.js';
import { flight } from './flight.js';
import { hedge } from '../design.js';
import {
  group,
  M,
  v,
  B,
  rod,
  pole,
  pair,
  plate,
  segment,
  shift,
  faces,
  ash,
  pale,
  shadow,
  metal,
  bronze,
  aluminium,
  slate,
  limestone,
  light,
  letters,
  flat,
  sash,
  reveal,
  door,
  courses,
  emitter,
} from './common.js';

// OIDs 139117 and 139115. Fit stations by arclength on the surveyed
// concave face. Parallel offsets share mitres, including the roof screen.
const curve = [
  [1016.58, -316.49],
  [1029.17, -308.62],
  [1034.13, -305.09],
  [1041, -299.2],
  [1047.2, -292.7],
  [1051.7, -287.4],
  [1056.5, -281.3],
  [1063.2, -271.6],
  [1066.3, -266.6],
  [1072.64, -253.19],
];
const ivory = new M(0xc6bfb3, 0.0216),
  teal = new M(0x346269, 0.37),
  plinth = new M(0x5d615f, 0.0214),
  deck = new M(0xbcb4a7, 0.0214);
function sample(t, d) {
  const station = curve.map(([x, y]) => v(x, y));
  const each = station.slice(1).map((p, i) => p.sub(station[i]));
  const n = each.map((p) => v(p.y, -p.x).unit());
  let distance = t * each.reduce((sum, c) => sum + c.len(), 0);
  for (const [i, u] of each.entries()) {
    if (distance <= u.len() + 0.001 || i === each.length - 1) {
      const m = n[i].add(n[Math.max(0, i - 1)]).unit(),
        q = n[i].add(n[Math.min(n.length - 1, i + 1)]).unit();
      const s = distance / u.len();
      const point = station[i]
        .add(u.scale(s))
        .add(m.scale(((1 - s) * d) / (m.x * n[i].x + m.y * n[i].y)))
        .add(q.scale((s * d) / (q.x * n[i].x + q.y * n[i].y)));
      return [point.x, point.y];
    }
    distance -= u.len();
  }
}
function arc() {
  const n = 40,
    lo = 4.84,
    top = 29.51;
  const stone = new M(0xb6aea4, 0.0216);
  const arcPoints = (d) => Array.from({ length: n + 1 }, (_, i) => sample(i / n, d));
  const street = arcPoints(0),
    back = arcPoints(18.5);
  const plan = street.concat(back.slice().reverse());
  plate(plan, top, slate);
  plate(plan, lo, stone, true);
  const glass = arcPoints(2.72);
  for (let i = 0; i < n; i++) {
    const f = segment(street[i], street[i + 1]),
      u = segment(back[i + 1], back[i]);
    const g = segment(glass[i], glass[i + 1]);
    const entrance = i >= 18 && i <= 21;
    // Deep set hand-sized metal frames under the overhanging upper office.
    if (entrance) {
      const floor = landing(frostFlight);
      g.panel(0, g.width, 0.11, floor, 0, plinth);
      door(g, g.width / 2, floor, 4.17, g.width / 2, bronze);
    } else {
      g.panel(0, g.width, 0.05, 1.01, 0, teal);
      reveal(g, 0, g.width, 1.01, 3.97, { frame: bronze, transom: 0.81, divisions: 2, depth: 2.66, tint: 0x315359 });
    }
    g.panel(0, g.width, entrance ? 4.17 : 3.97, lo, 0, metal);
    if (i % 3 === 0 && i !== 18 && i !== 21) {
      f.ledge(-0.44, 0.44, 0.07, lo, -2.45, -0.49, ivory);
      const p = f.at(0, 0.12, -1.62);
      B(p.x - 0.46, p.y - 0.46, 0.092, p.x + 0.46, p.y + 0.46, 0.69, plinth);
    }
    f.ledge(-0.013, f.width + 0.013, lo - 0.32, lo + 0.21, -0.87, 0.092, stone);
    for (let j = 0; j < 6; j++) {
      const z = lo + j * 4.04,
        h = z + 4.04;
      sash(f, 0, f.width, z, h, z + 0.83, h - 0.55, ivory, null, {
        ratio: 0.69,
        depth: 1.68,
        plane: -0.33,
        transom: 0.77,
        frame: aluminium,
        sill: false,
      });
      f.ledge(-0.16, 0.16, z, h, -0.08, 0.176, stone);
      f.ledge(0.128, f.width - 0.13, h - 0.11, h + 0.01, -0.08, 0.087, stone);
      sash(u, 0, u.width, z, h, z + 0.84, h - 0.64, stone, null, {
        ratio: 0.61,
        depth: 1.48,
        frame: metal,
        sill: false,
      });
    }
    // The yard is a return of the stone and metal ground floor. Exact
    // service bay spacing is inferred from the grid above, not a door survey.
    u.panel(0, u.width, 0.06, 0.89, 0, plinth);
    u.panel(0, u.width, 4.08, lo, 0, stone);
    if (i % 3 === 0) {
      u.ledge(-0.14, 0.43, 0.11, lo, -0.73, 0.16, ivory);
      u.ledge(-0.15, 0.45, 0.11, 0.67, -0.74, 0.19, plinth);
    }
    const a = i % 3 ? 0 : 0.4;
    if (i === 4 || i === 5 || i === 32 || i === 33) {
      u.panel(a, u.width, 0.89, 4.08, 0, metal);
      for(let k=0;k<17;k++)u.ledge(a,u.width,0.97+0.176*k,1.044+0.176*k,0,0.09,ash);
    } else reveal(u, a, u.width, 0.89, 4.08, { frame: metal, transom: 0.78, divisions: 2, depth: 1.9, plane: -0.31, tint: 0x456169 });
    u.ledge(0,u.width,0.81,0.918,-0.36,0.087,stone);
    u.ledge(0,u.width,4.04,4.21,-0.33,0.103,metal);
    for (const edge of [f, u]) {
      edge.panel(0, edge.width, lo + 24.24, top, 0, ivory);
      flat(edge, top, ivory, 0.08);
    }
    if (i >= 5 && i < 35) {
      const room = segment(sample(i / n, 5.07), sample((i + 1) / n, 5.07));
      const other = segment(sample((i + 1) / n, 14), sample(i / n, 14));
      for (const s of [room, other]) {
        s.panel(0, s.width, top, 34.73, 0, metal);
        for (let k = 0; k < 5; k++) s.ledge((k * s.width) / 5, (k * s.width) / 5 + 0.117, top, 34.72, -0.08, 0.28, ash);
        flat(s, 34.73, ash);
      }
    }
  }
  const roof = arcPoints(5.07).slice(5, 36).concat(arcPoints(14).slice(5, 36).reverse());
  plate(roof, 34.73, shadow);
  for (const i of [5, 35]) {
    const p = segment(roof[i === 5 ? 61 : 30], roof[i === 5 ? 0 : 31]);
    p.panel(0, p.width, top, 34.73, 0, ash);
  }
  for (const s of [segment(back[0], street[0]), segment(street[n], back[n])]) {
    s.panel(0, s.width, 0.09, lo, 0, plinth);
    for (const [a, b] of [
      [0, 7.4],
      [11.1, s.width],
    ]) {
      s.panel(a, b, lo, top, 0, stone);
      courses(s, a, b, lo, top, ivory, 0.021, 1.56, 0.904);
    }
    for (let k = 0; k < 6; k++) {
      const z = lo + k * 4.04;
      sash(s, 7.4, 11.1, z, z + 4.04, z + 0.06, z + 3.89, metal, null, {
        ratio: 0.92,
        divisions: 2,
        frame: bronze,
        sill: false,
      });
    }
    s.panel(7.4, 11.1, lo + 24.24, top, 0, metal);
    flat(s, top, ivory);
  }
  const f = segment(sample(0.428, 0), sample(0.572, 0));
  const mid = f.width / 2;
  flight(f, mid, frostFlight, deck, [-5.09, -2.12, 0, 2.12, 5.09]);
  for(const s of pair) {
    const p=f.at(mid + s*3.33,4.32,-1.46);
    emitter(p, 3.52, 58, 0xffedce);
    f.ledge(mid+s*3.33-0.58,mid+s*3.33+0.58,4.67,4.85,-1.64,-1.31,light);
  }
  f.ledge(mid-6.19,mid-5.14,1.31,2.23,-0.57,-0.36,metal);
  letters(f,'7',mid-5.66,1.51,0.334,0.51,-0.34,pale);
  // Staggered rows of circular concrete planters on the broad axial pavement.
  f.ledge(mid - 8.36, mid + 8.36, 0.03, 0.177, 0.11, 23.67, deck);
  for (let d = 3.28; d <= 23.4; d += 1.442) f.ledge(mid - 8.35, mid + 8.35, 0.177, 0.181, d, d + 0.016, ash);
  for (let x = mid - 7; x < mid + 8; x += 1.76) f.ledge(x, x + 0.014, 0.177, 0.18, 2.95, 23.56, ash);
  for (const s of pair) {
    for (const [dx, d] of [
      [1.89, 11.28],
      [5.12, 11.28],
      [7.71, 11.28],
      [3.71, 8.34],
      [6.68, 7.82],
    ]) {
      const p = f.at(mid + s * dx, 0, d);
      pole(p.x, p.y, 0.177, 0.791, 0.634, stone, 18);
      pole(p.x, p.y, 0.78, 0.832, 0.655, ivory, 18);
      pole(p.x, p.y, 0.828, 0.846, 0.521, shadow, 18);
      for (let j = 0; j < 16; j++) {
        const x = p.x + 0.37 * Math.sin(j * 2.39),
          y = p.y + 0.39 * Math.cos(j * 2.39);
        pole(x, y, 0.83, 1.002 + 0.093 * Math.cos(j * 1.33), 0.124, new M(j % 3 ? 0x485935 : 0x698035, 0.0217), 5);
      }
      block(p.x - 0.55, p.y - 0.55, p.x + 0.55, p.y + 0.55);
    }
    for (const [d, t] of [
      [4.39, 5.86],
      [6.49, 6.34],
      [6.49, 4.1],
    ]) {
      const p = f.at(mid + s * t, 0, d);
      pole(p.x, p.y, 0.18, 0.53, 0.119, metal, 8);
      pole(p.x, p.y, 0.53, 0.72, 0.127, light, 8);
      pole(p.x, p.y, 0.724, 0.76, 0.133, metal, 8);
      block(p.x - 0.13, p.y - 0.13, p.x + 0.13, p.y + 0.13);
    }
    for (let i = 0; i < 9; i++) {
      const a = f.at(mid + s * (5.42 + i * 1.04), 0, 2.46),
        b = f.at(mid + s * (6.41 + i * 1.04), 0, 2.46);
      const c = f.at(mid + s * (5.9 + i * 1.04), 0.14, 2.45);
      hedge(a, b, 0.69, 0.7, 0x476039, 3);
      if (i % 4 === 0) pole(c.x, c.y, 0.14, 4.83, 0.115, stone, 9);
    }
    const p = f.at(mid + s * 6.42, 0, 3.46);
    pole(p.x, p.y, 0.18, 10.34, 0.049, aluminium);
  }
}

// The straight north building has paired sashes, banded limestone and a
// recessed central portal at 95 Grosvenor. See footage 165 at 18:40–19:28.
function north() {
  const main = [
    [1079.19, -244.9],
    [1079.32, -229.87],
    [1142.45, -230.18],
    [1142.18, -270.12],
    [1118.1, -269.94],
    [1118.21, -258.86],
    [1125.2, -258.83],
    [1125.18, -244.77],
  ];
  const faceMat = new M(0xb7a899, 0.0216),
    corner = new M(0xab9e90, 0.0216);
  plate(main, 28.81, shadow);
  faces(main, (f, index) => {
    const W = f.width,
      count = [3, 13, 8, 5, 2, 1, 3, 9][index];
    const b = W / count;
    for (let j = 0; j < count; j++) {
      const a = j * b,
        r = a + b,
        mid = (a + r) / 2;
      const portal = (index === 1 && j === 6) || (index === 2 && j === 2);
      if (portal) {
        f.panel(a, a + 0.4, 0.05, 4.74, 0, corner);
        f.panel(r - 0.4, r, 0.05, 4.74, 0, corner);
        // Install the vestibule in place of the inner face, never a door sticker.
        f.ledge(a - 0.4, r + 0.4, 4.43, 4.92, -0.28, 0.81, light);
        for (const x of [a + 0.09, r - 0.09]) f.ledge(x - 0.26, x + 0.26, 0.08, 4.43, -0.1, 0.74, ivory);
        const g = shift(f, 0.52, a + 0.4, r - 0.4);
        door(g, g.width / 2, 0.158, 3.39, g.width / 2, metal);
        f.panel(a + 0.4, r - 0.4, 3.39, 4.43, 0.54, metal);
        for (const t of [mid - 1.62, mid + 1.62]) {
          for (let k = 0; k < 3; k++)
            rod(f.at(t, 0.155, 0.95 + k * 1.32), f.at(t, 1.13, 0.95 + k * 1.32), 0.032, aluminium);
          for (const z of [0.74, 1.13]) rod(f.at(t, z, 0.77), f.at(t, z, 3.73), 0.034, aluminium);
        }
        if (index === 1) letters(f, '95 GROSVENOR', mid, 3.73, 3.24, 0.26, 0.574, pale);
        emitter(f.at(mid, 3.1, 1.1), 4, 72, 0xffd699, 1);
      } else {
        sash(f, a, r, 0.062, 4.8, 1.15, 3.88, faceMat, ash, { divisions: 2, ratio: 0.67, jamb: true, frame: bronze });
        f.ledge(a, a + 0.28, 0.12, 4.76, -0.08, 0.27, ivory);
      }
      for (let j = 0; j < 6; j++) {
        const z = 4.8 + j * 3.84;
        sash(f, a, r, z, z + 3.84, z + 0.91, z + 3.24, faceMat, corner, {
          ratio: 0.633,
          divisions: 2,
          head: true,
          jamb: true,
          frame: aluminium,
          transom: 0.83,
        });
        f.panel(a + 0.026, r - 0.026, z + 0.51, z + 0.548, 0.007, corner);
      }
      f.panel(a, r, 27.84, 28.81, 0, corner);
    }
    for (const z of [4.8, 27.96]) f.ledge(0, W, z - 0.19, z + 0.17, -0.15, 0.21, ivory);
    flat(f, 28.81, faceMat);
  });
  B(1088, -243.7, 28.8, 1125, -235.2, 30.94, ash);
  for (const x of [1083, 1087, 1091, 1131, 1136, 1140]) {
    B(x - 0.48, -227.42, 0.085, x + 0.48, -226.46, 0.82, ash);
    B(x - 0.418, -227.36, 0.82, x + 0.418, -226.52, 0.848, shadow);
    for (let i = 0; i < 7; i++)
      pole(
        x + Math.cos(i * 5) * 0.28,
        -226.93 + Math.sin(i * 5) * 0.28,
        0.831,
        0.93 + i * 0.01,
        0.114,
        new M(0x53653c),
        6,
      );
  }
}
export function frostSouth() {
  group('Frost Building South / curved limestone screen and recessed lobby');
  arc();
}
export function frostNorth() {
  group('Frost Building North / Grosvenor entrance and Surrey corner');
  north();
}
