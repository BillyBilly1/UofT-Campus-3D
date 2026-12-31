import { furnish, livingBay } from './room-fittings.js';
// Numbers 134 and 136 face east. City survey 2023-176, sheets 4/6,
// locates the steps, wood columns, second floor addition and the clipped
// north bay. The neighbouring photograph shows the green gable at 134.
// Number 169 faces west. 2023-075, sheet 4 shows a single entrance left
// of a projecting white window, three dormer lights and a garden fence.
// The three roof pitches, joinery and non-photographed sides are inferred.
import { block } from '../../../engine/geometry/context.js';
import {
  B,
  Z,
  Y,
  place,
  v,
  panel,
  sash,
  stoop,
  inscription,
  rod,
  quad,
  oriel,
  chimney,
  gable,
  redbrick,
  russet,
  plum,
  timber,
  oak,
  band,
  iron,
  lead,
  cream,
  stone,
  sill,
  bronze,
  shingles,
  copper,
  white,
  lamp,
  moss,
  soil,
} from './parts.js';
import { border, species, shrub } from './gardens-detail.js';
import { pitched } from './roofs.js';
import { apron } from './joinery.js';
import { westLeaf } from './paired-vestibules.js';
import { connection } from './walks.js';

// One row of measured wall. Door and window openings run through it.
export function wall(w, z, h, m, holes) {
  let p = 0;
  for (const [l, r, b, t, n, colour, offset = 0] of holes) {
    if (l > p) panel(p, l, 0, z, h, m);
    if (b > z) panel(l, r, 0, z, b, m);
    if (t < h) panel(l, r, 0, t, h, m);
    if (n > 0) {
      sash(l, r, offset, b, t, n, colour, true);
      if (offset < 0) {
        for (const u of [l, r]) B(u - 0.081, offset - 0.038, b - 0.096, u + 0.093, 0.075, t + 0.156, colour);
        B(l - 0.116, offset - 0.081, b - 0.149, r + 0.121, 0.059, b, stone);
        B(l - 0.141, offset - 0.144, t, r + 0.148, 0.103, t + 0.154, colour);
      }
    }
    p = r;
  }
  if (w > p) panel(p, w, 0, z, h, m);
}
function column(x, y, z, t, m) {
  B(x - 0.099, y - 0.094, z, x + 0.099, y + 0.094, t, m);
  for (const top of [z + 0.054, z + 0.387, t - 0.246, t - 0.105])
    B(x - 0.134, y - 0.131, top, x + 0.134, y + 0.131, top + 0.105, m);
}
function tread(id, r, x, w, z, d, n) {
  const along = r.d.unit(),
    into = Z.cross(along);
  stoop(x, -d, w, d, n, z);
  const front = d + n * 0.288;
  const pt = (u, t) => r.a.add(along.scale(u)).add(into.scale(t));
  const p = pt(x - w * 0.463, -front),
    q = pt(x + w * 0.463, 0.014);
  block(p.x, p.y, q.x, q.y);
  connection(id, r.a, into, x, w * 0.94, front - 0.022, 0.177);
  B(x - w * 0.44, -0.299, z - 0.023, x + w * 0.44, 0.173, z + 0.074, sill);
}
function garden(l, b, r, t, k) {
  B(l, b, 0.126, r, t, 0.247, soil);
  border([(l + r) * 0.5, b], [(l + r) * 0.5, t], k, 0.796, 0.956, 1.157, 0.244);
}
function ledge(l, r, y, z, m) {
  B(l, y, z, r, 0.046, z + 0.093, m);
  B(l - 0.053, y - 0.066, z + 0.077, r + 0.053, 0.063, z + 0.144, sill);
}

