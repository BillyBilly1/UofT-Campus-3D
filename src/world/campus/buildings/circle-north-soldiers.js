// Soldiers' Tower. The 2024 south elevation and the 171 walk from the
// north show a bare clock frame, a four-light memorial window, moulded
// shafts and open stonework between the four clusters of pinnacles.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, ring, rod, pole } from '../core/geometry.js';
import { quarryBand } from './trail-stone.js';
import { emitter, Dice } from './design.js';
import { tri } from './botany.js';
import { glazing, upperPane } from './interiors.js';
import { masonry } from './circle-north-stone.js';

const pi = Math.PI,
  both = [-1, 1];
const limestone = new M(0xb5a78e, 0.0212),
  bone = new M(0xd0c3a9, 0.0212);
const shade = new M(0x887960, 0.0212),
  rubble = new M(0x655e55, 0.0216);
const gilt = new M(0xf9d382, 0.49),
  bronze = new M(0x564935, 0.39);
const recess = new M(0x232221, 0.159),
  black = new M(0x19181b, 0.281);

// 4 is written IIII. Put strokes in the plane of the dial, tangent to the
// outer hoop. These are separate gilded bars with visible masonry behind.
export function memorialClock() {
  const c = new V(0, -3.739, 21.347);
  const axis = (a) => new V(Math.sin(a), 0, Math.cos(a));
  const hours = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (const r of [1.276, 1.532]) ring(c, X, Z, r, 0.026, bronze, 44);
  for (let j = 0; j < 60; j++) {
    const a = (j * pi) / 30,
      radial = axis(a),
      tangent = axis(a + pi / 2);
    const point = (x, r) => c.add(radial.scale(r)).add(tangent.scale(x));
    rod(point(0, 1.462), point(0, 1.582), 0.015, gilt, 4);
    if (j % 5) continue;
    const label = hours[j / 5],
      widths = [...label].map((ch) => (ch === 'I' ? 0.116 : 0.234));
    let x = -widths.reduce((p, q) => p + q, 0) / 2;
    const stroke = (u, v, t = 0.021) =>
      rod(point(u, 1.232).sub(Y.scale(0.042)), point(v, 1.614).sub(Y.scale(0.042)), t, gilt, 5);
    for (let i = 0; i < label.length; i++) {
      const w = widths[i],
        mid = x + w / 2;
      if (label[i] === 'I') stroke(mid, mid, 0.026);
      else if (label[i] === 'V') {
        stroke(mid, mid - 0.096, 0.027);
        stroke(mid, mid + 0.096);
      } else {
        stroke(mid - 0.089, mid + 0.089);
        stroke(mid + 0.089, mid - 0.089, 0.027);
      }
      for (const r of [1.228, 1.618])
        rod(point(x + 0.012, r).sub(Y.scale(0.042)), point(x + w - 0.012, r).sub(Y.scale(0.042)), 0.017, gilt, 4);
      x += w;
    }
  }
  for (const [a, r, y] of [
    [-0.92, 0.987, 0.122],
    [3.23, 1.49, 0.193],
  ]) {
    const start = c.sub(Y.scale(y)),
      n = axis(a),
      u = axis(a + pi / 2);
    rod(start.sub(n.scale(0.347)), start.add(n.scale(r)), 0.063, gilt, 5, 0.031);
    ring(start.add(n.scale(r * 0.67)), u, n, 0.084, 0.024, gilt, 10);
    rod(start.add(n.scale(r - 0.179)), start.add(n.scale(r + 0.067)), 0.087, gilt, 5, 0.004);
  }
  rod(c.add(Y.scale(0.208)), c.sub(Y.scale(0.267)), 0.169, gilt, 8, 0.116);
  rod(c.sub(Y.scale(0.254)), c.sub(Y.scale(0.304)), 0.086, bronze, 8);
  for (const s of both)
    for (const z of [17.226, 21.731]) {
      const x = s * 1.842;
      // The small pale dressings project but the sightline terminates
      // at the back of the actual slit, well behind the rubble face.
      for (const d of both) {
        B(x + d * 0.091, -3.729, z, x + d * 0.211, -3.486, z + 1.025, limestone);
        B(x + d * 0.089, -3.527, z, x + d * 0.152, -2.831, z + 1.027, shade);
      }
      B(x - 0.219, -3.762, z - 0.023, x + 0.219, -2.824, z + 0.092, bone);
      B(x - 0.104, -2.88, z, x + 0.104, -2.838, z + 1.261, black);
      B(x - 0.182, -3.544, z + 1.167, x + 0.182, -2.819, z + 1.273, rubble);
      quarryBand(x, -3.745, z + 1.016, 0.096, 0.156, 0.103, 0.873, bone, true, 10, shade);
      for (const a of both)
        rod(new V(x + a * 0.205, -3.758, z + 0.997), new V(x, -3.758, z + 1.317), 0.034, shade, 6);
    }
}

