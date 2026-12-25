import { tile, PI, quad, rod } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, shopPane } from './interiors.js';
import { Wall, Dice } from './design.js';
import { Course } from './bond.js';
import { X } from '../../../simulation/campus/coordinates.js';
import { playhouseSash, creamPaint, playhouseTrim } from './playhouse.js';

export const auditoriumSill = 0.883;

export const spring = 3.159;

export const opening = 0.931;

export function auditoriumMortar() {
  return tile('wine', 3.012, 0x6b9aab);
}

export function arch(f, x, r) {
  let paint = new M(0xcecbc4, -0.719),
    bead = new M(0xb6b0a3, -0.719),
    shade = new M(0x413a38, 0.178);
  let a = x - opening,
    b = x + opening;
  let polar = (t, radius, d) => {
    return f.p(x + Math.cos(t * PI) * radius, d, spring + Math.sin(t * PI) * radius);
  };
  let strip = (R, width, d, back, material, n = 32) => {
    for (let j = 0; j < n; j++) {
      let u = j / n,
        t = (j + 1) / n;
      quad(polar(u, R, d), polar(u, R + width, d), polar(t, R + width, d), polar(t, R, d), duplicate(material));
      quad(polar(u, R, d), polar(t, R, d), polar(t, R, back), polar(u, R, back), duplicate(material));
      quad(
        polar(t, R + width, d),
        polar(u, R + width, d),
        polar(u, R + width, back),
        polar(t, R + width, back),
        duplicate(material),
      );
    }
  };
  let top = 4.614;
  for (let j = 0; j < 32; j++) {
    let u = j / 32,
      t = (j + 1) / 32;
    let p = polar(u, opening, 0.002),
      q = polar(t, opening, 0.002);
    quad(p.clone(), new V(p.x, p.y, top), new V(q.x, q.y, top), q.clone(), new M(0x736461, -0.721));
    quad(p.clone(), q.clone(), polar(t, opening, 0.469), polar(u, opening, 0.469), new M(0x57403b));
    let hub = f.p(x, 0.105, spring);
    quad(hub.clone(), polar(u, opening, 0.105), polar(t, opening, 0.105), hub.clone(), glazing(shopPane));
    let centre = f.p(x, 0.47, spring);
    quad(centre.clone(), polar(u, opening, 0.47), polar(t, opening, 0.47), centre.clone(), new M(0x222126, 0.167));
  }
  strip(opening, 0.292, -0.012, 0.016, new M(0x695b57));
  for (let k = 0; k < 3; k++) {
    let R = opening + 0.004 + 0.097 * k;
    let n = 41 + 4 * k;
    for (let j = 0; j < n; j++) {
      let u = (j + 0.057) / n,
        t = (j + 0.943) / n,
        d = r.sample(-0.034, -0.018);
      let stone = new M(r.tint(r.pick([0x4c3634, 0x462f2a, 0x45322e, 0x4c3832, 0x4e352f]), 0.048), -0.721);
      let p = polar(u, R, d),
        q = polar(t, R, d),
        top = polar(t, R + 0.09, d),
        base = polar(u, R + 0.09, d);
      quad(p.clone(), base.clone(), top.clone(), q.clone(), stone);
      quad(p.clone(), q.clone(), polar(t, R, -0.008), polar(u, R, -0.008), stone);
      quad(p.clone(), polar(u, R, -0.008), polar(u, R + 0.09, -0.008), base.clone(), stone);
    }
  }
  strip(0.842, 0.084, 0.021, 0.148, paint);
  strip(0.833, 0.019, 0.013, 0.068, duplicate(bead));
  strip(0.471, 0.112, -0.021, 0.147, paint);
  strip(0.441, 0.037, -0.034, 0.087, duplicate(bead));
  strip(0.132, 0.026, 0.033, 0.109, paint, 16);
  for (let j = 1; j < 6; j++) {
    rod(polar(j / 6, 0.153, 0.059), polar(j / 6, 0.457, 0.059), 0.012, paint, 5);
  }
  for (let j = 1; j < 6; j++) {
    let u = j / 6,
      t = j % 2 ? 0.011 : 0.034;
    rod(polar(u, 0.565, 0.049), polar(u, 0.859, 0.049), t, duplicate(j % 2 ? bead : paint), 5);
  }
  f.part(
    a - 0.091,
    b + 0.091,
    -0.206,
    0.337,
    auditoriumSill - 0.117,
    auditoriumSill + 0.008,
    tile('grit', 2.21, 0xb7aa9e),
  );
  f.part(a - 0.074, b + 0.074, -0.176, -0.093, auditoriumSill - 0.157, auditoriumSill - 0.099, new M(0x776963));
  f.part(a, b, 0.453, 0.476, auditoriumSill, spring, new M(r.pick([0x232228, 0x202128, 0x2b2525])));
  for (let s of [-1, 1]) {
    let q = x + s * opening;
    f.part(q - 0.018, q + 0.018, -0.012, 0.465, auditoriumSill, spring, duplicate(shade));
    q = x + s * 0.879;
    f.part(q - 0.042, q + 0.042, 0.021, 0.201, auditoriumSill, spring, paint);
    q = x + s * 0.505;
    f.part(q - 0.062, q + 0.062, -0.042, 0.165, auditoriumSill, spring, paint);
    f.part(q - 0.034, q + 0.034, -0.056, -0.036, auditoriumSill + 0.021, spring - 0.022, duplicate(bead));
    f.part(q - 0.059, q + 0.059, -0.073, -0.026, auditoriumSill + 0.012, auditoriumSill + 0.062, paint);
  }
  f.part(a, b, 0.028, 0.178, spring - 0.029, spring + 0.034, paint);
  f.part(a, b, 0.007, 0.267, auditoriumSill, auditoriumSill + 0.062, paint);
  let cut = r.sample(auditoriumSill + 0.521, spring - 0.093);
  if (r.sample() < 0.41) {
    f.panel(a + 0.023, b - 0.023, 0.287, cut, spring, new M(0x3a3432));
  }
  for (let k = -1; k <= 1; k++) {
    let l = x + (k < 0 ? -0.834 : k == 0 ? -0.438 : 0.565),
      w = k ? 0.27 : 0.876;
    f.panel(l, l + w, 0.127, auditoriumSill + 0.058, spring - 0.024, glazing(shopPane));
    for (let j = 1; j <= 3; j++) {
      let z = auditoriumSill + (spring - auditoriumSill) * j * 0.25;
      let joint = j == 2;
      let front = !joint ? 0.087 : k ? 0.044 : 0.014;
      f.part(l, l + w, front, 0.133, z - 0.012, z + (joint ? 0.033 : 0.009), joint ? paint : new M(0x776f64, -0.719));
    }
  }
  for (let q of [x - 0.148, x + 0.148]) {
    f.part(q - 0.011, q + 0.011, 0.092, 0.136, auditoriumSill + 0.031, spring - 0.024, new M(0x726960, -0.719));
  }
  f.part(x - 0.472, x + 0.472, -0.058, 0.161, spring - 0.042, spring + 0.018, paint);
}

