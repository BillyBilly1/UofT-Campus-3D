import { richmond } from './napanee.js';
// Ground-floor sections of the Queen–Richmond perimeter. Dimensions
// follow the municipal spans. The inside layouts are inferred, including
// the vacant retail unit at Queen. No new landmark or door collision.
import {
  B,
  v,
  rod,
  pole,
  letters,
  roundel,
  panel,
  glass,
  cream,
  oak,
  bronze,
  daylight,
  zinc,
  tin,
  cast,
  slate,
  iron,
  roofPanel,
  quad,
} from './kit.js';
import {
  paint,
  brass,
  redOak,
  black,
  milk,
  chalk,
  flutes,
  courses,
  limestone,
  gunmetal,
  mould,
  surround,
  chamber,
} from './joinery.js';
import { bevel, booth, bottles, pennant, portal, orange, prussian, ruby, sea, kiwi } from './display.js';
import { stool, desk } from './lofts.js';
import { florist, cycle } from './fittings.js';
const petrol = paint(0x214852),
  brassLight = paint(0xffd99f, 1.46),
  ivory = paint(0xe6dbbb, 0.144),
  oakLight = paint(0xc9a477, 0.0218),
  burgundy = paint(0x613227, 0.24),
  glow = paint(0xfff5e9, 1.554),
  charcoal = paint(0x2a3136, 0.31),
  rose = paint(0xa66851, 0.21);
