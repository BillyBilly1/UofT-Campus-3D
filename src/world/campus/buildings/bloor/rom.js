// ROM • the 1914 west range, 1933 Queen's Park range and the Crystal have
// separate roof profiles and entrances. OIDs 139739–77, north is +Y.
import { queensPark as entrance } from '../../../../simulation/campus/bloor.js';
import { romGardens } from './rom-court.js';
import { weston } from './rom-portal.js';
import { eastRange, endPavilion } from './rom-stone.js';
import { walkFacade, bloorReturn, curatorial } from './rom-1914.js';
import { oldTerraces, eastRoof } from './rom-terraces.js';
import { crystal } from './crystal.js';
import { romServiceRoof } from './rom-roof.js';
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  quad,
  tri,
  rod,
  group,
  panel,
  span,
  row,
  lip,
  curtain,
  charcoal,
  zinc,
  ash,
  oak,
  brass,
  lamp,
  cream,
  slate,
  lead,
  glazing,
  emitter,
  inscription,
  pair,
  pavement,
} from './detail.js';

const limestone = new M(0xb1a28e, 0.0216),
  stone = new M(0xbdac94, 0.0212);
const blue = new M(0x176375, 0.27);

function greatDoors() {
  weston();
  rod(v(0, 1, 23.29), v(0, 1, 28.51), 0.053, zinc, 7);
  const p = (j) => v(j * 0.28, 1 - j * 0.066 + Math.sin(j * 0.92) * 0.146, 28.22 - j * 0.033);
  for (let i = 0; i < 9; i++) {
    const m = i < 2 || i > 6 ? new M(0xb12735) : cream;
    for (const [a, b] of [
      [i, i + 1],
      [i + 1, i],
    ])
      quad(p(a), p(b), p(b).sub(Z.scale(1.25)), p(a).sub(Z.scale(1.25)), m);
  }
  // A folded leaf follows both faces of the flag.
  const red = new M(0xb12735);
  const half = [
    [0, 0.56],
    [0.12, 0.35],
    [0.21, 0.41],
    [0.17, 0.13],
    [0.36, 0.29],
    [0.42, 0.17],
    [0.56, 0.18],
    [0.49, 0.05],
    [0.55, 0],
    [0.28, -0.21],
    [0.3, -0.32],
    [0.03, -0.29],
    [0.025, -0.5],
    [0, -0.5],
  ];
  for (const side of pair)
    for (const s of pair) {
      const points = half.map(([x, z]) => {
        const t = 4.5 + (s * x) / 0.28,
          i = Math.floor(t);
        return p(i)
          .add(
            p(i + 1)
              .sub(p(i))
              .scale(t - i),
          )
          .add(v(0, side * 0.046, z - 0.64));
      });
      const centre = p(4.5).add(v(0, side * 0.046, -0.68));
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
          b = points[i];
        if (side * s > 0) tri(centre, a, b, red);
        else tri(centre, b, a, red);
      }
    }
}
function heritage() {
  place(v(entrance.x, entrance.y), Y, greatDoors);
  span([910.91, 462.04], [909.92, 522.07], (w) => eastRange(w, false));
  span([909.97, 541.15], [909.53, 601.49], (w) => eastRange(w, true));
  for (const [y, u, s] of [
    [462.04, 522.15, 1],
    [541.11, 601.49, -1],
  ]) {
    B(889.04, y, 17.47, 909.58, u, 17.59, lead);
    const e = s === 1 ? 910.91 : 909.97,
      f = s === 1 ? 909.92 : 909.53;
    quad(v(909.57, y, 17.52), v(e, y, 17.52), v(f, u, 17.52), v(909.57, u, 17.52), lead);
    eastRoof(y, u, s === 1);
    span([889.12, u], [889.12, y], (d) =>
      row(0, d, 0, -0.12, 17.49, 10, 3.45, 4.27, 13.06, limestone, cream, true, 3),
    );
    const t = s === 1 ? y : u;
    place(v(899.51, t), X.scale(s), () => {
      const l = s === 1 ? -10.49 : -10.04,
        r = s === 1 ? 11.45 : 10.41;
      endPavilion(l, r, s < 0);
    });
    B(889.04, s === 1 ? u - 0.31 : y, -0.12, 910.11, s === 1 ? u : y + 0.31, 17.51, limestone);
  }
  B(890.57, 521.72, 0.01, 909.97, 541.54, 22.23, limestone);
  // North, west and south ranges, including the three projecting bays
  // along Philosopher's Walk and the taller service roof behind the gallery.
  const edges = [
    [812.04, 579.7],
    [812.27, 566.03],
    [809.64, 564.83],
    [809.82, 560.06],
    [812.38, 558.72],
    [812.53, 533.94],
    [809.9, 532.84],
    [809.97, 527.97],
    [812.63, 526.95],
    [813, 502.07],
    [810.27, 500.54],
    [810.34, 495.88],
    [813, 494.86],
    [813.08, 476.18],
    [807.3, 476.18],
    [807.43, 460.26],
    [834.62, 461.15],
    [834.58, 466.75],
    [840.06, 466.77],
    [840.13, 460.53],
    [884.62, 461.03],
    [884.54, 461.88],
    [889.14, 462.04],
  ];
  for (let i = 1; i < edges.length; i++) {
    const a = edges[i - 1],
      b = edges[i];
    span(a, b, (d) => {
      if (i <= 13) return walkFacade(i,d);
      if (i === 20) return curatorial(d);
      const high = 24.62;
      if (d < 3.8) panel(0, d, 0, -0.14, high, limestone);
      else {
        const n = Math.max(1, Math.round(d / 6.07)),
          width = (d / n) * 0.58;
        row(0, d, 0, -0.13, 5.61, n, width, 1.12, 4.56, limestone, stone, false, 2);
        row(0, d, 0, 5.61, high - 3.52, n, width, 6.3, high - 4.19, limestone, cream, true, 3);
        row(0, d, 0, high - 3.52, high, n * 3, 0.77, high - 2.86, high - 1.22, limestone, stone, true);
      }
      lip(0, d, 0, 5.67, 0.342, stone);
      lip(0, d, 0, high, 0.316, cream);
      // The short eastern return turns back along the south offices.
      // A full-depth rectangular cap would project through their cladding.
      if (i === 21) quad(v(0,0,high),v(d,0,high),v(d,4.3,high),v(0.412,4.3,high),slate);
      else B(0, 0, high - 0.17, d, 4.3, high, slate);
    });
  }
  B(812.13, 471.65, 21.16, 840.07, 579.63, 21.34, slate);
  B(815.19, 469.37, 21.19, 843, 579.54, 21.38, slate);
  B(810.39, 463.31, 21.17, 833.07, 476.06, 21.37, slate);
  B(839.93, 460.71, 21.34, 840.24, 511.81, 24.56, limestone);
  B(839.79, 464.23, 24.41, 884.51, 512.05, 24.62, lead);
  romServiceRoof();
  B(836, 511.27, 1.61, 890.58, 541.98, 21.57, limestone);
  B(839.7, 511.57, 0.06, 890.79, 541.81, 2.1, stone);
  B(884.52, 461.96, -0.11, 889.15, 512.01, 17.49, limestone);
  B(884.39, 461.49, 17.43, 884.63, 512.27, 24.62, limestone);
  bloorReturn();
  oldTerraces();
  B(807.45,460.45,24.438,834.57,476.141,24.612,slate);
}