// A single Gothic arch containing two pairs of cusped lancets.
// Louvered carillon openings occupy all four faces. The lower pair of
// windows has optical glass and small panels of coloured leadwork.
export function memorialLights(wall, lower = false) {
  const y = wall - 0.123,
    z = lower ? 9.534 : 25.286,
    h = lower ? 13.937 : 28.636;
  const r = 1.227,
    rise = 2.264,
    unit = r / 2;
  const pt = (i) => {
    const t = Math.cos((i * pi) / 24);
    return new V(r * t, y, h + rise * Math.sqrt(1 - Math.abs(t)) * (1 + 0.233 * Math.abs(t)));
  };
  const back = wall + 0.758;
  face(new V(-r, back, z), X.scale(2 * r), Z.scale(h - z), recess);
  for (const s of both) B(s * r, y, z, s * (r + 0.082), back, h, shade);
  B(-r, y, z - 0.068, r, back, z, shade);
  for (let i = 0; i < 24; i++) {
    const a = pt(i),
      b = pt(i + 1),
      c = a.add(Y.scale(0.881)),
      d = b.add(Y.scale(0.881));
    quad(a, b, d, c, shade);
    quad(a, b, new V(b.x, wall, h + rise), new V(a.x, wall, h + rise), rubble);
  }
  for (let i = 0; i < 24; i++) tri(new V(0, y, h), pt(i), pt(i + 1), recess);
  for (let k = 0; k < 3; k++) {
    const radius = r + k * 0.118,
      front = y - 0.15 - 0.088 * k;
    const paint = k % 2 ? shade : limestone;
    quarryBand(0, front, h, radius, rise + k * 0.118, 0.127, 0.41, paint, true, 24, shade);
    for (const s of both) {
      B(s * radius, front, z - 0.048, s * (radius + 0.135), wall + 0.04, h + 0.019, paint);
      pole(s * (radius + 0.028), front, z, h, 0.046, bone, 6);
    }
  }
  B(-1.761, y - 0.411, z - 0.313, 1.761, wall + 0.074, z - 0.161, limestone);
  B(-1.612, y - 0.309, z - 0.176, 1.612, wall + 0.024, z + 0.016, shade);
  const paints = [0x384653, 0x323139, 0x57403b, 0x384049, 0x615957, 0x383130, 0x283645, 0x586571];
  const dice = new Dice(19141918);
  for (let i = -2; i < 2; i++) {
    const x = unit * (i + 0.5),
      a = i * unit,
      b = a + unit;
    if (lower) {
      for (let j = 0; j < 15; j++) {
        const base = z + (j * (h - z)) / 15,
          top = base + (h - z) / 15;
        for (let k = 0; k < 3; k++) {
          const left = a + (k * unit) / 3;
          face(
            new V(left + 0.009, y - 0.024, base + 0.008),
            X.scale(unit / 3 - 0.017),
            Z.scale(top - base - 0.024),
            new M(dice.pick(paints), 0.3791 + (dice.next() % 64) * 0.00001),
          );
        }
      }
      face(new V(a, y - 0.08, z), X.scale(unit), Z.scale(h - z), glazing(upperPane));
      for (let j = 1; j < 3; j++) {
        const level = z + ((h - z) * j) / 3;
        B(a, y - 0.183, level - 0.028, b, y - 0.09, level + 0.026, limestone);
      }
    } else {
      for (let j = 0; j < 10; j++) {
        const base = z + (j * (h - z)) / 10;
        const p = new V(a, y - 0.082, base);
        // Open baffles have a falling lip, a sloped blade and a rear rail.
        face(p, X.scale(unit), new V(0, 0.293, 0.163), black);
        face(p.add(Z.scale(0.028)), X.scale(unit), new V(0, 0.293, 0.163), bronze);
        B(a, y - 0.087, base, b, y - 0.049, base + 0.094, black);
        B(a, y - 0.098, base + 0.091, b, y - 0.049, base + 0.108, bronze);
      }
    }
    quarryBand(x, y - 0.212, h, unit * 0.422, 0.481, 0.064, 0.136, bone, true, 10);
    for (const s of both)
      quarryBand(x + s * 0.129, y - 0.199, h + 0.425, 0.112, 0.318, 0.034, 0.093, limestone, true, 8);
    for (const s of both)
      rod(
        new V(x + s * 0.124, y - 0.193, h + 0.717),
        new V(x + s * 0.119, y - 0.193, h + (Math.abs(x) < 0.52 ? 1.576 : 1.117)),
        0.028,
        limestone,
        5,
      );
  }
  for (let i = -1; i <= 1; i++) {
    let x = i * unit;
    const thick = i === 0 ? 0.068 : 0.045;
    B(x - thick, y - 0.223, z, x + thick, y - 0.042, h + 0.225, limestone);
    pole(x, y - 0.229, z, h + 0.127, thick * 0.56, bone, 6);
  }
  for (const s of both) {
    const x = s * unit;
    quarryBand(x, y - 0.239, h + 0.111, 0.572, 1.283, 0.069, 0.145, limestone, true, 16);
    ring(new V(x, y - 0.209, h + 0.949), X, Z, 0.146, 0.037, bone, 10);
    rod(new V(0, y - 0.186, h + 1.293), new V(s * 0.364, y - 0.186, h + 1.907), 0.047, bone, 5);
  }
  ring(new V(0, y - 0.196, h + 1.72), X, Z, 0.216, 0.044, shade, 12);
}

