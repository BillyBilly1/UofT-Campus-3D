import {augustaCase} from './augusta-cases.js';
import {augusta149} from './augusta149.js';
// 594 Dundas and the 586/588 twin gables are based on the HCD,
// Whippersnapper and Toronto Travellers Home photographs. Their shared
// back walls and roof returns are estimates constrained by City Massing.
import {
  B,
  v,
  quad,
  pole,
  rod,
  section,
  panel,
  roofPanel,
  letters,
  roundel,
  cream,
  cast,
  slate,
  tin,
  iron,
  zinc,
  oak,
  daylight,
  glass,
} from './kit.js';
import {
  paint,
  brass,
  mould,
  redOak,
  black,
  gunmetal,
  milk,
  limestone,
  curved,
  coping,
  rail,
  scupper,
  flutes,
  utility,
} from './joinery.js';
import {
  warm,
  clay,
  soot,
  green,
  white,
  velvet,
  night,
  trim,
  stucco,
  felt,
  ochre,
  pass,
  display,
  light,
  bay,
  gable,
} from './market-row-detail.js';
import { orange, lemon, ruby, sea, grape, prussian, pink, bevel, bottles } from './display.js';
const rust = paint(0x9e5139, 0.0215),
  brick = paint(0x9b452f, 0.0215),
  mortar = paint(0xb77856, 0.0215),
  attic = paint(0x335442, 0.0218),
  sand = paint(0xc09c80, 0.0214),
  cafe = paint(0x41312d, 0.0218),
  silk = paint(0xe8ac53),
  dark = paint(0x292b30, 0.0215),
  ferric = paint(0x783636, 0.0218);
