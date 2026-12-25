import { garageBays } from './garage-bay.js';
import { group, M } from '../../../engine/geometry/context.js';
import { Variation, faded } from './shopfit.js';
import { Pipe as _Pipe } from '../streets/gift-mast.js';
import { V, clamp, copyRows, duplicate } from '../../../engine/geometry/math.js';
import { quad, PI, rod, face, ring, B, pole, iron, steel, box } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { strap, bills } from '../streets/dundas-masts.js';
import { brick, concrete as _concrete, section, chinatownCanopy, wares } from './china-blocks.js';
import { paper as _paper, Panel, teaCard } from './china-signs.js';
import { rainpipe } from './china-return.js';
import { glazing } from './interiors.js';
import { grate } from '../streets/china-street.js';

// The scanned concrete stem runs 104–118 mm from the centreline, except
// for a lifted chip at 1.5 m. Follow the same azimuth convention as Pipe.
// Each surviving sheet has its own edge, fold and printed paper core.
export function handbills() {
  group('Dundas / layers of paper, staples, curled edges and mast clips');
  let r = new Variation(164.128);
  let p = new _Pipe(new V(68.8, 1.54, 0), 0.1152);
  new _Pipe(p.p.clone(), 0.1092).weather(r, 485, true);
  let sheet = (centre, z, width, height, lift, rgb, lean) => {
    let n = 35;
    let last = Array.from({ length: 6 }, () => new V());
    let fray = 0;
    for (let i = 0; i <= n; i++) {
      let t = i / n,
        s = centre + (t - 0.5) * width;
      fray = clamp(fray * 0.76 + r.sample(-0.14, 0.13), -0.16, 0.23);
      let b = z + height * (0.13 + fray + r.sample(-0.054, 0.054)) + lean * t;
      let h = z + height * (0.912 - 0.56 * fray + r.sample(-0.068, 0.071)) + lean * t;
      let peel = lift + 0.012 * Math.pow(t, 11) + 0.0011 * Math.cos(t * 24);
      let row = [
        p.at(s, b + 0.002, peel - 0.004),
        p.at(s, b, peel),
        p.at(s, b + 0.003, peel),
        p.at(s, h - 0.0027, lift),
        p.at(s, h, lift),
        p.at(s, h - 0.002, lift - 0.003),
      ];
      for (let j = 0; j < 5; j++) {
        if (i) {
          let tone = j == 2 ? faded(rgb, r.sample(0.91, 1.07)) : j == 0 || j == 4 ? 0x574839 : 0xc4b29b;
          quad(last[j].clone(), row[j].clone(), row[j + 1].clone(), last[j + 1].clone(), new M(tone, 0.042));
        }
      }
      copyRows(row, 6, last);
    }
  };
  sheet(-0.069, 0.646, 0.332, 0.449, 0.003, 0x756457, -0.073);
  sheet(-0.117, 0.809, 0.376, 0.391, 0.005, 0xb7aea1, 0.057);
  sheet(-0.074, 1.035, 0.409, 0.657, 0.007, 0x342834, -0.048);
  sheet(-0.098, 1.225, 0.302, 0.371, 0.009, 0x1e1d25, 0.035);
  sheet(-0.159, 1.453, 0.174, 0.204, 0.011, 0x78394c, -0.026);
  sheet(-0.127, 1.856, 0.224, 0.14, 0.003, 0xccbbae, 0.074);
  sheet(0.216, 1.206, 0.16, 0.386, 0.002, 0x644947, 0.022);
  for (let j = 0; j < 37; j++) {
    let a = j * ((2 * PI) / 37);
    let pt = (theta, len) => {
      return p.at(-0.112 + 0.066 * len * Math.cos(theta), 1.426 + 0.061 * len * Math.sin(theta), 0.0126);
    };
    let end = r.sample(0.76, 1.18);
    if (j % 8 != 0) {
      quad(pt(a, 0.336), pt(a, end), pt(a + 0.117, end), pt(a + 0.111, 0.27), new M(j % 3 ? 0xbd607d : 0x885168));
    }
  }
  for (let i = 0; i < 149; i++) {
    let y = r.sample(0.611, 1.748),
      u = r.sample(-0.241, 0.077);
    let colour = [0x967d6c, 0x7c665a, 0xd4cabb, 0x513a40, 0x42323d, 0x9a6771, 0xd2a58d][i % 7];
    p.scrap(
      r,
      u,
      y,
      r.sample(0.005, 0.064),
      r.sample(0.002, 0.018),
      colour,
      y > 1.083 && y < 1.638 ? r.sample(0.0106, 0.0137) : r.sample(0.001, 0.004),
    );
  }
  for (let i = 0; i < 23; i++) {
    let z = i % 2 ? r.sample(0.994, 1.18) : r.sample(1.736, 2.1);
    let a = r.sample(-0.255, 0.12),
      d = z < 1.2 ? 0.012 : 0.007;
    let l = p.at(a, z, d),
      h = p.at(a + 0.015, z + r.sample(-0.004, 0.004), d);
    let zinc = new M(i % 3 ? 0x79645a : 0xa7a199, 0.47);
    rod(l.clone(), h.clone(), 0.0016, duplicate(zinc), 5);
    rod(p.at(a, z, -0.005), l.clone(), 0.0015, duplicate(zinc), 5);
    rod(p.at(a + 0.015, h.z, -0.005), h.clone(), 0.0015, duplicate(zinc), 5);
  }
  for (let z of [0.49, 1.76, 2.31]) {
    let anchor = p.at(-0.088, z + 0.026, 0.01),
      t = new V(-0.693, -0.721),
      n = t.cross(Z);
    face(anchor.sub(t.scale(0.021)).sub(Z.scale(0.017)), t.scale(0.042), Z.scale(0.034), new M(0x615246, 0.27));
    rod(anchor.sub(n.scale(0.009)), anchor.add(n.scale(0.009)), 0.011, new M(0x82766d, 0.39), 6);
    for (let off of [0.003, 0.049]) {
      ring(p.p.add(Z.scale(z + off)), X.clone(), Y.clone(), 0.1207, 0.0024, new M(0x5f5651, 0.37), 25);
    }
  }
  for (let x of [26.7, 44.6, 68.8, 86.4, 140.5, 170, 198]) {
    for (let y of [-12.54, 1.54]) {
      if (y > 0 && x < 150) {
        continue;
      }
      let post = new _Pipe(new V(x, y, 0), 0.1085);
      post.weather(r, 94, false);
      for (let z of [0.49, 1.76, 2.31]) {
        strap(post, z + 0.011, 0.021, new M(0x847b6c, 0.39));
      }
      bills(
        post,
        r,
        y > 0 ? -0.089 : 0.107,
        r.sample(0.896, 1.284),
        0.164,
        0.271,
        x == 170 ? 0x802328 : 0xc8b99c,
        x == 170 ? 2 : Math.trunc(x) % 2,
      );
      for (let i = 0; i < 12; i++) {
        post.scrap(
          r,
          r.sample(-0.26, 0.24),
          r.sample(0.67, 1.684),
          r.sample(0.015, 0.11),
          r.sample(0.015, 0.092),
          i % 3 ? 0x8f8174 : 0xb6af9e,
          0.0047,
        );
      }
    }
  }
}

