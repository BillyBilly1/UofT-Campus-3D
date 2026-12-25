import { V, duplicate } from '../../../engine/geometry/math.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { rod, pole, tile, B, face, cream, red } from '../core/geometry.js';
import { Dice } from './design.js';
import { glazing } from './interiors.js';
import { stair } from './residence.js';

export const warm = 0xa97a4f;

export const blackened = 0x362d2a;

export const latte = 0xb7a391;

// Shaped neon mounted to two translucent standoffs. The second image
// visible at an angle comes from its reflection in the perpendicular pane.
export function tube() {
  let center = new V(183.408, -23.556, 3.235);
  let emitter = new M(0x42f261, 4.4);
  for (let side of [1, -1]) {
    let path = (points) => {
      let last = new V();
      let ready = false;
      for (let p of points) {
        let q = center.add(X.scale(side * p[0])).add(Z.scale(p[1]));
        if (ready) {
          rod(last.clone(), q.clone(), 0.0185, duplicate(emitter), 8);
        }
        last = q;
        ready = true;
      }
    };
    path([
      [0, 0.475],
      [0.09, 0.471],
      [0.201, 0.459],
      [0.307, 0.413],
      [0.454, 0.391],
      [0.563, 0.419],
      [0.635, 0.467],
      [0.644, 0.56],
      [0.619, 0.643],
      [0.562, 0.721],
      [0.544, 0.769],
      [0.601, 0.762],
      [0.691, 0.687],
      [0.749, 0.598],
      [0.806, 0.493],
      [0.819, 0.403],
      [0.798, 0.331],
      [0.751, 0.285],
      [0.666, 0.268],
      [0.552, 0.252],
      [0.399, 0.264],
      [0.298, 0.277],
      [0.251, 0.241],
      [0.301, 0.198],
      [0.441, 0.179],
      [0.581, 0.177],
      [0.687, 0.193],
      [0.768, 0.22],
      [0.84, 0.266],
    ]);
    path([
      [0.851, 0.169],
      [0.752, 0.092],
      [0.646, 0.051],
      [0.511, 0.061],
      [0.376, 0.084],
      [0.288, 0.081],
      [0.206, 0.019],
      [0.238, -0.012],
      [0.368, -0.004],
      [0.405, -0.041],
      [0.367, -0.123],
      [0.302, -0.217],
      [0.277, -0.362],
      [0.235, -0.468],
      [0.167, -0.521],
      [0.159, -0.624],
      [0.176, -0.694],
      [0.147, -0.773],
      [0.092, -0.819],
      [0.011, -0.819],
    ]);
    path([
      [0.049, -0.598],
      [0.103, -0.562],
      [0.134, -0.541],
    ]);
    for (let t of [0.108, 0.582]) {
      rod(
        center.add(X.scale(side * t)).add(Z.scale(0.426)),
        center
          .add(X.scale(side * t))
          .add(Z.scale(0.426))
          .sub(Y.scale(0.086)),
        0.014,
        new M(0x939990),
        6,
      );
    }
  }
}

export function desk(f) {
  let rng = new Dice(37167);
  f.part(174.694, 180.82, 9.256, 9.473, 2.091, 4.491, new M(0x5a3d29));
  f.part(180.816, 184.623, 9.226, 9.497, 2.042, 4.489, new M(0x51453c));
  for (let x = 174.715; x < 180.791; x += 0.0714) {
    f.part(x, x + 0.058, 9.19, 9.261, 2.106, 4.514, new M(rng.tint(0xa2734b, 0.167)));
  }
  f.part(175.521, 179.974, 7.867, 8.743, 2.043, 2.947, new M(0x75523a));
  f.part(175.454, 180.011, 7.792, 8.83, 2.946, 3.028, new M(0xc3a278, 0.171));
  f.part(175.63, 179.88, 7.782, 7.796, 2.857, 2.878, new M(0xffbd6e, 2.784));
  f.part(178.736, 179.066, 8.117, 8.24, 3.026, 3.131, new M(0x3c3938, 0.26));
  f.part(178.591, 179.268, 8.12, 8.241, 3.124, 3.519, new M(0x353434, 0.2));
  for (let x of [175.681, 176.014, 176.203]) {
    f.part(x, x + 0.145, 8.057, 8.147, 3.031, 3.297, new M(rng.pick([0xd1c8b7, 0xd7c59b, 0x9c7642])));
    for (let k = 0; k < 6; k++) {
      f.panel(x + 0.011, x + 0.121, 8.051, 3.182 + 0.015 * k, 3.189 + 0.015 * k, new M(0x3d3530));
    }
  }
  f.part(181.207, 183.931, 9.204, 9.26, 2.045, 4.251, new M(0x292529));
  f.doors(182.585, 9.093, 2.056, 1.157, 2.126, 0x837a6f);
  for (let j = 0; j < 6; j++) {
    let d = 5.823 + 0.63 * j;
    f.part(174.412, 184.531, d, d + 0.009, 4.437, 4.48, new M(0x4b3a30));
    for (let x of [175.37, 177.91, 180.376, 183.47]) {
      pole(x, f.y - d, 4.398, 4.442, 0.061, new M(0xffe5ac, 2.693), 10);
    }
  }
  f.part(174.461, 184.549, 5.456, 9.309, 4.481, 4.685, new M(0x917761));
  f.text('NEW COLLEGE', 177.368, 9.128, 3.861, 2.926, 0.203, 0.009, new M(0xffe8cb, 1.634));
}

