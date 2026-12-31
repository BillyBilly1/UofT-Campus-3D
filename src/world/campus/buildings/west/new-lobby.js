// West colonnade. Personal recording VID_20260421_195345_025 67–74s.
// Wood fins turn down to meet a warm strip over a dark lower lining.
// The labels on the posts are too small to read, so no invented text.
import { M, rod, paint, lit, pewter, oak, brass, zinc, ink, iron, stone } from '../../spadina-link/detail.js';
const bronze = new M(0x875132, 0.0218),
  cedar = new M(0xb16b3b, 0.0218),
  wainscot = new M(0x393434, 0.0218),
  orange = new M(0xffb463, 1.19),
  pale = new M(0xbbb6aa, 0.0214),
  linoleum = new M(0x85827a, 0.0213);
export function lobbyBay(f, x, r, j) {
  const m = (x + r) * 0.5;
  f.ledge(x, r, 0.695, 0.722, 0.028, 1.258, linoleum);
  f.ledge(x, r, 0.73, 0.789, -0.075, 0.159, pewter);
  for (const u of [x + 0.132, r - 0.132])
    for (const z of [1.178, 3.63]) {
      rod(f.at(u, z, 1.828), f.at(u, z, 1.844), 0.017, zinc, 6);
    }
  if (j <= 5) {
    for (let z of [1.536, 1.957]) f.panel(x - 0.158, x + 0.158, z, z + 0.018, 1.873, iron);
    f.ledge(x - 0.153, x + 0.152, 1.544, 1.951, 1.843, 1.869, paint.white);
    for (const [z, w] of [
      [1.889, 0.214],
      [1.839, 0.162],
      [1.792, 0.215],
      [1.745, 0.143],
      [1.661, 0.229],
      [1.598, 0.176],
    ])
      f.panel(x - w / 2, x + w / 2, z, z + 0.024, 1.878, iron);
  }
  if ([1, 3, 5, 7].includes(j)) {
    f.ledge(m - 0.207, m + 0.207, 0.393, 0.623, 1.79, 1.856, zinc);
    f.panel(m - 0.165, m + 0.165, 0.461, 0.581, 1.864, ink);
    f.ledge(m - 0.172, m + 0.172, 0.433, 0.462, 1.849, 1.973, pewter);
    for (let a of [m - 0.141, m - 0.069, m + 0.002, m + 0.076, m + 0.149])
      f.ledge(a - 0.008, a + 0.008, 0.463, 0.581, 1.857, 1.885, pewter);
  }
  for (let u of [x + 0.356, r - 0.356]) f.panel(u, u + 0.013, 0.223, 0.641, 1.82, iron);
  // Walkway under the overhanging residence
  f.ledge(x, r, 4.313, 4.412, 0.152, 1.946, iron);
  f.ledge(x + 0.063, r - 0.066, 4.265, 4.326, 0.27, 0.356, pewter);
  if (j === 0 || j >= 6) {
    f.panel(x + 0.06, r - 0.05, 0.723, 4.31, -3.249, j === 0 ? pale : wainscot);
    f.ledge(x + 0.117, r - 0.094, 2.685, 2.714, -3.274, -3.123, pewter);
    f.panel(x + 0.12, r - 0.12, 2.729, 2.787, -3.118, lit.white);
    if (j === 0) {
      f.ledge(x + 0.53, m + 1.582, 0.692, 1.668, -2.52, -1.766, bronze);
      f.ledge(x + 0.423, m + 1.688, 1.647, 1.719, -2.599, -1.688, stone);
      for (let u of [x + 0.926, m + 0.618]) {
        f.ledge(u - 0.034, u + 0.034, 1.717, 1.95, -2.29, -2.224, iron);
        f.ledge(u - 0.263, u + 0.263, 1.84, 2.182, -2.273, -2.177, ink);
      }
      f.panel(x + 0.071, x + 1.448, 1.196, 2.014, -0.54, new M(0x9faca8, -8));
    } else {
      for (let u of j === 6 ? [x + 0.51, m + 0.536] : [x + 0.28, x + 1.454, m + 0.288]) {
        f.ledge(u, u + 0.988, 0.705, 1.104, -1.893, -1.104, ink);
        f.ledge(u, u + 0.988, 1.014, 1.172, -1.951, -1.069, j === 6 ? paint.maroon : paint.bronze);
        f.ledge(u, u + 0.988, 1.142, 1.619, -1.987, -1.83, j === 6 ? paint.maroon : paint.bronze);
      }
      for (let u of j === 6 ? [x + 0.592, m - 0.87, m + 0.54] : [m - 0.71]) {
        f.ledge(u, u + 1.251, 1.638, 2.42, -3.177, -3.123, pewter);
        f.panel(u + 0.056, u + 1.192, 1.701, 2.361, -3.112, j === 7 ? paint.blue : paint.ivory);
      }
    }
    return;
  }
  // Retain the documented continuous warm lining and its fins.
  // The near wall of the west lounge turns down at each end.
  if(j===1||j===5){
    const start=j===1?x+.167:r-.256;
    f.ledge(start,start+.09,.692,3.087,-2.274,-.424,cedar);
    f.ledge(start-.014,start+.104,3.069,3.133,-2.311,-.411,pewter);
    const u=j===1?r-1.638:x+.929;
    f.ledge(u,u+.068,.698,1.566,-.832,-.701,iron);
    f.ledge(u-.561,u+.644,1.537,1.619,-1.076,-.436,stone);
    f.ledge(u+.031,u+.055,2.486,4.337,-.835,-.792,pewter);
    f.ledge(u-.228,u+.272,2.379,2.572,-1.059,-.572,orange);
  }else if(j===3){
    for(const u of [x+.522,x+2.149,x+3.26])
      f.ledge(u,u+.762,1.157,1.706,-1.938,-1.823,paint.bronze);
    f.ledge(x+.39,r-.411,1.792,1.893,-2.243,-1.733,oak);
  }else{
    const u=j===2?r-1.844:x+.59;
    f.ledge(u,u+.969,.693,1.694,-1.779,-1.152,cedar);
    f.ledge(u-.043,u+1.009,1.673,1.759,-1.834,-1.107,stone);
    f.ledge(u+.08,u+.862,1.75,2.079,-1.476,-1.358,pewter);
    f.panel(u+.118,u+.814,1.808,2.026,-1.352,j===2?ink:paint.ivory);
  }
  f.panel(x, r, 0.704, 2.224, -2.224, wainscot);
  f.ledge(x, r, 2.167, 2.262, -2.35, -2.053, bronze);
  f.ledge(x, r, 2.223, 2.29, -2.059, -2.021, orange);
  f.panel(x, r, 2.259, 4.413, -2.639, bronze);
  for (let i = 0; i < 22; i++) {
    const u = x + ((0.5 + i) * (r - x)) / 22;
    f.ledge(u - 0.03, u + 0.03, 2.269, 3.7, -2.61, -2.131, cedar);
    f.ledge(u - 0.03, u + 0.03, 3.7, 4.086, -2.628, -1.753, cedar);
    f.ledge(u - 0.03, u + 0.03, 4.086, 4.376, -2.628, -0.24, cedar);
  }
  f.ledge(x, r, 4.184, 4.237, -0.469, -0.346, orange);
  for (let u of [x + 0.362, m - 0.19, r - 0.679])
    f.panel(u, u + 0.26, 1.559, 1.832, -2.191, j === 3 ? pewter : linoleum);
  if (j === 2 || j === 4) {
    const u = j === 2 ? x + 0.73 : r - 1.85;
    f.ledge(u, u + 1.252, 0.693, 2.17, -2.232, -2.13, ink);
    f.panel(u + 0.062, u + 1.19, 0.759, 2.106, -2.129, j === 2 ? paint.gray : bronze);
    f.ledge(u + 0.067, u + 0.113, 1.321, 1.783, -2.147, -2.051, pewter);
    f.panel(u + 0.329, u + 0.9, 1.695, 1.814, -2.113, paint.ivory);
  } else {
    for (let u of j === 1
      ? [x + 1.05, x + 2.62]
      : j === 3
        ? [x + 0.515, x + 2.143, x + 3.254]
        : [x + 1.28, x + 3.4]) {
      f.ledge(u, u + 0.773, 0.692, 0.821, -1.952, -1.128, iron);
      f.ledge(u + 0.041, u + 0.727, 0.821, 1.153, -1.929, -1.143, oak);
      f.ledge(u, u + 0.773, 1.123, 1.188, -1.962, -1.099, j === 3 ? paint.bronze : paint.gray);
    }
  }
}

