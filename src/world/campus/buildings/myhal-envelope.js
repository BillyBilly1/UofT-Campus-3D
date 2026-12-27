// #186 468–485 s, #200 1056–1086 s. The podium, covered entrances and
// curtain wall appear at overlapping elevations in the municipal survey.
// Keep just one envelope. X increases to the right when facing each door.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, face, pole, rod } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane, upperPane, railPane } from './interiors.js';
import { emitter, label, place } from './design.js';
import { Front } from './context-skin.js';
import { myhalElevation } from './myhal-elevations.js';
import { myhalRoofscape } from './myhal-roof.js';
import { tri } from './botany.js';

const aluminum = new M(0x27292a, 0.426);
const cement = new M(0xb5afa5, 0.0214);
const stone = new M(0xccc7bb, 0.0212);
const buff = new M(0xc6b293, 0.0215);
const wood = new M(0xb27340, 0.0218);
const cove = new M(0xedeedc, 1.55);
const warm = new M(0xffdfb1, 1.77);
const black = new M(0x191c1d, 0.41);
const backing = new M(0x695f53, -1.42);

function pane(a, b, d, z, h) {
  face(new V(a, d, z), X.scale(b - a), Z.scale(h - z), glazing(shopPane));
}

function doubleDoor(x, d, z, sign) {
  const top = z + 2.448;
  for (const s of [-1, 1]) {
    const a = s < 0 ? x - 1.076 : x + 0.008;
    for (const z0 of [z, top - 0.266]) B(a, d - 0.053, z0, a + 1.068, d + 0.051, z0 + 0.266, wood);
    for (const t of [0, 0.463, 0.89]) B(a + t, d - 0.053, z + 0.266, a + t + 0.178, d + 0.051, top - 0.266, wood);
    for (const t of [0.178, 0.641]) {
      pane(a + t, a + t + 0.285, d, z + 0.266, top - 0.266);
      for (const r of [t, t + 0.273])
        B(a + r, d - 0.061, z + 0.264, a + r + 0.012, d - 0.033, top - 0.264, new M(0x6b4429, 0.0218));
    }
    const h = x + s * 0.108;
    B(h - 0.083, d - 0.068, z + 0.677, h + 0.083, d - 0.051, z + 1.578, black);
    B(h - 0.039, d - 0.164, z + 0.699, h + 0.039, d - 0.132, z + 1.565, black);
    for (const k of [0.7, 1.524]) B(h - 0.037, d - 0.148, z + k, h + 0.037, d - 0.046, z + k + 0.042, black);
    B(a, d - 0.063, z, a + 1.068, d + 0.057, z + 0.045, aluminum);
    B(a, d - 0.097, top - 0.022, a + 1.067, d + 0.066, top + 0.042, black);
  }
  for (const t of [x - 1.105, x + 1.105]) B(t - 0.039, d - 0.111, z, t + 0.039, d + 0.103, top + 0.959, black);
  pane(x - 1.107, x + 1.107, d, top, top + 0.942);
  B(x - 1.14, d - 0.092, top + 0.904, x + 1.14, d + 0.083, top + 0.98, black);
  if (sign) {
    label('MYHAL CENTRE', new V(x, d - 0.074, top + 0.322), X.clone(), 1.473, 0.127, 0.017, new M(0xf2ede1, -1.42));
    // Keep the line of small print understated at walking distance.
    B(x - 0.893, d - 0.036, top + 0.163, x + 0.893, d - 0.024, top + 0.173, new M(0xdedacb, 0.22));
  }
}