function west169(r, h) {
  const { w, ordinal } = r;
  // Measured northern setback and short southern return flank the main
  // brick front. The tree in the street image hides the northern windows.
  if (ordinal === 0) {
    wall(w, 0.106, 1.07, band, []);
    wall(w, 1.07, 4.154, redbrick, [[0.472, 3.318, 1.716, 3.638, 3, cream]]);
    wall(w, 4.154, h, redbrick, [[0.619, 2.799, 4.82, 6.718, 2, cream]]);
    furnish('B',.472,3.318,0,1.716,3.638,1.24);
    furnish('V',.619,2.799,0,4.82,6.718,1.24);
    ledge(0.314, 3.536, -0.178, 3.648, oak);
    B(-0.049, -1.621, 0.112, w - 0.341, 0.069, 1.008, band);
    for (let i = 0; i < 3; i++) panel(-0.011, w - 0.341, -1.624, 0.307 + 0.224 * i, 0.322 + 0.224 * i, stone);
    ledge(-0.069, w - 0.288, -1.709, 1.008, band);
  } else if (ordinal === 1) {
    wall(w, 0.106, 1.07, redbrick, []);
    wall(w, 1.07, 4.154, redbrick, [
      [0.405, 1.728, 1.07, 3.52, 0],
      [2.482, 4.903, 1.816, 3.666, 3, cream, -0.44],
    ]);
    furnish('T',2.482,4.903,-.44,1.816,3.666,1.24);
    furnish('S',.133,1.028,0,4.8,6.71,1.24);
    furnish('L',3.123,4.247,0,4.887,6.523,1.24);
    for(const [a,b]of [[2.525,3.2],[3.36,4.011],[4.171,4.827]]){
      B(a,-.466,1.071,b,-.432,1.606,band);
      B(a+.031,-.477,1.114,b-.031,-.461,1.566,cream);
    }
    westLeaf(1.0665, 0.6615, 1.07, 3.52, '169', 0.31, plum, -0.236);
    tread(357255, r, 1.0665, 1.968, 1.07, 0.803, 5);
    // White timber base / stiles of the cantilevered window.
    B(2.394, -0.444, 0.855, 4.988, 0.052, 1.809, cream);
    for (const u of [2.443, 3.28, 4.089, 4.914]) {
      B(u - 0.047, -0.519, 0.877, u + 0.047, -0.411, 3.69, white);
      B(u - 0.063, -0.536, 1.721, u + 0.063, -0.366, 1.814, cream);
    }
    for (const z of [2.503, 3.056]) B(2.469, -0.489, z, 4.913, -0.371, z + 0.048, white);
    for (const u of [0.209, 1.932, 2.267, 5.114]) {
      B(u - 0.103, -0.284, 3.256, u + 0.104, 0.038, 3.803, timber);
      rod(v(u, -0.197, 3.304), v(u, -0.724, 3.753), 0.06, oak, 4);
    }
    B(-0.092, -0.873, 3.75, 5.354, 0.079, 3.909, oak);
    B(-0.142, -0.91, 3.896, 5.412, 0.101, 4.002, lead);
    B(0.736, -0.573, 3.696, 1.287, -0.37, 3.769, lamp);
    wall(w, 4.154, h, redbrick, [
      [0.133, 1.028, 4.8, 6.71, 1, cream],
      [3.123, 4.247, 4.887, 6.523, 1, cream],
    ]);
    ledge(2.931, 4.443, -0.168, 6.558, band);
    // The white band continues up to the lower dormer rail.
    B(-0.045, -0.145, 6.966, w + 0.089, 0.109, h, cream);
    for (const x of [0.055, 1.121, 2.198, 3.301, 4.391, 5.524])
      B(x, -0.189, 7.055, x + 0.043, -0.117, h, white);
    return;
  } else {
    wall(w, 0.111, 1.073, band, []);
    wall(w, 1.073, h, redbrick, [[0.416, 1.231, 4.899, 6.403, 1, bronze]]);
  }
  B(-0.046, -0.136, h - 0.358, w + 0.064, 0.111, h, cream);
}

