import { throat } from '../flues.js';
import {
  X,
  Y,
  Z,
  B,
  v,
  quad,
  face,
  rod,
  pole,
  place,
  chain,
  turn,
  arch,
  ash,
  bed,
  dark,
  cut,
  grey,
  slate,
  lead,
  copper,
  patina,
  light,
  sides,
  tau,
  stonework,
  gableBeds,
  cusps,
  M,
  windowBay,
  opening,
} from './stone.js';
import { roofSlate } from '../../../../engine/materials/masonry.js';
import { tri } from '../botany.js';

const verdigris = new M(0x61aa9c, 0.49);
const blueSlate = new M(0x303841, roofSlate);
const soot = new M(0x1c2023, 0.14);

// Four spreading lobes with returned tips on the Hoskin silhouette.
function fleuron(x, y, z, r, m) {
  turn(x, y, z - r * 1.86, z - r * 0.46, r * 0.47, r * 0.338, m);
  turn(x, y, z - r * 0.54, z - r * 0.32, r * 0.52, r * 0.62, m);
  for (let j = 0; j < 4; j++) {
    const a = j * tau / 4;
    const p = (u, h) => v(x + r * u * Math.cos(a), y + r * u * Math.sin(a), z + r * h);
    rod(p(0, -0.39), p(0.86, -0.08), 0.26 * r, m, 6, 0.38 * r);
    rod(p(0.86, -0.08), p(0.82, 0.29), 0.38 * r, m, 6, 0.246 * r);
    rod(p(0.82, 0.29), p(0.53, 0.39), 0.254 * r, m, 6, 0.16 * r);
  }
  turn(x, y, z - r * 0.31, z + r * 0.51, r * 0.37, r * 0.56, m);
  turn(x, y, z + r * 0.51, z + r, r * 0.56, r * 0.181, m);
}

export function pinnacle(x, y, z, h, m = bed) {
  turn(x, y, z - 0.12, z + h * 0.19, h * 0.088, h * 0.073, m);
  turn(x, y, z + h * 0.17, z + h, h * 0.077, h * 0.009, m);
  for (let i = 1; i <= 5; i++) {
    const r = (1 - i * 0.133) * h * 0.104,
      q = z + i * h * 0.16;
    turn(x, y, q, q + h * 0.051, r, r * 0.76, i % 2 ? m : ash, 6);
  }
  turn(x, y, z + h * 0.96, z + h * 1.05, 0.055, 0.092, m);
  turn(x, y, z + h * 1.05, z + h * 1.12, 0.092, 0.018, m);
  if (h > 2.1) {
    fleuron(x, y, z + h * 1.094, 0.214, m);
    for (let i = 1; i <= 5; i++) {
      const a = z + h * i * 0.16, r = (1 - i * 0.133) * h * 0.092;
      for (let j = 0; j < 4; j++) {
        const u = v(Math.cos(j * tau / 4), Math.sin(j * tau / 4));
        rod(v(x, y, a).add(u.scale(r)), v(x, y, a + 0.099).add(u.scale(r + 0.078)), 0.046, m, 5, 0.032);
      }
    }
  }
}

