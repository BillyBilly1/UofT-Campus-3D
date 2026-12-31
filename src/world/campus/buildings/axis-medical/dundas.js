import {quad,v} from '../park-east/common.js';
import {
  edge,
  group,
  M,
  rod,
  shift,
  shop,
  reveal,
  letters,
  screen,
  vents,
  coping,
  shell,
  plant,
  store,
  hood,
  ribbon,
  ice,
  warm,
  light,
  red,
  blue,
  granite,
  zinc,
  aluminium,
  metal,
  teal,
  cloud,
  prism,
  ink,
  stone,
  bronze,
  gold,
} from './components.js';

import { hedge } from '../design.js';
const dark = new M(0x242832, 0.39),
  bronzeGlass = new M(0x507287, -7),
  crimson = new M(0xb21232, 0.176),
  frost = new M(0xcdd5d5, 0.244),
  plum = new M(0x4e3542, 0.18),
  terrazzo = new M(0x7f554d, 0.024),
  sand = new M(0xb69b8e, 0.0213),
  ins = new M(0xd7203c, 0.19),
  charcoal = new M(0x282829, 0.25),
  blackstone = new M(0x38373e, 0.0224),
  green = new M(0x266054, 0.271),
  yellow = new M(0xe4b53b, 0.167);

// The view in 164 at 645–678 s is from the south and west. The CIBC
// branch occupies the full double-height corner under the black transfer
// members. Dundas address 460 and the north cafe are separate from the
// residential lobby and St Patrick station.
function cornerBank(f) {
  const w = f.width;
  shop(shift(f, -0.49), 0.186, 6.351, [], dark, 1.352, 0x625a51);
  for (let j = 0; j < w - 0.41; j += 1.352) {
    const l = Math.min(w - 0.027, j + 1.333);
    f.panel(j + 0.029, l, 0.63, 3.477, -0.421, frost);
    f.panel(j + 0.029, l, 3.77, 4.523, -0.415, crimson);
  }
  f.ledge(0, w, 0.169, 0.603, -0.62, 0.11, blackstone);
  f.ledge(0, w, 6.339, 6.732, -0.713, 0.448, dark);
  for (const x of [0.391, w - 0.391]) {
    f.ledge(x - 0.395, x + 0.395, 0.159, 6.579, -0.73, 0.404, dark);
    for (let z = 1.23; z < 6.16; z += 1.208) f.ledge(x - 0.392, x + 0.392, z, z + 0.021, 0.389, 0.415, metal);
  }
  const c = w * 0.5;
  f.ledge(c - 1.079, c + 1.079, 4.672, 6.201, -0.577, 0.052, crimson);
  letters(f, 'CIBC', c, 5.278, 1.161, 0.346, 0.063, ice);
  for (const t of [-1, 1])
    for (const s of [-1, 1])
      rod(f.at(c + 0.761 * t, 5.436, 0.078), f.at(c + 0.944 * t, 5.436 + s * 0.201, 0.078), 0.028, ice, 5);
}
function bankSouth(f) {
  const w = f.width;
  cornerBank(f);
  f.ledge(-0.24, w + 0.28, 0.071, 1.066, -0.39, 0.568, blackstone);
  f.ledge(-0.281, w + 0.321, 1.062, 1.139, -0.486, 0.659, granite);
  for (let x = 3.12; x < w - 1; x += 7.75) {
    rod(f.at(x - 0.748, 1.084, 0.023), f.at(x + 1.477, 6.494, 0.023), 0.47, dark, 4);
    rod(f.at(x - 0.748, 1.085, -0.649), f.at(x - 0.748, 1.085, 0.334), 0.491, metal, 4);
  }
  for (let x = 1.839; x < w; x += 1.816) f.panel(x, x + 0.016, 0.119, 1.041, 0.584, granite);
  for (let k = 0; k < 11; k++) {
    const x = w - 1.339 - k * 0.388;
    f.ledge(x - 0.126, x + 0.126, 0.582, 0.791, 0.561, 0.623, metal);
    rod(f.at(x, 0.697, 0.62), f.at(x, 0.697, 0.724), 0.082, aluminium, 9, 0.069);
    rod(f.at(x, 0.697, 0.72), f.at(x, 0.697, 0.735), 0.061, warm, 8);
  }
  for (const [a, b] of [
    [1.2, 5.33],
    [9.58, 15.97],
    [17.62, 25.93],
  ])
    hedge(f.at(a, 1.116, 0.141), f.at(b, 1.116, 0.141), 0.445, 0.536, 0x53823b, 7);
}
function streetLobby(f) {
  const w = f.width;
  shop(shift(f, -0.471), 0.173, 5.346, [3.166, 6.231], ink, 1.343, 0x675344);
  f.ledge(0, w, 5.333, 6.753, -0.798, 0.364, metal);
  hood(f, w * 0.5, 4.287, w - 0.21, 2.916, ink);
  letters(f, '488', w * 0.5, 4.889, 2.642, 0.881, 0.421, ice);
  f.ledge(0.18, w - 0.18, 0.19, 0.231, -0.94, 1.453, granite);
  for (const x of [1.088, w - 1.086])
    for (let k = 0; k < 8; k++)
      f.ledge(x - 0.478 + k * 0.131, x - 0.397 + k * 0.131, 0.273, 4.21, -0.57, 0.199, bronze);
}
function officeScreens(f, z, h, rows) {
  const w = f.width,
    c = Math.max(1, Math.round(w / 1.49));
  screen(f, z, h, rows, c, prism, metal, bronzeGlass);
  for (let j = 0; j <= c; j += 4) {
    const x = (j * w) / c;
    f.ledge(x - 0.021, x + 0.021, z, h, 0.006, 0.134, zinc);
  }
  for (let j = 1; j < rows; j += 2) {
    const a = z + (j * (h - z)) / rows;
    f.ledge(0, w, a - 0.234, a - 0.191, 0.008, 0.166, zinc);
  }
}
function residences(f, i, z, h) {
  const w = f.width,
    top = h - 3.89;
  if (i === 2 || i === 0) {
    for (const [a, b] of [
      [0, 5.308],
      [w - 5.308, w],
    ]) {
      screen(shift(f, 0.22, a, b), z, h, 35, 4, cloud, metal, zinc);
      for (const x of [a, b]) f.ledge(x - 0.108, x + 0.108, z, h, -0.14, 0.658, aluminium);
    }
    const a = 5.3,
      b = w - 5.3;
    const full = shift(f, -0.752, a, b);
    screen(full, z, top, 34, 16, teal, ink, metal);
    for (let j = 0; j < 34; j++) {
      const l = z + ((top - z) * j) / 34;
      f.ledge(a, b, l, l + 0.204, -0.936, 1.407, metal);
      f.ledge(a, b, l + 0.198, l + 1.218, 1.239, 1.317, bronzeGlass);
      f.ledge(a, b, l + 1.204, l + 1.251, 1.216, 1.35, zinc);
      for (let k = 0; k <= 10; k++) {
        const x = a + (k * (b - a)) / 10;
        f.panel(x - 0.027, x + 0.027, l + 0.194, l + 1.211, 1.337, blackstone);
        if (k === 3 || k === 7) f.ledge(x - 0.055, x + 0.055, l + 0.226, l + (top - z) / 34, -0.78, 1.08, aluminium);
      }
    }
    vents(shift(f, 0, a, b), top, h, dark);
  } else {
    screen(f, z, top, 34, 19, prism, metal, zinc);
    for (const x of [1.98, 3.935, 7.105, w - 7.105, w - 3.935, w - 1.98])
      f.ledge(x - 0.042, x + 0.042, z, h, -0.102, 0.314, aluminium);
    screen(f, top, h, 1, 19, teal, ink, dark);
  }
  coping(f, h, aluminium);
}
export function university488() {
  group('大学大道488号 · 488 University / Residences, CIBC and Avenue Cafe');
  shell('488Base', (f, i, z, h) => {
    const w = f.width;
    if (i === 2) bankSouth(f);
    else if (i === 1) cornerBank(shift(f, 0, 42.71, w));
    else {
      shop(shift(f, -0.457), 0.183, 6.339, i === 3 ? [13.4, 17.2, 33.72, 41.69] : [11.46, 15.32], metal, 1.529);
      for (let x = 0; x < w - 0.65; x += 6.354) f.ledge(x, x + 0.647, 0.146, 6.72, -0.627, 0.344, dark);
      f.ledge(0, w, 6.326, 6.734, -0.686, 0.284, dark);
      if (i === 3) {
        hood(f, 15.912, 4.763, 14.559, 3.178, dark);
        for (const t of [3.84, 11.18, 21.62, 28.87, 35.92, 43.67])
          rod(f.at(t - 1.104, 0.165, 0.101), f.at(t + 1.394, 6.645, 0.101), 0.428, dark, 4);
      }
    }
    if (i === 1) {
      screen(shift(f, 0, 42.71, w), 6.725, 16.691, 3, 6, teal, ink, dark);
    } else screen(f, 6.722, 16.691, 3, Math.round(w / 1.007), teal, ink, dark);
    officeScreens(f, 16.689, h, 17);
    coping(f, h, metal);
  });
  shell('488Podium', (f, i, z, h) => {
    const w = f.width;
    if (i === 1) {
      shop(shift(f, -0.227, 0, 6.78), 0.17, 6.704, [], metal, 1.133);
      store(shift(f, -0.228, 6.78, 18.22), 'AVENUE CAFE BISTRO', dark, ice, 'cafe', 5.168, 0.708);
      f.ledge(6.779, 18.226, 5.156, 6.726, -0.313, 0.063, dark);
      hood(f, 12.516, 3.876, 10.471, 1.054, metal);
      shop(shift(f, -0.424, 18.22, 23.54), 0.17, 6.726, [], ink, 1.375);
      streetLobby(shift(f, 0, 23.54, 33.336));
      shop(shift(f, -0.291, 33.336, 36.967), 0.17, 6.715, [], ink, 1.296);
      // The St Patrick public entrance at 480 has its own vestibule.
      // Avoid running the bank's red fascia behind the transit blade.
      shop(shift(f, -0.713, 36.967, 41.925), 0.163, 4.681, [1.711, 3.245], dark, 1.431);
      f.ledge(36.967, 41.925, 3.723, 4.684, -0.682, 0.045, dark);
      f.ledge(41.83, 42.016, 0.154, 4.681, -0.801, 0.23, metal);
      store(shift(f, -0.359, 42.016, w), 'CIBC', crimson, ice, 'bank', 4.681, 0.254);
      reveal(f, 36.98, w, 4.674, 6.738, {
        frame: dark,
        glass: teal,
        divisions: 8,
        plane: -0.426,
        depth: 2.15,
        sill: false,
      });
      for (const x of [0, 6.784, 18.223, 23.524, 33.33, 36.998, w - 0.04])
        f.ledge(x - 0.216, x + 0.216, 0.145, 6.727, -0.551, 0.446, dark);
    } else if (i === 2) cornerBank(f);
    else if (i === 0) shop(f, 0.16, 6.725, [], ink, 1.34);
    else if (i === 3) {
      screen(shift(f, 0, w - 5.08, w), 0.16, h, 4, 4, teal, ink, metal);
      return;
    }
    screen(f, 6.721, h, 3, Math.round(w / 1.091), teal, dark, metal);
    for (let x = 0.25; x < w; x += 1.088) f.ledge(x, x + 0.056, 6.447, h, -0.132, 0.361, ink);
    f.ledge(0, w, 6.555, 6.756, -0.211, 0.387, dark);
    coping(f, h, dark);
  });
  shell('488Homes', residences);
  shell('488Plant', (f, i, z, h) => {
    vents(f, z, h);
    coping(f, h);
  });
  plant(905, -944, 207.8, 1.539, 4);
}