export function drain(f, x) {
  let painted = new M(0xc1bcaf, -0.719);
  f.line(x, -0.094, 0.312, x, -0.094, 12.951, 0.056, duplicate(painted), 9);
  f.line(x, -0.094, 12.941, x, -0.376, 13.531, 0.057, duplicate(painted), 9);
  for (let z = 0.461; z < 12.67; z += 2.016) {
    f.line(x, -0.094, z, x, -0.094, z + 0.071, 0.062, new M(0xb1a799, 0.184), 8);
    f.part(x - 0.093, x + 0.093, -0.106, 0.024, z + 0.051, z + 0.073, new M(0x726357));
  }
  f.line(x, -0.094, 0.326, x, -0.294, 0.181, 0.058, duplicate(painted), 8);
  f.part(x - 0.072, x + 0.071, -0.839, -0.253, 0.139, 0.212, duplicate(painted));
  f.panel(x - 0.066, x + 0.066, -0.841, 0.147, 0.204, new M(0x3d3935));
}

export function auditoriumServices(f, x) {
  let steel = new M(0x615a53, 0.257),
    seal = new M(0x373332, 0.154);
  f.line(x, -0.045, 0.176, x, -0.045, 3.77, 0.041, duplicate(seal), 8);
  f.line(x, -0.047, 3.723, x, -0.071, 3.81, 0.054, duplicate(steel), 8, 0.04);
  f.part(x - 0.069, x + 0.069, -0.098, 0.022, 3.742, 3.856, duplicate(steel));
  for (let h of [0.29, 1.38, 2.713, 3.648]) {
    f.line(x, -0.046, h, x, -0.046, h + 0.038, 0.046, duplicate(steel), 7);
    f.part(x - 0.079, x + 0.079, -0.074, 0.022, h + 0.011, h + 0.031, duplicate(seal));
  }
}

