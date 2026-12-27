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
import { hedge } from '../design.js';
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
function vault(sign, subwayPole) {
  // Way 110122087. Doors face east and west. The exposed arc springs from
  // battered piers. At the ends, curved glazing runs up to the copper soffit.
  const h = 2.94,
    radius = 3.315,
    length = 12.23;
  const at = (j, y, r = radius) => v(Math.cos((j * Math.PI) / 24) * r, y, h + Math.sin((j * Math.PI) / 24) * r * 0.924);
  place(v(981.59, -382.131), Y.scale(-1), () => {
    B(-3.54, -0.938, 0.069, 3.538, length + 0.913, 0.211, ash);
    for (let i = 0; i < 24; i++) {
      quad(at(i, -0.331), at(i, length + 0.331), at(i + 1, length + 0.331), at(i + 1, -0.331), copper);
      quad(
        at(i + 1, -0.321, 3.043),
        at(i + 1, length + 0.321, 3.043),
        at(i, length + 0.321, 3.043),
        at(i, -0.321, 3.043),
        cream,
      );
    }
    for (let j = 0; j <= 30; j++) {
      const d = -0.282 + (j * (length + 0.564)) / 30;
      for (let i = 0; i < 24; i++) rod(at(i, d), at(i + 1, d), 0.023, patina, 5);
    }
    for (const s of [-1, 1]) {
      const x = 2.68 * s;
      for (let j = 0; j <= 4; j++) {
        const l = (j * (length - 0.762)) / 4;
        B(x - 0.352, l, 0.209, x + 0.352, l + 0.762, h + 0.055, pier);
        B(x - 0.489, l - 0.015, 0.215, x + 0.489, l + 0.777, 0.417, ash);
        if (j === 4) continue;
        B(s * 2.455, l + 0.751, 0.298, s * 2.484, l + 2.877, h - 0.057, glazing());
        B(s * 2.399, l + 0.694, 0.179, s * 2.534, l + 2.879, 1.132, pier);
        for (let k = 0; k < 3; k++) {
          const y = l + 0.892 + k * 0.916;
          B(s * 2.424, y, 1.13, s * 2.556, y + 0.064, h + 0.08, silver);
        }
      }
      B(x - 0.263, 0.036, h - 0.172, x + 0.271, length - 0.086, h + 0.014, silver);
      place(v(0, s > 0 ? 0 : length), X.scale(s), () => {
        for (let i = 0; i < 24; i++) {
          quad(at(i, -0.331), at(i + 1, -0.331), at(i + 1, -0.331, 3.032), at(i, -0.331, 3.032), patina);
          quad(at(i, -0.331, 3.032), at(i + 1, -0.331, 3.032), at(i + 1, 0.228, 3.032), at(i, 0.228, 3.032), copper);
          tri(v(0, 0.214, h), at(i, 0.214, 3.032), at(i + 1, 0.214, 3.032), glazing());
        }
        for (const x of [-1.632, -0.051, 1.632]) {
          B(x - 0.026, 0.102, h, x + 0.035, 0.224, h + 0.923 * Math.sqrt(3.032 ** 2 - x * x), silver);
        }
        for (const t of [-1, 1]) {
          door(t * 1.116, 0.231, 0.214, 2.204, 2.251, silver);
          B(t * 2.221, -0.095, 0.207, t * 2.419, 0.681, h, pier);
        }
        sign('QUEENS PARK', 0, -0.064, 2.459, 4.55, 0.51);
        B(-2.206, -0.125, 2.944, 2.194, 0.11, 2.986, new M(0xd6a943, 0.34));
        B(-1.733, 2.81, 0.21, 1.74, 3.072, 0.423, ash);
        emitter(v(0.038, 1.497, 3.649), 5.6, 65, 0xfff5d5, 2);
      });
    }
    // Lift and stair rails visible from either end.
    B(-2.372, 4.688, 0.196, 0.512, 7.112, 4.512, zinc);
    B(-1.975, 4.638, 0.224, 0.223, 4.701, 2.572, lead);
    for (const x of [-1.849, -0.907]) B(x, 4.61, 0.228, x + 0.918, 4.656, 2.463, silver);
    for (const x of [0.978, 2.126]) {
      B(x - 0.04, 3.073, 0.211, x + 0.05, 3.159, 1.21, lead);
      rod(v(x, 3.091, 1.183), v(x, 5.22, 0.213), 0.043, silver, 8);
      B(x - 0.038, 2.139, 4.416, x + 0.035, 9.267, 4.51, glow);
    }
    subwayPole(3.763, -0.741);
  });
  block(981.56, -385.35, 993.92, -378.978);
  block(980.71, -386.03, 980.971, -385.757);
  B(975.68, -385.643, 0.114, 981.32, -378.44, 0.198, ash);
  for (let i = 0; i < 7; i++) B(976.27, -385.544 + i * 0.334, 0.186, 978.32, -385.498 + i * 0.334, 0.206, lead);
  for (const y of [-377.839, -386.411]) {
    B(983.33, y - 0.501, 0.15, 992.18, y + 0.496, 0.461, pier);
    hedge(v(984.01, y, 0.426), v(991.46, y, 0.426), 0.607, 0.86, 0x807446, 16);
    block(983.33, y - 0.5, 992.18, y + 0.5);
  }
}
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
function hydroStair(sign, subwayPole) {
  // 141666 is a low canopy and edge wall, not a two metre opaque block.
  // Preserve the east-west profile and the set-back stairs in the photograph.
  const x = 912.733;
  B(879.8, -429.55, 0.037, 925.18, -412.07, 0.202, ash);
  B(883.751, -418.52, 3.62, 922.641, -413.07, 3.879, silver);
  B(885.481, -417.974, 3.863, 922.513, -413.412, 4.047, lead);
  for (let j = 0; j < 14; j++) {
    const a = 884.315 + j * 2.806;
    B(a, -417.924, 3.534, a + 0.12, -413.001, 3.719, lead);
    if (j % 2 === 0) B(a, -417.89, 0.212, a + 0.179, -417.667, 3.618, lead);
    B(a + 0.17, -413.524, 3.584, a + 2.67, -413.451, 3.637, glow);
  }
  B(886.312, -419.428, 0.105, 922.618, -418.617, 1.096, pier);
  for (let j = 0; j < 6; j++) {
    const l = 886.352 + j * 3.263;
    B(l, -417.28, 0.209, l + 3.228, -413.791, 0.622, ash);
    hedge(v(l + 0.412, -414.738, 0.603), v(l + 2.939, -414.738, 0.603), 0.77, 0.947, 0x58663f, 9);
  }
  place(v(x, -413.337), X.scale(-1), () => {
    sign('QUEENS PARK', 0, -0.334, 2.738, 6.345, 0.603);
    for (const a of [-3.016, -0.667, 2.951]) {
      B(a - 0.067, 0, 0.181, a + 0.067, 0.18, 3.612, zinc);
      rod(v(a, 0.183, 1.194), v(a, 3.231, 0.202), 0.086, lead, 8);
      B(a - 0.053, 0.133, 0.211, a + 0.051, 2.26, 0.731, silver);
    }
    for (let i = 0; i < 12; i++) B(-2.884, 0.28 + i * 0.193, 0.199, -0.82, 0.419 + i * 0.193, 0.221, lead);
    B(-3.032, 3.122, 0.216, 3.061, 3.296, 3.667, dark);
    for (let i = 0; i < 3; i++) B(-2.971 + i * 2.02, 3.037, 0.217, -1.031 + i * 2.02, 3.102, 2.865, glazing());
    subwayPole(-3.581, -0.947);
    emitter(v(0.731, 1.11, 3.044), 5.83, 51, 0xffefdd);
  });
  block(886.18, -418.911, 906.23, -413.714);
  block(909.56, -417.24, 915.86, -413.43);
}
export function collegeEntrances(sign, subwayPole) {
  B(969.713, -383.486, 0.009, 1026.518, -321.5, 0.123, new M(0x677942, 0.0217));
  vault(sign, subwayPole);
  marsStair(subwayPole);
  hydroStair(sign, subwayPole);
  intact();
  mars();
  firefighters();
}
