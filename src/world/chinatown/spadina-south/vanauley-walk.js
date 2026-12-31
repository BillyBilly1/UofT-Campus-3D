import { surfaceCuts } from '../streets/surface-cuts.js';
import {shrubLine} from './border-leaves.js';
// Surface parking and courtyards, annotated against the 2025 aerial.
// St Andrew is a private surface lot with Glen Baillie access. It is
// separate from the north parking garage. Bay markings are approximate.
import { group, block } from '../../../engine/geometry/context.js';
import { southParked } from '../../campus/buildings/assets.js';
import { B, v, quad, section, roofPanel, pole, rod, letters, cast, iron, oak, slate, zinc, daylight } from './kit.js';
import { paint, redOak } from './joinery.js';
const pale = paint(0xb6afa4, 0.0214),
  ash = paint(0x898580, 0.0213),
  stone = paint(0xa6a39e, 0.0214),
  gravel = paint(0x867d70, 0.0213),
  road = paint(0x636365, 0.0213),
  grass = paint(0x809154, 0.0217),
  peat = paint(0x5c4837, 0.0217),
  steel = paint(0x3f4445, 0.339),
  white = paint(0xe6e1cc),
  ochre = paint(0xc49a36),
  concrete = paint(0xbdbab5, 0.0214);
const dark = 0x2f3138,
  pearl = 0xe0e2d4,
  grey = 0x5f6b74,
  blue = 0x354055,
  cherry = 0x992820;
