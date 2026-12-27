import { westCollege } from './quad-west.js';
import { innerCollege } from './quad-east.js';
// West passage, the east-facing timber cloister and Laidlaw's inner arcade.
// The two sides differ strongly from the Front Campus rubble masonry.
// City heritage report 264800, ERA views 6, 9 and 10 (pp. 69, 71).
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { quad, face, B, rod, pole } from '../core/geometry.js';
import { place, Dice, emitter, hedge } from './design.js';
import {
  masonry,
  arch,
  windowBay,
  shaft,
  corbels,
  lead,
  iron,
  salt,
  shadow,
  honey,
  cream,
} from './circle-north-stone.js';
import { sashHood, coveredWalk, conductor, courtLight } from './college-cloister.js';
import {
  quadWest,
  quadFront,
  quadSteps,
  quadRise,
  quadRun,
  quadFloor,
  quadLeft,
  quadRight,
  quadMouth,
  quadStair,
} from '../../../simulation/campus/circle-north.js';

const sides = [-1, 1],
  buff = new M(0xc2ad83, 0.0212),
  lintel = new M(0xb2a896, 0.0212);
const ash = new M(0x91877b, 0.0216),
  silver = new M(0xbdb9aa, 0.326);
const wood = new M(0xd2c293, 0.163),
  soffit = new M(0x685944, 0.224);
const lamp = new M(0xffe8b6, 1.792);

export function splitWall(l, r, y, back, top, x) {
  B(l, y, 0.037, x - 1.656, back, top, shadow);
  B(x + 1.656, y, 0.037, r, back, top, shadow);
  B(x - 1.659, y, 4.469, x + 1.659, back, top, shadow);
}

// Close the spandrels over a real empty arch, leaving a clear line of
// sight underneath. The two wedges at the crown use a single point.
function spandrel(x, y, z, r, h, paint, n = 16) {
  const point = (j) => new V(x + r * Math.cos((Math.PI * j) / n), y, z + h * Math.sin((Math.PI * j) / n));
  for (let j = 0; j < n; j++) {
    const a = point(j),
      b = point(j + 1);
    quad(a, new V(a.x, y, z + h), new V(b.x, y, z + h), b, paint);
  }
}

function flags(l, r, y, back, z, span = 0.76) {
  const step = (back - y) / Math.ceil((back - y) / span);
  const d = new Dice(Math.round(l * 777));
  const mats = [0xb8afa1, 0xb4ae9e, 0xaca79b, 0xc1b9ac, 0x9e9789].map((c) => new M(c, 0.0212));
  B(l, y, 0.046, r, back, z - 0.011, ash);
  for (let b = y; b < back - 0.01; b += step) {
    let a = l;
    while (a < r - 0.01) {
      let w = span * d.sample(0.858, 1.691);
      if (a + w > r - 0.307) w = r - a;
      face(new V(a + 0.005, b + 0.005, z), X.scale(w - 0.01), Y.scale(step - 0.01), d.pick(mats));
      a += w;
    }
  }
}

// Local -Y looks west. The path enters at 592.19,34.98 and passes below
// the range, emerging into the covered walk on the far side.
function passage() {
  const r = 1.651,
    h = 2.884;
  place(new V(592.042, 35.079), Y.scale(-1), () => {
    flags(-1.683, 1.683, -1.126, 12.176, 0.177, 0.633);
    spandrel(0, -0.203, h, r, 1.587, honey);
    arch(0, -0.304, h, r, 1.587, 0.183, 12.403, cream, 19, soffit);
    for (const s of sides) {
      B(s * r, -0.263, 0.038, s * (r + 0.324), 12.183, 4.489, shadow);
      for (let i = 0; i < 11; i++) {
        const z = 0.138 + i * 0.256;
        B(s * (r - 0.023), -0.291, z, s * (r + 0.149), 12.129, z + 0.249, i % 4 === 0 ? salt : ash);
      }
    }
    for (let j = 0; j <= 4; j++) {
      const y = 0.241 + 2.861 * j;
      arch(0, y, h, r - 0.108, 1.486, 0.129, 0.242, cream, 17, honey);
      for (const s of sides) shaft(s * 1.565, y + 0.122, 0.176, h, 0.104, honey);
      if (j < 4) {
        const v = y + 1.434;
        pole(0, v, 3.768, 4.482, 0.045, iron, 7);
        pole(0, v, 3.544, 3.839, 0.143, lamp, 7);
        for (const z of [3.517, 3.857]) pole(0, v, z - 0.033, z + 0.033, 0.169, iron, 7);
        emitter(new V(0, v, 3.423), 5.23, 8.691, 0xffd39d, 4);
      }
    }
  });
  // Flagstones bridge the cloister and the existing court path.
  flags(606.658, 611.091, 33.502, 36.682, 0.174);
}