function hood(x, y, z, w) {
  const apex = new V(x, y, z + w * 2.25);
  for (const s of both) {
    const foot = new V(x + s * w, y, z);
    const axis = Y.scale(0.518);
    rod(foot, apex, 0.083, limestone, 5);
    rod(foot.add(axis), apex.add(axis), 0.116, shade, 5);
    rod(
      new V(x + s * w * 0.48, y + 0.062, z - 0.559),
      new V(x + s * w * 0.48, y + 0.062, z + w * 0.908),
      0.074,
      bone,
      6,
    );
    rod(new V(x + s * w * 0.48, y + 0.062, z + w * 0.908), apex, 0.056, bone, 5);
  }
  for (const s of both) {
    const foot = new V(x + s * w, y, z);
    quad(foot, apex, apex.add(Y.scale(0.533)), foot.add(Y.scale(0.533)), limestone);
    rod(foot.add(Z.scale(0.104)), apex.add(Z.scale(0.104)), 0.041, bone, 6);
  }
  tri(new V(x - w, y + 0.077, z), new V(x + w, y + 0.077, z), apex.add(Y.scale(0.077)), shade);
  ring(new V(x, y + 0.031, z - 0.289), X, Z, 0.135, 0.033, limestone, 9);
}

// The ashlar parapet is physically pierced. Each section has paired
// trefoils under a narrow merlon with a cut slot above the rail.
export function memorialCrown(y, side) {
  masonry(
    -2.683,
    2.683,
    y,
    24.578,
    33.413,
    [[0, 25.286, 28.636, 1.227, 2.264]],
    side ? 1418 : 1939,
    0x685f55,
    0.213,
  );
  memorialLights(y);
  for (const s of both) {
    const x = s * 2.76;
    B(x - 0.327, y - 0.533, 13.578, x + 0.327, y + 0.27, 35.091, limestone);
    B(x - 0.176, y - 0.591, 13.372, x + 0.176, y + 0.128, 34.687, bone);
    for (const z of [14.098, 18.128, 28.705, 33.416]) {
      hood(x, y - (z < 20 ? 0.982 : 0.682), z, z < 20 ? 0.592 : 0.477);
      if (z < 20) B(x - 0.415, y - 0.893, z - 2.117, x + 0.417, y - 0.134, z, rubble);
    }
  }
  for (const z of [24.394, 31.968, 33.112]) B(-3.523, y - 0.392, z, 3.528, y + 0.207, z + 0.203, limestone);
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.297;
    ring(new V(x, y - 0.143, 32.526), X, Z, 0.149, 0.038, bone, 8);
    for (const s of both)
      rod(new V(x, y - 0.149, 32.687), new V(x + s * 0.146, y - 0.149, 32.894), 0.031, bone, 4);
  }
  B(-3.517, y - 0.246, 33.183, 3.517, y + 0.168, 33.605, shade);
  const pitch = 1.196;
  for (let k = -2; k <= 2; k++) {
    const x = k * pitch;
    B(x - 0.081, y - 0.232, 33.496, x + 0.081, y + 0.213, 35.632, limestone);
    B(x - 0.489, y - 0.313, 35.509, x + 0.486, y + 0.242, 35.7, bone);
    for (const s of both) B(x + s * 0.306, y - 0.304, 34.741, x + s * 0.47, y + 0.221, 35.634, limestone);
    for (const s of both) {
      const u = x + s * 0.205;
      B(u - 0.048, y - 0.232, 33.545, u + 0.047, y + 0.114, 34.293, bone);
      quarryBand(u, y - 0.261, 34.149, 0.167, 0.307, 0.071, 0.288, limestone, true, 8);
    }
    if (k === 2) continue;
    const u = x + pitch * 0.5;
    B(u - 0.121, y - 0.266, 33.443, u + 0.118, y + 0.234, 34.81, limestone);
    B(u - 0.648, y - 0.276, 34.643, u + 0.627, y + 0.255, 34.804, shade);
    for (const s of both) {
      const t = u + s * 0.301;
      rod(new V(t, y - 0.244, 33.503), new V(t, y - 0.244, 34.083), 0.044, bone, 5);
      ring(new V(t, y - 0.206, 34.286), X, Z, 0.15, 0.039, limestone, 8);
      for (const d of both)
        rod(new V(t + d * 0.192, y - 0.21, 33.918), new V(t, y - 0.21, 34.139), 0.048, bone, 5);
    }
  }
}

