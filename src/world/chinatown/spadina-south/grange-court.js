// 105 Grange Court, 77 Grange, 73 Grange and the covered rear yard.
// Building outlines and equipment positions from the 2025 municipal survey.
// APCC opens towards the court. The east wall is the stepped side elevation.
// Workshop bays are inferred from address points and the existing service yard.
import {
  B,
  v,
  panel,
  quad,
  pole,
  rod,
  letters,
  roundel,
  roofPanel,
  tin,
  zinc,
  cream,
  glass,
  cast,
  windowGlass,
  slate,
  iron,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  gunmetal,
  milk,
  redOak,
  limestone,
  chalk,
  terracotta,
  mould,
  surround,
  chamber,
  springDoor,
  utility,
  scupper,
  litCase,
  coping,
} from './joinery.js';
import { ventilator, stool, desk, millWindow } from './lofts.js';
import { florist, skinRack } from './fittings.js';
import { booth, portal, pennant, orange, ruby, sea, lemon, prussian, kiwi } from './display.js';
const rose = paint(0x95513b, 0.0215),
  brick = paint(0x754332, 0.0215),
  buff = paint(0xb78c57, 0.0215),
  cinder = paint(0xa9a197, 0.0214);
const green = paint(0x34554a),
  blue = paint(0x22466b),
  scarlet = paint(0xa33130),
  sand = paint(0xd6bf9c),
  black = paint(0x24262a);
const warm = paint(0x97785c, 0.3793),
  cool = paint(0x57616a, 0.3792);