function cloister() {
  const length = 44.537,
    portal = 6.909;
  const openings = [];
  for (let j = 0; j < 10; j++) {
    const x = ((j + 0.5) * length) / 10;
    openings.push([x, 6.102, 8.112, 0.727, 0.732, 'grid'], [x, 11.129, 12.695, 0.632, 0.143, 'grid']);
    if (j !== 1) openings.push([x, 1.019, 2.551, 0.678, 0.331, 'grid']);
  }
  splitWall(0, length, 1.051, 1.529, 14.19, portal);
  masonry(
    -0.043,
    length + 0.041,
    0,
    0.06,
    14.193,
    [...openings, [portal, 0, 2.884, 1.651, 1.587]],
    62753,
    0x90816d,
    0.258,
  );
  for (const [i, row] of openings.entries()) windowBay(row, 728313 + i, 0.967);
  arch(portal, -0.149, 2.884, 1.651, 1.587, 0.175, 0.323, cream, 19);
  spandrel(portal, -0.018, 2.884, 1.651, 1.587, buff);
  for (const s of sides) shaft(portal + s * 1.734, -0.115, 0.162, 2.884, 0.126);
  for (const u of [0, length]) B(u - 0.102, -0.047, 0.035, u + 0.078, 1.331, 14.195, honey);
  for (let j = 0; j < 10; j++) {
    const x = ((j + 0.5) * length) / 10;
    sashHood(x, 6.102, 8.112, 0.727);
    sashHood(x, 11.129, 12.695, 0.632, true);
  }
  coveredWalk(length, portal);
  for (const j of [1, 4, 7, 9]) conductor((j * length) / 10, 14.259, -0.276);
  B(-0.139, -2.733, 3.627, length + 0.143, 0.026, 3.726, soffit);
  flags(0, length, -2.679, 0.021, 0.171, 0.715);
  // The cloister photograph shows a knee wall with a pale cap and
  // short turned columns. Leave entrances aligned with the west arch,
  // the centre path and the raised courtyard's western flight.
  const station = (i) => (i === 2 ? 4.973 : i === 3 ? 8.806 : (i * length) / 16);
  const open = [2, 7, 12, 14];
  const ivory = new M(0xd8d4bd, 0.226);
  for (let j = 0; j <= 16; j++) {
    const x = station(j),
      v = -2.588;
    if (j < 16 && !open.includes(j)) {
      const end = station(j + 1);
      B(x, v - 0.183, 0.036, end, v + 0.184, 1.064, ash);
      masonry(x, end, v - 0.188, 0.118, 1.064, [], 99107 + j, 0x8c836d, 0.197);
      B(x, v - 0.232, 1.042, end, v + 0.224, 1.133, cream);
      B(x, v - 0.217, 1.128, end, v + 0.193, 1.239, ivory);
      for (let k = 0; k < 14; k++) {
        const a = x + ((end - x) * k) / 14;
        B(a, v - 0.212, 0.991, a + 0.063, v - 0.177, 1.059, cream);
      }
      block(606.531, 28.169 + x, 606.897, 28.169 + end);
    }
    B(x - 0.139, v - 0.144, 0.121, x + 0.139, v + 0.144, 1.351, ivory);
    pole(x, v, 1.321, 1.437, 0.186, ivory, 10);
    pole(x, v, 1.417, 2.719, 0.119, ivory, 12);
    pole(x, v, 2.578, 2.642, 0.161, cream, 10);
    rod(new V(x, v, 2.624), new V(x, v, 2.829), 0.165, ivory, 12, 0.244);
    B(x - 0.244, v - 0.242, 2.773, x + 0.244, v + 0.239, 2.883, ivory);
    B(x - 0.126, v - 0.126, 2.806, x + 0.126, v + 0.126, 3.594, wood);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4,
        dx = Math.cos(a),
        dy = Math.sin(a);
      rod(
        new V(x + dx * 0.132, v + dy * 0.132, 2.638),
        new V(x + dx * 0.228, v + dy * 0.228, 2.79),
        0.019,
        cream,
        4,
        0.035,
      );
    }
    B(x - 0.089, -2.806, 3.472, x + 0.088, 0.021, 3.638, ivory);
    for (const s of sides)
      if ((j !== 0 || s > 0) && (j !== 16 || s < 0)) {
        const point = (t) => new V(x + s * (0.137 + 0.698 * (1 - Math.cos(t))), v, 2.872 + 0.721 * Math.sin(t));
        for (let k = 0; k < 6; k++) {
          const a = point((k * Math.PI) / 12),
            b = point(((k + 1) * Math.PI) / 12);
          rod(a, b, 0.073, ivory, 6);
        }
        rod(new V(x + s * 0.088, v, 2.915), new V(x + s * 0.731, v, 3.599), 0.066, wood, 6);
        B(x + s * 0.225, v - 0.093, 2.985, x + s * 0.442, v + 0.093, 3.078, ivory);
      }
    if (j % 3 === 1) {
      pole(x, -1.301, 3.331, 3.527, 0.133, lamp, 6);
      emitter(new V(x, -1.301, 3.214), 6.741, 6.455, 0xffe8bc, 4);
    }
  }
}

