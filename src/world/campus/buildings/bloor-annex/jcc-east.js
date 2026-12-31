// The actual narrow bays repeat. Match the 22 April walk at 470 and 481 s
// instead of varying the stone fins. At 535 and 545 s The Infinite Bean
// and the community campaign are readable above the north window.
// Room fixtures and lighting are inferred, no promotional portrait.
import {
  B,
  M,
  v,
  rod,
  panel,
  glazing,
  iron,
  oak,
  lead,
  pewter,
  zinc,
  cream,
  paint,
  line,
  lit,
  quad,
} from '../../spadina-link/detail.js';
const dark = new M(0x263239, 0.326),
  steel = new M(0x889497, 0.451),
  tile = new M(0xa8adb0, 0.0216),
  stone = new M(0xd3c9b9, 0.0216),
  blue = new M(0x285778, 0.28),
  night = new M(0x253a46, 0.37915),
  teal = new M(0x407682, 0.344);
function clerestory(a, b, z) {
  B(a, -0.128, z - 0.169, b, 0.143, z + 0.112, steel);
  B(a, -0.03, z, b, 2.826, z + 0.151, dark);
  panel(a, b, 2.8, z, 10.441, night);
  panel(a, b, 0.067, z + 0.107, 10.405, glazing(-8));
  for (let j = 0; j < Math.ceil((b - a) / 1.85); j++) {
    const x = a + ((b - a) * j) / Math.ceil((b - a) / 1.85);
    B(x - 0.028, -0.092, z + 0.09, x + 0.038, 0.116, 10.412, iron);
  }
  for (let t = 9.978; t > z + 0.177; t -= 0.489) B(a, -0.141, t, b, 0.104, t + 0.049, steel);
  B(a, -0.17, 10.243, b, 0.24, 10.436, dark);
}
function southPier() {
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 8; j++) {
      const a = i * 1.13,
        z = 0.205 + j * 0.853;
      B(a, -0.072, z, a + 1.128, 0.394, z + 0.848, stone);
    }
  B(0.012, -0.123, 0.073, 3.391, 0.401, 0.348, tile);
  // Raised lettering and the concentric arcs of the masonry sign.
  for (const [off, r, col] of [
    [0, 0.439, blue],
    [0, 0.326, blue],
    [0, 0.226, dark],
    [Math.PI, 0.454, dark],
    [Math.PI, 0.351, dark],
  ]) {
    const at = (a) => v(0.812 + r * Math.cos(a + off), -0.137, 4.338 + r * Math.sin(a + off));
    for (let k = 0; k < 12; k++) rod(at(0.063 + k * 0.246), at(0.063 + (k + 1) * 0.246), 0.024, col, 5);
  }
  line('Miles Nadal JCC', 2.308, -0.113, 4.466, 2.006, 0.231, paint.indigo, 1, 0.015);
  line('JEWISH COMMUNITY CENTRE', 2.272, -0.105, 4.226, 1.911, 0.081, iron);
  for (let j = 0; j < 2; j++) {
    const a = 0.353 + j * 0.546;
    B(a, -0.091, 0.639, a + 0.497, -0.05, 1.328, cream);
    panel(a + 0.044, a + 0.453, -0.098, 1.136, 1.259, blue);
    for (let i = 0; i < 4; i++) panel(a + 0.078, a + 0.418, -0.101, 0.758 + i * 0.071, 0.772 + i * 0.071, lead);
  }
}
export function southWindows(cut) {
  southPier();
  // Stone side wall, 14 narrow slots then a wider return at the canopy.
  const start = 3.39,
    dx = (cut - start) / 14;
  const base = 0.252,
    top = 7.039,
    depth = 4.223;
  clerestory(0, cut, top);
  for (const x of [0, cut - 0.122]) B(x, 0.183, base, x + 0.149, depth + 0.077, 10.421, lead);
  B(start, 0.09, 0.128, cut, depth, 0.296, tile);
  B(start, 0.013, 6.877, cut, depth, 7.051, dark);
  panel(start, cut, depth, base, top, night);
  // The upper landing is visible behind, not across the fronts of the
  // stone fins. Continue its handrail beside the run of stairs.
  B(start, 0.697, 3.516, cut, 4.276, 3.667, teal);
  B(start, 0.674, 3.634, cut, 0.787, 3.689, zinc);
  for (let u = start + 0.51; u < cut; u += 1.281) B(u, 0.789, 3.667, u + 0.035, 0.867, 4.669, pewter);
  B(start, 0.762, 4.667, cut, 0.891, 4.732, oak);
  panel(start, cut, 0.834, 3.711, 4.654, glazing(-8));
  // Separate the lower lobby floor from the accessible incline. Replace
  // the former raised strip that ran through the worktop bases.
  B(start, 1.21, 0.197, cut, 4.116, 0.33, tile);
  const s = 20.636;
  for (let i = 0; i < 19; i++) {
    const x = s + 0.315 * i,
      z = 0.321 + i * 0.176;
    B(x, 1.753, 0.287, x + 0.317, 3.871, z + 0.154, tile);
    B(x - 0.019, 1.704, z + 0.122, x + 0.311, 3.883, z + 0.175, oak);
    if (i % 2 === 0) rod(v(x, 1.633, z + 0.07), v(x, 1.633, z + 1.242), 0.022, steel, 6);
  }
  rod(v(s, 1.623, 1.556), v(s + 5.73, 1.623, 4.766), 0.039, pewter, 8);
  for (const x of [6.41, 10.378, 15.794, 18.632]) {
    B(x - 0.873, 3.116, 0.327, x + 0.961, 3.481, 1.111, oak);
    B(x - 0.91, 3.056, 1.1, x + 1.006, 3.516, 1.163, pewter);
    B(x - 0.609, 3.941, 1.512, x + 0.607, 4.019, 2.872, cream);
    panel(x - 0.554, x + 0.557, 3.932, 1.596, 2.801, x > 11 ? teal : blue);
    for (let j = 0; j < 7; j++) panel(x - 0.44, x + 0.365, 3.926, 1.727 + j * 0.109, 1.747 + j * 0.109, cream);
  }
  for (let z of [3.368, 6.738]) {
    for (let x of [4.551, 8.419, 12.614, 18.84, 21.433, 26.883])
      B(x, 2.187, z, x + 1.419, 2.39, z + 0.062, lit.white);
  }
  for (let i = 0; i < 14; i++) {
    const l = start + i * dx,
      r = l + dx * 0.567,
      a = r + 0.011,
      b = l + dx;
    B(l, -0.061, 0.173, r, 0.203, 0.419, steel);
    B(a - 0.016, -0.061, 0.194, b, 0.41, 0.424, tile);
    B(a, 0.049, 0.421, b, 0.487, 6.941, tile);
    for (let j = 0; j < 7; j++) {
      const z = 0.419 + j * 0.934;
      B(a, -0.077, z, b, 0.118, z + 0.925, stone);
      if (j === 1 || j === 5) B(a + 0.047, -0.082, z + 0.276, a + 0.073, -0.076, z + 0.305, steel);
    }
    for (const u of [l, r - 0.034]) B(u - 0.014, -0.045, 0.373, u + 0.038, 0.137, 6.948, steel);
    panel(l, r, 0.113, 0.361, 6.949, glazing(-7));
    // Return the rear counter wings only outside the stair run.
    // The front edge of the accessible incline remains uninterrupted.
    B(l+.046,.161,.393,r-.05,.356,.459,pewter);
    if(i===0||i===3||i===5||i===7){
      const q=i===5?l+.041:r-.129;
      B(q,2.431,.332,q+.084,4.116,3.512,steel);
      B(q-.036,2.404,1.164,q+.117,4.119,1.256,oak);
      B(q-.031,2.402,2.835,q+.123,4.113,2.928,cream);
    }
    if(i===2||i===3||i===9){
      const top=i===2?1.982:i===3?2.178:1.516;
      for(let h=.611;h<top-.224;h+=.331){
        B(l+.124,1.747,h,r-.132,1.799,h+.269,i===3?steel:tile);
        B(l+.204,1.697,h+.111,r-.221,1.768,h+.146,lead);
      }
    }
    for (const z of [0.613, 1.329, 1.841, 2.448, 3.352, 3.917, 4.693, 5.108, 5.946, 6.531])
      B(l, -0.086, z, r, 0.163, z + 0.047, pewter);
    if (i === 1 || i === 5 || i === 10 || i === 12) {
      B(r - 0.173, 1.648, 0.233, r + 0.124, 1.901, 6.943, cream);
      B(l + 0.014, 0.786, 3.344, r + 0.144, 1.409, 3.472, lit.white);
    }
    if (i === 2 || i === 3 || i === 9) {
      const h = i === 2 ? 1.982 : i === 3 ? 2.178 : i === 9 ? 1.516 : 1.33;
      B(l + 0.078, 1.792, 0.327, r - 0.073, 2.288, h, oak);
      B(l + 0.052, 1.762, h, r - 0.059, 2.299, h + 0.047, tile);
    }
    if (i === 7 || i === 8) {
      B(l + 0.079, 0.943, 1.277, r - 0.051, 1.019, 2.88, i === 7 ? paint.red : blue);
      for (const u of [l + 0.161, r - 0.151]) rod(v(u, 0.98, 2.83), v(u, 0.98, 3.544), 0.01, iron, 5);
      line(i === 7 ? 'JCC' : '750', l + 0.499, 0.919, 1.749, r - l - 0.231, 0.18, cream);
      for (let j = 0; j < 5; j++)
        panel(l + 0.163, r - 0.13, 0.935, 2.111 + j * 0.133, 2.149 + j * 0.133, cream);
    }
  }
  for (const x of [5.765, 6.532, 18.656, 19.334]) {
    for (const d of [0.498, 1.262]) {
      rod(v(x, -d, 0.216), v(x, -d, 0.852), 0.032, zinc, 7);
      rod(v(x, -d, 0.213), v(x, -d, 0.281), 0.089, iron, 8);
    }
    rod(v(x, -0.502, 0.865), v(x, -1.272, 0.865), 0.036, zinc, 8);
  }
  // Fine railing just above the glass belt.
  for (let j = 0; j < 21; j++) {
    const x = (j * cut) / 20;
    B(x - 0.027, 0.211, 10.42, x + 0.026, 0.271, 11.133, steel);
  }
  B(0, 0.202, 11.094, cut, 0.284, 11.154, steel);
}
export function coffee(w, end) {
  const a = end + 0.261,
    b = w - 0.092,
    c = (a + b) / 2;
  B(a, -0.223, 3.931, b, 0.181, 4.49, steel);
  B(a + 0.218, -0.282, 3.982, b - 0.184, -0.139, 4.447, cream);
  line('THE INFINITE BEAN', c, -0.307, 4.218, 8.052, 0.373, dark, 1, 0.019);
  for (const z of [2.16, 2.941, 3.491]) B(a, -0.032, z, b, 0.118, z + 0.04, zinc);
  // Corner glass returns beyond the service counter into a separate
  // reading area. Keep the top of the low window visible below the cafe.
  B(a, 0.186, 1.309, b, 4.038, 1.387, tile);
  B(b - 5.771, 3.611, 1.387, b, 3.749, 4.239, night);
  B(a, 0.184, 4.004, b, 3.681, 4.142, dark);
  for (let u of [b - 4.481, b - 2.827, b - 1.188]) {
    B(u - 0.479, 2.175, 3.915, u + 0.483, 2.377, 4.015, lit.white);
    B(u - 0.622, 3.541, 1.549, u + 0.637, 3.635, 3.633, oak);
    for (let z of [1.573, 2.071, 2.569, 3.073, 3.579]) B(u - 0.649, 3.197, z, u + 0.654, 3.641, z + 0.047, oak);
    for (const [d, z, h, m] of [
      [0.089, 1.63, 0.376, blue],
      [-0.372, 2.121, 0.362, cream],
      [0.18, 2.121, 0.404, steel],
      [-0.251, 3.121, 0.219, teal],
      [0.246, 2.627, 0.301, paint.indigo],
    ]) {
      B(u + d, 3.314, z, u + d + 0.237, 3.534, z + h, m);
      panel(u + d + 0.017, u + d + 0.222, 3.309, z + 0.11, z + 0.134, pewter);
    }
    B(u - 0.631, 2.557, 1.386, u + 0.644, 3.001, 1.838, teal);
    B(u - 0.634, 2.967, 1.739, u + 0.639, 3.098, 2.403, teal);
    rod(v(u, 1.81, 1.385), v(u, 1.81, 2.103), 0.051, iron, 7);
    rod(v(u, 1.81, 2.058), v(u, 1.81, 2.122), 0.406, oak, 15);
  }
  // Espresso machine, grinder, empty pastry case. Keep corner transparent.
  B(a + 0.347, 0.761, 0.893, a + 4.28, 1.705, 1.292, oak);
  B(a + 0.287, 0.701, 1.294, a + 4.357, 1.758, 1.419, dark);
  B(a + 0.567, 0.899, 1.416, a + 1.782, 1.502, 1.984, pewter);
  for (const x of [a + 0.748, a + 1.158, a + 1.552]) {
    B(x - 0.086, 0.832, 1.511, x + 0.086, 0.928, 1.773, iron);
    rod(v(x, 0.993, 1.953), v(x, 1.009, 2.117), 0.086, cream, 8);
  }
  rod(v(a + 2.034, 1.217, 1.421), v(a + 2.034, 1.217, 1.904), 0.112, dark, 9);
  rod(v(a + 2.034, 1.217, 1.89), v(a + 2.034, 1.217, 2.121), 0.172, lead, 9);
  for (const z of [1.431, 1.654, 1.883]) B(a + 2.324, 0.841, z, a + 3.946, 1.491, z + 0.028, pewter);
  panel(a + 2.314, a + 3.952, 0.812, 1.417, 1.912, glazing(-8));
  for (const x of [a + 2.332, a + 3.928]) B(x - 0.025, 0.815, 1.419, x + 0.025, 0.884, 1.948, steel);
  for (const x of [a + 1.253, a + 2.724, a + 4.372]) {
    rod(v(x, 0.957, 3.172), v(x, 0.957, 4.01), 0.013, dark, 6);
    rod(v(x, 0.957, 2.989), v(x, 0.957, 3.211), 0.193, oak, 9, 0.07);
    rod(v(x, 0.957, 2.976), v(x, 0.957, 2.991), 0.132, lit.gold, 9);
  }
  const l = b - 5.031,
    r = b - 0.293;
  for (const z of [4.733, 9.612]) B(l - 0.141, -0.496, z, r + 0.133, -0.384, z + 0.086, steel);
  B(l, -0.463, 4.744, r, -0.367, 9.637, teal);
  line('WHERE YOU', (l + r) / 2, -0.487, 8.546, r - l - 0.38, 0.503, cream);
  line('BELONG', (l + r) / 2, -0.488, 7.882, r - l - 0.28, 0.544, cream);
  line('MILES NADAL JCC', l + 1.232, -0.489, 9.265, 1.664, 0.109, cream);
  for (let j = 0; j < 6; j++) {
    const x = l + 0.312 + j * 0.667;
    B(
      x,
      -0.484,
      5.118,
      x + 0.561,
      -0.458,
      [5.634, 6.221, 7.127, 6.341, 5.917, 6.766][j],
      [blue, steel, paint.sky, paint.indigo, blue, steel][j],
    );
  }
}
