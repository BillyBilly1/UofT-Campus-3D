// Toronto General. The twelve-storey yellow brick wing at 621 has
// three pairs of windows and four stone piers on University. Its bridge
// crosses the driveway seven levels above grade. 585 is a separate door.
import {
  M,
  group,
  v,
  rod,
  quad,
  shell,
  shift,
  segment,
  shop,
  letters,
  sign,
  reveal,
  bays,
  ribbon,
  plant,
  coping,
  screen,
  spanLink,
  zinc,
  metal,
  cloud,
  teal,
  prism,
  blue,
  warm,
  ice,
  stone,
  light,
  trim,
  gold,
  bronze,
  emitter,
  aluminium,
  concrete,
} from './components.js';
import { baySouthReturn, northServiceConnection, sharedHospitalFace } from '../survey/bay-south-return.js';

const clay = new M(0xb58b55, 0.0215),
  sunny = new M(0xb98e55, 0.0215),
  khaki = new M(0x958464, 0.0215),
  sand = new M(0xd2caba, 0.0216),
  vein = new M(0xb8b0a1, 0.0214),
  spandrel = new M(0x547580, -7);
function seal(f, x, z, d, m, size = 1) {
  const p = (a, r) => f.at(x + Math.cos(a) * r * size, z + Math.sin(a) * r * size, d);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.25664;
    quad(p(a + 0.69, 0.301), p(a + 0.9, 0.597), p(a + 0.3, 0.46), p(a, 0.068), m);
    quad(p(a + 1.53, 0.29), p(a + 1.26, 0.527), p(a + 0.9, 0.597), p(a + 0.69, 0.301), m);
  }
}
function norman(f) {
  const w = f.width;
  shop(shift(f, -1.38), 0.172, 8.011, [w * 0.498], bronze, 1.572, 0x534635);
  for (let j = 0; j < 4; j++) {
    const x = 0.943 + (j * (w - 1.886)) / 3;
    f.ledge(x - 0.654, x + 0.654, 0.18, 8.138, -1.69, 0.322, sand);
    f.ledge(x - 0.725, x + 0.725, 0.154, 0.809, -1.88, 0.377, vein);
    f.ledge(x - 0.753, x + 0.753, 7.755, 8.188, -1.86, 0.421, vein);
    if (j === 3) continue;
    const u = x + (w - 1.886) / 6;
    f.ledge(u - 2.111, u + 2.111, 4.639, 7.837, -1.433, -0.611, bronze);
    if (j === 1) {
      letters(f, 'NORMAN', u, 6.407, 2.978, 0.462, -0.566, ice);
      letters(f, 'URQUHART WING', u, 5.626, 3.754, 0.322, -0.545, ice);
    } else {
      rod(f.at(u, 6.275, -0.632), f.at(u, 6.275, -0.516), 1.046, stone, 18);
      seal(f, u, 6.275, -0.482, gold);
    }
  }
  f.ledge(-0.04, w + 0.03, 8.006, 8.579, -1.937, 0.74, sand);
  for (let j = 0; j < 11; j++) {
    const z = 8.579 + j * 4.0046;
    for (let i = 0; i < 3; i++) {
      const x = (w * (i + 0.5)) / 3,
        a = x - 1.987,
        b = x + 1.987;
      f.panel((i * w) / 3, a, z, z + 4.005, 0, j % 3 === 1 ? clay : sunny);
      f.panel(b, ((i + 1) * w) / 3, z, z + 4.005, 0, clay);
      f.panel(a, b, z, z + 0.837, 0, sunny);
      f.panel(a, b, z + 3.239, z + 4.005, 0, clay);
      reveal(f, a, b, z + 0.837, z + 3.239, { glass: cloud, frame: bronze, plane: -0.172, divisions: 2 });
      f.ledge(x - 0.308, x + 0.308, z + 0.825, z + 3.24, -0.193, 0.058, khaki);
      f.ledge(a - 0.136, b + 0.136, z + 0.739, z + 0.84, -0.17, 0.067, sand);
      f.ledge(a - 0.08, b + 0.08, z + 3.237, z + 3.339, -0.171, 0.06, khaki);
    }
    f.ledge(0, w, z + 0.561, z + 0.608, -0.023, 0.064, khaki);
  }
  f.panel(0, w, 52.613, 54.3, 0, clay);
  letters(f, 'TORONTO GENERAL HOSPITAL', 11.327, 53.425, 8.563, 0.4, 0.117, ice);
  letters(f, 'NORMAN URQUHART WING', 11.327, 52.882, 8.113, 0.337, 0.119, trim);
  seal(f, 16.463, 53.242, 0.138, ice);
}
function mcewen(f) {
  const w = f.width;
  shop(shift(f, -0.786), 0.179, 5.04, [6.572, 9.517, 13.981], metal, 1.448, 0x636b69);
  screen(f, 5.033, 12.956, 2, Math.ceil(w / 1.541), prism, aluminium, spandrel);
  for (let j = 0; j < 14; j++) f.ledge(0.046, w - 0.063, 5.14 + j * 0.522, 5.172 + j * 0.522, 0.023, 0.21, aluminium);
  f.ledge(2.06, 17.981, 4.698, 5.131, -0.981, 5.282, vein);
  f.ledge(1.903, 18.012, 5.12, 5.35, -0.88, 5.361, ice);
  for (let i = 0; i < 14; i++) {
    const x = 2.27 + i * 1.17;
    f.ledge(x, x + 0.075, 4.543, 4.719, 0.05, 5.212, zinc);
    if (i % 3 === 0) f.ledge(x - 0.113, x + 0.113, 4.51, 4.549, 0.851, 4.521, warm);
  }
  for (const x of [2.466, 10.62, 17.391]) f.ledge(x - 0.224, x + 0.224, 0.177, 4.7, 4.069, 4.686, sand);
  for (const x of [3.105, 16.693]) rod(f.at(x, 5.338, 4.891), f.at(x, 9.936, 0.233), 0.057, aluminium, 6);
  letters(f, 'ROBERT R. MCEWEN', 10.244, 5.317, 10.372, 0.49, 5.358, ice);
  emitter(f.at(10.2, 4.335, 2.263), 7.44, 22.31, 0xffe6b8);
}
function cardiac(f) {
  const w = f.width;
  shop(f, 0.153, 5.93, [], metal, 2.961, 0x466066);
  for (let t = 0; t < w; t += 6.3) {
    f.ledge(t, t + 0.27, 0.11, 5.89, -0.31, 0.262, sand);
    rod(f.at(t, 5.851, 1.687), f.at(t, 7.496, 0.093), 0.036, zinc, 6);
  }
  f.ledge(0, w, 5.866, 6.007, -0.196, 1.707, zinc);
  for (let j = 0; j < 5; j++) f.ledge(0.041, w - 0.039, 5.985, 6.055, 0.149 + j * 0.307, 0.224 + j * 0.307, ice);
  for (let j = 0; j < 3; j++) {
    const t = 5.99 + 2.626 * j;
    for (let i = 0; i < 18; i++) {
      const a = (i * w) / 18,
        b = ((i + 1) * w) / 18,
        window = (i === 3 || i === 4 || i === 12 || i === 13) && j > 0;
      if (window) reveal(f, a, b, t, t + 2.624, { glass: teal, frame: metal, divisions: 1, plane: -0.183 });
      else {
        f.panel(a, b, t, t + 2.631, 0.016, vein);
        for (let k = 0; k < 3; k++)
          f.panel(
            a + 0.015,
            b - 0.007,
            t + 0.016 + 0.873 * k,
            t + 0.862 + 0.873 * k,
            0.041,
            (i + k) % 4 ? sand : light,
          );
      }
    }
  }
}
export function general() {
  group('多伦多综合医院 · Toronto General Hospital / 585 & 621 University, Norman Urquhart Wing');
  shell('m2411', (f, i, z, h) => {
    const w = f.width;
    if (i === 1 || i === 2) return northServiceConnection(f,i,z,h);
    if (i === 5) norman(f);
    else if (w > 2.91)
      bays(f, z, h, 13, Math.max(1, Math.round(w / 3.287)), clay, {
        ratio: 0.704,
        height: 0.565,
        bar: 2,
        glass: cloud,
        sill: light,
      });
    else f.panel(0, w, z, h, 0, clay);
    coping(f, h, vein);
  });
  shell('m2413', (f, i, z, h) => {
    f.panel(0, f.width, z, h, 0, zinc);
    for (let t = 0; t < f.width; t += 0.466) f.panel(t, t + 0.15, z, h, 0.032, metal);
    coping(f, h);
  });
  spanLink([1028.97, -510.2], [1029.17, -530.07], 4.68, 28.451, 36.143, 10, teal);
  shell('pmCourt', (f, i, z, h) => {
    if (sharedHospitalFace('pmCourt', f, i, z, h)) return;
    if (i === 5) mcewen(f);
    else ribbon(f, z, h, 3, aluminium, prism);
    coping(f, h);
  });
  shell('pmSouth', (f, i, z, h) => {
    if (i === 8) cardiac(f);
    else if (i === 0) {
      f.panel(0, f.width, z, h, 0, sand);
      reveal(shift(f, 0.148), 0.476, 12.478, 8.396, 11.052, {
        glass: teal,
        divisions: 5,
        frame: aluminium,
        transom: 0.458,
        plane: -0.046,
      });
      f.ledge(0.425, 12.663, 11.02, 11.177, 0.063, 0.981, zinc);
    } else if (f.width > 5.02) ribbon(f, z, h, 3, sand, prism);
    else f.panel(0, f.width, z, h, 0, sand);
    coping(f, h);
  });
  shell('m2420', (f, i, z, h) => {
    if (i === 2 || i === 1) {
      shop(f, 0.16, 4.881, [], metal, 2.191, 0x526561);
      ribbon(f, 4.882, 15.718, 3, sand, cloud, 2.043, zinc, 0.454);
      screen(f, 15.719, h, 2, Math.ceil(f.width / 1.51), prism, aluminium, spandrel);
      for (let j = 0; j < 8; j++) f.ledge(0, f.width, 16.066 + j * 0.768, 16.134 + j * 0.768, 0.147, 0.423, aluminium);
      for (let t = 0; t < f.width; t += 6.542) f.ledge(t, t + 0.288, 0.17, 15.827, -0.152, 0.221, light);
    } else f.panel(0, f.width, z, h, 0, sand);
    coping(f, h);
  });
  for (const name of ['tgh', 'pmService', 'w1055', 'w1064', 'w1065', 'w1072']) {
    shell(name, (f, i, z, h) => {
      const w = f.width;
      if (sharedHospitalFace(name, f, i, z, h)) return;
      if (w > 3.02) {
        if (name === 'tgh') bays(f, z, h, 12, Math.max(1, Math.round(w / 3.387)), clay, { ratio: 0.593, bar: 2 });
        else
          ribbon(
            f,
            z,
            h,
            Math.max(1, Math.round(h / 4.411)),
            name === 'pmService' ? sand : vein,
            cloud,
            2.144,
            aluminium,
            0.49,
          );
      } else f.panel(0, w, z, h, 0, light);
      coping(f, h);
    });
  }
  plant(1028.21, -541.51, 56.2, 1.622, 4);
  plant(1034.243, -601.234, 52.5, 2.03, 2);
  plant(991.91, -631.519, 22.54, 1.526, 3);
  const sf = segment([985.41, -579.78], [985.33, -572.6]);
  sign(sf, 'TORONTO GENERAL HOSPITAL', '585 UNIVERSITY AVENUE', 'UHN', sf.width, ice, blue);
  seal(shift(sf, 0), 2.055, 1.693, 0.131, gold, 0.325);
  sf.panel(3.577, 3.598, 0.388, 2.048, 0.103, vein);
  emitter(sf.at(3.38, 0.637, 1.044), 4.63, 21.54, 0xffe9c2);
  // The white UHN monument stands by the McEwen door on the lawn.
  // Keep the smaller blue wayfinding pylon near the southern approach.
  // Multiple scales of wayfinding at the pedestrian and vehicle doors.
  const marker = segment([980.67, -621.283], [980.624, -618.126]);
  marker.ledge(0, 3.152, 0.189, 1.968, -0.571, 0.06, blue);
  letters(marker, 'TORONTO', 1.559, 1.088, 2.592, 0.252, 0.088, ice);
  letters(marker, 'GENERAL HOSPITAL', 1.552, 0.731, 2.809, 0.211, 0.094, ice);
  for (const [x, y] of [
    [997.94, -557.36],
    [1000.67, -566.11],
    [992.37, -572.49],
    [995.27, -536.644],
  ]) {
    rod(v(x, y, 0.167), v(x, y, 5.647), 0.083, zinc, 8, 0.057);
    rod(v(x, y, 5.581), v(x, y, 5.864), 0.116, concrete, 11, 0.471);
    rod(v(x, y, 5.81), v(x, y, 5.883), 0.423, warm, 12);
  }
  for (let i = 0; i < 7; i++) {
    const x = 997.147 + i * 1.019;
    rod(v(x, -549.725, 0.159), v(x, -549.725, 0.957), 0.091, zinc, 7);
    rod(v(x, -549.725, 0.858), v(x, -549.725, 0.914), 0.099, gold, 7);
  }
  baySouthReturn();
}
