// Library west portico. The blue vertical banners and four leaves are
// permanent exterior cues. The transient orientation-week decal is omitted.
import { boxwood, ivy } from '../landscape/gerstein-garden.js';
import { scene } from '../../../engine/geometry/context.js';
import { firstGerstein } from '../../../simulation/campus/traffic.js';
import {
  leaf,
  glassDepth as d,
  sill,
  apron,
  landing,
  firstRiser,
  tread,
  halfWidth,
} from '../../../simulation/campus/gerstein.js';
import {
  B,
  v,
  face,
  X,
  Y,
  place,
  M,
  quad,
  rod,
  pole,
  pair,
  panel,
  emitter,
  tri,
  inscription,
  Dice,
  graphite,
  steel,
  nickel,
  zinc,
  pale,
  copper,
  lamp,
  ash,
  brass,
  stone,
  smooth,
  teak,
  beech,
  deep,
  plaster,
  floor,
  seam,
  desk,
  frame,
  courses,
  coping,
  handrail,
  queenston,
  ink,
  lead,
} from './gerstein-detail.js';

const blue = new M(0x367bb1, 0.0219),
  sky = new M(0x88bcdd, 0.0219),
  chalk = new M(0xdde6e6, 0.18);
const top = 3.452,
  width = 2 * leaf,
  lintel = 8.41;
function banner(x) {
  const y = -0.203,
    a = x - 0.819,
    b = x + 0.819;
  for (const z of [2.962, 7.732]) {
    rod(v(a - 0.055, y, z), v(b + 0.055, y, z), 0.026, zinc, 8);
    for (const t of [a + 0.039, b - 0.039]) B(t - 0.028, y, z - 0.092, t + 0.028, 0.074, z + 0.042, steel);
  }
  B(a, y, 2.977, b, y + 0.027, 7.71, blue);
  B(a, y - 0.008, 3.69, b, y + 0.01, 4.473, ink);
  B(a, y - 0.007, 2.981, b, y + 0.012, 3.254, pale);
  // The banner is modelled with a proper hem, relief bulb, wire cage
  // and lettering. Nothing here reads a photograph or a font.
  const pts = [
    [-0.34, 5.1],
    [-0.022, 5.1],
    [0.16, 5.261],
    [0.17, 5.427],
    [0.239, 5.75],
    [0.46, 6.041],
    [0.486, 6.322],
    [0.431, 6.487],
    [0.277, 6.652],
    [0.083, 6.748],
    [0, 6.756],
  ];
  for (const s of pair) {
    for (let i = 2; i < pts.length - 1; i++) {
      const [l, z] = pts[i],
        [r, h] = pts[i + 1];
      quad(
        v(x + Math.min(s * l, 0), y - 0.012, z),
        v(x + Math.max(s * l, 0), y - 0.012, z),
        v(x + Math.max(s * r, 0), y - 0.012, h),
        v(x + Math.min(s * r, 0), y - 0.012, h),
        sky,
      );
      rod(v(x + s * l, y - 0.022, z), v(x + s * r, y - 0.022, h), 0.009, chalk, 4);
    }
    for (let k = 0; k < 3; k++) {
      const x0 = x + s * (0.082 + k * 0.094);
      rod(v(x + s * 0.085, y - 0.028, 5.45), v(x0, y - 0.028, 6.265), 0.009, pale, 4);
      rod(v(x0, y - 0.028, 6.265), v(x, y - 0.028, 6.133 + k * 0.058), 0.008, pale, 4);
    }
    B(x + 0.808 * s, y - 0.001, 3.01, x + 0.819 * s, y + 0.032, 7.69, nickel);
  }
  for (let k = 0; k < 5; k++) B(x - 0.147, y - 0.023, 5.17 + 0.06 * k, x + 0.147, y, 5.2 + 0.06 * k, chalk);
  for (let i = 0; i < 8; i++) {
    const l = a + ((b - a) * i) / 8;
    tri(
      v(l, y - 0.009, 4.46),
      v(l + 0.205, y - 0.009, 4.46),
      v(l + 0.107, y - 0.009, 4.536 + 0.063 * Math.sin(i * 2)),
      ink,
    );
  }
  inscription('GERSTEIN SCIENCE', a + 0.042, y - 0.024, 4.093, 1.505, 0.187, chalk);
  inscription('INFORMATION CENTRE', a + 0.042, y - 0.024, 3.819, 1.535, 0.184, chalk);
  inscription('MADLAB', a + 0.052, y - 0.021, 3.377, 0.719, 0.194, pale);
}

