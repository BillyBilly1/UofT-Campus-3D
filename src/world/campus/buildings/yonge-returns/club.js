// Chaz, south-facing double-height residents' club. Levels and aspect from
// the project brochure and construction walk-through. The cantilever length,
// partitions and furnishings are estimates. Set out across the mitred joint
// of 171479 and 171477 so the intermediate core does not split the glazing.
import {
  v,
  X,
  Y,
  Z,
  B,
  panel,
  face,
  rod,
  place,
  iron,
  chalk,
  glazing,
  bronze,
  concrete,
  stone,
  zinc,
  ash,
  oak,
  cream,
  lamp,
  slate,
} from '../axis-north/fabric.js';
export const clubZ = 109.43;
export function club() {
  place(v(1731.36, 383.28, clubZ), X, () => {
    const w = 6.68,
      h = 6.21,
      depth = 7.13;
    B(-w, -0.14, -0.29, w, depth, 0, concrete);
    B(-w, 0, h - 0.17, w, depth, h + 0.24, concrete);
    B(-w, 0.14, -0.307, w, depth, -0.292, iron);
    for (let i = 0.28; i < depth; i += 0.924) B(-w, i - 0.03, -0.341, w, i + 0.03, -0.287, zinc);
    for (const z of [-0.393, h - 0.298]) {
      B(-w - 0.134, -0.262, z, w + 0.134, 0.077, z + 0.577, chalk);
      B(-w - 0.138, -0.282, z + 0.481, w + 0.138, -0.261, z + 0.548, zinc);
      for (let i = -5.38; i < w; i += 1.339) B(i, -0.285, z + 0.018, i + 0.019, -0.26, z + 0.479, zinc);
    }
    B(-w - 0.07, 0.074, h + 0.211, w + 0.073, depth, h + 0.286, slate);
    for (let i = 0; i < 8; i++) {
      const x = -w + (i * 2 * w) / 8;
      panel(x, x + (2 * w) / 8, 0.042, 0.137, h - 0.17, glazing(-7));
      B(x - 0.041, -0.068, 0.135, x + 0.041, 0.081, h - 0.187, iron);
      for (const z of [0.297, 4.93]) B(x, -0.016, z, x + (2 * w) / 8, 0.061, z + 0.069, zinc);
      B(x + 0.33, 0.77, h - 0.211, x + 1.2, 0.906, h - 0.155, lamp);
    }
    for (const side of [-1, 1]) {
      const x = side * w;
      B(x - 0.152, -0.261, -0.332, x + 0.152, 0.176, h + 0.24, chalk);
      for (const z of [-0.383, h - 0.294]) B(x - 0.157, -0.14, z, x + 0.157, depth, z + 0.571, chalk);
      for (let j = 0; j < 5; j++) {
        const y = (j * depth) / 5;
        face(v(x, y, 0.132), Y.scale(depth / 5), Z.scale(h - 0.331), glazing(-7));
        B(x - 0.053, y - 0.052, 0.131, x + 0.053, y + 0.049, h - 0.145, iron);
      }
      // Lateral stringers and the internal gallery end before the glass.
      B(x - 0.16, 3.02, 0, x + 0.16, 3.31, h, concrete);
      B(x - 0.187, 3.11, 0, x + 0.187, 3.19, h, chalk);
      rod(v(x, 0.081, 0.238), v(x, 3.14, h - 0.27), 0.093, zinc, 7);
    }
    B(-w + 0.22, 3.36, 2.93, w - 0.22, depth, 3.114, stone);
    B(-w + 0.18, 3.326, 2.86, w - 0.18, 3.41, 3.16, bronze);
    panel(-w + 0.21, w - 0.21, 3.408, 3.113, 4.176, glazing());
    B(-w + 0.25, 3.37, 4.17, w - 0.19, 3.462, 4.242, bronze);
    for (let j = -2; j <= 2; j++) {
      const x = j * 2.47;
      B(x - 0.86, 2.19, 0.067, x + 0.86, 2.876, 0.419, ash);
      B(x - 0.86, 2.778, 0.42, x + 0.86, 2.925, 0.899, ash);
      for (const a of [-0.64, 0.64]) B(x + a - 0.064, 1.47, 0, x + a + 0.063, 1.58, 0.326, bronze);
      B(x - 0.804, 1.314, 0.321, x + 0.804, 1.803, 0.401, oak);
      rod(v(x, 2.01, 5.016), v(x, 2.01, h - 0.167), 0.028, iron, 5);
      rod(v(x, 2.01, 4.863), v(x, 2.01, 5.051), 0.324, cream, 10);
    }
  });
}
