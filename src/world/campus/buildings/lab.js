import { group, M } from '../../../engine/geometry/context.js';
import { Dice, place, Wall, hedge, slabs } from './design.js';
import { tile, B, pole } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { labBay } from './lab-bays.js';
import { Y } from '../../../simulation/campus/coordinates.js';

export function southBuilding() {
  group('70 St George / older laboratory wing');
  let rng = new Dice(7946111);
  let creamBase = tile('grit', 2.37, 0xb09c7f),
    blockwork = tile('grit', 2.673, 0xb89877);
  // Make room behind the western lab windows and northern display cases.
  B(408.761,-105.373,.09,441.026,-50.374,19.415,creamBase);
  B(407.57,-105.373,.09,408.793,-105.213,19.415,creamBase);
  B(407.57,-105.373,19.042,441.026,-49.213,19.415,creamBase);
  // The north passage faces south-facing cabinets across a 5.4 m walk.
  // Keep the overlap and upper plant out of the optical cavities.
  B(431.357,-50.376,3.861,441.026,-49.568,19.415,creamBase);
  B(408.762, -50.874, 4.016, 430.789, -43.298, 18.868, duplicate(creamBase));
  B(412.901, -98.727, 19.333, 438.782, -52.181, 23.407, new M(0x656363));
  B(419.248, -110.221, 0.083, 434.682, -102.417, 23.331, duplicate(blockwork));
  B(423.09, -49.491, 4.034, 441.516, -35.741, 15.229, new M(0x77716d));
  for (let j = 0; j < 8; j++) {
    let y = -97.22 + 6.062 * j;
    for (let x of [416.76, 429.439]) {
      pole(x, y, 22.69, 24.044, 0.531, new M(0x696665, 0.315), 9);
      pole(x, y, 24.003, 24.219, 0.796, new M(0x545150), 9);
    }
    B(438.646, y, 20.682, 438.847, y + 4.214, 22.912, new M(0x383839));
    for (let i = 0; i < 12; i++) {
      B(438.842, y, 20.769 + i * 0.175, 438.933, y + 4.223, 20.817 + i * 0.175, new M(0x838283));
    }
  }
  let lab = (f, a, b, bays, n, under = false) => {
    let span = (b - a) / bays;
    let metal = new M(0x756f65, 0.352);
    for (let j = under ? 1 : 0; j < n; j++) {
      let z = 0.196 + j * 3.849;
      f.part(a, b, 0.073, 2.819, z, z + 0.996, duplicate(creamBase));
      f.part(a, b, -0.083, 0.311, z + 0.858, z + 1.038, new M(0xb9ae9c));
      for (let i = 0; i < bays; i++) {
        let x = a + span * i,
          r = x + span;
        f.part(x, x + 0.45, -0.016, 0.677, z + 0.946, z + 3.572, tile('grit', 2.28, rng.tint(0xbea37e, 0.067)));
        f.part(x + 0.449, r, 0.113, 0.691, z + 1.074, z + 1.693, new M(0x3a5e57, 0.273));
        const cabinet=f.s===-1&&j===0;
        if(cabinet) {
          labBay(x+.458,r,-49.207,z+1.667,z+3.597,.993,i*701+525,i%3?'display':'desk',true);
          const t=(x+r+.458)*.5;
          f.part(t-.034,t+.033,.017,.142,z+1.691,z+3.581,metal);
        } else f.glass(x+.458,r,.105,z+1.625,z+3.597,2,.066,0x544e44,true);
        f.part(x+.451,r,.041,.148,z+2.199,z+2.251,metal);
        const paint=new M(rng.pick([0x524c43,0x474443,0x4a4a48,0x726b5c]));
        if(!cabinet) f.panel(x+.464,r,.364,z+1.644,z+3.687,paint);
        if(rng.sample()<.41 && !cabinet) {
          f.panel(x + 0.481, r - 0.08, 0.186, z + rng.sample(2.19, 3.1), z + 3.571, new M(0x8e8071));
        }
      }
      f.part(a, b, 0.007, 2.909, z + 3.568, z + 3.873, duplicate(creamBase));
    }
    f.part(a, b, -0.192, 1.108, n * 3.849 + 0.219, n * 3.849 + 0.469, new M(0x807a6e, 0.231));
  };
  place(new V(443.46, 0, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    lab(f, -106.439, -49.195, 21, 5);
    lab(f, -49.195, -35.909, 5, 4, true);
    f.part(-78.76, -71.541, -0.604, 0.036, 0.131, 6.534, tile('grit', 3.6, 0xa7957c));
    f.glass(-78.397, -71.893, -0.701, 3.368, 6.182, 5, 0.083, 0x625c56);
    f.doors(-75.103, -0.726, 0.211, 1.006, 2.781, 0x797775, 4);
    f.part(-79.25, -70.966, -3.022, -0.584, 3.202, 3.436, new M(0x434340, 0.335));
    f.text('University of Toronto', -75.21, -3.046, 3.309, 4.518, 0.153, 0.014, new M(0xe5dfdb));
    f.part(-72.267, -71.436, -1.351, -0.59, 0.218, 3.254, new M(0x454243));
    f.part(-78.751, -77.976, -1.351, -0.59, 0.218, 3.254, new M(0x454243));
  });
  lab(new Wall(-49.13, -1), 430.873, 443.421, 5, 5);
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
