import {pavingMasks} from '../../spadina/paving.js';
import {southRoads,sectionAt} from '../../../simulation/spadina.js';
import {yardCover} from './yard-cover.js';
import { shrubLine } from './border-leaves.js';
// Huron south return and the enlarged Bulwer / Soho corner. The front
// paths land on the 2025 surveyed wall offsets. The east side brick,
// wraparound bay and limestone details are from the Phoebe on Queen
// photographs. Two Huron house plans and 14–24 Soho interiors are inferred.
import {
  B,
  v,
  quad,
  pole,
  rod,
  roofPanel,
  panel,
  windowGlass,
  section,
  letters,
  cream,
  tin,
  iron,
  slate,
  zinc,
  cast,
  oak,
} from './kit.js';
import {
  paint,
  redOak,
  brass,
  black,
  limestone,
  mould,
  chamber,
  curved,
  surround,
  rail,
  scupper,
  flutes,
  springDoor,
} from './joinery.js';
import { door, inset, peak, post } from './darcy-court.js';
import { florist } from './fittings.js';
import { group, block } from '../../../engine/geometry/context.js';
import { southParked } from '../../campus/buildings/assets.js';
const buff = paint(0xbe9c76, 0.0215),
  red = paint(0x9e5340, 0.0215),
  wine = paint(0x794136, 0.0215),
  tan = paint(0xaa8051, 0.0215),
  plum = paint(0x6a383b),
  sea = paint(0x32574e),
  navy = paint(0x35444d),
  pale = paint(0xddc9a9, 0.0214),
  brown = paint(0x5c493d, 0.0218),
  ash = paint(0xbfb9ac, 0.0213),
  leaf = paint(0x728453, 0.0217),
  soil = paint(0x584638, 0.0217),
  moss = paint(0x50663c, 0.0217),
  gravel = paint(0x888579, 0.0213),
  shingle = paint(0x554940, 0.143);