// The Bloor doors are shown in their pre-construction state. The dark
// lintel turns down both sloping jambs. Keep the four double leaves and
// both display cases clear under the aluminium centre fold.
function bloorDoors() {
  const light = new M(0xcac9c1,0.44), trim = new M(0x403d3b,0.37);
  B(-7.124,-1.12,3.113,7.216,0.512,3.582,charcoal);
  B(-6.992,-0.816,3.068,7.08,-0.759,3.132,lamp);
  inscription('ROM', -5.757,-1.138,3.218,1.153,0.259,cream);
  inscription('MAIN ENTRANCE', -2.981,-1.138,3.263,3.833,0.166,cream);
  inscription('ENTREE PRINCIPALE', 1.262,-1.138,3.263,4.201,0.166,cream);
  rod(v(2.341,-1.138,3.456),v(2.412,-1.138,3.508),0.01,cream,5);
  B(1.043,-1.138,3.208,1.064,-1.106,3.484,light);
  for (let j=-22;j<=22;j++) {
    const x=j*0.302;
    B(x-0.033,-1.084,3.054,x+0.033,0.135,3.129,zinc);
  }
  for (const s of pair) {
    const a = v(s*8.219,-1.397,0.165), b = v(s*7.014,-1.13,3.552);
    const p = v(s*10.669,-1.365,0.166), q=v(s*10.618,-1.49,5.191);
    const u = v(s*5.412,-1.547,5.136);
    for (const pts of [[a,p,q,b],[b,q,u]]) {
      if (s<0) pts.reverse();
      if (pts.length===4) quad(...pts,light); else tri(...pts,light);
    }
    rod(a,b.sub(b.sub(a).scale(0.04)),0.154,trim,6);
    const d=Y.scale(1.53);
    quad(a,b,b.add(d),a.add(d),trim);
    for (let j=1;j<11;j++) {
      const t=j/11;
      rod(a.add(b.sub(a).scale(t)),p.add(q.sub(p).scale(t*0.655)),0.029,zinc,4);
    }
  }
  quad(v(-7.108,-1.126,3.545),v(7.109,-1.126,3.545),v(5.454,-1.553,5.187),v(-5.454,-1.553,5.187),light);
  for (let j=1;j<6;j++) {
    const t=j/6, x=7.086-1.667*t;
    rod(v(-x,-1.133-0.434*t,3.544+1.642*t),v(x,-1.133-0.434*t,3.544+1.642*t),0.022,zinc,4);
  }
  for (let i=0;i<4;i++) {
    const x=-4.455+2.105*i;
    for (const u of [x+0.046,x+1.053,x+2.059])
      B(u-0.056,-0.126,0.173,u+0.056,-0.054,2.642,light);
    B(x,-0.132,0.165,x+2.105,-0.048,0.254,light);
    B(x,-0.132,2.491,x+2.105,-0.048,2.653,light);
    for (const s of pair) {
      const u=x+1.053+0.178*s;
      B(u-0.161,-0.018,1.41,u+0.161,0.026,1.439,cream);
      for (const h of [0.924,1.646]) B(u-0.032,-0.204,h,u+0.032,-0.108,h+0.061,trim);
    }
  }
}