function shelter(a, b, x, service, corner = false) {
  B(a, -1.535, 4.015, b, 1.866, 4.341, aluminum);
  B(a + 0.035, -1.521, 4.011, b - 0.042, 1.574, 4.031, cement);
  B(a, -1.507, 4.32, b, 1.866, 4.473, stone);
  const count = Math.floor((b - a) / 1.858);
  for (let i = 0; i < count; i++) {
    const t = a + ((i + 0.5) * (b - a)) / count;
    pole(t, -0.896, 3.966, 4.03, 0.098, aluminum, 12);
    pole(t, -0.896, 3.961, 3.974, 0.079, warm, 12);
    B(t - 0.859, -1.503, 4.004, t - 0.846, 0.129, 4.011, new M(0x726f69));
    if (i % 2 === 0) emitter(new V(t, -0.899, 3.87), 5.067, 6.3, 0xffdeba, 2);
  }
  // Flat datum under the door followed by a full-height glazed sidelight.
  // Stop the back wall and soffit at the glass turn. The north door
  // recess is deeper than the glazed return around the west corner.
  const rearEnd = corner ? b - 2.761 : b;
  B(a, -0.352, 0.034, rearEnd, 5.772, 0.173, cement);
  B(a, 0.09, 3.968, rearEnd, 5.766, 5.997, stone);
  if (corner) {
    B(rearEnd, -0.352, 0.034, b, 4.127, 0.173, cement);
    B(rearEnd, 0.09, 3.968, b, 4.127, 5.997, stone);
    B(rearEnd - 0.084, 4.121, 0.161, rearEnd, 5.634, 3.993, aluminum);
  }
  B(a, -0.031, 4.467, b, 0.223, 6.012, buff);
  const left = x - 2.214,
    right = x + 2.214;
  for (const [l, r] of [
    [a, left],
    [right, b],
  ]) {
    if (service > l && service < r) {
      B(l, -0.003, 0.112, service - 0.593, 0.41, 4.026, buff);
      B(service + 0.593, -0.003, 0.112, r, 0.41, 4.026, buff);
      B(service - 0.596, 0.029, 0.17, service + 0.596, 0.25, 4.031, aluminum);
      B(service - 0.543, 0.021, 0.209, service + 0.529, 0.085, 2.59, new M(0x343539, 0.36));
      B(service - 0.502, -0.073, 1.073, service - 0.474, 0.061, 1.482, black);
      B(service - 0.587, -0.059, 2.58, service + 0.585, 0.047, 2.642, black);
      B(service - 0.173, -0.014, 1.692, service + 0.158, 0.026, 1.938, new M(0xe1bd46));
      for (let i = 0; i < 4; i++)
        B(service - 0.137, -0.031, 1.728 + i * 0.047, service + 0.139, -0.009, 1.74 + i * 0.047, black);
    } else {
      pane(l, r, 0, 0.496, 4.022);
      B(l, -0.169, -0.068, r, 0.17, 0.484, stone);
      B(l, -0.172, 0.482, r, 0.122, 0.557, cove);
    }
    for (const t of [l, r]) B(t - 0.063, -0.085, 0.164, t + 0.063, 0.18, 4.025, aluminum);
  }
  for (const [l, r] of [
    [left, x - 1.11],
    [x + 1.11, right],
  ])
    pane(l, r, 0.068, 0.174, 3.601);
  pane(left, right, 0.067, 3.597, 4.025);
  for (const z of [0.159, 3.566]) B(left, -0.055, z, right, 0.195, z + 0.083, aluminum);
  B(x - 1.165, -0.189, 0.131, x + 1.165, 0.381, 0.181, black);
  doubleDoor(x, 0.079, 0.181, true);
  B(a, 5.437, 0.147, rearEnd, 5.65, 4.091, backing);
  for (let t = a + 0.225; t < rearEnd - 0.07; t += 0.216) {
    B(t, 5.08, 0.185, t + 0.124, 5.339, 3.996, wood);
    B(t + 0.036, 1.399, 3.799, t + 0.159, 5.138, 3.996, wood);
  }
  for (const y of [1.262, 4.466]) B(left, y, 3.752, Math.min(right, rearEnd), y + 0.094, 3.846, warm);
  emitter(new V(x, 2.28, 3.532), 5.31, 7.92, 0xffcd92);
}