function drum(u, y, z, t, m) {
  pole(u, y, z, t, 0.017, iron, 6);
  pole(u, y, z - 0.18, z, 0.171, m, 10);
  pole(u, y, z - 0.2, z - 0.177, 0.15, glow, 10);
}
function catalogue(l, r, y, z) {
  B(l, y, z, r, y + 0.256, z + 1.672, redOak);
  const n = Math.max(2, Math.floor((r - l) / 0.431));
  for (let j = 0; j < n; j++)
    for (let i = 0; i < 4; i++) {
      const p = l + 0.017 + (j * (r - l)) / n,
        q = l - 0.018 + ((j + 1) * (r - l)) / n,
        h = z + 0.05 + 0.399 * i;
      mould(p, q, y - 0.052, y + 0.01, h, h + 0.371, brass);
      panel(p + 0.026, q - 0.074, y - 0.062, h + 0.225, h + 0.258, ink);
      panel(p + 0.035, p + 0.166, y - 0.065, h + 0.124, h + 0.171, milk);
      roundel(q - 0.042, y - 0.065, h + 0.135, 0.021, iron, 6);
    }
}
const ink = paint(0x12191d);
function numberOneFortySeven(l, r, left, right, t) {
  // The triangular corner returns toward Fresh. The chamfer is too
  // shallow on either side for two full-depth waiting areas.
  mould(l + 0.061, r - 0.061, -0.157, 0.265, t - 0.176, t - 0.051, petrol);
  for (const x of [l + 0.165, r - 0.154]) {
    mould(x - 0.093, x + 0.092, -0.207, 0.165, 0.417, t - 0.197, petrol);
    mould(x - 0.047, x + 0.048, -0.256, -0.127, 1.481, 2.227, brassLight);
  }
  catalogue(l + 0.635, left - 0.218, 0.987, 0.386);
  B(right + 0.271, 0.667, 0.173, r - 0.596, 1.463, 0.99, oak);
  flutes(right + 0.287, r - 0.617, 0.223, 0.951, 0.649, 10, petrol, brass);
  B(right + 0.241, 0.622, 0.974, r - 0.576, 1.503, 1.056, milk);
  florist(r - 1.023, 1.091, 1.056, 7);
  B(left - 0.139, 0.942, 0.171, right + 0.168, 2.496, 0.188, iron);
  for (let j = 0; j < 3; j++) drum(l + 1.263 + j * 1.911, 1.726, 2.461, t, brass);
  letters('147', (left + right) / 2, 0.303, 2.546, 0.874, 0.218, brassLight, 2, 0.022);
}
function district(l, r, left, right, t) {
  const x = (left + right) / 2;
  // Easternmost entry. Flush stone piers, inset single steel leaf,
  // two full-height sidelights and a second internal glazed screen.
  const a=l+1.332,b=r-1.181,d=.905;
  chamber(a,b,.151,t,-.022,5.131,cast,cream,slate,cream);
  for(const [u,v] of [[l,a],[b,r]]){
    B(u,-.033,.138,v,1.12,t,cast);
    for(const z of [.946,1.922,2.907,3.875])panel(u,v,-.037,z,z+.016,slate);
    B(u+.341,-.11,2.058,v-.331,.012,2.921,u===l?milk:slate);
    letters('388',(u+v)/2,-.127,2.247,.433,.181,u===l?charcoal:cream,0,.018);
    if(u===l)letters('DISTRICT LOFTS',(u+v)/2,-.129,2.683,.529,.048,iron,1,.016);
  }
  portal(a,b,.153,t,left,right,d,iron,null,.177);
  for(const z of [1.246,1.658,2.046])B(left+.076,d+.354,z,right-.076,d+.427,z+.037,tin);
  for(const u of [a+.508,b-.427]){
    B(u-.135,.311,t-.066,u+.126,.578,t-.028,glow);
    B(u-.172,2.471,t-.057,u+.172,2.825,t-.026,glow);
  }
  B(a,3.767,.173,b,3.872,.259,iron);
  panel(a,b,3.806,.251,3.696,glass);
  for(const u of [a,left,right,b])B(u-.041,3.744,.207,u+.041,3.871,3.737,zinc);
  catalogue(a+.038,a+.882,3.371,.662);
  B(x-.519,4.716,.222,x+.543,5.092,2.712,iron);
  for(const u of [x-.436,x+.024])panel(u,u+.419,4.697,.236,2.614,zinc);
  B(b-.224,2.072,.386,b-.113,3.478,1.074,oak);
  B(b-.371,1.957,1.067,b-.088,3.519,1.147,ivory);
}
function dental(l, r, left, right, t) {
  // Fashion District Dental, recorded by the interior contractor and OSM.
  // The treatment rooms are private. Reception and seating face Richmond.
  const a = right + 0.236,
    b = r - 0.519;
  mould(l + 0.266, r - 0.267, -0.163, 0.186, t - 0.348, t - 0.012, petrol);
  letters('FASHION DISTRICT DENTAL', (a + b) / 2, -0.211, t - 0.18, b - a - 0.58, 0.212, milk, 1, 0.039);
  B(a + 0.112, 1.129, 0.167, a + 2.778, 1.984, 1.124, cream);
  B(a + 0.058, 1.018, 1.067, a + 2.854, 2.001, 1.174, ivory);
  flutes(a + 0.133, a + 2.759, 0.28, 1.028, 1.089, 29, oakLight, ivory);
  B(a + 0.371, 1.533, 1.18, a + 0.418, 1.597, 1.402, tin);
  B(a + 0.131, 1.487, 1.332, a + 0.727, 1.602, 1.747, charcoal);
  florist(a + 2.384, 1.549, 1.176, 4, true);
  B(a+.882,1.113,1.174,a+1.318,1.473,1.21,petrol);
  B(a+.907,1.121,1.211,a+1.297,1.441,1.222,milk);
  rod(v(a+.961,1.167,1.237),v(a+1.218,1.341,1.237),.012,iron,5);
  B(a+1.609,1.228,1.174,a+1.913,1.461,1.423,slate);
  panel(a+1.648,a+1.891,1.221,1.19,1.381,ivory);
  B(a+1.656,1.152,1.207,a+1.888,1.249,1.277,brass);
  for(let i=0;i<3;i++){
    const p=a+.791+i*.247;
    B(p,2.603,.192,p+.193,2.837,.749,oakLight);
    B(p+.021,2.589,.643,p+.161,2.657,.663,tin);
  }
  B(a + 0.152, 2.787, 0.189, b - 0.088, 2.991, t - 0.021, petrol);
  roundel(a + 1.458, 2.749, 1.969, 0.467, milk, 21);
  for (let j of [-1, 1]) rod(v(a + 1.46, 2.693, 1.823), v(a + 1.467 + j * 0.214, 2.711, 2.148), 0.062, petrol, 7);
  for (let p = a + 3.478; p < b - 0.251; p += 0.881) {
    B(p - 0.291, 1.292, 0.584, p + 0.314, 1.817, 0.711, petrol);
    B(p - 0.274, 1.816, 0.665, p + 0.293, 1.922, 1.176, petrol);
    for (let x of [p - 0.243, p + 0.261]) pole(x, 1.449, 0.164, 0.601, 0.028, zinc, 6);
  }
  for (let u of [a + 0.681, a + 1.221, a + 1.753]) drum(u, 1.711, 2.246, t - 0.155, ivory);
  if (left - l > 0.817) florist((l + left) / 2, 0.867, 0.166, 10);
}
function gallery(l, r, left, right, t) {
  // JLL lists the commercial frontage as available. Show the shop shell
  // and leasing boards instead of carrying forward a former store.
  const x = (left + right) * 0.5;
  for (let p = l + 1.349; p < r - 1; p += 3.136) {
    if (p > left - 0.066 && p < right + 0.077) continue;
    B(p - 0.122, 1.92, 0.154, p + 0.117, 2.324, t, cream);
    B(p - 0.176, 1.862, 0.164, p + 0.192, 2.385, 0.493, cast);
    B(p - 0.74, 1.769, t - 0.316, p + 0.71, 1.881, t - 0.27, glow);
    for (let offset of [-0.612, 0.613]) pole(p + offset, 1.808, t - 0.292, t, 0.009, iron, 5);
  }
  for (let [u, txt] of [
    [l + 2.88, 'RETAIL'],
    [r - 2.534, 'FOR LEASE'],
  ]) {
    mould(u - 1.346, u + 1.346, 0.716, 0.814, 0.703, 2.472, chalk);
    panel(u - 1.346, u + 1.346, 0.712, 1.711, 2.471, ink);
    letters(txt, u, 0.671, 2.088, 2.049, 0.31, creamLight, 1, 0.023);
    panel(u - 1.227, u - 0.228, 0.711, 0.807, 1.573, bronze);
    for (let k = 0; k < 5; k++)
      panel(u - 0.095, u + 1.125 - (k % 2) * 0.219, 0.705, 0.911 + k * 0.133, 0.958 + k * 0.133, petrol);
    for (let y of [u - 0.916, u + 0.923]) pole(y, 0.769, 0.149, 0.72, 0.031, iron, 6);
  }
  // Directional vestibule with successive lines of glazing. Keep clear
  // of the shared wall about three metres behind the ground window.
  for (let u of [left - 0.251, right + 0.251]) {
    mould(u - 0.077, u + 0.079, 0.367, 2.416, 0.145, t, iron);
    mould(u - 0.022, u + 0.023, -0.062, 0.473, 0.863, 2.337, glow);
  }
  panel(left - 0.169, right + 0.163, 2.383, 0.169, t - 0.122, glass);
  for (let u of [left - 0.164, x, right + 0.142]) mould(u - 0.024, u + 0.024, 2.322, 2.423, 0.153, t, iron);
  B(left - 0.271, 0.763, 0.163, right + 0.281, 2.367, 0.174, gunmetal);
  mould(x - 2.798, x + 2.797, -0.447, 0.039, t - 0.396, t + 0.033, iron);
  letters('375 QUEEN WEST', x, -0.496, t - 0.193, 3.549, 0.247, creamLight, 1, 0.044);
  for (let u of [l + 0.163, l + 4.867, r - 4.867, r - 0.163]) {
    mould(u - 0.062, u + 0.069, -0.155, 0.298, 0.181, t, tin);
    mould(u - 0.117, u + 0.134, -0.181, 0.218, 0.148, 0.39, slate);
  }
}
const creamLight = paint(0xfff6c9, -1.41);
export function richmondShop(name, l, r, left, right, t) {
  switch (name) {
    case '375 QUEEN':
      gallery(l, r, left, right, t);
      break;
    case '147':
      numberOneFortySeven(l, r, left, right, t);
      break;
    default:
      return false;
  }
  return true;
}
function alley(w, t, skin) {
  // Lot Street Lane is the back of the District Lofts building,
  // not a second run of shop windows.
  const runs = [0, 3.75, 9.31, 11.71, 18.11, 24.79, 30.3, 33.18, 39.64, 44.76, 50.24, w];
  panel(0, w, 0, t - 0.439, t, skin);
  mould(0.03, w - 0.03, -0.136, 0.058, t - 0.557, t - 0.428, cast);
  for (let i = 0; i < runs.length - 1; i++) {
    const l = runs[i],
      r = runs[i + 1],
      a = l + 0.264,
      b = r - 0.272,
      x = (l + r) / 2,
      head = t - 0.549;
    panel(l, a, 0, 0, head, skin);
    panel(b, r, 0, 0, head, skin);
    mould(l, r, -0.092, 0.246, 0.038, 0.241, cast);
    if (i === 1 || i === 5 || i === 9) {
      chamber(a, b, 0.172, head, 0, 1.95, cast, slate, cast, slate);
      B(a, 0.543, 0.173, b, 0.86, head, zinc);
      for (let z = 0.219; z < head; z += 0.177) panel(a, b, 0.519, z, z + 0.023, slate);
      for (let u of [a + 0.121, b - 0.14]) mould(u - 0.062, u + 0.063, 0.106, 0.638, 0.173, head, gunmetal);
      for (let u of (i===1?[x-.973,x,x+.977]:i===5?[x-.489,x+.489]:[x])) {
        mould(u - 0.371, u + 0.37, 0.482, 0.621, 1.604, 1.953, iron);
        panel(u - 0.283, u + 0.288, 0.477, 1.681, 1.883, slate);
      }
      for (let k of [a + 0.186, b - 0.186]) {
        pole(k, -0.061, 0.132, 0.743, 0.058, orange, 8);
        pole(k, -0.06, 0.691, 0.756, 0.061, iron, 8);
      }
      B(x - 0.45, 0.163, head - 0.109, x + 0.456, 0.31, head - 0.043, glow);
    } else if (i === 2 || i === 6) {
      chamber(a, b, 0.156, head, 0, 0.629, cast, ink, iron, cream);
      B(a + 0.051, 0.347, 0.177, b - 0.041, 0.471, head - 0.051, petrol);
      mould(x - 0.224, x + 0.243, 0.326, 0.457, 1.113, 1.973, iron);
      panel(x - 0.192, x + 0.206, 0.319, 1.144, 1.949, glass);
      B(a + 0.109, 0.221, 0.976, a + 0.371, 0.377, 1.043, brass);
      letters('EXIT', x, 0.318, 2.124, 0.526, 0.141, milk, 1, 0.021);
      B(x-.296,.104,head-.113,x+.298,.363,head,iron);
      panel(x-.256,x+.263,.098,head-.099,head-.033,glow);
    } else if (i === 3 || i === 10) {
      panel(a, b, 0, 0.197, head, skin);
      mould(a + 0.139, b - 0.162, -0.036, 0.052, 0.74, head - 0.241, ink);
      for (let z = 0.776; z < head - 0.284; z += 0.118)
        mould(a + 0.144, b - 0.186, -0.092, -0.033, z, z + 0.052, slate);
      for (let u = a + 0.323; u < b - 0.287; u += 0.672)
        mould(u - 0.026, u + 0.027, -0.106, -0.023, 0.723, head - 0.231, iron);
    } else {
      chamber(a, b, 0.314, head, 0, 2.167, cast, slate, stroke, cream);
      mould(a, b, -0.088, 0.317, 0.16, 0.471, skin);
      panel(a, b, 0.214, 0.471, head, glass);
      for (let j = 1; j <= 3; j++) {
        const u = a + ((b - a) * j) / 4;
        mould(u - 0.047, u + 0.043, 0.133, 0.291, 0.449, head, bronze);
      }
      mould(a, b, 0.131, 0.317, head - 0.65, head - 0.586, bronze);
      if(i===0||i===7){
        B(a+.079,.456,2.037,b-.084,.552,2.133,tin);
        for(let j=0;j<(i===0?2:5);j++){
          const x=a+.393+j*.125;
          B(x,.744,.316,x+.085,1.163,1.641+j*.111,j===0?bronze:slate);
        }
        B(a+.363,.664,.482,a+.713,1.109,.841,burgundy);
      }else if(i===8){
        mould(a+.093,a+.667,.649,1.064,.316,1.11,oak);
        mould(a+.064,a+.693,.611,1.083,1.096,1.167,tin);
        mould(a+.098,a+.615,.703,.813,1.168,1.395,petrol);
      }
      const q=i===4?b-.847:a+.61;
      B(q-.082,1.501,.316,q+.078,2.169,head,petrol);
      B(a+.103,1.916,.316,b-.094,2.167,head-.165,i===0||i===4?stroke:iron);
      if(i===4||i===8){
        for(const z of [1.172,1.652,2.079]){
          B(a+.149,1.616,z,b-.154,1.934,z+.043,zinc);
          if(z<2)for(let j=0;j<(i===4?3:2);j++){
            const u=i===4?a+.326+j*.768:b-1.03-j*.726;
            B(u,1.691,z+.041,u+.427,1.92,z+(j===1?.288:.376),j===1?petrol:oak);
          }
        }
      }else{
        for(const u of [a+.246,b-.226]){
          B(u-.042,1.473,.329,u+.047,1.668,head-.251,zinc);
          B(u-.047,1.434,1.096,u+.054,1.69,1.387,orange);
        }
      }
      B(a+.123,1.317,head-.095,b-.134,1.519,head,i===4?glow:tin);
      if (i === 0 || i === 7) cycle(x, 0.984, 0.32, 0.867, true);
      else {
        for (let u of [a + 0.6, b - 0.631]) {
          B(u - 0.41, 0.876, 0.319, u + 0.441, 1.462, 1.289, oak);
          B(u - 0.45, 0.812, 1.276, u + 0.484, 1.523, 1.347, cream);
        }
      }
    }
  }
}
const stroke = paint(0x8d8a82, 0.0214);
function vanauley(w, t, skin) {
  // Courtyard-facing common rooms. Avoid adding a second entry through
  // the grassy strip behind the north podium.
  chamber(0.036, w - 0.036, 0.157, t - 0.172, 0, 3.311, oak, limestone, skin, cream);
  for (let u of [0, w - 0.291]) mould(u, u + 0.291, -0.059, 0.217, 0.147, t, skin);
  mould(0.018, w - 0.013, -0.145, 0.096, t - 0.204, t, skin);
  for (const u of [0, w * 0.293, w * 0.66, w - 0.252]) {
    mould(u, u + 0.245, -0.095, 0.741, 0.142, t, cast);
    mould(u + 0.096, u + 0.143, -0.133, 0.081, 0.289, t - 0.214, slate);
  }
  for (let [l, r, theme] of [
    [0.264, w * 0.293, 'library'],
    [w * 0.293 + 0.241, w * 0.66, 'meeting'],
    [w * 0.66 + 0.248, w - 0.244, 'cycles'],
  ]) {
    panel(l, r, 0.211, 0.368, t - 0.192, glass);
    mould(l, r, -0.044, 0.294, 0.122, 0.399, slate);
    mould(l, r, 0.121, 0.308, t - 0.663, t - 0.609, gunmetal);
    for (let j = 1; j <= 3; j++) {
      const u = l + ((r - l) * j) / 4;
      mould(u - 0.043, u + 0.041, 0.14, 0.277, 0.369, t - 0.163, gunmetal);
    }
    const x = (l + r) / 2;
    if (theme === 'library') {
      catalogue(l + 0.237, x + 0.141, 2.274, 0.367);
      booth(x + 0.538, 1.403, 0.157, 2.633, petrol, oak);
      florist(r - 0.46, 0.911, 0.153, 10);
    } else if (theme === 'meeting') {
      for (let u of [x - 1.341, x + 1.276]) {
        B(u - 0.073, 1.323, 0.155, u + 0.074, 1.991, 0.917, slate);
        stool(u, 0.805, 0.157, redOak);
        stool(u, 2.211, 0.166, redOak);
        drum(u, 1.553, 2.186, t - 0.211, oakLight);
      }
      B(l + 0.876, 1.223, 0.899, r - 0.846, 2.034, 0.969, oak);
      // Split the courtyard reading table and notice board visually.
      for(const u of [x-.85,x+.37]){
        B(u-.185,1.526,.971,u+.174,1.887,1.004,cream);
        B(u-.175,1.54,1.005,u+.153,1.856,1.026,redOak);
        B(u+.218,1.692,.967,u+.253,1.728,1.368,gunmetal);
        B(u+.127,1.566,1.277,u+.341,1.837,1.416,oakLight);
      }
      for(const u of [x-.963,x+.025,x+.872]){
        panel(u-.284,u+.307,3.107,1.31,1.947,cream);
        panel(u-.238,u+.22,3.103,1.543,1.876,u>x?redOak:cast);
      }
      B(x - 1.682, 3.114, 0.832, x + 1.766, 3.237, 2.283, petrol);
      surround(x - 1.621, x + 1.699, 0.889, 2.224, 3.032, 3.167, cast, 0.044);
    } else {
      cycle(l + 1.308, 1.119, 0.167, 0.919, true);
      cycle(r - 1.363, 1.871, 0.166, 0.96, true);
      for (let u = l + 0.5; u < r - 0.23; u += 0.877) B(u - 0.047, 1.962, 0.17, u + 0.028, 2.726, 0.358, zinc);
    }
  }
}
function woodsworth(w, t, skin, k) {
  const left = k === 0 ? 0.852 : w - 3.512,
    right = left + 1.952;
  chamber(0.061, w - 0.062, 0.168, t - 0.127, 0, 1.721, oakLight, slate, skin, cream);
  for (let p of [0, w - 0.207]) mould(p, p + 0.211, -0.184, 0.324, 0.146, t, iron);
  mould(0.132, w - 0.132, -0.151, 0.222, t - 0.156, t, gunmetal);
  if (k === 0) {
    portal(0.185, w - 0.208, 0.172, t - 0.156, left, right, 0.32, iron, null, 0.219);
    catalogue(right + 0.312, w - 0.368, 1.147, 0.514);
    for (let x of [left - 0.168, right + 0.152]) {
      mould(x - 0.096, x + 0.097, -0.062, 0.247, 0.163, t, gunmetal);
      mould(x - 0.04, x + 0.042, -0.1, -0.04, 0.652, t - 0.387, glow);
    }
  } else {
    panel(0.165, w - 0.157, 0.234, 0.249, t - 0.144, glass);
    for (let x = 0.278; x < w - 0.197; x += 1.374) mould(x - 0.046, x + 0.045, 0.122, 0.311, 0.143, t - 0.115, iron);
    mould(0.127, w - 0.133, -0.069, 0.362, 0.141, 0.386, cast);
    mould(0.137, w - 0.183, 0.158, 0.277, t - 0.619, t - 0.558, ink);
    flutes(0.371, 4.863, 0.216, t - 0.179, 1.313, 25, oak, oakLight);
    B(0.391, 0.821, 0.168, 4.262, 1.207, 0.977, oak);
    B(0.318, 0.743, 0.942, 4.405, 1.217, 1.033, cream);
    B(1.157, 0.846, 1.042, 1.711, 1.024, 1.484, charcoal);
    florist(3.742, 0.935, 1.043, 7);
    for (let c of [5.693, 7.513, 9.322]) {
      drum(c, 0.847, 2.431, t - 0.121, brass);
      booth(c, 0.867, 0.172, 1.449, burgundy, oak);
    }
  }
}
export function districtBase(id, k, w, t, skin) {
  if (richmond(id, k, w, t, skin)) return true;
  if (id === 136986 && k === 0) alley(w, t, skin);
  else if (id === 140754 && k === 0) vanauley(w, t, skin);
  else if (id === 136867 && (k === 0 || k === 1)) woodsworth(w, t, skin, k);
  else return false;
  return true;
}

