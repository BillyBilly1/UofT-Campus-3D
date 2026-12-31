// 435 Richmond W. Use the as-built view of the entrance and red return
// instead of the earlier blue concept rendering. The side retail bays are
// reconstructed from the tall transoms, curb-facing windows and store use.
// OIDs 136425 and 136426 meet this wall 1.89–1.95 metres behind its face.
import {
  B,
  v,
  glass,
  windowGlass,
  balconyGlass,
  daylight,
  cream,
  oak,
  slate,
  iron,
  tin,
  zinc,
  cast,
  letters,
  rod,
  pole,
  panel,
  roundel,
  roofPanel,
} from './kit.js';
import {
  paint,
  milk,
  black,
  brass,
  chalk,
  terracotta,
  redOak,
  mould,
  chamber,
  surround,
  flutes,
  springDoor,
} from './joinery.js';
import { florist } from './fittings.js';
import { stool, ventilator } from './lofts.js';
const bright = paint(0xba2b26, 0.414),
  reveal = paint(0x8a201c, 0.379),
  deep = paint(0x362e2c, 0.382),
  mullion = paint(0x464647, 0.381),
  graphite = paint(0x514c4b, 0.0214),
  grout = paint(0x1b1c1c),
  concrete = paint(0xb2aaa0, 0.0212),
  precast = paint(0x968e86, 0.0212),
  aluminum = paint(0x73716b, 0.369),
  cafe = paint(0xeeaf28),
  green = paint(0x18754d),
  blue = paint(0x436471),
  plaster = paint(0xd6cbbc);
const datum = 5.92,
  line = 5.047,
  slab = 0.145;

