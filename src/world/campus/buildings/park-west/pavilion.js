// T138554 is the masonry wicket beside Devonshire. T138555 combines
// the open canopy, folded training hall, stair lantern and service wing.
// Roof design and construction details are in docs/quad/core.
import { B, M, v, rod, plate, metal, ash, segment } from '../park-east/common.js';
import { zinc, steel, panels, lead } from './pavilion-kit.js';
import { entryHouse, canopy } from './pavilion-west.js';
import { fieldHall, stairTower } from './pavilion-hall.js';
import { changingWing, serviceRoof } from './pavilion-east.js';
const concrete=new M(0x918e87,.0214);

export function pavilion(f,z,h,p,id) {
  // Four surveyed edges anchor continuous assemblies that fold around
  // their corners. The front edge runs from right to left in this API.
  if(id===138554){
    if(f.o.x>611&&f.o.x<612&&f.n.y<-.9)entryHouse();
    return;
  }
  if(f.width>60&&f.n.y<-.94)canopy();
  if(f.width>26&&f.width<31&&f.n.y>.76)fieldHall();
  if(f.o.x>681&&f.o.x<682&&f.n.y>.78&&f.width>6)stairTower();
  if(f.o.x>693&&f.o.x<694&&f.n.y>.9&&f.width>16)changingWing();
}
function westCompound() {
  // The small brick room has an unbroken west wall. Immediately north
  // of it the aerial shows two paired rectangular covers and a separate
  // compound gate behind the sidewalk, angled to the end of the track.
  const pad = [
    [596.213, 441.901],
    [596.497, 463.187],
    [600.741, 457.246],
    [609.221, 448.713],
    [608.136, 447.614],
    [603.874, 443.541],
  ];
  plate(pad, 0.161, concrete);
  B(592.676, 427.63, 0.027, 596.221, 439.681, 0.173, ash);
  B(591.831, 439.678, 0.043, 596.433, 462.697, 0.171, ash);
  for (let i = 0; i < 12; i++) B(591.81, 440.18 + i * 1.881, 0.138, 596.421, 440.207 + i * 1.881, 0.176, concrete);
  const curb = segment([596.313, 442.013], [596.594, 463.992]);
  for (const [a, b] of [
    [0, 5.946],
    [5.981, 10.132],
    [10.197, 18.347],
    [18.409, 21.876],
  ]) {
    const n = Math.ceil((b - a) / 2.443);
    for (let i = 0; i <= n; i++) {
      const x = a + (i * (b - a)) / n;
      curb.ledge(x - 0.043, x + 0.043, 0.114, 2.421, -0.077, 0.037, metal);
      if (i < n)
        for (let j = 1; j < 11; j++) {
          const c = x + (j * (b - a)) / (11 * n);
          curb.panel(c - 0.014, c + 0.014, 0.291, 2.273, 0.03, metal);
        }
    }
    for (const t of [0.245, 2.218]) curb.ledge(a, b, t, t + 0.061, -0.089, 0.063, metal);
    if (b - a < 5) rod(curb.at(a, 0.303), curb.at(b, 2.205), 0.029, zinc, 6);
  }
  for (const [a, b] of [
    [
      [600.531, 456.784],
      [603.464, 453.271],
    ],
    [
      [604.239, 452.662],
      [608.404, 448.427],
    ],
  ]) {
    const f = segment(a, b),
      w = f.width;
    f.ledge(0, w, 0.155, 0.356, -4.317, 0.072, ash);
    f.ledge(0.053, w - 0.048, 0.349, 0.462, -4.229, 0.025, steel);
    for (let i = 0; i < 10; i++) f.ledge(0.129, w - 0.114, 0.445, 0.479, -4.101 + i * 0.39, -3.737 + i * 0.39, panels);
    f.ledge(-0.016, w + 0.041, 0.162, 1.427, -0.119, 0.052, lead);
    f.ledge(0.02, w - 0.04, 1.397, 1.517, -0.189, 0.129, zinc);
    for (const x of [0.036, w - 0.036]) f.ledge(x - 0.078, x + 0.071, 0.176, 1.721, -0.154, 0.113, metal);
  }
  // Drainage and roof vents visible on the separate red brick room.
  for (const [x, y] of [
    [598.171, 440.662],
    [607.887, 440.71],
  ]) {
    rod(v(x, y, 5.627), v(x, y, 5.814), 0.323, lead, 8);
    rod(v(x, y, 4.65), v(x, y, 5.909), 0.36, steel, 8);
  }
  // Open access gaps at the two stadium light towers. The longitudinal
  // fence lies west of the surveyed outer lane and east of the walkway.
  for (const [a, b] of [
    [464.011, 473.34],
    [476.63, 493.872],
    [498.917, 564.27],
    [568.104, 583.197],
  ]) {
    const f = segment([595.174, a], [595.226, b]),
      n = Math.ceil(f.width / 3.157);
    for (let i = 0; i <= n; i++) {
      const x = (f.width * i) / n;
      f.ledge(x - 0.041, x + 0.041, 0.091, 2.328, -0.081, 0.043, metal);
      if (i < n)
        for (let j = 1; j < 12; j++) {
          const c = x + (f.width * j) / (12 * n);
          f.panel(c - 0.017, c + 0.017, 0.218, 2.176, 0.011, lead);
        }
    }
    for (const t of [0.226, 0.547, 2.116]) f.ledge(0, f.width, t, t + 0.053, -0.049, 0.04, metal);
  }
}
export function pavilionRoof(){
  westCompound();
  serviceRoof();
}