export function auditoriumBuild() {
  let f = new Wall(126.043, 1);
  let r = new Dice(716949);
  let wall = new Course(new V(0, 126.043, 0), X.clone(), true);
  let grid = [505.477, 509.792, 513.758, 517.724, 521.69, 525.49, 529.12, 532.702];
  for (let i = 0; i < 7; i++) {
    let a = grid[i],
      b = grid[i + 1],
      c = (a + b) * 0.5;
    for (let [l, t] of [
      [a, c - opening],
      [c + opening, b],
    ]) {
      wall.lay(l, t, 0.141, 8.736);
    }
    wall.lay(c - opening, c + opening, 0.141, auditoriumSill);
    wall.lay(c - opening, c + opening, spring, 4.614, c, opening + 0.158);
    arch(f, c, r);
    wall.lay(c - opening, c + opening, 4.614, 8.736);
    f.panel(a, b, -0.005, 8.736, 13.347, auditoriumMortar());
    f.part(a, b, 0.008, 0.488, 4.618, 13.351, new M(0x48312c));
    playhouseSash(f, c, 6.017, 2.566, 1.272, -0.046, r);
    f.part(c - 0.218, c - 0.191, -0.131, -0.078, 6.082, 8.521, new M(creamPaint));
    f.part(c + 0.191, c + 0.218, -0.131, -0.078, 6.082, 8.521, new M(creamPaint));
    for (let z of [6.671, 7.932]) {
      f.part(c - 0.576, c + 0.576, -0.128, -0.094, z, z + 0.024, new M(creamPaint));
    }
    if (i == 0 || i == 5) {
      auditoriumServices(f, c - 1.369);
    }
  }
  f.line(grid[0], -0.031, 0.622, grid[7], -0.031, 0.622, 0.016, new M(0x554d46), 6);
  for (let x = grid[0] + 0.627; x < grid[7]; x += 1.757) {
    f.part(x - 0.013, x + 0.013, -0.052, 0.021, 0.595, 0.648, new M(0x655e5a, 0.214));
  }
  for (let x of [510.42, 517.721, 522.252, 529.124]) {
    drain(f, x);
  }
  f.part(grid[0], grid[0] + 0.307, -0.169, 0.195, 0.134, 12.784, auditoriumMortar());
  f.part(grid[7] - 0.312, grid[7], -0.17, 0.195, 0.14, 13.14, auditoriumMortar());
  for (let x of [505.996, 523.164]) {
    f.part(x - 0.181, x + 0.181, -0.113, 0.035, 4.973, 5.193, new M(0x272727));
    f.part(x - 0.151, x + 0.151, -0.157, -0.092, 4.997, 5.141, new M(0xffdca4, 1.317));
    f.part(x - 0.197, x + 0.197, -0.199, -0.097, 5.125, 5.186, new M(0x484440));
  }
  playhouseTrim(f, grid[0], grid[7], 13.122);
}
