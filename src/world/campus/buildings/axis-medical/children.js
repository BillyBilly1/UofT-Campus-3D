// The University face is the original hospital. Its low stone frontage
// and flags should not be confused with the glass atrium on Elizabeth.
import {
  B,
  M,
  v,
  rod,
  quad,
  group,
  segment,
  shift,
  shop,
  letters,
  shell,
  ribbon,
  bays,
  plant,
  coping,
  screen,
  vents,
  ash,
  light,
  stone,
  pale,
  teal,
  prism,
  cloud,
  zinc,
  metal,
  blue,
  ice,
  granite,
  bronze,
  red,
  emitter,
  lamp,
  aluminium,
} from './components.js';
import { driveways, walks } from './paths.js';
import { path, bench, disc, rim, seatWall } from '../../landscape/queens/grounds.js';
import { Dice } from '../design.js';
import { hosta, sedge, softscapeBloom } from '../botany.js';
const brick = new M(0xb28864, 0.0215),
  lime = new M(0xd3c7b4, 0.0216),
  cream = new M(0xbdae98, 0.0216),
  sky = new M(0x2299be, 0.28),
  sea = new M(0x126594, 0.251),
  copper = new M(0x995436, 0.0215),
  turf = new M(0x59723d, 0.0217),
  soil = new M(0x574337, 0.0217),
  drive = new M(0x646467, 0.0213),
  paint = new M(0xe6e4d9, 0.12);