export function garage() {
  group('Dundas / garage ticket machines, conduits and west return');
  garageBays();
  let steelwork = new M(0x48423f, 0.41),
    zinc = new M(0x867c73, 0.36);
  B(88.716, -31.61, 9.378, 89.07, -16.572, 9.566, duplicate(steelwork));
  B(88.763, -31.61, 6.841, 89.05, -16.57, 6.948, duplicate(steelwork));
  for (let y of [-18.254, -22.478, -26.697, -30.845]) {
    pole(88.795, y, 3.186, 9.378, 0.053, duplicate(steelwork), 9);
    for (let z = 3.626; z < 9.28; z += 1.245) {
      B(88.77, y - 0.106, z, 89.02, y + 0.106, z + 0.052, duplicate(zinc));
      pole(88.795, y, z - 0.009, z + 0.067, 0.061, duplicate(zinc), 9);
    }
  }
  for (let y of [-20.1, -24.5, -28.8]) {
    for (let u of [-0.449, 0, 0.449]) {
      B(88.728, y + u - 0.022, 4.298, 88.817, y + u + 0.022, 6.229, duplicate(steelwork));
    }
    for (let z of [4.295, 5.466, 6.172]) {
      B(88.718, y - 0.48, z, 88.824, y + 0.48, z + 0.049, duplicate(steelwork));
    }
    B(88.646, y - 0.623, 6.271, 89.031, y + 0.623, 6.392, brick(0x5d403c));
    B(88.691, y - 0.379, 7.326, 88.987, y + 0.379, 8.962, duplicate(steelwork));
    B(88.664, y - 0.326, 7.371, 88.693, y + 0.326, 8.914, new M(0x454750, 0.57));
    for (let i = 0; i < 6; i++) {
      B(88.634, y - 0.366, 7.401 + i * 0.091, 88.685, y + 0.366, 7.439 + i * 0.091, duplicate(zinc));
    }
  }
  for (let y of [-18.56, -22.51, -26.86]) {
    B(76.792, y - 0.132, 2.259, 88.341, y + 0.132, 2.475, duplicate(steelwork));
    for (let x of [79.52, 85.33]) {
      B(x - 0.91, y - 0.101, 2.207, x + 0.91, y + 0.107, 2.272, new M(0x776d61));
      B(x - 0.86, y - 0.072, 2.194, x + 0.86, y + 0.074, 2.212, new M(0xe8dec4, 1.72));
    }
  }
  for (let x of [78.083, 83.054]) {
    B(x - 0.274, -18.474, 0.154, x + 0.261, -18.024, 0.261, _concrete(0x908a7f));
    B(x - 0.203, -18.422, 0.245, x + 0.204, -18.091, 1.271, new M(0xc79235));
    B(x - 0.227, -18.479, 1.267, x + 0.228, -18.051, 1.394, new M(iron));
    B(x - 0.157, -18.102, 0.601, x + 0.146, -18.062, 1.211, duplicate(steelwork));
    B(x - 0.128, -18.069, 1.026, x + 0.12, -18.051, 1.153, new M(0x7eb5ac, 1.84));
    for (let k = 0; k < 3; k++) {
      B(x - 0.106, -18.064, 0.954 - k * 0.108, x + 0.092, -18.018, 0.975 - k * 0.108, new M(0x201f22));
    }
  }
  for (let x of [79.52, 85.33]) {
    let d = x > 82 ? 1 : -1;
    rod(new V(x + 1.91 * d, -15.276, 2.759), new V(x + 1.91 * d, -15.29, 2.759), 0.218, new M(0xb1242c), 24);
    if (d > 0) {
      B(x + 1.754, -15.262, 2.716, x + 2.07, -15.276, 2.796, new M(_paper));
    } else {
      new Panel(new V(x - 1.91, -15.273, 2.759), X.scale(-0.32), Z.scale(0.31)).print(
        'P',
        0.5,
        0.5,
        0.53,
        0.72,
        new M(_paper),
      );
    }
  }
}