// Real cavity behind the long eastern lobby. A thin cold light runs below
// the return along the stone sill visible at 1056 s.
function eastLobby() {
  const y0 = -189.747;
  const count = 13;
  const d = (-142.236 - y0) / count;
  B(522.19, y0, 0.093, 528.06, -142.253, 0.162, cement);
  B(527.761, y0, 0.034, 528.109, -142.238, 0.493, stone);
  B(527.735, y0, 4.014, 528.099, -142.236, 6.012, buff);
  B(522.1, y0, 0.126, 522.38, -147.65, 4.128, backing);
  B(522.212, y0, 3.927, 527.852, -147.65, 4.062, cement);
  B(527.955, -151.126, 0.471, 528.13, -142.251, 0.54, cove);
  for (let i = 0; i < count; i++) {
    let y = y0 + d * i;
    if (i >= 10 || i % 4 !== 1) {
      face(new V(528.005, y, 0.481), Y.scale(d), Z.scale(3.578), glazing(shopPane));
      B(527.922, y + d * 0.5, 0.444, 528.067, y + d * 0.5 + 0.059, 4.072, aluminum);
      B(527.906, y, 3.422, 528.074, y + d, 3.481, aluminum);
      if (i < 11) {
        B(522.74, y + 0.57, 0.136, 523.103, y + d - 0.27, 1.118, wood);
        B(522.707, y + 0.527, 1.115, 523.276, y + d - 0.237, 1.23, stone);
        B(523.079, y + 1.03, 1.23, 523.162, y + 1.841, 1.737, aluminum);
        B(523.183, y + 0.212, 3.895, 526.97, y + 0.307, 3.979, warm);
      }
    } else B(527.741, y, 0.489, 528.041, y + d, 4.019, buff);
    B(527.836, y - 0.079, 0.143, 528.084, y + 0.071, 4.026, aluminum);
  }
}

function southWings() {
  for (const [a, b] of [
    [483.59, 494.2],
    [498.78, 511.4],
    [515.78, 528.16],
  ]) {
    const y = -189.901 + (a - 483.59) * 0.00336;
    B(a, y, -0.132, b, y + 0.31, 0.657, cement);
    B(a, y, 3.664, b, y + 0.31, 4.964, buff);
    B(a, y - 0.038, 4.923, b, y + 3.674, 5.998, stone);
    B(a, y + 2.828, 0.195, b, y + 3.171, 4.078, backing);
    const pitch = (b - a) / 4;
    for (let j = 0; j < 4; j++) {
      const x = a + j * pitch;
      B(x, y, 0.567, x + 0.627, y + 0.637, 3.736, buff);
      B(x + pitch - 0.291, y, 0.572, x + pitch, y + 0.631, 3.771, buff);
      pane(x + 0.617, x + pitch - 0.283, y + 0.215, 0.642, 3.693);
      B(x + 0.509, y + 0.11, 0.584, x + pitch - 0.264, y + 0.241, 0.705, aluminum);
      B(x + 0.511, y + 0.11, 2.981, x + pitch - 0.261, y + 0.241, 3.075, aluminum);
      B(x + 0.47, y + 1.749, 0.628, x + pitch - 0.134, y + 2.406, 1.034, wood);
      B(x + 0.447, y + 1.681, 1.021, x + pitch - 0.117, y + 2.49, 1.105, stone);
      B(x + 0.581, y + 1.322, 3.627, x + pitch - 0.241, y + 1.394, 3.694, cove);
      if (j % 2 === 1) B(x + 0.631, y + 0.476, 2.339, x + pitch - 0.287, y + 0.533, 3.662, new M(0x9a9589));
    }
    for (const t of [a, b]) B(t - 0.034, y, -0.141, t + 0.036, -184.873, 4.961, buff);
  }
  for (const [a, b, x] of [
    [494.2, 498.78, 496.24],
    [511.4, 515.78, 513.97],
  ]) {
    B(a, -185.336, -0.104, x - 1.118, -184.753, 3.779, buff);
    B(x + 1.118, -185.336, -0.104, b, -184.753, 3.779, buff);
    B(x - 1.154, -185.321, 3.561, x + 1.154, -184.731, 3.837, aluminum);
    B(a, -189.877, 0.028, b, -182.11, 0.173, cement);
    B(a, -182.651, 0.164, b, -182.529, 3.772, backing);
    B(a, -189.842, 3.673, b, -182.534, 5.998, buff);
    B(a, -189.918, 4.817, b, -186.464, 6.018, stone);
    B(a, -189.904, 3.63, b, -189.683, 3.932, stone);
    B(x - 0.988, -184.07, 3.601, x + 1.056, -183.963, 3.734, warm);
    doubleDoor(x, -185.288, 0.175, false);
  }
}

