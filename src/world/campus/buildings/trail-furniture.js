import { clearing } from '../landscape/queens/plan.js';
import { M } from '../../../engine/geometry/context.js';
import { Dice, emitter } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { put, Leaf, Grit, Paper, Wrap, Cap, Cup, Can } from './debris.js';
import { tri, polar, prototype } from './botany.js';
import { X, Y as _Y, Z } from '../../../simulation/campus/coordinates.js';
import { quad, B, pole, rod, PI, face } from '../core/geometry.js';
import { objects } from '../../../simulation/campus/trail-grade.js';
import { Tree } from '../landscape/grove.js';
import { hockey } from '../../../simulation/campus/site-levels.js';

// Campus furnishings. Local Y points away from the footway.
export function pathObject(tag, variant, fine) {
  let iron = new M(0x27282a, 0.286),
    black = new M(0x191918, 0.3),
    galv = new M(0x828480, 0.39),
    trim = new M(0x5e605c, 0.26),
    rock = new M(0xa69d90, 0.0216);
  let n = fine ? 12 : 6;
  if (tag == 17 || tag == 18) {
    let r = new Dice((913143 + ((tag * 400 + variant * 134731) >>> 0)) >>> 0);
    let count = tag == 17 ? 8 + variant : 4;
    for (let j = 0; j < (fine ? count : 2); j++) {
      let p = new V(r.sample(-0.44, 0.44), r.sample(-0.078, 0.078), 0);
      if (fine) {
        put(p.clone(), r.next(), j % 3 ? Leaf : Grit);
      } else {
        tri(p.sub(X.scale(0.025)), p.add(X.scale(0.025)), p.add(_Y.scale(0.013)).add(Z.scale(0.004)), new M(0x76583c));
      }
    }
    if (tag == 18) {
      let waste = [Paper, Wrap, Paper, Cap, Wrap, Cup, Paper, Can];
      if (fine) {
        put(new V(), r.next(), waste[variant]);
      } else {
        quad(
          X.scale(-0.04).sub(_Y.scale(0.042)),
          X.scale(0.04).sub(_Y.scale(0.042)),
          X.scale(0.048).add(_Y.scale(0.053)).add(Z.scale(0.023)),
          _Y.scale(0.052).sub(X.scale(0.043)),
          new M(variant % 2 ? 0x975340 : 0xaea491),
        );
      }
    }
  } else {
    if (tag == 19) {
      let rust = new M(0x48423d, 0.196),
        steel = new M(0x68655f, 0.318);
      if (variant == 0) {
        B(-0.341, -0.228, -0.017, 0.341, 0.228, 0.004, duplicate(iron));
        if (!fine) {
          return;
        }
        for (let s of [-1, 1]) {
          B(-0.339, s * 0.209 - 0.017, 0.001, 0.339, s * 0.209 + 0.017, 0.012, duplicate(rust));
          B(s * 0.322 - 0.017, -0.207, 0.001, s * 0.322 + 0.017, 0.207, 0.012, duplicate(rust));
          B(-0.313, s * 0.082 - 0.009, 0.002, 0.313, s * 0.082 + 0.009, 0.008, duplicate(steel));
        }
        for (let i = 0; i < 13; i++) {
          B(-0.301 + i * 0.048, -0.207, 0.003, -0.274 + i * 0.048, 0.207, 0.011, duplicate(rust));
        }
      } else {
        pole(0, 0, -0.037, 0.007, 0.212, duplicate(rust), fine ? 28 : 8);
        if (!fine) {
          return;
        }
        pole(0, 0, 0.006, 0.008, 0.191, duplicate(iron), 28);
        pole(0, 0, 0.006, 0.011, 0.174, duplicate(steel), 28);
        for (let k = -3; k <= 3; k++) {
          let r = 0.16 - 0.0111 * k * k;
          B(-r, 0.04 * k - 0.008, 0.01, r, 0.04 * k + 0.008, 0.014, duplicate(rust));
        }
      }
    } else {
      if (tag == 10) {
        pole(0, 0, -0.088, 0.104, 0.163, duplicate(iron), n);
        rod(new V(0, 0, 0.094), new V(0, 0, 3.831), 0.114, duplicate(black), n, 0.076);
        pole(0, 0, 3.764, 4.433, 0.113, new M(0xc3c5bc, 1.64), n);
        pole(0, 0, 4.433, 4.55, 0.121, duplicate(iron), n);
        if (fine) {
          for (let j = 0; j < 4; j++) {
            let a = j * PI * 0.5;
            pole(0.112 * Math.cos(a), 0.112 * Math.sin(a), 3.688, 4.451, 0.011, duplicate(black), 6);
            pole(0.139 * Math.cos(a), 0.139 * Math.sin(a), 0.102, 0.124, 0.012, duplicate(galv), 6);
          }
          for (let z of [0.48, 3.708, 4.112]) {
            pole(0, 0, z, z + 0.019, 0.124, duplicate(iron), n);
          }
          B(-0.06, -0.111, 0.238, 0.06, -0.09, 0.394, trim);
        }
      } else {
        if (tag == 16) {
          B(-0.281, -0.266, -0.09, 0.281, 0.266, 0.188, duplicate(rock));
          pole(0, 0, 0.161, 0.301, 0.182, duplicate(iron), n);
          rod(new V(0, 0, 0.273), new V(0, 0, 0.692), 0.124, duplicate(iron), n, 0.073);
          rod(new V(0, 0, 0.633), new V(0, 0, 2.992), 0.067, duplicate(black), n, 0.043);
          if (fine) {
            for (let z of [0.331, 0.605, 0.691, 1.282, 2.671, 2.751, 2.96]) {
              pole(0, 0, z, z + 0.043, 0.09, duplicate(iron), n);
            }
          }
          for (let s of [-1, 1]) {
            let apex = new V(s * 0.418, 0, 3.132);
            let prev = new V(0, 0, 2.93);
            for (let i = 1, m = fine ? 9 : 2; i <= m; ++i) {
              let f = i / m;
              let p = new V(s * 0.418 * f, 0, 2.93 - 0.241 * f + 0.445 * f * f);
              rod(prev.clone(), p.clone(), 0.037, duplicate(iron), 6);
              prev = p;
            }
            pole(apex.x, 0, 3.081, 3.238, 0.083, duplicate(iron), n);
            pole(apex.x, 0, 3.211, 3.253, 0.124, duplicate(black), 6);
            rod(apex.add(Z.scale(0.124)), apex.add(Z.scale(0.474)), 0.123, new M(0xd6d6bf, 1.46), 6, 0.207);
            pole(apex.x, 0, 3.593, 3.631, 0.229, duplicate(iron), 6);
            rod(apex.add(Z.scale(0.49)), apex.add(Z.scale(0.648)), 0.253, duplicate(iron), 6, 0.039);
            if (fine) {
              pole(apex.x, 0, 3.77, 3.84, 0.028, duplicate(black), 7);
              for (let j = 0; j < 6; j++) {
                let dir = polar(((j + 0.5) * PI) / 3);
                rod(
                  apex.add(dir.scale(0.118)).add(Z.scale(0.097)),
                  apex.add(dir.scale(0.212)).add(Z.scale(0.483)),
                  0.014,
                  duplicate(iron),
                  6,
                );
              }
            }
          }
        } else {
          if (tag == 11) {
            let timber = [0x69493a, 0x76533c, 0x634334, 0x735141, 0x614334, 0x815c40];
            B(-1.046, -0.48, -0.086, 1.046, 0.442, 0.076, new M(0xb2ada1, 0.0214));
            for (let x of [-0.684, 0.684]) {
              B(x - 0.094, -0.153, 0.077, x + 0.094, 0.174, 0.119, trim);
              B(x - 0.064, -0.067, 0.112, x + 0.064, 0.064, 0.454, duplicate(variant ? trim : galv));
              B(x - 0.074, -0.239, 0.405, x + 0.074, 0.251, 0.461, duplicate(iron));
              rod(new V(x, 0.192, 0.42), new V(x, 0.329, 0.916), 0.037, trim, 6);
              if (fine) {
                rod(new V(x, -0.165, 0.467), new V(x, -0.201, 0.697), 0.024, trim, 7);
                rod(new V(x, -0.201, 0.697), new V(x, 0.24, 0.697), 0.028, trim, 7);
              }
            }
            if (!fine) {
              B(-0.923, -0.23, 0.448, 0.923, 0.226, 0.505, new M(timber[variant]));
              face(new V(-0.923, 0.176, 0.568), X.scale(1.846), new V(0, 0.106, 0.32), new M(timber[variant]));
              return;
            }
            for (let i = 0; i < 6; i++) {
              let t = -0.248 + i * 0.0812,
                h = 0.461 + 0.00337 * (i - 3) * (i - 3);
              B(-0.931, t, h, 0.931, t + 0.071, h + 0.036, new M(timber[(i + variant) % 6], 0.0218));
              for (let x of [-0.684, 0.684]) {
                pole(x, t + 0.036, h + 0.034, h + 0.039, 0.008, trim, 6);
              }
            }
            for (let j = 0; j < 5; j++) {
              let z = 0.552 + j * 0.078,
                y = 0.153 + j * 0.025;
              B(-0.917, y, z, 0.917, y + 0.043, z + 0.068, new M(timber[(j * 5 + variant) % 6], 0.0218));
              for (let x of [-0.684, 0.684]) {
                rod(new V(x, y - 0.005, z + 0.033), new V(x, y + 0.029, z + 0.033), 0.008, duplicate(galv), 6);
              }
            }
          } else {
            if (tag == 12) {
              for (let x of [-0.338, 0.338]) {
                pole(x, 0, -0.041, 0.523, 0.028, duplicate(galv), 7);
                if (fine) {
                  pole(x, 0, 0, 0.037, 0.075, trim, 7);
                }
              }
              let count = fine ? 17 : 6;
              let at = (k) => {
                let a = (k * PI) / count;
                return new V(0.338 * Math.cos(a), 0, 0.523 + 0.318 * Math.sin(a));
              };
              for (let k = 0; k < count; k++) {
                rod(at(k), at(k + 1), 0.027, duplicate(galv), 6);
              }
              if (variant == 2) {
                rod(new V(-0.33, 0, 0.316), new V(0.33, 0, 0.316), 0.023, duplicate(galv), 6);
              }
            } else {
              if (tag == 13) {
                pole(0, 0, -0.051, 0.091, 0.287, duplicate(iron), n);
                rod(new V(0, 0, 0.091), new V(0, 0, 0.871), 0.247, duplicate(black), n, 0.338);
                pole(0, 0, 0.826, 0.905, 0.355, duplicate(iron), n);
                pole(0, 0, 0.904, 0.906, 0.276, new M(0x10100e), n);
                if (fine) {
                  for (let j = 0; j < 24; ++j) {
                    let w = polar((j * PI) / 12);
                    rod(
                      w.scale(0.25).add(Z.scale(0.092)),
                      w.scale(0.343).add(Z.scale(0.858)),
                      0.016,
                      duplicate(iron),
                      5,
                    );
                  }
                }
              } else {
                if (tag == 14) {
                  B(-0.14, -0.124, -0.019, 0.14, 0.14, 0.931, trim);
                  B(-0.178, -0.47, 0.762, 0.171, 0.122, 0.849, duplicate(galv));
                  pole(0, -0.276, 0.842, 0.864, 0.139, duplicate(iron), n);
                  pole(0.091, -0.36, 0.851, 0.921, 0.031, duplicate(galv), n);
                } else {
                  pole(0, 0, -0.041, 0.909, 0.078, duplicate(iron), n);
                  pole(0, 0, 0.751, 0.801, 0.08, new M(0xdbd9cc), n);
                }
              }
            }
          }
        }
      }
    }
  }
}