function hostel(w) {
  // Segmental attic heads belong to the projecting bays. The centre
  // doors sit 1.75 m behind that outer wall under a separate porch roof.
  for (const [a, b, k] of [
    [0.031, 3.787, 1],
    [w - 3.777, w - 0.031, -1],
  ]) {
    bay(a, b, 0.066, 3.967, clay, milk, 0.819, true);
    bay(a, b, 3.967, 7.669, clay, white, 0.819, true);
    B(a - 0.076, -0.921, 7.563, b + 0.083, 0.038, 7.694, green);
    for (const s of [a + 0.074, b - 0.098]) {
      B(s - 0.084, -0.546, 7.286, s + 0.071, -0.437, 7.612, attic);
      rod(v(s, -0.439, 7.197), v(s, -0.756, 7.578), 0.043, attic, 6);
    }
    section(v(a - 0.013, -0.829), v(b + 0.013, -0.829), (r) => gable(0, r, 7.669, 3.095, 5.134, clay, attic, true));
    const x = (a + b) / 2;
    if (k === 1) {
      B(x - 0.372, -1.083, 4.742, x + 0.387, -0.733, 5.128, cream);
      for (let j = 0; j < 7; j++) panel(x - 0.312, x + 0.174, -1.09, 4.79 + j * 0.041, 4.807 + j * 0.041, slate);
      pole(b - 0.421, -0.526, 4.301, 5.14, 0.026, iron, 6);
      roundel(b - 0.43, -0.763, 5.111, 0.316, tin, 15, 0.322);
      rod(v(b - 0.43, -0.771, 5.111), v(b - 0.349, -1.081, 4.916), 0.024, iron, 6);
    }
    // Brick skewbacks close the narrow cheek against the flat central wall.
    B(a - 0.049, -0.078, 0.004, a + 0.026, 0.078, 7.619, clay);
    B(b - 0.032, -0.053, 0.004, b + 0.041, 0.038, 7.619, clay);
  }
  pass(3.781, w / 2, 0, 3.968, '588', rust, milk, 3.387);
  pass(w / 2, w - 3.774, 0, 3.968, '586', rust, ferric, 3.385);
  light(3.775, w / 2, 3.951, 7.669, 4.492, 6.876, rust, milk, 'shade', 0.104, 1, 0.178);
  light(w / 2, w - 3.771, 3.951, 7.669, 4.492, 6.876, rust, milk, 'warm', 0.104, 1, 0.189);
  for (const x of [3.931, 5.869, w - 3.971]) {
    B(x - 0.136, -1.934, 0.103, x + 0.152, -1.647, 1.756, ferric);
    B(x - 0.17, -1.958, 1.714, x + 0.164, -1.616, 1.808, milk);
    pole(x, -1.785, 1.807, 3.392, 0.086, cream, 8);
    B(x - 0.132, -1.919, 3.223, x + 0.134, -1.65, 3.382, milk);
  }
  for (const [l, r] of [
    [2.86, 3.947],
    [5.384, 6.342],
    [7.773, w - 2.86],
  ]) {
    rail(l, r, -1.848, 0.752, 0.923, milk, 0.127);
    B(l, -1.912, 0.139, r, -0.062, 0.751, ferric);
    for (let j = 0; j < 4; j++) B(l, -1.923, 0.188 + j * 0.128, r, -1.907, 0.212 + j * 0.128, velvet);
  }
  B(2.979, -2.027, 3.376, w - 2.988, 0.035, 3.513, redOak);
  B(2.917, -2.098, 3.433, w - 2.923, -1.971, 3.577, cream);
  quad(v(2.93, -2.106, 3.565), v(w - 2.925, -2.106, 3.565), v(w - 2.925, 0.016, 3.991), v(2.93, 0.016, 3.991), felt);
  for (let x = 3.171; x < w - 2.958; x += 0.437) rod(v(x, -2.107, 3.579), v(x, 0.007, 3.994), 0.016, zinc, 5);
  B(3.685, -2.131, 3.057, 6.596, -2.045, 3.374, attic);
  letters('TORONTO TRAVELLERS HOME', 5.134, -2.156, 3.218, 2.787, 0.146, cream);
  B(6.65, -2.122, 3.066, 8.162, -2.063, 3.386, ferric);
  letters('586 HOTEL', 7.399, -2.159, 3.229, 1.342, 0.151, milk);
  // Rear slope between the two gables and the lower accommodation.
  quad(v(3.52, -0.236, 7.677), v(w - 3.521, -0.236, 7.677), v(w - 3.521, 2.247, 9.132), v(3.52, 2.247, 9.132), felt);
  quad(v(3.52, 2.247, 9.132), v(w - 3.521, 2.247, 9.132), v(w - 3.521, 5.546, 7.654), v(3.52, 5.546, 7.654), felt);
  B(3.512, -0.257, 7.522, w - 3.511, 0.072, 7.705, attic);
  scupper(5.868, -0.191, 7.626, zinc, 4.141);
}
function mingHui(w) {
  // The broad second-floor strip and blue side board are visible from
  // outside the hostel. The operator is in the Chinatown BIA directory.
  display(0, 4.832, 3.013, 0.738, bronzeFrame, clay, 3, 2.431, 3.477, stucco);
  pass(4.832, w, 0, 3.483, '584', warm, bronzeFrame, 3.161);
  B(2.017,2.281,.739,2.456,3.476,2.646,redOak);
  for (const z of [1.148,1.543,1.947,2.342]) {
    B(2.046,2.103,z,2.429,2.315,z+.046,brass);
    for(let j=0;j<(z<1.8?3:2);j++)
      B(2.066,2.126,z+.046+j*.081,2.417,2.285,z+.127+j*.081,j%2?sea:cream);
  }
  for (const x of [1.121, 3.378]) {
    B(x-.678,2.825,.738,x+.661,3.477,2.563,oak);
    B(x-.608,2.318,.738,x+.61,2.836,1.254,redOak);
    for (const p of [x-.682,x+.672]) {
      B(p-.038,2.761,1.36,p+.038,2.863,2.41,brass);
      B(p-.021,2.742,1.408,p+.021,2.774,2.367,daylight);
    }
    roundel(x, 2.81, 1.848, 0.642, brass, 21);
    roundel(x, 2.783, 1.849, 0.581, tin, 21);
    B(x - 0.715, 2.214, 1.248, x + 0.7, 2.826, 1.327, redOak);
    pole(x, 1.261, 0.746, 1.193, 0.061, tin, 6);
    B(x - 0.327, 1.064, 1.129, x + 0.324, 1.642, 1.291, night);
    B(x - 0.291, 1.522, 1.273, x + 0.286, 1.673, 1.702, night);
    for (let i = 0; i < 4; i++)
      pole(x - 0.423 + 0.183 * i, 2.581, 1.328, 1.541 + 0.041 * i, 0.047, i === 2 ? milk : sea, 7);
  }
  B(0.063, -0.122, 2.984, 4.806, 0.034, 3.565, prussian);
  letters('MING HUI SALON', 2.422, -0.168, 3.279, 4.144, 0.268, milk, 1, 0.043);
  B(0.181, -0.142, 3.612, 2.534, 0.12, 4.833, prussian);
  letters('明輝髪廊', 1.358, -0.191, 4.386, 2.156, 0.421, silk, 0, 0.038);
  letters('HAIR FASHION', 1.354, -0.198, 3.897, 2.169, 0.196, cream, 1, 0.043);
  for (const x of [0.327, 2.428]) rod(v(x, -0.048, 4.968), v(x, -0.469, 4.895), 0.027, iron, 5);
  light(0, w, 3.488, 7.146, 4.781, 6.09, warm, bronzeFrame, 'shade', 0, 4, 0.128);
  coping(0, w, 7.14, warm, sand);
}
const bronzeFrame = paint(0x624b39, 0.41);
function leaded(l, r, z, h) {
  // Diagonal lead strips are set against translucent amber upper lights.
  const n = Math.ceil((r - l) / 0.189),
    d = (r - l) / n,
    t = (h - z) * 0.5;
  panel(l, r, 0.005, z, h, glass);
  for (let j = 0; j < n; j++) {
    const x = l + j * d;
    for (const s of [1, -1]) {
      const a = v(x, -0.009, z + t + s * t),
        b = v(x + 0.5 * d, -0.01, z + t),
        q = v(x + d, -0.009, z + t + s * t);
      rod(a, b, 0.008, gunmetal, 4);
      rod(b, q, 0.008, gunmetal, 4);
    }
  }
  B(l, -0.068, z - 0.023, r, 0.054, z + 0.023, brass);
  B(l, -0.063, h - 0.035, r, 0.078, h + 0.026, brass);
}
function ornament(w, h, corner) {
  for (const [z, reach, m] of [
    [3.513, 0.132, brick],
    [3.663, 0.197, sand],
    [6.171, 0.116, rust],
    [6.323, 0.158, mortar],
    [h - 0.552, 0.099, clay],
    [h - 0.236, 0.224, brick],
    [h - 0.167, 0.298, ochre],
    [h - 0.09, 0.377, rust],
  ]) {
    B(-0.037, -reach, z, w + 0.039, 0.037, z + 0.084, m);
  }
  for (let p = 0.156; p < w - 0.069; p += 0.341) {
    B(p - 0.077, -0.219, h - 0.491, p + 0.053, 0.027, h - 0.222, rust);
    B(p - 0.096, -0.242, h - 0.297, p + 0.071, -0.089, h - 0.218, mortar);
  }
  for (const u of [0.134, w - 0.138]) {
    B(u - 0.074, -0.083, 3.754, u + 0.075, 0.054, h - 0.54, rust);
    for (const z of [3.843, 4.006, 6.131, 6.299, 8.484]) B(u - 0.101, -0.144, z, u + 0.103, 0.014, z + 0.074, mortar);
  }
  if (!corner) return;
  // The upper parapet over the splayed corner rounds off in plan.
  for (let j = 0; j < 12; j++) {
    const at = (i, b, t) => v((w * i) / 12, -0.241 - 0.338 * Math.sin((i * Math.PI) / 12) - b, t);
    quad(at(j, 0, h - 0.248), at(j + 1, 0, h - 0.248), at(j + 1, 0, h + 0.191), at(j, 0, h + 0.191), brick);
    // Return the rolled lip and masonry around the two ends.
    // From the roof the single street-facing skin was invisible.
    quad(at(j + 1, -.812, h - .248), at(j, -.812, h - .248), at(j, -.812, h + .191), at(j + 1, -.812, h + .191), rust);
    quad(at(j, .063, h + .116), at(j + 1, .063, h + .116), at(j + 1, .063, h + .191), at(j, .063, h + .191), mortar);
    quad(at(j, 0, h + .116), at(j + 1, 0, h + .116), at(j + 1, .063, h + .116), at(j, .063, h + .116), mortar);
    if (j === 0 || j === 11) {
      const k = j ? 12 : 0;
      for (const [outer, inner, low, high] of [[0,-.812,-.248,.191],[.063,0,.116,.191]]) {
        const u = j ? outer : inner, t = j ? inner : outer;
        quad(at(k,u,h+low),at(k,t,h+low),at(k,t,h+high),at(k,u,h+high),rust);
      }
    }
    quad(
      at(j, 0.063, h + 0.191),
      at(j + 1, 0.063, h + 0.191),
      at(j + 1, -0.812, h + 0.191),
      at(j, -0.812, h + 0.191),
      mortar,
    );
    quad(at(j, -0.812, h - 0.248), at(j + 1, -0.812, h - 0.248), at(j + 1, 0, h - 0.248), at(j, 0, h - 0.248), rust);
  }
}
function trade(l, r, y, z) {
  const q = (r - l) / 5;
  for (let j = 0; j < 5; j++) {
    const x = l + q * j;
    B(x + 0.037, y, z, x + q - 0.023, y + 0.022, z + 1.512, [ferric, grape, orange, prussian, velvet][j]);
    for (const t of [0.116, 0.223, 0.287, 1.184, 1.279, 1.352])
      panel(x + 0.056, x + q - 0.039, y - 0.011, z + t, z + t + 0.021, j % 2 ? cream : silk);
    for (let k = 0; k < 3; k++) {
      const a = x + (q * (k + 1)) / 4;
      quad(
        v(a - 0.069, y - 0.012, z + 0.822),
        v(a, y - 0.012, z + 0.684),
        v(a + 0.069, y - 0.012, z + 0.822),
        v(a, y - 0.012, z + 0.96),
        j % 2 ? ochre : cream,
      );
    }
  }
  for (const q of [l + 0.267, r - 0.227]) {
    pole(q, y - 0.553, z - 0.106, z + 0.044, 0.226, brass, 10);
    bevel(q, y - 0.553, z + 0.043, 0.179, 0.361, brass, 9);
    pole(q, y - 0.553, z + 0.387, z + 0.538, 0.061, oak, 7);
    roundel(q, y - 0.559, z + 0.708, 0.219, brass, 11);
  }
}
function gibbard(w, h, k) {
  const bevelled = k === 1,
    west = k === 0;
  if (bevelled) {
    pass(0, w, 0, 3.512, '594', brick, cream, 2.809);
    B(-0.021, -0.212, 2.809, w + 0.021, 0.076, 3.537, cream);
    letters('INDO-EAST', w / 2, -0.242, 3.278, w - 0.123, 0.231, ferric, 1, 0.028);
    letters('TRADING', w / 2, -0.243, 3.012, w - 0.376, 0.151, ferric);
    light(0, w, 3.529, 6.373, 4.074, 5.778, brick, ferric, 'tall', 0.157, 2, 0.187);
    light(0, w, 6.373, h, 6.976, 8.622, brick, cream, 'shade', 0.193, 1, 0.218);
  } else if (west) {
    display(0, w, 2.864, 0.511, ferric, green, 2, 2.147, 2.002, velvet, -1.33);
    leaded(0.173, w - 0.169, 2.21, 2.777);
    trade(0.249, w - 1.172, 1.388, 0.684);
    B(-0.049, -0.183, 2.837, w + 0.087, 0.064, 3.554, cream);
    letters('INDO-EAST TRADING', w * 0.5, -0.244, 3.251, w - 0.132, 0.243, brick, 1, 0.053);
    letters('WHOLESALE  RETAIL', w * 0.5, -0.226, 2.989, w - 0.392, 0.115, cafe);
    light(0, w, 3.543, 6.373, 4.061, 5.851, brick, ferric, 'shade', 0.156, 2, 0.171);
    light(0, w, 6.373, h, 6.94, 8.617, brick, cream, 'warm', 0.151, 2, 0.189);
  } else {
    display(0, 5.286, 2.852, 0.553, cream, green, 3, 2.176, 2.36, velvet, 1.651);
    leaded(0.153, 5.134, 2.242, 2.783);
    trade(1.376, 4.925, 1.576, 0.731);
    B(-0.06, -0.203, 2.838, 5.289, 0.053, 3.543, cream);
    letters('INDO-EAST TRADING', 2.656, -0.262, 3.279, 4.897, 0.303, brick, 1, 0.049);
    letters('IMPORTERS OF HANDICRAFTS', 2.657, -0.242, 2.997, 4.084, 0.115, cafe);
    panel(5.284, 6.012, 0, 0, 3.551, rust);
    light(6.012, 9.618, 0.004, 3.55, 0.914, 2.977, brick, ferric, 'office', 0.205, 2, 0.137);
    pass(9.618, 11.173, 0, 3.546, '594R', brick, ferric, 2.943);
    // Whippersnapper's painted black insert ends against the red fence.
    display(11.173, 14.468, 2.848, 0.503, black, dark, 2, 0, 2.596, white);
    pass(14.468, w, 0.004, 2.993, 'W', dark, ink, 2.878);
    B(11.161, -0.12, 2.84, w, 0.073, 3.538, dark);
    B(14.468, -0.121, 2.933, w, 0.058, 3.058, dark);
    B(11.169, -0.126, 0.066, 11.527, 0.028, 3.484, dark);
    B(11.204, -0.133, 1.193, 11.509, -0.121, 2.174, cream);
    for (let j = 0; j < 3; j++) letters('594'[j], 11.355, -0.149, 2.001 - j * 0.306, 0.231, 0.226, ruby, 1, 0.015);
    B(14.107, -0.252, 3.041, w - 0.139, -0.12, 3.476, milk);
    panel(14.143, w - 0.182, -0.256, 3.085, 3.432, black);
    letters('W', 14.369, -0.278, 3.257, 0.279, 0.227, cream, 1, 0.021);
    for (const q of [11.607, 14.024, w - 0.112]) {
      B(q - 0.039, -0.174, 2.913, q + 0.041, -0.104, 3.126, iron);
      rod(v(q, -0.251, 2.938), v(q, -0.157, 3.071), 0.068, night, 7, 0.024);
    }
    B(12.514, 1.126, 0.501, 13.214, 1.806, 1.014, white);
    const art = paint(0x9eaba1, 0.374);
    for (const [x, y, z, r, t] of [
      [12.87, 1.476, 1.012, 0.211, 0.279],
      [12.821, 1.502, 1.277, 0.172, 0.361],
      [12.959, 1.519, 1.606, 0.122, 0.267],
    ])
      bevel(x, y, z, r, t, art, 7);
    B(11.694, 2.393, 0.806, 12.392, 2.441, 2.317, sea);
    panel(11.699, 12.383, 2.371, 1.347, 1.472, orange);
    roundel(12.016, 2.369, 1.842, 0.249, velvet, 14);
    B(13.663, 2.371, 0.688, 14.019, 2.413, 2.128, orange);
    for (const [a, b, n, mode] of [
      [0, 2.413, 1, 'warm'],
      [2.413, 5.768, 2, 'tall'],
      [5.768, 9.383, 2, 'shade'],
      [9.383, 11.472, 1, 'warm'],
      [11.472, 13.991, 1, 'tall'],
      [13.991, w, 1, 'office'],
    ]) {
      light(a, b, 3.546, 6.373, 4.122, 5.798, brick, ferric, mode, 0.161, n, 0.207);
      light(a, b, 6.373, h, 6.947, 8.622, brick, ferric, n === 2 ? 'warm' : 'shade', 0.163, n, 0.229);
    }
    scupper(9.457, -0.171, h, iron);
  }
  ornament(w, h, bevelled);
}
// HCD photographs, p. 15 (141) and p. 16 (145,147). From Augusta,
// the garden entrance of 141 is to the right of its arched window.
function avenue(w, k) {
  const h = 6.817;
  if (k === 21) {
    const g = paint(0x52695c, 0.0214);
    light(0, 3.116, 0.014, 3.432, 1.032, 2.286, g, green, 'warm', 0.571);
    for(let j=0;j<16;j++) {
      const pt=i=>v(1.558+.898*Math.cos(i*Math.PI/16),-.074,2.286+.614*Math.sin(i*Math.PI/16));
      rod(pt(j),pt(j+1),.034,cream,6);
    }
    pass(3.116, w, 0, 3.432, '141', g, green, 2.983);
    light(0, w, 3.432, h, 4.013, 6.076, g, cream, 'shade', 0, 3, 0.181);
    gable(0, w, h, 2.521, 5.378, g, green);
  } else {
    const parts =
      k === 17
        ? [
            [0, 5.432, '147'],
            [5.432, w, '145'],
          ]
        : [[0, w, '143']];
    for (const [a, b, no] of parts) {
      const pale = no === '145',
        m = pale ? white : no === '147' ? soot : rust;
      const begin = pale ? b - 1.824 : a,
        end = pale ? b : a + 1.743;
      const p = pale ? a : end,
        q = pale ? begin : b;
      display(p, q, 2.811, 0.482, pale ? cream : iron, m, 3, 2.13, 1.844, pale ? stucco : night);
      pass(begin, end, 0.003, 2.811, no, m, pale ? milk : green, 2.583);
      B(a, -0.168, 2.773, b, 0.114, 3.406, m);
      letters(
        pale ? 'WEEKEND CHARACTERS' : no === '147' ? '147' : '143',
        (a + b) * 0.5,
        -0.22,
        3.073,
        b - a - 0.577,
        0.193,
        pale ? green : cream,
      );
      if(pale){
        // The 145 listing shows an exposed brick band above the shop.
        // Four lower panes under one fixed transom. Dressed fascia
        // and the recycled sign frame retain the recorded tenant name.
        const x=(a+b)*.5;
        light(a,b,3.397,h,4.132,5.233,clay,white,'plain',0,1,.238);
        for(const p of [x-.742,x,x+.742])
          B(p-.027,.043,4.166,p+.026,.161,4.696,white);
        B(x-1.529,-.139,4.037,x+1.529,.098,4.141,cream);
        B(a-.014,-.183,3.418,b+.042,.097,3.531,iron);
        B(a+.014,-.201,2.628,b-.023,.139,2.749,white);
        for(const r of [a+.067,b-.058]){
          B(r-.041,-.217,2.776,r+.047,-.119,3.412,cast);
          for(const z of [2.884,3.329])roundel(r,-.221,z,.022,brass,7);
        }
        for(const p of [a+.16,b-.14])B(p-.045,-.147,3.539,p+.042,-.053,h,cream);
        for(let j=0;j<4;j++){
          const z=.18+j*.062;
          panel(a+.018,q-.024,-.029,z,z+.043,cream);
        }
      }else light(a,b,3.397,h,4.476,6.019,m,iron,'office',0,3,.15);
      augustaCase(no,p,q);
      if (k === 17) {
        const x = (a + b) / 2;
        B(a, -0.116, h - 0.154, b, 0.791, h + 0.056, green);
        lightDormer(x, h, m, pale ? milk : green, pale);
      }
    }
  }
}
function lightDormer(x, h, m, frame, paired) {
  light(x - 1.239, x + 1.239, h, h + 1.218, h + 0.156, h + 1.071, m, frame, 'shade', 0, 2, 0.083);
  if(paired){
    B(x-.066,-.064,h+.108,x+.066,.203,h+1.113,white);
    for(const a of [x-.515,x+.516])B(a-.026,.026,h+.173,a+.028,.139,h+.711,cream);
    B(x-1.334,-.14,h+.032,x+1.331,.104,h+.146,cream);
  }
  for (const u of [x - 1.219, x + 1.22]) B(u - 0.034, 0, h, u + 0.029, 2.396, h + 1.146, m);
  B(x - 1.228, 2.378, h, x + 1.224, 2.449, h + 1.222, m);
  B(x - 1.368, -0.238, h + 1.136, x + 1.368, 2.5, h + 1.249, frame);
  const peak = v(x, 0.477, h + 2.511);
  const p = [
    v(x - 1.38, -0.276, h + 1.237),
    v(x + 1.38, -0.276, h + 1.237),
    v(x + 1.38, 2.5, h + 1.237),
    v(x - 1.38, 2.5, h + 1.237),
  ];
  for (let j = 0; j < 4; j++) quad(p[j], p[(j + 1) % 4], peak, peak, felt);
}
const ink = paint(0x242329, 0.28);
export function westShops(id, k, w, h) {
  if (id === 140161) {
    if (k === 7) return hostel(w);
    if (k === 9) return mingHui(w);
  }
  if (id === 140113) {
    if (k < 3) return gibbard(w, h, k);
    if (augusta149(w,h,k))return true;
    if ([17, 19, 21].includes(k)) return avenue(w, k);
  }
  return false;
}