// The north half is brick with one polygonal upper and lower bay.
// The south section has its own short, shallower two-window storey.
function east136(r, h) {
  const { ordinal, w } = r;
  const z = 1.213,
    first = z + 3.12,
    second = first + 3.01;
  if (!ordinal) {
    B(0.028, -0.929, 0.118, w - 0.039, 0.067, z, band);
    for (let i = 0; i < 19; i++) B(0.101 + i * 0.222, -0.971, 0.148, 0.186 + i * 0.222, -0.852, z, oak);
    wall(w, z, first, russet, [
      [0.196, 1.621, 1.851, 3.674, 2, cream],
      [2.036, 3.429, z, 3.761, 0],
    ]);
    furnish('B',.196,1.621,0,1.851,3.674,1.24);
    furnish('L',.329,1.939,0,first+.561,second-.786,1.24);
    furnish('S',2.417,4.061,0,first+.561,second-.786,1.24);
    B(3.674,-.148,z+1.359,3.831,.064,z+1.677,timber);
    B(3.687,-.216,z+1.432,3.814,-.143,z+1.63,lamp);
    westLeaf(2.7325, 0.6965, z, 3.761, '136', 0.606, timber, 0.259);
    tread(357894, r, 2.7325, 2.24, z, 1.084, 6);
    for (const x of [0.16, 1.537, 4.227]) column(x, -0.879, z, first - 0.074, cream);
    B(0.095, -1.037, z + 0.839, 1.593, -0.887, z + 0.933, timber);
    for (let i = 1; i < 10; i++) B(0.146 + 0.138 * i, -1.002, z, 0.187 + 0.138 * i, -0.943, z + 0.867, cream);
    B(-0.063, -1.228, first - 0.359, w + 0.057, 0.056, first - 0.169, timber);
    ledge(-0.129, w + 0.113, -1.306, first - 0.217, cream);
    wall(w, first - 0.083, second, cream, [
      [0.329, 1.939, first + 0.561, second - 0.786, 2, white],
      [2.417, 4.061, first + 0.561, second - 0.786, 2, white],
    ]);
    for (let i = 0; i < 18; i++) {
      const b = first + 0.046 + i * 0.154;
      for (const [l, u] of b < first + 0.56 || b > second - 0.787
        ? [[0, w]]
        : [
            [0, 0.33],
            [1.931, 2.422],
            [4.05, w],
          ])
        panel(l, u, -0.016, b, b + 0.013, band);
    }
    wall(w, second, h, russet, [[0.623, 1.71, second + 0.523, h - 0.369, 1, cream]]);
    ledge(-0.163, w + 0.106, -0.524, second - 0.153, oak);
  } else {
    const x = w * 0.493,
      a = x - 1.651,
      b = x + 1.651,
      d = 0.684;
    wall(w, 0.123, z, band, []);
    for (const [base, top] of [
      [z, first],
      [first, second],
    ]) {
      const lo = base + 0.447,
        t = top - 0.431;
      wall(w, base, top, russet, [[a, b, lo, t, 0]]);
      oriel(x, 0, lo, t, 1.651, d, cream);
      livingBay(base===z?'T':'R',x,0,lo,t,1.651,d,cream);
      if(base===z)for(const q of [-.511,.505]) B(x+q-.038,-d-.041,.264,x+q+.038,-d+.01,lo-.054,cream);
      apron(x, 1.651, d, base === z ? 0.159 : base - 0.431, lo, base === z ? band : russet, cream);
      if (top === second) apron(x, 1.651, d, t, top, russet, cream);
      for (const u of [x - 0.52, x + 0.477]) B(u - 0.046, -d - 0.026, lo, u + 0.05, -d + 0.169, t, cream);
    }
    wall(w, second, h, russet, [[1.122, 3.201, second + 0.467, h - 0.335, 2, cream]]);
    B(0.469, -0.692, second - 0.18, w - 0.49, 0.044, second - 0.036, timber);
  }
}
function east134(r, h) {
  const w = r.w,
    z = 1.095,
    c = 7.019;
  wall(w, 0.094, z, band, []);
  wall(w, z, 4.639, redbrick, [
    [0.471, 2.488, 1.693, 3.901, 2, cream, -0.267],
    [3.283, 5.484, 1.638, 3.961, 0],
    [c - 0.689, c + 0.689, z, 3.664, 0],
  ]);
  furnish('T',.471,2.488,-.267,1.693,3.901,1.24);
  furnish('V',.554,2.631,0,5.295,7.33,1.24);
  furnish('L',6.376,7.613,0,5.393,7.331,1.24);
  for(const y of [-.487,-.991])B(c-.934,y,z-.013,c+.931,y+.012,z+.003,band);
  westLeaf(c, 0.689, z, 3.664, '134', 0.454, moss, 0.254);
  tread(357778, r, c, 2.05, z, 1.483, 6);
  for (const a of [c - 0.896, c + 0.921]) column(a, -1.364, z, 3.859, cream);
  B(c - 1.023, -1.561, 3.855, w + 0.022, 0.067, 4.009, timber);
  B(c - 1.126, -1.602, 3.974, w + 0.082, 0.072, 4.089, copper);
  B(c - 0.28, -0.783, 3.781, c + 0.28, -0.536, 3.889, lamp);
  const x = 4.3835;
  wall(w, 4.639, h, redbrick, [
    [0.554, 2.631, 5.295, 7.33, 2, white],
    [3.283, 5.484, 5.226, 7.431, 0],
    [6.376, 7.613, 5.393, 7.331, 1, cream],
  ]);
  for (const [lo, t, b] of [
    [1.638, 3.961, 0.136],
    [5.226, 7.431, 3.961],
  ]) {
    oriel(x, 0, lo, t, 1.1005, 0.609, moss);
    livingBay(b<1?'B':'S',x,0,lo,t,1.1005,.609,moss);
    if(b<1)for(const q of [-.434,0,.434])B(x+q-.033,-.677,.252,x+q+.033,-.603,lo-.084,moss);
    apron(x, 1.1005, 0.609, b, lo, b < 1 ? band : russet, moss);
  }
  apron(x, 1.1005, 0.609, 7.431, h, redbrick, moss);
  B(-0.021, -0.393, 4.358, 2.947, 0.061, 4.482, cream);
  for (const a of [2.86, 5.813]) {
    B(a - 0.091, -0.197, z, a + 0.081, 0.06, h, russet);
    ledge(a - 0.158, a + 0.161, -0.244, 4.217, sill);
  }
}
// Beds, rails and obstacle boxes use survey coordinates. Emit them after
// the façade's local place() has returned. Keep the order of each run
// so planted instances and obstacles retain their original IDs.
export function surveyedGarden(id, ordinal) {
  if (id === 357255 && ordinal === 0) {
    block(137.64, 1362.59, 139.251, 1366.24);
    garden(136.33, 1362.52, 137.55, 1366.01, species.Spirea);
  } else if (id === 357255 && ordinal === 1) {
    garden(136.354, 1356.41, 137.443, 1359.94, species.Box);
    for (const [a, b] of [
      [1356.201, 1359.926],
      [1362.509, 1366.138],
    ]) {
      for (const z of [0.274, 0.643]) B(136.087, a, z, 136.221, b, z + 0.064, timber);
      const n = Math.floor((b - a) / 0.162);
      for (let i = 0; i < n; i++)
        B(136.056, a + i * 0.162, 0.198, 136.119, a + i * 0.162 + 0.116, 0.782, oak);
      block(136.058, a, 136.226, b);
    }
  } else if (id === 357894 && !ordinal) {
    garden(112.38, 1372.838, 113.991, 1374.153, species.Box);
    block(111.08, 1372.926, 112.098, 1377.195);
  } else if (id === 357894) {
    B(112.185,1377.964,.126,113.996,1381.647,.247,soil);
    for(const [x,y,n,s,h,a] of [
      [113.105,1378.448,'Sedge',.859,.606,1.23],[112.723,1379.114,'Lily',.911,.974,.29],
      [113.463,1379.612,'Hosta',.804,.877,.75],[112.997,1380.831,'Yew',1.266,1.539,3.12]
    ]) shrub(x,y,species[n],s,h,.247,a);
    block(110.837, 1377.946, 111.592, 1381.294);
  } else if (id === 357778) {
    block(110.288, 1366.427, 110.979, 1368.396);
    B(111.206,1363.149,.126,112.273,1366.17,.247,soil);
    shrub(111.754,1363.569,species.Yew,.957,1.221,.247);
    shrub(111.575,1364.348,species.Violet,.568,.403,.247);
    shrub(111.881,1364.927,species.Hosta,.847,.585,.247);
    shrub(111.688,1365.717,species.Spirea,.957,.976,.247);
    garden(111.271, 1366.493, 112.458, 1368.659, species.Hydrangea);
  }
}
export function surveyedFront(id, r, h) {
  if (id === 357255) west169(r, h);
  else if (id === 357778) east134(r, h);
  else east136(r, h);
}
export function surveyedRoof(id, p, h, m, frame) {
  const roof = id === 357778 ? copper : id === 357894 ? timber : shingles;
  pitched(id, p, h, id === 357255 ? 3.37 : id === 357778 ? 3.519 : 2.401, roof, m, cream);
  if (id === 357255) {
    chimney(141.132, 1355.422, h - 0.551, h + 3.644, 1.028, redbrick);
    // Wide, low dormer with a shallow roof and white cheek boards.
    B(138.278, 1359.131, h - 0.109, 141.383, 1363.201, h + 0.199, cream);
    for (const y of [1359.093, 1362.984]) B(138.279, y, h, 141.055, y + 0.269, h + 1.847, cream);
    B(138.119, 1358.803, h + 1.766, 141.526, 1363.488, h + 1.908, lead);
    B(138.259, 1359.096, h + 1.595, 141.362, 1363.039, h + 1.773, white);
    place(v(138.314, 1362.988), Y.scale(-1), () => {
      sash(0, 3.633, 0, h + 0.17, h + 1.603, 3, cream, true);
      for (const u of [1.184, 2.412]) B(u - 0.074, -0.083, h + 0.138, u + 0.071, 0.193, h + 1.637, white);
      for (let i = 0; i < 3; i++)
        panel(0.093 + i * 1.211, 1.141 + i * 1.211, -0.011, h + 1.217, h + 1.263, white);
    });
    for (const r of frame.runs) {
      // Deep eave in front of the buff fascia.
      const a = r.a,
        d = r.d.unit(),
        into = Z.cross(d);
      const l = a.add(into.scale(-0.586)),
        right = l.add(r.d);
      B(Math.min(l.x, right.x), right.y - 0.151, h - 0.133, a.x + 0.082, a.y + 0.198, h + 0.054, timber);
    }
    return;
  }
  // Both photographs show the gable above the projecting bay.
  const r = frame.runs[id === 357778 ? 0 : 1];
  place(r.a, r.d.unit(), () => {
    const is134 = id === 357778;
    gable(
      is134 ? 4.52 : 2.201,
      -0.159,
      h - 0.011,
      is134 ? 5.409 : 4.437,
      is134 ? 3.116 : 2.222,
      4.561,
      m,
      roof,
      cream,
    );
    B(is134 ? 1.696 : -0.128, -0.302, h - 0.221, is134 ? 7.338 : r.w + 0.078, 0.095, h - 0.037, cream);
    if (is134) {
      for (const u of [2.927, 3.253, 5.746, 6.061])
        B(u - 0.042, -0.224, h, u + 0.039, -0.127, h + 1.182, moss);
      B(2.771, -0.248, h + 0.687, 6.288, -0.133, h + 0.767, moss);
    }
  });
}