function fourLeaves() {
  const saved = scene.joint;
  for (const s of pair)
    for (let i = 0; i < 2; i++) {
      scene.joint = i === 0 ? firstGerstein + Number(s === 1) : saved;
      const l = i * leaf + 0.011,
        r = (i + 1) * leaf - 0.013;
      const a = Math.min(l * s, r * s),
        b = Math.max(l * s, r * s);
      frame(a + 0.044, b - 0.044, d, sill + 0.101, top - 0.112, 1, [sill + 1.101], graphite, 0.069, -7.47);
      for (const t of [a, b])
        B(t, d - 0.079, sill + 0.009, t + (t === a ? 0.078 : -0.078), d + 0.062, top - 0.024, graphite);
      B(a, d - 0.057, sill + 0.008, b, d + 0.06, sill + 0.115, nickel);
      B(a, d - 0.06, top - 0.137, b, d + 0.062, top - 0.012, steel);
      const handle = (i * leaf + 0.119) * s;
      for (const z of [sill + 0.876, sill + 1.394])
        B(handle - 0.019, d - 0.167, z, handle + 0.019, d, z + 0.037, brass);
      rod(v(handle, d - 0.16, sill + 0.85), v(handle, d - 0.16, sill + 1.47), 0.018, brass, 8);
      B(a + 0.091, d + 0.05, sill + 1.031, b - 0.091, d + 0.146, sill + 1.086, nickel);
      if (!i) {
        const x = s * 0.615;
        B(x - 0.13, d - 0.055, 2.51, x + 0.13, d - 0.031, 2.873, pale);
        panel(x - 0.11, x + 0.11, d - 0.057, 2.648, 2.855, ink);
        for (let k = 0; k < 4; k++) panel(x - 0.1, x + 0.08, d - 0.058, 2.535 + 0.025 * k, 2.546 + 0.025 * k, zinc);
        for (let k = 0; k < 4; k++) {
          const p = s * (0.25 + k * 0.121);
          rod(v(p, d - 0.032, 2.187), v(p, d - 0.047, 2.187), 0.041, new M(0xb23c36, 0.22), 10);
          panel(p - 0.023, p + 0.023, d - 0.052, 2.179, 2.192, pale);
        }
      }
    }
  scene.joint = saved;
  B(-width, d - 0.085, top - 0.012, width, d + 0.101, top + 0.196, steel);
  inscription('SIGMUND SAMUEL LIBRARY', -1.828, d - 0.099, top + 0.037, 3.656, 0.115, nickel);
  frame(-width, width, d, top + 0.192, lintel, 4, [5.984], graphite, 0.071);
  for (const s of pair) {
    B(s * width, -0.506, landing, s * (width + 0.499), 0.313, lintel + 0.451, stone);
    B(s * (width + 0.411), -0.524, landing, s * (width + 0.472), -0.492, lintel + 0.425, smooth);
    B(s * width, -0.48, sill, s * (width + 0.029), d, lintel, seam);
    for (let j = 1; j <= 7; j++)
      B(s * width, -0.511, sill + j * 1.01, s * (width + 0.5), 0.012, sill + j * 1.01 + 0.011, seam);
    B(s * width, d - 0.098, sill, s * (width - 0.072), d + 0.108, lintel, graphite);
  }
  B(-width, -0.51, lintel, width, 0.37, lintel + 0.442, stone);
  B(-2.894, -0.55, lintel + 0.423, 2.894, 0.11, lintel + 0.546, smooth);
  B(-2.922, -0.592, lintel + 0.544, 2.922, 0.166, lintel + 0.621, copper);
  for (let i = -2; i <= 2; i++) B(i * 1.07 - 0.006, -0.512, lintel, i * 1.07 + 0.006, 0.062, lintel + 0.425, seam);
}