// Sixteen piers and a recessed colonnade in blonde brick. Two storeys
// of short, square-headed sashes above. The arcade is walkable behind
// the arch plane up to the recessed backing, including between piers.
function arcade() {
  const step = 3.174,
    left = 2.28,
    span = 53.971,
    radius = 1.172,
    spring = 3.72,
    high = 4.931;
  const holes = [];
  for (let j = 0; j < 16; j++) {
    const x = left + step * (j + 0.5);
    holes.push([x, 6.107, 8.119, 0.564, 0.128, 'plain'], [x, 10.182, 12.161, 0.553, 0.127, 'plain']);
  }
  B(-0.023, 0.928, high, span + 0.027, 1.523, 14.202, shadow);
  masonry(-0.044, span + 0.043, 0, high, 14.187, holes, 811784, 0xb9a680, 0.224);
  for (const [i, row] of holes.entries()) windowBay(row, 18824 + i, 0.894);
  corbels(0.03, span - 0.036, 13.548, 13.548, 81, buff, 0.192);
  B(-0.025, -0.292, 14.053, span + 0.025, 0.087, 14.206, lead);
  B(0, -0.016, 0.084, left, 0.196, high, buff);
  B(left + 16 * step, -0.014, 0.084, span, 0.172, high, buff);
  for (const x of [0, span]) B(x - 0.145, -0.073, 0.084, x + 0.146, 3.292, 14.169, buff);
  for (const x of [left, span - 0.281]) B(x - 0.125, -0.021, 0.063, x + 0.125, 3.031, high, honey);
  B(left, 0.415, high - 0.132, span, 2.823, high + 0.123, lintel);
  const inner = [];
  for (let j = 0; j < 16; j++) {
    const x = left + step * (j + 0.5);
    for (const s of sides) {
      const p = x + s * radius;
      B(p, -0.036, 0.134, x + s * (step / 2 + 0.009), 0.522, spring, buff);
      B(p, -0.144, 0.154, p + s * 0.285, 0.711, spring, lintel);
    }
    // ERA 0457. The jamb joints turn into the archway. There is a
    // narrow return to the inner face, not just one band on the lawn.
    for (const side of sides) {
      const t = x + side * radius;
      for (let k = 0; k < 7; k++) {
        const z = quadFloor + ((spring - quadFloor) * k) / 7;
        B(t - side * 0.016, -0.158, z, t + side * 0.281, 0.726,
          z + (spring - quadFloor) / 7 - 0.009, k % 3 === 0 ? cream : lintel);
      }
      B(t - side * 0.043, -0.182, spring - 0.071, t + side * 0.314, 0.756, spring, cream);
    }
    arch(x, -0.144, spring, radius, high - spring, 0.246, 0.853, lintel, 19, ash);
    spandrel(x, -0.037, spring, radius, high - spring, buff);
    for (const s of sides) B(x + s * radius, -0.036, spring, x + s * (step / 2 + 0.005), 0.521, high, buff);
    if (j === 1 || j === 8 || j === 14) {
      B(x - 0.941, 2.391, 0.79, x + 0.941, 2.634, 3.469, soffit);
      for (const t of [x - 0.97, x - 0.023, x + 0.924])
        B(t, 2.309, quadFloor, t + 0.046, 2.413, 3.493, iron);
      for (const h of [quadFloor + 0.028, 1.405, 3.304, 3.49])
        B(x - 0.967, 2.324, h, x + 0.962, 2.429, h + 0.054, iron);
      for (const s of sides) {
        B(x + s * 0.114, 2.358, 1.524, x + s * 0.861, 2.393, 3.27, shadow);
        B(x + s * 0.124, 2.341, quadFloor + 0.231, x + s * 0.836, 2.406, 1.298, iron);
        for (const z of [1.746, 2.019]) B(x + s * 0.098, 2.249, z, x + s * 0.145, 2.397, z + 0.027, lead);
        pole(x + s * 0.12, 2.259, 1.715, 2.061, 0.023, cream, 8);
      }
    } else inner.push([x, 1.725, 3.182, 0.611, 0, 'plain']);
    if (j % 3 === 2) {
      B(x - 0.216, 2.219, 3.771, x + 0.214, 2.513, 4.077, lamp);
      B(x - 0.237, 2.203, 4.077, x + 0.237, 2.506, 4.123, lead);
      emitter(new V(x, 2.145, 3.801), 6.724, 13.038, 0xffe6b9, 4);
    }
  }
  B(0, 3.424, 0.081, span, 3.615, high, shadow);
  place(new V(0, 2.565), X, () => {
    masonry(0, span, 0, 0.816, high, inner, 19443, 0xa99062, 0.234);
    for (const [i, row] of inner.entries()) windowBay(row, 479289 + i, 0.781);
  });
}