export function outerBays() {
  group('Dundas / western shops, window shelves and sill assemblies');
  let r = new Variation(771.52);
  // Dragon City and the three north-west bank parcels have their own interiors.
  {
    const side=1;
    for (let j = 3; j < 6; j++) {
      let left = -33.5 - 8.5 * j,
        y = side > 0 ? 5 : -16.6;
      let style = (j * 3 + side + 6) % 5;
      section(new V(side > 0 ? left : left + 8.5, y, 0), new V(side > 0 ? left + 8.5 : left, y, 0), (w) => {
        let stain = new M([0x665044, 0x434b52, 0x81423e, 0x884728, 0x2f483e][style], 0.21);
        let door = side > 0 ? w * 0.63 : w * 0.65;
        if (j || side < 0) {
          B(0.053, -0.345, 3.192, w - 0.057, -0.287, 4.162, duplicate(stain));
          for (let z of [3.228, 4.093]) {
            B(0.016, -0.405, z, w - 0.012, -0.297, z + 0.044, new M(0xc8b991, 0.38));
          }
          for (let i = 0; i < 9; i++) {
            let x = 0.189 + i * 0.91;
            B(x, -0.377, 3.362, x + 0.833, -0.343, 4.004, new M(0x3c3733, 0.37));
            B(x + 0.048, -0.389, 3.398, x + 0.783, -0.372, 3.97, duplicate(stain));
            if ((i + style) % 3 == 2) {
              for (let l = 0; l < 5; l++) {
                B(x + 0.121 + l * 0.137, -0.413, 3.475, x + 0.156 + l * 0.137, -0.378, 3.914, new M(0x9e845e));
              }
            }
          }
        }
        for (let x of [0.16, w - 0.16]) {
          rainpipe(x, 6.81);
        }
        for (let x of [0.59, w - 0.61, door]) {
          B(x - 0.186, -0.538, 2.96, x + 0.167, -0.012, 3.073, new M(0x3f3a34));
          B(x - 0.152, -0.498, 2.937, x + 0.13, -0.297, 2.96, new M(0xe6c083, 1.72));
        }
        if (style % 2) {
          chinatownCanopy(0.37, w - 0.334, 3.137, 1.372, stain.col | 0);
        } else {
          B(0.282, -1.213, 3.114, w - 0.278, 0.017, 3.182, duplicate(stain));
        }
        for (let x of [door - 0.792, door + 0.79]) {
          B(x - 0.034, -0.049, 0.165, x + 0.037, 0.732, 2.921, new M(0x524744));
          for (let z of [0.241, 2.697]) {
            B(x - 0.049, -0.083, z, x + 0.046, -0.036, z + 0.16, new M(0xa29079));
          }
        }
        for (let u of [0.366, door + 1.09]) {
          let end = u < 1 ? door - 1.09 : w - 0.362;
          B(u, -0.089, 0.513, end, 0.162, 0.623, _concrete(0x85756a));
          for (let z of [0.803, 1.176, 1.582, 1.975]) {
            B(u, 0.141, z, end, 0.446, z + 0.031, new M(0x624935));
            B(u, 0.102, z - 0.016, end, 0.156, z + 0.009, new M(0xe8d7ad, 1.51));
            for (let x = u + 0.019; x < end - 0.165; x += 0.169) {
              let top = z + r.sample(0.175, 0.323);
              let color = [0xa78348, 0x74413a, 0xc6c2a9, 0x3d5256, 0x936354, 0x686754][Math.trunc(r.sample(0, 5.99))];
              B(x, 0.189, z + 0.032, x + 0.126, 0.384, top, new M(color));
              B(x + 0.019, 0.182, z + 0.087, x + 0.106, 0.19, top - 0.031, new M(0xddd3ac));
            }
          }
        }
      });
    }
  }
}