export function pinnacle(x, y) {
  // Octagonal shaft with quatrefoil gablets and a crocketed stone spire.
  pole(x, y, 34.843, 38.203, 0.595, limestone, 8);
  rod(new V(x, y, 37.805), new V(x, y, 42.873), 0.593, limestone, 8, 0.095);
  for (let k = 0; k < 4; k++) {
    const n = new V(Math.cos((k * pi) / 2), Math.sin((k * pi) / 2)),
      tangent = Z.cross(n);
    const p = new V(x, y, 35.183).add(n.scale(0.469));
    pole(p.x, p.y, 34.426, 37.744, 0.18, shade, 6);
    for (const s of both) {
      const v = p.add(tangent.scale(0.214 * s));
      pole(v.x, v.y, 34.813, 37.115, 0.107, bone, 6);
      rod(v.add(Z.scale(1.765)), p.add(Z.scale(3.022)), 0.103, bone, 5);
    }
    const q = p.add(n.scale(0.11));
    rod(q.add(Z.scale(2.464)), q.add(Z.scale(4.271)), 0.184, limestone, 6, 0.036);
    pole(q.x, q.y, 39.308, 39.543, 0.079, shade, 6);
    for (let j = 0; j < 6; j++) {
      const z = 38.565 + j * 0.71,
        w = 0.556 - j * 0.061;
      const a = new V(x, y, z).add(n.scale(w - 0.048));
      const b = a.add(n.scale(0.184)).add(Z.scale(0.203));
      rod(a, b, 0.094, shade, 5, 0.129);
      rod(b, b.add(Z.scale(0.137)), 0.129, bone, 5, 0.055);
    }
  }
  pole(x, y, 42.513, 43.354, 0.114, shade, 7);
  pole(x, y, 42.822, 42.971, 0.202, bone, 8);
  rod(new V(x, y, 43.24), new V(x, y, 43.46), 0.148, limestone, 7, 0.038);
}