// Three octagonal lanterns. Dark masonry rises through the ridge on the
// centre axis. Copper covers the side drums all the way down to the slates.
export function lantern(x, y, top, R, main) {
  const foot = top - 7.8,
    paint = main ? dark : patina;
  turn(x, y, 13.1, foot + 2.57, R, R, main ? dark : copper);
  if (main) {
    for (let j = 0; j < 8; j++) {
      const t = (j + 0.5) * tau/8, u = v(-Math.sin(t), Math.cos(t));
      place(v(x,y).add(u.cross(Z).scale(R*0.924)), u, () => {
        const w = R * 0.382;
        stonework(-w,w,18.57,foot+0.035,421+j,[],true,0.12);
        B(-w,-0.113,foot-0.074,w,0.064,foot+0.086,bed);
        for (const s of sides) {
          B(0.071*s,-0.077,19.35,0.398*s,-0.014,foot-0.244,dark);
          arch(s*0.238,-0.104,foot-0.543,0.148,0.248,0.037,0.107,bed,9,0.41);
        }
      });
    }
  }
  turn(x, y, foot + 2.53, foot + 4.86, 0.933 * R, 0.933 * R, soot);
  for (const [z, r, h] of [
    [0.04, 1.023, 0.126],
    [2.373, 1.076, 0.226],
    [2.664, 1.011, 0.122],
    [4.693, 1.04, 0.15],
    [4.914, 1.09, 0.144],
  ])
    turn(x, y, foot + z, foot + z + h, r * R, r * R, main && z < 4 ? bed : copper);
  for (let j = 0; j < 8; j++) {
    const u = v(Math.cos((j * tau) / 8), Math.sin((j * tau) / 8)),
      c = v(x, y).add(u.scale(R * 0.998));
    const a = ((j + 0.5) * tau) / 8,
      t = v(-Math.sin(a), Math.cos(a));
    place(v(x, y).add(t.cross(Z).scale(R * 0.918)), t, () => {
      const l = R * 0.283;
      for (const s of sides) {
        B(s * l - 0.062, -0.053, foot + 2.67, s * l + 0.062, 0.186, foot + 4.37, copper);
        B(s * l - 0.041, -0.087, foot + 0.31, s * l + 0.041, 0.012, foot + 2.446, paint);
      }
      for (let k = 0; k < 9; k++)
        B(-l, -0.012, foot + 2.819 + k * 0.147, l, 0.087, foot + 2.867 + k * 0.147, patina);
      arch(0, -0.079, foot + 4.232, l, 0.414, 0.081, 0.227, copper, 10, 0.44);
      if (main) {
        // The rain-washed drum is dark ashlar with recessed niches below
        // the open louvers. Narrow pairs of ribs rest on a sloping ledge.
        stonework(-R * 0.382,R * 0.382,foot+0.128,foot+2.36,783+j,[],true,0.136);
        B(-0.186,-0.082,foot+0.47,0.186,0.071,foot+1.966,soot);
        B(-0.25,-0.148,foot+0.351,0.25,0.093,foot+0.479,bed);
        for (const s of sides) {
          B(0.173*s,-0.106,foot+0.482,0.228*s,0.083,foot+1.961,dark);
          B(0.037*s,-0.112,foot+0.542,0.109*s,-0.079,foot+1.911,bed);
        }
        arch(0,-0.121,foot+1.929,0.191,0.325,0.062,0.144,bed);
        cusps(0, -0.081, foot + 4.567, l * 0.842, patina);
        for (let k = 0; k < 9; k++) {
          const z = foot + 2.817 + k * 0.147;
          quad(v(-l, -0.075, z), v(l, -0.075, z), v(l, 0.088, z + 0.082), v(-l, 0.088, z + 0.082), copper);
          B(-l, -0.082, z - 0.031, l, -0.058, z, patina);
        }
        for (const side of sides) {
          const x = side * (l + 0.102);
          B(x - 0.044, -0.126, foot + 2.629, x + 0.044, 0.054, foot + 4.658, verdigris);
          for (let k = 0; k < 6; k++) {
            const z = foot + 0.423 + k * 0.309;
            B(x - 0.108, -0.056, z, x + 0.106, 0.032, z + 0.281, k % 3 === 0 ? bed : dark);
          }
        }

      }
    });
    pole(c.x, c.y, foot - 0.28, foot + 4.455, 0.146, paint, 7);
    if (main) {
      // The corner standards continue down over the grey octagonal
      // drum. Each has an ashlar plinth and a projecting copper collar.
      pole(c.x, c.y, 17.046, foot + 0.046, 0.161, dark, 7);
      for (const z of [foot - 1.341, foot + 0.041, foot + 2.371, foot + 4.037]) {
        turn(c.x, c.y, z, z + 0.134, 0.231, 0.193, bed);
        turn(c.x, c.y, z + 0.121, z + 0.201, 0.202, 0.155, paint);
      }
      for (const s of sides)
        rod(
          c.add(Z.scale(foot + 4.21)),
          c.add(t.scale(s * 0.193)).add(Z.scale(foot + 4.579)),
          0.053,
          bed,
          6,
          0.084,
        );
    }
    pinnacle(c.x, c.y, foot + 4.133, main ? 1.963 : 1.461, paint);
  }
  const profile = [
    [5.02, 1.017],
    [5.29, 1.006],
    [5.55, 0.978],
    [5.83, 0.913],
    [6.19, 0.801],
    [6.487, 0.659],
    [6.831, 0.452],
    [7.081, 0.218],
    [7.163, 0.113],
  ];
  // Raise the ogee above the copper louvres. From the south approach
  // its spring is foreshortened by the drum and the projecting eaves.
  if (main) {
    for(const pair of profile) pair[0] += (pair[0]-5.02)*0.506;
    top += 1.084;
  }
  for (let i = 1; i < profile.length; i++) {
    const [a, r] = profile[i - 1],
      [b, w] = profile[i];
    turn(x, y, foot + a, foot + b, r * R, w * R, copper);
    for (let j = 0; j < 8; j++) {
      const t = (tau * j) / 8,
        u = v(Math.cos(t), Math.sin(t));
      const p = v(x, y, foot + a).add(u.scale(r * R)),
        q = v(x, y, foot + b).add(u.scale(w * R));
      rod(p, q, 0.046, patina, 5);
      rod(q, q.add(u.scale(0.092)).add(Z.scale(0.099)), 0.081, patina, 5, 0.047);
    }
  }
  if (main) {
    // Folded copper bands and raised seams run across all eight curved hips.
    for (let i = 1; i < profile.length; i++) {
      const [a, r] = profile[i - 1];
      for (let j = 0; j < 8; j++) {
        const radial = (k) => v(x, y, foot + a + 0.023).add(v(Math.cos(tau*k/8), Math.sin(tau*k/8)).scale(r*R + 0.021));
        rod(radial(j), radial(j+1), 0.011, copper, 5);
      }
    }
    turn(x, y, top - 0.302, top + 0.377, 0.177, 0.126, copper);
    for(let i=0;i<3;i++){
      const h=top-0.13+0.18*i;
      turn(x,y,h,h+0.084,0.205,0.158,patina);
    }
    fleuron(x, y, top + 0.471, 0.242, copper);
  }
  turn(x, y, top - 0.73, top - 0.067, 0.181, 0.071, patina);
  turn(x, y, top - 0.58, top - 0.287, 0.257, 0.144, copper);
  rod(v(x - 0.177, y, top - 0.202), v(x + 0.177, y, top - 0.202), 0.048, patina);
}
export function turret(x, y, h, main) {
  const r = main ? 0.827 : 0.598,
    z = h - 6.14;
  turn(x, y, 0.09, z, r, r, grey);
  for (let j = 0; j < 8; j++) {
    const a = ((j + 0.5) * tau) / 8,
      axis = v(-Math.sin(a), Math.cos(a));
    place(v(x, y).add(axis.cross(Z).scale(r * 0.924)), axis, () => {
      stonework(-r * 0.383, r * 0.383, 0.16, z, 157 + j + Math.round(Math.abs(x)*531));
      if (main) {
        // The hood is built up from blackened voussoirs over buff
        // recessed cusps. Vertical joints line up with the octagon arris.
        for (let k=0; k<7; k++) {
          const h = z+0.174+k*0.328;
          B(-r*0.339,-0.012,h,r*0.339,0.032,h+0.314,k%3 ? dark : soot);
          if (k<2) B(-0.139,-0.018,h,0.139,0.061,h+0.316,bed);
        }
        for (const s of sides) {
          const u = r*0.264*s;
          for (let k=0; k<4; k++) {
            const h=z+0.474+0.418*k;
            B(u-0.05,-0.062,h,u+0.05,0.038,h+0.399,k%2?dark:bed);
          }
        }
        cusps(0,-0.048,z+2.469,0.195,bed);
      }
      B(-r * 0.336, 0.034, z + 0.23, r * 0.336, 0.081, z + 2.693, dark);
      arch(0, -0.021, z + 2.198, r * 0.259, 0.326, 0.05, 0.094, bed, 8, 0.45);
      B(-0.119, -0.023, z + 0.496, 0.119, 0.092, z + 2.349, bed);
      if (main) {
        arch(0, -0.078, z + 2.204, r * 0.268, 0.33, 0.035, 0.098, ash, 12, 0.34);
        for (const s of sides) {
          const u = s * r * 0.265;
          pole(u, -0.041, z + 0.54, z + 2.212, 0.043, dark, 6);
          for (let i = 0; i < 4; i++)
            turn(u, -0.041, z + 0.544 + i * 0.522, z + 0.581 + i * 0.522, 0.057, 0.049, bed, 6);
        }
        for (const h of [0.401, 0.521, 2.54])
          B(-0.229, -0.066, z + h, 0.229, 0.042, z + h + 0.069, dark);
      }
    });
    const u = v(Math.cos((j * tau) / 8), Math.sin((j * tau) / 8)),
      p = v(x, y).add(u.scale(r));
    pole(p.x, p.y, z + 0.071, z + 2.584, 0.061, bed, 5);
  }
  turn(x, y, z, z + 2.702, r * 0.928, r * 0.926, dark);
  for (const a of [0.313, 1.264, z - 1.901, z - 0.196, z + 0.083, z + 2.418, z + 2.669])
    turn(x, y, a, a + 0.116, r + 0.075, r + 0.057, a < 2 ? bed : dark);
  for (const [a, b, w, u] of [
    [2.704, 3.021, 1, 0.981],
    [3.021, 3.36, 0.981, 0.927],
    [3.36, 3.682, 0.927, 0.858],
    [3.682, 3.971, 0.858, 0.736],
    [3.971, 4.304, 0.736, 0.534],
    [4.304, 4.654, 0.534, 0.323],
    [4.654, 5.016, 0.323, 0.189],
  ]) {
    turn(x, y, z + a, z + b, r * w, r * u, blueSlate);
    turn(x, y, z + a, z + a + 0.042, r * w + 0.018, r * w + 0.018, lead);
    for (let j = 0; j < 8; j++) {
      const t = (j * tau) / 8,
        d = v(Math.cos(t), Math.sin(t));
      const p = v(x, y, z + a).add(d.scale(r * w)),
        q = v(x, y, z + b).add(d.scale(r * u));
      rod(p, q, 0.028, lead, 5);
      rod(p, p.add(d.scale(0.073)).add(Z.scale(0.1)), 0.038, lead, 5, 0.045);
    }
  }
  turn(x, y, h - 1.153, h - 0.683, r * 0.177, r * 0.128, dark);
  fleuron(x, y, h - 0.388, main ? 0.308 : 0.254, dark);
}