import { districtUnits } from './district-plan.js';
import { queenWindow } from './queen-windows.js';

// 388–402 Richmond. The end lobby is between the bistro and the
// parking return. Older west-side signage is retained where there
// was no newer evidence. The stock and room arrangements are inferred.
export function districtFront(w,h,entries){
  const top=4.283,z=3.749;
  for(const [id,l,r,x,width,d] of districtUnits){
    const [name,tint]=entries[id],a=l+.192,b=r-.192,left=x-width/2,right=x+width/2;
    if(id===0){
      district(l,r,left,right,top);
      continue;
    }
    chamber(a,b,.159,z,0,3.86,slate,cream,iron,cream);
    for(const u of [l,b])B(u,-.057,.131,u+.192,.381,top,cast);
    portal(a,b,.163,z,left,right,d,id===1?iron:tin,null,.343);
    if(queenWindow(name,l,r,left,right,z,top,a,b))continue;
    mould(l,r,-.169,.067,z,top,id===1?prussian:paint(tint));
    letters(name,(a+b)/2,-.192,z+.267,Math.min(b-a-.77,name.length*.302),.293,id>=5&&id!==7?burgundy:milk,1,.039);
    if(id===4)dental(l,r,left,right,z);
    if(id===5){
      // Ventilated service panel and suspended dry-cleaning rail.
      B(a,.064,.147,a+1.158,.338,z,limestone);
      for(let j=0;j<13;j++)B(a+.171,-.009,2.345+j*.079,a+.963,.077,2.379+j*.079,iron);
      cleaner(a,b,left,right,z);
    }else if(id===6){
      salon(a,b,left,right,z);
      for(const u of [a+1.266,b-1.267]){
        B(u-.715,2.819,.379,u+.715,3.091,2.926,oak);
        panel(u-.627,u+.627,2.809,.618,2.784,zinc);
        B(u-.831,2.129,.983,u+.831,2.832,1.109,cream);
        for(let i=0;i<4;i++)pole(u-.56+.157*i,2.356,1.109,1.313+.072*(i%3),.052,[petrol,ivory,iron,brass][i],7);
        pole(u,1.382,.164,.598,.092,iron,8);
        B(u-.322,1.103,.581,u+.322,1.692,.716,burgundy);
        B(u-.313,1.046,.684,u+.316,1.221,1.263,burgundy);
        for(const k of [-1,1])B(u+k*.292-.023,1.178,.716,u+k*.292+.023,1.629,.94,iron);
      }
    }else if(id===1){
      for(const u of [a+.183,b-.639]){
        B(u,.489,.174,u+.461,1.022,3.676,prussian);
        for(let j=0;j<6;j++)pole(u+.047+j*.069,.482,.191,3.662,.041,petrol,5);
      }
      B(a+.782,1.332,.159,left-.121,2.006,1.071,oak);
      backBar(a,b,left,right,z);
      for(const u of [a+1.132,left-.463])stool(u,.91,.155,ink);
      booth((right+b-.681)/2,1.744,.161,b-right-.787,burgundy,iron);
    }else if(id===7){
      // A separate preparation counter behind the coffee machine. Keep
      // a service aisle between counters and the east entrance clear.
      B(a+.083,3.189,.159,left-.038,3.858,1.036,redOak);
      B(a+.041,3.123,1.033,left-.017,3.859,1.129,ivory);
      B(a+.067,3.788,1.129,left-.063,3.859,3.224,burgundy);
      for(const [u,w,z] of [[a+.117,.958,2.048],[a+1.121,1.073,2.178],[a+2.241,.887,1.943]]){
        B(u,3.369,z,u+w,3.803,2.931,oak);
        B(u+.031,3.344,z+.053,u+w-.031,3.381,2.873,oakLight);
        B(u+.063,3.39,z-.044,u+w-.066,3.481,z,brassLight);
        B(u+.114,3.301,z+.126,u+.158,3.363,z+.376,brass);
      }
      for(const [u,k,m] of [[a+.381,4,milk],[a+.633,2,ivory],[a+1.243,3,milk],[a+2.535,3,redOak]]){
        for(let j=0;j<k;j++)pole(u,3.438,1.129+j*.096,1.235+j*.096,.084,m,9);
      }
      B(a+1.628,3.217,1.126,a+2.044,3.632,1.511,iron);
      pole(a+1.837,3.411,1.511,1.73,.151,zinc,9);
      pole(a+1.837,3.411,1.729,1.766,.163,tin,9);
      B(a+.148,1.339,.148,left-.116,2.236,1.094,oakLight);
      flutes(a+.164,left-.133,.231,1.061,1.317,37,oak,oakLight);
      B(a+.117,1.166,1.062,left-.075,2.289,1.161,ivory);
      B(a+.289,1.544,1.162,a+1.271,2.105,1.644,zinc);
      for(const u of [a+.48,a+.791,a+1.105])pole(u,1.455,1.313,1.56,.059,iron,7);
      for(const t of [1.191,1.478]){
        B(a+1.58,1.246,t,left-.253,1.797,t+.041,tin);
        for(let j=0;j<4;j++)pole(a+1.766+.341*j,1.498,t+.04,t+.163,.113,j%2?oak:ivory,8);
      }
      panel(a+1.563,left-.221,1.237,1.207,1.776,glass);
      for(const u of [a+.778,a+2.76])drum(u,1.907,2.448,z,brass);
    }
  }
  // Double-height gridded loft lights, recessed balconies, then two
  // continuous deck lines under the glazed crown.
  const levels=[top,7.516,10.847,13.965,17.127,20.273,23.39,26.346,29.278,31.996,h];
  for(let j=0;j<levels.length-1;j++){
    const lo=levels[j],hi=levels[j+1], inset=j<2?.117:j<6?1.343:.183;
    B(0,-.093,lo,w,2.797,lo+.175,limestone);
    panel(0,w,2.77,lo+.163,hi,slate);
    panel(0,w,inset,lo+.175,hi,glass);
    for(let k=0;k<16;k++){
      const a=w*k/16,b=w*(k+1)/16;
      if(k%2===0&&j<6)B(a-.153,-.082,lo,a+.156,inset+.091,hi,limestone);
      for(const x of [a,(a+b)/2])B(x-.038,inset-.064,lo,x+.036,inset+.042,hi,tin);
      if((j+k*2)%5===1)panel(a+.193,b-.156,inset+.193,lo+1.393,hi-.121,cream);
      if(j<2)for(const u of [.318,.658])B(a,inset-.059,lo+u*(hi-lo),b,inset,lo+u*(hi-lo)+.054,zinc);
    }
    if(j>=2&&j<8){
      const d=j<6?-.018:-1.478;
      if(j>=6)B(0,d-.044,lo,w,-.08,lo+.175,limestone);
      panel(0,w,d,lo+.21,lo+1.205,glass);
      B(0,d-.04,lo+1.204,w,d+.048,lo+1.258,tin);
      for(let i=0;i<=32;i++)B(i*w/32-.019,d-.029,lo+.174,i*w/32+.019,d+.035,lo+1.214,zinc);
    }
  }
}

