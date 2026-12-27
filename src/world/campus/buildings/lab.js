import { georgeLabs,vestibule } from './west/chemistry.js';
import { group, M } from '../../../engine/geometry/context.js';
import { hedge, slabs } from './design.js';
import { tile, B, pole } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';


export function southBuilding() {
  group('80 St George / older laboratory wing');
  let creamBase = tile('grit', 2.37, 0xb09c7f),
    blockwork = tile('grit', 2.673, 0xb89877);
  // Make room behind the western lab windows and northern display cases.
  B(408.761,-104.435,.09,441.026,-50.374,19.415,creamBase);
  B(408.761,-105.373,.09,434.723,-104.402,19.415,creamBase);
  B(407.57,-105.373,.09,408.793,-105.213,19.415,creamBase);
  B(407.57,-105.373,19.042,441.026,-49.213,19.415,creamBase);
  // The north passage faces south-facing cabinets across a 5.4 m walk.
  // Keep the overlap and upper plant out of the optical cavities.
  B(431.357,-50.376,3.861,441.026,-49.568,19.415,creamBase);
  B(408.762, -50.874, 4.016, 430.789, -43.298, 18.868, duplicate(creamBase));
  B(412.901, -98.727, 19.333, 438.782, -52.181, 23.407, new M(0x656363));
  B(419.248, -110.221, 0.083, 431.718, -102.417, 23.331, duplicate(blockwork));
  B(423.09, -49.491, 4.034, 431.347, -35.741, 15.229, new M(0x77716d));
  B(431.589,-110.194,4.138,434.657,-102.419,23.331,blockwork);
  B(431.662,-110.194,0.092,434.657,-108.711,4.154,blockwork);
  B(431.662,-106.318,0.092,434.657,-102.419,4.154,blockwork);
  // Housing on the centreline of the west mechanical storey.
  for (let j = 0; j < 8; j++) {
    let y = -97.22 + 6.062 * j;
    B(438.646, y, 20.682, 438.847, y + 4.214, 22.912, new M(0x383839));
    for (let i = 0; i < 12; i++) {
      B(438.842, y, 20.769 + i * 0.175, 438.933, y + 4.223, 20.817 + i * 0.175, new M(0x838283));
    }
  }
  georgeLabs();
  labEntrance();
}

export function labEntrance() {
  group('80 St George / five doors, covered court and stair');
  vestibule();
  for (let k = 0; k < 3; k++) {
    let y = -69.432 + k * 6.337;
    B(443.526, y, 0.126, 445.668, y + 5.198, 0.614, tile('grit', 2.112, 0x9a8b78));
    B(443.648, y + 0.135, 0.611, 445.571, y + 5.049, 0.638, new M(0x493423, -0.695));
    hedge(new V(444.992, y + 0.264, 0.638), new V(444.992, y + 4.913, 0.638), 1.073, 1.124, 0x344d2c, 21);
  }
  slabs(443.448, 452.537, -110.732, -37.221, 0.142, 2.04, 2.21, 0xb4a597);
  let footing = tile('bed', 3.7, 0x706454);
  B(404.764, -114.292, -0.071, 452.542, -100.257, 0.047, duplicate(footing));
  B(405.792, -100.257, -0.071, 452.542, -60.835, 0.047, duplicate(footing));
  B(404.764, -60.835, -0.071, 452.542, -35.742, 0.047, duplicate(footing));
}
