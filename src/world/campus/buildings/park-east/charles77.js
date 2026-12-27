// 77 Charles West. The upper glass tower follows the surveyed curved
// chords. The two stone end walls below have separate vehicle entries.
// Walk 201, 908–944 s and north view down St Thomas Street.
import {
  B,
  M,
  v,
  rod,
  quad,
  pole,
  pale,
  light,
  ash,
  metal,
  lamp,
  aluminium,
  reveal,
  segment,
  shift,
  letters,
  sash,
  place,
} from './common.js';
import { arc, archHead } from '../victoria/stone.js';
const grey = new M(0xb8b3a8, 0.0212),
  lime = new M(0xd0c9bd, 0.0216),
  frame = new M(0x374245, 0.462),
  glass = new M(0x429e91, -6),
  kelp = new M(0x2e7469, -6),
  mullion = new M(0x3a5557, 0.433),
  jade = new M(0x337460, 0.411),
  spandrel = new M(0x396f74, 0.416),
  rail = new M(0x537e7b, -6),
  grille = new M(0x202f31, 0.353),
  yellow = new M(0xe2b24e, 0.384),
  soil = new M(0x554336, 0.0218);
function stone(f, a, b, z, h) {
  f.panel(a, b, z, h, 0, lime);
  for (let t = Math.max(0.14, Math.ceil(z / 0.457) * 0.457); t < h - 0.016; t += 0.457)
    f.panel(a, b, t, t + 0.013, 0.009, grey);
}
function shutters(f, a, b, z, h, lo, hi) {
  stone(f, a, b, z, lo);
  stone(f, a, b, hi, h);
  reveal(f, a, b, lo, hi, {
    plane: -0.164,
    depth: 1.81,
    tint: 0x265343,
    glass: kelp,
    frame: mullion,
    blind: false,
    sill: false,
  });
  const right = a + (b - a) * 0.47;
  f.ledge(a, right, lo, hi, -0.227, -0.077, grille);
  for (let t = lo + 0.041; t < hi - 0.09; t += 0.143)
    f.ledge(a + 0.043, right - 0.04, t, t + 0.095, -0.091, -0.021, jade);
  f.ledge(a - 0.074, b + 0.077, lo - 0.063, lo + 0.017, -0.179, 0.083, pale);
}
function recess(f, a, b, z, h, arch) {
  for (const t of [a, b]) f.ledge(t - 0.075, t + 0.079, z, arch ? 2.383 : h, -4.22, 0.015, lime);
  if (arch) {
    place(f.at(b, 0), f.u.scale(-1), () => {
      const x = (b - a) / 2;
      archHead(x, x, 2.372, 1.511, h, grey, 4.209);
      arc(x, 0, 2.372, x, 1.511, 0.203, 0.064, lime, 18);
    });
  } else f.ledge(a, b, h - 0.217, h, -4.16, 0.074, lime);
  f.ledge(a, b, 0.042, 0.174, -4.311, 0.162, grey);
  f.panel(a, b, z, h, -4.062, grille);
  if (arch) {
    reveal(f, a + 0.12, b - 0.14, 0.176, 3.289, {
      plane: -2.74,
      frame,
      depth: 1.188,
      divisions: 3,
      glass: kelp,
      blind: false,
      sill: false,
    });
    f.ledge(a, b, 0.189, 0.503, -0.909, 0.171, lime);
    f.panel(a, b, 0.49, 1.279, 0.023, rail);
    f.ledge(a, b, 1.253, 1.319, -0.042, 0.067, mullion);
  } else {
    for (let i = 0; i < 16; i++) f.panel(a + 0.083, b - 0.08, 0.283 + i * 0.204, 0.333 + i * 0.204, -4.045, frame);
    f.ledge(a + 0.166, b - 0.179, 2.563, 2.97, -1.811, -1.731, metal);
    for (const x of [a + 0.527, b - 0.624]) rod(f.at(x, 2.849, -1.771), f.at(x, h - 0.119, -1.771), 0.024, frame, 6);
    for (let x = a + 0.28; x < b - 0.208; x += 0.459) f.panel(x, x + 0.164, 2.62, 2.765, -1.712, yellow);
  }
}
function terracesWall(f, z, h, west) {
  const w = f.width;
  if (west) {
    stone(f, 0, 0.699, z, 4.374);
    recess(f, 0.697, 6.838, z, 4.374, false);
    stone(f, 6.834, 7.637, z, 4.374);
    shutters(f, 7.636, 8.703, z, 4.374, 0.617, 3.612);
    stone(f, 8.703, 10.133, z, 4.374);
    shutters(f, 10.133, 11.25, z, 4.374, 0.617, 3.612);
    stone(f, 11.25, w, z, 4.374);
  } else {
    stone(f, 0, 0.777, z, 4.374);
    recess(f, 0.775, 6.713, z, 4.374, false);
    stone(f, 6.711, 7.559, z, 4.374);
    shutters(f, 7.557, 8.571, z, h, 0.518, h - 0.37);
    stone(f, 8.571, 9.631, z, 4.374);
    recess(f, 9.628, 14.263, z, 4.374, true);
    stone(f, 14.261, 15.243, z, 4.374);
    shutters(f, 15.242, 16.231, z, h, 0.518, h - 0.37);
    stone(f, 16.231, w, z, 4.374);
  }
  for (const [z0, h0, lo, hi] of [
    [4.374, 8.511, 5.473, 7.624],
    [8.511, h, 9.689, 11.846],
  ]) {
    const spans = west
      ? [[0, w, [1.553, 4.665, 7.717, 10.836]]]
      : [
          [0, 7.557, [1.655, 4.042, 6.374]],
          [8.571, 15.242, [10.251, 13.463]],
          [16.231, w, []],
        ];
    for (const [a, b, xs] of spans) {
      let x = a;
      for (const c of xs) {
        stone(f, x, c - 0.823, z0, h0);
        shutters(f, c - 0.823, c + 0.823, z0, h0, lo, hi);
        x = c + 0.823;
      }
      stone(f, x, b, z0, h0);
    }
  }
  f.ledge(-0.027, w + 0.031, h - 0.091, h + 0.161, -0.314, 0.121, lime);
}
function podium(f, z, h) {
  const w = f.width;
  if (f.n.y > 0.93) {
    const l = 12.357,
      r = w - 17.088;
    terracesWall(shift(f, 0, 0, l), z, h, true);
    terracesWall(shift(f, 0, r), z, h, false);
    const a = f.at(l, 0),
      b = f.at(r, 0);
    stone(segment([a.x, a.y], [1189.34, 445.129]), 0, Math.hypot(a.x - 1189.34, a.y - 445.129), z, h);
    stone(segment([1214.67, 445.086], [b.x, b.y]), 0, Math.hypot(b.x - 1214.67, b.y - 445.086), z, h);
    return;
  }
  const n = Math.round(w / 4.19);
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n;
    if (j === 0 || j === n - 1 || (f.n.x > 0.9 && j < 3)) {
      stone(f, a, b, z, h);
      continue;
    }
    for (let i = 0; i < 3; i++) {
      const t = i * 4.3;
      sash(f, a, b, i ? t : z, t + 4.3, t + 1.096, t + 3.135, lime, pale, {
        ratio: 0.491,
        frame: mullion,
        glass: kelp,
        divisions: 2,
      });
    }
  }
  f.ledge(-0.018, w + 0.022, h - 0.217, h + 0.087, -0.216, 0.126, lime);
}