function threshold() {
  const left = -halfWidth,
    right = halfWidth;
  for (let k = 0; k < 4; k++) {
    const y = firstRiser + k * tread,
      z = apron + (k + 1) * 0.153;
    B(left, y, apron - 0.038, right, k === 3 ? 0.42 : y + tread, z - 0.032, ash);
    for (let j = 0; j < 7; j++) {
      const x = left + (j * (right - left)) / 7,
        end = left + ((j + 1) * (right - left)) / 7 - 0.006;
      B(
        x,
        y - 0.015,
        z - 0.052,
        end,
        k === 3 ? 0.417 : y + tread - 0.016,
        z,
        new M([0xb6afa1, 0xa9a296, 0xb2a99a][(j + k) % 3], 0.0212),
      );
      B(x, y - 0.019, z - 0.033, end, y + 0.014, z - 0.019, stone);
    }
  }
  B(-2.36, -0.49, landing - 0.012, 2.36, 0.568, sill, stone);
  for (const x of [-0.424, 1.861]) {
    handrail(x, firstRiser + 0.117, firstRiser + 3 * tread + 0.085, apron + 0.153, landing, graphite, teak);
    rod(v(x, -1.919, landing + 0.943), v(x, -1.392, landing + 0.943), 0.037, teak, 9);
    rod(v(x, -1.417, landing + 0.939), v(x, -1.417, landing), 0.021, graphite, 7);
  }
  const dice = new Dice(6169);
  for (const s of pair) {
    const x = s * (halfWidth + 0.878);
    B(x - 0.88, -3.09, 0.018, x + 0.88, -0.012, landing - 0.115, ash);
    B(x - 0.93, -3.145, landing - 0.115, x + 0.93, -0.015, landing + 0.024, stone);
    B(x - 0.742, -2.946, landing + 0.024, x + 0.742, -0.168, landing + 0.036, deep);
    boxwood(x, dice);
  }
  ivy(6.163, -0.039, 0.772, 1.478, 8.945, 439);
  ivy(5.147, -0.09, 1.262, 0.759, 4.73, 8823);
  B(-5.02, -3.16, 0.261, -4.527, -3.145, 0.571, blue);
  // The small accessibility sign points left towards the lower entrance.
  const mark = (a, b, c, d) => rod(v(a, -3.168, b), v(c, -3.168, d), 0.01, pale, 5);
  mark(-4.978, 0.416, -4.842, 0.416);
  for (const s of pair) mark(-4.978, 0.416, -4.914, 0.416 + s * 0.048);
  for (let i = 0; i < 13; i++) {
    const a = 0.276 + i * 0.329;
    mark(
      -4.703 + 0.087 * Math.cos(a),
      0.393 - 0.087 * Math.sin(a),
      -4.703 + 0.087 * Math.cos(a + 0.329),
      0.393 - 0.087 * Math.sin(a + 0.329),
    );
  }
  mark(-4.717, 0.478, -4.694, 0.392);
  mark(-4.698, 0.392, -4.612, 0.391);
  mark(-4.615, 0.391, -4.588, 0.325);
  rod(v(-4.724, -3.185, 0.521), v(-4.724, -3.159, 0.521), 0.024, pale, 9);
  B(5.28, -0.486, 0.811, 5.328, -0.439, 2.179, nickel);
  B(5.187, -0.518, 1.764, 5.437, -0.45, 2.212, pale);
  for (let j = 0; j < 5; j++) panel(5.217, 5.39, -0.525, 1.83 + j * 0.064, 1.848 + j * 0.064, j === 4 ? ink : steel);
}