// The outer two blocks and the tea shop were originally viewed only
// from Dundas. Dress their exposed party walls on the same footprints.
export function returns() {
  group('Dundas / Spadina corner returns and Huron west wall');
  class Gable {
    constructor(x = 0, start = 0, end = 0, h = 0, family = 0) {
      this.x = x;
      this.start = start;
      this.end = end;
      this.h = h;
      this.family = family;
    }
  }
  for (let g of [
    new Gable(213.5, 5, 23, 8.78, 2),
    new Gable(213.5, -34.6, -16.6, 9.91, 3),
    new Gable(143.15, 4.34, 22.34, 7.64, 4),
  ]) {
    let k = g.family;
    let frame = new M(k == 4 ? 0x254236 : 0x474039, 0.31);
    let lintel = _concrete(k % 2 ? 0x98887c : 0xb3a386);
    section(new V(g.x, g.start, 0), new V(g.x, g.end, 0), (w) => {
      B(
        0.03,
        -0.086,
        0.123,
        w - 0.026,
        0.006,
        g.h - 0.044,
        brick([0xac7853, 0x885245, 0x785548, 0x8b6d58, 0x815445][k]),
      );
      for (let z of [0.197, 2.974, 3.916, g.h - 0.148]) {
        B(0.013, -0.204, z, w - 0.009, -0.074, z + 0.128, z > g.h - 0.4 ? new M(0x4c413a) : duplicate(lintel));
      }
      for (let x of [0.168, 6.147, 12.046, 17.838]) {
        B(x - 0.083, -0.187, 0.15, x + 0.083, -0.051, g.h - 0.138, brick(k % 2 ? 0x71493b : 0x91604b));
      }
      for (let j = 0; j < 6; j++) {
        let x = 1.55 + j * 2.965;
        let shop = k == 4 || j < 3;
        let pane = new M((k + j) % 3 ? 0x2f373c : 0x4b5050, 0.37912 + 0.0001 * ((k + j) % 6));
        if (j == 3) {
          B(x - 0.719, -0.194, 0.153, x + 0.712, -0.062, 2.937, duplicate(frame));
          B(x - 0.59, -0.209, 0.226, x + 0.59, -0.189, 2.338, new M(0x594d46));
          B(x - 0.448, -0.222, 1.053, x + 0.448, -0.206, 2.196, duplicate(pane));
          for (let i = 0; i < 6; i++) {
            B(x - 0.458, -0.238, 0.358 + i * 0.077, x + 0.453, -0.202, 0.407 + i * 0.077, new M(steel));
          }
          pole(x - 0.454, -0.263, 0.867, 1.253, 0.022, new M(0x997b5d, 0.57), 7);
          for (let z of [0.886, 1.236]) {
            rod(new V(x - 0.454, -0.263, z), new V(x - 0.454, -0.19, z), 0.019, new M(0x867e76, 0.45), 6);
          }
          B(x - 0.85, -0.41, 0.112, x + 0.875, -0.112, 0.197, duplicate(lintel));
        } else {
          if (shop) {
            B(x - 1.219, -0.149, 0.466, x + 1.211, -0.061, 2.884, duplicate(frame));
            for (let i = -1; i < 2; i++) {
              let a = x + i * 0.764;
              if ((k == 4) && j < 3) {
                B(a - 0.341, -0.169, 0.593, a + 0.341, -0.146, 2.731, new M(0x2c2b29));
                for (let q = 0; q < 3; q++) {
                  let z = 0.729 + q * 0.406;
                  B(a - 0.335, -0.361, z, a + 0.333, -0.152, z + 0.033, new M(0x92683c));
                  B(a - 0.314, -0.357, z - 0.022, a + 0.308, -0.273, z + 0.003, new M(0xffdd93, 1.47));
                  wares(a - 0.294, -0.345, z + 0.036, 4, 0.154, q + i + 2);
                }
                face(new V(a - 0.355, -0.397, 0.542), X.scale(0.706), Z.scale(2.244), glazing());
                for (let u of [a - 0.398, a + 0.351]) {
                  B(u, -0.426, 0.524, u + 0.046, -0.15, 2.825, duplicate(frame));
                }
                for (let z of [0.492, 2.217, 2.756]) {
                  B(a - 0.354, -0.421, z, a + 0.354, -0.15, z + 0.071, duplicate(frame));
                }
                if (k == 4) {
                  for (let n = 0; n < 3; n++) {
                    teaCard(a - 0.333 + n * 0.219, -0.372, 1.877, 0.213, n + 1, j);
                  }
                }
              } else {
                B(a - 0.355, -0.164, 0.542, a + 0.351, -0.142, 2.786, duplicate(pane));
              }
              B(a - 0.361, -0.185, 2.217, a + 0.36, -0.154, 2.267, duplicate(frame));
            }
            B(
              x - 1.251,
              (k == 4) && j < 3 ? -0.463 : -0.248,
              0.42,
              x + 1.256,
              -0.118,
              0.524,
              duplicate(lintel),
            );
            if ((k + j) % 3 == 0 && (!(k == 4) || j >= 3)) {
              for (let i = 0; i < 8; i++) {
                B(x - 1.148, -0.179, 2.728 - i * 0.042, x + 1.16, -0.164, 2.743 - i * 0.042, new M(0x978b7a));
              }
            }
          } else {
            for (let i = 0; i < 13; i++) {
              B(
                x - 1.212,
                -0.2,
                0.237 + i * 0.189,
                x + 1.215,
                -0.085,
                0.413 + i * 0.189,
                new M(i % 2 ? 0x675e53 : 0x6e645b, 0.22),
              );
            }
          }
        }
        let stories = g.h > 8.4 ? 2 : 1;
        for (let t = 0; t < stories; t++) {
          let z = 4.463 + t * 2.356,
            top = z + (stories == 1 ? 2.026 : 1.617);
          B(x - 0.794, -0.167, z, x + 0.794, -0.062, top, duplicate(frame));
          for (let s of [-0.358, 0.358]) {
            B(x + s - 0.325, -0.179, z + 0.071, x + s + 0.329, -0.156, top - 0.075, duplicate(pane));
          }
          face(new V(x-.731,-.194,z+.066),X.scale(1.462),Z.scale(top-z-.142),glazing(-7));
          B(x - 0.726, -0.206, top - 0.514, x + 0.727, -0.171, top - 0.455, duplicate(frame));
          B(x - 0.91, -0.296, z - 0.137, x + 0.911, -0.051, z + 0.019, duplicate(lintel));
          B(x - 0.853, -0.207, top, x + 0.849, -0.061, top + 0.135, brick(0x663627));
          if ((k + 2 * j + t) % 4 == 1) {
            B(x - 0.64, -0.47, z + 0.017, x - 0.021, -0.172, z + 0.417, new M(0xb0a89a));
            for (let i = 0; i < 6; i++) {
              B(x - 0.61, -0.503, z + 0.057 + i * 0.05, x - 0.062, -0.462, z + 0.079 + i * 0.05, new M(iron));
            }
            for (let u of [x - 0.562, x - 0.126]) {
              rod(new V(u, -0.435, z), new V(u, -0.096, z - 0.465), 0.023, duplicate(frame), 5);
            }
          }
        }
      }
      for (let x of [6.431, 12.321]) {
        pole(x, -0.264, 0.256, g.h, 0.061, duplicate(frame), 10);
        for (let z = 0.366; z < g.h; z += 1.411) {
          B(x - 0.109, -0.32, z, x + 0.109, -0.07, z + 0.056, new M(0x81766c, 0.44));
        }
      }
      B(0.064, -0.257, 3.124, w - 0.059, -0.087, 3.892, duplicate(frame));
      if (k == 4) {
        let p = new Panel(new V(w * 0.5, -0.258, 3.499), X.scale(w - 0.238), Z.scale(0.718));
        p.print('TEN REN’S TEA', 0.513, 0.498, 0.271, 0.61, new M(_paper), 0.008, 0.031);
        p.print('天 仁 茗 茶', 0.823, 0.483, 0.171, 0.551, new M(_paper), 0.01, 0.027);
      }
      for (let u of [1.276, 5.336, 9.433, 13.828, 16.752]) {
        let a = new V(u, -0.112, 4.303),
          b = new V(u, -0.732, 4.153);
        rod(a.clone(), b.clone(), 0.026, new M(iron), 6);
        box(b.sub(new V(0.179, 0.071, 0.039)), b.add(new V(0.179, 0.071, 0.04)), duplicate(frame));
        box(b.sub(new V(0.141, 0.058, 0.051)), b.add(new V(0.141, 0.058, -0.036)), new M(0xf6daaf, 1.81));
      }
    });
  }
}