function bridge() {
  // A low, glazed footbridge spans this lane. The municipal model filled
  // it all the way up from grade to the adjoining building's roof.
  const left = 527.772,
    right = 535.781,
    a = -146.641,
    b = -143.286;
  B(left, a, 5.284, right, b, 5.61, aluminum);
  B(left, a, 9.369, right, b, 9.727, aluminum);
  B(left, a + 0.074, 5.608, right, b - 0.062, 5.662, cement);
  B(left, a + 0.093, 9.268, right, b - 0.107, 9.387, stone);
  for (const y of [a, b]) {
    const s = y === b ? 1 : -1;
    face(new V(s > 0 ? right : left, y, 5.6), X.scale(-s * (right - left)), Z.scale(3.811), glazing(upperPane));
    for (let i = 0; i <= 6; i++) {
      const x = left + ((right - left) * i) / 6;
      B(x - 0.031, y - 0.061, 5.451, x + 0.032, y + 0.059, 9.499, aluminum);
    }
    B(left, y - 0.052, 6.7, right, y + 0.067, 6.776, aluminum);
    B(left, y - 0.053, 8.927, right, y + 0.049, 8.989, aluminum);
    B(left, y - s * 0.48, 9.22, right, y - s * 0.48 + 0.079, 9.299, cove);
    const inside = y - s * 0.268;
    face(new V(s > 0 ? right : left, inside, 5.738), X.scale(-s * (right - left)), Z.scale(0.911), glazing(railPane));
    B(left, inside - 0.045, 5.648, right, inside + 0.05, 5.768, aluminum);
    rod(new V(left, inside, 6.678), new V(right, inside, 6.678), 0.048, stone, 8);
    for (let i = 0; i <= 6; i++) {
      const t = left + ((right - left) * i) / 6;
      B(t - 0.02, inside - 0.03, 5.703, t + 0.02, inside + 0.029, 6.681, aluminum);
    }
    for (const h of [5.274, 9.66]) B(left, y - 0.118, h, right, y + 0.113, h + 0.063, black);
    for (let x = 528.183; x < 535.61; x += 1.442) B(x, y - 0.069, 5.266, x + 0.052, y + 0.061, 5.295, black);
  }
  for (let i = 0; i <= 8; i++) {
    const x = left + ((right - left) * i) / 8;
    B(x - 0.019, a + 0.095, 5.254, x + 0.02, b - 0.091, 5.306, black);
  }
  const wall = new M(0xaa9475, 0.0216);
  const doorY = -144.91;
  for (const [l, r] of [
    [a - 0.069, doorY - 1],
    [doorY + 1, b + 0.119],
  ])
    B(535.61, l, -0.126, 536.033, r, 4.613, wall);
  B(535.61, a - 0.069, 4.571, 536.053, b + 0.121, 15.061, wall);
  B(535.611, doorY - 1, -0.124, 536.048, doorY + 1, 1.45, wall);
  place(new V(535.665, doorY, 1.45), Y.scale(-1), () => {
    B(-1.038, -0.095, 2.958, 1.037, 0.518, 3.16, stone);
    B(-1.14, -0.162, 2.819, 1.14, 0.192, 2.949, stone);
    B(-1.055, 0.129, -0.115, 1.057, 3.005, 0, cement);
    B(-1.06, 2.912, -0.025, 1.058, 3.098, 3.209, backing);
    for (let i = -1; i <= 1; i++) B(i - 0.044, -0.079, -0.01, i + 0.044, 0.124, 2.852, aluminum);
    for (const z of [0, 2.257, 2.753]) B(-1.011, -0.061, z, 1.011, 0.116, z + 0.099, aluminum);
    pane(-1.025, 1.025, 0, 0, 2.859);
    for (const s of [-1, 1]) rod(new V(s * 0.101, -0.123, 0.771), new V(s * 0.101, -0.123, 1.344), 0.026, stone, 8);
    B(-0.799, 0.81, 2.708, 0.829, 0.98, 2.807, warm);
  });
}