// Furnished entrance hall based on the glazed volume. The interior plan
// and internal access limit are an interpretation for the walking tour.
function lobby() {
  const w = 5.357;
  B(-w, 0.244, sill - 0.187, w, 13.453, sill, floor);
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 11; j++) {
      const x = -w + i * 1.189,
        y = 0.47 + j * 1.159;
      face(
        v(x, y, sill + 0.003),
        X.scale(1.182),
        Y.scale(1.153),
        new M([0xaca697, 0xb1a99a, 0xb5ad9f][(j * 5 + i * 7) % 3], 0.0214),
      );
    }
  B(-2.412, 0.451, sill + 0.004, 2.412, 2.865, sill + 0.015, new M(0x3c4244, 0.22));
  for (let k = 0; k < 27; k++) B(-2.409, 0.47 + 0.089 * k, sill + 0.015, 2.409, 0.479 + 0.089 * k, sill + 0.019, steel);
  B(-w, 0.021, 8.5, w, 13.43, 8.76, plaster);
  B(-w, 13.294, 3.854, w, 13.55, 8.538, queenston);
  for (const s of pair) {
    B(1.795 * s, 13.274, 0.186, w * s, 13.563, 3.859, queenston);
    B(1.766 * s, 12.952, sill, 1.878 * s, 13.609, 3.915, teak);
  }
  for (const s of pair) {
    B(w * s, 0.126, 0.079, (w + 0.216) * s, 13.44, 8.502, plaster);
    for (let k = 0; k < 9; k++) {
      const b = 0.269 + k * 1.45;
      B(w * s, b, sill, (w - 0.052) * s, b + 1.429, 3.31, teak);
      B(w * s, b, 3.324, (w - 0.089) * s, b + 1.429, 3.41, beech);
    }
    B(2.89 * s, 0.2, sill, 5.36 * s, 13.352, sill + 0.103, teak);
    for (let k = 0; k < 3; k++) desk(s * 3.978, 3.785 + k * 2.541, sill + 0.103, 1.807, true);
    for (let k = 0; k < 4; k++) {
      const y = 1.769 + k * 3.314;
      rod(v(2.524 * s, y, 6.817), v(2.524 * s, y, 8.522), 0.012, lead, 6);
      rod(v(2.524 * s, y, 5.292), v(2.524 * s, y, 6.818), 0.131, lamp, 12);
      pole(2.524 * s, y, 5.236, 5.304, 0.149, brass, 12);
      pole(2.524 * s, y, 6.793, 6.857, 0.149, brass, 12);
    }
    for (let k = 0; k < 2; k++) {
      const x = s * (2.75 + k * 1.659);
      B(x - 0.789, 12.807, sill, x + 0.789, 13.28, 4.092, deep);
      for (let j = 0; j < 7; j++) {
        const z = sill + 0.136 + j * 0.415;
        B(x - 0.776, 12.718, z, x + 0.776, 13.201, z + 0.048, beech);
        for (let b = 0; b < 19; b++) {
          const l = x - 0.773 + 0.081 * b;
          B(
            l,
            12.763 + ((j + b) % 3) * 0.015,
            z + 0.049,
            l + 0.075,
            13.012,
            z + 0.26 + ((j * 7 + b * 13) % 11) * 0.015,
            new M([0x3e4439, 0x40627b, 0x9b6255, 0x6b342a, 0xbfad86, 0x977c3a][(b * 17 + j * 29) % 6], 0.27),
          );
        }
      }
    }
  }
  // The balcony returns over the rear desk. A screen of ash fins masks
  // the book lift, with warm slots of light under the mezzanine.
  for (let i = -22; i <= 22; i++) {
    B(i * 0.231 - 0.052, 13.133, 4.441, i * 0.231 + 0.052, 13.286, 8.47, i % 4 ? teak : beech);
  }
  for (const s of pair) {
    B(s * 5.36, 0.19, 3.39, s * 5.246, 13.213, 3.474, brass);
    B(s * 5.36, 0.1, 7.352, s * 5.143, 13.219, 7.469, beech);
    B(s * 5.25, 0.11, 7.459, s * 5.17, 13.174, 7.512, lamp);
    for (let j = 0; j < 5; j++) {
      const y = 1.092 + j * 1.831;
      const p = s * 5.274;
      B(p, y, 4.142, p - s * 0.026, y + 1.406, 6.711, teak);
      B(p - s * 0.031, y + 0.069, 4.205, p - s * 0.045, y + 1.337, 6.645, j % 2 ? ink : steel);
      // Original science motifs for the lobby exhibition panels.
      place(v(p - s * 0.052, y + 0.703, 5.361), Y.scale(-s), () => {
        const k = j + (s > 0 ? 1 : 0),
          colour = k % 2 ? chalk : brass;
        const line = (a, b, w = 0.011) => rod(v(a[0], -0.012, a[1]), v(b[0], -0.012, b[1]), w, colour, 5);
        if (k % 3 === 0) {
          for (const s of pair) {
            const point = (i) => [s * 0.348 * Math.cos(i * 0.337), 0.808 - i * 0.065];
            for (let i = 0; i < 24; i++) {
              line(point(i), point(i + 1), 0.017);
              if (s > 0 && i % 2 === 0) line(point(i), [-point(i)[0], point(i)[1]], 0.009);
            }
          }
        } else if (k % 3 === 1) {
          for (const a of [0, 1.047, -1.047]) {
            const p = (t) => [
              0.449 * Math.cos(t) * Math.sin(a) + 0.164 * Math.sin(t) * Math.cos(a),
              0.798 * Math.cos(t) * Math.cos(a) - 0.312 * Math.sin(t) * Math.sin(a),
            ];
            for (let i = 0; i < 26; i++) line(p((i * Math.PI) / 13), p(((i + 1) * Math.PI) / 13));
          }
          B(-0.041, -0.048, -0.043, 0.041, -0.014, 0.045, chalk);
        } else {
          for (let j = 0; j < 3; j++) {
            const p = (i) => [-0.485 + 0.041 * i, 0.514 * (1 - j) + 0.202 * Math.sin(0.433 * i + j)];
            for (let i = 0; i < 24; i++) line(p(i), p(i + 1), 0.014);
          }
        }
        const label = ['BIOLOGY', 'PHYSICS', 'SIGNALS', 'GENETICS', 'CHEMISTRY', 'WAVES'][k];
        inscription(label, -0.472, -0.028, -1.042, 0.944, 0.095, chalk);
        B(-0.487, -0.019, 0.951, 0.487, -0.004, 0.975, colour);
      });
    }
    B(s * 0.56, 10.221, 4.007, s * 4.964, 10.318, 4.066, lamp);
    for (let k = 0; k < 2; k++) desk(s * (1.489 + 2.119 * k), 11.362, 4.456, 1.764, false);
  }
  B(-1.867, 12.943, 3.776, 1.867, 13.578, 4.09, teak);
  inscription('READING ROOM', -0.746, 12.927, 3.855, 1.492, 0.118, pale);
  for (const x of [-1.461, 1.461]) {
    B(x - 0.088, 11.51, sill, x + 0.088, 12.09, 2.018, steel);
    B(x - 0.103, 11.594, 1.263, x + 0.103, 12.042, 2.371, nickel);
    B(x - 0.078, 11.621, 2.369, x + 0.078, 12.006, 2.397, lamp);
  }
  B(-w, 9.731, 4.064, w, 13.438, 4.452, plaster);
  frame(-w, w, 9.753, 4.438, 5.606, 9, [], nickel, 0.043, -8);
  B(-w, 9.713, 5.576, w, 9.861, 5.666, teak);
  B(-2.41, 9.687, 4.06, 2.41, 9.733, 4.461, ink);
  inscription('GERSTEIN LIBRARY', -1.731, 9.669, 4.153, 3.462, 0.204, pale);
  place(v(-3.076, 0.959, 0.104), X, () => {
    B(-1.994, 9.911, sill, 1.994, 10.81, sill + 0.952, teak);
    B(-2.066, 9.856, sill + 0.932, 2.066, 10.843, sill + 1.019, smooth);
    for (let i = -15; i <= 15; i++)
      B(i * 0.129 - 0.018, 9.9, sill + 0.041, i * 0.129 + 0.014, 9.913, sill + 0.911, beech);
    for (const x of [-1.107, 1.107]) {
      B(x - 0.05, 10.216, 1.934, x + 0.05, 10.304, 2.202, steel);
      B(x - 0.286, 10.191, 2.089, x + 0.286, 10.256, 2.433, graphite);
    }
    for (const x of [-1.664, 0.522, 1.71]) {
      B(x - 0.139, 9.945, 1.948, x + 0.142, 10.148, 1.962, pale);
      for (let j = 0; j < 6; j++) B(x - 0.094, 9.969 + j * 0.024, 1.961, x + 0.096, 9.978 + j * 0.024, 1.964, steel);
    }
    B(-0.53, 9.879, 1.273, 0.53, 9.902, 1.581, ink);
    inscription('INFORMATION', -0.438, 9.862, 1.374, 0.876, 0.091, pale);
  });
  for (const y of [1.2, 6.903, 11.453]) emitter(v(0, y, 3.58), 8.29, 33, 0xffebc6, 2);
}

export function entrance() {
  const end = 7.763,
    left = 6.11;
  for (const s of pair) {
    B(s * width, 0, 0.026, s < 0 ? -left : end, 0.332, 10.66, queenston);
    courses(s < 0 ? -left : width, s < 0 ? -width : end, 0.047, 10.468, 0, s + 7614);
    banner(s * 4.061);
  }
  B(-width, 0, lintel, width, 0.36, 10.66, queenston);
  courses(-width, width, lintel, 10.468, 0, 3715);
  coping(-left, end, 10.66);
  coping(-left, -5.472, 9.161);
  coping(5.472, end, 9.161);
  // The two short parapets sit above the low roof and behind the stone surround.
  B(-left, 0.33, 9.03, end, 8.767, 10.56, queenston);
  B(-left, 0.125, 10.56, end, 8.768, 10.67, lead);
  B(-5.998, -0.063, 2.163, -5.342, -0.009, 2.413, new M(0xad3428, 0.23));
  inscription('FIRE DEPARTMENT', -5.965, -0.079, 2.301, 0.571, 0.071, pale);
  inscription('CONNECTION', -5.891, -0.079, 2.206, 0.431, 0.069, pale);
  threshold();
  fourLeaves();
  lobby();
}
