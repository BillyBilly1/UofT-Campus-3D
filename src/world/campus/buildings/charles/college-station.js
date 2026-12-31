import { vault } from '../quad/park/station-vault.js';
import { firefighters } from '../../landscape/queens/fire.js';
// Queen’s Park at College. Keep the existing NW stair cut and the barrier
// at its concourse. These are the remaining three visible street vestibules.
// The fifth TTC access is internal to MaRS, below the 661 University lobby.
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  quad,
  tri,
  glazing,
  door,
  inscription,
  panel,
  place,
  emitter,
  ash,
  brass,
  lead,
  cream,
  zinc,
  charcoal,
} from './parts.js';
import { block } from '../../../../engine/geometry/context.js';
import { collegePortico } from '../../downtown/blocks/hydro-station.js';
import { intact } from './hydro.js';
import { mars } from './mars.js';
const copper = new M(0x67918a, 0.41),
  patina = new M(0x548078, 0.39),
  pier = new M(0xb5a89e, 0.0214),
  tile = new M(0xe1ded9, 0.0212),
  dark = new M(0x1d252f, 0.38),
  glow = new M(0xfff8dd, 1.61),
  scarlet = new M(0x842937, 0.34),
  silver = new M(0xb3b7b8, 0.44);
function marsStair(subwayPole) {
  // University elevation looking east. White fascia, back-painted red glass,
  // cantilevered north end. The long axis follows the line of the stair.
  place(v(973.361, -422.748), Y.scale(-1), () => {
    B(-7.83, -0.607, 0.093, 7.44, 5.538, 0.218, ash);
    B(-8.08, -0.625, 3.256, 7.39, 5.512, 4.312, tile);
    for (let i = 0; i <= 12; i++) B(-8.075 + i * 1.287, -0.635, 3.273, -8.058 + i * 1.287, -0.62, 4.299, silver);
    inscription('QUEENS PARK', -5.89, -0.656, 3.529, 4.046, 0.402, dark);
    B(-7.015, 4.727, 0.2, 7.06, 4.934, 3.322, cream);
    B(3.874, 0.338, 0.21, 6.97, 1.237, 3.337, scarlet);
    panel(-6.993, 7.117, 0.061, 0.212, 3.272, glazing());
    for (let i = 0; i <= 9; i++) {
      const x = -6.984 + i * 1.563;
      B(x - 0.029, -0.044, 0.197, x + 0.041, 0.136, 3.288, silver);
      B(x + 0.072, 0.387, 3.196, x + 1.356, 0.446, 3.257, glow);
    }
    for (const x of [-7.036, 7.12])
      place(v(x, 2.41), Y.scale(Math.sign(x)), () => {
        panel(-2.353, 2.358, 0, 0.213, 3.269, glazing());
        if (x < 0) {
          door(0, -0.08, 0.214, 2.517, 2.42, silver);
          B(-2.292, -0.154, 2.671, 2.322, 0.075, 3.179, dark);
          inscription('QUEENS PARK', -1.707, -0.179, 2.814, 3.426, 0.253, tile);
        } else B(-2.361, 0.086, 0.215, 2.349, 0.207, 3.271, scarlet);
      });
    for (const y of [0.528, 3.41]) {
      B(-5.413, y - 0.044, 0.215, -5.302, y + 0.045, 1.243, zinc);
      rod(v(-5.353, y, 1.209), v(-3.07, y, 0.219), 0.049, lead, 8);
    }
    B(-7.188, -0.097, 0.127, 7.245, 0.233, 0.394, pier);
    emitter(v(-4.71, 1.163, 2.892), 6.18, 51, 0xfff4d8);
    subwayPole(-7.771, -0.993);
  });
  block(973.31, -429.96, 978.35, -415.69);
}
export function collegeEntrances(sign, subwayPole) {
  B(969.713, -383.486, 0.009, 1026.518, -321.5, 0.123, new M(0x677942, 0.0217));
  vault(sign, subwayPole);
  marsStair(subwayPole);
  collegePortico(sign, subwayPole);
  intact();
  mars();
  firefighters();
}