export function myhalEnvelope() {
  const nw = new V(483.44, -142.39),
    ne = new V(528, -142.24),
    sw = new V(483.59, -186.77),
    se = new V(528.15, -186.61);
  for (const [a, b, kind] of [
    [nw, ne, 'N'],
    [ne, se, 'E'],
    [se, sw, 'S'],
    [sw, nw, 'W'],
  ])
    myhalElevation(new Front(a, b), kind);
  myhalRoofscape();
  place(ne, nw.sub(ne).unit(), () => {
    shelter(0, 9.445, 3.4, 6.76);
    shelter(33.535, 44.57, 41.4, 37.9, true);
    B(9.428, 0, -0.134, 33.552, 0.433, 6.011, buff);
    B(9.415, -0.057, -0.056, 33.599, 0.201, 0.449, cement);
    B(9.441, -0.115, 5.672, 33.546, 0.872, 6.021, stone);
    B(9.43, -0.049, 0.148, 9.553, 5.512, 4.058, buff);
    B(33.391, -0.036, 0.135, 33.552, 4.921, 4.029, buff);
    for (let i = 0; i < 19; i++) {
      const x = 9.71 + i * 1.301;
      B(x, -0.012, 0.449, x + 0.024, 0.031, 5.642, new M(0x968369, 0.0212));
    }
    B(29.842, -0.078, 1.37, 31.323, 0.095, 2.428, aluminum);
    for (let i = 0; i < 12; i++)
      B(29.863, -0.114, 1.418 + i * 0.08, 31.311, -0.071, 1.444 + i * 0.08, new M(0x595451, 0.351));
  });
  eastLobby();
  southWings();
  bridge();
}

// Trim only the surveyed cap on the false bridge. Clip spanning triangles
// to the wall plane so that the remainder still closes the existing roof.
export function myhalRoof(a, b, c, z, paint) {
  const p = [a, b, c];
  if (Math.abs(z - 4.81) < 0.002 || Math.abs(z - 4.9) < 0.002) {
    return p.every((v) => v.x > 483.39 && v.x < 528.18 && v.y > -189.93 && v.y < -140.69);
  }
  if (Math.abs(z - 15.06) > 0.001 || !p.some((v) => v.x > 529.28 && v.x < 529.43 && v.y > -146.71 && v.y < -143.23))
    return false;
  const cut = [];
  for (let i = 0; i < 3; i++) {
    const q = p[i],
      r = p[(i + 1) % 3];
    const l = q.x >= 535.64,
      h = r.x >= 535.64;
    if (l) cut.push(q);
    if (l !== h) cut.push(q.add(r.sub(q).scale((535.64 - q.x) / (r.x - q.x))));
  }
  for (let i = 1; i < cut.length - 1; i++)
    if (
      cut[i]
        .sub(cut[0])
        .cross(cut[i + 1].sub(cut[0]))
        .len() > 0.00001
    )
      tri(cut[0], cut[i], cut[i + 1], paint);
  return true;
}
