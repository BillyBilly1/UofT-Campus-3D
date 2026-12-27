import { anthropologySite } from './west/anthropology.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { place } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { foyer, curtain } from './portals.js';
import { B, rod, face, pole, quad } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';

import { glazing, railPane, shopPane, upperPane } from './interiors.js';

// Entrance studies. Door widths and interior fixtures are reconstructed.
export function researchEntrances() {
  anthropologySite();
}

// Huron: actual stair flights and a slender metal stair enclosure above the
// limestone water table. The dark spandrels sit behind a single outer pane.
export function stairBay() {
  group('Earth Sciences / limestone corner and metal stair mullions');
  let ash = new M(0xc6b591, 0.0216),
    metal = new M(0x82827c, 0.511),
    charcoal = new M(0x474944, 0.33),
    rail = new M(0x9c9d97, 0.571);
  place(new V(307.834, -118.472, 0), Y.clone(), () => {
    B(-2.808, -0.221, -0.182, 2.8, 3.5, 0.67, duplicate(ash));
    B(-2.807, 3.07, 0.61, 2.81, 3.41, 17.51, new M(0x8d887b, -1.42));
    for (let s of [-1, 1]) {
      B(2.197 * s, -0.407, 0.63, 2.795 * s, 3.26, 17.517, duplicate(ash));
      B(2.084 * s, -0.688, 0.612, 2.228 * s, 3.064, 17.55, metal);
    }
    for (let j = 0; j < 8; j++) {
      let z = 0.707 + j * 2.08;
      let s = j % 2 ? 1 : -1;
      let y = j % 2 ? 0.463 : 1.66;
      for (let i = 0; i < 12; i++) {
        let x = s * (1.381 - i * 0.251);
        B(x - 0.141, y, z + i * 0.173, x + 0.141, y + 1.166, z + i * 0.173 + 0.143, new M(0xaea89e));
        if (i % 4 == 0) {
          pole(x, y + 0.04, z + i * 0.173, z + i * 0.173 + 1.151, 0.022, duplicate(rail), 6);
        }
      }
      rod(new V(s * 1.41, y + 0.04, z + 1.152), new V(-s * 1.41, y + 0.04, z + 3.054), 0.037, duplicate(rail), 7);
      B(s * 1.426, 0.351, z - 0.11, s * 2.181, 2.951, z + 0.114, new M(0xaca295));
      B(-2.102, -0.546, z - 0.08, 2.101, -0.349, z + 0.131, duplicate(charcoal));
      for (let i = -2; i < 2; i++) {
        face(new V(i * 1.039, -0.493, z + 0.097), X.scale(1.039), Z.scale(1.993), glazing(shopPane));
      }
    }
    for (let i = -2; i <= 2; i++) {
      B(i * 1.039 - 0.046, -0.599, 0.647, i * 1.039 + 0.046, -0.376, 17.425, metal);
    }
    B(-2.799, -0.744, 17.269, 2.808, 3.188, 17.637, duplicate(ash));
    B(-2.844, -0.786, 17.631, 2.842, 3.077, 17.72, duplicate(charcoal));
  });
  block(307.77, -121.293, 308.579, -115.656);
}

export { historicFront as gabledBay } from './west/chadwick.js';