function terrace() {
  flags(quadLeft, quadRight, quadFront, 68.314, quadFloor, 0.827);
  for (let i = 0; i < quadSteps; i++) {
    let y = quadMouth + quadRun * i;
    const [l, r] = quadStair;
    let z = 0.099 + quadRise * (i + 1);
    B(l, y, 0.084, r, y + quadRun, z - 0.044, ash);
    B(l, y - 0.016, z - 0.044, r, y + quadRun, z, lintel);
    const x = quadWest + quadRun * i;
    z = 0.165 + ((quadFloor - 0.165) * (i + 1)) / quadSteps;
    B(x, quadFront, 0.081, x + quadRun, 65.274, z - 0.042, ash);
    B(x - 0.016, quadFront, z - 0.042, x + quadRun, 65.274, z, lintel);
  }
  for (const x of quadStair) {
    for (let i = 0; i < quadSteps; i++) {
      const start = quadMouth + i * quadRun,
        z = 0.172 + quadRise * (i + 1);
      B(x - 0.081, start, 0.069, x + 0.081, start + quadRun, z, ash);
      B(x - 0.093, start, z, x + 0.093, start + quadRun, z + 0.054, lintel);
    }
    block(x - 0.083, quadMouth, x + 0.083, quadFront + 0.023);
  }
  for (const [l, r] of [
    [quadWest, quadStair[0]],
    [quadStair[1], quadRight],
  ]) {
    B(l, quadFront - 0.226, 0.029, r, quadFront + 0.175, quadFloor, ash);
    masonry(l, r, quadFront - 0.228, 0.115, quadFloor, [], Math.round(l * 23), 0x958b79, 0.173);
    B(l, quadFront - 0.275, quadFloor - 0.079, r, quadFront + 0.219, quadFloor + 0.032, lintel);
    const count = Math.floor((r - l) / 2.727);
    for (let i = 0; i < count; i++) {
      const a = l + ((r - l) * i) / count,
        b = l + ((r - l) * (i + 1)) / count;
      for (const x of [a + 0.386, b - 0.386])
        B(x - 0.105, quadFront - 0.146, quadFloor, x + 0.105, quadFront + 0.224, quadFloor + 0.384, ash);
      B(a + 0.065, quadFront - 0.259, quadFloor + 0.383, b - 0.062, quadFront + 0.329, quadFloor + 0.499, lintel);
    }
    block(l, quadFront - 0.234, r, quadFront + 0.214);
  }
  // Empty metal cafe sets on the raised Laidlaw patio, as in image 9.
  for (const x of [615.15, 623.721, 630.172, 646.725, 652.182, 659.208]) {
    const z = quadFloor,
      y = 62.877;
    pole(x, y, z, z + 0.049, 0.289, iron, 9);
    pole(x, y, z + 0.025, z + 0.742, 0.047, silver, 7);
    pole(x, y, z + 0.704, z + 0.747, 0.503, silver, 12);
    for (const s of sides) {
      const u = x + s * 0.816;
      for (const a of sides)
        for (const b of sides) {
          rod(
            new V(u + a * 0.184, y + b * 0.21, z + 0.004),
            new V(u + a * 0.127, y + b * 0.171, z + 0.452),
            0.016,
            silver,
            6,
          );
        }
      B(u - 0.182, y - 0.192, z + 0.43, u + 0.186, y + 0.198, z + 0.471, silver);
      for (let j = 0; j <= 6; j++) {
        const pos = y + (j - 3) * 0.062;
        rod(new V(u + s * 0.169, pos, z + 0.43), new V(u + s * 0.239, pos, z + 0.849), 0.013, silver, 5);
      }
      rod(new V(u + s * 0.239, y - 0.202, z + 0.849), new V(u + s * 0.239, y + 0.201, z + 0.849), 0.021, silver, 6);
    }
    block(x - 1.034, y - 0.29, x + 1.027, y + 0.33);
  }
}

export function quadrangle() {
  passage();
  innerCollege();
  westCollege();
  place(new V(604.125, 28.169), Y, cloister);
  place(new V(610.536, 65.16), new V(53.94, 0.42).unit(), arcade);
  terrace();
  // Separate lengths keep the cross paths open; the western strip is
  // inside the line of the existing boundary wall (ERA photographs 480/483).
  for (const [a, b] of [
    [28.51, 32.92],
    [37.27, 47.22],
    [50.873, 61.113],
  ]) {
    B(606.942, a, 0.066, 607.643, b, 0.332, ash);
    B(607.569, a, 0.313, 607.735, b, 0.401, cream);
    hedge(new V(607.27, a + 0.134, 0.332), new V(607.27, b - 0.134, 0.332), 0.682, 0.51, 0x597934, 7);
    block(606.948, a, 607.724, b);
  }
  for (const [x, y] of [
    [610.579, 32.346],
    [611.64, 57.248],
    [648.91, 59.521],
    [657.074, 31.913],
  ]) {
    courtLight(x, y, 0.12);
    block(x - 0.094, y - 0.094, x + 0.094, y + 0.094);
  }
}
