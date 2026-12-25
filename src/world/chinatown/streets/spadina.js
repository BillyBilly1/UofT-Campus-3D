import { glazing, Room, upperPane } from '../buildings/interiors.js';
import { B, front as _front, iron, face, rod, steel, tile, pole, xf, black, silver, cream } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Y, Z, X as _X } from '../../../simulation/chinatown/coordinates.js';
import { bankJambs, collegeCorner } from '../buildings/college-corner.js';
import { blade } from '../buildings/blade.js';

// Southwest view from Rexall, reconstructed from #164 01:11–01:26 and 02:18–02:28.
// On the south sidewalk the visible front runs from high X to low X.
export function spadinaSouth() {
  let slate = 0x23344a,
    porcelain = 0xc0b7aa,
    ink = 0x252429;
  let bank = glazing();
  let windowsAt = (a, b, y, z, h, n, pane, rim) => {
    if (pane.g > -5) {
      B(a, y - 0.28, z, b, y - 0.13, z + h, new M(rim));
    }
    for (let j = 0; j < n; j++) {
      let step = (b - a) / n,
        x = a + step * j;
      _front(x + step / 2, y - 0.06, z + 0.05, step - 0.046, h - 0.1, duplicate(pane), -1);
      B(x, y - 0.15, z, x + 0.047, y, z + h, new M(rim));
    }
    B(a, y - 0.18, z, b, y, z + 0.053, new M(rim));
    B(a, y - 0.18, z + h - 0.06, b, y, z + h, new M(rim));
  };
  group('S / 501 National Bank - corner entrance');
  new Room(15.45, 28, -15.63, -1, 0.15).furnish('national');
  collegeCorner();
  B(18.1, -22.06, 3.28, 28, -16.4, 7.22, new M(0x982432));

  B(18.19, -19, 6.08, 27.91, -16.02, 6.37, new M(0xa72534));
  B(26.8, -19.2, 0.15, 28, -15.5, 6.64, new M(0xad2d38));
  B(27.22, -19.4, 6.6, 27.97, -16.04, 9.67, new M(0xbd2334));
  windowsAt(18.12, 26.8, -15.65, 0.17, 3.24, 8, duplicate(bank), ink);
  windowsAt(18.44, 26.58, -15.58, 4.5, 1.57, 7, new M(0x43454b, 0.87), iron);
  for (let j = 0; j < 5; j++) {
    face(new V(15.439, -18.309 - j * 1.29, 0.25), Y.scale(-1.242), Z.scale(3.08), new M(0x668488, -6.24));
  }
  let p = new V(18.12, -15.677, 0.158),
    u = new V(-1, -1, 0).unit(),
    normal = new V(-1, 1, 0).unit();
  let span = 3.77;
  bankJambs(p, u);
  for (let k of [0, 1.88, 3.73]) {
    rod(p.add(u.scale(k)), p.add(u.scale(k)).add(Z.scale(3.25)), 0.041, new M(ink));
  }
  face(p.clone(), u.scale(span), Z.scale(3.28), duplicate(bank));
  for (let k of [1.72, 2.04]) {
    rod(
      p.add(u.scale(k)).add(normal.scale(0.071)).add(Z.scale(0.8)),
      p.add(u.scale(k)).add(normal.scale(0.071)).add(Z.scale(1.28)),
      0.023,
      new M(steel),
    );
  }
  face(
    p.add(Z.scale(2.052)).add(u.scale(0.654)).add(normal.scale(0.053)),
    u.scale(2.45),
    Z.scale(1.16),
    tile('nbDoor'),
  );
  rod(p.add(Z.scale(2.04)), p.add(u.scale(span)).add(Z.scale(2.04)), 0.038, new M(ink));
  for (let h of [0.25, 0.997, 2.05]) {
    B(18.108, -15.69, h, 26.796, -15.643, h + 0.039, new M(ink));
  }
  for (let i = 0; i < 5; i++) {
    B(15.401, -19.59 - 1.29 * i, 0.17, 15.461, -19.542 - 1.29 * i, 3.383, new M(iron));
    B(15.392, -19.58 - 1.29 * i, 0.174, 15.445, -18.284 - 1.29 * i, 0.256, new M(iron));
  }
  B(15.22, -24.41, 3.39, 27.95, -15.25, 4.46, new M(slate));
  B(15.28, -24.41, 3.349, 27.88, -15.32, 3.39, new M(porcelain));
  for (let x of [16.31, 17.29, 18.31]) {
    pole(x, -15.877, 3.339, 3.35, 0.079, new M(0xffefcf, 1.24));
  }
  _front(19.25, -15.24, 3.42, 4.16, 1.01, tile('matNationHan'), -1);
  _front(24.156, -15.24, 3.42, 3.69, 1.01, tile('national'), -1);
  xf(15.21, -17.342, 3.42, 3.69, 1.01, 'national', -1);
  xf(15.21, -21.94, 3.42, 4.16, 1.01, 'matNationHan', -1);
  blade(26.983, -15.51, 2.917, 0.752, 1.46, 'nbFlag', slate, -1, 0.456);
  block(15.45, -32, 28, -18.25);
  block(18.08, -18.28, 28, -15.59);
  for (let i = 0; i < 12; i++) {
    block(15.45 + i * 0.222, -18.44, 15.69 + i * 0.222, -18.1 + i * 0.222);
  }
  group('S / west arcade and raised landing');
  B(28, -33, 0, 49.07, -23.87, 9.83, new M(0x645650));
  new Room(28, 49.07, -17.49, -1, 1.55).furnish('trade');
  B(28, -21, 4.02, 49.07, -16.94, 8.73, new M(0x716b65));
  B(28, -19, 8.67, 49.07, -16.81, 8.85, new M(iron));
  for (let i = 0; i < 4; i++) {
    let a = 28 + i * 5.264;
    windowsAt(a + 0.11, a + 5.16, -16.61, 5.02, 2.17, 4, new M(i % 2 ? 0x524644 : 0x46494d, 0.72), ink);
    B(a + 0.08, -17.02, 7.27, a + 5.19, -16.63, 8.59, new M(0x9a928b));
  }
  B(28, -21, 3.74, 49.07, -15.65, 4.851, new M(ink));
  for (let z of [3.737, 4.823]) {
    B(28, -15.74, z, 49.07, -15.586, z + 0.06, new M(steel));
  }
  for (let x of [28, 32.47, 36.12, 40.23]) {
    B(x, -21, 0.15, x + 0.16, -16.242, 3.79, new M(ink));
    B(x, -17.99, 0.14, x + 0.134, -16.212, 1.56, tile('matFieldstone', 1.31));
  }
  for (let [l, r] of [
    [28.16, 32.47],
    [32.63, 36.12],
    [36.28, 40.23],
  ]) {
    B(l, -21, 0.12, r, -16.55, 1.53, tile('matFieldstone', 1.17, 0xb6a899));
    windowsAt(l, r, -17.39, 1.54, 2.22, 3, glazing(), ink);
    windowsAt(l + 0.17, r - 0.16, -16.31, 0.36, 1.025, 3, new M(0x2b3437, 0.7), ink);
    B(l + 0.17, -16.83, 1.38, r - 0.16, -16.16, 1.68, new M(ink));
    for (let z of [1.39, 1.67]) {
      B(l + 0.16, -16.21, z, r - 0.15, -16.13, z + 0.032, new M(steel));
    }
    B(l + 0.057, -15.65, 4.01, r - 0.052, -15.617, 4.612, new M(0x36373b));
  }
  block(28, -32, 40.39, -16.16);
  block(40.39, -32, 44.74, -16.18);
  block(44.74, -32, 48.91, -19.31);
  block(48.91, -32, 49.07, -16.21);
  group('S / 493 South China Herbs and lower royaltea');
  B(40.39, -21, 0, 44.713, -16.42, 1.61, new M(0x252024));
  windowsAt(40.4, 44.68, -16.176, 0.156, 1.139, 3, glazing(), black);
  B(40.39, -16.81, 1.258, 44.718, -15.884, 1.91, new M(steel));
  _front(42.541, -15.876, 1.306, 3.68, 0.57, tile('royal'), -1);
  windowsAt(40.39, 44.69, -17.12, 1.676, 2.06, 4, glazing(), ink);
  B(44.69, -21, 0, 48.935, -18.46, 1.71, tile('grit', 1.34));
  windowsAt(44.71, 48.92, -19.31, 1.708, 2.054, 4, glazing(), ink);
  for (let j = 0; j < 10; j++) {
    let edge = -15.68 - 0.28 * j,
      z = 0.304 + 0.156 * j;
    B(44.74, -18.5, 0.145, 48.91, edge, z, new M(0x756c64, 0.0214));
    B(44.75, edge - 0.049, z, 48.898, edge + 0.009, z + 0.014, new M(steel));
  }
  for (let x of [44.73, 48.89]) {
    for (let j = 0; j < 6; j++) {
      pole(x, -15.74 - j * 0.55, 0.31 + 0.305 * j, 1.19 + 0.305 * j, 0.031, new M(steel));
    }
    rod(new V(x, -15.74, 1.19), new V(x, -18.49, 2.715), 0.042, new M(silver));
    for (let s of [-1, 1]) {
      face(
        new V(x + 0.036 * s, s > 0 ? -18.49 : -15.74, s > 0 ? 1.92 : 0.395),
        new V(0, 2.75 * s, -1.525 * s),
        Z.scale(0.63),
        new M(0x184338),
      );
    }
  }
  for (let x of [44.786, 48.857]) {
    for (let z of [0.15, 0.256]) {
      B(x - 0.068, -18.52, z, x + 0.069, -15.695, z + 0.083, new M(iron));
    }
  }
  for (let x of [28.285, 32.525, 36.19, 40.232, 42.911, 44.645]) {
    B(x - 0.049, -17.49, 1.55, x + 0.049, -16.21, 3.721, new M(ink));
    B(x - 0.121, -16.24, 1.54, x + 0.121, -16.134, 3.763, new M(0x463c36));
  }
  for (let x = 28.41; x < 40.14; x += 0.852) {
    pole(x, -16.17, 1.56, 2.307, 0.019, new M(ink));
  }
  for (let z of [1.793, 2.064, 2.302]) {
    rod(new V(28.16, -16.17, z), new V(40.23, -16.17, z), 0.023, new M(iron));
  }
  B(43.66, -15.648, 4.025, 48.955, -15.567, 4.666, new M(steel));
  _front(46.303, -15.558, 4.095, 4.34, 0.49, tile('southChina'), -1);
  for (let j = 0; j < 2; j++) {
    let x = 43.89 - j * 0.84;
    _front(x, -17.035, 2.039, 0.734, 0.985, tile(j ? 'matHerbsB' : 'matHerbsA'), -1);
  }
  B(44.31, -15.374, 0.145, 44.63, -15.096, 1.428, new M(0x25252b));
  B(44.22, -15.434, 1.417, 44.716, -15.053, 1.616, new M(iron));
  face(new V(44.721, -15.052, 1.612), _X.scale(-0.495), new V(0, -0.38, 0.13), new M(0x2c4057, 0.82));
  _front(44.47, -15.091, 0.91, 0.173, 0.38, new M(cream), -1);
  block(44.22, -15.434, 44.716, -15.053);
}