// Drainage shells, tree pots and benches share the edges of the existing
// plaza. The centre line remains clear all the way up the Huron leg.
export function plazaFit() {
  group('Huron / red column socket, curb, planters and bench fittings');
  let fastener = new M(0x78675e, 0.58),
    redEnamel = new M(0xa21d32, 0.33);
  let base = new V(161.124, 7.376, 0.274);
  ring(base.clone(), X.clone(), Y.clone(), 0.296, 0.018, duplicate(redEnamel), 26);
  for (let i = 0; i < 12; i++) {
    let p = base.add(new V(0.312 * Math.cos((i * PI) / 6), 0.312 * Math.sin((i * PI) / 6), 0));
    pole(p.x, p.y, 0.254, 0.291, 0.021, duplicate(fastener), 6);
  }
  for (let y of [11.125, 13.82, 17.96, 22.68]) {
    for (let t of [0.151, 1.961]) {
      for (let i = 0; i < 8; i++) {
        let x = 158.407 + i * 0.209;
        pole(x, y + t, 0.699, 0.703, 0.012, duplicate(fastener), 6);
      }
    }
    for (let t of [0.24, 1.879]) {
      let b = y + t;
      rod(new V(158.437, b, 0.688), new V(158.437, b, 0.869), 0.022, duplicate(fastener), 7);
      rod(new V(158.437, b, 0.869), new V(158.992, b, 0.869), 0.023, duplicate(fastener), 7);
      rod(new V(158.992, b, 0.869), new V(158.992, b, 0.687), 0.022, duplicate(fastener), 7);
    }
  }
  let r = new Variation(165.77);
  for (let x of [146, 160.5]) {
    let side = x == 146 ? -1 : 1;
    for (let j = 0; j < 43; j++) {
      let y = 9.11 + j * 1.874;
      if (y > 28.41) {
        B(x, y, 0.011, x + 0.183 * side, y + 1.857, 0.136, _concrete(0xa39b8b));
      }
      for (let i = 0; i < (side < 0 ? 1 : 2); i++) {
        let t = x + side * (0.197 + 1.527 * i);
        B(t, y, 0.023, t + side * 1.51, y + 1.856, 0.149, _concrete(faded(0xb2ab9f, r.sample(0.92, 1.04))));
      }
    }
    for (let y of [25.06, 31.81, 44.448, 57.55, 69.187]) {
      let a = x + 0.947 * side;
      B(a - 0.438, y - 0.457, 0.139, a + 0.438, y + 0.457, 0.644, _concrete(0x827970));
      B(a - 0.474, y - 0.491, 0.593, a + 0.474, y + 0.491, 0.667, _concrete(0xb0a295));
      B(a - 0.401, y - 0.422, 0.664, a + 0.401, y + 0.422, 0.68, new M(0x493629));
      pole(a, y, 0.661, 2.413, 0.046, new M(0x5a4436), 7);
      for (let i = 0; i < 15; i++) {
        let t = i * 2.399,
          z = r.sample(1.714, 2.593);
        let shoot = new V(a, y, z)
          .add(new V(Math.cos(t), Math.sin(t), 0).scale(r.sample(0.246, 0.681)))
          .add(Z.scale(0.329));
        rod(new V(a, y, z - 0.182), shoot.clone(), 0.016, new M(0x594630), 5, 0.006);
        for (let k = 0; k < 27; k++) {
          let f = k * 2.397,
            w = r.sample(0.066, 0.117);
          let u = new V(Math.cos(f), Math.sin(f), 0),
            p = shoot.add(u.scale(Math.sqrt(k) * 0.047)).add(Z.scale(r.sample(-0.104, 0.227)));
          let tip = p.add(u.scale(w * 1.71)).add(Z.scale(r.sample(-0.1, 0.116))),
            across = Z.cross(u).scale(w * 0.421),
            mid = p.add(tip).scale(0.5);
          let leaf = new M(faded(i % 2 ? 0x63823b : 0x42562a, r.sample(0.81, 1.32)), -0.76);
          quad(p.clone(), mid.sub(across), tip.clone(), mid.add(across), duplicate(leaf));
          quad(p.clone(), mid.add(across), tip.clone(), mid.sub(across), duplicate(leaf));
        }
      }
    }
  }
  for (let j = 0; j < 18; j++) {
    for (let i = 0; i < 6; i++) {
      let y = 28.364 + 1.114 * j,
        x = 146.227 + 2.374 * i;
      B(x, y, -0.003, x + 2.361, y + 1.097, 0.119, _concrete(faded(0x847970, r.sample(0.94, 1.056))));
    }
  }
  for (let y of [10.316, 16.774, 21.109, 27.441]) {
    grate(146.724, y, 0.122);
  }
  for (let x of [146, 160.5]) {
    for (let y of [18, 40, 62]) {
      pole(x, y, 0.126, 0.245, 0.257, duplicate(fastener), 12);
      for (let z of [0.643, 1.37, 1.556, 2.69, 7.41]) {
        pole(x, y, z, z + 0.042, z < 0.7 ? 0.219 : 0.121, new M(0x655f55, 0.37), 12);
      }
      for (let s of [-1, 1]) {
        let a = new V(x, y, 7.46),
          b = new V(x + s * 1.69, y, 7.98);
        rod(a.add(Z.scale(0.455)), b.sub(X.scale(s * 0.305)), 0.018, new M(iron), 6);
        pole(b.x, b.y, 7.773, 7.863, 0.144, new M(0xffe6ad, 1.573), 12);
        pole(b.x, b.y, 7.861, 7.913, 0.189, new M(0x4c4740, 0.33), 12);
      }
      for (let j = 0; j < 6; j++) {
        let angle = (j * PI) / 3;
        pole(x + 0.218 * Math.cos(angle), y + 0.218 * Math.sin(angle), 0.238, 0.275, 0.021, new M(0x686052, 0.41), 6);
      }
    }
  }
  for (let x of [161.5, -22]) {
    for (let y of [1.54, -12.54]) {
      let green = new M(0x34463e, 0.29);
      pole(x, y, 0.143, 0.204, 0.252, duplicate(green), 14);
      for (let z of [0.524, 0.61, 1.439, 2.344, 3.328]) {
        pole(x, y, z, z + 0.032, z < 0.535 ? 0.218 : 0.145, duplicate(green), 12);
      }
      let pin = new V(x - 0.134, y, 1.069);
      box(pin.sub(new V(0.019, 0.091, 0.213)), pin.add(new V(0.026, 0.09, 0.178)), duplicate(green));
      box(pin.sub(new V(0.031, 0.076, 0.193)), pin.add(new V(0.02, 0.076, 0.162)), new M(0xdca826, 0.23));
      rod(pin.sub(X.scale(0.032)), pin.sub(X.scale(0.051)), 0.061, new M(0x37312a, 0.31), 13);
      rod(pin.sub(X.scale(0.053)), pin.sub(X.scale(0.062)), 0.046, new M(0x807264, 0.49), 11);
      for (let t of [-0.156, 0.134]) {
        rod(
          pin.sub(X.scale(0.031)).add(Z.scale(t)),
          pin.sub(X.scale(0.04)).add(Z.scale(t)),
          0.008,
          duplicate(fastener),
          6,
        );
      }
    }
  }
}

export function finishBuild() {
  handbills();
  garage();
  outerBays();
  returns();
  plazaFit();
}
