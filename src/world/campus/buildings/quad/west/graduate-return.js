// Harbord, the stair and service core behind Graduate House. The inset on
// the north side of 138813 is in the measured uppermost ring. It is NOT
// a street doorway. The 20.4 m and 27.9 m bases step at the party wall.
import {
  B,
  M,
  rod,
  v,
  span,
  panel,
  lights,
  line,
  oak,
  ink,
  iron,
  paint,
  lit,
  pewter,
  zinc,
  stone,
  glass,
  brass,
  lead,
} from '../../../spadina-link/detail.js';
import { lid } from '../../robarts/cast.js';

const floor = new M(0x897764, 0.0218),
  concrete = new M(0x918983, 0.0214),
  slate = new M(0x4e4e54, 0.329),
  finish = new M(0x797b80, 0.352),
  liner = new M(0xcfc1aa, 0.0212),
  wash = new M(0x627c86, 0.372),
  honey = new M(0xb4834f, 0.0218),
  felt = new M(0x26664a, 0.193);

function floorEdge(ring, z, h, m, edge) {
  for (const [i, pt] of ring.entries()) {
    span(ring[(i + 1) % ring.length], pt, (w) => {
      B(0, 0.012, z, w, 0.223, h, m);
      B(-0.016, -0.084, h - 0.131, w + 0.017, 0.294, h + 0.011, finish);
      edge(w, i);
    });
  }
  lid(ring, h + 0.011, concrete);
}

export function roofStep() {
  const stair = [
    [190.58, 231.41],
    [190.36, 229.28],
    [196.44, 229.27],
    [196.44, 224.98],
    [189.92, 225.67],
    [189.74, 223.96],
    [183.82, 224.59],
    [184.6, 232.05],
  ];
  const service = [
    [189.92, 225.67],
    [196.44, 224.98],
    [196.44, 230.98],
    [204.37, 230.97],
    [204.36, 222.42],
    [189.74, 223.96],
  ];
  // Low curb, service hatch and discharge cowl above the upper core.
  B(197.296,227.167,31.081,198.473,228.802,31.193,slate);
  B(197.229,227.097,31.191,198.531,228.871,31.253,zinc);
  for(const y of [227.341,228.357])B(198.49,y,31.221,198.604,y+.203,31.282,iron);
  B(201.895,224.102,31.103,203.237,225.212,31.323,slate);
  for(let j=0;j<5;j++)B(201.937,224.167,31.301+j*.069,203.183,225.164,31.338+j*.069,finish);
  B(201.821,224.047,31.611,203.292,225.31,31.746,zinc);
  floorEdge(stair, 20.35, 27.9, slate, (w, i) => {
    if (i === 2 || i === 3 || i === 4) return;
    for (let u = 0.133; u < w; u += 1.327) B(u, -0.046, 20.38, u + 0.021, 0.029, 27.87, iron);
    for (const z of [21.94, 24.165, 26.013]) B(0, -0.116, z, w, 0.082, z + 0.089, finish);
    if (i === 7 || i === 5) {
      B(0.884, -0.074, 22.413, w - 0.77, 0.018, 23.657, ink);
      for (let k = 0; k < 9; k++)
        B(0.933, -0.177, 22.436 + k * 0.135, w - 0.819, -0.058, 22.489 + k * 0.135, finish);
    }
  });
  floorEdge(service, 27.884, 31.1, finish, (w, i) => {
    for (let u = 0.125; u < w; u += 0.95) B(u, -0.031, 27.891, u + 0.017, 0.018, 31.017, slate);
    // Keep the south intake. A maintenance opening belongs on the
    // separate west return over the lower roof, never down on Harbord.
    // Door hardware and vent subdivision are inferred.
    if(i===1){
      B(1.048,-.101,27.91,2.447,.028,30.356,iron);
      B(1.134,-.134,27.944,2.355,-.096,30.267,finish);
      B(1.117,-.294,27.887,2.362,-.112,27.974,zinc);
      B(.996,-.329,30.321,2.501,.027,30.409,zinc);
      B(1.238,-.182,28.962,1.321,-.123,29.232,iron);
      B(1.237,-.208,29.086,1.439,-.167,29.128,brass);
      B(1.257,-.152,28.164,2.21,-.119,28.829,ink);
      for(let k=0;k<8;k++)B(1.28,-.191,28.191+k*.079,2.19,-.136,28.223+k*.079,zinc);
      for(const z of [28.208,29.416,29.964])B(2.313,-.16,z,2.388,-.092,z+.123,lead);
      B(1.535,-.162,29.512,1.917,-.124,29.678,liner);
      B(3.019,-.081,28.11,4.056,.02,29.184,slate);
      for(let x=3.101;x<4.031;x+=.184)B(x,-.155,28.209,x+.059,-.042,29.078,zinc);
    }
    if(i===2){
      B(.776,-.12,28.623,4.216,.037,30.158,iron);
      for(let j=0;j<11;j++)B(.856,-.208,28.709+j*.12,4.143,-.086,28.752+j*.12,finish);
      B(2.453,-.229,28.683,2.528,-.1,30.106,zinc);
      rod(v(5.448,-.168,27.937),v(5.448,-.168,30.821),.059,slate,8);
      rod(v(5.448,-.168,30.821),v(6.627,-.168,30.821),.059,slate,8);
      B(6.507,-.203,30.427,6.968,.052,30.881,iron);
    }
    if (i !== 4) return;
    for (let x of [2.964, 9.682, 12.417]) {
      B(x - 1.18, -0.188, 28.651, x + 1.18, 0.036, 30.351, slate);
      B(x - 1.12, -0.194, 28.729, x + 1.12, -0.167, 30.253, ink);
      for (let j = 0; j < 13; j++)
        B(x - 1.12, -0.273, 28.75 + j * 0.119, x + 1.127, -0.182, 28.789 + j * 0.119, finish);
      B(x - 0.013, -0.279, 28.736, x + 0.013, -0.148, 30.254, finish);
    }
  });
}