export function furniture(g) {
  let stock = Object.create(null);
  for (let o of objects) {
    let tag = Math.trunc(o.tag);
    if (tag < 10 || tag > 19) {
      continue;
    }
    // Mechanical Engineering has its own pair of lanterns with stone feet.
    // Leave the next street lamp beyond the building sign in place.
    if (tag === 10 && o.x > 655.5 && o.x < 656.9 && o.y > -311.5 && o.y < -310.5) continue;
    // The single-head lanterns on the law lawn are rebuilt with their
    // stone shoes and exact mapped positions in park-west/law-walk.
    if(tag===16&&((Math.abs(o.x-829.31)<.03&&Math.abs(o.y-340.85)<.03)||
      (Math.abs(o.x-829.58)<.03&&Math.abs(o.y-350.65)<.03)||
      (Math.abs(o.x-836.61)<.03&&Math.abs(o.y-351.03)<.03)))continue;
    // Cast-iron seats and lanterns follow the rebuilt plazas.
    if (clearing(o.x, o.y, 1) && (tag === 10 || tag === 11 || tag >= 16)) continue;
    // Replace the generic wood benches, hoop, bin and double lamps on
    // this walk only. Keep the two lanterns on the law landing.
    if (o.x > 775 && o.x < 808 && o.y > 276 && o.y < 610 &&
        [11, 12, 13, 16].includes(tag) && !(tag === 16 && o.x > 800 && o.y < 350)) continue;
    // Discard only old path-edge litter over the replaced paving.
    if ((tag === 17 || tag === 18) && hockey(o.x, o.y)) continue;
    if (tag == 10) {
      emitter(new V(o.x, o.y, o.z + 4.097), 13.4, 36, 0xffd49b, 4);
    }
    if (tag == 16) {
      emitter(new V(o.x, o.y, o.z + 3.429), 11.2, 32, 0xffd198, 4);
    }
    let varValue = tag == 11 || tag == 12 || tag >= 17 ? Math.trunc(o.k) : 0;
    let key = tag * 10 + varValue;
    if (!Object.hasOwn(stock, key)) {
      stock[key] = prototype(g, (fine) => {
        pathObject(tag, varValue, fine);
      });
    }
    g.placements.push(
      new Tree(stock[key], new V(o.x, o.y, o.z), o.yaw, tag == 17 ? o.w : 1, 1, tag == 16 ? 34 : tag >= 17 ? 13 : 21, tag < 17),
    );
  }
}
