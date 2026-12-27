// Sectional profiles run from the foot to the outside edge of the rim.
// Turn back down the throat so a high camera sees real depth and a
// shaded fireclay lining. All dimensions refer to the local roof axes.
import { faceBrick } from '../../../engine/materials/masonry.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { quad, B } from '../core/geometry.js';

const ash = new M(0x282729, 0.132);
export const throat = new M(0x17181a, 0.121);
const clay = new M(0x92543e, 0.0212);
const terra = new M(0xb47351, 0.0212);
const sheet = new M(0x828787, 0.53);
const seam = new M(0x525a59, 0.37);

// Height and radius expressed as fractions of the total barrel height
// and the nominal outside radius. Keep sharp arrises on stone collars.
const fired = [
  [0, 1.12],
  [0.094, 1.15],
  [0.173, 1.01],
  [0.267, 1.04],
  [0.664, 0.849],
  [0.72, 0.949],
  [0.758, 0.904],
  [0.827, 0.915],
  [0.863, 1.036],
  [0.961, 1.036],
  [1, 0.978],
];
const duct = [
  [0, 1.21],
  [0.033, 1.21],
  [0.107, 0.987],
  [0.299, 0.987],
  [0.307, 1.039],
  [0.332, 1.039],
  [0.339, 0.987],
  [0.859, 0.987],
  [0.893, 1.115],
  [0.945, 1.115],
  [0.967, 0.978],
  [0.987, 0.978],
  [1, 1.015],
];
export function flue(
  x,
  y,
  z,
  height,
  radius,
  {
    metal = false,
    material = metal ? sheet : clay,
    rim = metal ? sheet : terra,
    sides = metal ? 12 : 8,
    phase = Math.PI / sides,
    compact = false,
    section,
    bore = metal ? 0.914 : 0.662,
  } = {},
) {
  const shell =
    section ??
    (compact
      ? [
          [0, 1.08],
          [0.689, 0.938],
          [0.779, 1.108],
          [1, 1.119],
        ]
      : metal
        ? duct
        : fired);
  const profile = [...shell, [1, bore], [0.806, bore - 0.018], [0.243, bore - 0.061]];
  const point = ([u, r], j) =>
    new V(
      x + radius * r * Math.cos((j * Math.PI * 2) / sides + phase),
      y + radius * r * Math.sin((j * Math.PI * 2) / sides + phase),
      z + u * height,
    );
  const center = new V(x, y, z + height * 0.243);
  for (let i = 0; i < sides; i++) {
    for (let j = 1; j < profile.length; j++) {
      const colour =
        j > shell.length
          ? ash
          : j >= shell.length - 2
            ? rim
            : (!section && j === 1) || (metal && (j === 5 || j === 9))
              ? seam
              : material;
      const p = profile[j - 1],
        q = profile[j];
      quad(point(p, i), point(p, i + 1), point(q, i + 1), point(q, i), colour);
    }
    const base = profile.at(-1);
    quad(center, point(base, i), point(base, i + 1), center, throat);
  }
}

// Rectangular masonry openings have sloping, overhanging weather caps,
// dark inner walls and a smaller hole below. Return on all four sides.
export function openPot(x, y, z, h, rx, ry, m, lip = m) {
  const r = Math.min(rx, ry);
  const p = ([u, t], j) =>
    new V(x + (j === 0 || j === 3 ? -1 : 1) * (rx + t * r), y + (j < 2 ? -1 : 1) * (ry + t * r), z + u * h);
  const profile = [
    [0, 0],
    [0.666, 0],
    [0.717, 0.099],
    [0.934, 0.099],
    [1, -0.025],
    [1, -0.293],
    [0.132, -0.331],
  ];
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    for (let j = 1; j < profile.length; j++) {
      const a = profile[j - 1],
        b = profile[j];
      quad(p(a, i), p(a, k), p(b, k), p(b, i), j === 1 ? m : j === 6 ? ash : lip);
    }
  }
  quad(...[0, 1, 2, 3].map((i) => p(profile.at(-1), i)), throat);
}

// Anchor flashing to the shaft. Callers retain their own corbel geometry,
// bond, roof intersection, historic layout and chimney count.
export function flashing(x, y, z, rx, ry, m = seam) {
  const point = (i, d, t) =>
    new V(x + (i === 0 || i === 3 ? -1 : 1) * (rx + d), y + (i < 2 ? -1 : 1) * (ry + d), z + t);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(point(i, 0.139, 0.027), point(j, 0.139, 0.027), point(j, 0.022, 0.138), point(i, 0.022, 0.138), m);
  }
  B(x - rx - 0.024, y - ry - 0.024, z + 0.125, x + rx + 0.024, y + ry + 0.024, z + 0.206, m);
  B(x - rx - 0.036, y - ry - 0.036, z + 0.2, x + rx + 0.036, y + ry + 0.036, z + 0.229, sheet);
}

// Fired brickwork uses the same surveyed colour as the parent wall.
// Textured wall materials already carry the brick pigment in the atlas.
export const brickwork = (m) => (m.tex ? m : new M(m.col, faceBrick));

// Alternate projecting headers under the oversailing course. Use local
// axes so both the side returns and the long faces turn with the stack.
export function headers(x, y, z, rx, ry, material, projection = 0.055) {
  const n = Math.max(2, Math.round(rx * 7.5)),
    k = Math.max(2, Math.round(ry * 7.5));
  for (const side of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      const a = x + rx * ((2 * i + 1) / n - 1);
      B(a - 0.06, y + side * (ry - 0.019), z, a + 0.06, y + side * (ry + projection), z + 0.154, material);
    }
    for (let i = 0; i < k; i++) {
      const a = y + ry * ((2 * i + 1) / k - 1);
      B(x + side * (rx - 0.019), a - 0.056, z, x + side * (rx + projection), a + 0.056, z + 0.154, material);
    }
  }
}
