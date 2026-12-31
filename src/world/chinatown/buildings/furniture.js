import {cecilExtension} from '../../spadina/corridor-lots.js';
import { centres } from '../../../simulation/chinatown/spadina-stop.js';
import { group, M, block } from '../../../engine/geometry/context.js';
import { light } from './light.js';
import { signal } from './signal.js';
import {
  pole,
  steel,
  rod,
  iron,
  black,
  B,
  tile,
  yellow,
  blue,
  cream,
  ring,
  xf,
  PI,
  quad,
  front,
} from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { parkCycles } from '../../../modeling/vehicles/chinatown/cycles.js';
import { glazing } from './interiors.js';
import { rolled } from '../core/craft.js';

export function furniture() {
  group('Street / signals and overhead wires');
  for (let s of [-1, 1]) {
    let y = s > 0 ? 1.54 : -12.54;
    for (let x of [26.7, 44.6, 68.8, 86.4, 118.6, 140.5, 170, 198]) {
      light(x, y, s);
    }
    for (let x of [-22, 13, 144.8, 161.5]) {
      signal(x, y, s, x < 50 ? 'spadina' : 'huron');
    }
    let supports = [-248.03,-218.76,-188.39,-156.72,-121.24,-88.49,-54, -22, 13, 26.7, 44.6, 68.8, 86.4, 118.6, 140.5, 144.8, 161.5, 170, 198];
    // The south guy wire lands east of the Kensington mouth opposite
    // Atkinson. Its 2025 orthophoto base is near Campus (7.03, -976.03).
    // Use one anchor for the pole, collision proxy, ties and wire sag.
    supports[3] = s > 0 ? -161.432 : -145.14;
    const poleY = x => s > 0 && x <= -161.432 ? -1.596 :
      s < 0 && x === supports[3] ? -15.06 : y;
    for (let x of supports) {
      const y = poleY(x);
      if (x <= -54) {
        pole(x, y, 0.145, 8.1, 0.095, new M(steel));
        if(x< -54){
          pole(x,y,.139,.613,.134,new M(iron));
          block(x-.134,y-.134,x+.134,y+.134);
        }
      }
      if (x == -22 || x == 13 || x == 144.8 || x == 161.5) {
        pole(x, y, 6.76, 8.06, 0.068, new M(steel));
      }
      for (let j = 0; j < 3; j++) {
        let z = 7.79 - j * 0.24;
        rod(new V(x, y, z - 0.08), new V(x, y + s * (0.13 + j * 0.21), z - 0.08), 0.023, new M(iron));
        pole(x, y + s * (0.13 + j * 0.21), z - 0.09, z + 0.027, 0.042, new M(0x48423c), 8);
      }
      rod(new V(x, y, 6.81), new V(x, -5.5, 5.93), 0.012, new M(iron), 5);
      let p = new V(x, -5.5 + s * 1.54, 6.11);
      rod(p.clone(), p.sub(Z.scale(0.37)), 0.015, new M(black));
      rod(p.sub(Z.scale(0.36)).sub(X.scale(0.115)), p.sub(Z.scale(0.36)).add(X.scale(0.115)), 0.024, new M(black));
    }
    // The east package takes both rails and both contact lines at the
    // same section (Campus x=370.17). The final pole stays in the west
    // package. Keep the full run in the standalone survey.
    const wireY=-5.5+s*1.54;
    for (const [z,tip,r,n] of [[5.74,5.76,.014,5],[6.14,5.967,.0083,4]]) {
      const mat=new M(0x302b29);
      const last=new V(cecilExtension?supports.at(-1):348,wireY,z);
      rod(new V(-253.5,wireY,z),last,.017,mat,6);
      if (cecilExtension) rod(last,new V(218,wireY,tip),.017,mat,n,r);
    }
    const line = centres[s < 0 ? 0 : 1];
    rod(new V(line, -105, 5.74), new V(line, 125, 5.74), 0.017, new M(0x342c2a), 6);
    for (let j = 0; j < 3; j++) {
      for (let i = 1; i < supports.length; i++) {
        let from = supports[i - 1],
          span = supports[i] - from;
        let wire = (t) => {
          return new V(from + t * span, poleY(from) + t * (poleY(supports[i]) - poleY(from)) + s * (0.13 + j * 0.21), 7.79 - j * 0.24 - 0.031 * span * t * (1 - t));
        };
        for (let k = 0; k < 8; k++) {
          rod(wire(k / 8), wire((k + 1) / 8), 0.013, new M(black), 5);
        }
      }
    }
  }
  // Updated curbside stations are built by streets/furnishings/sidewalk.js.
  group('Street / hydrant and post rings');
  for (let x of [17.47, 93.13]) {
    let y = x < 20 ? 1.267 : 1.58;
    pole(x, y, 0.147, 0.89, 0.098, new M(yellow), 16);
    for (let h of [0.22, 0.72, 0.85]) {
      pole(x, y, h, h + 0.043, 0.129, new M(0xe99a11), 16);
    }
    rod(new V(x, y, 0.884), new V(x, y, 0.96), 0.122, new M(yellow), 16, 0.033);
    rod(new V(x - 0.17, y, 0.625), new V(x + 0.17, y, 0.625), 0.075, new M(blue), 12);
    rod(new V(x - 0.186, y, 0.625), new V(x - 0.17, y, 0.625), 0.044, new M(cream));
    for (let side of [-1, 1]) {
      rod(new V(x, y + 0.082 * side, 0.606), new V(x, y + 0.146 * side, 0.606), 0.06, new M(0xe69516), 14);
      rod(new V(x, y + 0.145 * side, 0.606), new V(x, y + 0.17 * side, 0.606), 0.039, new M(0xf3b627), 6);
      rod(new V(x + 0.176 * side, y, 0.625), new V(x + 0.208 * side, y, 0.625), 0.033, new M(yellow), 6);
    }
    pole(x, y, 0.947, 0.993, 0.03, new M(0x805822), 6);
    for (let i = 0; i < 8; i++) {
      for (let z of [0.27, 0.773, 0.9]) {
        pole(
          x + 0.103 * Math.cos(i * 0.7854),
          y + 0.103 * Math.sin(i * 0.7854),
          z,
          z + 0.019,
          0.012,
          new M(0x93672a),
          6,
        );
      }
    }
    block(x - 0.17, y - 0.145, x + 0.17, y + 0.145);
  }
  parkCycles();
  for (let [x, y, z, s] of [
    [81.98, 2.893, 3.947, 1],
    [95.85, -14.68, 4.18, -1],
  ]) {
    rod(new V(x, y, z), new V(x, s > 0 ? 3.27 : y - 2.22, z), 0.025, new M(iron));
    rod(new V(x - 0.055, y, z), new V(x + 0.055, y, z), 0.221, new M(0x194834), 32);
    for (let sign of [-1, 1]) {
      ring(new V(x + 0.056 * sign, y, z), Y.clone(), Z.clone(), 0.202, 0.009, new M(cream), 24);
      xf(x + 0.058 * sign, y, z - 0.135, 0.272, 0.27, 'park', sign);
    }
  }
  for (let a of [105.4]) {
    pole(a, 1.41, 0.15, 3.18, 0.024, new M(steel));
    rod(new V(a - 0.045, 1.41, 2.86), new V(a + 0.045, 1.41, 2.86), 0.264, new M(0x155e38), 18);
    for (let side of [1, -1]) {
      xf(a + 0.048 * side, 1.41, 2.7, 0.31, 0.32, 'park', side);
    }
    block(a - 0.05, 1.36, a + 0.05, 1.46);
  }
  group('Street / Spadina stop 505 and 305');
  let rail = new M(0x9c9d98, 0.31);
  for (let x of [21.2, 23.37, 25.5]) {
    pole(x, 2.31, 0.15, 2.472, 0.057, duplicate(rail), 16);
    pole(x, 2.31, 0.146, 0.227, 0.098, new M(iron), 20);
    rod(new V(x, 2.31, 2.463), new V(x, 1.425, 2.605), 0.043, new M(steel), 12);
  }
  rod(new V(21.025, 2.313, 2.443), new V(25.71, 2.313, 2.443), 0.081, duplicate(rail), 16);
  for (let x of [21.2, 25.5]) {
    pole(x, 1.242, 0.15, 2.59, 0.051, duplicate(rail), 16);
    pole(x, 1.242, 0.146, 0.229, 0.106, new M(steel), 16);
    block(x - 0.062, 1.19, x + 0.062, 2.367);
  }
  for (let z of [0.782, 0.806, 1.121]) {
    B(21.3, 2.301, z, 25.472, 2.31, z + 0.013, new M(0xb4c5c0));
  }
  for (let x of [21.12, 22.19, 23.33, 24.47, 25.61]) {
    let arc = (u) => {
      return new V(x, 2.591 - u * 1.601, 2.442 + 0.176 * u + 0.143 * Math.sin(PI * u));
    };
    for (let j = 0; j < 12; j++) {
      let a = arc(j / 12),
        b = arc((j + 1) / 12);
      rod(a.clone(), b.clone(), 0.028, duplicate(rail), 10);
      if (x < 25.61) {
        let span = x < 22 ? 1.07 : 1.14;
        quad(
          a.add(Z.scale(0.03)),
          b.add(Z.scale(0.03)),
          b.add(X.scale(span)).add(Z.scale(0.03)),
          a.add(X.scale(span)).add(Z.scale(0.03)),
          new M(0x91bdb9, 0.77),
        );
      }
    }
    rod(arc(0.1), arc(0.94), 0.033, new M(0x858887, 0.49), 10);
  }
  for (let y of [0.996, 2.586]) {
    rod(new V(21.11, y, y < 2 ? 2.638 : 2.479), new V(25.638, y, y < 2 ? 2.638 : 2.479), 0.032, duplicate(rail), 12);
  }
  front(23.34, 2.306, 0.23, 4.23, 2.199, glazing(), -1);
  for (let x of [22.491, 24.712]) {
    B(x - 0.088, 1.918, 0.14, x + 0.088, 2.169, 0.619, new M(iron));
    B(x - 0.153, 1.847, 0.157, x + 0.153, 2.218, 0.207, new M(steel));
  }
  for (let j = 0; j < 6; j++) {
    B(22.03, 1.809 + j * 0.075, 0.591, 25.031, 1.87 + j * 0.075, 0.638, duplicate(rail));
  }
  B(22.395, 2.328, 2.116, 24.195, 2.378, 2.258, new M(iron));
  front(23.295, 2.383, 2.116, 1.8, 0.142, tile('matStopName'), -1);
  block(21.2, 2.253, 25.5, 2.366);
  block(22.03, 1.81, 25.03, 2.25);
  rolled(new V(21.074, 1.1, 0.259), new V(21.317, 2.411, 2.477), 0.043, duplicate(rail), 3);
  for (let y of [1.142, 2.369]) {
    B(21.041, y - 0.031, 0.331, 21.086, y + 0.031, 2.328, duplicate(rail));
  }
  B(21.042, 1.161, 0.286, 21.085, 2.361, 0.358, duplicate(rail));
  B(21.055, 1.168, 0.361, 21.076, 2.35, 2.228, new M(0x302d2c));
  xf(21.051, 1.759, 0.394, 1.12, 1.8, 'kiosk', -1);
  xf(21.063, 1.759, 2.237, 0.93, 0.196, 'matAstral', -1);
  for (let y of [1.245, 2.26]) {
    pole(21.2, y, 0.15, 0.297, 0.105, new M(steel), 18);
  }
  B(21.313, 1.204, 0.424, 21.332, 2.32, 2.206, new M(iron));
  for (let z of [0.52, 0.811, 1.035, 1.871, 2.163]) {
    B(21.332, 1.253, z, 21.34, 2.279, z + 0.014, new M(steel));
  }
  B(21.334, 1.334, 1.89, 22.29, 1.358, 1.919, duplicate(rail));
  B(21.335, 1.334, 0.531, 22.29, 1.358, 0.554, duplicate(rail));
  pole(22.289, 1.346, 0.15, 2.59, 0.032, duplicate(rail), 10);
  block(21.314, 1.307, 22.323, 1.397);
  front(21.813, 1.366, 0.557, 0.903, 1.33, tile('matShelter'), -1);
  let sx = 19.723,
    sy = 1.284;
  pole(sx, sy, 0.143, 7.961, 0.094, tile('grit', 0.91, 0x876b53), 20);
  pole(sx, sy + 0.108, 0.145, 5.6, 0.018, new M(steel));
  pole(sx, sy + 0.128, 0.148, 2.18, 0.012, new M(iron));
  for (let z of [0.64, 1.236, 1.754, 2.842, 3.411, 5.535, 7.292, 7.572]) {
    pole(sx, sy, z, z + 0.025, 0.117, duplicate(rail), 18);
  }
  for (let z of [1.88, 2.843]) {
    B(sx - 0.157, sy - 0.081, z, sx - 0.068, sy + 0.075, z + 0.044, new M(steel));
  }
  B(sx - 0.18, sy - 0.099, 1.729, sx - 0.147, sy + 0.099, 3.027, duplicate(rail));
  xf(sx - 0.183, sy, 1.74, 0.192, 1.2736, 'matTtc', -1);
  xf(sx - 0.099, sy, 0.736, 0.169, 0.407, 'poster', -1);
  for (let j = 0; j < 3; j++) {
    rod(new V(sx, sy, 7.783 - 0.241 * j), new V(sx, 1.67 + 0.21 * j, 7.68 - 0.24 * j), 0.029, new M(steel), 8);
  }
  block(sx - 0.182, sy - 0.105, sx + 0.105, sy + 0.143);
}