export function dialWall(side) {
  const holes = [[0, 9.534, 13.937, 1.227, 2.264]];
  for (const s of both) for (const z of [17.226, 21.731]) holes.push([s * 1.842, z, z + 1.199, 0.117, 0]);
  masonry(-2.58, 2.58, -3.55, 8.47, 24.586, holes, side + 15, 0x726962, 0.243);
}

// Two cross vaults in the tower passage. The diagonal ribs rise along
// the existing pointed barrel, then meet the longitudinal ridge rib.
export function vaultRibs() {
  const start = 4.387;
  for (const centre of [-1.53, 1.53]) {
    for (const s of both)
      for (const d of both) {
        const point = (j, offset = 0) => {
          const u = Math.cos((j * pi) / 28);
          return new V(
            s * 2.287 * u,
            centre + d * 1.53 * u + offset,
            start + 3.272 * Math.sqrt(1 - u) * (1 + 0.233 * u),
          );
        };
        for (let i = 0; i < 14; i++) {
          rod(point(i), point(i + 1), 0.079, limestone, 7);
          for (const q of both) rod(point(i, q * 0.103), point(i + 1, q * 0.103), 0.038, shade, 6);
        }
      }
    pole(0, centre, 7.385, 7.718, 0.215, limestone, 10);
    for (let i = 0; i < 8; i++) {
      const a = (i * pi) / 4;
      rod(
        new V(0, centre, 7.341),
        new V(0.319 * Math.cos(a), centre + 0.319 * Math.sin(a), 7.531),
        0.083,
        bone,
        6,
        0.029,
      );
    }
    pole(0, centre, 7.295, 7.401, 0.132, bronze, 8);
  }
  rod(new V(0, -3.238, 7.617), new V(0, 3.238, 7.617), 0.076, bone, 6);
  for (const y of [-3.06, 0, 3.06])
    for (const s of both) {
      const x = s * 2.299;
      for (const d of [-0.101, 0, 0.101]) pole(x, y + d + 0.089, 0.661, 4.198, 0.064, limestone, 7);
      for (const [z, t, r, R] of [
        [0.222, 0.732, 0.197, 0.148],
        [0.732, 0.871, 0.155, 0.114],
        [4.029, 4.211, 0.117, 0.186],
        [4.212, 4.289, 0.209, 0.208],
        [4.29, 4.427, 0.201, 0.247],
      ])
        rod(new V(x, y + 0.089, z), new V(x, y + 0.089, t), r, bone, 8, R);
    }
  const bulb = new M(0xffe0a2, 1.25);
  pole(0, 0, 7.033, 7.672, 0.027, bronze, 7);
  pole(0, 0, 6.701, 7.058, 0.153, bulb, 8);
  for (const z of [6.672, 7.032]) pole(0, 0, z, z + 0.049, 0.197, bronze, 8);
  for (const s of both) for (const d of both) pole(s * 0.112, d * 0.112, 6.701, 7.044, 0.018, bronze, 5);
  emitter(new V(0, 0, 6.736), 7.61, 3.2, 0xffdfb4, 4);
}