// The April 21 walk, 77–87 s. Entry under a ribbed metal soffit, grey
// brick apron meeting the concrete sidewalk and the two white notices.
// The small type cannot be read. Only the separators/icons are depicted.
export function westDoors(f) {
  f.ledge(-0.04, 6.665, 4.296, 4.436, -0.034, 2.228, iron);
  for (let i = 0; i < 16; i++) {
    const y = 0.056 + i * 0.136;
    f.ledge(-0.029, 6.63, 4.272, 4.307, y, y + 0.119, pewter);
  }
  f.ledge(-0.011, 6.612, 4.239, 4.289, 2.201, 2.256, zinc);
  for (const x of [0.381, 2.391, 4.216, 6.142]) {
    rod(f.at(x, 4.265, 0.529), f.at(x, 4.193, 0.529), 0.097, iron, 12);
    rod(f.at(x, 4.197, 0.529), f.at(x, 4.181, 0.529), 0.067, lit.white, 10);
  }
  for (const x of [0.168, 6.409]) {
    f.ledge(x - 0.144, x + 0.151, 0.176, 4.357, -0.119, 0.451, pale);
    f.ledge(x - 0.121, x + 0.124, 1.222, 1.568, 0.448, 0.476, paint.white);
    for (const z of [1.411, 1.451, 1.507]) f.panel(x - 0.092, x + 0.092, z, z + 0.015, 0.479, iron);
    for (const u of [x - 0.058, x + 0.058]) {
      rod(f.at(u, 1.299, 0.472), f.at(u, 1.299, 0.482), 0.042, paint.red, 9);
      rod(f.at(u, 1.299, 0.481), f.at(u, 1.299, 0.485), 0.032, paint.cream, 9);
      rod(f.at(u - 0.032, 1.316, 0.484), f.at(u + 0.029, 1.278, 0.484), 0.006, paint.wine, 5);
    }
    f.ledge(x - 0.057, x + 0.084, 0.911, 1.137, 0.45, 0.499, zinc);
    rod(f.at(x, 1.059, 0.495), f.at(x, 1.059, 0.544), 0.037, iron, 10);
  }
  // Door stickers and a view to the inner vestibule through the leaves.
  for (const [x, z, w, h, m] of [
    [2.134, 1.384, 0.312, 0.318, pewter],
    [4.854, 1.625, 0.226, 0.257, paint.white],
  ]) {
    f.panel(x - w / 2, x + w / 2, z - h / 2, z + h / 2, -0.079, m);
    for (let j = 0; j < 4; j++)
      f.panel(
        x - 0.084,
        x + 0.087,
        z - 0.066 + j * 0.037,
        z - 0.056 + j * 0.037,
        -0.075,
        j === 3 ? paint.indigo : iron,
      );
  }
  for (const [x, z] of [
    [4.159, 1.441],
    [1.715, 1.38],
  ])
    rod(f.at(x, z, -0.081), f.at(x, z, -0.068), 0.083, paint.red, 12);
  for (let x of [1.28, 2.311, 3.341, 4.39, 5.408]) {
    f.ledge(x - 0.043, x + 0.057, 0.181, 2.708, -2.36, -2.194, zinc);
    if (x < 5.4) {
      f.panel(x + 0.052, x + 0.981, 0.194, 2.693, -2.265, new M(0x71828b, -7));
      f.ledge(x + 0.05, x + 0.992, 1.06, 1.134, -2.292, -2.173, pewter);
    }
  }
  f.ledge(1.226, 5.488, 2.687, 2.819, -2.39, -2.113, iron);
  f.ledge(1.215, 5.481, 0.191, 0.214, -1.648, 0.122, iron);
  for (let u = 1.26; u < 5.47; u += 0.09) f.ledge(u, u + 0.018, 0.207, 0.22, -1.632, 0.093, zinc);
  // Extend both dark strips all the way out to the sidewalk.
  f.ledge(-0.826, 6.472, 0.125, 0.174, 5.021, 7.902, pale);
  f.ledge(-0.23, 6.692, 0.168, 0.194, -0.132, 2.298, linoleum);
  for (let u of [-0.057, 5.734]) {
    for (let j = 0; j < 20; j++) {
      const d = 2.297 + j * 0.279;
      f.ledge(u, u + 0.237, 0.166, 0.194, d, d + 0.272, wainscot);
      f.ledge(u + 0.248, u + 0.491, 0.166, 0.194, d, d + 0.272, iron);
    }
  }
  for (let d of [2.453, 4.427, 6.263]) f.ledge(0.47, 5.781, 0.177, 0.189, d, d + 0.013, iron);
}