function pilaster(x, h, coat, cap) {
  mould(x - 0.081, x + 0.081, -0.085, 0.049, 0.142, h, coat);
  for (const z of [0.182, 0.485, h - 0.418, h - 0.221]) mould(x - 0.118, x + 0.118, -0.123, 0.052, z, z + 0.079, cap);
}
function huron(k, w, h) {
  if (k === 6) {
    // The two Huron doors follow the two address points. Keep the
    // central party chimney and the light over the upper sash.
    inset(0, 2.434, 0, 3.216, 0.758, 2.576, tan, sea, 'fern', 2);
    panel(2.434, 3.297, 0, 0, 3.216, tan);
    door(3.297, w, 3.216, tan, plum, 17, 0.221, true);
    for (let i = 0; i < 2; i++) {
      const l = i === 0 ? 0 : 3.263,
        r = i === 0 ? 2.423 : w;
      inset(l, r, 3.216, 5.937, 3.816, 5.328, tan, sea, i ? 'curtain' : 'shade', 2);
      inset(l, r, 5.937, h, 6.529, 7.843, tan, cream, i ? 'blind' : 'desk', 2);
      for (const z of [5.328, 7.843]) curved(l + 0.235, r - 0.234, z, 0.179, -0.143, 0.01, 0.151, wine, cream, 13);
    }
    for (const z of [3.094, 5.851]) mould(0, w, -0.109, 0.011, z, z + 0.112, pale);
    mould(2.378, 3.311, -0.206, 0.063, 0, h + 0.819, wine);
    panel(2.41, 3.279, 0.031, 0, h, tan);
    mould(2.285, 3.39, -0.254, 0.132, h + 0.791, h + 0.921, cream);
    for (const x of [2.567, 2.991]) pole(x, -0.053, h + 0.843, h + 1.332, 0.134, red, 7);
    B(0.386, -0.512, 0.637, 2.056, -0.035, 0.832, sea);
    florist(1.235, -0.281, 0.821, 5);
    B(3.424, -0.844, 2.767, w - 0.21, 0.047, 2.902, plum);
    for (const x of [3.575, w - 0.337]) rod(v(x, -0.756, 2.812), v(x, -0.1, 3.284), 0.031, iron, 6);
  } else if (k === 0) {
    panel(0, 0.472, 0, 0, 3.216, tan);
    door(0.472, 2.393, 3.216, tan, sea, 19, 0.221);
    panel(2.393, w, 0, 0, 3.216, tan);
    for (const x of [0.31, w - 0.312]) pilaster(x, 2.771, wine, cream);
    B(1.011, -0.213, 0.133, 1.917, 0.071, 0.182, limestone);
    inset(0, w, 3.216, 5.937, 3.84, 5.463, tan, sea, 'curtain', 2);
    inset(0, w, 5.937, h, 6.674, 7.857, tan, cream, 'fern', 2);
    B(.079,-.154,1.221,.484,.066,1.584,sea);
    B(.072,-.179,1.522,.497,-.127,1.603,iron);
    panel(.128,.439,-.157,1.421,1.495,cream);
    for(const z of [.222,.439,.608])mould(w-.459,w-.172,-.122,.013,z,z+.051,tin);
    mould(0.041, w - 0.039, -0.423, 0.027, 2.823, 2.948, sea);
    for (const x of [0.063, w - 0.061]) rod(v(x, -0.36, 2.838), v(x, -0.052, 3.337), 0.031, tin, 6);
    peak(0.073, w - 0.061, h, red, shingle, cream);
  } else if (k === 3) {
    const d = 2.181;
    panel(0, 1.119, 0, 0, 3.207, red);
    door(1.119, 3.243, 3.207, red, sea, null, 0.208, true);
    inset(0, 3.243, 3.207, 5.933, 3.779, 5.479, red, cream, 'blind', 2);
    inset(0, 3.243, 5.933, h, 6.548, 7.874, red, cream, 'desk', 2);
    for (const [l, r, f] of [
      [3.243, 6.836, 'curtain'],
      [6.836, 10.284, 'sink'],
      [10.284, 13.247, 'desk'],
      [13.247, w, 'fern'],
    ]) {
      inset(l, r, 0, 3.207, f === 'sink' ? 1.325 : 0.965, 2.638, red, cream, f, 2);
      inset(l, r, 3.207, 5.933, 3.966, 5.464, red, cream, f === 'fern' ? 'shade' : 'curtain', 2);
      inset(l, r, 5.933, h, 6.59, 7.869, red, sea, 'blind', 2);
    }
    for (const x of [0.877, 3.412]) post(x, -1.371, red, cream, 2.809);
    B(0.642, -1.584, 2.735, 3.637, 0.085, 2.93, sea);
    B(1.469, -2.328, 0.132, 2.9, 0.065, 0.145, ash);
    for (const x of [5.232, 12.163]) B(x - 0.342, 1.35, h - 0.118, x + 0.344, 1.922, h + 0.817, wine);
  } else if (k === 4) {
    for (const [l, r, f] of [
      [0, 3.154, 'desk'],
      [3.154, 7.21, 'sink'],
      [7.21, w, 'curtain'],
    ]) {
      inset(l, r, 0, 3.205, 1.171, 2.795, red, cream, f, 2);
      inset(l, r, 3.205, 5.889, 3.991, 5.461, red, cream, 'blind', 2);
      inset(l, r, 5.889, h, 6.674, 7.871, red, cream, 'shade', 2);
    }
  } else panel(0, w, 0, 0, h, red);
  if (w > 1.57) {
    mould(0, w, -0.141, 0.018, h - 0.118, h + 0.049, tin);
    scupper(w - 0.143, -0.146, h, iron);
  }
}
function home(l, r, h, c, frame, f, n = 2) {
  inset(l, r, 0, 3.394, f === 'sink' ? 1.218 : 0.874, 2.816, c, frame, f, n);
  inset(l, r, 3.394, 6.736, 4.148, 6.058, c, frame, f === 'fern' ? 'desk' : 'curtain', n);
  inset(l, r, 6.736, h, 7.738, h - 0.593, c, frame, f === 'blind' ? 'curtain' : 'shade', n);
}
function eastHouse(k, w, h) {
  const rec = {
    10: [14, 1.516, plum, 0.894, 5.372],
    12: [16, 1.771, sea, 0.842, 5.921],
    14: [18, 4.919, black, 0.982, 5.517],
    16: [20, 1.712, navy, 1.052, 6.053],
    18: [22, 1.445, redOak, 1.032, 5.612],
    20: [24, 1.566, sea, 1.027, 7.13],
  }[k];
  if (rec) {
    const [no, x, frame, span, d] = rec;
    const a = x - span,
      b = x + span;
    door(a, b, 3.394, buff, frame, no, 0.226, no === 14 || no === 24);
    inset(a, b, 3.394, 6.736, 4.316, 5.98, buff, frame, 'shade');
    inset(a, b, 6.736, h, 7.714, 9.465, buff, frame, 'curtain');
    if (a < 1.294) panel(0, a, 0, 0, h, buff);
    else home(0, a, h, buff, iron, 'tea', 3);
    if (w - b < 1.364) panel(b, w, 0, 0, h, buff);
    else home(b, w, h, buff, iron, 'desk', 3);
    B(x - 0.723, -d, 0.109, x + 0.723, 0.027, 0.147, ash);
    for (let y = -d + 0.219; y < -0.12; y += 1.212) roofPanel(x - 0.724, x + 0.724, y, y + 0.026, 0.149, gravel);
    B(a, -0.93, 2.747, b, 0.023, 2.879, frame);
    for (const p of [a + 0.139, b - 0.14]) rod(v(p, -0.881, 2.854), v(p, -0.069, 3.245), 0.024, frame, 6);
    panel(x - 0.533, x - 0.339, -0.964, 2.746, 2.878, brass);
    if (no === 14 || no === 18 || no === 22) for (const p of [a + 0.112, b - 0.11]) pilaster(p, 2.731, wine, limestone);
  } else if (k === 22) {
    home(0, w, h, buff, iron, 'fern');
  } else if (k === 9) {
    // Keep the shallow Bulwer side entrances and the existing narrow
    // on-street pavement. These accesses do not receive Soho numbers.
    const unit = w / (3.124 * 2 + 1.973 * 2 + 2.896 * 3);
    let a = 0;
    for (const [n, size, f] of [
      [0, 3.124, 'tea'],
      [1, 1.973, 'plain'],
      [2, 2.896, 'fern'],
      [3, 3.124, 'desk'],
      [4, 2.896, 'sink'],
      [5, 1.973, 'fan'],
      [6, 2.896, 'curtain'],
    ]) {
      const d = a + unit * size;
      if (n === 1 || n === 5) {
        door(a, d, 3.394, buff, n === 1 ? brown : sea, null, 0.21, n === 5);
        inset(a, d, 3.394, 6.736, 4.169, 6.116, buff, iron, 'shade');
        inset(a, d, 6.736, h, 7.592, 9.475, buff, iron, 'blind');
        B(a + 0.041, -0.408, 2.887, d - 0.042, 0.031, 2.991, n === 5 ? sea : oak);
      } else {
        const mid={0:'fern',2:'tea',3:'curtain',4:'shade',6:'desk'}[n],
          top={0:'shade',2:'blind',3:'tea',4:'desk',6:'curtain'}[n];
        inset(a,d,0,3.394,n===4?1.218:.874,2.816,buff,iron,f,n===0?3:2);
        inset(a,d,3.394,6.736,n===6?4.331:4.148,6.058,buff,iron,mid,n===2?3:2);
        inset(a,d,6.736,h,7.738,h-.593,buff,iron,top,n===4?1:n===6?3:2);
        // The south return faces Bulwer. Its two entrances are kept
        // separate from the six numbered entrances along Soho.
        const centre=(a+d)/2, half=(d-a)*.363;
        if(n===0){
          B(centre-half+.029,1.523,1.212,centre+half-.039,1.882,1.654,sea);
          B(centre-.542,1.201,1.294,centre-.181,1.556,1.529,cream);
          for(const u of [centre-.426,centre+.363])pole(u,.696,.917,1.203,.046,navy,7);
          B(centre-.531,.47,1.19,centre+.491,.883,1.242,oak);
          pole(centre-.217,.711,1.239,1.436,.063,pale,8);
          pole(centre+.137,.643,1.239,1.339,.073,wine,8);
        }
        if(n===2){
          for(const u of [centre-.471,centre+.406])B(u,.974,.874,u+.079,1.516,1.598,brown);
          B(centre-.512,.912,1.541,centre+.548,1.556,1.621,oak);
          for(const [u,h,m]of [[-.253,2.011,wine],[-.144,1.967,sea],[.061,1.937,slate],[.143,2.133,pale]])
            B(centre+u,1.022,1.62,centre+u+.072,1.319,h,m);
        }
        if(n===3){
          B(centre-.127,1.616,.874,centre+.097,1.691,1.259,navy);
          panel(centre-.242,centre+.248,1.085,1.088,1.374,tin);
          B(centre+.523,.826,.939,centre+.724,1.117,.984,brown);
          pole(centre+.611,.906,.983,1.456,.017,brass,7);
          rod(v(centre+.611,.906,1.401),v(centre+.593,.87,1.609),.153,cream,8,.074);
        }
        if(n===0||n===3||n===4){
          const z=n===0?5.726:n===3?5.478:5.871;
          B(centre-half+.027,.192,z,centre+half-.038,.256,z+.038,n===4?sea:iron);
          if(n===0||n===4){
            const u=centre+(n===4?-.378:.383);
            B(u-.037,.208,7.738,u+.028,.284,h-.598,n===4?navy:brown);
          }
        }
        if(n===6||n===4){
          const x=(a+d)*.5;
          if(n===6){
            B(x-.334,1.193,1.086,x+.476,1.493,1.196,pale);
            B(x-.793,1.772,.875,x+.851,1.893,2.56,sea);
            B(x-.441,1.472,1.109,x+.602,1.736,1.538,brown);
            panel(x-.378,x+.506,1.464,1.174,1.482,pale);
            B(x-.556,1.683,1.882,x+.387,1.825,2.328,oak);
            panel(x-.49,x+.327,1.678,1.926,2.263,pale);
            pole(x+.523,.758,.875,2.097,.023,iron,6);
            rod(v(x+.523,.758,2.003),v(x+.523,.758,2.241),.217,cream,8,.104);
          }else{
            for(const p of [x-.618,x+.574])B(p-.041,1.646,1.218,p+.039,1.891,1.673,iron);
            B(x-.71,1.637,1.473,x+.729,1.863,2.48,navy);
            B(x-.686,1.453,1.751,x+.695,1.68,1.816,oak);
            for(const dx of [-.522,-.314,.173])pole(x+dx,1.549,1.814,dx>0?2.166:2.061,.074,cream,7);
          }
        }
        if(n===0||n===3||n===6){
          const x=(a+d)*.5,p=n===0?x-.239:x+.172;
          panel(a+(d-a)*.151,d-(d-a)*.151,1.927,4.254,5.987,n===0?sea:n===3?wine:pale);
          if(n!==6){
            B(p-.367,.907,4.148,p+.329,1.476,4.816,n===0?redOak:navy);
            for(const h of [4.217,4.512])panel(p-.341,p+.302,.9,h,h+.248,pale);
          }else {
            panel(x-.391,x+.409,1.913,5.317,5.761,navy);
            panel(x-.328,x+.337,1.908,5.382,5.699,buff);
          }
          if(n!==3){
            const u=n===0?a+.549:d-.659;
            B(u,.719,7.738,u+.221,1.931,h-.594,n===6?brown:navy);
            panel(x-.302,x+.317,1.923,8.261,9.19,n===6?sea:wine);
          }
        }
        if(n===2||n===4){
          const q=a+(d-a)*.369;
          B(q-.053,1.612,4.148,q+.053,1.937,6.057,iron);
          panel(q+.053,d-(d-a)*.149,1.92,4.317,5.867,sea);
        }
      }
      if (n === 3 || n === 6) {
        B(a + 0.249, -0.364, 0.608, d - 0.254, -0.026, 0.813, wine);
        for(const p of [a+.437,d-.461]){
          B(p-.049,-.326,.564,p+.051,.032,.635,iron);
          rod(v(p,-.286,.586),v(p,.021,.453),.026,iron,5);
        }
        if(n===3)florist((a+d)*.5,-.184,.813,4);
        else {
          // A low planter on the second sill, clear of the narrow footway.
          B(a+.381,-.327,.813,d-.403,-.07,.943,oak);
          B(a+.415,-.303,.943,d-.427,-.103,.959,brown);
          for(const [f,h,dx] of [[.236,1.201,-.151],[.317,1.317,.138],[.402,1.103,-.071],[.562,1.339,.071],[.702,1.184,.187]]){
            const x=a+(d-a)*f;
            rod(v(x,-.198,.946),v(x+dx,-.222,h),.088,h>1.2?leaf:moss,4,.013);
          }
        }
      }
      a = d;
    }
  } else if ([0, 4, 8].includes(k)) {
    const n = k === 8 ? 3 : 2;
    for (let i = 0; i < n; i++) home((w * i) / n, (w * (i + 1)) / n, h, tan, cream, i === 0 ? 'sink' : 'shade');
  } else panel(0, w, 0, 0, h, tan);
  if (w > 1.067) {
    // The continuous base must return at both jambs, not cross the pane.
    if (rec) {
      const a = rec[1] - 0.578,
        b = rec[1] + 0.578;
      mould(0, a, -0.066, 0.025, 0.441, 0.537, limestone);
      mould(b, w, -0.066, 0.025, 0.441, 0.537, limestone);
    } else if (k !== 9) mould(0, w, -0.066, 0.025, 0.441, 0.537, limestone);
    for (const z of [3.314, 6.666, h - 0.16]) mould(0, w, -0.066, 0.025, z, z + 0.096, limestone);
    mould(0, w, -0.157, 0.123, h - 0.07, h + 0.076, iron);
    if (w > 3.661) scupper(0.111, -0.088, h, slate);
  }
}
function sohoWindow(l, r, h, c, n, trim, finish) {
  const step = h / n;
  for (let i = 0; i < n; i++) {
    const b = step * i,
      t = b + step;
    inset(
      l,
      r,
      b,
      t,
      b + (i === 0 ? 0.758 : 0.531),
      t - 0.48,
      c,
      navy,
      i === 0 ? finish : i === 1 ? 'curtain' : 'shade',
      r - l > 3.17 ? 3 : 2,
      trim,
    );
  }
  for (let i = 1; i < n; i++) mould(l, r, -0.061, 0.029, step * i - 0.107, step * i + 0.05, trim);
}
function phoebeOnQueen(k, w, h) {
  const c = k === 23 ? pale : red;
  if (k === 23 || k === 25) {
    const stone = k === 23,
      n = stone ? 7 : 6;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        b = (w * (i + 1)) / n,
        x = (a + b) / 2;
      if (stone && (i === 0 || i === 5)) {
        const no = i === 0 ? 25 : 11;
        chamber(a, b, 0.161, 3.508, 0, 3.574, ash, buff, cream, cast);
        springDoor(x - 0.982, x + 0.982, 0.167, 0.184, 2.985, black, String(no), true);
        panel(a, x - 0.982, 0.163, 0.171, 3.068, windowGlass);
        panel(x + 0.982, b, 0.163, 0.171, 3.068, windowGlass);
        mould(a, b, -0.029, 0.173, 2.916, 3.518, navy);
        letters(no + ' SOHO', x, -0.073, 3.208, 1.417, 0.207, pale);
        for (const u of [a + 0.08, b - 0.084]) {
          mould(u - 0.073, u + 0.073, -0.184, 0.243, 0.156, 3.551, c);
          pole(u, -0.224, 1.864, 2.412, 0.09, cream, 6);
        }
        B(a + 0.124, 2.417, 0.185, b - 0.122, 3.128, 0.812, oak);
        B(a - 0.083, -0.997, 3.448, b + 0.086, 0.473, 3.616, pale);
        B(x - 1.099, -12.771, 0.126, x + 1.081, 0.064, 0.147, ash);
        for (let z = 3.496; z < h - 0.196; z += 3.779)
          inset(a, b, z, Math.min(h, z + 3.779), z + 0.635, z + 3.314, c, iron, 'shade', 3);
      } else {
        sohoWindow(a, b, h, c, 4, stone ? limestone : cream, i === 0 ? 'desk' : i === 3 ? 'fern' : 'curtain');
        if (!stone && [0, 3, 5].includes(i)) {
          for (let j = 1; j < 4; j++) {
            const z = (j * h) / 4;
            B(a + 0.156, -0.586, z - 0.115, b - 0.163, 0.032, z + 0.126, pale);
            rail(a + 0.204, b - 0.211, -0.533, z + 0.107, 0.829, navy);
          }
        }
      }
      pilaster(a + 0.088, h, c, limestone);
    }
    B(0, -0.244, h - 0.313, w, 0.137, h - 0.08, limestone);
    B(0, -0.463, h - 0.097, w, 0.173, h + 0.109, pale);
  } else if ([0, 4, 8, 12, 16, 17].includes(k)) {
    const cnt = Math.max(1, Math.round(w / 3.681));
    for (let i = 0; i < cnt; i++)
      sohoWindow((w * i) / cnt, (w * (i + 1)) / cnt, h, red, 4, limestone, i === 0 ? 'sink' : 'shade');
  } else if (w > 3.112) {
    const n = Math.ceil(w / 3.711);
    // Rear bays are continuous glazed rooms, with recessed inner blinds.
    chamber(0, w, 0.178, h, 0.007, 2.281, ash, buff, cream, cast);
    panel(0, w, 0.123, 0.17, h, windowGlass);
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        r = ((i + 1) * w) / n;
      mould(a, a + 0.316, -0.073, 0.314, 0.145, h, red);
      for (let z = 0.242; z < h - 0.176; z += h / 4) {
        mould(a, r, -0.066, 0.321, z, z + 0.86, red);
        panel(a + 0.267, r - 0.115, 0.731, z + 2.85, Math.min(z + 3.321, h), cast);
        mould((a + r) / 2 - 0.032, (a + r) / 2 + 0.037, 0.055, 0.172, z + 0.793, Math.min(h, z + h / 4), iron);
      }
    }
  } else panel(0, w, 0, 0, h, c);
}
export function sohoFront(id, k, w, h) {
  if (id === 141032) huron(k, w, h);
  else if (id === 141418) eastHouse(k, w, h);
  else if (id === 141409) phoebeOnQueen(k, w, h);
  else return false;
  return true;
}
function railLine(a, b, h, c) {
  section(v(...a), v(...b), (w) => rail(0, w, 0, 0.179, h, c, 0.17));
  block(a[0] - 0.042, a[1] - 0.042, b[0] + 0.042, b[1] + 0.042);
}
function border(x, y, w, d, h) {
  B(x, y, 0.119, x + w, y + d, 0.266, wine);
  B(x + 0.051, y + 0.049, 0.251, x + w - 0.054, y + d - 0.053, 0.277, soil);
  if (w > d) shrubLine(x + 0.061, x + w - 0.061, y + d / 2, 0.273, h);
  else section(v(x + w / 2, y), v(x + w / 2, y + d), (span) => shrubLine(0.071, span - 0.069, 0, 0.273, h));
  if (h > 0.579) block(x + 0.053, y + 0.053, x + w - 0.053, y + d - 0.053);
}
function garage(a, b, c, d, top, coat) {
  B(a, b, 0.138, c, d, top, coat);
  block(a, b, c, d);
  B(a - 0.125, b - 0.126, top - 0.042, c + 0.124, d + 0.136, top + 0.109, shingle);
  section(v(c, d), v(a, d), (w) => {
    const n = Math.max(1, Math.floor(w / 2.859));
    for (let j = 0; j < n; j++) {
      const l = (w * j) / n + 0.196,
        r = (w * (j + 1)) / n - 0.197;
      mould(l, r, -0.107, 0.011, 0.143, 2.449, iron);
      for (let z = 0.203; z < 2.344; z += 0.369) mould(l + 0.04, r - 0.047, -0.152, -0.064, z, z + 0.319, cream);
      mould(l - 0.104, r + 0.091, -0.178, 0.038, 2.453, 2.572, cast);
    }
  });
}
// The garden runs alongside the two slanted sidewalk panels. A
// straight rectangular edge left a gap in the south and crossed the
// joint bed by 10 mm at the north. Keep the side of the soil visible.
function sohoEastLawn(){
  const road=southRoads.find(r=>r.name==='Soho St');
  const low=-430.472,high=-354.973;
  const rows=[low,...pavingMasks([road],low,high).map(q=>q.t).filter(y=>y<high),high];
  const row=y=>{
    const [x,r,w]=sectionAt(road,y),l=x+r+w;
    return [v(l,y,.136),v(263.127,y,.136),v(l,y,.118),v(263.127,y,.118)];
  };
  const points=rows.map(row);
  for(let i=1;i<points.length;i++){
    const [a,b,c,d]=points[i-1],[e,f,g,h]=points[i];
    quad(a,b,f,e,leaf);
    quad(c,g,h,d,leaf);
    quad(c,a,e,g,leaf);
    quad(d,h,f,b,leaf);
  }
  const [a,b,c,d]=points[0],[e,f,g,h]=points.at(-1);
  quad(c,d,b,a,leaf);
  quad(g,e,f,h,leaf);
}
export function sohoGardens() {
  group('休伦街东侧后巷 · Huron and Phoebe yard lane');
  yardCover(162.797, -292.871, 0.046, 232.062, -288.201, 0.132, gravel);
  B(162.814, -288.216, 0.019, 171.295, -277.886, 0.135, leaf);
  yardCover(169.781, -290.396, 0.119, 174.94, -287.303, 0.14, ash);
  B(162.894, -282.962, 0.128, 170.81, -281.475, 0.146, ash);
  for (let x = 163.172; x < 170.415; x += 1.215) roofPanel(x, x + 0.03, -282.962, -281.475, 0.148, gravel);
  railLine([163.11, -281.128], [163.11, -278.207], 0.861, iron);
  railLine([163.14, -287.804], [163.14, -287.019], 0.862, iron);
  railLine([163.14, -284.967], [163.14, -283.449], 0.862, iron);
  B(162.863, -286.664, 0.129, 170.721, -285.227, 0.146, ash);
  for (let x = 163.157; x < 170.463; x += 1.216) roofPanel(x, x + 0.023, -286.666, -285.229, 0.148, gravel);
  border(164.063, -280.766, 3.306, 0.65, 0.53);
  border(164.726, -287.715, 3.948, 0.672, 0.564);
  yardCover(162.956, -305.271, 0.033, 231.384, -292.866, 0.122, leaf);
  yardCover(188.292, -288.196, 0.037, 231.552, -277.916, 0.128, leaf);
  yardCover(219.153, -287.838, 0.111, 231.578, -277.813, 0.139, gravel);
  B(163.221, -322.594, 0.081, 167.805, -304.379, 0.126, leaf);
  railLine([163.582, -321.826], [163.582, -305.516], 0.86, wine);
  garage(177.878, -303.857, 186.666, -294.096, 3.068, red);
  garage(187.274, -303.971, 195.194, -293.87, 3.474, buff);
  garage(199.6, -303.44, 206.678, -293.732, 3.223, red);
  for (const x of [170.117, 174.672, 212.123, 226.028]) {
    B(x - 0.073, -303.751, 0.123, x + 0.079, -294.619, 1.376, oak);
    block(x - 0.071, -303.721, x + 0.078, -294.666);
  }
  group('苏豪街两侧前庭 · Soho and Bulwer front courts');
  B(228.59, -408.129, 0.103, 238.296, -377.822, 0.139, leaf);
  sohoEastLawn();
  B(227.886, -408.13, 0.113, 238.396, -406.837, 0.142, ash);
  B(232.927, -408.128, 0.118, 234.513, -377.861, 0.143, ash);
  for (let y = -407.923; y < -378.426; y += 1.334) roofPanel(232.939, 234.492, y, y + 0.028, 0.145, gravel);
  B(235.099, -407.086, 0.119, 238.677, -404.014, 0.153, ash);
  B(249.122, -374.508, 0.123, 261.011, -371.686, 0.145, ash);
  for (const [a, b] of [
    [-429.15, -418.172],
    [-411.854, -406.422],
    [-399.5, -385.503],
    [-369.71, -356.112],
  ]) {
    border(250.848, a, 0.813, b - a, 0.612);
    railLine([253.174, a], [253.174, b], 0.913, iron);
  }
  for (const [x, y, w, d] of [
    [230.564, -405.09, 1.832, 0.72],
    [230.436, -400.814, 1.925, 0.67],
    [230.504, -395.239, 1.863, 0.689],
    [230.249, -388.163, 1.921, 0.651],
    [230.458, -384.799, 1.927, 0.657],
    [235.715, -402.54, 1.226, 4.822],
    [235.985, -393.66, 1.081, 5.968],
    [235.774, -383.139, 1.109, 3.307],
  ]) {
    border(x, y, w, d, 0.506);
  }
}
