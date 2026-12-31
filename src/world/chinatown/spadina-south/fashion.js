import { spadinaDisplay } from './merchants.js';
// Queen / Bulwer. Four surveyed compounds with different entrance axes,
// brick projections, roofs and opening patterns. Main floor levels match
// the street elevations rather than a fixed commercial storey.
import {
  B,
  v,
  face,
  quad,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  oak,
  daylight,
  bronze,
  section,
  lamp,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  brass,
  black,
  milk,
  redOak,
  mould,
  sill,
  surround,
  chamber,
  flutes,
  courses,
  coping,
  rail,
  utility,
  scupper,
  springDoor,
  litCase,
  nozzle,
  curved,
} from './joinery.js';
import { millWindow, desk, sampleWall, ventilator, stool, factoryBay } from './lofts.js';
import { booth, portal, orange, lemon, pink, ruby, sea, prussian, kiwi, grape } from './display.js';
import { fittings, florist, workout, skinRack } from './fittings.js';
import { apartment } from './centre.js';
const brick = paint(0x995240, 0.0215),
  blush = paint(0xa75b44, 0.0215),
  milkstone = paint(0xcabeb1, 0.0214),
  sand = paint(0xb6a287, 0.0214),
  charcoal = paint(0x36353a, 0.287),
  ink = paint(0x282522, 0.39),
  tan = paint(0xab866c, 0.0214),
  umber = paint(0x774c34, 0.0215);
const warm = paint(0x875c41, 0.0215),
  beige = paint(0xd5c4a6, 0.0214),
  granite = paint(0x74675c, 0.0214),
  green = paint(0x386151, 0.3791),
  blue = paint(0x4a6271, 0.37952),
  shade = paint(0x236653, 0.151);