function pot(x, y, high) {
  rod(v(x, y, slab), v(x, y, 0.622), 0.222, black, 10, 0.293);
  pole(x, y, 0.601, 0.651, 0.3, iron, 10);
  pole(x, y, 0.649, 0.66, 0.269, deep, 10);
  if (high) {
    pole(x, y, 0.653, 1.292, 0.017, redOak, 6);
    florist(x, y, 1.238, 9);
  }
  for (const d of [-1, 1]) {
    const t = x + d * 0.17;
    florist(t, y, 0.65, 5);
    rod(v(t, y, 0.756), v(t, y - 0.249, 0.592), 0.026, green, 5);
    for (const z of [0.619, 0.535, 0.421])
      rod(v(t, y - 0.238, z + 0.097), v(t + d * 0.054, y - 0.353, z), 0.041, green, 6, 0.018);
  }
}
function lobby() {
  const a = 18.02,
    b = 26.39,
    dl = 22.134,
    dr = 23.258,
    end = 25.298,
    eye = 2.73;
  // Staggered board joints are sinks between individual dark granite
  // panels. The two elevations on either side of the entry share a datum.
  panel(a, dl, 0.021, 0.129, line, grout);
  panel(end, b, 0.021, 0.129, line, grout);
  panel(dl, end, 0.021, eye, line, grout);
  const edges = [a, 19.054, 20.085, 21.11, dl, dr, 24.281, end, b];
  const rows = [0.133, 0.791, 1.437, 2.079, eye, 3.375, 4.022, 4.669, line];
  for (let i = 0; i + 1 < edges.length; i++) {
    const p = edges[i],
      q = edges[i + 1];
    for (let j = p >= dl && p < end ? 4 : 0; j + 1 < rows.length; j++)
      mould(p + 0.006, q - 0.007, -0.063, 0.026, rows[j] + 0.008, rows[j + 1] - 0.004, j ? graphite : mullion);
  }
  // Existing circulation axis (22.699 m) passes through the left,
  // operating leaf. East panel and its hardware are independent.
  chamber(dl, end, 0.149, eye, 0, 1.801, cast, slate, mullion, cream);
  springDoor(dl, dr, 0.153, 0.165, eye, tin, '');
  panel(dr, end, 0.17, 0.162, eye, glass);
  surround(dr + 0.023, end - 0.022, 0.196, eye - 0.022, 0.105, 0.214, zinc, 0.039);
  mould(24.235, 24.263, 0.122, 0.205, 0.187, eye, tin);
  pole(dr - 0.143, 0.048, 0.444, 2.298, 0.021, tin, 7);
  for (let z of [0.503, 2.227]) rod(v(dr - 0.143, 0.033, z), v(dr - 0.143, 0.149, z), 0.018, tin, 6);
  for (let u of [dl + 0.061, dr + 0.032, 24.232]) mould(u - 0.029, u + 0.033, 0.12, 0.163, 0.143, 0.212, tin);
  roundel(dl + 0.527, 0.122, 1.573, 0.102, cafe, 10);
  mould(dl + 0.432, dl + 0.616, 0.091, 0.121, 1.552, 1.585, iron);
  mould(24.36, 24.594, -0.296, 0.023, 0.142, 1.214, tin);
  mould(24.403, 24.55, -0.313, -0.292, 1.001, 1.157, iron);
  roundel(24.477, -0.319, 1.086, 0.035, milk, 8);
  mould(dl + 0.116, dr + 0.324, 0.206, 1.49, 0.151, 0.169, deep);
  mould(dr + 0.619, end - 0.043, 1.171, 1.708, 0.156, 1.026, redOak);
  mould(dr + 0.598, end - 0.018, 1.079, 1.746, 1.019, 1.087, milk);
  // Separate the entry axis, recessed sideboard and wall of key boxes.
  B(dl+.081,1.727,.178,dr+.081,1.797,2.511,oak);
  panel(dl+.132,dr+.041,1.721,.216,2.447,blue);
  B(dr-.067,1.691,1.018,dr+.022,1.73,1.397,tin);
  B(dr+.153,1.663,1.374,end-.121,1.789,2.36,deep);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const p=dr+.19+i*.337,z=1.42+j*.288;
    B(p,1.63,z,p+.317,1.679,z+.267,j===0?graphite:aluminum);
    panel(p+.06,p+.257,1.628,z+.197,z+.22,black);
  }
  B(dr+.691,1.186,1.082,dr+1.028,1.527,1.127,oak);
  B(dr+.781,1.294,1.117,dr+.937,1.41,1.344,iron);
  B(dr+.679,1.153,1.287,dr+1.071,1.362,1.537,black);
  panel(dr+.722,dr+1.036,1.15,1.319,1.504,blue);
  pole(end-.32,1.321,1.082,1.651,.029,brass,6);
  rod(v(end-.32,1.321,1.54),v(end-.32,1.321,1.819),.205,daylight,8,.121);
  mould(dl + 0.195, end - 0.188, 1.197, 1.396, 2.648, 2.719, daylight);
  const c = 21.275;
  mould(c - 0.556, c + 0.569, -0.157, -0.018, 1.073, 2.111, tin);
  letters('435', c, -0.189, 1.802, 0.947, 0.318, iron, 1, 0.031);
  letters('Richmond St. W', c, -0.188, 1.534, 0.871, 0.079, cream, 1, 0.028);
  letters('FABRIK', c, -0.193, 1.334, 0.562, 0.136, iron, 4, 0.031);
  letters('RESIDENCES', c, -0.184, 1.193, 0.624, 0.072, milk);
  mould(c - 0.06, c + 0.059, -0.169, 0.021, 2.395, 2.583, black);
  mould(c - 0.037, c + 0.037, -0.145, -0.071, 2.384, 2.401, daylight);
  mould(c - 0.201, c + 0.202, -0.111, 0.005, 0.366, 0.473, iron);
  letters('FIRE', c, -0.115, 0.421, 0.241, 0.065, tin);
  for (const p of [19.773, 25.857]) pot(p, -0.379, p < 20);
}
function bay(l, r, mullions, upper, door = -1) {
  chamber(l, r, 0.137, upper, 0, 1.776, slate, plaster, mullion, cast);
  const z = 3.216,
    points = [l, ...mullions, r];
  for (let j = 0; j < points.length - 1; j++) {
    const a = points[j],
      b = points[j + 1];
    if (j === door) springDoor(a, b, 0.146, 0.152, z, mullion, '');
    else panel(a, b, 0.183, 0.145, z, glass);
    panel(a, b, 0.196, z, upper, windowGlass);
    mould(a - 0.027, a + 0.028, 0.083, 0.239, 0.135, upper, iron);
    mould(a, b, 0.109, 0.241, z - 0.041, z + 0.038, iron);
  }
  mould(r - 0.041, r + 0.038, 0.084, 0.226, 0.136, upper, iron);
  mould(l, r, 0.071, 0.221, upper - 0.081, upper, mullion);
  mould(l, r, 0.053, 0.231, 0.13, 0.185, iron);
}
function eastUnit() {
  bay(
    0.055,
    18.021,
    [1.278, 2.523, 3.917, 5.208, 6.344, 7.849, 9.364, 10.675, 12.376, 13.826, 14.982, 16.226],
    line,
    10,
  );
  // Suspended shop sign, deep reveal over the entry and staggered display
  // shelves. The building photo does not resolve a reliable tenant name.
  mould(0.057, 6.94, 0.363, 0.687, 2.619, 4.32, green);
  for (let p of [1.445, 5.54]) {
    pole(p, 0.51, 4.289, 5.059, 0.017, mullion, 5);
    pole(p, 1.49, 4.332, 5.049, 0.02, mullion, 5);
  }
  for (const [p, y, r] of [
    [1.561, 0.339, 0.48],
    [1.322, 0.318, 0.352],
    [1.972, 0.306, 0.227],
  ])
    roundel(p, y, 3.534, r, milk, 12);
  roundel(1.651, 0.287, 3.582, 0.28, green, 12);
  for (let n = 0; n < 4; n++) mould(3.065, 5.713, 0.344, 0.372, 3.125 + 0.218 * n, 3.18 + 0.218 * n, milk);
  flutes(0.107, 3.635, 0.171, 2.565, 1.529, 24, oak, redOak);
  for (let p of [0.388, 1.221, 2.022, 2.721, 3.382]) {
    mould(p - 0.247, p + 0.248, 0.817, 1.286, 0.167, 0.581, p < 2 ? cream : deep);
    florist(p, 1.014, 0.582, 6);
  }
  mould(4.151, 7.063, 0.837, 1.434, 0.147, 1.16, oak);
  flutes(4.16, 7.057, 0.232, 1.064, 0.796, 29, oak, redOak);
  mould(4.06, 7.136, 0.762, 1.503, 1.107, 1.186, cream);
  pole(5.566, 1.163, 1.188, 1.561, 0.028, iron, 6);
  mould(5.341, 5.795, 1.097, 1.167, 1.387, 1.709, black);
  panel(5.372, 5.762, 1.079, 1.407, 1.681, blue);
  for (let p of [8.231, 10.026, 11.954]) {
    pole(p, 1.103, 0.164, 0.862, 0.037, iron, 6);
    pole(p, 1.103, 0.839, 0.921, 0.363, oak, 11);
    stool(p + 0.524, 1.078, 0.149, iron);
    rod(v(p - 0.128, 0.816, 0.932), v(p - 0.142, 0.833, 1.157), 0.051, zinc, 7, 0.067);
  }
  for (const p of [8.277, 11.986, 16.427]) {
    pole(p, 0.843, 2.647, line, 0.015, iron, 5);
    rod(v(p, 0.843, 2.341), v(p, 0.843, 2.686), 0.267, black, 10, 0.08);
    pole(p, 0.843, 2.319, 2.344, 0.217, daylight, 9);
  }
  // The adjacent cadastral mass begins only 1.89 m behind the facade.
  for(const [p,q,skin] of [[3.67,7.577,green],[7.634,12.389,deep],[12.401,15.492,plaster]]){
    B(p,1.676,.149,q,1.778,line,skin);
    B(p,1.415,.15,p+.088,1.676,line,mullion);
    B(p+.103,1.387,3.924,q-.132,1.707,4.021,cream);
    B(p+.216,1.406,3.881,q-.229,1.523,3.927,daylight);
  }
  for(const z of [1.405,1.923,2.411]){
    B(4.11,1.417,z,6.955,1.706,z+.048,oak);
    for(const p of [4.477,4.871,5.231,6.116,6.579]){
      if(z>2&&p<5)continue;
      pole(p,1.554,z+.047,z+(p===4.477?.334:.263),.092,p>5?cream:blue,7);
    }
  }
  panel(8.188,11.929,1.659,1.452,2.289,cream);
  panel(8.316,9.217,1.646,1.543,2.187,green);
  panel(9.347,11.733,1.646,1.573,2.189,oak);
  flutes(15.566, 17.942, 0.223, 4.781, 1.522, 24, slate, iron);
  mould(16.508, 17.675, 0.574, 1.381, 0.144, 0.874, deep);
  mould(16.485, 17.703, 0.566, 1.387, 0.857, 0.931, cream);
  florist(17.234, 0.967, 0.937, 8);
}
function pilot() {
  // Pilot Coffee, 439 Richmond. Round projecting sign and tall divided
  // curtain wall. Millwork and espresso service are approximate.
  bay(26.39, 39.831, [27.653, 28.942, 30.224, 31.596, 32.886, 34.313, 35.618, 36.967, 38.452], line, 5);
  flutes(26.463, 28.502, 0.242, 4.89, 1.336, 16, plaster, cream);
  B(28.508,1.359,.159,30.423,1.731,4.887,redOak);
  for(const z of [1.772,2.439,3.081]){
    B(28.581,1.098,z,30.344,1.421,z+.061,oak);
    for(const [p,h,m] of (z>3?[[28.91,.303,cream],[29.919,.328,cafe]]:[[28.764,.312,deep],[29.152,.4,cream],[29.881,.371,green]])){
      B(p-.119,1.149,z+.057,p+.126,1.372,z+h,m);
      panel(p-.078,p+.091,1.146,z+.111,z+.161,tin);
    }
  }
  mould(26.451, 30.438, 0.533, 1.008, 0.966, 1.051, oak);
  for (const p of [27.016, 28.294, 29.553]) {
    stool(p, 0.914, 0.16, mullion);
    pole(p, 0.691, 1.051, 1.216, 0.066, milk, 7);
    pole(p, 0.691, 1.204, 1.239, 0.079, black, 7);
  }
  mould(31.025, 32.566, 0.817, 1.434, 0.149, 0.906, oak);
  for (const z of [0.819, 1.214, 1.66]) {
    mould(31.014, 32.598, 0.724, 1.478, z, z + 0.053, redOak);
    for (let p of [31.248, 31.646, 32.12]) {
      mould(p - 0.101, p + 0.098, 0.939, 1.137, z + 0.055, z + 0.326, z === 1.214 ? cafe : cream);
      panel(p - 0.061, p + 0.064, 0.927, z + 0.102, z + 0.187, iron);
    }
  }
  mould(34.648, 39.725, 0.831, 1.677, 0.148, 1.124, milk);
  mould(34.552, 39.76, 0.74, 1.69, 1.102, 1.183, cream);
  for (const z of [0.282, 0.583, 0.873]) panel(34.736, 39.697, 0.827, z, z + 0.017, tin);
  B(34.557,1.711,1.169,39.733,1.778,4.661,oak);
  for(const z of [2.124,2.626,3.186]){
    B(34.697,1.403,z,39.634,1.731,z+.044,deep);
    if(z===3.186)B(34.738,1.417,z-.043,39.571,1.563,z+.004,daylight);
    for(const [p,h,m] of [[34.916,.264,milk],[35.287,.313,cafe],[35.628,.278,cream],[38.437,.331,green],[38.776,.322,milk],[39.251,.227,deep]]){
      if(z>3&&p<36)continue;
      B(p-.113,1.472,z+.045,p+.111,1.652,z+h,m);
      panel(p-.068,p+.069,1.466,z+.096,z+.172,slate);
    }
  }
  B(36.034,1.385,2.282,37.961,1.564,3.096,black);
  for(const x of [36.176,36.775,37.373]){
    for(const dz of [.16,.277,.398,.543])panel(x,x+(dz===.277?.291:.425),1.372,2.323+dz,2.349+dz,milk);
  }
  B(36.081,.765,1.183,37.993,1.519,1.221,black);
  B(36.097,1.194,1.214,37.972,1.511,1.676,zinc);
  B(36.098,.84,1.489,37.974,1.537,1.679,zinc);
  for (let p of [36.384, 36.921, 37.484]) {
    pole(p, 1.139, 1.637, 1.799, 0.139, slate, 9);
    pole(p, 1.139, 1.791, 1.968, 0.101, milk, 9);
    pole(p,1.039,1.42,1.502,.084,black,7);
    rod(v(p,1.031,1.439),v(p-.121,.821,1.408),.025,iron,5);
    pole(p,.937,1.221,1.358,.073,milk,8);
    pole(p,.937,1.348,1.372,.081,cream,8);
    roundel(p, 0.833, 1.571, 0.082, mullion, 8);
  }
  for (let p of [35.308, 38.897]) {
    pole(p, 1.194, 1.183, 1.64, 0.139, iron, 8);
    rod(v(p, 1.183, 1.622), v(p, 1.183, 1.954), 0.094, deep, 8, 0.179);
    pole(p, 1.183, 1.951, 1.987, 0.192, black, 8);
  }
  for (let x of [28.361, 31.868, 35.987, 38.617]) mould(x - 0.534, x + 0.536, 0.917, 1.131, 4.57, 4.623, daylight);
  mould(34.278, 34.377, -0.641, 0.218, 3.44, 3.524, black);
  rod(v(34.282, -0.542, 3.011), v(34.363, -0.542, 3.011), 0.453, iron, 18);
  for (const u of [34.277, 34.368]) rod(v(u - 0.011, -0.542, 3.011), v(u + 0.012, -0.542, 3.011), 0.397, cafe, 18);
  mould(32.979, 34.306, 0.363, 0.481, 2.437, 2.833, black);
  letters('PILOT', 33.646, 0.333, 2.636, 0.804, 0.18, milk);
}
function servicing(w) {
  const a = 40.674;
  panel(a, w, 0.129, 0.121, line, graphite);
  flutes(a + 0.011, w - 0.019, 3.214, line, 0.016, 42, mullion, iron);
  const x = w - 3.719;
  mould(x - 1.772, x + 1.663, -0.031, 0.371, 0.138, 2.886, iron);
  for (let i = 0; i < 14; i++) mould(x - 1.641, x + 1.578, -0.078, 0.016, 0.261 + 0.171 * i, 0.415 + 0.171 * i, slate);
  mould(x - 1.856, x + 1.79, -0.138, 0.299, 2.729, 2.977, mullion);
  for (let u of [x - 1.779, x + 1.711]) mould(u - 0.073, u + 0.046, -0.144, 0.35, 0.146, 2.834, zinc);
  for (const p of [x - 1.136, x - 0.429]) {
    pole(p, -0.229, 0.146, 1.612, 0.048, zinc, 6);
    pole(p, -0.229, 0.681, 1.108, 0.124, aluminum, 8);
    roundel(p, -0.366, 0.947, 0.098, black, 11);
    roundel(p, -0.372, 0.947, 0.076, milk, 11);
  }
  rod(v(x - 1.141, -0.227, 1.586), v(x - 0.429, -0.227, 1.586), 0.047, zinc, 6);
  for (const p of [x + 0.309, x + 1.267]) pole(p, -0.279, 0.131, 1.343, 0.049, cafe, 7);
  rod(v(x + 0.309, -0.279, 1.334), v(x + 1.266, -0.279, 1.334), 0.049, cafe, 7);
  ventilator(w - 0.512, -0.087, 2.271, 0.773, 0.526);
}
function loggia(a, b, z, t, j, n, end) {
  const d = end ? -0.593 : 0.106,
    back = end ? 0.86 : 1.306;
  mould(a, b, d - 0.018, back + 0.12, z, z + 0.237, concrete);
  roofPanel(a, b, d, back, z + 0.241, precast);
  chamber(a + 0.008, b - 0.009, z + 0.224, t + 0.012, back, 1.773, slate, deep, mullion, graphite);
  panel(a, b, back, z + 0.23, t, windowGlass);
  for (const p of [a + 0.056, a + (b - a) * 0.523, b - 0.065])
    mould(p - 0.028, p + 0.029, back - 0.059, back + 0.037, z + 0.246, t, iron);
  mould(a, b, back - 0.086, back + 0.032, t - 0.426, t - 0.366, iron);
  panel(a + 0.031, b - 0.033, d, z + 0.241, z + 1.291, balconyGlass);
  mould(a, b, d - 0.038, d + 0.042, z + 1.278, z + 1.333, iron);
  for (let i = 1; i < 4; i++) {
    const x = a + (b - a) * i * 0.25;
    mould(x - 0.012, x + 0.012, d - 0.012, d + 0.028, z + 0.236, z + 1.279, tin);
  }
  if ((j === 0 && n === 5) || (j === 2 && n === 3) || (j === 1 && n === 7) || (j === 5 && end)) {
    const x = a + (b - a) * 0.352;
    pole(x, 0.746, z + 0.244, z + 1.007, 0.044, slate, 6);
    pole(x, 0.746, z + 0.949, z + 1.024, 0.329, oak, 9);
    stool(x + 0.744, 0.632, z + 0.243, iron);
  }
  if ((n === 7 && j === 3) || (n === 3 && j === 1) || (n === 5 && j === 2)) florist(b - 0.59, 0.67, z + 0.246, 6, true);
}
function suite(a, b, z, t, j, n, edge) {
  const l = a + (edge ? 0.094 : 0.32),
    r = b - (edge ? 0.094 : 0.288);
  mould(a, l, -0.064, 0.236, z, t, concrete);
  mould(r, b, -0.064, 0.233, z, t, concrete);
  mould(l, r, 0.027, 0.168, t - 0.246, t, precast);
  chamber(l, r, z, t - 0.226, 0.096, 1.738, oak, j < 4 ? plaster : graphite, mullion, cream);
  panel(l, r, 0.204, z, t - 0.223, windowGlass);
  const q = l + (r - l) * 0.385;
  for (const p of edge ? [l + 0.024, (l + r) * 0.5, r - 0.021] : [l + 0.017, q, q + 0.18 * (r - l), r - 0.017])
    mould(p - 0.026, p + 0.026, 0.158, 0.234, z, t - 0.233, aluminum);
  mould(l, r, 0.149, 0.211, z + 0.872, z + 0.913, aluminum);
  if (j > 3) return;
  if ((j === 0 && n === 4) || (j === 2 && n === 6)) {
    const x = (l + r) * 0.5;
    mould(x - 0.934, x + 0.938, 0.848, 1.233, z + 0.238, z + 0.767, redOak);
    mould(x - 0.574, x + 0.532, 0.891, 0.987, z + 0.959, z + 1.542, iron);
    panel(x - 0.543, x + 0.504, 0.877, z + 0.988, z + 1.52, blue);
  } else if ((j === 1 && n === 4) || (j === 3 && n === 8)) {
    mould(l + 0.097, r - 0.094, 0.431, 0.497, t - 1.179, t - 0.203, cream);
  } else if (j <= 1) {
    const side = n <= 4 ? l + 0.51 : r - 0.52;
    pole(side, 0.737, z + 0.051, z + 1.393, 0.019, brass, 6);
    rod(v(side, 0.737, z + 1.344), v(side, 0.737, z + 1.635), 0.218, milk, 8, 0.158);
  }
}
export function fabrik(id, k, w, h) {
  if (id !== 136423 || k !== 0) return false;
  eastUnit();
  lobby();
  pilot();
  servicing(w);
  // The red line steps up at the eastern return and drops to the pavement
  // immediately to the right of Pilot. A taller red section starts again
  // above the roof of this solid, on a separate municipal tower.
  mould(0, w, 0.001, 0.442, line, datum, concrete);
  mould(0, 7.641, -0.32, 0.043, line, line + 0.376, graphite);
  mould(0, 7.596, -0.421, 0.154, line + 2.814, line + 3.212, bright);
  mould(7.083, 7.597, -0.423, -0.159, line, line + 3.211, bright);
  mould(7.08, 40.685, -0.419, 0.143, line - 0.032, line + 0.376, bright);
  mould(7.078, 40.691, -0.424, 0.178, line - 0.102, line - 0.029, reveal);
  mould(39.853, 40.692, -0.421, 0.201, 0.121, line + 0.028, bright);
  mould(39.77, 39.861, -0.417, 0.201, 0.14, line, reveal);
  for (const p of [8.767, 13.176, 16.682, 21.099, 24.501, 28.317, 32.586, 36.482, 38.72])
    mould(p - 0.148, p + 0.153, -0.368, -0.184, line - 0.122, line - 0.102, daylight);
  const cuts = [0, 3.528, 6.994, 10.011, 14.58, 19.878, 24.56, 29.918, 34.464, 38.614, 42.35, w];
  const floor = (h - datum) / 10;
  for (let n = 0; n + 1 < cuts.length; n++) {
    const a = cuts[n],
      b = cuts[n + 1];
    for (let j = 0; j < 10; j++) {
      const z = datum + j * floor,
        t = z + floor;
      if (n === 3 || n === 5 || n === 7 || n === 0 || n === 10) loggia(a, b, z, t, j, n, n === 0 || n === 10);
      else suite(a, b, z, t, j, n, n === 1 || n === 9);
    }
  }
  mould(0, w, -0.098, 0.526, h - 0.184, h + 0.037, concrete);
  return true;
}
