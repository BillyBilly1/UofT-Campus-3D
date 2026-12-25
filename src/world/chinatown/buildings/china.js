import { group, block, M } from '../../../engine/geometry/context.js';
import { gospelChurch } from './gospel-church.js';
import { huronCorner } from './huron-corner.js';
import { Random, crosswalk, edgeFor, drains, asphaltHeight, railCenters, gaugeHalf } from '../streets/paving.js';
import { V, clamp } from '../../../engine/geometry/math.js';
import { quad, B, pole, iron, rod, face } from '../core/geometry.js';
import { ribbon } from '../core/runoff.js';
import { royalArcade, northRetail } from './china-near.js';
import { furtherShops } from './china-context.js';
import { section, brick, shopSouth } from './china-blocks.js';
import { redReturn, distant, cornerReturn } from './china-return.js';
import { westService } from './china-service.js';
import { plaza as _plaza, southStreet, shelter as _shelter } from '../streets/china-street.js';
import { offcut } from './debris.js';
import { finishBuild } from './dundas-finish.js';

export function eastCorner() {
  group('Huron / east crossing and surveyed return');
  huronCorner(undefined, true);
  block(160.93, 2.96, 161.28, 3.37);
  block(162.88, 5.03, 164.25, 9.66);
  let wear = new Random(164231);
  for (let k = 0; k < 11; k++) {
    let x = 146.37 + k * 1.286;
    crosswalk(wear, x, x + 0.57, 1.067, 4.231, 0.195 + 0.023 * (k % 3));
  }
  for (let side of [-1, 1]) {
    let y = edgeFor(side) - side * 0.57;
    for (let drain of drains) {
      for (let dir of [-1, 1]) {
        let lastL = new V(),
          lastR = new V();
        for (let j = 0; j <= 41; ++j) {
          let x = drain + dir * (0.368 + j * 0.081);
          let z = asphaltHeight(x, y);
          let width = clamp((0.0062 - z) * 44, 0, 0.279) * Math.min(1, (41 - j) * 0.171);
          let a = new V(x, y - side * width, z + 0.0023),
            b = new V(x, y + side * width * 0.67, z + 0.0023);
          a.z = asphaltHeight(x, a.y) + 0.0018;
          b.z = asphaltHeight(x, b.y) + 0.0018;
          if (j) {
            quad(lastL.clone(), a.clone(), b.clone(), lastR.clone(), new M(0x818b92, -11.43));
          }
          lastL = a;
          lastR = b;
        }
      }
    }
    for (let row = 0; row < 12; row++) {
      let x = 14.18 + row * 10.62;
      let y = edgeFor(side) - side * (row % 2 ? 1.04 : 2.556);
      let a = new V(x, y, asphaltHeight(x, y) + 0.002),
        b = new V(x + 5.06, y, asphaltHeight(x + 5.06, y) + 0.002);
      ribbon(a.clone(), b.clone(), 0.208, (1478 + row) >>> 0, 0.013, 0.62);
    }
  }
  for (let c of railCenters) {
    for (let side of [-1, 1]) {
      let y = c + side * (gaugeHalf + 0.125);
      for (let k = 0; k < 14; k++) {
        let x = 11.63 + 10.177 * k;
        ribbon(new V(x, y, 0.0165), new V(x + 8.619, y, 0.0165), 0.061, (k * 23) >>> 0, 0.007);
      }
    }
  }

  royalArcade();
  northRetail();
  furtherShops();
  group('141300 / Dundas red masonry return');
  section(new V(164.23, 5.51, 0), new V(176.79, 5.58, 0), redReturn);
  section(new V(164.23, 5.51, 0), new V(164.32, -18.52, 0), westService);
  gospelChurch();
  B(164.09, 29.554, 0, 180.541, 48.97, 7.511, brick(0x805348));
  distant(new V(164.08, 48.97, 0), new V(164.08, 29.56, 0), 7.511, 141303);
  group('141349 / New Hong Fatt and side entrance');
  section(new V(170.371, -16.913, 0), new V(164.23, -17, 0), (w) => {
    shopSouth(w, 0);
  });
  section(new V(164.23, -17, 0), new V(164.47, -36.46, 0), cornerReturn);
  group('141349 / watch and jewellery shop');
  section(new V(176.22, -16.83, 0), new V(170.371, -16.913, 0), (w) => {
    shopSouth(w, 1);
  });
  group('141348 / herbal and general merchandise shop');
  B(176.163, -35.91, 0.13, 176.671, -17.247, 6.53, brick(0x987960));
  section(new V(182.46, -17.16, 0), new V(176.54, -17.25, 0), (w) => {
    shopSouth(w, 2);
  });
  group('141350 / optical shop');
  section(new V(188.75, -17.071, 0), new V(182.46, -17.16, 0), (w) => {
    shopSouth(w, 3);
  });
  group('Dundas / Huron plaza, transit and shop lettering');
  _plaza();
  southStreet();
  group('Huron / public benches and rail');
  for (let j = 0; j < 13; j++) {
    let y = 9.05 + j * 1.485;
    B(146.22, y, 0.008, 160.62, y + 1.483, 0.116, new M(j % 3 ? 0x877b70 : 0x84766b, 0.0214));
    for (let i = 0; i < 52; i++) {
      let x = 146.233 + i * 0.274;
      B(x, y, 0.115, x + 0.259, y + 1.474, 0.121, new M(i % 4 ? 0x766b67 : 0x806b64, 0.0214));
    }
  }
  for (let y of [11.125, 13.82, 17.96, 22.68]) {
    B(158.345, y, 0.125, 160.021, y + 2.124, 0.578, new M(0x615952, 0.0214));
    B(158.296, y - 0.05, 0.553, 160.07, y + 2.174, 0.639, new M(0x9b9282, 0.0214));
    for (let i = 0; i < 8; i++) {
      B(158.32 + i * 0.209, y, 0.638, 158.488 + i * 0.209, y + 2.12, 0.7, new M(0x7d5030));
    }
  }
  for (let i = 0; i < 7; i++) {
    let y = 7.24 + i * 1.434;
    pole(162.097, y, 0.117, 1.12, 0.034, new M(iron), 8);
    rod(new V(162.097, y, 0.98), new V(162.097, y + 1.437, 0.98), 0.031, new M(iron), 6);
  }
  for (let x of [160.877, 161.439]) {
    B(x, 3.169, 0.146, x + 0.273, 3.784, 0.373, new M(0x975047));
  }
  for (let i = 0; i < 18; i++) {
    let t = i * 0.467;
    let root = new V(161.087, 3.277, 0.139);
    face(
      root.clone(),
      new V(0.137 * Math.cos(t), 0.143 * Math.sin(t), 0.127 + 0.087 * Math.cos(t * 3)),
      new V(-0.031 * Math.sin(t), 0.031 * Math.cos(t), 0),
      new M(0x44502c),
    );
  }
  group('Dundas / glazed shelter');
  _shelter();
  for (let j = 0; j < 590; j++) {
    let a = Math.imul((j + 13) >>> 0, 247362171) >>> 0;
    let x = 13 + (a % 16100) * 0.01,
      y = a % 2 ? 1.348 + (a % 2171) * 0.00093 : -12.336 - (a % 1911) * 0.001;
    if (x < 146 || x > 161) {
      offcut(new V(x, y, 0.149), a % 65536);
    }
  }
  finishBuild();
}