// The south volume (138806,138807) is closed to the player. Back the
// existing deep reveals with real rooms and keep the court itself clear.
// Inferred arrangement of amenities listed by Graduate House.
export function commonRoom() {
  B(171.189, 224.715, 0.092, 196.445, 237.905, 0.213, floor);
  B(177.569, 222.06, 0.089, 196.444, 224.774, 0.219, concrete);
  B(196.44, 222.07, 0.122, 209.99, 237.89, 0.216, concrete);
  B(171.122, 222.065, 3.631, 209.95, 237.926, 3.814, liner);
  for (let z of [7.061, 10.349, 13.676, 17.006]) {
    B(171.122, 224.065, z, 209.48, 236.139, z + 0.171, concrete);
  }
  B(177.71, 225.167, 0.178, 177.91, 235.809, 3.684, liner);
  B(196.241, 222.043, 0.213, 196.446, 226.101, 3.631, slate);
  B(196.241, 228.205, 0.213, 196.446, 236.013, 3.631, liner);
  B(196.241, 226.098, 2.68, 196.446, 228.218, 3.631, liner);
  B(196.389, 226.133, 0.214, 196.411, 228.213, 2.675, glass);
  B(196.301, 227.114, 0.237, 196.444, 227.179, 2.681, iron);
  B(201.943, 223.257, 0.213, 202.017, 236.901, 3.641, concrete);
  B(190.77, 222.019, 0.213, 190.946, 225.584, 3.631, slate);
  B(177.741, 224.954, 0.203, 190.95, 225.168, 3.63, liner);
  B(178.037, 225.15, 0.215, 190.695, 225.252, 1.161, honey);
  for (const x of [178.147, 182.038, 186.051, 190.698, 194.959]) {
    for (const y of [225.893, 234.716]) {
      B(x - 0.149, y - 0.134, 0.215, x + 0.149, y + 0.134, 3.64, concrete);
      B(x - 0.161, y - 0.143, 0.216, x + 0.161, y + 0.143, 0.327, slate);
    }
  }
  for (let x = 178.434; x < 196; x += 1.241) B(x, 225.161, 0.214, x + 0.021, 236.047, 0.217, lead);
  for (const y of [226.684, 232.767, 235.138]) {
    B(178.014, y, 3.471, 196.267, y + 0.091, 3.651, iron);
    for (const x of [179.629, 184.171, 191.418, 193.704])
      B(x, y - 0.07, 3.452, x + 1.197, y + 0.188, 3.491, lit.white);
  }
  // Wall runs around the stairs and the low lounge facing the courtyard.
  span([190.739, 225.31], [178.114, 225.31], (w) => {
    B(0.191, -0.02, 0.369, 4.362, 0.018, 2.913, slate);
    for (let j = 0; j < 6; j++) {
      const z = 0.374 + j * 0.423;
      B(0.242, -0.273, z, 4.308, 0, z + 0.048, honey);
      for (let x of [0.273, 1.066, 2.037, 2.973, 3.784]) {
        const m = j === 1 || x === 2.037 ? wash : j === 2 || x === 1.066 ? honey : paint.maroon;
        B(x, -0.221, z + 0.051, x + 0.196, -0.043, z + 0.321, m);
        for (const d of [0.066, 0.138]) panel(x + d, x + d + 0.01, -0.224, z + 0.054, z + 0.319, iron);
      }
    }
    B(4.918, -0.122, 1.34, 7.039, 0, 2.64, oak);
    panel(4.993, 6.974, -0.125, 1.409, 2.563, paint.indigo);
    line('GRADUATE HOUSE', 5.972, -0.131, 2.303, 1.698, 0.153, paint.white);
    for (const x of [5.108, 5.79, 6.33]) {
      panel(x, x + 0.407, -0.132, 1.536, 2.058, paint.cream);
      for (let j = 0; j < 6; j++)
        panel(x + 0.039, x + 0.358, -0.134, 1.594 + j * 0.067, 1.618 + j * 0.067, slate);
    }
    B(7.617, -0.331, 0.293, w - 0.237, 0.045, 2.791, slate);
    B(7.733, -0.391, 0.71, w - 0.36, -0.318, 2.169, iron);
    panel(7.858, w - 0.486, -0.394, 0.789, 2.096, ink);
  });
  // Pool table, pendant and deep leather seats.
  B(181.562, 229.311, 0.823, 184.75, 231.118, 1.026, oak);
  B(181.707, 229.456, 1.026, 184.594, 230.979, 1.041, felt);
  for (const x of [181.714, 183.171, 184.591])
    for (const y of [229.466, 230.967]) {
      rod(v(x, y, 1.031), v(x, y, 1.058), 0.102, ink, 10);
      if (x !== 183.171) B(x - 0.095, y - 0.091, 0.215, x + 0.094, y + 0.089, 0.832, oak);
    }
  for (const x of [182.24, 184.081]) rod(v(x, 230.216, 2.405), v(x, 230.216, 3.61), 0.021, lead, 6);
  B(181.944, 229.915, 2.348, 184.395, 230.55, 2.641, paint.spruce);
  B(182.028, 230.008, 2.317, 184.325, 230.46, 2.355, lit.white);
  for (const x of [179.283, 187.276, 191.257]) {
    const y = x === 179.283 ? 231.854 : 233.356;
    B(x, y, 0.228, x + 2.758, y + 0.862, 0.671, slate);
    B(x, y + 0.724, 0.551, x + 2.758, y + 0.882, 1.218, wash);
    for (let i = 0; i < 3; i++) {
      const u = x + 0.052 + i * 0.892;
      B(u, y - 0.016, 0.663, u + 0.853, y + 0.749, 0.783, wash);
      B(u, y + 0.559, 0.783, u + 0.854, y + 0.721, 1.301, wash);
    }
    for (const q of [x - 0.062, x + 2.686]) B(q, y, 0.223, q + 0.136, y + 0.863, 0.901, slate);
    B(x + 0.35, y - 1.11, 0.656, x + 2.404, y - 0.541, 0.719, honey);
    for (const q of [x + 0.432, x + 2.292]) B(q, y - 1.07, 0.221, q + 0.052, y - 0.603, 0.674, iron);
  }
}
