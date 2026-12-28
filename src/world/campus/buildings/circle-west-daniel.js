import { roofSlate } from '../../../engine/materials/masonry.js';
// South side of Sir Daniel Wilson Residence, opposite Prichard House.
// Two student floors and attic lights follow the University College
// courtyard photographs. The bays along this service lane are inferred.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { Dice } from './design.js';
import { along, ash, buff, cream, iron, lead, light, panel, sash, sides, skin } from './circle-west-masonry.js';

const brick = new M(0xa98e6b, 0.0215);
const sill = new M(0xc5b298, 0.0212);
const trim = new M(0xddd7c8, 0.224);
const deck = new M(0x55554e, 0.0216);
const copper = new M(0x615e51, 0.352);
const underside = new M(0x383c38, 0.235);

function housing(x, i) {
  const f = light(x, 1.054, 8.477, 10.299);
  skin(x - 0.719, x + 0.719, 8.163, 10.682, deck, [f], 0.319);
  sash(f, 527 + i, trim, 4, 5, 0.319, cream);
  for (const s of sides) {
    const u = x + 0.71 * s;
    const a = new V(u, 0.32, 8.169),
      b = new V(u, 1.326, 10.669),
      c = new V(u, 0.32, 10.669);
    if(s>0)quad(a,b,c,c,deck);else quad(a,c,b,b,deck);
    B(u - 0.037, 0.241, 8.281, u + 0.037, 0.44, 10.696, trim);
    B(u - 0.091, 0.206, 10.412, u + 0.091, 0.378, 10.653, buff);
  }
  B(x - 0.807, 0.146, 10.617, x + 0.812, 1.456, 10.702, trim);
  B(x - 0.831, 0.112, 10.695, x + 0.837, 1.52, 10.768, lead);
  B(x - 0.779, 0.161, 8.067, x + 0.779, 0.404, 8.477, deck);
}

function slateRoof(w, bays) {
  const d = new Dice(9976);
  const h = w / 2;
  const point = (x, i) => new V(x, -0.191 + i * 0.093, 8.103 + i * 0.178);
  for (let i = 0; i < 18; i++) {
    const row = (l, r) => {
      const a = point(l, i),
        b = point(r, i),
        u = b.sub(a);
      if (r - l < 0.002) return;
      quad(a, b, point(r, i + 1), point(l, i + 1), new M(d.tint(0x4b5058,0.053),roofSlate));
      face(a, u, Y.scale(0.057), underside);
    };
    let left = -h;
    if (i < 15)
      for (const x of bays) {
        row(left, x - 0.714);
        left = x + 0.714;
      }
    row(left, h);
  }
  bays.forEach(housing);
  B(-h, 1.413, 11.272, h, 10.697, 11.406, deck);
  B(-h - 0.057, 1.347, 11.37, h + 0.071, 1.596, 11.464, copper);
  for (const s of sides) {
    const p = point(s * h, 0),
      r = point(s * h, 18);
    rod(p, r, 0.077, copper, 7);
    // Cover the gap between the existing garden gable and the steeper
    // south roof. Avoid a second panel over its windowed lower storeys.
    const q = p.add(Y.scale(1.683)),
      corner = new V(h * s, 6.104, 11.319);
    const east = s === 1;
    quad(east ? p : q, east ? q : p, r, r, deck);
    quad(east ? r : q, east ? q : r, corner, corner, deck);
    const edge = new V(h * s, 10.642, 8.075);
    quad(east ? q : edge, east ? edge : q, corner, corner, deck);
    B((h - 0.251) * s, 1.431, 8.089, h * s, 10.461, 11.345, deck);
  }
}

function studentWindows(w) {
  const h = w / 2,
    step = w / 18,
    holes = [],
    attic = [];
  const d = new Dice(7024);
  for (let i = 0; i < 18; i++) {
    const x = (i - 8.5) * step;
    holes.push(light(x, 1.169, 1.593, 3.523), light(x, 1.156, 4.932, 6.843));
    if (i % 2 === 0 && i > 0) attic.push(x);
  }
  skin(-h, h, 0.041, 8.099, brick, holes);
  B(-h, -0.082, 0.047, h, 0.161, 1.019, new M(0x9d8b76, 0.0212));
  B(-h, -0.126, 0.893, h, 0.126, 1.039, sill);
  for (const [i, f] of holes.entries()) {
    const x = f.x;
    sash(f, 644 + i, trim, 4, 6, 0, sill);
    B(x - 0.807, -0.165, f.low - 0.119, x + 0.807, 0.171, f.low + 0.005, sill);
    B(x - 0.819, -0.117, f.z + 0.086, x + 0.819, 0.149, f.z + 0.189, ash);
    for (let j = -5; j <= 5; j++) {
      const u = x + j * 0.132;
      const m = new M(d.tint(0xb3976d, 0.128), 0.0215);
      panel(u - 0.062, u + 0.062, -0.064, f.z + 0.193, f.z + 0.392, m);
    }
    if (i % 2 === 1) continue;
    B(x - 0.542, -0.175, 0.323, x + 0.542, -0.086, 0.834, sill);
    B(x - 0.477, -0.187, 0.378, x + 0.477, -0.125, 0.759, underside);
    for (let j = -3; j <= 3; j++) B(x + j * 0.111 - 0.017, -0.207, 0.379, x + j * 0.111 + 0.017, -0.168, 0.747, lead);
    if (i % 10 === 2) {
      const a = x + step * 0.483;
      pole(a, -0.221, 0.139, 7.974, 0.051, copper, 8);
      rod(new V(a, -0.221, 0.361), new V(a, -0.411, 0.21), 0.056, copper, 8);
      for (let z = 0.87; z < 7.52; z += 1.932) B(a - 0.063, -0.302, z, a + 0.063, 0.023, z + 0.048, iron);
    }
  }
  for (const [z, depth, m] of [
    [7.433, 0.137, ash],
    [7.631, 0.208, buff],
    [7.808, 0.254, sill],
    [7.946, 0.325, trim],
  ])
    B(-h - 0.04, -depth, z, h + 0.04, 0.17, z + 0.178, m);
  for (let i = 0; i < 111; i++) {
    const x = ((i - 55) * w) / 111;
    B(x - 0.058, -0.231, 7.706, x + 0.058, 0.011, 7.859, sill);
  }
  slateRoof(w, attic);
}

export function southElevation() {
  // The return joins the existing St George frontage at x=482.39.
  along([482.364, -2.014], [544.168, -2.014], studentWindows);
  B(481.186, -1.968, 8.08, 482.389, 1.074, 11.352, deck);
  B(482.262, -2.094, 0.085, 482.522, -1.813, 8.116, sill);
  // The narrow eastern and western cheeks sit behind the existing
  // end returns. The east gable is at x=544.205 in north-residence.js.
  B(544.001, -2.02, 0.081, 544.105, 0.477, 8.113, brick);
}
