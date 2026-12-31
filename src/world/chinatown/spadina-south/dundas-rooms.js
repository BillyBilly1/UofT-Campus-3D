// Adjoin the measured Dundas door and glass sections in their local frame.
// 438, 436 and 434 use city address points with OSM 13890120030,
// 13406043660, 13955798987. The Mix2 listing is upstairs at 436.
// Interior layout is an interpretation of the uses, not a floor survey.
import {
  B,
  pole,
  rod,
  v,
  roundel,
  letters,
  panel,
  glass,
  cream,
  tin,
  zinc,
  cast,
  iron,
  bronze,
  daylight,
  oak,
  slate,
} from './kit.js';
import { paint, brass, chalk, black, mould, surround, flutes, redOak } from './joinery.js';
import { bottles, bowls, booth, bevel, orange, sea, kiwi, ruby, pink, prussian } from './display.js';
import { stool } from './lofts.js';
import { florist } from './fittings.js';
const jade = paint(0x196152, 0.29),
  terracotta = paint(0xba502c),
  wine = paint(0x712b2e),
  creamLight = paint(0xfff3d3, 1.312),
  azure = paint(0x31629b);
function pendant(x, y, h, trim) {
  pole(x, y, h, 3.176, 0.012, iron, 6);
  rod(v(x, y, h - 0.264), v(x, y, h + 0.019), 0.203, trim, 10, 0.072);
  pole(x, y, h - 0.267, h - 0.248, 0.169, creamLight, 10);
}
function lantern(x, y, h, tone) {
  pole(x, y, h + 0.152, 3.152, 0.018, brass, 6);
  pole(x, y, h - 0.259, h + 0.204, 0.177, tone, 12);
  for (const z of [h - 0.294, h + 0.176]) pole(x, y, z, z + 0.053, 0.141, iron, 9);
  for (let k = 0; k < 4; k++) pole(x, y, h - 0.209 + 0.106 * k, h - 0.198 + 0.106 * k, 0.183, brass, 12);
}
function place(x, y, z) {
  pole(x, y, z, z + 0.014, 0.121, tin, 9);
  bowls(x, y, z + 0.014, 1, cream);
  for (let a of [0.163, 0.187])
    rod(v(x + a, y - 0.136, z + 0.015), v(x + a + 0.012, y + 0.117, z + 0.015), 0.008, redOak, 5);
}
function apothecary(a, b, y, z, n, colour) {
  B(a, y + 0.204, z, b, y + 0.33, z + n * 0.388, colour);
  for (let x of [a, b]) B(x - 0.034, y - 0.058, z, x + 0.032, y + 0.36, z + n * 0.388, tin);
  for (let i = 0; i < n; i++) {
    const h = z + i * 0.388;
    B(a, y - 0.093, h, b, y + 0.343, h + 0.044, chalk);
    panel(a + 0.017, b - 0.017, y - 0.096, h + 0.019, h + 0.038, daylight);
    const count = Math.ceil((b - a) / 0.314),
      w = (b - a) / count;
    for (let j = 0; j < count; j++) {
      const p = a + 0.037 + w * j,
        q = p + w - 0.062;
      const t = h + (i % 2 ? 0.256 : 0.323);
      B(p, y, h + 0.046, q, y + 0.221, t, i % 2 ? cream : chalk);
      panel(p + 0.003, q - 0.003, y - 0.004, t - 0.093, t - 0.041, [jade, azure, orange, sea, wine][(i + j) % 5]);
      panel(p + 0.029, q - 0.027, y - 0.009, h + 0.091, h + 0.109, ink);
    }
  }
}
const ink = paint(0x13253a);
export function eastRoom(index, side) {
  // The standard context floor starts 2.26 m back from the glass.
  B(0.133, 0.041, 0.064, 8.115, 2.266, 0.149, side === 1 && index === 1 ? chalk : oak);
  if (side < 0) {
    if (index === 0) {
      // The salon's service rooms start beyond the front mirrors.
      B(5.111,1.541,.153,5.179,5.927,3.167,azure);
      B(5.176,1.806,.155,7.744,1.969,2.553,oak);
      B(5.214,1.57,.771,7.658,1.818,.817,cream);
      B(3.124,2.314,.151,4.954,2.451,2.781,redOak);
      panel(3.238,4.842,2.296,1.241,2.563,azure);
      B(.32,3.472,.157,2.76,3.61,3.16,azure);
      panel(.491,1.642,3.46,.283,2.37,chalk);
      panel(.569,1.571,3.439,1.047,2.281,tin);
      B(1.322,3.41,.917,1.537,3.467,.969,brass);
      B(.348,.619,.157,1.204,1.34,1.137,ink);
      B(.335,.577,1.104,1.236,1.359,1.184,cream);
      B(.59,.912,1.174,.946,1.159,1.512,slate);
      panel(.613,.918,.901,1.242,1.462,azure);
      B(.392,.676,1.184,.572,.903,1.219,brass);
      B(.407,.717,1.219,.561,.896,1.227,cream);
      B(1.011,.889,1.184,1.158,1.101,1.397,azure);
      pole(1.077,.98,1.394,1.517,.021,iron,6);
      B(.312,2.396,.15,1.014,3.457,.719,redOak);
      B(.323,2.738,.714,1.017,3.366,1.209,wine);
      B(3.218,1.974,.15,4.883,2.319,.91,oak);
      B(3.147,1.893,.891,4.945,2.333,.997,cream);
      B(3.424,1.955,.997,3.953,2.211,1.414,slate);
      panel(3.487,3.917,1.946,1.071,1.359,tin);
      B(3.218,2.054,2.432,4.917,2.348,2.5,daylight);
      // Clear the sightline to the workstation. The low tester island
      // is separate from the rear wall display and the two mirror seats.
      B(4.467,.777,.149,5.031,1.163,.861,oak);
      B(4.421,.743,.848,5.066,1.202,.918,cream);
      for(const [x,y,h,m] of [[4.539,.901,1.107,wine],[4.694,1.074,1.205,jade],[4.903,.828,1.056,azure]]){
        pole(x,y,.918,h,.054,m,8);
        pole(x,y,h-.002,h+.067,.021,brass,7);
      }
      B(3.217,2.131,1.483,4.067,2.361,1.532,oak);
      B(3.217,2.131,1.889,4.067,2.361,1.934,oak);
      for(const [x,h,m] of [[3.326,1.54,cream],[3.493,1.54,slate],[3.773,1.54,wine],[3.891,1.54,cream],[3.512,1.942,jade]]){
        pole(x,2.193,h-.009,h+.158,.049,m,8);
        pole(x,2.193,h+.153,h+.217,.03,brass,6);
      }
      stool(3.718,1.291,.153,wine);
      pendant(3.474,1.094,2.592,brass);
      for (let u of [5.707, 7.041]) {
        roundel(u, 1.734, 1.715, 0.547, brass, 16);
        roundel(u, 1.709, 1.715, 0.51, tin, 16);
        stool(u, 1.04, 0.153, cream);
        pendant(u, 1.241, 2.739, azure);
      }
    } else if (index === 1) {
      B(6.218, 0.434, 0.163, 7.925, 1.113, 0.873, redOak);
      for (let j = 0; j < 3; j++) {
        const z = 0.864 + 0.337 * j;
        B(6.21, 0.391, z, 7.943, 1.179, z + 0.053, brass);
        for (let i = 0; i < 4; i++) bevel(6.48 + i * 0.389, 0.723, z + 0.054, 0.151, 0.164, i % 2 ? orange : oak);
      }
      panel(6.217, 7.931, 0.381, 0.905, 1.987, glass);
      lantern(6.855, 1.043, 2.566, ruby);
    } else {
      booth(4.071, 1.693, 0.159, 2.46, wine, oak);
      pole(4.051, 1.18, 0.153, 0.853, 0.069, iron, 8);
      pole(4.051, 1.18, 0.837, 0.916, 0.526, chalk, 13);
      place(3.819, 1.118, 0.918);
      place(4.252, 1.311, 0.918);
      pendant(4.077, 1.181, 2.483, prussian);
    }
    return;
  }
  if (index === 0) {
    // Sukiyaki: individual heaters, tabletop pots, condiment dishes,
    // a dark timber divider and cylinders above the dining alcoves.
    for (const [x, width] of [
      [1.51, 2.229],
      [6.214, 2.718],
    ]) {
      booth(x, 1.881, 0.153, width, redOak, black);
      B(x - width * 0.49, 2.573, 0.208, x + width * 0.49, 2.753, 2.115, ink);
      flutes(x - width * 0.484, x + width * 0.484, 0.44, 2.105, 2.509, 13, oak, redOak);
      for (const c of [x - 0.631, x + 0.635]) {
        B(c - 0.067, 1.375, 0.155, c + 0.067, 1.664, 0.86, iron);
        lantern(c, 1.187, 2.468, creamLight);
        stool(c, 0.753, 0.164, wine);
      }
      B(x - width * 0.43, 1.011, 0.845, x + width * 0.43, 1.943, 0.918, oak);
      pole(x, 1.496, 0.914, 0.993, 0.288, iron, 13);
      rod(v(x, 1.495, 0.985), v(x, 1.495, 1.138), 0.196, tin, 12, 0.241);
      pole(x, 1.495, 1.141, 1.146, 0.201, terracotta, 12);
      place(x - 0.614, 1.239, 0.92);
      place(x + 0.534, 1.578, 0.92);
      bottles(x - 0.464, x - 0.082, 1.793, 0.922, 3, [black, ruby, cream]);
    }
    for (let j = 0; j < 5; j++) {
      const x = 4.913 + j * 0.541;
      mould(x, x + 0.516, 0.129, 0.163, 2.203, 2.732, prussian);
      roundel(x + 0.257, 0.118, 2.46, 0.112, chalk, 12);
      roundel(x + 0.257, 0.103, 2.46, 0.073, prussian, 12);
    }
    letters('438', 3.697, 0.275, 2.574, 0.541, 0.179, creamLight, 1, 0.023);
  } else if (index === 1) {
    // Keep the existing security grille in front of the dispensary.
    // The lower fixtures allow a view to the work area behind.
    apothecary(.463,1.816,1.391,.317,3,azure);
    B(.459,1.407,.15,1.837,1.711,.319,jade);
    B(.539,2.881,.149,1.952,3.332,2.473,oak);
    for(const z of [.621,1.042,1.564,2.046]){
      B(.571,2.646,z,1.93,2.946,z+.048,cream);
      if(z>2)continue;
      for(const [p,m] of [[.864,jade],[1.241,azure],[1.706,cream]])
        B(p-.103,2.738,z+.046,p+.106,2.889,z+(p<1?.267:.35),m);
    }
    B(1.883,1.248,.149,2.827,1.873,1.478,jade);
    for(const z of [.516,.962,1.435]){
      B(1.905,.912,z,2.792,1.32,z+.051,chalk);
      if(z>1.4){
        B(1.979,.996,z+.049,2.24,1.196,z+.303,orange);
        B(2.336,1.056,z+.051,2.709,1.256,z+.161,azure);
        B(2.371,1.047,z+.158,2.711,1.262,z+.258,cream);
      }else for(const [p,h,m] of (z<.8?[[2.06,.232,azure],[2.328,.217,cream],[2.591,.177,wine]]:[[2.209,.287,cream],[2.463,.266,jade]])){
        pole(p,1.073,z+.051,z+h,.084,m,7);
        pole(p,1.073,z+h-.002,z+h+.042,.09,cream,7);
      }
    }
    B(5.233,1.351,.152,5.393,4.656,2.33,jade);
    panel(5.246,5.379,1.339,1.14,2.167,cream);
    B(5.424,3.394,.152,7.754,4.136,1.133,jade);
    B(5.418,3.335,1.105,7.784,4.183,1.179,cream);
    B(6.656,3.626,1.173,7.137,3.826,1.527,ink);
    B(5.431,3.81,2.547,7.821,4.27,2.677,daylight);
    B(5.477,4.271,.15,7.846,4.425,3.174,azure);
    apothecary(3.917, 5.036, 2.395, 0.319, 5, ink);
    B(3.911,2.51,.149,5.051,2.751,.328,jade);
    B(2.247,3.728,.153,3.816,4.37,1.059,azure);
    B(2.192,3.696,1.045,3.876,4.401,1.122,cream);
    B(2.612,3.902,1.118,2.764,4.018,1.581,iron);
    B(2.331,3.818,1.459,3.067,3.959,1.877,ink);
    panel(2.386,3.018,3.814,1.497,1.833,slate);
    B(2.997, 0.603, 0.149, 5.191, 1.32, 0.961, chalk);
    B(2.936, 0.548, 0.931, 5.225, 1.358, 1.042, jade);
    B(4.313, 0.975, 1.05, 4.808, 1.107, 1.397, iron);
    bottles(3.101, 3.782, 0.756, 1.046, 4, [azure, cream, jade]);
    for (const [x, w, h] of [
      [1.456, 0.096, 0.304],
      [1.456, 0.304, 0.099],
    ])
      B(x - w, 0.213, 2.317 - h, x + w, 0.284, 2.317 + h, jade);
    for (let n = 0; n < 3; n++) B(0.527 + 1.789 * n, 0.546, 2.749, 1.921 + 1.789 * n, 0.682, 2.802, daylight);
    letters('436', 6.357, 0.705, 2.579, 0.624, 0.194, ink, 2, 0.024);
    // A separate upstairs listing, the restaurant does not occupy the dispensary.
    mould(4.159, 6.497, -0.091, 0.027, 4.561, 4.993, black);
    letters('MIX2', 5.347, -0.111, 4.777, 1.469, 0.293, creamLight, 1, 0.021);
  } else {
    B(2.226,.827,.159,2.351,3.74,2.841,wine);
    // A compact waiting seat along the inside return. The reveal at
    // 434 is kept open across the full width of the existing door.
    B(2.344,1.276,.164,2.829,2.937,.566,oak);
    B(2.348,1.229,.555,2.881,2.969,.677,wine);
    B(2.346,1.261,.669,2.452,2.951,1.221,redOak);
    for(const y of [1.667,2.508]){
      B(2.451,y-.355,.685,2.527,y+.358,1.123,wine);
      B(2.343,y-.24,1.518,2.398,y+.239,2.087,bronze);
      B(2.394,y-.209,1.549,2.403,y+.21,2.053,cream);
    }
    B(2.355,3.429,.151,3.447,5.658,2.718,oak);
    panel(2.429,3.373,3.422,1.144,2.431,cream);
    panel(2.515,3.262,3.416,1.227,2.334,jade);
    booth(4.53,5.426,.149,2.026,wine,oak);
    B(4.376,4.614,.157,4.559,4.836,.891,black);
    B(3.718,4.247,.857,5.257,5.047,.927,redOak);
    place(4.12,4.639,.927);
    place(4.816,4.58,.927);
    pendant(4.468,4.501,2.613,bronze);
    B(5.066,2.731,.15,7.671,2.951,2.589,oak);
    B(4.935, 0.619, 0.165, 7.581, 1.622, 1.02, redOak);
    B(4.898, 0.553, 0.997, 7.647, 1.662, 1.126, chalk);
    flutes(4.957, 7.552, 0.276, 0.994, 0.601, 22, oak, redOak);
    // Rear banquette, opposing brass sconces and an upholstered back
    // appear along the entrance sightline, beyond the recessed stair.
    B(3.508,5.913,.158,5.656,6.422,2.71,wine);
    B(3.553,5.878,1.218,5.617,6.036,2.291,bronze);
    panel(3.595,5.566,5.872,1.251,2.253,jade);
    for(const x of [3.643,5.497]){
      B(x-.128,5.68,1.688,x+.127,5.943,1.832,brass);
      pole(x,5.797,1.824,2.153,.088,creamLight,8);
    }
    B(3.076,1.222,.146,4.276,3.663,.156,slate);
    for(const p of [3.09,4.234])B(p,1.256,.154,p+.026,3.618,.158,bronze);
    B(5.051, 0.854, 1.126, 6.169, 1.47, 1.503, iron);
    B(5.083, 0.796, 1.447, 6.178, 1.489, 1.683, tin);
    for (let j = 0; j < 3; j++) bowls(5.19 + 0.375 * j, 0.837, 1.697, 2, chalk);
    B(6.383,.796,1.123,7.389,1.436,1.187,iron);
    B(6.429,1.197,1.18,7.342,1.425,1.942,jade);
    B(6.397,.819,1.671,7.371,1.449,1.98,tin);
    for(const p of [6.639,7.083]){
      pole(p,.981,1.579,1.683,.099,black,8);
      rod(v(p,.978,1.602),v(p+.131,.733,1.582),.028,oak,6);
      pole(p,.954,1.187,1.361,.084,cream,8);
      roundel(p,.814,1.841,.069,iron,9);
    }
    pole(6.847,1.209,1.968,2.218,.142,redOak,9);
    pole(6.847,1.209,2.211,2.268,.15,ink,9);
    for (let x of [5.692, 7.058]) pendant(x, 1.258, 2.591, pink);
    B(4.933, 2.527, 1.385, 7.671, 2.661, 2.571, jade);
    letters('COFFEE', 6.303, 2.489, 2.161, 1.561, 0.238, chalk);
    for (let j = 0; j < 3; j++) panel(5.314, 7.069 - j * 0.129, 2.512, 1.586 + j * 0.124, 1.618 + j * 0.124, chalk);
    letters('434', 3.57, 0.531, 2.57, 0.633, 0.182, creamLight, 2, 0.019);
  }
}
export function dragonArcade(w, j) {
  // Continue the head of the clerestory to the ceiling over the
  // recessed shop floor. A ray entering above the light box at the
  // Pho Pasteur end could previously leave via the next parcel.
  B(.077,.067,3.328,w-.071,2.411,3.388,cast);
  B(.046,.121,.136,.197,2.404,3.376,slate);
  B(w-.19,.121,.136,w-.067,2.404,3.379,slate);
  if (j < 2) return;
  B(0.128, 0.081, 0.042, w - 0.126, 2.265, 0.149, cast);
  if (j === 2) {
    // Keep the sightline from the glazed entry to the interior directory.
    const a = 3.981,
      b = 5.658;
    B(a, 1.291, 0.166, b, 1.544, 2.471, wine);
    surround(a, b, 0.176, 2.482, 1.232, 1.331, brass, 0.052);
    letters('280', (a + b) / 2, 1.199, 2.164, 0.92, 0.289, creamLight);
    for (let i = 0; i < 4; i++) {
      const z = 0.537 + i * 0.364;
      panel(a + 0.118, b - 0.113, 1.234, z, z + 0.305, cream);
      letters(['MALL', 'FOOD', 'SHOPS', 'SERVICES'][i], (a + b) / 2, 1.212, z + 0.156, 1.21, 0.176, ink);
    }
    B(1.112, 0.18, 0.152, 3.746, 2.846, 0.188, wine);
    // Infer the continuation of the lobby inside the existing 6.41 m
    // chamber. No new opening through the exterior or the block behind it.
    for (const x of [1.146, 2.417, 3.688]) {
      B(x-.047,2.656,.18,x+.047,2.797,2.585,bronze);
      B(x-.077,2.623,.187,x+.077,2.823,.342,brass);
    }
    for (const l of [1.194,2.463]) {
      const r=l+1.173;
      panel(l,r,2.736,.211,2.555,glass);
      for(const z of [.204,1.007,2.458])B(l,2.687,z,r,2.793,z+.093,bronze);
      B(l+.064,2.663,.992,r-.066,2.731,1.044,brass);
    }
    B(1.039,2.598,2.536,3.766,2.923,2.752,wine);
    B(1.133,2.579,2.546,3.671,2.644,2.581,brass);
    for(const x of [1.093,3.723]){
      B(x-.026,2.806,.164,x+.026,5.188,.316,slate);
      panel(x-.036,x+.036,5.153,.22,2.792,wine);
      for(const d of [3.137,4.932]){
        B(x-.143,d,.173,x+.144,d+.226,3.172,wine);
        B(x-.169,d-.029,.216,x+.169,d+.247,.412,brass);
        B(x-.177,d-.048,2.413,x+.177,d+.298,2.504,brass);
      }
    }
    // Open cross-aisle, stepped soffits and shallow lit display recesses.
    for(let j=0;j<4;j++){
      const d=3.159+j*.853;
      B(1.212,d,.156,3.612,d+.063,.165,bronze);
      B(.283,d,2.814,w-.278,d+.193,2.936,cast);
      B(1.38,d-.013,2.785,3.487,d+.138,2.812,creamLight);
    }
    for(let j=0;j<3;j++){
      const l=.312+j*(w-.625)/3, r=l+(w-.625)/3-.067;
      B(l,6.224,.19,r,6.379,2.664,j===1?slate:jade);
      B(l,5.822,.186,r,6.338,.715,redOak);
      B(l-.02,5.769,.698,r+.02,6.303,.772,brass);
      B(l,5.827,2.289,r,6.357,2.528,wine);
      B(l+.097,5.848,2.267,r-.089,6.197,2.29,creamLight);
      for(let i=0;i<=4;i++){
        const u=l+(r-l)*(.14+.18*i);
        B(u-.126,5.932,.777,u+.126,6.175,1.177+.187*((i+2*j)%3),[cream,oak,redOak][(i+j)%3]);
      }
      panel(l,r,5.826,.778,2.267,glass);
      surround(l,r,.764,2.302,5.781,5.874,brass,.035);
    }

    B(5.872, 1.766, 0.159, w - 0.426, 2.093, 0.62, oak);
    B(5.811, 1.711, 0.619, w - 0.377, 2.12, 0.697, cast);
    florist(w - 0.664, 1.261, 0.159, 10, true);
    for (let u of [1.043, 5.921, 7.213]) lantern(u, 1.446, 2.729, ruby);
  } else if (j === 3) {
    B(3.774, 0.796, 0.154, w - 0.329, 1.728, 1.074, wine);
    B(3.738, 0.729, 1.054, w - 0.266, 1.759, 1.171, cast);
    panel(3.868, w - 0.45, 0.824, 1.189, 1.853, glass);
    for (let x of [3.897, 5.961, 7.986]) {
      B(x - 0.026, 0.804, 1.177, x + 0.023, 0.912, 1.872, brass);
      pendant(x, 1.241, 2.654, iron);
    }
    B(3.84, 0.802, 1.828, w - 0.367, 1.356, 1.879, brass);
    // Two full pans and a split well. The stack at the dry end
    // sits on the counter and leaves the queue and cash desk clear.
    for(const [a,b]of [[3.964,4.755],[4.842,5.909],[6.033,6.581],[6.624,7.183]]){
      B(a,.967,1.17,b,1.608,1.263,tin);
      B(a+.034,1.002,1.263,b-.033,1.576,1.277,slate);
      B(a,.958,1.259,b,.996,1.304,zinc);
      B(a+.049,.943,1.21,a+.289,.961,1.281,cream);
      if(a<4.5){
        for(const [x,y,z]of [[4.136,1.196,1.277],[4.363,1.176,1.277],[4.567,1.24,1.277],[4.251,1.257,1.364],[4.48,1.295,1.361]])
          bevel(x,y,z,.117,.146,cream);
      }else if(a<6){
        for(let j=0;j<6;j++){
          const p=a+.132+.153*j;
          rod(v(p,1.074,1.344),v(p-.042,1.483,1.352),.071,j===4?terracotta:orange,7);
          if(j%2)rod(v(p-.07,1.051,1.456),v(p-.093,1.428,1.473),.068,j===1?wine:orange,7);
        }
      }else if(a<6.5){
        for(const [x,y,h]of [[6.151,1.18,.248],[6.327,1.26,.177],[6.459,1.172,.195],[6.199,1.444,.286]])
          rod(v(x,y,1.277),v(x+.045,y-.047,1.277+h),.027,kiwi,6,.084);
      }else{
        pole(6.897,1.258,1.277,1.449,.214,tin,12);
        pole(6.897,1.258,1.439,1.476,.229,zinc,12);
        B(6.837,1.222,1.474,6.959,1.288,1.519,black);
      }
    }
    // bowls() lays place settings out sideways. These are nested
    // ceramics, clear of the end post and the queue.
    function nested(u,d,z,n,m){
      for(let i=0;i<n;i++){
        const a=z+i*.052;
        rod(v(u,d,a),v(u,d,a+.122),.069,m,10,.131);
        pole(u,d,a+.12,a+.138,.137,tin,10);
      }
    }
    nested(7.563,1.192,1.171,4,cream);
    B(3.858,.762,.219,7.952,.805,.321,brass);
    for(const p of [3.911,4.809,5.983,7.219,7.898])B(p,.768,.304,p+.04,.812,1.055,redOak);
    B(4.05,.737,.483,4.627,.813,.926,oak);
    for(let i=0;i<5;i++)B(4.089,.725,.542+i*.068,4.586,.744,.571+i*.068,iron);
    // Keep the queue through the centre opening, with a pickup
    // station on the left and a separate hot counter on the right.
    B(.343,1.753,.16,1.54,3.242,1.045,redOak);
    B(.296,1.721,1.037,1.575,3.294,1.114,cast);
    B(.681,2.14,1.109,.789,2.221,1.412,tin);
    B(.469,2.088,1.28,1.005,2.162,1.579,black);
    panel(.503,.967,2.076,1.323,1.529,sea);
    B(.38,3.781,.157,1.734,4.158,2.563,wine);
    for(const z of [.753,1.201,1.695,2.179]){
      B(.392,3.357,z,1.73,3.846,z+.046,oak);
      nested(.712,3.567,z+.046,z>1.5?3:4,cream);
      nested(1.299,3.606,z+.046,z<1?2:3,tin);
    }
    B(3.873,2.396,.163,7.956,2.751,2.816,oak);
    B(3.935,1.876,.154,7.851,2.418,1.142,iron);
    B(3.907,1.819,1.119,7.913,2.454,1.209,zinc);
    for(const p of [4.319,4.886]){
      pole(p,2.094,1.209,1.614,.214,p<4.6?iron:jade,10);
      pole(p,2.094,1.61,1.656,.239,tin,10);
      B(p-.041,2.033,1.655,p+.044,2.155,1.69,ink);
    }
    B(5.434,1.884,1.209,6.674,2.283,1.516,slate);
    panel(5.495,6.611,1.874,1.257,1.412,black);
    for(const p of [5.708,6.337])roundel(p,1.866,1.456,.027,cream,7);
    for(const p of [7.068,7.386,7.623]){
      pole(p,2.067,1.209,1.486,.079,p>7.5?jade:wine,7);
      pole(p,2.067,1.48,1.572,.034,cream,5);
    }
    B(3.881,.941,1.791,7.939,1.082,1.827,creamLight);
    for(const [p,r,m] of [[3.918,5.011,jade],[5.057,6.764,ink],[6.826,7.889,wine]]){
      B(p,2.233,1.899,r,2.413,2.791,m);
      B(p,2.053,2.749,r,2.273,2.821,creamLight);
      if(m===ink){
        for(const [x,col] of [[5.486,orange],[6.272,kiwi]]){
          roundel(x,2.219,2.354,.289,creamLight,12);
          roundel(x,2.213,2.344,.218,col,11);
          for(const u of [x-.095,x+.064])roundel(u,2.204,2.407,.066,cream,7);
        }
      }else{
        panel(p+.075,r-.093,2.218,2.513,2.665,cream);
        for(const z of [2.042,2.167,2.361]){
          panel(p+.085,r-.41,2.213,z,z+.039,cream);
          panel(r-.231,r-.105,2.213,z,z+.037,tin);
        }
      }
    }
    nested(.544,1.229,1.03,5,cream);
    bowls(1.098,.941,1.03);
    B(0.269, 0.711, 0.147, 1.523, 1.783, 1.03, redOak);
  } else if (j === 4) {
    // Communal seating is separate from the canteen's glazed hot counter.
    booth(5.895, 1.898, 0.162, 4.146, wine, brass);
    for (const u of [4.749, 6.876]) {
      pole(u, 1.391, 0.157, 0.857, 0.064, zinc, 7);
      B(u - 0.668, 0.973, 0.839, u + 0.649, 1.834, 0.922, oak);
      place(u - 0.271, 1.282, 0.923);
      place(u + 0.224, 1.526, 0.923);
      stool(u - 0.184, 0.631, 0.158, black);
      lantern(u, 1.402, 2.491, ruby);
    }
    // Fold the dining room around its service pass, away from the door.
    B(.239,2.89,.158,w-.229,3.07,3.323,redOak);
    B(.341,2.772,.332,3.51,2.894,2.966,slate);
    B(.403,2.513,1.02,3.482,2.84,1.138,oak);
    B(.481,2.747,1.161,3.428,2.762,2.376,tin);
    for(const x of [.614,1.536,2.614,3.274]){
      B(x-.024,2.622,1.152,x+.027,2.754,2.429,zinc);
      if(x<3)bowls(x+.109,2.589,1.139,2);
    }
    B(.517,2.522,2.349,3.34,2.722,2.401,creamLight);
    B(3.52,1.491,.165,3.634,2.907,2.782,redOak);
    B(0.286, 0.509, 0.154, 1.49, 0.911, 0.642, redOak);
    for (let u of [0.561, 0.882, 1.232]) florist(u, 0.704, 0.642, 5);
    for(const [x,r,h] of [[4.519,.436,1.89],[5.816,.278,2.319],[6.579,.561,1.976]]){
      roundel(x,2.762,h,r,brass,16);
      roundel(x,2.741,h,r-.082,r>.5?jade:wine,16);
      roundel(x,2.728,h,r*.273,cream,10);
    }
    B(4.186,2.058,2.741,7.43,2.29,2.851,redOak);
    B(4.312,2.122,2.718,7.302,2.222,2.745,creamLight);
    for(const x of [4.783,6.952]){
      stool(x+.281,.637,.162,redOak);
      B(x-.069,1.249,.934,x+.078,1.382,1.091,tin);
      for(const d of [-.048,0,.042])pole(x+d,1.33,1.051,1.231+d,.011,brass,5);
    }
  } else {
    // 525 Dundas West. Nos. 1 and 2 are separate premises. The lease
    // line is inferred below the break between the two existing signs.
    B(5.943,.313,.159,6.068,3.647,3.325,slate);
    B(5.926,.309,.166,6.079,.421,3.323,bronze);
    B(.199,3.648,.151,w-.207,3.797,3.329,cast);
    B(.231,3.154,.162,1.357,3.636,2.626,oak);
    B(.312,3.113,.303,1.279,3.152,2.482,wine);
    panel(.414,1.193,3.105,1.202,2.349,slate);
    B(.43,3.02,1.069,.467,3.124,1.292,brass);
    B(1.63,3.385,.161,5.839,3.643,1.216,jade);
    B(1.584,3.158,1.201,5.869,3.654,1.281,tin);
    for(const x of [1.74,3.238,4.731]){
      B(x,3.362,1.656,x+1.017,3.55,2.632,redOak);
      if(x<2){
        roundel(x+.512,3.348,2.164,.371,cream,12);
        roundel(x+.512,3.325,2.164,.249,terracotta,11);
      }else{
        for(const z of [1.744,2.167]){
          B(x+.042,3.063,z,x+.968,3.389,z+.064,oak);
          if(x>4)bowls(x+.134,3.177,z+.066,3);
          else bottles(x+.072,x+.874,3.182,z+.065,4,[jade,cream,brass]);
        }
      }
      bowls(x+.099,3.328,1.289,3);
    }
    B(6.19,1.831,.175,w-.294,2.352,1.097,cream);
    B(6.148,1.762,1.084,w-.241,2.408,1.162,azure);
    B(7.412,1.879,1.158,7.987,2.037,1.579,iron);
    apothecary(6.29,w-.328,3.19,1.171,4,cream);
    B(6.412,1.199,2.58,w-.296,1.364,2.66,daylight);
    booth(4.819, 1.774, 0.166, 2.218, jade, oak);
    pole(4.8, 1.239, 0.151, 0.865, 0.057, iron, 7);
    pole(4.8, 1.239, 0.84, 0.916, 0.53, oak, 14);
    place(4.586, 1.177, 0.924);
    place(4.977, 1.312, 0.924);
    pendant(4.783, 1.346, 2.426, brass);
    // The central aisle below 525 remains open.
    for(const x of [4.512,5.133])stool(x,.529,.151,redOak);
    B(3.351,.773,.164,3.721,2.321,.65,oak);
    B(3.354,.753,.643,3.756,2.384,.732,jade);
    pole(4.009,2.298,.152,.824,.051,black,6);
    B(3.776,1.972,.818,4.338,2.635,.892,oak);
    place(4.041,2.194,.894);
    lantern(4.082,2.324,2.564,ruby);
    apothecary(6.341, 8.133, 0.748, 0.416, 5, cream);
    B(0.214, 0.471, 0.16, 1.437, 0.958, 1.071, jade);
    B(0.189, 0.423, 1.054, 1.499, 1.05, 1.146, oak);
    bottles(0.37, 1.268, 0.751, 1.151, 5, [wine, cream, ink]);
    letters('525', 2.573, -0.057, 2.772, 0.614, 0.223, creamLight);
  }
}