function shrub(l, r, y, z, h) {
  shrubLine(l, r, y - 0.07, z, h);
}
function car(x, y, up, c, z = 0.144) {
  southParked(v(x, y, z), up ? Math.PI / 2 : 0, c, 54);
  const a = up ? 1.048 : 2.393,
    b = up ? 2.393 : 1.048;
  block(x - a, y - b, x + a, y + b);
}
function stripe(x, y, alongX, z = 0.15) {
  if (alongX) roofPanel(x - 2.52, x + 2.513, y, y + 0.067, z, white);
  else roofPanel(x, x + 0.067, y - 2.51, y + 2.519, z, white);
}
function lamp(x, y, z, t) {
  pole(x, y, z, z + 0.438, 0.161, concrete, 8);
  pole(x, y, z + 0.423, t, 0.077, iron, 7);
  const arm = t - 0.092;
  rod(v(x, y - 0.761, arm), v(x, y + 0.762, arm), 0.054, iron, 5);
  for (const p of [y - 0.676, y + 0.676]) {
    B(x - 0.175, p - 0.24, t - 0.164, x + 0.176, p + 0.241, t + 0.009, steel);
    B(x - 0.147, p - 0.201, t - 0.186, x + 0.153, p + 0.211, t - 0.159, daylight);
  }
  pole(x, y, z + 0.188, z + 0.274, 0.164, ochre, 7);
}
function sideWalk(l, r, b, t, z) {
  B(l, b, 0.052, r, t, z, pale);
  if (r - l > t - b) {
    for (let p = l + 1.717; p < r; p += 1.917) roofPanel(p, p + 0.013, b, t, z + 0.002, ash);
  } else {
    for (let p = b + 1.856; p < t; p += 1.876) roofPanel(l, r, p, p + 0.013, z + 0.002, ash);
  }
}
function strip(a, b, w, z, finish = pale) {
  section(v(...a), v(...b), (d) => {
    B(0, -w * 0.5, z - 0.063, d, w * 0.5, z, finish);
    if (finish === pale)
      for (let x = 1.48; x < d; x += 1.526) roofPanel(x, x + 0.017, -w * 0.5, w * 0.5, z + 0.002, ash);
  });
}
function privateParking() {
  group('圣安德鲁街23号地面停车场 · 23 St Andrew / Glen Baillie access');
  // The east connection is left clear at y=98..111 for the two historic rows.
  B(-109.823, 69.97, 0.061, -86.741, 110.97, 0.14, ash);
  B(-113.888, 69.08, 0.074, -109.792, 111.06, 0.145, road);
  B(-122.775, 75.266, 0.091, -111.011, 77.502, 0.147, stone);
  B(-123.166, 97.732, 0.089, -106.044, 99.217, 0.151, stone);
  sideWalk(-114.69, -113.772, 77.643, 109.473, 0.149);
  B(-110.819, 69.953, 0.098, -109.217, 110.131, 0.224, peat);
  for (const [x, u] of [
    [-110.868, -110.772],
    [-109.268, -109.173],
  ])
    B(x, 70.06, 0.14, u, 109.857, 0.298, concrete);
  for (const y of [70.06, 76.581, 85.243, 93.809, 100.974, 109.728]) pole(-109.995, y, 0.212, 1.05, 0.045, iron, 6);
  for (const h of [0.501, 0.902]) rod(v(-109.995, 70.08, h), v(-109.995, 109.747, h), 0.037, steel, 6);
  for (const y of [70.33, 80.076, 92.117, 105.414]) shrub(-110.462, -109.46, y, 0.218, 0.798);
  for (let i = 0; i <= 10; i++) {
    const y = 72.719 + i * 2.572;
    stripe(-106.291, y, true);
    if (i < 10) B(-108.57, y + 0.519, 0.137, -108.378, y + 2.132, 0.243, cast);
  }
  for (let i = 0; i <= 8; i++) {
    const y = 74.029 + i * 2.601;
    stripe(-90.308, y, true);
    if (i < 8) B(-88.161, y + 0.579, 0.138, -87.968, y + 2.052, 0.233, cast);
  }
  for (const [y, c] of [
    [74.106, grey],
    [86.861, dark],
    [89.441, blue],
    [92.031, pearl],
    [94.597, dark],
    [97.073, pearl],
  ])
    car(-106.043, y, false, c);
  for (const [y, c] of [
    [75.338, pearl],
    [85.618, grey],
    [90.887, blue],
    [93.511, dark],
  ])
    car(-90.45, y, false, c);
  lamp(-109.823, 99.682, 0.219, 5.566);
  // Swept lane between the former rear yards and the east end of 33.
  B(-122.408, 63.358, 0.059, -86.773, 69.982, 0.143, gravel);
  B(-111.712, 48.289, 0.067, -90.527, 63.37, 0.132, peat);
  for (const y of [54.024, 58.591]) shrub(-105.896, -96.027, y, 0.14, 0.979);
  B(-86.766, 68.031, 0.068, -85.802, 97.718, 0.181, grass);
  for (const y of [72.144, 77.105, 82.569, 88.779, 94.264]) pole(-86.314, y, 0.162, 0.942, 0.068, iron, 6);
  B(-87.597, 95.971, 0.131, -87.528, 96.068, 2.306, zinc);
  B(-87.883, 95.934, 1.617, -87.255, 96.018, 2.282, steel);
  letters('23', -87.576, 95.913, 2.074, 0.39, 0.192, white, 0);
  letters('PRIVATE', -87.576, 95.916, 1.812, 0.529, 0.084, white, 0);
}
function dundasWest() {
  group('登打士西街571号地面停车场 · 571 Dundas St W / Vanauley Walk');
  B(-224, -76.866, 0.044, -162.541, -18.65, 0.131, grass);
  B(-221.217, -38.342, 0.089, -169.364, -20.799, 0.141, ash);
  B(-173.796, -36.91, 0.093, -166.41, -18.72, 0.143, road);
  sideWalk(-166.409, -162.534, -63.786, -18.65, 0.144);
  sideWalk(-218.946, -166.409, -42.828, -40.237, 0.144);
  sideWalk(-213.228, -207.386, -43.966, -42.283, 0.14);
  sideWalk(-204.396, -194.764, -43.652, -42.692, 0.14);
  sideWalk(-192.856, -171.891, -43.49, -42.486, 0.14);
  // Where the common aisle crosses the footway its bitumen occupies
  // the full width. Leave the narrow edging beside the northern reach.
  sideWalk(-224.108, -221.155, -77.223, -73.522, 0.142);
  B(-224.108,-68.226,0.052,-223.985,-41.764,0.142,pale);
  sideWalk(-224.108, -221.155, -41.764, -20.841, 0.142);
  sideWalk(-209.721, -166.409, -61.819, -59.772, 0.142);
  sideWalk(-182.351, -180.432, -77.067, -60.833, 0.146);
  sideWalk(-214.783, -210.236, -73.673, -68.798, 0.144);
  sideWalk(-216.618, -214.783, -69.201, -68.798, 0.144);
  sideWalk(-216.79, -215.017, -74.025, -64.003, 0.14);
  for (let j = 0; j <= 16; j++) {
    const x = -220.75 + j * 2.729;
    stripe(x, -24.263, false);
    if (j !== 16) B(x + 0.486, -21.962, 0.142, x + 2.26, -21.702, 0.259, cast);
  }
  for (let j = 0; j <= 10; j++) stripe(-219.138 + j * 2.815, -35.428, false);
  for (const [x, c] of [
    [-219.379, pearl],
    [-211.205, blue],
    [-208.461, dark],
    [-205.76, grey],
    [-203.024, pearl],
    [-200.312, dark],
    [-194.841, pearl],
    [-189.416, cherry],
    [-183.967, grey],
    [-181.201, pearl],
  ])
    car(x, -24.52, true, c);
  for (const [x, c] of [
    [-197.925, blue],
    [-192.409, dark],
    [-217.703, grey],
  ])
    car(x, -35.499, true, c);
  for (const [l, r] of [
    [-219.1, -197.145],
    [-195.47, -176.416],
  ]) {
    B(l, -21.243, 0.129, r, -18.657, 0.162, grass);
    B(l, -21.317, 0.131, r, -21.163, 0.266, cast);
  }
  for (const x of [-218.719, -200.327, -184.35]) shrub(x, x + 3.094, -39.308, 0.136, 0.741);
  lamp(-220.526, -29.383, 0.143, 6.372);
  lamp(-177.43, -37.754, 0.148, 5.981);
  for (const [a, b] of [
    [-213.984, -203.213],
    [-199.664, -191.849],
    [-185.042, -175.993],
  ]) {
    B(a, -39.078, 0.117, b, -38.916, 0.269, stone);
    for (let x = a + 0.28; x < b - 0.138; x += 1.639) pole(x, -38.979, 0.267, 0.912, 0.028, iron, 5);
    rod(v(a, -38.979, 0.894), v(b, -38.979, 0.894), 0.031, iron, 5);
  }
  B(-166.619, -36.334, 0.144, -166.409, -24.194, 0.241, stone);
  // Pair of service routes at the back of the older townhouses.
  B(-175.775, -79.891, 0.086, -151.019, -47.811, 0.136, grass);
  strip([-164.416, -60.136], [-164.197, -84.846], 3.079, 0.149);
  // At the skew T the two strips share one concrete top and its joints.
  const panel = surfaceCuts(), joint = surfaceCuts();
  function returnWalk(x,y,u,t,width) {
    const d = Math.hypot(u-x,t-y), a = (u-x)/d, b = (t-y)/d;
    const p = (s,k,z) => v(x+s*a-k*b*width/2, y+s*b+k*a*width/2,z);
    const rect = (l,r,z) => [p(l,-1,z),p(r,-1,z),p(r,1,z),p(l,1,z)];
    const edge = rect(0,d,.143);
    panel(edge,pale);
    for (let i=0; i<4; i++) {
      const a=edge[i], b=edge[(i+1)%4];
      quad(v(a.x,a.y,.08),v(b.x,b.y,.08),b,a,pale);
    }
    for (let x=1.48; x<d; x+=1.526) joint(rect(x,Math.min(x+.017,d),.145),ash);
  }
  returnWalk(-164.202,-76.257,-177.228,-76.026,1.761);
  returnWalk(-170.078,-76.179,-170.351,-83.021,1.635);
  strip([-170.373, -82.779], [-176.118, -82.676], 2.62, 0.146);
}
function bench(l, r, y) {
  for (const x of [l + 0.193, r - 0.193]) B(x - 0.084, y - 0.278, 0.139, x + 0.083, y + 0.28, 0.521, slate);
  for (const z of [y - 0.229, y - 0.064, y + 0.101]) B(l, z, 0.496, r, z + 0.136, 0.577, oak);
}
function paulCourt() {
  group('保罗巷花园中庭 · SQ2 courtyard / Augusta Avenue');
  roofPanel(-274.036, -210.184, -372.542, -306.096, 0.126, grass);
  // Toronto Edge of Road 55273 has no curb extension here.
  // Stop at Paul Lane's south footway (-289.56 - 3.46 - 1.85).
  // Interrupt the walk and its score lines at the wider entrance court.
  sideWalk(-214.598, -210.815, -355.899, -309.821, 0.139);
  sideWalk(-214.598, -210.815, -298.438, -294.86, 0.139);
  sideWalk(-217.686, -208.713, -309.821, -298.438, 0.141);
  sideWalk(-240.15, -216.237, -317.969, -314.232, 0.14);
  sideWalk(-254.106, -251.447, -359.693, -320.926, 0.136);
  sideWalk(-238.859, -235.983, -321.024, -309.362, 0.14);
  strip([-213.109, -321.913], [-244.472, -350.188], 2.591, 0.142);
  strip([-250.342, -320.759], [-232.149, -339.673], 2.144, 0.141);
  strip([-236.723, -339.746], [-233.072, -315.185], 1.556, 0.142);
  sideWalk(-253.161, -227.468, -323.677, -321.624, 0.139);
  sideWalk(-242.652, -213.745, -341.271, -339.778, 0.141);
  sideWalk(-246.691, -243.946, -354.792, -340.343, 0.139);
  sideWalk(-245.527, -215.005, -345.019, -343.269, 0.14);
  sideWalk(-273.749, -269.019, -369.85, -313.678, 0.232);
  roofPanel(-258.69, -244.123, -340.942, -324.028, 0.131, grass);
  roofPanel(-254.279, -244.108, -361.916, -340.889, 0.135, grass);
  roofPanel(-236.919, -214.229, -338.896, -320.47, 0.134, grass);
  B(-233.61, -320.792, 0.138, -226.618, -316.752, 0.171, concrete);
  for (const x of [-233.417, -230.218, -226.918]) {
    for (const y of [-320.588, -317.025]) B(x - 0.083, y - 0.082, 0.151, x + 0.083, y + 0.081, 2.839, bronze);
    B(x - 0.121, -320.849, 2.822, x + 0.123, -316.771, 3.017, bronze);
  }
  for (let i = 0; i < 21; i++) {
    const x = -233.548 + i * 0.351;
    B(x - 0.041, -320.997, 3.013, x + 0.042, -316.488, 3.125, cedar);
  }
  for (const y of [-320.695, -316.853]) B(-233.717, y - 0.08, 2.749, -226.647, y + 0.085, 2.918, bronze);
  bench(-232.996, -230.491, -318.728);
  bench(-230.016, -227.442, -318.734);
  for (const [x, y, w, h] of [
    [-250.617, -337.668, 6.374, 4.123],
    [-249.108, -330.254, 4.876, 3.341],
    [-229.927, -336.349, 7.988, 2.731],
    [-222.611, -332.114, 7.114, 6.343],
    [-242.44, -320.527, 4.042, 3.757],
  ]) {
    B(x, y, 0.131, x + w, y + h, 0.173, grass);
    for (const u of [x, x + w]) B(u - 0.046, y, 0.126, u + 0.046, y + h, 0.184, steel);
    for (const vv of [y, y + h]) B(x, vv - 0.046, 0.126, x + w, vv + 0.046, 0.184, steel);
  }
  for (const [x, y] of [
    [-232.711, -317.316],
    [-221.681, -339.228],
    [-239.185, -331.559],
    [-242.679, -343.131],
  ])
    lamp(x, y, 0.144, 3.713);
  for (let i = 0; i < 19; i++) {
    const x = -213.07 + (i % 3) * 0.547,
      y = -312.698 - i * 1.203;
    roofPanel(x, x + 0.464, y, y + 0.448, 0.143, slate);
  }
  for (const [l, r, y] of [
    [-264.008, -257.684, -312.139],
    [-238.447, -233.921, -312.471],
    [-251.201, -247.464, -347.716],
    [-225.637, -220.944, -311.77],
    [-259.869, -255.631, -322.627],
  ])
    shrub(l, r, y, 0.134, 0.878);
  // Timber fence at 51 Augusta to the north of the shared walk.
  for (const y of [-313.693, -322.696]) {
    B(-269.801, y - 0.041, 0.154, -244.573, y + 0.043, 1.618, cedar);
    for (let x = -269.36; x < -244.54; x += 1.692) B(x - 0.062, y - 0.071, 0.141, x + 0.067, y + 0.071, 1.798, redOak);
  }
  for (const x of [-248.42, -246.929]) shrub(x, x + 1.295, -317.51, 0.135, 0.741);
  for (const x of [-269.531, -245.617, -252.112, -223.63]) sideWalk(x, x + 1.716, -369.521, -361.022, 0.14);
}
const bronze = paint(0x4f4039, 0.35),
  cedar = paint(0x916c50, 0.0218);