function service(l, r, t, frame, number, wall) {
  const x = (l + r) / 2,
    span = Math.min((r - l) * 0.319, 0.629);
  const a = x - span,
    b = x + span;
  panel(l, a, 0, 0, t, wall);
  panel(b, r, 0, 0, t, wall);
  panel(a, b, 0, 2.675, t, wall);
  chamber(a, b, 0.142, 2.675, 0, 2.691, cast, warm, wall);
  springDoor(a, b, 0.384, 0.183, 2.675, frame, number);
  B(a - 0.084, -0.416, 0.117, b + 0.082, 0.389, 0.189, concrete);
  B(a - 0.182, -0.71, 2.718, b + 0.214, 0.119, 2.873, frame);
  B(a + 0.128, -0.41, 2.674, b - 0.109, -0.216, 2.721, daylight);
  B(a + 0.139, 1.357, 0.181, b - 0.131, 1.761, 0.644, oak);
  if (a - l > 0.29) utility(a - 0.229, -0.141, 0.912, 0.638);
  for (const u of [a - 0.107, b + 0.132]) rod(v(u, -0.614, 2.862), v(u, -0.046, 3.107), 0.022, tin, 5);
}
const concrete = paint(0x999389, 0.0214);
function playroom(l, r, h, i) {
  const a = l + 0.281,
    b = r - 0.231,
    x = (a + b) / 2;
  const top = h - 0.799,
    s = i === 3 ? 1.327 : 0.822;
  panel(l, r, 0, 0, s, brick);
  panel(l, a, 0, s, top, rose);
  panel(b, r, 0, s, top, rose);
  panel(l, r, 0, top, h, brick);
  chamber(a, b, s, top, 0, 3.146, oak, warm, sand, cream);
  panel(a, b, 0.196, s, top, windowGlass);
  surround(a + 0.035, b - 0.04, s + 0.04, top - 0.04, 0.076, 0.261, green, 0.066);
  const n = Math.max(2, Math.round((b - a) / 0.957));
  for (let j = 1; j < n; j++) {
    const p = a + ((b - a) * j) / n;
    mould(p - 0.037, p + 0.038, 0.113, 0.241, s, top, green);
  }
  mould(a, b, 0.087, 0.273, top - 0.47, top - 0.404, green);
  mould(a - 0.092, b + 0.093, -0.175, 0.184, s - 0.095, s, limestone);
  for (let j = 0; j < 4; j++) {
    const p = a + 0.054 + j * 0.116;
    panel(p, p + 0.119, 0.42 + 0.069 * (j % 2), s, top, cream);
  }
  if (i === 1 || i === 4) {
    B(a + 0.115, 2.235, s, b - 0.139, 2.677, s + 1.487, redOak);
    for (const z of [s + 0.15, s + 0.59, s + 1.001]) {
      mould(a + 0.138, b - 0.154, 2.029, 2.264, z, z + 0.063, oak);
      const palette = [lemon, sea, rose, milk, blue, kiwi];
      for (let p = a + 0.174, j = 0; p < b - 0.287; p += 0.132, j++) {
        const c = palette[j % palette.length];
        B(p, 2.052, z + 0.062, p + 0.104, 2.214, z + 0.324 + 0.063 * (j % 2), c);
      }
    }
    B(a + 0.244, 0.924, s, b - 0.13, 1.341, s + 0.147, oak);
    florist(x, 1.111, s + 0.148, 4);
  } else if (i === 3) {
    for (let n = 0; n < 5; n++)
      panel(a + 0.046, b - 0.037, 0.581, top - 0.109 * n - 0.052, top - 0.109 * n - 0.027, cast);
    B(a + 0.182, 1.231, s, b - 0.271, 1.684, s + 0.211, green);
  } else {
    booth(x, 1.725, s, b - a - 0.381, i === 0 ? blue : green, oak);
    pole(x, 0.972, s, s + 0.484, 0.046, tin, 6);
    pole(x, 0.972, s + 0.472, s + 0.551, 0.409, oak, 9);
    for (let u of [x - 0.137, x + 0.084]) B(u, 0.821, s + 0.553, u + 0.17, 1.033, s + 0.607, prussian);
  }
  B(a + 0.182, 0.932, top - 0.125, b - 0.148, 1.247, top - 0.071, daylight);
  mould(l + 0.021, l + 0.148, -0.091, 0.063, 0.13, h - 0.278, rose);
}
function apcc(k, w, h) {
  if (k === 14) {
    const a = 4.863,
      b = 10.819;
    playroom(0, a, h, 1);
    playroom(b, w, h, 0);
    chamber(a, b, 0.148, 3.369, 0, 4.582, cast, rose, sand);
    portal(a, b, 0.17, 3.237, a + 1.818, b - 1.84, 0.703, green, '105');
    panel(a, b, 0, 3.226, h, brick);
    for (const u of [a + 0.103, b - 0.106]) {
      B(u - 0.117, -1.692, 0.116, u + 0.118, 0.208, 0.48, concrete);
      B(u - 0.086, -1.617, 0.459, u + 0.089, -1.431, 2.817, green);
      rod(v(u, -1.53, 2.296), v(u, -0.626, 2.795), 0.054, green, 5);
    }
    B(a - 0.189, -1.842, 2.784, b + 0.195, 0.162, 2.912, cast);
    B(a - 0.22, -1.909, 2.911, b + 0.217, 0.167, 3.714, green);
    letters('ALEXANDRA PARK', (a + b) / 2, -1.934, 3.463, b - a - 0.762, 0.247, chalk, 2, 0.021);
    letters('COMMUNITY CENTRE', (a + b) / 2, -1.936, 3.147, b - a - 1.043, 0.208, milk, 1, 0.019);
    litCase(a + 0.831, a + 1.489, 0.523, 0.998, 'HOURS', green);
    B(a + 0.143, 2.749, 0.145, b - 1.462, 3.53, 1.047, redOak);
    B(a + 0.087, 2.673, 1.037, b - 1.398, 3.611, 1.125, oak);
    desk(a + 1.31, 1.539, 0.162, 1.669, 'archive');
    for (const x of [a + 0.283, b - 0.391]) florist(x, -0.526, 0.138, 5);
    roofPanel(a - 0.46, b + 0.477, -8.733, 0.24, 0.148, cast);
    for (let y = -8.412; y < -0.12; y += 1.235) roofPanel(a - 0.46, b + 0.477, y, y + 0.023, 0.152, concrete);
  } else if (k === 13) {
    playroom(0, w * 0.351, h, 4);
    playroom(w * 0.351, w * 0.739, h, 0);
    playroom(w * 0.739, w, h, 3);
    B(0.345, -0.31, 2.726, w - 0.321, -0.089, 3.492, green);
    letters('ALEXANDRA PARK COMMUNITY CENTRE', w * 0.5, -0.334, 3.109, w - 1.668, 0.261, cream, 1, 0.031);
    roofPanel(0, w, -2.145, 0.078, 0.134, cast);
    for (const x of [1.737, 6.472]) {
      for (const u of [x - 0.709, x + 0.702]) B(u - 0.062, -1.439, 0.13, u + 0.057, -0.945, 0.54, iron);
      for (let j = 0; j < 5; j++) B(x - 0.869, -1.451 + j * 0.115, 0.517, x + 0.873, -1.373 + j * 0.115, 0.585, oak);
      for (const z of [0.767, 0.934]) B(x - 0.879, -0.968, z, x + 0.881, -0.902, z + 0.11, oak);
      for (const u of [x - 0.709, x + 0.702]) B(u - 0.042, -0.96, 0.478, u + 0.039, -0.911, 1.029, iron);
    }
  } else if (k === 1) {
    for (let i = 0; i < 4; i++) playroom((i * w) / 4, ((i + 1) * w) / 4, h, [1, 3, 2, 4][i]);
  } else if (k === 4) {
    service(0, 3.257, h, green, '', brick);
    playroom(3.257, w, h, 1);
  } else if (w > 3.14) {
    playroom(0, w, h, k === 11 ? 4 : 3);
  } else panel(0, w, 0, 0, h, brick);
  if (w > 1) {
    mould(0.006, w - 0.005, -0.064, 0.035, 0.126, 0.32, concrete);
    mould(0, w, -0.172, 0.044, h - 0.367, h - 0.122, redOak);
    mould(0, w, -0.252, 0.29, h - 0.117, h + 0.044, green);
    if (k === 1 || k === 13 || k === 11 || k === 5) scupper(0.149, -0.177, h, tin);
  }
}
function wheel(x, y, z, r) {
  rod(v(x, y, z), v(x, y + 0.214, z), r, black, 15);
  roundel(x, y - 0.014, z, r * 0.64, zinc, 12);
  roundel(x, y - 0.027, z, r * 0.431, gunmetal, 12);
  for (let j = 0; j < 5; j++)
    roundel(x + Math.sin(j * 1.257) * r * 0.284, y - 0.034, z + Math.cos(j * 1.257) * r * 0.284, r * 0.069, tin, 5);
}
function autoBay(l, r, h, style) {
  const a = l + 0.219,
    b = r - 0.231,
    x = (l + r) / 2,
    t = h - 0.813;
  panel(l, a, 0, 0, h, cinder);
  panel(b, r, 0, 0, h, cinder);
  panel(a, b, 0, t, h, cinder);
  chamber(a, b, 0.123, t, 0, 4.446, concrete, cool, cinder, tin);
  if (style === 'office') {
    portal(a, b, 0.171, t, a + 0.283, a + 1.457, 0.192, blue, '77', 0.719);
    desk(x + 0.51, 1.139, 0.176, 2.153, 'archive');
    for (let i = 0; i < 3; i++) wheel(b - 0.457, 2.241, 0.501 + i * 0.689, 0.344);
    B(a + 0.041, 3.367, 0.136, b - 0.317, 3.942, 1.138, blue);
    panel(a + 0.11, b - 0.644, 3.356, 0.279, 1.016, cream);
  } else {
    const d = 0.348,
      start = style === 'half' ? 1.541 : 0.14;
    if (style === 'half') {
      for (const u of [a + 0.52, b - 0.49]) {
        B(u - 0.104, 2.691, 0.144, u + 0.103, 2.971, 3.513, blue);
        B(u - 0.22, 2.625, 0.147, u + 0.204, 3.03, 0.308, iron);
        B(u - 0.066, 2.599, 0.436, u + 0.064, 2.703, 1.573, tin);
      }
      for (let j = 0; j < 3; j++) wheel(a + 1.214, 1.6, 0.461 + j * 0.601, 0.301);
      for (let j = 0; j < 7; j++) {
        const z = 0.173 + 0.135 * j;
        B(b - 1.243, 0.965, z, b - 0.424, 1.541, z + 0.131, scarlet);
        mould(b - 1.189, b - 0.506, 0.949, 0.978, z + 0.101, z + 0.124, zinc);
      }
    }
    const band = style === 'half' ? 2.353 : 1.517;
    mould(a, b, d, d + 0.097, start, band, style === 'yard' ? green : cream);
    mould(a, b, d, d + 0.079, band + 0.543, t, style === 'yard' ? green : cream);
    for (let z = start; z < t - 0.024; z += 0.169)
      if (z < band || z > band + 0.541) mould(a, b, d - 0.029, d + 0.025, z, z + 0.021, concrete);
    panel(a, b, d + 0.047, band, band + 0.55, windowGlass);
    for (let j = 0; j <= 4; j++) {
      const p = a + ((b - a) * j) / 4;
      mould(p - 0.052, p + 0.052, d - 0.052, d + 0.06, band, band + 0.552, blue);
    }
    mould(a, b, d - 0.076, d + 0.094, start, start + 0.114, iron);
    for (let u of [a, b]) mould(u - 0.054, u + 0.054, 0.088, 0.403, 0.136, t, iron);
    B(a + 0.28, 1.441, 2.876, b - 0.238, 1.792, 2.937, daylight);
  }
  mould(a - 0.117, b + 0.118, -0.207, 0.071, t, t + 0.184, iron);
}
function garage(k, w, h) {
  if (k === 4 || k === 5 || k === 9) {
    if (k === 5) {
      autoBay(0, w * 0.518, h, 'half');
      autoBay(w * 0.518, w, h, 'closed');
    } else autoBay(0, w, h, k === 4 ? 'office' : 'closed');
    const panelTop = h - 0.068;
    B(0.013, -0.246, h - 0.912, w - 0.026, 0.099, panelTop, blue);
    if (k === 4) letters('77 GRANGE AVE', w * 0.5, -0.273, h - 0.501, w * 0.701, 0.264, cream, 1, 0.028);
    if (k === 5) letters('SUN HING AUTO', w * 0.5, -0.279, h - 0.501, w * 0.838, 0.442, milk, 2, 0.032);
    if (k === 9) {
      // Lift control and the shallow external weather shield sit to the
      // right of the closed bay. Keep the apron clear for turning vehicles.
      const x = w - 0.221;
      pole(x, -0.17, 1.167, h - 0.991, 0.025, tin, 6);
      mould(x - 0.094, x + 0.097, -0.236, -0.042, 1.041, 1.499, blue);
      for (const [z, m] of [
        [1.154, scarlet],
        [1.26, milk],
        [1.38, cream],
      ])
        roundel(x, -0.254, z, 0.038, m, 7);
      mould(x - 0.145, x + 0.142, -0.32, -0.053, 1.512, 1.564, zinc);
      mould(0.227, w - 0.225, -0.338, -0.076, h - 1.032, h - 0.951, blue);
      for (const p of [0.581, w - 0.583]) {
        mould(p - 0.216, p + 0.214, -0.326, -0.109, h - 1.129, h - 1.026, iron);
        mould(p - 0.18, p + 0.177, -0.312, -0.136, h - 1.157, h - 1.122, daylight);
      }
      for (let j = 0; j < 4; j++)
        B(0.159, -0.267, h - 0.848 + j * 0.189, w - 0.18, -0.224, h - 0.784 + j * 0.189, j % 2 ? cream : scarlet);
    }
    B(0.051, -0.682, 0.112, w - 0.053, 0.058, 0.153, cast);
    scupper(0.162, -0.163, h, tin);
  } else {
    panel(0, w, 0, 0, h, cinder);
    if (w > 3) {
      const n = Math.max(1, Math.round(w / 3.115));
      for (let i = 0; i < n; i++) {
        const u = (i * w) / n;
        mould(u, u + 0.147, -0.139, 0.113, 0.164, h, concrete);
        if (k === 1 || k === 0) {
          mould(u + 0.393, u + w / n - 0.279, -0.088, 0.01, 2.342, 3.581, darkMetal);
          for (let j = 0; j < 7; j++)
            mould(u + 0.422, u + w / n - 0.318, -0.126, -0.058, 2.42 + j * 0.154, 2.479 + j * 0.154, zinc);
        }
      }
      if (k === 1) utility(w - 0.587, -0.162, 0.871, 0.974);
    }
    mould(0, w, -0.053, 0.061, 0.136, 0.419, concrete);
  }
  mould(0, w, -0.152, 0.082, h - 0.083, h + 0.053, blue);
}
const darkMetal = paint(0x3e4145, 0.35);
function grange(k, w, h, number) {
  if (k === 3 || k === 7) {
    const a = 0.236,
      b = w - 0.237;
    const x = k === 3 ? 1.198 : w - 1.159;
    const z = 3.107;
    chamber(a, b, 0.162, z, 0, 3.154, oak, warm, sand);
    portal(a, b, 0.176, z, x - 0.557, x + 0.557, 0.182, green, number, 0.543);
    for (const u of [0, b]) mould(u, u + 0.239, -0.082, 0.084, 0.143, z, brick);
    B(0, -0.212, z, w, 0.142, z + 0.421, green);
    letters(number, w * 0.5, -0.237, z + 0.217, 1.106, 0.263, cream, 2, 0.014);
    if (k === 3) {
      booth(3.641, 1.568, 0.177, 2.817, brick, oak);
      B(2.088,2.552,.162,b-.101,2.907,2.408,redOak);
      for(const z of [.732,1.391,1.926]){
        B(2.147,2.297,z,b-.133,2.63,z+.042,cream);
        for(let j=0;j<(z<1?4:6);j++){
          const p=2.312+j*(b-2.631)/6;
          if(z>1.8&&j<2)continue;
          B(p,2.352,z+.043,p+.176,2.566,z+(j===2?.402:.319),[green,cast,blue,oak][j%4]);
        }
      }
      B(2.049,2.092,2.379,b-.103,2.739,2.446,green);
      B(2.161,2.133,2.349,b-.257,2.252,2.381,daylight);
      desk(3.635, 0.554, 0.168, 2.177, 'archive');
      florist(b - 0.421, 0.773, 0.152, 5);
      for (let i = 0; i < 2; i++)
        millWindow((i * w) / 2, ((i + 1) * w) / 2, z + 0.426, h - 0.198, buff, green, 2, i, 'ocho', 0.084);
    } else {
      florist(0.846, 0.861, 0.179, 6, true);
      const m=x-.673;
      B(m-.097,1.517,.162,m+.021,3.159,z,green);
      B(a+.161,1.567,.928,a+.769,1.993,.979,slate);
      B(a+.473,1.714,.979,a+.532,1.813,1.381,tin);
      B(a+.101,1.674,1.211,a+.848,1.807,1.625,iron);
      panel(a+.156,a+.792,1.667,1.248,1.583,blue);
      B(a+.049,2.634,.162,m-.093,3.156,z,oak);
      B(a+.083,1.508,.162,m-.127,2.668,.856,sand);
      B(a+.052,1.476,.836,m-.104,2.727,.928,oak);
      for(const u of [1.326,1.813,2.17])mould(a+.126,m-.127,2.282,2.652,u,u+.046,cream);
      for(const [u,h] of [[.404,1.65],[.526,1.593],[.653,1.679],[.891,1.574]])
        B(u,2.343,1.372,u+.086,2.589,h,u>.57?green:rose);
      B(x-.413,2.948,.165,x+.431,3.15,2.342,green);
      panel(x-.365,x+.378,2.937,.906,2.245,warm);
      B(a+.17,1.65,2.984,m-.094,1.928,3.095,daylight);
      panel(0, w, 0, z + 0.426, h, rose);
      for (let i = 0; i < 6; i++) mould(0.368, w - 0.341, -0.084, 0.033, 3.675 + i * 0.151, 3.743 + i * 0.151, redOak);
    }
    panel(0, w, 0, h - 0.196, h, brick);
    coping(0, w, h, green, chalk);
    scupper(0.134, -0.166, h);
  } else if (k === 0 || k === 6) {
    for (let i = 0; i < 2; i++)
      millWindow((w * i) / 2, (w * (i + 1)) / 2, 0, h - 0.284, brick, gunmetal, 3, i, 'factory');
    panel(0, w, 0, h - 0.283, h, brick);
    coping(0, w, h, cast, tin);
  } else return false;
  return true;
}
function rearWorkshop(k, w, h) {
  const base = 3.611,
    dz = (h - base - 0.326) / 2;
  if (k === 0) {
    autoBay(0, w * 0.632, 4.051, 'yard');
    service(w * 0.632, w, base, green, '', buff);
    B(0.124, -0.292, 3.162, w * 0.636, 0.176, 3.611, iron);
    scupper(w - 0.109, -0.161, h, tin);
    for (const u of [0.423, w * 0.591]) B(u - 0.053, -0.22, 0.15, u + 0.061, -0.108, 3.187, ochre);
  } else if (k === 2) {
    panel(0, w, 0, 0, base, buff);
    utility(0.228, -0.22, 0.543, 0.964);
  } else {
    const n = 3;
    for (let i = 0; i < n; i++) millWindow((w * i) / n, (w * (i + 1)) / n, 0, base, buff, iron, 3, i, 'factory');
  }
  const cols = k % 2 ? 4 : 3;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < 2; j++) {
      const z = base + j * dz;
      millWindow((w * i) / cols, (w * (i + 1)) / cols, z, z + dz, buff, green, 2, i + j, 'loft', j ? 0.114 : 0);
    }
  if (k === 0) {
    for (const z of [base, base + dz]) {
      B(0.276, -0.941, z - 0.121, w - 0.369, 0.031, z + 0.021, iron);
      for (const q of [0.413, 0.931]) mould(0.332, w - 0.41, -0.938, -0.887, z + q, z + q + 0.043, iron);
      for (let u = 0.33; u < w - 0.298; u += 0.37) pole(u, -0.914, z, z + 0.927, 0.021, iron, 4);
      for (let j = 0; j < 6; j++) B(0.574 + j * 1.364, -0.903, z - 0.166, 0.631 + j * 1.364, -0.048, z - 0.047, iron);
    }
    const a = v(1.674, -1.014, base),
      b = v(4.65, -1.014, base + dz);
    for (const q of [0.014, 0.581, 0.891]) rod(a.add(v(0, 0, q)), b.add(v(0, 0, q)), 0.031, iron, 5);
    for (let j = 0; j < 12; j++) {
      const p = 1.674 + j * 0.248,
        z = base + (j * dz) / 12;
      B(p, -1.104, z, p + 0.266, -0.24, z + 0.04, gunmetal);
      pole(p, -1.035, z, z + 0.891, 0.021, gunmetal, 5);
    }
  }
  panel(0, w, 0, h - 0.328, h, buff);
  coping(0, w, h, concrete, zinc);
}
const ochre = paint(0xad723c);
export function grangeCourt(id, k, w, h) {
  if (id === 141431 && k === 5) restaurant(w, h);
  else if (id === 137081 && k === 3) optics(w, h);
  else if (id === 141417) ogden(k, w, h);
  else if (id === 140132) apcc(k, w, h);
  else if (id === 140169) garage(k, w, h);
  else if (id === 140681) rearWorkshop(k, w, h);
  else if (id === 140684 || id === 140693) return grange(k, w, h, id === 140684 ? '73' : '73A');
  else return false;
  return true;
}
export function communityRoof(id, h) {
  if (id === 140132) {
    B(-129.75, -158.46, h, -120.34, -143.88, h + 0.628, brick);
    B(-129.91, -158.59, h + 0.592, -120.24, -143.79, h + 0.714, cast);
    for (const y of [-156.79, -151.43, -146.57, -141.31]) ventilator(-117.91, y, h + 0.041, 1.516, 1.342, tin);
    B(-118.13, -157.98, h, -117.63, -140.54, h + 0.13, zinc);
    for (const y of [-154.61, -149.57, -143.18]) {
      B(-116.45, y, h, -115.27, y + 1.036, h + 0.163, iron);
      B(-116.41, y + 0.043, h + 0.153, -115.31, y + 0.971, h + 0.284, cream);
    }
  } else if (id === 140681) {
    for (let j = 0; j < 5; j++) {
      const x = -59.515 + j * 2.054;
      B(x, -299.641, h, x + 1.956, -291.984, h + 0.163, zinc);
      for (const s of [-1, 1]) {
        const a = v(x + 0.978 + s * 0.987, -299.614, h + 0.14),
          b = v(x + 0.979, -299.61, h + 0.633);
        quad(a, b, b.add(v(0, 7.61, 0)), a.add(v(0, 7.61, 0)), windowGlass);
        rod(a, b, 0.062, zinc, 5);
        rod(a, a.add(v(0, 7.622, 0)), 0.052, iron, 5);
      }
    }
  } else return false;
  return true;
}