function bulwer(k, w, h, exposure) {
  const front = k === 0,
    west = k === 1;
  if (!front && !west && k !== 5 && k !== 2) return false;
  const count = front ? 7 : west ? 9 : k === 5 ? 10 : 5;
  const basement = 1.793,
    top = h - 0.758,
    dz = (top - basement) / 6,
    base = basement + dz;
  for (let i = 0; i < count; i++) {
    const l = (i * w) / count,
      r = ((i + 1) * w) / count,
      x = (l + r) / 2;
    const a = l + 0.163 * (r - l),
      b = r - (a - l);
    const portal = (front && i === 3) || (west && i === 7);
    const blocked = exposure((i + 0.5) / count);
    if (portal) {
      const u = front ? black : ink;
      chamber(a, b, 0.145, base, 0, 4.275, cream, granite, front ? milkstone : warm, slate);
      mould(l, a, -0.163, 0.303, 0.131, base, front ? milkstone : warm);
      mould(b, r, -0.152, 0.309, 0.131, base, front ? milkstone : warm);
      springDoor(a + 0.119, b - 0.136, 0.518, 0.175, 3.217, u, '185', front);
      mould(a, b, -0.116, 0.376, 3.215, base, front ? milkstone : warm);
      if (front) {
        B(l + 0.043, -0.919, 3.093, r - 0.076, 0.102, 3.283, u);
        letters('185', x, -0.971, 3.195, 1.04, 0.157, cream, 3, 0.046);
        for (let u of [l + 0.379, r - 0.432]) rod(v(u, -0.89, 3.242), v(u, -0.083, 3.832), 0.023, tin, 5);
        B(x - 0.894, 2.894, 0.165, x + 0.896, 3.691, 1.224, redOak);
        B(x - 0.975, 2.886, 1.211, x + 0.971, 3.766, 1.339, cream);
        lamp(x, -0.161, 2.939, 4.511, 3.36, 0xffd6a1);
      } else {
        ventilator(x, -0.233, 3.557, 1.234, 0.234);
        utility(r - 0.246, -0.269, 1.213);
      }
      for (let u of [a, b - 0.12]) mould(u, u + 0.117, 0.152, 0.635, 0.155, 3.227, u === a ? ink : bronze);
      B(a - 0.095, -0.416, 0.141, b + 0.104, 0.673, 0.183, cast);
    }
    for (let j = -1; j < 6; j++) {
      const z = j === -1 ? 0.083 : basement + dz * j,
        t = j === -1 ? basement : z + dz;
      if (portal && j < 1) continue;
      const skin = front && j <= 0 ? milkstone : warm;
      if (t - 0.163 < blocked) {
        panel(l, r, 0, z, t, skin);
        continue;
      }
      const s = j === -1 ? 0.227 : z + dz * (j === 0 ? 0.217 : 0.137),
        q = t - (j === -1 ? 0.236 : 0.319);
      panel(l, r, 0, z, s, skin);
      panel(l, a, 0, s, q, skin);
      panel(b, r, 0, s, q, skin);
      panel(l, r, 0, q, t, skin);
      chamber(a, b, s, q, 0, 1.618, oak, j <= 0 ? green : blue, skin, cast);
      panel(a, b, 0.193, s, q, windowGlass);
      surround(a + 0.044, b - 0.037, s + 0.051, q - 0.042, 0.103, 0.224, ink, 0.046);
      if (j >= 0) {
        const u = b - 0.194 * (b - a);
        mould(u - 0.021, u + 0.028, 0.119, 0.225, s + 0.053, q - 0.043, ink);
        mould(u, b - 0.034, 0.108, 0.247, s + (q - s) * 0.686, s + (q - s) * 0.686 + 0.049, ink);
        mould(a + 0.051, u, 0.102, 0.238, s + 0.371, s + 0.412, ink);
        const drop = [0.107, 0.074, 0.43, 0.23, 0.17][(j + 2 * i) % 5] * (q - s);
        panel(a + 0.064, b - 0.043, 0.644, q - drop, q, j <= 1 ? shade : cast);
        mould(a + 0.056, b - 0.044, 0.61, 0.658, q - drop - 0.016, q - drop + 0.019, iron);
        if (j < 2 && i % 2 === 0) desk(x, 0.762, s, Math.min(1.348, b - a - 0.23), 'office');
        else if ((i + j) % 3 === 1) B(a + 0.147, 1.266, s, b - 0.217, 1.597, s + 0.421, redOak);
        panel(a + 0.213, b - 0.239, 1.329, q - 0.288, q - 0.181, daylight);
      } else panel(a + 0.052, b - 0.067, 0.721, s, q, shade);
      sill(a, b, s, front ? cream : sand, 0.119);
      if (!front || j >= 1) curved(a - 0.053, b + 0.052, q - 0.104, 0.101, -0.066, 0.052, 0.142, skin, umber, 9);
    }
    const dx = front ? 0.279 : 0.202;
    mould(l, l + dx, -0.135, 0.043, front ? base : 0.121, h - 0.14, warm);
    mould(r - dx, r, -0.134, 0.048, front ? base : 0.121, h - 0.082, warm);
    mould(l, r, -0.012, 0.021, top, h - 0.063, warm);
    if (front || west) {
      const u = l + 0.103;
      mould(u - 0.152, u + 0.226, -0.228, -0.029, top - 0.443, h - 0.053, sand);
      flutes(u - 0.133, u + 0.204, top - 0.309, h - 0.234, -0.244, 4, limestone, granite);
      mould(u - 0.211, u + 0.273, -0.281, 0.101, h - 0.256, h - 0.146, cream);
      if (front)
        for (let q = 0; q < 6; q++) panel(l + 0.44, r - 0.414, -0.036, 0.426 + q * 0.682, 0.436 + q * 0.682, granite);
    }
  }
  if (west) {
    nozzle(w / 9, -0.427, 0.781);
    scupper(w - 0.213, -0.169, h);
    utility(w * 0.814, -0.261, 1.196);
  }
  if (front) {
    mould(0, w, -0.161, 0.051, base - 0.201, base - 0.101, milkstone);
    mould(0, w, -0.223, 0.071, base - 0.103, base + 0.023, cream);
  }
  coping(0, w, h, warm, cast);
  return true;
}
function climbing(a, b, h) {
  const colors = [pink, kiwi, grape, lemon, sea, orange, prussian];
  const p = (q, d, z) => v(a + (b - a) * q, d, z);
  const rows = [0, 0.16, 0.34, 0.46, 0.593, 0.76, 1];
  for (let i = 0; i < 6; i++) {
    const l = rows[i],
      r = rows[i + 1],
      sl = 2.024 + (i % 2) * 0.471,
      sr = 2.024 + ((i + 1) % 2) * 0.471;
    quad(p(l, sl, 0.247), p(r, sr, 0.247), p(r, sr - 0.571, h), p(l, sl - 0.571, h), i % 2 ? slate : granite);
    for (let j = 0; j < 6; j++) {
      const at = p(l + 0.529 * (r - l), 2.18 - j * 0.083, 0.63 + j * 0.419);
      rod(at, at.add(v(0.043, -0.121, 0.065)), 0.107, colors[(i + 2 * j) % 7], 6, 0.049);
    }
  }
  B(a + 0.082, 0.753, 0.147, b - 0.063, 2.387, 0.341, black);
  for (let x = a + 0.354; x < b - 0.103; x += 0.791) B(x, 0.761, 0.33, x + 0.029, 2.347, 0.35, gunmetal);
}
function loftShop(l, r, top, bay, index) {
  const [, num, name] = bay,
    x = (l + r) / 2;
  const a = l + 0.231,
    b = r - 0.229,
    edge = index === 2 ? x - 1.064 : index % 2 === 0 ? l + 0.924 : r - 2.414;
  const end = edge + (index === 2 ? 2.128 : 1.207);
  const inner = 3.461;
  const col = [slate, bronze, gunmetal, shade, charcoal][index];
  for (let u of [l, b]) courses(u, u + 0.233, 0.141, top, -0.157, 0.802, milkstone, tan);
  chamber(a, b, 0.163, inner, 0, 4.349, oak, index === 4 ? slate : tan, granite, cream);
  portal(a, b, 0.167, inner, edge, end, 0.274, index === 1 ? bronze : black, num, index === 2 ? 0.173 : 0.367);
  mould(a, b, -0.181, 0.271, inner, top, milkstone);
  mould(a, b, -0.308, 0.063, inner - 0.061, inner + 0.049, col);
  spadinaDisplay(a, b, edge, end, x, index);
  if (index === 4) {
    climbing(end + 0.052, b - 0.07, inner - 0.068);
    letters('BASECAMP', x, 0.109, 2.731, r - l - 1.994, 0.398, milk, 3, 0.094);
    B(l + 0.416, -0.614, inner - 0.186, r - 0.427, -0.297, inner + 0.289, ink);
    letters('BASECAMP', x, -0.656, inner + 0.049, 3.723, 0.316, lemon, 0, 0.04);
  } else if (index === 3) {
    B(a + 0.379, 1.137, 0.165, edge - 0.173, 2.049, 0.946, cream);
    B(a + 0.321, 1.079, 0.944, edge - 0.108, 2.119, 1.092, slate);
    // Separate freezer stock from the upper shelf bags. The rack
    // returns in depth, well inside the left side of the glazed bay.
    const left=a+.493,right=edge-.269;
    B(left,3.141,.163,right,3.285,2.424,green);
    for(const x of [left,right])B(x-.032,2.697,.164,x+.029,3.177,2.419,slate);
    for(let row=0;row<4;row++){
      const h=.382+row*.484;
      B(left,2.694,h,right,3.185,h+.05,tin);
      const n=[6,5,7,4][row], width=(right-left-.142)/n;
      for(let j=0;j<n;j++){
        if(row===2&&j===3)continue;
        const x=left+.071+width*(j+.5), t=h+[.415,.344,.319,.459][row], r=width*.423;
        const c=[blue,kiwi,brass,cream,ruby][(row+j)%5];
        B(x-r,2.791,h+.05,x+r,3.069,t,c);
        panel(x-r*.77,x+r*.77,2.783,h+.092,t-.12,row===1?green:cream);
        B(x-r*.88,2.868,t,x+r*.85,2.932,t+.059,c);
      }
    }
    B(left,2.615,2.362,right,3.157,2.433,daylight);
    mould(a + 0.059, b - 0.061, -0.313, 0.048, 2.762, 3.292, chalk);
    letters('Pet Food Platters', x, -0.349, 3.026, r - l - 1.061, 0.314, ink, 4, 0.031);
    B(b - 0.186, -0.832, 2.404, b - 0.104, -0.232, 2.939, milk);
    for (const s of [-1, 1])
      section(
        v(b - 0.145 + s * 0.043, s > 0 ? -0.832 : -0.232),
        v(b - 0.145 + s * 0.043, s > 0 ? -0.232 : -0.832),
        (w) => {
          roundel(w / 2, -0.012, 2.626, 0.109, ink, 12);
          for (let j = 0; j < 3; j++) roundel(w / 2 + (j - 1) * 0.106, -0.014, 2.75 + 0.046 * (j % 2), 0.046, ink, 8);
        },
      );
    for (let j = 0; j < 4; j++) roundel(x - 0.699 + 0.193 * j, 0.119, 1.803 + 0.12 * (j % 2), 0.081, milk, 9);
  } else if (index === 2) {
    mould(a + 0.106, b - 0.093, -0.893, 0.04, 3.171, 3.576, bronze);
    letters('188', x, -0.943, 3.397, 1.16, 0.311, milk, 4, 0.046);
    for (let u of [a + 0.629, b - 0.593]) florist(u, 1.184, 0.159, 7, true);
    B(x - 1.193, 3.473, 0.171, x + 1.191, 3.963, 2.861, gunmetal);
    for (let j of [-1, 1]) {
      B(x + 0.048 * j, 3.379, 0.219, x + 1.066 * j, 3.501, 2.724, brass);
      panel(x + 0.526 * j - 0.107, x + 0.526 * j + 0.107, 3.369, 0.772, 2.42, bronze);
    }
    lamp(x, -0.408, 3.045, 5.39, 4.084, 0xffdfba);
  } else {
    const p = index === 1 ? a + 0.082 : end + 0.193,
      q = index === 1 ? edge - 0.216 : b - 0.129;
    skinRack(
      p,
      q,
      1.371,
      2.361,
      index === 1 ? [bronze, cream, iron, redOak] : [slate, pink, tin, chalk],
      index === 1 ? 'fur' : 'blouse',
    );
    B(p, 0.911, 0.164, q, 1.707, 0.327, redOak);
    B(a + 0.092, -0.358, 2.728, b - 0.096, 0.044, 3.351, index === 1 ? chalk : black);
    letters(
      index === 1 ? 'Alex Furs' : name,
      x,
      -0.426,
      3.041,
      r - l - 1.096,
      0.381,
      index === 1 ? black : milk,
      index === 1 ? 5 : 4,
      0.064,
    );
    for (let u of [a + 0.783, x, b - 0.848]) pole(u, 1.122, 3.117, 3.462, 0.081, daylight, 7);
  }
}
function wang(k, w, h, run) {
  const front = k === 8;
  if (!front && ![0, 4, 5, 11].includes(k)) return false;
  const podium = 5.238;
  if (!front) {
    const n = k === 0 ? 3 : k === 4 ? 4 : 5;
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      if (i === 1 && k === 11) factoryBay(a, b, 0.137, podium, milkstone, 'archive', i, '188', 0);
      else if (i % 3 === 0) {
        panel(a, b, 0, 0, podium, milkstone);
        ventilator((a + b) / 2, -0.127, 2.337, 1.141, 0.149);
        for (let j = 0; j < 7; j++) panel(a, b, -0.021, 0.553 + 0.67 * j, 0.572 + 0.67 * j, granite);
      } else millWindow(a, b, 0, podium, milkstone, iron, 2, i, 'loft');
      for (let j = 0; j < 8; j++) {
        const z = podium + ((h - podium - 0.241) * j) / 8,
          t = z + (h - podium - 0.241) / 8;
        if (i === 1 || i === n - 1) apartment(a, b, z, t, 3 * i + j, false, 0, blush, gunmetal);
        else if (i % 2 && k !== 5) apartment(a, b, z, t, 3 * i + j, true, 0, blush, gunmetal);
        else {
          panel(a, b, 0, z, t, blush);
          mould(a + 0.091, b - 0.143, -0.047, 0.077, z + 0.033, z + 0.094, brick);
        }
      }
    }
    panel(0, w, 0, h - 0.251, h, brick);
    coping(0, w, h, brick, granite);
    return true;
  }
  let l = 0;
  for (let i = 0; i < run.length; i++) {
    const r = w * run[i][0];
    loftShop(l, r, podium, run[i], i);
    l = r;
  }
  for (let x = 0.364; x < w - 0.025; x += 1.347) panel(x, x + 0.02, -0.207, 3.723, podium, granite);
  mould(0, w, -0.233, 0.051, podium - 0.135, podium + 0.083, chalk);
  const limits = [0, 0.093, 0.169, 0.322, 0.366, 0.472, 0.528, 0.633, 0.68, 0.831, 0.908, 1].map((q) => q * w);
  for (let i = 0; i < limits.length - 1; i++) {
    const l = limits[i],
      r = limits[i + 1];
    for (let j = 0; j < 8; j++) {
      const z = podium + ((h - podium - 0.243) * j) / 8,
        t = z + (h - podium - 0.243) / 8;
      if (i === 1 || i === 9 || i === 5) {
        apartment(l, r, z, t, j + i * 3, true, i === 5 ? 0 : 0.981, i === 5 ? granite : blush, gunmetal);
        if (i !== 5) rail(l + 0.077, r - 0.075, -0.207, z + 0.267, 0.891, gunmetal, 0.152);
      } else if (i === 3 || i === 7) panel(l, r, 0, z, t, blush);
      else if (!i || i === 10) {
        const edge = i === 0 ? l + 0.94 : r - 0.94;
        const x = (l + r) / 2;
        panel(l, l + 0.786, 0, z, t, blush);
        panel(r - 0.766, r, 0, z, t, blush);
        chamber(l + 0.777, r - 0.76, z, t, 0, 1.419, oak, blue, ink, slate);
        const q = [v(l + 0.772, 0), v(x - 0.421, -0.509), v(x + 0.439, -0.509), v(r - 0.759, 0)];
        for (let p = 0; p < 3; p++)
          section(q[p], q[p + 1], (s) => {
            panel(0, s, 0, z, t, windowGlass);
            mould(0, s, -0.058, 0.049, z, z + 0.442, ink);
            mould(0, s, -0.058, 0.049, z + 1.147, z + 1.231, ink);
            mould(0.006, 0.063, -0.063, 0.073, z, t, gunmetal);
          });
      } else {
        chamber(l, r, z, t, 0, 2.042, oak, j % 2 ? blue : granite, cast, tin);
        panel(l, r, 0.169, z, t, windowGlass);
        const cols = i === 2 || i === 8 ? 5 : 4;
        for (let c = 0; c < cols; c++) {
          const u = l + ((r - l) * c) / cols;
          mould(u - 0.038, u + 0.036, 0.079, 0.201, z, t, ink);
          const drop = [0.073, 0.221, 0.153, 0.601, 0.31][(j * 2 + c + i) % 5] * (t - z);
          panel(u + 0.038, l + ((r - l) * (c + 1)) / cols - 0.027, 0.438, t - drop, t, cast);
        }
        mould(l, r, 0.126, 0.196, z + 0.619, z + 0.678, gunmetal);
        B(l + 0.612, 1.383, z + 0.133, r - 0.276, 1.996, z + 0.672, bronze);
        if (j % 3 === 0) florist(l + 0.391, 0.851, z + 0.087, 5, true);
      }
      if (i > 0 && i < 10) mould(l, r, -0.278, 0.21, z - 0.052, z + 0.193, chalk);
    }
    if ([2, 4, 5, 6, 8].includes(i)) {
      mould(l - 0.112, l + 0.113, -0.301, 0.021, podium, h + 0.414, milkstone);
      mould(l - 0.127, l + 0.131, -0.324, 0.021, h + 0.399, h + 0.513, cream);
    }
  }
  mould(0, w, -0.263, 0.128, h - 0.248, h + 0.017, gunmetal);
}
function wing(cx, y, z, sign, size) {
  // A hand-built monarch motif fills the spandrel and returns. Only the
  // colour family / wing silhouette are taken from CSI location photos.
  const p = (u, h) => v(cx + sign * u * size, y, z + h * size);
  const fill = (q, m) => {
    for (let i = 1; i < q.length - 1; i++) {
      let [a, b, c] = [p(...q[0]), p(...q[i]), p(...q[i + 1])];
      if ((b.x - a.x) * (c.z - a.z) < (c.x - a.x) * (b.z - a.z)) [a, b] = [b, a];
      quad(a, b, c, c, m);
    }
  };
  const outline = [
    [0, 0],
    [0.719, 0.751],
    [1.535, 1.189],
    [2.541, 1.451],
    [2.957, 1.38],
    [2.802, 0.957],
    [2.536, 0.518],
    [2.142, 0.02],
    [1.913, -0.198],
    [1.545, -0.258],
    [1.726, -0.596],
    [1.322, -1.033],
    [1.014, -1.106],
    [0.711, -1.077],
    [0.387, -0.822],
  ];
  fill(outline, ink);
  y -= 0.013;
  const rows = [
    [
      [0.232, 0.165],
      [0.65, 0.677],
      [1.413, 1.098],
      [1.767, 1.174],
      [1.463, 0.873],
      [0.623, 0.334],
    ],
    [
      [0.494, 0.097],
      [1.361, 0.667],
      [1.983, 0.877],
      [1.591, 0.517],
      [0.73, 0.139],
    ],
    [
      [0.937, -0.022],
      [1.865, 0.446],
      [2.255, 0.491],
      [2.041, 0.172],
      [1.56, -0.135],
    ],
    [
      [0.106, -0.129],
      [0.518, -0.023],
      [1.373, -0.226],
      [0.94, -0.527],
      [0.382, -0.293],
    ],
    [
      [0.112, -0.274],
      [0.847, -0.623],
      [1.12, -0.867],
      [0.804, -0.932],
      [0.401, -0.737],
    ],
  ];
  for (let i = 0; i < rows.length; i++) fill(rows[i], i % 2 ? ruby : paint(0xe3543d));
  for (let [a, b] of outline.slice(3, 12)) {
    const q = p(a * 0.924, b * 0.874);
    roundel(q.x, q.y - 0.036, q.z, size * 0.056, milk, 8);
  }
}
function innovation(k, w, h) {
  const main = k === 6,
    side = k === 5;
  if (!main && !side && k !== 0) return false;
  const n = main ? 4 : side ? 14 : 4;
  const base = 3.681,
    top = h - 0.531;
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      r = (w * (i + 1)) / n,
      x = (l + r) / 2;
    if (main) {
      const door = i === 1 || i === 3;
      const a = l + 0.723,
        b = r - 0.517;
      mould(l, a, -0.036, 0.209, 0.111, base, kiwi);
      mould(b, r, -0.036, 0.214, 0.111, base, kiwi);
      mould(a, b, -0.038, 0.214, 2.621, base, paint(0x4394b9));
      chamber(a, b, 0.155, 2.648, 0, 4.478, oak, i < 2 ? ink : brick, cast, cream);
      if (door) {
        springDoor(a + 0.045, b - 0.043, 0.367, 0.178, 2.593, tin, i === 3 ? '192' : '', true);
        B(a + 0.106, 3.314, 0.168, b - 0.133, 4.201, 2.48, gunmetal);
        for (let j = 0; j < 6; j++)
          B(a + 0.056, 1.674 + j * 0.33, 0.156, b - 0.07, 2.013 + j * 0.331, 0.289 + j * 0.17, granite);
        if (i === 3) {
          mould(a, b, -0.181, 0.064, 2.59, 3.156, ink);
          letters('192', x, -0.244, 2.887, 1.073, 0.356, ivory, 4, 0.062);
          litCase(a - 0.629, a - 0.094, -0.152, 1.074, 'CSI');
        }
      } else {
        panel(a, b, 0.236, 0.33, 2.628, glass);
        surround(a + 0.038, b - 0.031, 0.362, 2.579, 0.139, 0.272, iron, 0.044);
        mould(a, b, -0.157, 0.294, 0.119, 0.378, cream);
        if (!i) {
          workout(a, b, false);
          letters('hone', x, 0.131, 1.636, 1.357, 0.333, lemon, 3, 0.031);
          letters('FITNESS', x, 0.126, 1.323, 1.197, 0.136, lemon, 3, 0.027);
        } else {
          desk(x, 1.306, 0.151, 1.606, 'office');
          stool(x, 2.133, 0.166, bronze);
          sampleWall(a + 0.176, b - 0.182, 3.733, 0.156, 'files');
        }
      }
      B(l, -0.166, 3.397, r, 0.018, 3.49, sea);
      B(l, -0.197, 3.494, r, 0.018, 3.563, paint(0x5db8ca));
    } else {
      if (i === 1 || (i === 3 && side)) factoryBay(l, r, 0.138, base, brick, 'archive', i, '192', 0.147);
      else millWindow(l, r, 0.129, base, brick, gunmetal, 3, i + 3, 'factory', 0.131);
    }
    const rise = (top - base) / 4;
    const shift = main && i === 3 ? -0.537 : 0;
    for (let j = 0; j < 4; j++) {
      const z = base + j * rise + (j ? shift : 0),
        t = base + (j + 1) * rise + shift;
      millWindow(l, r, z, t, brick, gunmetal, 2, 3 * i + j, 'loft');
      const q = t - 0.108 * (t - z);
      mould(l + 0.459, r - 0.465, -0.112, 0.056, q + 0.031, q + 0.389, sand);
      if (main) {
        const a = l + 0.547,
          b = r - 0.539;
        for (let u of [x - 0.359, x + 0.341])
          mould(u - 0.031, u + 0.033, 0.118, 0.221, z + rise * 0.208, z + rise * 0.366, ink);
      }
    }
    panel(l, r, 0, top + shift, h, brick);
    mould(l + 0.031, l + 0.452, -0.13, 0.076, base, top + 0.39, brick);
    mould(r - 0.381, r - 0.03, -0.146, 0.081, base, top + 0.391, brick);
    if (main) {
      mould(l + 0.041, l + 0.773, -0.202, 0.128, h - 0.697, h - 0.212, sand);
      if (i === 3) mould(r - 0.791, r - 0.022, -0.216, 0.067, h - 0.687, h - 0.217, sand);
      for (let j = 0; j < 3; j++)
        mould(l + 0.764, r - 0.083, -0.116, 0.059, h - 0.413 - 0.088 * j, h - 0.362 - 0.088 * j, brick);
    }
  }
  if (main) {
    const x = w * 0.763;
    wing(x, -0.227, 2.936, -1, 1.349);
    wing(x, -0.223, 2.936, 1, 1.092);
    for (let z of [2.598, 2.921, 3.34]) {
      roundel(x, -0.284, z, 0.162, prussian, 14);
      roundel(x, -0.31, z, 0.104, sea, 11);
    }
    for (let s of [-1, 1]) rod(v(x, -0.277, 3.416), v(x + s * 0.552, -0.273, 4.056), 0.042, ink, 6);
    for (let j = 0; j < 4; j++)
      wing(2.832 + j * 1.113, -0.129, 2.979 + (j % 2 ? 0.106 : -0.143), j % 2 ? 1 : -1, 0.124);
    nozzle(0.321, -0.358, 0.756);
  } else {
    scupper(0.25, -0.225, h);
    scupper(w - 0.348, -0.242, h);
    utility(3.558, -0.209, 1.11);
  }
  coping(0, w, h, brick, limestone);
  return true;
}
const ivory = paint(0xe4d8bc);
function vintages(id, k, w, h, run) {
  const sewing = id === 140692,
    camera = id === 140680,
    fitness = id === 140679;
  const floors = sewing ? 2 : camera ? 1 : fitness ? 3 : 1,
    base = fitness ? 4.114 : sewing ? 3.903 : 3.712;
  const cap = fitness ? milkstone : sewing ? brick : camera ? gunmetal : umber;
  let l = 0;
  for (let n = 0; n < run.length; n++) {
    const [, num, name] = run[n],
      r = w * run[n][0],
      x = (l + r) / 2;
    const a = l + 0.218,
      b = r - 0.243;
    const top = sewing ? 2.706 : fitness ? 3.138 : camera ? 2.918 : 3.121;
    const pos = sewing ? x - 0.297 : fitness ? l + 0.817 : camera ? x - 1.514 : x - 0.631;
    const end = pos + (fitness ? 1.714 : 1.305);
    const frame = sewing ? tin : camera ? black : fitness ? charcoal : bronze;
    chamber(a, b, 0.162, top, 0, 4.194, oak, fitness ? slate : granite, cap, cream);
    for (let u of [l, b]) courses(u, u + 0.236, 0.132, base, -0.102, 0.494, cap, cream);
    portal(a, b, 0.168, top, pos, end, sewing ? 0.126 : 0.271, frame, num, camera ? 0.652 : 0.307);
    if (sewing) {
      sampleWall(a + 0.126, pos - 0.143, 3.544, 0.17, 'thread');
      sampleWall(end + 0.122, b - 0.125, 3.535, 0.171, 'files');
      desk(a + 1.192, 1.317, 0.175, 1.721, 'tailor');
      stool(a + 1.42, 2.222, 0.161, black);
      for (let i = 0; i < 6; i++) {
        const u = end + 0.375 + i * 0.415,
          h = 0.874 + 0.153 * (i % 4);
        rod(v(u, 0.933, 0.186), v(u + 0.066, 1.048, h), 0.153, [walnut, bronze, oak, ruby, sea, tin][i], 8);
        pole(u + 0.066, 1.048, h, h + 0.065, 0.061, cream, 6);
      }
      mould(l, r, -0.381, 0.13, top, base, paint(0xf1bd2a));
      mould(l + 0.072, r - 0.061, -0.424, -0.371, top + 0.031, top + 0.317, ink);
      letters('LEATHER & SEWING', x, -0.448, base - 0.258, w - 0.532, 0.357, black, 0, 0.061);
      letters('SUPPLY DEPOT', x, -0.451, top + 0.515, w - 0.618, 0.315, black, 0, 0.063);
      letters(
        'LEATHER TOOLS - ACCESSORIES - TAILORING SUPPLIES',
        x,
        -0.464,
        top + 0.175,
        w - 0.419,
        0.129,
        milk,
        0,
        0.026,
      );
      for (let d of [-1, 1])
        section(v(r + d * 0.069, d === 1 ? -1.208 : -0.086), v(r + d * 0.069, d === 1 ? -0.086 : -1.208), (s) => {
          mould(0.013, s - 0.021, -0.031, 0.062, 2.658, 3.478, lemon);
          letters('SEWING', s * 0.5, -0.063, 3.132, s - 0.092, 0.176, black, 1, 0.028);
          letters('DEPOT', s * 0.5, -0.061, 2.901, s - 0.159, 0.139, ink, 0, 0.024);
        });
    } else if (camera) {
      mould(l, r, -0.172, 0.046, top, base, black);
      letters('Graination', x, -0.244, (top + base) / 2, 3.416, 0.376, milk, 1, 0.068);
      for (let j = 0; j < 3; j++) {
        const u = end + 0.683 + j * 0.951;
        for (let t = 0; t < 2; t++) {
          const z = 1.081 + t * 0.581;
          B(u - 0.322, 0.813, z, u + 0.324, 1.392, z + 0.029, redOak);
          B(u - 0.168, 0.931, z + 0.031, u + 0.161, 1.126, z + 0.253, black);
          B(u - 0.052, 0.948, z + 0.251, u + 0.097, 1.102, z + 0.296, tin);
          rod(v(u, 0.861, z + 0.146), v(u, 0.961, z + 0.146), 0.088, gunmetal, 9);
          roundel(u, 0.848, z + 0.146, 0.069, blue, 10);
        }
      }
      B(a + 0.051, 1.106, 0.169, pos - 0.053, 1.75, 1.077, gunmetal);
      for (let i = 0; i < 4; i++) {
        const u = a + 0.186 + i * 0.283;
        pole(u, 1.28, 1.077, 1.284, 0.079, orange, 7);
        pole(u, 1.28, 1.281, 1.315, 0.081, ink, 7);
      }
    } else if (fitness) {
      if (!n) {
        mould(l, r, -0.323, 0.082, top, base, black);
        letters('hone', x - 0.857, -0.372, top + 0.484, 2.127, 0.505, kiwi, 0, 0.048);
        letters('FITNESS', x + 1.19, -0.383, top + 0.489, 1.779, 0.253, chalk, 0, 0.053);
        workout(end + 0.082, b - 0.075, false);
      } else {
        mould(l, r, -0.156, 0.081, top, base, milkstone);
        letters('198', pos + 0.92, -0.217, top + 0.442, 1.019, 0.453, brass, 4, 0.056);
        desk(x + 0.873, 1.356, 0.166, 1.792, 'office');
        sampleWall(end + 0.358, b - 0.183, 3.271, 0.169, 'files');
        florist(b - 0.386, 0.761, 0.165, 5, true);
        litCase(r - 0.676, r - 0.071, -0.274, 1.169, 'OFFICE');
      }
    } else {
      mould(l, r, -0.117, 0.083, top, base, cap);
      if (num === '202') {
        letters(name, x, -0.178, top + 0.267, w - 0.681, 0.311, milk, 4, 0.054);
        skinRack(a + 0.063, pos - 0.077, 1.169, 2.19, [iron, redOak, bronze], 'coat');
      } else {
        letters('200', x, -0.159, top + 0.279, 1.813, 0.351, milk, 4, 0.037);
        desk(b - 1.287, 1.593, 0.161, 1.722, 'office');
        florist(a + 0.663, 1.593, 0.162, 6, true);
      }
    }
    B(a + 0.238, 0.892, top - 0.211, b - 0.326, 1.009, top - 0.14, daylight);
    l = r;
  }
  const n = fitness ? 5 : sewing ? 3 : camera ? 2 : k === 4 ? 3 : 2;
  const mat = fitness ? blush : sewing ? brick : camera ? charcoal : umber;
  for (let j = 0; j < floors; j++) {
    const z = base + (j * (h - base - 0.437)) / floors,
      t = base + ((j + 1) * (h - base - 0.437)) / floors;
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      millWindow(
        a,
        b,
        z,
        t,
        mat,
        fitness ? ink : gunmetal,
        fitness || camera ? 2 : 3,
        i + 3 * j,
        fitness ? 'lozenge' : sewing ? 'factory' : 'loft',
        sewing ? 0.125 : 0,
      );
      if (fitness)
        surround(
          a + (b - a) * 0.19,
          b - (b - a) * 0.19,
          z + (t - z) * 0.26,
          t - (t - z) * 0.157,
          -0.059,
          0.046,
          cream,
          0.046,
        );
    }
  }
  panel(0, w, 0, h - 0.446, h, mat);
  coping(0, w, h, mat, fitness ? cream : granite);
  if (fitness) {
    mould(w * 0.342, w * 0.671, -0.083, 0.271, h - 0.031, h + 0.691, mat);
    B(w * 0.32, -0.161, h + 0.676, w * 0.684, 0.342, h + 0.787, cast);
  }
  scupper(0.12, -0.174, h);
}
const walnut = paint(0x6a4532, 0.0218);
function workshop(k, w, h, exposure) {
  const face = k === 5;
  if (!face && k !== 2 && k !== 6 && k !== 1) return false;
  const skin = paint(0xa67b51, 0.0215),
    stair = paint(0x9e724c, 0.0215),
    base = 3.539,
    top = h - 2.68;
  const n = face ? 3 : k === 1 ? 4 : k === 6 ? 14 : 15;
  for (let i = 0; i < n; i++) {
    const l = (i * w) / n,
      r = ((i + 1) * w) / n,
      x = (l + r) / 2,
      offset = exposure((i + 0.5) / n);
    if (offset > h - 0.22) {
      panel(l, r, 0, 0, h, skin);
      continue;
    }
    if (face) {
      const a = l + 0.224,
        b = r - 0.229;
      mould(l, a, -0.071, 0.101, 0.145, base, granite);
      mould(b, r, -0.073, 0.104, 0.134, base, granite);
      chamber(a, b, 0.157, base, 0, 4.359, cast, cream, granite, slate);
      if (!i) {
        portal(a, b, 0.169, base - 0.122, x - 1.077, x + 1.079, 0.614, charcoal, '174', 0.175);
        B(a - 0.19, -1.101, 3.063, b + 0.144, 0.092, 3.269, black);
        letters('174', x, -1.142, 3.169, 1.195, 0.178, milk, 0, 0.036);
        for (let u of [a + 0.284, b - 0.248]) rod(v(u, -1.026, 3.231), v(u, -0.011, 3.846), 0.021, tin, 6);
        B(x - 1.189, 3.168, 0.146, x + 1.189, 4.082, 1.109, oak);
        B(x - 1.274, 3.047, 1.103, x + 1.274, 4.163, 1.178, granite);
        litCase(a + 0.091, a + 0.783, -0.179, 1.119, 'OFFICES', charcoal);
        lamp(x, -0.694, 2.955, 4.536, 3.711, 0xffdbad);
      } else {
        panel(a, b, 0.238, 0.337, base, glass);
        surround(a + 0.041, b - 0.041, 0.361, base - 0.055, 0.146, 0.263, charcoal, 0.047);
        for (let u of [x - 0.761, x + 0.679]) mould(u - 0.037, u + 0.031, 0.166, 0.289, 0.349, base, black);
        mould(a, b, -0.147, 0.247, 0.144, 0.348, granite);
        mould(a, b, 0.136, 0.288, 2.648, 2.714, black);
        if (i === 1) {
          booth(x, 2.614, 0.188, 3.561, shade, redOak);
          pole(x, 1.78, 0.153, 0.61, 0.052, tin, 6);
          pole(x, 1.78, 0.61, 0.689, 0.481, oak, 11);
          florist(a + 0.609, 0.849, 0.157, 7, true);
        } else {
          desk(x, 1.503, 0.165, 1.872, 'office');
          stool(x, 2.469, 0.163, black);
          sampleWall(a + 0.329, b - 0.42, 3.711, 0.18, 'files');
        }
        B(a + 0.611, 0.901, base - 0.193, b - 0.551, 1.061, base - 0.124, daylight);
      }
    } else if (offset < base - 0.29) millWindow(l, r, 0.132, base, skin, charcoal, 3, i, 'factory', 0.106);
    else panel(l, r, 0, 0, base, skin);
    for (let j = 0; j < 4; j++) {
      const dz = (top - base) / 4,
        z = base + j * dz,
        t = z + dz;
      if (offset > t - 0.177) panel(l, r, 0, z, t, skin);
      else if (face) {
        const narrow = i === 0;
        if (narrow) {
          panel(l, l + 1.446, 0, z, t, stair);
          panel(r - 1.444, r, 0, z, t, stair);
          millWindow(l + 1.446, r - 1.444, z, t, stair, tin, 1, j, 'loft');
        } else {
          millWindow(l, r, z, t, skin, tin, 2, i + j, 'loft');
          mould(x - 0.084, x + 0.087, 0.079, 0.202, z + 0.507, t - 0.239, chalk);
          for (let p of [x - 1.136, x + 1.142]) {
            const s = z + 0.579;
            surround(p - 0.329, p + 0.328, s, s + 0.558, 0.112, 0.244, tin, 0.036);
            if ((j === 2 && p < x) || (j === 1 && i === 2 && p > x)) ventilator(p, -0.34, s + 0.03, 0.557, 0.481, tin);
          }
          mould(l + 0.64, r - 0.537, -0.115, 0.014, z + 0.389, z + 0.517, cream);
          if (j === 0) mould(l + 0.638, r - 0.58, -0.161, 0.091, t - 0.326, t - 0.103, chalk);
        }
      } else millWindow(l, r, z, t, skin, gunmetal, 2, i + 4 * j, 'loft');
    }
    const count = face ? (i === 0 ? 2 : 3) : 2;
    for (let j = 0; j < count; j++)
      millWindow(
        l + (j * (r - l)) / count,
        l + ((j + 1) * (r - l)) / count,
        top,
        h - 0.275,
        skin,
        tin,
        1,
        i * 2 + j,
        'ocho',
        0.344,
      );
    mould(l, r, -0.111, 0.036, top - 0.037, top + 0.146, limestone);
    if (!face && i % 5 === 1) scupper(l + 0.136, -0.189, h);
  }
  panel(0, w, 0, h - 0.299, h, skin);
  coping(0, w, h, skin, cream);
  if (face) {
    mould(0, w, -0.173, 0.027, base - 0.036, base + 0.123, granite);
    nozzle(w - 0.319, -0.401, 0.792);
  } else if (w > 17) {
    utility(2.416, -0.175, 0.832);
    utility(w - 1.082, -0.163, 1.12);
  }
  return true;
}
export function fashion(id, k, w, h, run, exposure) {
  if (id === 141419) return bulwer(k, w, h, exposure);
  if (id === 140391) return workshop(k, w, h, exposure);
  if (id === 140854 && [0, 4, 5, 8, 11].includes(k)) {
    wang(k, w, h, run);
    return true;
  }
  if (id === 140697) return innovation(k, w, h);
  if ([140692, 140680, 140698, 140679].includes(id) && run) {
    vintages(id, k, w, h, run);
    return true;
  }
  return false;
}