export function westCourtyards() {
  dundasWest();
  westAisle();
  privateParking();
  paulCourt();
  westAugusta();
}

// The western leg of Vanauley Walk is an access aisle, not a continuation
// of the through street. It ends at a paved common court in front of 170.
function westAisle() {
  // Exclude the asphalt, shared service strip and public sidewalk from
  // the original lot-sized ground cover. Retain the planted margins.
  B(-253.5, -91.7, .051, -223.97, -77.526, .13, grass);
  B(-253.5, -71.151, .051, -230.461, -26.549, .13, grass);
  B(-253.5, -26.549, .051, -238.025, -18.72, .13, grass);
  B(-224.027, -71.151, .051, -223.97, -18.72, .13, grass);
  B(-253.5, -77.526, 0.068, -176.124, -71.151, 0.138, ash);
  // The public slabs in dundas-apron.js end 70 mm south of the
  // original property line. Butt both driveway finishes against them.
  B(-230.461, -71.151, 0.074, -224.027, -26.549, 0.143, road);
  B(-224.734, -26.549, 0.074, -224.027, -18.72, 0.143, road);
  B(-238.025, -26.549, 0.069, -224.734, -18.72, 0.145, road);
  sideWalk(-240.928, -237.585, -71.168, -27.12, 0.145);
  sideWalk(-248.6, -237.583, -27.19, -19.502, 0.142);
  sideWalk(-237.585, -230.296, -70.043, -65.137, 0.147);
  sideWalk(-237.585, -230.36, -46.617, -44.428, 0.146);
  sideWalk(-237.585, -230.36, -36.735, -35.063, 0.146);
  sideWalk(-231.637, -226.778, -76.735, -67.866, 0.149);
  sideWalk(-248.429, -231.374, -77.268, -75.547, 0.145);
  sideWalk(-226.955, -214.655, -77.234, -75.523, 0.145);
  sideWalk(-218.237, -214.783, -76.285, -69.201, 0.144);
  sideWalk(-208.704, -206.533, -76.76, -69.033, 0.147);
  B(-223.985, -68.226, 0.13, -220.917, -41.764, 0.144, road);
  B(-224.275, -73.522, 0.129, -219.899, -68.226, 0.144, road);
  for (const [a, b] of [
    [-34.906, -26.681],
    [-44.362, -36.874],
    [-65.117, -46.771],
  ]) {
    B(-237.454, a, 0.117, -230.611, b, 0.17, grass);
    for (const x of [-237.557, -230.631]) B(x, a, 0.145, x + 0.137, b, 0.252, stone);
    if (b - a > 8) shrub(-235.965, -232.035, a + 0.613, 0.167, 0.832);
  }
  B(-252.95, -69.79, 0.138, -250.182, -28.07, 0.14, peat);
  B(-253.284, -71.473, 0.121, -253.183, -20.565, 1.873, cedar);
  for (let y = -71.274; y < -21; y += 1.996) {
    B(-253.326, y, 0.139, -253.116, y + 0.105, 2.01, redOak);
    B(-253.321, y, 1.844, -253.141, y + 1.996, 1.933, redOak);
  }
  // One car in the recessed arrival bay shown on the orthophoto.
  car(-237.991, -22.681, false, grey, 0.147);
  lamp(-231.613, -46.002, 0.151, 4.113);
  for (const x of [-230.489, -226.021]) {
    pole(x, -68.924, 0.124, 1.052, 0.097, iron, 7);
    pole(x, -68.924, 0.871, 0.988, 0.109, ochre, 7);
  }
  for (let y = -63.914; y < -51.414; y += 3.622) roofPanel(-230.221, -227.564, y, y + 0.074, 0.151, white);
  for (const p of [-229.74, -225.046]) {
    roofPanel(p - 0.381, p + 0.381, -50.197, -49.809, 0.151, iron);
    for (let j = 0; j < 8; j++) roofPanel(p - 0.33 + j * 0.09, p - 0.311 + j * 0.09, -50.152, -49.851, 0.154, slate);
  }
}