export function lobby(f) {
  group('45 Willcocks / upper lobby and reception');
  f.part(174.522, 184.606, 4.556, 9.51, 1.333, 2.045, tile('bed', 2.417, 0x997051));
  f.part(174.531, 184.598, 4.556, 9.461, 2.044, 2.052, new M(0xa88e6d, 0.08));
  f.glass(174.553, 177.987, 4.885, 2.046, 4.583, 3, 0.041, 0x776858);
  f.doors(179.263, 4.883, 2.059, 1.195, 2.328, 0x877563);
  f.glass(180.507, 182.392, 4.882, 2.046, 4.583, 2, 0.043, 0x766958);
  f.glass(182.399, 184.572, 4.883, 2.047, 4.574, 1, 0.043, 0x7f7767);
  f.part(182.415, 184.541, 5.106, 5.271, 2.057, 4.487, new M(0x231f1d));
  f.part(178.016, 180.512, 4.807, 4.975, 4.403, 4.584, new M(0x716253));
  tube();
  desk(f);
  for (let x of [175.055, 177.618, 181.407, 183.947]) {
    pole(x, -24.442, 2.046, 4.652, 0.151, tile('grit', 2.213, 0xb5946c), 16);
  }
  for (let k = 0; k < 7; k++) {
    let y = -23.49 + 0.771 * k;
    B(184.526, y, 1.402, 184.594, y + 0.036, 4.596, new M(0x625649, 0.47));
    if (k < 6) {
      face(new V(184.549, y, 1.347), Y.scale(0.769), Z.scale(3.221), glazing());
    }
  }
  for (let i = 0; i < 4; i++) {
    let y = -22.884 + 1.377 * i;
    B(174.513, y, 0.654, 174.551, y + 0.036, 4.57, new M(0x4a4039, 0.327));
    if (i < 3) {
      face(new V(174.53, y + 1.376, 0.679), Y.scale(-1.371), Z.scale(3.79), glazing());
    }
  }
  B(184.542, -23.39, 1.158, 184.779, -18.192, 1.413, tile('grit', 2.416, 0xb89d89));
}

export function entryStairs() {
  stair(new V(179.55, -18.13, 0.156), 10.047, 2.77, 1.238, 8, 0xc3b7ae, false);
  B(174.537, -21.455, 0.156, 184.557, -20.899, 1.394, tile('bed', 2.621, 0xbdb4a6));
  stair(new V(179.55, -21.452, 1.394), 10.041, 1.823, 0.651, 6, 0xb3997f, false);
  for (let x of [174.928, 177.89, 180.788, 183.905]) {
    let path = [
      new V(x, -17.824, 1.164),
      new V(x, -18.131, 1.164),
      new V(x, -20.908, 2.402),
      new V(x, -21.469, 2.402),
      new V(x, -23.26, 3.027),
      new V(x, -23.536, 3.027),
    ];
    for (let i = 0; i < 5; i++) {
      let p = path[i].clone(),
        q = path[i + 1].clone();
      for (let h of [0, 0.277]) {
        rod(p.sub(Z.scale(h)), q.sub(Z.scale(h)), 0.021, new M(0xaaa399, 0.613), 10);
      }
      if (i % 2 == 1) {
        let n = i == 1 ? 6 : 4;
        for (let j = 0; j <= n; j++) {
          let t = p.add(q.sub(p).scale(j / n));
          rod(t.sub(Z.scale(1.035)), t.clone(), 0.018, new M(0x827c75, 0.539), 7);
          rod(t.sub(Z.scale(0.871)), t.sub(Z.scale(0.851)), 0.033, new M(0x615852, 0.447), 9);
        }
      }
    }
    for (let i of [0, 5]) {
      rod(path[i].clone(), path[i].sub(Z.scale(0.277)), 0.024, new M(0x968c80, 0.561), 9);
    }
    block(x - 0.047, -23.469, x + 0.045, -17.844);
  }
  block(174.494, -23.869, 184.606, -23.384);
}

export function signs(f) {
  for (let x of [174.662, 178.843]) {
    f.part(x - 0.129, x + 0.129, -1.571, -1.552, 1.589, 1.992, new M(0xe5e4dc, 0.054));
    f.part(x - 0.139, x + 0.139, -1.579, -1.552, 1.993, 2.097, new M(0xbabbb0));
    f.text('Welcome', x, -1.576, 1.898, 0.188, 0.043, 0.003, new M(0x303139));
    f.text('NO SMOKING', x, -1.576, 1.819, 0.207, 0.032, 0.003, new M(0x303139));
    f.text('UofT', x, -1.582, 2.055, 0.114, 0.041, 0.004, new M(0x284257));
    for (let s of [-0.056, 0.056]) {
      f.line(x + s, -1.575, 1.692, x + s, -1.58, 1.692, 0.041, new M(0x9d1532), 14);
      f.line(x + s, -1.58, 1.692, x + s, -1.584, 1.692, 0.034, new M(cream), 14);
      f.line(x + s - 0.029, -1.588, 1.663, x + s + 0.029, -1.588, 1.721, 0.005, new M(red), 4);
    }
  }
}
