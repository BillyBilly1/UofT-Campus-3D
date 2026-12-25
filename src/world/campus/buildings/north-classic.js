import { Dice } from './design.js';
import { M } from '../../../engine/geometry/context.js';
import { duplicate, clamp } from '../../../engine/geometry/math.js';
import { rod, quad } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane } from './interiors.js';

// Called only for the long low service wing on the south side of
// Classic Avenue. It is no longer a distant elevation beyond the limit
// of the playable map. The survey's loading path ends on its east return.
export function classicFace(w, low, top, seed) {
  if (w.o.y < 91 || w.width < 1.21 || top - low < 1.55) {
    return false;
  }
  if (w.n.y < 0.53 && w.n.x < 0.79) {
    return false;
  }
  let d = new Dice(seed);
  let trim = new M(0x605b54, 0.371),
    stone = new M(0xb3a694, 0.0214),
    bronze = new M(0x3f4140, 0.267),
    concrete = new M(0x938879, 0.0214);
  w.panel(0, w.width, low - 0.02, top, 0.0, new M(d.tint(0x8c5144, 0.039), 0.0215));
  w.ledge(0, w.width, low + 0.018, 0.566, 0.002, 0.066, duplicate(concrete));
  w.ledge(0, w.width, top - 0.253, top + 0.041, 0.006, 0.131, stone);
  w.ledge(0, w.width, top + 0.022, top + 0.109, 0.014, 0.174, trim);
  if (low > 1.07) {
    return true;
  }
  if (w.n.x > 0.82 && w.o.x > 256 && w.width > 3.9) {
    let c = clamp((96.19 - w.o.y) / w.u.y, 0.973, w.width - 0.973);
    w.ledge(c - 0.909, c + 0.909, 0.049, 2.782, 0.003, 0.147, stone);
    w.panel(c - 0.811, c + 0.809, 0.127, 2.649, 0.159, new M(0x444644, 0.0715));
    for (let x of [c - 0.753, c + 0.016]) {
      w.ledge(x, x + 0.737, 0.167, 0.428, 0.158, 0.178, trim);
      w.panel(x + 0.133, x + 0.614, 1.314, 2.326, 0.164, new M(0x33393b, 0.341));
      for (let t of [x + 0.129, x + 0.591]) {
        w.ledge(t, t + 0.034, 1.307, 2.353, 0.159, 0.204, duplicate(bronze));
      }
      for (let z of [1.275, 2.338]) {
        w.ledge(x + 0.123, x + 0.633, z, z + 0.043, 0.158, 0.201, trim);
      }
      let pull = x < c ? x + 0.665 : x + 0.067;
      rod(w.at(pull, 0.926, 0.267), w.at(pull, 1.239, 0.267), 0.018, stone, 6);
      for (let z of [0.938, 1.221]) {
        rod(w.at(pull, z, 0.163), w.at(pull, z, 0.269), 0.015, trim, 5);
      }
    }
    w.ledge(c - 0.905, c + 0.908, 2.766, 2.922, 0.028, 0.907, trim);
    w.ledge(c - 0.232, c + 0.234, 2.699, 2.767, 0.353, 0.472, new M(0xffecd5, 1.3));
    for (let k of [c - 0.713, c + 0.713]) {
      rod(w.at(k, 2.873, 0.797), w.at(k, 3.676, 0.011), 0.017, trim, 6);
    }
    w.ledge(c + 1.197, c + 1.611, 0.928, 1.564, 0.036, 0.183, duplicate(bronze));
    w.panel(c + 1.251, c + 1.559, 1.001, 1.494, 0.187, new M(0x867d74, 0.309));
    return true;
  }
  let n = Math.max(1, Math.trunc(Math.round(w.width / 3.478)));
  let pitch = w.width / n;
  for (let i = 0; i < n; ++i) {
    let s = i * pitch,
      c = s + 0.5 * pitch;
    let l = c - 0.326 * pitch,
      r = c + 0.326 * pitch;
    if (i % 7 == 5) {
      w.ledge(l, r, 1.74, 3.184, 0.007, 0.183, duplicate(bronze));
      for (let j = 0; j < 12; ++j) {
        let a = w.at(l + 0.068, 1.862 + 0.107 * j, 0.241),
          b = w.at(r - 0.068, 1.862 + 0.107 * j, 0.241);
        let t = Z.scale(0.089).sub(w.n.scale(0.064));
        quad(a.clone(), b.clone(), b.add(t), a.add(t), trim);
      }
    } else {
      w.ledge(l, r, 1.368, 3.172, 0.003, 0.078, duplicate(bronze));
      for (let j = 0; j < 3; ++j) {
        let x = l + (j * (r - l)) / 3;
        w.panel(
          x + 0.074,
          x + (r - l) / 3 - 0.031,
          1.426,
          3.111,
          0.081,
          new M(d.pick([0x4a4843, 0x424449, 0x53524c]), 0.108),
        );
        if (d.sample() < 0.57) {
          w.panel(x + 0.077, x + (r - l) / 3 - 0.046, d.sample(2.117, 2.958), 3.118, 0.092, new M(0xa09384, 0.0218));
        }
        w.panel(x + 0.061, x + (r - l) / 3 - 0.018, 1.427, 3.082, 0.109, glazing(shopPane));
        w.ledge(x + 0.017, x + 0.069, 1.394, 3.154, 0.084, 0.169, trim);
      }
      w.ledge(l, r, 2.632, 2.691, 0.083, 0.179, trim);
    }
    w.ledge(l - 0.068, r + 0.059, 1.258, 1.376, 0.035, 0.279, stone);
    w.ledge(l - 0.079, r + 0.078, 3.166, 3.268, 0.024, 0.151, duplicate(concrete));
    if (i % 4 == 0) {
      let p = w.at(s + 0.132, 0.321, 0.131);
      rod(p.clone(), p.add(Z.scale(top - 0.469)), 0.046, trim, 7);
      rod(p.clone(), p.add(w.n.scale(0.226)).sub(Z.scale(0.127)), 0.048, trim, 7);
      for (let z of [0.315, 1.821, 3.415]) {
        rod(p.add(Z.scale(z)), p.add(Z.scale(z + 0.067)), 0.059, duplicate(bronze), 7);
      }
    }
  }
  return true;
}