// Queen West. The restaurant uses the low single-storey block west of
// Rivoli. The paired fashion and eyewear shops have an upper brick storey.
function restaurant(w, h) {
  const a = 0.368,
    b = w - 0.349,
    x = w * 0.5;
  const top = 3.427;
  chamber(a, b, 0.148, top, 0, 5.417, cast, warm, whiteTile);
  portal(a, b, 0.162, top, x - 1.193, x + 1.194, 0.231, gunmetal, '336', 0.513);
  for (const u of [0, w - 0.351]) mould(u, u + 0.36, -0.182, 0.061, 0.112, h, brick);
  for (const side of [-1, 1]) {
    const l = side === -1 ? a : x + 1.316,
      r = side === -1 ? x - 1.317 : b;
    for (let i = 0; i < 4; i++) {
      const u = l + ((r - l) * (i + 0.5)) / 4;
      booth(u, 2.119, 0.153, 1.417, scarlet, oak);
      pole(u, 1.537, 0.162, 0.892, 0.044, iron, 6);
      B(u - 0.428, 1.118, 0.842, u + 0.461, 1.913, 0.914, oak);
      for (const off of [-0.234, 0.19]) {
        const p = u + off;
        B(p - 0.108, 1.307, 0.918, p + 0.113, 1.564, 1.036, scarlet);
        pole(p + 0.065, 1.739, 0.926, 1.11, 0.061, cream, 8);
        pole(p + 0.065, 1.739, 1.102, 1.136, 0.067, ruby, 8);
      }
      stool(u, 0.849, 0.154, redOak);
      pole(u, 1.461, 2.102, top, 0.018, iron, 5);
      rod(v(u, 1.461, 2.063), v(u, 1.461, 2.412), 0.184, black, 9, 0.096);
      pole(u, 1.461, 2.043, 2.071, 0.173, daylight, 8);
    }
    B(l + 0.172, 4.022, 0.155, r - 0.195, 4.707, 1.147, redOak);
    for (let j = 0; j < 4; j++) {
      const p = l + ((j + 0.5) * (r - l)) / 4;
      B(p - 0.647, 4.671, 1.697, p + 0.647, 4.809, 2.621, black);
      panel(p - 0.614, p + 0.611, 4.659, 1.734, 2.585, whiteTile);
      roundel(p, 4.641, 2.294, 0.214, orange, 10);
      for (let z of [1.856, 1.949]) panel(p - 0.313, p + 0.336, 4.646, z, z + 0.043, scarlet);
    }
    pennant(l + 0.123, r - 0.154, 2.982, 0.493, scarlet, scarlet, 0.918);
  }
  mould(0.221, w - 0.211, -0.147, 0.084, top - 0.013, h, brick);
  mould(x - 3.963, x + 3.959, -0.229, -0.115, top + 0.11, h - 0.172, whiteTile);
  letters('Chick-fil-A', x, -0.295, 4.123, 6.276, 0.742, scarlet, 3, 0.078);
  coping(0, w, h, gunmetal, cast);
  for (let u of [a + 0.047, b - 0.052]) scupper(u, -0.182, h);
  roofPanel(0, w, -7.862, 0.027, 0.137, cast);
  for (let x = 1.115; x < w; x += 1.553) roofPanel(x, x + 0.02, -7.82, 0.041, 0.141, concrete);
}
const whiteTile = paint(0xf0e8db, 0.0214);
function optics(w, h) {
  const breakAt = w * 0.423;
  for (let [l, r, eyewear] of [
    [0, breakAt, true],
    [breakAt, w, false],
  ]) {
    const a = l + 0.186,
      b = r - 0.187,
      x = (l + r) * 0.5;
    const t = 3.278,
      frame = eyewear ? black : green;
    const front = eyewear ? lemon : green;
    const u = l + (r - l) * (eyewear ? 0.337 : 0.71);
    chamber(a, b, 0.142, t, 0, 3.63, oak, eyewear ? sand : cool, cream);
    portal(a, b, 0.166, t, u - 0.611, u + 0.611, 0.259, frame, eyewear ? '411' : '415', 0.516);
    for (const p of [l, r - 0.188]) mould(p, p + 0.191, -0.105, 0.134, 0.119, 4.174, frame);
    mould(l + 0.034, r - 0.031, -0.229, 0.111, t - 0.018, 4.138, front);
    letters(eyewear ? 'MOSCOT' : 'NEON', x, -0.277, 3.728, (r - l) * 0.774, 0.474, eyewear ? black : cream, 2, 0.063);
    for (const [q, s] of [
      [a + 0.076, u - 0.683],
      [u + 0.684, b - 0.092],
    ]) {
      if (s - q < 0.548) continue;
      if (eyewear) {
        B(q, 0.739, 0.179, s, 1.172, 0.87, redOak);
        for (let j = 0; j < 4; j++) {
          const z = 0.87 + j * 0.286;
          mould(q, s, 0.683, 1.235, z, z + 0.042, oak);
          for (let k = q + 0.183; k < s - 0.104; k += 0.351) {
            B(k - 0.038, 0.891, z + 0.046, k + 0.041, 0.972, z + 0.156, milk);
            for (const sign of [-1, 1]) {
              roundel(k + sign * 0.065, 0.866, z + 0.132, 0.066, j % 2 ? iron : redOak, 10, 0.069);
              roundel(k + sign * 0.065, 0.85, z + 0.132, 0.053, blue, 10, 0.055);
            }
          }
        }
        B(q + 0.032, 2.131, 0.164, s - 0.03, 2.711, 1.016, oak);
        for (let j = 0; j < 5; j++)
          mould(q + 0.027, s - 0.052, 2.083, 2.162, 0.251 + j * 0.146, 0.381 + j * 0.146, sand);
      } else {
        skinRack(q, s, 1.174, 1.96, [prussian, green, rose, lemon, sand], 'coat');
        skinRack(q, s, 2.734, 2.19, [scarlet, brick, oak, gunmetal], 'shirt');
        for (let p = q + 0.181; p < s - 0.068; p += 0.532) B(p - 0.146, 0.552, 0.297, p + 0.131, 0.962, 0.608, redOak);
      }
      B(q, 0.937, t - 0.277, s, 1.093, t - 0.206, daylight);
    }
    const n = eyewear ? 2 : 3;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 2; j++) {
        const z = 4.134 + (j * (h - 4.457)) / 2;
        millWindow(
          l + ((r - l) * i) / n,
          l + ((r - l) * (i + 1)) / n,
          z,
          z + (h - 4.457) / 2,
          eyewear ? buff : rose,
          frame,
          2,
          i + j,
          'ocho',
          j ? 0.127 : 0,
        );
      }
    panel(l, r, 0, h - 0.324, h, eyewear ? buff : rose);
    coping(l, r, h, frame, cast);
    scupper(l + 0.082, -0.178, h, tin);
  }
}
// Each recess on the south side of the school is a separate survey
// edge. Number the classroom windows continuously across the jogs.
// The occupied depths, blinds and furniture are estimates.
const ogdenRooms={
  6:[[0,1,3.138],[1,7,3.569],[2,3,3.151]],
  8:[[1,8,3.456]],
  10:[[0,5,3.388],[3,1,3.61]],
  12:[[2,6,3.691],[3,5,3.476]],
  14:[[1,1,3.423],[0,8,3.721]],
};
function classroom(l,r,base,head,zone,back,k,i){
  const x=(l+r)*.5;
  const a=l+.162,b=r-.157;
  const z=base+.712;
  // The shelves face forward from a wall with a visible end return.
  if(zone===0||zone===2){
    const left=zone===0?x+.198:a;
    const right=zone===0?b:x-.113;
    const edge=zone===0?left:right-.068;
    B(left,back-.345,base,right,back-.024,z+.889,zone===0?oak:blue);
    B(edge,back-.701,base,edge+.058,back-.319,head,cast);
    for(const h of [z-.31,z+.074,z+.592]){
      B(left+.061,back-.618,h,right-.064,back-.308,h+.047,cream);
      const n=Math.floor((right-left-.191)/.106);
      for(let j=0;j<n;j++){
        const p=left+.096+j*.106;
        const c=[brick,cream,green,buff,oak,blue,lemon][(j+zone+i)%7];
        B(p,back-.577,h+.047,p+.091,back-.346,h+.216+.053*((k+j)%3),c);
      }
    }
    const p=zone===0?a:x+.191, q=zone===0?x-.076:b;
    B(p,back-.146,z-.163,q,back-.041,head-.618,oak);
    panel(p+.039,q-.041,back-.152,z-.111,head-.668,k===12?green:cream);
    for(let j=0;j<3;j++){
      const u=p+.099+j*(q-p-.188)/3;
      panel(u,u+(q-p-.188)*.271,back-.161,z+.284+j*.121,z+.776+j*.121,[sea,lemon,brick][j]);
    }
  }else{
    const p=zone===1?a+.12:b-.718;
    B(p,back-.661,base,p+.601,back-.019,head-.491,blue);
    for(const u of [p+.036,p+.315]){
      B(u,back-.715,base+.069,u+.249,back-.652,head-.581,zone===1?buff:sea);
      B(u+.179,back-.747,z,u+.209,back-.711,z+.164,tin);
    }
    const left=zone===1?p+.742:a,right=zone===1?b:p-.068;
    B(left,back-.116,z-.164,right,back-.05,head-.765,oak);
    panel(left+.039,right-.037,back-.119,z-.097,head-.816,green);
    B(left,back-.248,z-.179,right,back-.074,z-.129,cast);
    for(const [m,off] of [[cream,.091],[lemon,.296]])B(left+off,back-.211,z-.129,left+off+.102,back-.186,z-.109,m);
    const p0=zone===1?left+.441:right-.51;
    B(p0-.522,1.791,z-.148,p0+.523,2.285,z-.075,oak);
    for(const dx of [-.446,.391])B(p0+dx,1.823,base,p0+dx+.04,2.243,z-.147,blue);
    B(p0-.162,1.867,z-.074,p0+.159,2.156,z-.021,brick);
  }
  // One pendant per table, with visible cable drops rather than
  // another strip at eye level along the full glazing.
  const u=zone===0?x-.297:zone===3?x+.338:x;
  const y=back-1.065,t=head-(k===8?.582:.404);
  B(u-.598,y,t,u+.598,y+.242,t+.065,cast);
  B(u-.555,y+.028,t-.021,u+.551,y+.217,t,daylight);
  for(const dx of [-.441,.44])pole(u+dx,y+.122,t+.057,head,.009,iron,5);
}
function ogden(k, w, h) {
  if (k === 16) {
    const x = w * 0.5;
    chamber(0.316, w - 0.312, 0.143, 3.807, 0, 4.177, cast, warm, brick);
    portal(0.316, w - 0.312, 0.167, 3.766, x - 1.199, x + 1.199, 0.467, blue, '', 0.412);
    for (let u of [0, w - 0.317]) mould(u, u + 0.318, -0.238, 0.213, 0.127, h, brick);
    mould(0.239, w - 0.247, -0.249, 0.189, 3.725, h, rose);
    B(-0.346, -1.369, 3.364, w + 0.346, 0.059, 3.655, cast);
    letters('OGDEN', x, -0.312, 4.859, w * 0.612, 0.512, milk, 2, 0.057);
    letters('JUNIOR PUBLIC SCHOOL', x, -0.317, 4.227, w * 0.833, 0.201, cream, 2, 0.026);
    litCase(.469,1.54,.239,1.297,'SCHOOL',blue);
    for(const u of [x-1.24,x,x+1.24])B(u-.044,3.672,.146,u+.047,3.791,3.686,blue);
    panel(x-1.237,x+1.239,3.774,.146,3.671,glass);
    for(const z of [.328,1.071,2.421])B(x-1.238,3.651,z,x+1.235,3.763,z+.079,blue);
    for(const y of [.983,2.711])B(x-.769,y,3.699,x+.769,y+.199,3.807,daylight);
    roofPanel(0, w, -3.38, 0.042, 0.14, cast);
  } else if (w > 3.1) {
    const n = Math.max(1, Math.round(w / 4.964));
    for (let i = 0; i < n; i++) {
      const l = (w * i) / n,
        r = (w * (i + 1)) / n;
      if ((k === 4 && [4, 10].includes(i)) || (k === 1 && i === 1)) {
        service(l, r, h, blue, '', brick);
      } else {
        const room=ogdenRooms[k]?.[i];
        const zone=room?.[0]??(i<3?0:i<7?1:i<10?2:3);
        const blind=room?.[1]??[0,3,7,6,4,3,8,1,0,5,2,6][i]??i;
        millWindow(l,r,0,h-.618,rose,blue,4,blind,'school',0,room?.[2]);
        const a=l+.131*(r-l),b=r-.127*(r-l),base=(h-.618)*.192;
        if(room)classroom(a,b,base,(h-.618)*.844,zone,room[2],k,i);
        if(zone===0||zone===2){
          B(a,1.074,base,b,1.423,base+.467,zone===2?blue:green);
          B(a-.017,.988,base+.451,b+.014,1.423,base+.503,oak);
          for(let j=0;j<5;j++){
            const p=a+.122+j*.131;
            B(p,1.127,base+.501,p+.091,1.337,base+.74+(j%3)*.038,[cream,brick,blue,lemon,sea][j]);
          }
        }else{
          const x=zone===1?a+(b-a)*.687:a+(b-a)*.276;
          B(x-.065,.86,base,x+.077,1.421,(h-.618)*.843,cast);
          panel(a+.05,x-.069,1.401,base+.435,base+1.683,green);
          panel(x+.084,b-.063,1.402,base+.637,base+1.57,cream);
        }
        if(b-a>2.124 && h>3.023){
          const p=zone===1?a+.667:b-.759;
          B(p-.446,.484,base+.298,p+.421,.84,base+.367,oak);
          for(const u of [p-.397,p+.362])B(u-.021,.531,base,u+.023,.776,base+.309,iron);
          if(zone===1||zone===3){
            B(p-.244,.549,base+.363,p+.237,.761,base+.412,blue);
            B(p-.227,.561,base+.415,p+.214,.747,base+.427,cream);
          }else{
            B(p-.125,.712,base+.362,p+.118,.788,base+.738,slate);
            B(p-.255,.683,base+.654,p+.248,.781,base+.933,blue);
            panel(p-.21,p+.207,.681,base+.689,base+.894,sea);
          }
          const u=zone===1?a+.241:b-1.116;
          const offset=room?[.217,.564,.129,.872][zone]:0;
          const v0=room ? .483+.402*zone : .473,z=base+1.442+offset;
          B(u,v0,z,u+.783,v0+.304,z+.059,cream);
          B(u+.047,v0+.05,z-.024,u+.748,v0+.201,z+.003,daylight);
          for(const dx of [.082,.696]){
            if(room)B(u+dx,v0+.173,z+.04,u+dx+.025,v0+.215,(h-.618)*.844,tin);
            else B(u+dx,.758,z+.009,u+dx+.025,1.427,z+.049,tin);
          }
        }
        mould(l + 0.044, l + 0.274, -0.229, 0.031, 0.135, h - 0.333, brick);
        mould(l + 0.03, l + 0.292, -0.249, 0.051, 0.183, 0.721, concrete);
        if (i % 3 === 2) {
          for (let j = 0; j < 3; j++) {
            const u = l + 0.889 + j * 0.784;
            panel(u, u + 0.527, 0.47, 1.424, 2.032, [lemon, orange, sea][j]);
            roundel(u + 0.283, 0.461, 1.78, 0.164, cream, 7);
          }
        }
      }
    }
    panel(0, w, 0, h - 0.621, h, brick);
    if (k === 4 || k === 6 || k === 1) scupper(w - 0.124, -0.172, h);
  } else panel(0, w, 0, 0, h, brick);
  coping(0, w, h, gunmetal, cast);
}