// Roll shades are independent of the actual handedness table in new-college.
// Seven rows of 19 rooms, four dashes mark the open notch. Shade positions,
// wall colour and furnishing are estimates. No spurious new openings.
const drops = [
  '0806543024866666657',
  '3848409776122351065',
  '8765442210675630687',
  '2152----14300068155',
  '7958----26472856271',
  '4141----53042062248',
  '6520----65100217436',
];
const drape = [0xb6b2a2, 0x8c9696, 0x969392, 0x949993].map((c) => new M(c, 0.21));
export function casements(f, a, b, z, h, i, j, hand) {
  const stop = h - (h - z - 0.179) * Number(drops[j][i]) * 0.101;
  // Return desks on the upper floors. Keep the existing survey of
  // blind drops and the gaps behind the white frame.
  if(j>=3&&stop>z+.453&&b-a>.871){
    const x=hand?a+.091:b-.781;
    f.ledge(x,x+.64,z+.087,z+.128,-1.113,-.551,oak);
    for(const k of [x+.029,x+.563])f.ledge(k,k+.039,z,z+.094,-1.089,-.579,ink);
    if(i===2||i===7||i===9||i===13){
      f.ledge(x+.217,x+.316,z+.128,z+.256,-.928,-.855,iron);
      f.ledge(x+.028,x+.53,z+.251,z+.505,-.963,-.882,ink);
      f.panel(x+.052,x+.503,z+.274,z+.478,-.879,paint.indigo);
    }else if(i<6||i>=12){
      for(let k=0;k<3;k++){
        const q=x+.044+.139*k;
        f.ledge(q,q+.119,z+.13,z+.423+.036*k,-.924,-.643,k===2?pale:cedar);
      }
    }
  }
  if (stop < h - 0.011) {
    f.panel(a + 0.047, b - 0.048, stop, h, -0.431, drape[j < 2 ? (i < 11 ? 0 : 1) : i < 8 ? 2 : 3]);
    f.panel(a + 0.047, b - 0.048, stop - 0.029, stop, -0.418, zinc);
    if (stop < z + 0.86 && j < 3)
      for (let t = stop + 0.051; t < h - 0.021; t += 0.074)
        f.panel(a + 0.053, b - 0.057, t, t + 0.012, -0.421, pewter);
  }
  if (j >= 3 || stop < z + 0.28) return;
  const x = hand ? a + 0.138 : b - 1.097;
  f.ledge(x, x + 0.926, z + 0.143, z + 0.194, -1.173, -0.617, bronze);
  if ((j === 0 && [3, 5, 9, 14].includes(i)) || (j === 2 && [8, 11].includes(i))) {
    f.ledge(x + 0.503, x + 0.552, z + 0.18, z + 0.423, -1.04, -0.911, iron);
    f.ledge(x + 0.207, x + 0.829, z + 0.272, z + 0.669, -1.088, -1.021, ink);
  } else if (i < 4 || i > 14) {
    f.ledge(x + 0.123, x + 0.364, z + 0.194, z + 0.47, -0.934, -0.72, cedar);
    f.ledge(x + 0.382, x + 0.519, z + 0.194, z + 0.503, -0.948, -0.709, paint.indigo);
  }
}