function westAugusta() {
  // Finish the western footpath below the existing crossing, matching
  // the 253 mm slab and 269 mm curb at the joint below 28 Augusta.
  B(-282.69, -391.58, 0.061, -275.39, -373, 0.134, paint(0x555356, 0.0213));
  for (const x of [-282.69, -275.39]) {
    B(x - 0.078, -391.58, 0.098, x + 0.078, -373, 0.269, stone);
    B(x > -280 ? x : x - 1.73, -391.58, 0.117, x > -280 ? x + 1.73 : x, -373, 0.253, pale);
  }
  B(-288.713, -387.821, 0.07, -284.39, -328.854, 0.151, grass);
  for (let y = -386.217; y < -328.832; y += 1.834) roofPanel(-284.412, -282.763, y, y + 0.014, 0.257, slate);
  B(-273.668, -391.55, 0.086, -257.872, -372.147, 0.133, gravel);
  B(-268.97, -378.736, 0.116, -261.932, -371.489, 0.142, ash);
  car(-264.14, -375.226, false, pearl, 0.15);
  strip([-268.39, -378.95], [-258.611, -378.889], 0.313, 0.156, steel);
  for (let x = -266.01; x < -259.004; x += 1.332) pole(x, -378.719, 0.13, 1.219, 0.089, steel, 8);
  for (const [x, y] of [
    [-285.848, -346.642],
    [-285.729, -360.984],
    [-285.494, -383.11],
  ])
    lamp(x, y, 0.154, 4.759);
}