// Fittings follow the photographed uses. Machines, prices, counter
// dimensions, inventory and the view past the lobby are not surveyed.
// Dry cleaning pickup. Trousers on clips, a belted dress and a
// bagged jacket share the rail. The order and garment types are inferred.
function cleanedItem(x,material,cut){
  const y=1.227;
  pole(x,y,2.078,2.302,.014,iron,5);
  const row=(z,w,r,u=x)=>[v(u-w,y-r,z),v(u+w,y-r,z),v(u+w,y+r,z),v(u-w,y+r,z)];
  const sew=(rows,m)=>{
    for(let k=1;k<rows.length;k++)for(let i=0;i<4;i++){
      const a=rows[k-1],b=rows[k],j=(i+1)%4;
      quad(a[i],a[j],b[j],b[i],m);
    }
    quad(...rows[0].slice().reverse(),m);
    quad(...rows.at(-1),m);
  };
  if(cut==='trousers'){
    rod(v(x-.167,y,2.101),v(x+.169,y,2.101),.012,oak,6);
    for(const d of [-1,1]){
      const p=x+d*.083;
      pole(x+d*.119,y,2.001,2.122,.022,tin,5);
      sew([row(.946,.071,.061,p+d*.014),row(1.405,.059,.047,p),
        row(1.809,.073,.052,p),row(1.869,.076,.047,p)],material);
      rod(v(p+d*.014,y-.061,.951),v(p,y-.047,1.405),.004,petrol,4);
      rod(v(p,y-.047,1.405),v(p,y-.053,1.858),.004,petrol,4);
      B(p-.066+d*.014,y-.071,.951,p+.066+d*.014,y+.068,.981,slate);
    }
    sew([row(1.836,.154,.053),row(2.034,.142,.041)],material);
    B(x-.151,1.17,2.008,x+.151,1.275,2.042,iron);
    return;
  }
  const dress=cut==='dress',s=dress?.151:.194,low=dress?.841:1.223;
  for(const d of [-1,1])rod(v(x,1.227,2.103),v(x+d*s,y,1.937),.018,oak,5);
  if(dress){
    for(const d of [-1,1])rod(v(x+d*.091,y,2.021),v(x+d*.125,y,1.847),.026,material,6);
    sew([row(low,.246,.121),row(1.112,.184,.111),row(1.511,.103,.074),
         row(1.71,.131,.089),row(1.866,.156,.052)],material);
    sew([row(1.477,.117,.085),row(1.534,.115,.085)],burgundy);
    B(x-.044,1.131,1.483,x+.021,1.148,1.521,brass);
    for(const u of [-.71,-.37,.35,.678]){
      rod(v(x+u*.244,y-.121,low),v(x+u*.183,y-.111,1.113),.007,cream,5);
      rod(v(x+u*.183,y-.111,1.113),v(x+u*.102,y-.074,1.509),.006,cream,5);
    }
    return;
  }
  sew([row(low,.217,.098),row(1.806,.212,.091),row(1.948,.204,.073),row(2.046,.069,.042)],material);
  for(const d of [-1,1]){
    rod(v(x+d*.161,y-.074,1.932),v(x+d*.184,y-.111,1.318),.042,material,6,.029);
    rod(v(x+d*.108,y-.093,1.918),v(x+d*.014,y-.097,1.721),.026,cream,6,.013);
  }
  B(x-.226,1.066,low-.024,x+.224,1.347,low+.033,tin);
  panel(x-.021,x+.018,1.123,low+.029,1.94,milk);
  B(x-.106,1.097,1.802,x-.024,1.172,1.914,ivory);
}
function cleaner(a,b,left,right,t){
  const rail=2.279;
  for(const x of [right+.342,b-.378]){
    pole(x,1.227,rail,t,.021,zinc,7);
    pole(x,1.227,t-.063,t,.109,tin,8);
  }
  rod(v(right+.341,1.227,rail),v(b-.377,1.227,rail),.029,zinc,7);
  for(const [u,m,len,s] of [[.622,cream,.891,.167],[1.11,petrol,1.311,.162],[1.53,cast,1.196,.153],
    [2.141,iron,1.62,.182],[2.544,ivory,1.471,.177],[3.548,rose,.968,.225]]){
    if(u===1.53||u===2.544||u===3.548){
      cleanedItem(right+u+(u===2.544?.134:0),m,u===1.53?'trousers':u===2.544?'dress':'jacket');
      continue;
    }
    const p=right+u,y=1.173;
    pole(p,1.227,2.078,2.302,.014,iron,5);
    for(const side of [-1,1]){
      const tip=p+s*side;
      rod(v(p,1.227,2.103),v(tip,1.227,1.937),.024,oak,5);
      rod(v(p+.032*side,y,2.03),v(tip,y,1.929),.071,m,6,.084);
      rod(v(tip,y,1.928),v(tip+.024*side,1.093,1.971-(u<1?.281:.62)*len),.052,m,6,.038);
      rod(v(p+.096*side,1.058,2.003),v(p,1.039,1.737),.014,slate,4);
    }
    B(p-s+.029,1.054,2.028-len,p+s-.029,1.293,1.963,m);
    panel(p-.009,p+.009,1.037,2.041-len,1.961,tin);
    for(let j=0;j<4;j++)roundel(p+.031,1.034,1.684-j*.113,.014,ivory,6);
    panel(p-.089,p-.021,1.023,1.851,1.976,milk);
  }
  // Counter behind the entrance, two porthole machines, pass-through.
  B(left-.124,2.187,.161,right+.492,2.884,1.04,petrol);
  B(left-.203,2.114,1.044,right+.549,2.951,1.144,ivory);
  B(left+.147,2.416,1.143,left+.681,2.696,1.41,iron);
  panel(left+.178,left+.652,2.398,1.223,1.379,tin);
  for(const x of [right+1.341,right+2.738]){
    B(x-.622,2.453,.16,x+.628,3.578,1.839,tin);
    for(const [i,m] of [slate,milk,ink,petrol].entries())
      roundel(x,2.43-i*.011,.894,[.495,.442,.386,.329][i],m,16);
    B(x-.557,2.398,1.457,x+.558,2.487,1.762,ivory);
    for(const dx of [-.341,-.146,.344])roundel(x+dx,2.386,1.611,.073,iron,7);
  }
  B(a+1.042,3.192,.162,left+.238,3.619,2.811,oak);
  for(let j=0;j<6;j++){
    const z=.447+j*.384;
    B(a+1.053,2.977,z,left+.188,3.241,z+.048,cast);
    for(let k=0;k<=j%3;k++)B(a+1.186,3.016,z+.049+k*.09,left+.12,3.205,z+.132+k*.09,k===1?petrol:ivory);
  }
  for(const x of [a+1.332,right+.718,b-1.362])
    B(x-.462,1.538,t-.132,x+.437,1.694,t-.089,glow);
}
function salon(a,b,left,right,t){
  // Patterned upper cafe curtains in the two lights, with a central
  // clear view onto the reception desk. Individual folds catch the sun.
  for(const [p,q] of [[a,left],[right,b]]){
    rod(v(p,.322,3.26),v(q,.322,3.26),.022,iron,7);
    for(let i=0;i<22;i++){
      const x=p+(q-p)*i/22,w=(q-p)/22,y=i%2?.363:.319;
      panel(x,x+w,y,2.591,3.243,i%2?milk:ivory);
      for(const z of [2.711,2.993]){
        const m=(i+Math.round(z*10))%3===0?prussian:petrol;
        rod(v(x+.022,y-.016,z),v(x+w-.022,y-.016,z+.119),.021,m,5);
        rod(v(x+w-.022,y-.016,z+.119),v(x+.022,y-.016,z+.224),.021,m,5);
      }
    }
  }
  const x=(left+right)/2;
  B(x-.668,2.931,.16,x+.692,3.428,1.042,rose);
  B(x-.711,2.823,1.033,x+.737,3.499,1.119,cream);
  B(x+.023,3.006,1.118,x+.137,3.113,1.384,iron);
  B(x-.137,2.987,1.246,x+.324,3.073,1.512,zinc);
  for(const p of [a+.316,b-.348]){
    for(const z of [.694,1.219,1.843,2.422]){
      B(p-.271,1.544,z,p+.267,2.114,z+.056,redOak);
      for(let j=0;j<3;j++){
        const q=p-.163+.158*j,H=z+.192+.058*j;
        pole(q,1.693,z+.056,H,.055,[sea,rose,milk][j],7);
        pole(q,1.693,H,H+.059,.032,brass,6);
      }
    }
    for(const u of [p-.254,p+.243])B(u-.029,1.553,.169,u+.027,2.108,2.637,redOak);
  }
  // A hand dryer stand on the east side and trolley on the west
  // side of the central reception aisle. Keep the original curtain.
  const c=left-.852;
  for(const y of [.903,1.356])for(const u of [c-.237,c+.237]){
    pole(u,y,.159,.271,.051,iron,7);
    pole(u,y,.238,1.308,.014,tin,6);
  }
  for(const z of [.278,.623,.939,1.278]){
    B(c-.254,.885,z,c+.254,1.376,z+.036,slate);
    B(c-.254,.854,z,c+.254,.887,z+.064,iron);
  }
  for(const z of [.314,.659])for(const dx of [-.109,.091])
    rod(v(c+dx,.904,z+.093),v(c+dx,1.313,z+.093),.091,z<.5?milk:rose,9);
  B(c-.189,1.039,1.314,c+.183,1.297,1.446,petrol);
  const u0=right+.749;
  pole(u0,1.281,.159,.219,.279,zinc,9);
  pole(u0,1.281,.21,1.886,.033,iron,7);
  rod(v(u0,1.281,1.851),v(b-1.267,1.283,1.978),.027,tin,7);
  rod(v(b-1.267,1.283,1.993),v(b-1.267,1.283,1.721),.155,rose,13,.324);
  pole(b-1.267,1.283,1.689,1.724,.326,iron,12);
  for(const u of [a+1.266,b-1.267]){
    for(const dx of [-.59,.59])B(u+dx-.035,2.752,1.171,u+dx+.038,2.8,2.603,glow);
    for(const z of [.223,.269])pole(u,1.396,z,z+.052,.324,zinc,10);
    B(u-.18,1.733,.442,u+.177,1.946,.496,iron);
    drum(u,1.831,2.863,t,cream);
  }
}
function backBar(a,b,left,right,t){
  // Rounded brass foot rail, overhung stone bar and the beer tower
  // on its drip tray. Keep the glazed leaf and service aisle clear.
  B(a+.659,1.207,1.067,left-.028,2.067,1.157,cream);
  flutes(a+.807,left-.151,.227,1.04,1.321,31,redOak,oak);
  for(const x of [a+.873,left-.198])
    rod(v(x,1.312,.361),v(x,1.044,.361),.031,brass,7);
  rod(v(a+.791,1.044,.361),v(left-.125,1.044,.361),.032,brass,8);
  const tap=a+1.874;
  B(tap-.302,1.402,1.158,tap+.293,1.84,1.189,slate);
  for(const u of [tap-.192,tap+.197])pole(u,1.601,1.189,1.588,.049,brass,8);
  rod(v(tap-.269,1.601,1.588),v(tap+.264,1.601,1.588),.068,brass,9);
  for(let j=-1;j<=1;j++){
    const x=tap+j*.161;
    rod(v(x,1.614,1.59),v(x,1.455,1.467),.022,tin,7);
    rod(v(x,1.511,1.595),v(x,1.472,1.811),.026,[ink,burgundy,oak][j+1],6,.041);
  }
  B(a+.577,3.57,.193,b-.524,3.83,3.513,burgundy);
  B(left+.133,3.411,.164,right+.136,3.631,2.821,iron);
  for(const dx of [.201,.514,.83])panel(left+dx,left+dx+.226,3.398,.314,2.64,redOak);
  for(const [j,items] of [[0,[[.19,.232,sea],[.394,.323,burgundy],[.618,.191,brass],[1.13,.384,milk],[1.426,.264,iron]]],
    [1,[[.119,.363,iron],[.374,.381,iron],[.842,.29,cream],[1.006,.273,sea],[1.267,.314,petrol],[1.521,.217,cast]]],
    [2,[[.31,.231,ivory],[.797,.254,burgundy],[1.217,.416,sea]]]]){
    const z=[1.176,1.866,2.464][j];
    B(a+.738,2.977,z,left-.13,3.327,z+.044,brass);
    B(a+.787,3.108,z-.049,left-.213,3.264,z-.012,brassLight);
    for(const [dx,h,m] of items){
      const x=a+.82+dx,y=3.117,base=z+.044;
      pole(x,y,base,base+.64*h,.068,m,7);
      rod(v(x,y,base+.64*h),v(x,y,base+.81*h),.068,m,7,.027);
      pole(x,y,base+.81*h,base+h,.027,brass,6);
      panel(x-.039,x+.041,y-.07,base+.028,base+.131,j===1?oakLight:milk);
    }
  }
  for(const x of [a+1.236,right+.401,b-.977]){
    drum(x,1.302,2.314,t,brass);
    rod(v(x,1.302,2.003),v(x,1.302,2.162),.092,brassLight,10,.137);
  }
  B(right+.163,2.476,.278,b-.619,2.771,2.755,redOak);
  panel(right+.201,b-.678,2.439,1.503,2.686,prussian);
  for(let i=0;i<5;i++)roundel(right+.639+.161*i,2.42,1.967+.203*Math.sin(i),.118,i%2?rose:brass,9);
  pole(right+.882,1.081,.167,.832,.054,iron,7);
  pole(right+.882,1.081,.813,.904,.383,oak,13);
  for(const u of [right+.697,right+.94])pole(u,1.132,.906,1.059,.065,ivory,8);
}