function insMarket(f) {
  const w = f.width,
    c = w / 2;
  store(f, '', ins, ice, 'retail', 4.268, 0.36);
  f.ledge(0, w, 3.23, 4.316, -0.221, 0.187, ice);
  f.ledge(0.044, w - 0.044, 3.301, 4.27, 0.18, 0.249, ins);
  letters(f, 'INS', c, 3.549, Math.min(w * 0.766, 1.55), 0.55, 0.267, ice);
  f.panel(c - 0.781, c + 0.781, 3.421, 3.529, 0.277, ice);
  letters(f, 'MARKET', c, 3.434, 1.083, 0.065, 0.285, ink);
}
function sandwichBoard(f, x, d, name, sub, m, fg) {
  const w = 0.704;
  f.ledge(x - w / 2, x + w / 2, 0.248, 1.22, d, d + 0.096, m);
  for (const t of [x - w / 2, x + w / 2]) {
    for (const s of [-1, 1]) rod(f.at(t, 0.18, d + s * 0.275), f.at(t, 1.26, d + 0.028), 0.021, ink, 5);
  }
  letters(f, name, x, 0.779, 0.587, 0.125, d + 0.117, fg);
  letters(f, sub, x, 0.494, 0.556, 0.128, d + 0.117, yellow);
}
function groundArcade(f, z, h) {
  f.ledge(0, f.width, z, h, -1.654, 0.356, terrazzo);
  for (let x = 0; x < f.width - 0.492; x += 0.465) f.ledge(x, x + 0.032, z - 0.049, z, -1.647, 0.333, zinc);
}
// 250 Dundas W. OID 141574 and 141571 share a wall. Follow the
// exposed footprint once, leaving the broad recessed entrance open.
// The old per-elevation ledges crossed at the angled storefronts and
// ran a yellow spur out of the party wall into the adjacent doorway.
function arcadeNosing() {
  const route=[
    ...[10,11,12].map(i=>edge('m1574',i)),
    ...[4,5,6,7,8,9,10,11,0,1,2].map(i=>edge('m1571',i)),
    ...[0,1,2,3,4,5,6,7,8].map(i=>edge('m1574',i)),
  ];
  // Intersection of both parallel offsets at each surveyed corner.
  const stations=route.map((f,i)=>{
    const a=i?route[i-1].n:f.n, b=f.n;
    const d=1+a.x*b.x+a.y*b.y;
    return (r,z)=>v(f.o.x+r*(a.x+b.x)/d,f.o.y+r*(a.y+b.y)/d,z);
  });
  const end=route.at(-1);
  stations.push((r,z)=>end.at(end.width,z,r));

  // Preserve the 87 mm warning strip and its 11 mm step over stone.
  // The strip, projecting lip and fascia share edges, including the
  // two short returns at either side of the main door.
  function face(a,b,m,u,z,w,h) {
    quad(a(u,z),b(u,z),b(w,h),a(w,h),m);
  }
  for(let i=0;i<route.length;i++){
    const a=stations[i], b=stations[i+1];
    face(a,b,stone,-1.65,.215,.598,.215);
    face(a,b,yellow,.598,.215,.598,.226);
    face(a,b,yellow,.598,.226,.685,.226);
    face(a,b,yellow,.685,.226,.685,.212);
    face(a,b,yellow,.685,.212,.633,.212);
    face(a,b,stone,.633,.212,.633,.111);
    face(a,b,stone,.633,.111,-1.65,.111);
  }
  for(const f of [stations[0],stations.at(-1)]){
    function cap(m,u,z,w,h){
      const ring=[f(u,z),f(w,z),f(w,h),f(u,h)];
      if(f===stations[0])ring.reverse();
      quad(...ring,m);
    }
    cap(stone,-1.65,.111,.598,.215);
    cap(stone,.598,.111,.633,.212);
    cap(yellow,.598,.212,.685,.226);
  }
}
export function dundas250() {
  group('邓达斯西街250号 · 250 Dundas West / Simcoe and Dundas shops');
  arcadeNosing();
  shell('m1574', (f, i, z, h) => {
    const w = f.width;
    if (i === 5) {
      shop(shift(f, -0.365, 0, 20.7), 0.16, 4.383, [5.43, 14.01], dark, 1.37);
      store(shift(f, -0.468, 20.7, 28.486), 'YO DONER', green, ice, 'cafe', 4.289, 0.618);
      insMarket(shift(f, -0.164, 28.486, w));
    } else if (i === 6) insMarket(f);
    else if (i === 7) {
      insMarket(shift(f, -0.329, 0, 4.301));
      store(shift(f, -0.96, 4.301, w), 'CAFE PLENTY', plum, ice, 'cafe', 4.301, 0.233);
      f.ledge(4.294, 4.734, 0.16, 4.38, -1.213, 0.325, terrazzo);
    } else if (i === 9) {
      shop(shift(f, -0.407), 0.17, 4.522, [1.563, 4.956], bronze, 1.673);
      f.ledge(-3.362, w + 3.342, 4.073, 4.64, -0.764, 4.115, aluminium);
      f.ledge(-3.365, w + 3.361, 4.599, 4.82, -0.752, 4.141, ice);
      letters(f, '250', w / 2, 4.153, 1.412, 0.398, 4.17, light);
      for (let x = -2.459; x < w + 3; x += 1.83) rod(f.at(x, 4.062, 2.961), f.at(x, 4.085, 2.961), 0.081, warm, 8);
    } else if (i === 11) {
      store(shift(f, -0.94, 0, 3.766), 'WW SALON', ice, gold, 'retail', 4.34, 0.413);
      store(shift(f, -0.88, 3.766, 7.12), 'MING WIRELESS', ice, red, 'retail', 4.351, 0.566);
      store(shift(f, -0.718, 7.12, w), 'VAPE LAB', ink, ice, 'retail', 4.32, 0.347);
      sandwichBoard(f, 8.554, 0.906, 'VAPE', 'LAB', ice, ink);
    } else if (i === 10) {
      store(shift(f, -0.383), 'A1 PHOTO STUDIO', red, ice, 'retail', 4.37, 0.67);
      sandwichBoard(f, 1.834, 1.722, 'PHOTO', 'COPY', ink, red);
    } else if (i === 8 || i === 12) {
      shop(shift(f, -0.164), 0.16, 4.359, [], bronze, 1.53);
    } else if (w > 1.13) shop(f, 0.16, 4.359, i === 3 ? [7.16] : [], dark, 1.547);
    else f.panel(0, w, z, 4.346, 0, sand);
    if (i === 5 || i === 7 || i === 11) {
      for (const x of [0, w]) f.ledge(x - 0.201, x + 0.201, 0.169, 4.375, -1.266, 0.286, terrazzo);
      if (i !== 5) {
        const a = i === 7 ? 0.387 : w - 0.396;
        f.ledge(a - 0.32, a + 0.32, 0.153, 10.127, -0.33, 0.81, metal);
        for (let j = 0; j < 3; j++) letters(f, '052'[j], a, 4.51 + j * 1.823, 0.582, 1.41, 0.824, ice);
      }
    }
    if (i !== 9) groundArcade(f, 4.328, 5.644);
    else f.panel(0, w, 4.346, 5.646, -0.13, bronze);
    ribbon(f, 5.641, h, 7, i === 9 ? granite : sand, teal, 1.579, bronze, 0.523);
    if (i === 8 || i === 10)
      for (let x = 0.348; x < w; x += 0.507) f.ledge(x, x + 0.049, 5.637, h, -0.216, 0.217, bronze);
    coping(f, h, sand);
  });
  shell('m1571', (f, i, z, h) => {
    const w = f.width;
    if (i === 3) return;
    if (i === 4) store(shift(f, -0.781), 'DENTAL', blue, ice, 'retail', 4.264, 0.346);
    else if (i === 6) {
      store(shift(f, -0.936, 0, 6.002), 'EVEREST NAIL SALON', ice, plum, 'retail', 4.264, 0.71);
      store(shift(f, -0.976, 6.002, w), 'SF INTERNATIONAL', ice, ink, 'retail', 4.264, 0.54);
      f.ledge(6.401, 6.754, 3.346, 4.197, -0.86, 0.077, red);
    } else if (i === 8) store(shift(f, -0.662), 'AAHA', charcoal, gold, 'cafe', 4.264, 0.527);
    else shop(f, 0.153, 4.263, [], ink, 1.621);
    if (i >= 4) for (const x of [0, w]) f.ledge(x - 0.21, x + 0.21, 0.132, 4.541, -1.13, 0.261, sand);
    groundArcade(f, 4.249, 5.132);
    ribbon(f, 5.131, h, 1, sand, teal, 1.431, bronze, 0.576);
    coping(f, h, sand);
  });
  shell('m1573', (f, i, z, h) => {
    vents(f, z, h);
    coping(f, h);
  });
  plant(852.343, -950.68, 33.91, 1.226, 3);
}