// Different openings on the street and quad sides, set into the gable.
function attic(r, z, top, garden) {
  const u = 2.191, h = z + (top - z) * (1 - u / r);
  const cuts = sides.map(s => garden
    ? opening(1.279 * s, 0.714, z, 16.314)
    : opening(1.023 * s, 0.633, z, 16.481, 2, 'lancet'));
  tri(v(-r, 0, z), v(-u, 0, z), v(-u, 0, h), ash);
  tri(v(u, 0, z), v(r, 0, z), v(u, 0, h), ash);
  tri(v(-u, 0, h), v(u, 0, h), v(0, 0, top), ash);
  stonework(-u, u, z, h, 621, cuts, false);
  gableBeds(r, z, top, cuts);
  for (const cut of cuts) windowBay(cut, garden ? 391 : 416, 0.662);
  if (garden) for (const s of sides) {
    rod(v(r*s, -0.053, z), v(0, -0.053, top), 0.165, dark, 6);
    rod(v(r*s, -0.077, z-0.21), v(0, -0.077, top-0.21), 0.075, bed, 6);
  }
}

export function gable(r, z, top, depth, main = false) {
  const peak = v(0, 0, top);
  const a = v(-r, 0, z),
    b = v(r, 0, z),
    t = Y.scale(depth);
  if (main) {
    attic(r, z, top, false);
    place(t, X.scale(-1), () => attic(r, z, top, true));
  } else {
    tri(a, b, peak, ash);
    gableBeds(r, z, top);
    tri(b.add(t), a.add(t), peak.add(t), grey);
  }
  for (const s of sides) {
    const low = v(s * r, 0, z);
    quad(low, peak, peak.add(t), low.add(t), slate);
    for (const [y, d, w, m] of [
      [-0.063, 0.038, 0.149, dark],
      [-0.109, -0.171, 0.064, ash],
      [-0.084, -0.561, 0.073, bed],
      [0.186, 0.073, 0.094, lead],
    ])
      rod(low.add(v(0, y, d)), peak.add(v(0, y, d)), w, m, 6);
    if (main) {
      const rake = (i, o, y = -0.114) => v(s * r * i / 11, y, top + (z - top) * i / 11 - o);
      // Each crocket is a folded leaf with a cut back and a central vein.
      for (let j = 0; j < 11; j++) {
        const p = (i, o, y) => rake(j+i, o, y);
        const a = p(0.016, 0.238), b = p(0.481, 0.553, -0.164), c = p(0.98, 0.207);
        chain([a, p(0.12, 0.396), b, p(0.795, 0.429), c], 0.037, ash);
        for (const t of sides) {
          const m = p(0.46 + t*0.187, 0.231, -0.193);
          const e = p(0.499, 0.307, -0.204);
          tri(b, m, e, t > 0 ? light : bed);
          tri(m, p(0.464 + t*0.303, 0.302, -0.141), b, ash);
          rod(m, e, 0.026, ash, 5, 0.039);
        }
        rod(b, p(0.521, 0.239, -0.191), 0.041, bed, 6, 0.019);
      }
      rod(rake(0, 0.698), rake(11, 0.698), 0.041, dark, 5);
      rod(rake(0, 0.763), rake(11, 0.763), 0.025, ash, 5);
    }
  }
  rod(peak, peak.add(t), 0.108, patina, 7);
  turn(0, -0.066, top - 0.943, top + 0.137, 0.201, 0.14, dark);
  if (main) {
    for (const z of [top-0.94, top-0.826, top+0.151, top+1.54, top+1.678])
      turn(0, -0.18, z, z+0.114, 0.324, 0.279, dark);
    turn(0, -0.18, top-0.806, top+0.183, 0.238, 0.241, dark);
    turn(0, -0.18, top+0.202, top+1.581, 0.218, 0.183, ash);
    turn(0, -0.18, top+1.728, top+2.315, 0.246, 0.057, bed);
    fleuron(0, -0.18, top+2.345, 0.165, dark);
  } else pinnacle(0, -0.066, top + 0.093, 1.251, ash);
}
export function chimney(x, y, h) {
  // Three open throats under a continuous rim, a slotted stone crown
  // and copper step flashing following the appropriate pitch of each roof.
  const north = y > 340;
  const roof = (dy) => north
    ? 17.773 - (y + dy - 350.013) * 5.16 / 6.2455
    : 16.955 - (281.29 - y - dy) * 4.31 / 6.845;
  const bottom = Math.min(roof(-0.79), roof(0.79)) - 0.18;
  place(v(x, y), X, () => {
    B(-0.445, -0.763, bottom, 0.445, 0.763, h - 0.624, grey);
    for (const s of sides) {
      place(v(0, -0.779*s), X.scale(s), () => stonework(-0.451, 0.451, bottom, h-0.621, 82+s, [], true, 0.166));
      place(v(0.461*s, 0), Y.scale(s), () => stonework(-0.774, 0.774, bottom, h-0.621, 25+s, [], true, 0.159));
      const z = roof(0.797*s);
      B(-0.559, 0.825*s, z-0.081, 0.559, 0.767*s, z+0.159, patina);
      for (let i = 0; i < 8; i++) {
        const dy = -0.834 + 0.206*i, low = roof(dy + 0.106);
        B(0.46*s, dy, low-0.14, 0.538*s, dy+0.223, low+0.236, i%3 ? lead : patina);
      }
    }
    for (const [q,r,w,m] of [[-0.841,0.53,0.082,bed],[-0.746,0.572,0.112,ash],[-0.624,0.527,0.067,dark]])
      B(-r, -r-0.332, h+q, r, r+0.332, h+q+w, m);
    B(-0.417,-0.784,h-0.58,0.417,0.784,h-0.541,soot);
    for (const side of sides) {
      B(side*0.314,-0.779,h-0.567,side*0.365,0.779,h-0.16,soot);
      B(side*0.326,-0.876,h-0.181,side*0.548,0.876,h-0.027,bed);
      for (let j = 0; j <= 3; j++) {
        const dy = -0.774 + j*0.516;
        B(0.293*side,dy-0.073,h-0.594,0.483*side,dy+0.073,h-0.151,ash);
        B(0.331*side,dy-0.091,h-0.274,0.512*side,dy+0.091,h-0.157,bed);
      }
    }
    for (let j = 0; j <= 3; j++) {
      const dy = -0.784 + j*0.523;
      const w = j === 0 || j === 3 ? 0.095 : 0.073;
      B(-0.367, dy-w, h-0.59, 0.367, dy+w, h-0.019, j%2 ? bed : ash);
      if (j === 0 || j === 3) {
        const a = j === 0 ? -1 : 1;
        for (const x of [-0.215,0,0.215]) {
          B(x-0.077,dy+a*(w-0.004),h-0.541,x+0.077,dy+a*(w+0.027),h-0.179,soot);
          B(x-0.036,dy+a*w,h-0.534,x+0.036,dy+a*(w+0.06),h-0.248,bed);
        }
      }
    }
    for (let j = -1; j <= 1; j++) {
      const dy = 0.523*j;
      B(-0.321,dy-0.179,h-0.505,0.321,dy+0.179,h-0.491,throat);
    }
  });
}
export function drain(x, y, h) {
  pole(x, y - 0.172, 0.318, h - 0.527, 0.065, patina, 8);
  for (let z = 0.589; z < h - 0.412; z += 2.408) {
    pole(x, y - 0.172, z, z + 0.075, 0.091, copper, 8);
    B(x - 0.074, y - 0.162, z, x + 0.074, y + 0.036, z + 0.053, lead);
  }
  chain([v(x, y - 0.172, h - 0.527), v(x, y - 0.346, h - 0.242), v(x, y - 0.346, h)], 0.072, copper, 7);
  turn(x, y - 0.342, h - 0.259, h - 0.062, 0.108, 0.172, patina);
  rod(v(x, y - 0.169, 0.362), v(x, y - 0.441, 0.193), 0.073, patina, 7);
}
export function dormer(x, y, z = 12.71) {
  place(v(x, y, z), X, () => {
    B(-0.973, 0, -0.163, 0.973, 2.885, 0.196, patina);
    B(-0.928, 0.92, 0.17, 0.928, 2.89, 1.379, lead);
    for (const s of sides) B(s * 0.822, 0, 0.146, s * 0.943, 2.886, 1.386, patina);
    windowBay(opening(0, 0.785, 0.181, 1.32, 3, 'small'), 156);
    const peak = v(0, 0.579, 2.038),
      back = v(0, 2.882, 2.039);
    tri(v(-1, -0.122, 1.417), v(1, -0.122, 1.417), peak, slate);
    for (const s of sides) {
      const a = v(s, -0.122, 1.417);
      quad(a, peak, back, v(s, 2.881, 1.417), slate);
      rod(a, peak, 0.043, copper, 5);
      rod(peak, back, 0.043, copper, 5);
    }
  });
}
