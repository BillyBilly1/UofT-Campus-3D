// The first two-storey service wing in #166 (54–91 s). Its stair window
// and mechanical rooftop face north. The door is a level above the alley.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { B, pole } from '../core/geometry.js';
import { cutPanel, labBay } from './lab-bays.js';
import { place } from './design.js';

const chocolate = new M(0x503638, 0.0215);
const ash = new M(0xafa897, 0.0214);
const truss = new M(0x535157, 0.37);
const iron = new M(0x333332, 0.264);
const silver = new M(0xa8a499, 0.48);

function stairLight() {
  // Exterior window projection leaves the mechanical section behind it.
  const a = 381.976,
    b = 385.129;
  for (const edge of [a, b]) B(edge - 0.111, -139.695, 0.102, edge + 0.12, -138.579, 9.903, ash);
  for (const [z, h] of [
    [0.116, 0.746],
    [4.105, 4.879],
    [8.623, 9.862],
  ])
    B(a, -139.63, z, b, -138.591, h, ash);
  for (const [z, h] of [
    [0.703, 4.119],
    [4.868, 8.64],
  ]) {
    labBay(a + 0.079, b - 0.071, -138.754, z, h, 1.175, Math.round(z * 1901), 'desk', true);
    for (let k = 0; k < 8; k++) {
      const u = z + (k * (h - z)) / 8;
      B(a, -138.803, u, b, -138.657, u + 0.051, silver);
    }
    const c = (a + b) * 0.5;
    B(c - 0.031, -138.769, z, c + 0.031, -138.643, h, silver);
  }
  B(a - 0.146, -139.719, 9.824, b + 0.164, -138.53, 10.048, truss);
  const drain = new M(0x585b50, 0.358);
  pole(a - 0.193, -139.261, 0.24, 9.854, 0.081, drain, 8);
  for (let j = 0; j < 6; j++) pole(a - 0.193, -139.261, 0.33 + j * 1.78, 0.37 + j * 1.78, 0.099, truss, 8);
  // Roof air intake, slatted baffles, ladder and raised curb.
  B(378.921, -148.686, 9.637, 386.793, -140.411, 11.497, truss);
  B(378.83, -148.743, 11.436, 386.83, -140.366, 11.643, silver);
  for (let i = 0; i < 13; i++) {
    const z = 9.821 + i * 0.124;
    B(378.949, -140.457, z, 386.754, -140.352, z + 0.051, iron);
    B(386.716, -148.613, z, 386.855, -140.42, z + 0.051, iron);
  }
  for (let i = 0; i < 7; i++) B(379.121 + i * 1.22, -140.482, 9.671, 379.204 + i * 1.22, -140.311, 11.603, silver);
  for (let x of [381.054, 381.605]) B(x, -140.331, 9.742, x + 0.041, -140.206, 12.298, truss);
  for (let i = 0; i < 8; i++) B(381.048, -140.269, 9.743 + i * 0.277, 381.659, -140.221, 9.779 + i * 0.277, silver);
  // Plaque beside the door, not legible in the footage.
  B(379.27, -139.158, 1.261, 379.953, -139.076, 1.719, new M(0x847d6d, 0.217));
  for (let i = 0; i < 6; i++)
    B(379.344, -139.081, 1.328 + i * 0.054, 379.83 - i * 0.018, -139.068, 1.342 + i * 0.054, iron);
}

export function southWing(spandrel) {
  // Match the nearby surveyed wall without closing the passage.
  // Stop at each side of the glass stair. The old cross wall bisected the landing.
  for (const [a,b] of [[376.946,381.976],[385.129,387.846]])
    B(a, -139.742, 0.093, b, -139.155, 10.867, chocolate);
  B(381.975,-139.742,9.851,385.131,-139.155,10.867,chocolate);
  B(376.815, -139.737, 10.833, 387.959, -139.086, 10.963, silver);
  B(387.71, -178.829, 9.692, 387.841, -139.196, 10.844, chocolate);

  B(376.897, -143.291, 10.771, 387.854, -139.287, 10.887, ash);
  B(385.642, -178.781, 10.743, 387.839, -143.232, 10.841, ash);
  B(387.834, -178.898, 10.791, 387.921, -139.171, 10.957, silver);
  stairLight();
  // #17 234–253s, an uninterrupted return of dark brick opposite
  // the lower lights of Astronomy. The iron landing belongs to AB.
  place(new V(387.841, 0, 0), Y, () => {
    cutPanel(-178.827, -139.659, 0, 0.057, 9.739, spandrel, [], 0.319);
  });
}