function panel(f, a, b, lo, hi, lightCount, transom = 0.786, crown = false) {
  reveal(f, a, b, lo, hi, {
    glass: crown ? kelp : glass,
    frame: mullion,
    plane: -0.066,
    depth: crown ? 0.572 : 1.797,
    divisions: lightCount,
    transom,
    tint: crown ? 0x357569 : 0x246561,
    sill: false,
    blind: !crown && lo > 11,
  });
}
function entrance(f, w) {
  // Upper bay overhangs the entrance. Recess the actual doors inside
  // the footprint. All curbside planting ends before the sidewalk.
  const m = w * 0.5;
  for (const [a, b] of [
    [0, 1.684],
    [w - 1.684, w],
  ])
    panel(f, a, b, 0.193, 4.157, 1, 0);
  panel(f, 2.382, w - 2.382, 0.195, 4.152, 2, 0.689);
  for (const t of [1.683, w - 2.394]) {
    f.ledge(t, t + 0.714, 0.174, 3.337, -0.181, 0.63, lime);
    for (let j = 0; j < 7; j++) f.panel(t, t + 0.712, 0.41 + 0.397 * j, 0.421 + 0.397 * j, 0.641, grey);
    const x = t + 0.356;
    rod(f.at(x, 3.063, 0.612), f.at(x, 2.997, 0.84), 0.074, aluminium, 8, 0.114);
    rod(f.at(x, 2.996, 0.824), f.at(x, 2.97, 0.877), 0.093, lamp, 8);
  }
  for (const x of [2.426, m, w - 2.428]) f.ledge(x - 0.047, x + 0.047, 0.177, 2.862, -0.137, 0.078, aluminium);
  for (const z of [0.213, 2.813]) f.ledge(2.359, w - 2.364, z, z + 0.134, -0.137, 0.073, aluminium);
  for (const u of [-0.136, 0.136]) rod(f.at(m + u, 1.042, 0.119), f.at(m + u, 1.921, 0.119), 0.019, aluminium, 6);
  f.ledge(-0.135, w + 0.135, 3.381, 3.459, -0.07, 3.049, rail);
  for (let i = 0; i < 6; i++) {
    const x = (w * i) / 5;
    f.ledge(x - 0.047, x + 0.052, 3.201, 3.447, -0.014, 3.069, frame);
    f.ledge(x - 0.071, x + 0.074, 3.179, 3.227, -0.014, 3.079, aluminium);
  }
  f.ledge(-0.138, w + 0.126, 3.288, 3.568, 3.032, 3.134, frame);
  for (const y of [0.522, 1.868, 2.947]) f.ledge(-0.13, w + 0.12, 3.273, 3.404, y, y + 0.072, frame);
  for (const x of [1201.692, 1208.307]) {
    rod(v(x, 446.146, 0.216), v(x, 446.146, 1.097), 0.328, frame, 11, 0.568);
    pole(x, 446.146, 1.087, 1.112, 0.536, soil, 11);
  }
}
function northBase(f, a, b) {
  panel(f, a, b, 0.197, 4.617, Math.ceil((b - a) / 1.679), 0.706);
  panel(f, a, b, 4.612, 8.642, Math.ceil((b - a) / 1.679), 0.857);
  panel(f, a, b, 8.642, 12.899, Math.ceil((b - a) / 1.679), 0.539, true);
  f.ledge(a, b, 4.581, 4.762, -0.161, 0.116, mullion);
  f.ledge(a, b, 8.527, 8.711, -0.163, 0.089, mullion);
  const n = Math.round((b - a) / 1.679);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    f.ledge(x - 0.031, x + 0.031, 0.184, 12.921, -0.111, 0.096, mullion);
  }
  for (let i = 0; i < 7; i++) f.panel(a, b, 9.119 + i * 0.489, 9.181 + i * 0.489, 0.027, jade);
}
function glassFloors(f, a, b, base, h, isCrown = true) {
  let z = base;
  const top = isCrown ? 56.898 : h;
  if (h - z < 1.093 || b - a < 0.221) return f.panel(a, b, z, h, 0, spandrel);
  while (z < top - 0.871) {
    // Keep all corners and setbacks on a common slab datum.
    const next = 12.9 + 3.666 * (1 + Math.floor((z - 12.888) / 3.666));
    const hi = next > top - 0.847 ? top : next;
    f.ledge(a, b, z, z + 0.578, -0.157, 0.093, spandrel);
    f.panel(a, b, z + 0.137, z + 0.223, 0.108, aluminium);
    f.panel(a, b, z + 0.408, z + 0.46, 0.113, frame);
    panel(f, a, b, z + 0.578, hi, Math.max(1, Math.round((b - a) / 1.581)));
    z = hi;
  }
  if (h > z + 0.032) {
    if (h - z > 1.041) panel(f, a, b, z, h, Math.ceil((b - a) / 1.519), 0.469, true);
    else f.panel(a, b, z, h, 0, spandrel);
  }
  f.ledge(a - 0.033, b + 0.026, h - 0.118, h + 0.118, -0.253, 0.107, frame);
}
// One continuous slab and rail join all the chords in the curved ends.
// Front endpoints differ from the back endpoints at tapering corners.
function gallery(spine, z) {
  for (let j = 1; j < spine.length; j++) {
    const [x, y, u, t] = spine[j - 1],
      [a, b, c, d] = spine[j];
    const p = (h) => v(x, y, z + h),
      q = (h) => v(a, b, z + h),
      r = (h) => v(u, t, z + h),
      s = (h) => v(c, d, z + h);
    quad(p(0.107), q(0.107), s(0.107), r(0.107), light);
    quad(q(-0.196), p(-0.196), r(-0.196), s(-0.196), ash);
    const cap = (A, B) => {
      quad(A(-0.197), B(-0.197), B(0.111), A(0.111), pale);
      quad(A(0.111), B(0.111), B(1.137), A(1.137), rail);
      quad(B(0.111), A(0.111), A(1.137), B(1.137), rail);
      rod(A(1.132), B(1.132), 0.041, frame, 4);
    };
    cap(s, r);
    if (j === 1) cap(r, p);
    if (j === spine.length - 1) cap(q, s);
    const n = Math.max(1, Math.round(Math.hypot(u - c, t - d) / 1.417));
    for (let i = 0; i < n; i++) {
      const x = u + ((c - u) * i) / n,
        y = t + ((d - t) * i) / n;
      B(x - 0.031, y - 0.028, z + 0.028, x + 0.03, y + 0.026, z + 1.161, aluminium);
    }
  }
}
function street(f, z, h, projecting) {
  const w = f.width;
  if (projecting) {
    entrance(shift(f, -3.36), w);
    f.ledge(0, w, 4.119, 4.362, -3.494, -2.939, frame);
    panel(shift(f, -2.94), 0, w, 4.357, 8.659, 4, 0.661);
    f.ledge(0, w, 8.377, 8.674, -3.138, 0.038, frame);
    panel(f, 0, w, 8.648, 12.899, 4, 0.539, true);
    for (let i = 0; i < 7; i++) f.panel(0, w, 9.119 + i * 0.489, 9.181 + i * 0.489, 0.039, jade);
    return glassFloors(f, 0, w, 12.9, h);
  }
  for (const [a, b] of [
    [0, 12.01],
    [19.329, w],
  ]) {
    northBase(f, a, b);
    glassFloors(f, a, b, 12.9, h);
  }
  // Down St Thomas only the bays flanking the projecting centre have
  // balconies. The west two lights and the uppermost floor are flush.
  for (let i = 0; i < 11; i++) {
    const t = 12.9 + i * 3.666;
    gallery(
      [
        [1197.196, 444.941, 1197.192, 447.147],
        [1201.294, 444.932, 1201.291, 447.133],
      ],
      t,
    );
    gallery(
      [
        [1208.691, 444.935, 1208.696, 447.124],
        [1214.728, 444.911, 1214.734, 447.109],
      ],
      t,
    );
  }
  const arc = [
    [1183.186, 440.126, 1180.693, 441.666],
    [1183.225, 438.965, 1180.844, 438.83],
    [1183.598, 436.818, 1181.24, 436.336],
    [1184.621, 433.871, 1182.185, 433.058],
    [1185.012, 433.071, 1182.746, 431.688],
    [1186.47, 432.987, 1184.49, 430.55],
  ];
  for (let i = 0; i < 10; i++) {
    const t = 12.91 + i * 3.666;
    gallery(arc, t);
    gallery(
      [
        [1183.219, 440.058, 1180.744, 441.667],
        [1189.298, 440.856, 1189.367, 442.64],
      ],
      t + 0.011,
    );
    if (i < 8)
      gallery(
        [
          [1214.79, 441.495, 1214.816, 443.479],
          [1220.689, 441.479, 1222.571, 443.488],
          [1220.527, 438.195, 1222.562, 440.072],
        ],
        t,
      );
  }
  for (let i = 0; i < 6; i++)
    gallery(
      [
        [1220.546, 438.163, 1220.614, 440.261],
        [1226.749, 438.102, 1228.681, 440.214],
        [1226.572, 418.937, 1228.619, 418.188],
      ],
      12.914 + 3.666 * i,
    );
  for (let i = 0; i < 12; i++)
    gallery(
      [
        [1183.426, 432.255, 1181.323, 430.857],
        [1184.667, 430.208, 1182.469, 428.827],
        [1187.017, 427.256, 1185.101, 425.454],
        [1188.869, 425.523, 1187.411, 423.556],
        [1191.785, 423.474, 1190.443, 421.393],
      ],
      12.919 + 3.666 * i,
    );
}
export function terraces(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139244) return podium(f, z, h);
  if (id === 139252) {
    if (f.n.y > 0.98) return street(f, z, h, true);
    if (z < 0) {
      panel(f, f.u.y > 0 ? 0 : 2.94, f.u.y > 0 ? w - 2.94 : w, 4.131, 8.644, 1, 0.661);
      panel(f, 0, w, 8.641, 12.9, 2, 0.539, true);
      z = 12.9;
    }
    return glassFloors(f, 0, w, z, h);
  }
  if (id === 139250 && f.n.y > 0.97) return street(f, z, h, false);
  if (id === 139250 && z < 0 && Math.max(f.o.y, f.at(w, 0).y) > 444.92) {
    const stop = f.n.x < 0 ? 441.64 : 443.788;
    const x = (stop - f.o.y) / f.u.y;
    if (f.u.y > 0) northBase(f, x, w);
    else northBase(f, 0, x);
  }
  if (id === 139246 && f.n.x < -0.95) return;
  // Survey has several coincident return walls running down through
  // the plinth and ending inside it. Stop them at the relevant roof.
  z = Math.max(z, 12.9);
  if (id === 139249) z = Math.max(z, 48.38);
  if (id === 139250 && f.o.y < 436 && f.o.x < 1200) z = Math.max(z, 56.894);
  if (id === 139247 && f.o.y > 430.24 && f.o.x > 1190) z = Math.max(z, 48.38);
  if (id === 139250 && f.n.x > 0.98) {
    glassFloors(f, 0, 3.495, z, 42.228, false);
    glassFloors(f, 0, w, 42.228, h);
  } else glassFloors(f, 0, w, z, h, h > 60);
}
export function charlesGarden() {
  const concrete = new M(0xb3afa5, 0.0214);
  B(1177.073, 440.089, 0.042, 1231.804, 448.36, 0.184, concrete);
  for (let i = 0; i < 28; i++) {
    const x = 1177.84 + i * 1.943;
    B(x, 445.831, 0.183, x + 0.015, 448.34, 0.192, ash);
  }
  B(1177.583, 441.077, 0.157, 1177.748, 445.692, 0.359, yellow);
  B(1183.832, 441.085, 0.156, 1183.976, 445.623, 0.364, yellow);
  B(1177.58, 445.603, 0.114, 1184.047, 445.782, 0.207, yellow);
  for (const [a, b] of [
    [1185.321, 1200.842],
    [1209.182, 1214.693],
    [1221.531, 1231.119],
  ]) {
    B(a, 445.213, 0.173, b, 446.687, 0.222, soil);
    B(a, 446.653, 0.143, b, 446.727, 0.258, grey);
  }
  for (const [x, sign] of [
    [1199.094, -1],
    [1210.84, 1],
  ]) {
    const s = segment([x - 0.439, 446.471 + sign * 0.291], [x + 0.437, 446.471 - sign * 0.291]);
    s.ledge(0, s.width, 0.191, 1.407, -0.29, 0.041, new M(0x716e6a, 0.0216));
    for (const z of [0.411, 0.862]) letters(s, '7', 0.526, z, 0.348, 0.389, 0.069, pale);
  }
  B(1200.859, 444.883, 0.174, 1209.157, 447.01, 0.205, new M(0x716e66, 0.0216));
  for (let x = 1201.255; x < 1209.03; x += 0.782) B(x, 445.185, 0.201, x + 0.012, 447.016, 0.214, ash);
}