function labatt(f) {
  const w = f.width,
    step = w / 23;
  shop(f, 0.169, 3.617, [w * 0.389, w * 0.441, w * 0.54], bronze, 1.677, 0x656352);
  for (let i = 0; i < 23; i++) {
    const a = i * step,
      b = a + step;
    const g = shift(f, 0.032, a, b);
    bays(g, 3.611, 16.41, 4, 1, cream, {
      ratio: 0.61,
      height: 0.557,
      glass: cloud,
      bar: 1,
      frame: aluminium,
      sill: light,
    });
    f.ledge(a - 0.137, a + 0.137, 3.414, 16.374, -0.061, 0.741, lime);
    f.ledge(a - 0.171, a + 0.171, 3.506, 16.371, 0.712, 0.811, light);
    if (i % 3 === 0) f.ledge(a - 0.143, a + 0.143, 0.188, 3.663, -0.089, 0.33, stone);
    if (i === 5 || i === 16) {
      f.ledge(a + 0.134, b - 0.117, 4.351, 15.881, 0.167, 0.854, sea);
      for (const [text, z, w] of [
        ['SICKKIDS', 5.537, 1.672],
        ['LABATT', 14.213, 1.61],
        ['FAMILY', 13.646, 1.51],
        ['HEART', 13.148, 1.341],
        ['CENTRE', 12.63, 1.738],
      ]) {
        letters(f, text, (a + b) / 2, z, w, 0.31, 0.902, ice);
      }
    }
  }
  f.ledge(-0.247, w + 0.12, 3.476, 3.706, -0.043, 0.983, light);
  const a = 19.499,
    b = 38.691;
  f.ledge(a, b, 3.499, 3.833, -0.016, 4.13, stone);
  f.ledge(a, b, 3.782, 3.886, -0.11, 4.21, zinc);
  f.ledge(a + 0.829, b - 0.819, 3.955, 5.281, 0.426, 2.21, blue);
  letters(f, 'SICKKIDS', b - 3.618, 4.291, 4.103, 0.55, 2.22, ice);
  letters(f, 'PETER GILGAN FAMILY', a + 6.22, 4.622, 9.406, 0.353, 2.236, ice);
  letters(f, 'PATIENT CARE TOWER', a + 6.25, 4.073, 8.451, 0.301, 2.236, ice);
  for (let j = 0; j < 5; j++) {
    const x = a + 1.06 + 4.223 * j;
    if (j === 0 || j === 4) f.ledge(x - 0.147, x + 0.147, 0.147, 3.506, 3.202, 3.673, bronze);
    rod(f.at(x, 3.421, 2.868), f.at(x, 3.529, 2.868), 0.116, lamp, 9);
  }
  emitter(f.at(28.73, 3.226, 2.12), 6.334, 22.601, 0xffe3bf);
}
function atrium(f, h, link = false) {
  const w = f.width;
  if (link) {
    const end = (-745.09 - f.o.y) / f.u.y;
    const piece = shift(f, 0, end, w);
    const sill = shift(f, 0, 0, end);
    screen(piece, .113, h, 11, Math.ceil(piece.width/1.56), prism, metal, zinc);
    screen(sill, .113, 8.529, 2, 1, prism, metal, zinc);
    screen(sill, 15.579, h, 7, 1, prism, metal, zinc);
    f.ledge(end-.069,end+.064,8.477,15.629,-2.52,.11,aluminium);
  } else screen(f, 0.113, h, 11, Math.ceil(w / 1.56), prism, metal, zinc);
  for (let j = 0; j < 1; j++) {
    const r = w / 2,
      x = r;
    for (let i = 0; i < 16; i++) {
      const p = (i, d) => f.at(x + r * Math.cos((i * Math.PI) / 16), h + r * 0.654 * Math.sin((i * Math.PI) / 16), d);
      quad(p(i, -32.6), p(i + 1, -32.6), p(i + 1, 0), p(i, 0), prism);
      rod(p(i, 0), p(i + 1, 0), 0.095, aluminium, 7);
      rod(p(i, 0), p(i, -32.6), 0.072, aluminium, 5);
      quad(p(i, 0), p(i + 1, 0), f.at(x, h, 0), f.at(x, h, 0), prism);
      quad(p(i + 1, 0), p(i, 0), f.at(x, h, 0), f.at(x, h, 0), prism);
    }
  }
}
export function children() {
  group('多伦多儿童医院 · The Hospital for Sick Children / 555 University, Gerrard and Elm wings');
  for (const name of ['m2300', 'm2335', 'm2338', 'm2384', 'm2386', 'm2290', 'm2381', 'm2388', 'w7997']) {
    shell(name, (f, i, z, h) => {
      const w = f.width;
      if (name === 'm2300' && i === 9) labatt(f);
      else if (name === 'm2384' && i === 7) {
        f.panel(0, w, z, 16.385, 0, brick);
        bays(f, 16.381, h, 9, 21, brick, { ratio: 0.526, height: 0.53, glass: cloud, frame: metal, bar: 2 });
        f.ledge(0, w, h - 2.153, h - 1.958, -0.057, 0.328, light);
      } else if (name === 'm2386') vents(f, z, h);
      else if (name === 'w7997') {
        f.panel(0, w, z, h, 0, concrete);
        if (i === 1) {
          for (const x of [0.719, 11.87, 23.671, 35.291]) f.ledge(x - 0.23, x + 0.23, 0.178, 4.64, -1.222, -0.67, ash);
        }
      } else if (name === 'm2381' || name === 'm2388') {
        ribbon(f, z, h, name === 'm2381' ? 13 : 16, brick, prism, 1.557, bronze, 0.491);
        for (let j = 0; j < w; j += 5.681) f.ledge(j, j + 0.406, z, h, -0.022, 0.185, brick);
      } else if (w > 3.49) {
        const height = name === 'm2335' || name === 'm2338' ? 10 : Math.round(h / 3.705);
        bays(f, z, h, height, Math.ceil(w / 3.03), name === 'm2300' ? lime : brick, {
          ratio: 0.642,
          bar: 2,
          frame: light,
          glass: cloud,
          sill: stone,
        });
      } else f.panel(0, w, z, h, 0, stone);
      coping(f, h, light);
    });
  }
  plant(1037.75, -699.48, 33.76, 1.353, 3);
  group('儿童医院中庭 · SickKids / Elizabeth atrium and clinical links');
  for (const id of [3, 4, 9, 10, 11, 12, 13, 14, 17, 22, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35]) {
    const name = 'w' + (8000 + id);
    shell(name, (f, i, z, h) => {
      // The east bay is inset above the lower Elizabeth wing. Only
      // its three upper levels face outdoors. Keep its original roof.
      if (id === 22 && i >= 23 && i <= 27) {
        if (i === 23 || i === 27) f.panel(0, f.width, 33.2, h, 0, copper);
        else ribbon(f, 33.2, h, 3, copper, teal, 2.05, metal, .53);
        coping(f, h, zinc);
        return;
      }
      // Two pairs of party walls lie inside the terminal in plan.
      // Stop the old reveals behind the occupied depth of the vestibule.
      if ((id === 24 || id === 25) && i === 0 || id === 23 && i === 3 || id === 25 && i === 16) {
        const cut = (1177.87 - f.o.x) / f.u.x;
        const inner = shift(f,0,f.u.x>0?0:cut,f.u.x>0?cut:f.width);
        const rim = shift(f,0,f.u.x>0?cut:0,f.u.x>0?f.width:cut);
        ribbon(inner,z,h,Math.max(1,Math.round(h/3.586)),copper,teal,2.05,metal,.53);
        rim.panel(0,rim.width,z,8.529,0,copper);
        rim.panel(0,rim.width,15.579,h,0,copper);
        coping(f,h,zinc);
        return;
      }
      if ((id === 23 && i === 2) || (id === 24 && i === 1)) atrium(f, h, id === 24);
      else if (id === 25 && i === 17) {
        screen(f,z,8.529,2,3,prism,metal,zinc);
        screen(f,15.579,h,5,3,prism,metal,zinc);
        f.ledge(0,.156,8.451,15.671,-2.21,.088,aluminium);
        shop(shift(f, 0.168), 0.185, 3.54, [2.15], metal, 1.79);
        f.ledge(-8.476, 12.91, 4.349, 4.637, -0.212, 3.927, zinc);
        for (const a of [-7.123, -1.373, 5.377, 11.913])
          rod(f.at(a, 0.134, 3.68), f.at(a, 4.521, 3.68), 0.119, aluminium, 9);
      } else if (f.width > 3.79) {
        const brickRange = id >= 12;
        ribbon(
          f,
          z,
          h,
          Math.max(1, Math.round(h / 3.586)),
          brickRange ? copper : brick,
          brickRange ? teal : prism,
          brickRange ? 2.05 : 1.662,
          metal,
          0.53,
        );
        if (brickRange && f.n.x > 0.9)
          for (let t = 0; t < f.width; t += 4.341) f.ledge(t, t + 0.226, z, h, -0.077, 0.174, copper);
      } else f.panel(0, f.width, z, h, 0, id >= 12 ? copper : bronze);
      if (f.width > 2) coping(f, h, zinc);
    });
  }
  plant(1145.12, -724.26, 42.6, 1.421, 3);
}
const concrete = new M(0xbbb7ad, 0.0214);
function flowers(x, y, dx, dy, n, seed) {
  const dice = new Dice(seed);
  disc(x, y, dx, dy, 0.213, soil, 24);
  rim(x, y, dx, dy, 0.212, dx + 0.12, dy + 0.12, 0.183, ash, 0, Math.PI * 2, 24);
  for (let j = 0; j < n; j++) {
    const a = 2.4 * j,
      r = 0.967 * Math.sqrt((j + 0.324) / n);
    const p = v(x + Math.cos(a) * r * dx, y + Math.sin(a) * r * dy, 0.218);
    if (j % 6 === 1) hosta(p, dice, 0.861, false, j % 4);
    else if (j % 4 === 0) softscapeBloom(p, dice, 0.865, true, [0xe8c8b4, 0xca8295, 0xe1d7b6][j % 3]);
    else sedge(p, dice, 0.38, 0.274, 9, false);
  }
}
export function hospitalDrives() {
  group('医院区落客环路 · Hospital entrances and Children’s Healing Garden');
  const stones = new M(0xb1afa3, 0.0214);
  // Align the drop-off drives with the University's outer kerb, preserving the
  // mapped islands instead of joining the two hospitals across Gerrard.
  for (const [a, b, c, d, m] of [
    [975.03, -574.71, 1006.71, -523.99, turf],
    [978.32, -647.26, 986.84, -577.52, turf],
    [975.66, -802.36, 1008.68, -674.55, turf],
    [1002.31, -799.83, 1021.01, -785.44, turf],
    [1003.73, -691.95, 1022.05, -675.48, turf],
  ])
    B(a, b, 0.072, c, d, 0.169, m);
  B(994.91, -580.24, 0.151, 1006.27, -526.988, 0.177, stones);
  B(999.77, -749.76, 0.088, 1005.99, -729.41, 0.185, ash);
  for (let j = 0; j < 4; j++) B(995.68 + j * 2.329, -580.13, 0.171, 995.711 + j * 2.329, -527, 0.182, metal);
  for (let j = 0; j < 21; j++) B(995.018, -579.093 + j * 2.484, 0.175, 1005.04, -579.055 + j * 2.484, 0.183, granite);
  for (const [i, [id, width, p]] of driveways.entries()) {
    path(p, width, 0.2 + i * 0.002, drive, 0.21);
    if (id === 27616882) {
      for (let k = 0; k < 6; k++) B(988.465, -542.306 + k * 0.503, 0.201, 994.166, -542.063 + k * 0.503, 0.21, paint);
    }
    if (id === 69845764) {
      for (let k = 0; k < 6; k++) B(994.922, -738.011 + k * 0.511, 0.204, 999.839, -737.748 + k * 0.511, 0.212, paint);
    }
  }
  for (const [i, [id, width, p]] of walks.entries()) path(p, width, 0.189 + i * 0.000261, concrete, 0.071);
  flowers(983.714, -533.532, 1.29, 3.851, 37, 617);
  flowers(979.649, -553.62, 2.88, 3.36, 53, 712);
  flowers(981.317, -612.57, 1.192, 2.661, 35, 753);
  flowers(991.669, -701.473, 1.37, 1.468, 23, 902);
  flowers(984.777, -753.114, 1.162, 3.762, 43, 905);
  flowers(993.55, -775.992, 1.661, 1.633, 31, 913);
  seatWall(995.255, -687.911, 4.749, 0.429, 2.37, 4.394, 0.149, 0.618, 13, ash);
  seatWall(995.255, -687.911, 4.793, 0.414, -0.318, 1.736, 0.15, 0.618, 11, stone);
  bench(1000.07, -698.976, 1.03, 0.17, 1);
  bench(999.288, -779.113, 1.618, 0.16, 1);
  const sf = segment([990.167, -730.039], [990.053, -722.541]);
  sf.ledge(0, sf.width, 0.18, 0.403, -0.904, 0.02, granite);
  sf.ledge(0, sf.width, 0.402, 1.922, -0.811, 0.055, pale);
  sf.ledge(-0.116, sf.width + 0.109, 0.381, 0.581, -0.853, 0.132, blue);
  sf.ledge(1.13, 4.409, 0.625, 1.979, 0.03, 0.179, ice);
  letters(sf, 'THE HOSPITAL FOR SICK CHILDREN', 3.771, 2.011, 7.169, 0.276, 0.094, metal);
  letters(sf, 'SICK', 3.404, 1.06, 1.557, 0.612, 0.209, sky);
  letters(sf, 'KIDS', 1.921, 1.06, 1.339, 0.612, 0.207, blue);
  letters(sf, 'THE LABATT FAMILY', 5.962, 1.381, 2.586, 0.179, 0.074, blue);
  letters(sf, 'HEART CENTRE', 5.991, 0.962, 2.43, 0.226, 0.078, blue);
  letters(sf, '555 UNIVERSITY AVE', 6.147, 0.457, 2.387, 0.071, 0.151, ice);
  for (const x of [1000.43, 1001.04, 1001.714]) {
    const y = -740.5 + (x - 1000.5) * 4.181;
    rod(v(x, y, 0.161), v(x, y, 14.46), 0.091, zinc, 8, 0.033);
    for (let j = 0; j < 11; j++) {
      const p = (a, z) => v(x + 0.193 * Math.sin(a * 0.76), y + 0.215 * a, 14.37 - a * 0.031 - z);
      const mat = x === 1001.04 ? (j < 3 || j > 7 ? red : ice) : blue;
      quad(p(j, 0), p(j + 1, 0), p(j + 1, 1.31), p(j, 1.31), mat);
      quad(p(j, 0), p(j, 1.31), p(j + 1, 1.31), p(j + 1, 0), mat);
    }
  }
}
