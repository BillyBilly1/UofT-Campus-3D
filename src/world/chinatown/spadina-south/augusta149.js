// 149 Augusta, a single HCD parcel with secondary numbers 151/153.
// The two business names are matched to the city licence addresses,
// not a fabricated third street tenancy. The bay widths, sign artwork,
// salon furnishings and the position of the upstairs directory are inferred.
import { v, B, panel, pole, rod, letters, iron, slate, cream, tin, daylight, zinc } from './kit.js';
import { paint, brass, black, milk, redOak, scupper, limestone } from './joinery.js';
import { display, pass, light, white, night, soot, stucco } from './market-row-detail.js';
const blush = paint(0xd8a998),
  wine = paint(0x903947),
  deep = paint(0x215042),
  stone = paint(0xbda393, 0.0214),
  sand = paint(0xa76a4d, 0.0215),
  golden = paint(0xe5c584),
  grid = paint(0x434244, 0.31);

function manicure() {
  // Window station and two chairs. The lamp rods, sample fans and rows of
  // polish are geometric pieces behind the pane, not a picture on it.
  B(5.624, 1.051, 0.397, 8.192, 1.79, 0.821, stone);
  B(5.559, 0.897, 0.815, 8.247, 1.853, 0.897, milk);
  for (const x of [6.197, 7.57]) {
    B(x - 0.246, 1.881, 0.493, x + 0.246, 2.316, 0.591, wine);
    B(x - 0.259, 2.223, 0.521, x + 0.259, 2.342, 1.21, blush);
    for (const s of [-1, 1]) B(x + s * 0.205 - 0.027, 1.932, 0.139, x + s * 0.205 + 0.027, 1.988, 0.533, black);
    const y=x<7?1.054:1.241;
    B(x-.239,y-.021,.897,x+.246,y+.336,.957,brass);
    B(x-.225,y,.956,x+.228,y+.318,1.043,x<7?blush:wine);
    const l = x - 0.418;
    pole(l, 1.423, 0.894, 0.933, 0.118, cream, 9);
    rod(v(l, 1.423, 0.937), v(l - 0.069, 1.344, 1.431), 0.018, brass, 6);
    rod(v(l - 0.069, 1.344, 1.431), v(x + 0.021, 1.236, 1.52), 0.017, brass, 6);
    B(x - 0.099, 1.161, 1.453, x + 0.169, 1.296, 1.532, milk);
    B(x - 0.071, 1.172, 1.434, x + 0.139, 1.263, 1.456, daylight);
  }
  B(5.666,2.522,.388,8.116,2.748,2.257,stone);
  B(6.433,2.243,1.262,7.043,2.548,2.161,brass);
  panel(6.472,7.003,2.237,1.303,2.124,tin);
  for (let j = 0; j < 3; j++) {
    const z = 1.317 + j * 0.247, y=2.023+j*.134;
    for(const [l,r] of [[5.689,6.451],[7.028,8.05]]) B(l,y,z,r,2.541,z+.043,brass);
    for (let k = 0; k < 15; k++) {
      if(k>=4 && k<=8)continue;
      const x = 5.803 + 0.148 * k;
      const colours = [blush, wine, milk, deep, cream, slate, golden];
      const top=z+.114+.013*((k+2*j)%3);
      B(x-.034,y+.027,z+.042,x+.032,y+.127,top,colours[(k+j)%7]);
      pole(x,y+.077,top,top+.068,.023,black,5);
    }
  }
  B(5.433, 0.472, 0.571, 5.969, 0.548, 1.591, redOak);
  panel(5.467, 5.912, 0.458, 0.621, 1.546, white);
  for (let k = 0; k < 5; k++) panel(5.516, 5.857, 0.453, 1.072 - k * 0.076, 1.091 - k * 0.076, wine);
  letters('DY', 5.69, 0.451, 1.321, 0.289, 0.159, wine, 2);
  B(5.194, -0.17, 2.747, 10.394, 0.043, 3.449, white);
  letters('DY', 6.075, -0.204, 3.124, 0.957, 0.39, wine, 2, 0.028);
  letters('NAIL STUDIO', 8.39, -0.207, 3.094, 3.116, 0.244, iron, 1, 0.016);
  for (const s of [5.326, 10.251]) B(s - 0.033, -0.188, 2.834, s + 0.035, -0.169, 3.348, brass);
}
function greenCounter() {
  // Tinted lower privacy screens with a clear clerestory and a room
  // behind. Keep the counter joints visible through the open upper gap.
  B(0.337, 1.412, 0.416, 3.317, 2.012, 1.034, redOak);
  B(0.281, 1.338, 1.031, 3.351, 2.109, 1.138, stone);
  // Partial privacy screens. Keep packaging unmarked.
  B(.212,2.349,.48,3.287,2.436,2.353,deep);
  for(const x of [.224,1.478,3.24]) B(x,2.15,.48,x+.046,2.392,2.391,redOak);
  for(const [a,b,z] of [[.227,1.51,1.278],[.227,1.51,1.841],[1.494,3.246,1.547],[1.494,3.246,2.056]]) {
    B(a,2.136,z,b,2.389,z+.048,stone);
    for(let j=0;j<4;j++) B(a+.091+j*.221,2.176,z+.048,a+.26+j*.221,2.337,z+.197+.047*((j+2)%3),[sand,cream,deep,stone][j]);
  }
  B(.19,.847,.476,.697,1.437,1.084,redOak);
  B(.163,.817,1.084,.713,1.337,1.139,stone);
  B(.317,.985,1.139,.644,1.217,1.372,black);
  panel(.346,.61,.98,1.25,1.343,tin);
  for (const x of [0.488, 1.672, 2.883]) {
    B(x - 0.034, 1.33, 1.141, x + 0.034, 1.387, 1.401, brass);
    B(x - 0.144, 1.301, 1.313, x + 0.141, 1.396, 1.49, black);
    panel(x - 0.103, x + 0.097, 1.297, 1.355, 1.456, cream);
  }
  for (const x of [0.887, 2.443]) {
    pole(x, 1.939, 1.828, 2.798, 0.012, iron, 5);
    rod(v(x, 1.939, 1.718), v(x, 1.939, 1.942), 0.195, brass, 8, 0.051);
    pole(x, 1.939, 1.703, 1.717, 0.14, daylight, 9);
  }
  for (let j = 0; j < 3; j++) {
    const a = 0.197 + j * 1.113;
    panel(a, a + 1.012, 0.183, 0.577, 1.192, deep);
    panel(a + 0.031, a + 0.971, 0.178, 1.128, 1.153, golden);
  }
  B(0.066, -0.109, 2.794, 5.163, 0.044, 3.473, deep);
  B(0.101, -0.144, 3.394, 5.111, -0.089, 3.443, brass);
  letters('TURTLE ISLAND CO.', 2.571, -0.146, 3.12, 4.466, 0.233, golden, 0, 0.024);
  for (const x of [0.39, 2.488, 4.738]) {
    rod(v(x, -0.054, 3.689), v(x, -0.458, 3.782), 0.019, ink, 6);
    rod(v(x, -0.458, 3.782), v(x, -0.472, 3.683), 0.047, deep, 7, 0.13);
    pole(x, -0.472, 3.669, 3.686, 0.114, daylight, 8);
  }
}
const ink = paint(0x222324, 0.22);
export function augusta149(w, h, i) {
  if (i === 15) {
    display(0, 3.421, 2.812, 0.476, brass, deep, 3, 2.283, 2.436, stucco);
    pass(3.421, 5.181, 0, 2.841, '151', deep, iron, 2.638);
    greenCounter();
    display(5.181, 8.593, 2.776, 0.388, cream, stone, 2, 2.324, 2.769, blush);
    pass(8.593, w, 0, 2.836, '149', stone, milk, 2.638);
    manicure();
    B(5.084, -0.089, 0.14, 5.257, 0.079, 3.495, sand);
    panel(0, w, 0, 2.749, 3.795, sand);
    for (const [a, b, frame, fit, n] of [
      [0, 3.221, iron, 'office', 2],
      [3.221, 5.148, iron, 'shade', 1],
      [5.148, 8.467, cream, 'warm', 3],
      [8.467, w, cream, 'shade', 1],
    ])
      light(a, b, 3.786, h, 4.286, 6.107, sand, frame, fit, 0, n, n === 1 ? 0.228 : 0.145);
    B(-0.047, -0.128, 3.631, w + 0.044, 0.073, 3.766, limestone);
    B(-0.014, -0.133, h - 0.224, w + 0.049, 0.117, h - 0.119, soot);
    B(-0.031, -0.181, h - 0.114, w + 0.062, 0.107, h + 0.063, tin);
    scupper(5.133, -0.129, h, zinc);
    return true;
  }
  if (i === 14) {
    // The northern chamfer belongs to this lot. A small directory marks
    // the secondary address, not a third shop with an invented tenant.
    panel(0, w, 0, 0, 3.739, sand);
    B(0.417, -0.089, 0.327, w - 0.441, 0.033, 2.518, stone);
    B(0.521, -0.13, 0.461, w - 0.553, -0.078, 2.396, iron);
    panel(0.583, w - 0.614, -0.135, 0.524, 2.326, night);
    letters('153', w * 0.5, -0.167, 2.003, 1.019, 0.278, cream, 1, 0.017);
    for (const x of [1.393, 2.167])
      for (let j = 0; j < 3; j++) {
        const z = 0.792 + j * 0.282;
        B(x - 0.313, -0.212, z, x + 0.312, -0.131, z + 0.245, zinc);
        panel(x - 0.205, x + 0.204, -0.216, z + 0.154, z + 0.184, black);
        B(x - 0.047, -0.241, z + 0.056, x + 0.047, -0.211, z + 0.099, brass);
      }
    light(0, w, 3.739, h, 4.261, 6.138, sand, cream, 'shade', 0.133, 2, 0.197);
    B(-0.011, -0.152, h - 0.173, w + 0.052, 0.077, h + 0.043, soot);
    return true;
  }
  if (i === 16) {
    panel(0, w, 0, 0, 3.781, sand);
    B(0.204, -0.062, 0.176, w - 0.198, 0.034, 0.409, stone);
    for (const x of [1.112, 1.831, 2.56]) {
      B(x - 0.29, -0.131, 1.192, x + 0.292, 0.023, 1.842, slate);
      for (let j = 0; j < 8; j++) panel(x - 0.276, x + 0.273, -0.138, 1.236 + 0.068 * j, 1.272 + 0.068 * j, tin);
    }
    light(0, w, 3.781, h, 4.467, 5.882, sand, iron, 'shade', 0, 2, 0.167);
    return true;
  }
  return false;
}