function forecourt() {
  // Recessed vestibule below the cantilever. A pair of narrow folds
  // closes the space on either side without spanning the doors.
  place(v(855.9, 597.68), v(-0.999, -0.044).unit(), () => {
    curtain(-10.77, 10.28, 0, 0.05, 6.92, 10, 1, [3, 4, 5, 6], 4.16);
    bloorDoors();
    // Soffit fins and two warm exhibition alcoves behind the vestibule glass.
    for (const s of pair) {
      const x = s * 5.613;
      B(x - 0.88, 0.812, 0.176, x + 0.88, 1.537, 0.889, oak);
      B(x - 0.922, 0.766, 0.882, x + 0.922, 1.579, 0.947, brass);
      B(x - 0.88, 0.87, 0.958, x + 0.88, 0.906, 2.533, glazing(-6));
      for (let j = -1; j <= 1; j++) {
        const a = x + 0.484 * j;
        rod(v(a, 1.24, 0.95), v(a, 1.24, 1.252), 0.076, stone, 8, 0.146);
        rod(v(a, 1.24, 1.252), v(a, 1.24, 1.578 + 0.146 * j), 0.146, brass, 8, 0.038);
      }
      B(x - 0.812, 0.968, 2.642, x + 0.812, 1.337, 2.718, lamp);
      emitter(v(x, 1.14, 2.53), 4.8, 17, 0xffd8ae, 2);
    }
    for (const x of [-6, 0, 6]) emitter(v(x, -0.53, 2.952), 6.49, 9.7, 0xffdda9, 2);
    for (const s of pair) {
      B(s * 10.38 - 0.25, -1.43, 0.13, s * 10.38 + 0.25, 8.01, 5.66, charcoal);
    }
  });
  // Underlap the south edge of Bloor's sloping sidewalk so no grass
  // shows between the stone courses and the granite footway.
  pavement(813.54, 580.03, 910.35, 617.81, 0.169);
  pavement(910.31, 502.98, 925.12, 561.1, 0.175);
  for (const x of [816.42, 822.2, 829.4, 836.6, 843.8, 851, 858.2, 865.4, 872.6]) {
    rod(v(x, 615.57, 0.161), v(x, 615.57, 1.01), 0.113, zinc, 10);
    rod(v(x, 615.57, 0.84), v(x, 615.57, 0.89), 0.115, charcoal, 10);
  }
  for (const x of [835, 876]) {
    B(x - 1.38, 608.8, 0.161, x + 1.38, 609.11, 3.46, blue);
    place(v(x, 609.12), X.scale(-1), () => {
      inscription('ROM', -1.144, -0.01, 2.35, 2.29, 0.738, cream);
      inscription('MUSEUM', -1.094, -0.01, 1.93, 2.19, 0.231, cream);
    });
  }
}

function workSite() {
  // Former planetarium and bridge, 90 Queen's Park. No future university
  // building assumed. Temporary fence, graded gravel and bracing inferred.
  B(865.73, 424.1, 0.023, 898.98, 460.39, 0.176, new M(0x867966, 0.0217));
  const edges = [
    [865.78, 424.11],
    [898.96, 424.11],
    [898.96, 460.32],
    [865.78, 460.32],
  ];
  edges.forEach((p, i) =>
    span(p, edges[(i + 1) % 4], (d) => {
      const count = Math.ceil(d / 2.44);
      for (let j = 0; j < count; j++) {
        const x = (d * j) / count;
        B(x, 0, 0.14, (d * (j + 1)) / count, 0.118, 2.57, new M(j % 2 ? 0x264467 : 0x284564, 0.29));
        B(x - 0.037, -0.034, 0.11, x + 0.039, 0.179, 2.63, zinc);
        if (!(j % 2)) rod(v(x, 0.11, 1.91), v(x, 1.48, 0.18), 0.049, ash, 5);
      }
      B(0, -0.04, 2.57, d, 0.155, 2.63, zinc);
    }),
  );
}

export function royalOntarioMuseum() {
  group('Royal Ontario Museum · 皇家安大略博物馆 / five interlocking crystals and stone galleries');
  heritage();
  crystal();
  forecourt();
  romGardens();
  workSite();
}
