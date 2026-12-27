// Terrace sections in metres. The modelling code imports these same cuts.
// c,s point towards the viewer's right and +v is into the house. Counts
// include the riser at the top of each flight.
function landing(x, y, c, s, a, b, front, rear, count, top, flights) {
  return { x, y, c, s, a, b, front, rear, count, top, pad: 0.154, rise: (top - 0.154) / count, flights };
}
const huron = (x, y, ...section) => landing(x, y, 0, -1, ...section);
const washOdd = (x, y, ...section) => landing(x, y, -1, 0, ...section);
const washEven = (x, y, ...section) => landing(x, y, 1, 0, ...section);
// Each flight starts at the sill or a side of the raised platform.
// [outward normal, centre along that side, width, going]
export const westPorches = {
  washington35: washOdd(259.12, 474.31, 3.768, 7.552, -2.529, 0, 3, 0.613,
    [[0, 4.655, 1.671, 0.338], [0, 6.655, 1.671, 0.338]]),
  washington79: washOdd(246.91, 473.978, 3.935, 7.365, -2.828, 0, 4, 0.782,
    [[0, 4.805, 1.536, 0.301], [0, 6.514, 1.536, 0.301]]),
  sim: huron(334.47, 504.97, 4.21, 8.53, -1.96, 1.1, 6, 1.145, [
    [-1, -0.934, 1.36, 0.295], [1, -0.934, 1.36, 0.295],
  ]),
  maclean: huron(335.35, 519.19, 3.76, 9.48, -2.72, 1.04, 6, 1.18, [
    [-1, -1.301, 1.58, 0.297], [1, -1.301, 1.58, 0.297],
  ]),
  ballard: huron(335.3, 534.12, 4.03, 9.84, -2.75, 1.06, 6, 1.172, [
    [-1, -1.117, 1.4, 0.301], [1, -1.117, 1.4, 0.301],
  ]),
  mansion: huron(334.6, 559.02, 7.94, 10.28, -1.33, 1.01, 8, 1.536, [[0, 9.11, 1.82, 0.308]]),
  veranda: huron(333.25, 547.72, 0.311, 5.763, 0.06, 1.92, 7, 1.327, [[0, 1.786, 1.888, 0.305]]),
};

// East verge from the surveyed sidewalk to each front landing, the two
// narrow bpNichol passages and the service courts beyond the kitchens.
// Only these slices rise above the old lawn. Keep the through sidewalk.
export const huronCourts = [
  [327.866, 493.966, 333.603, 495.091, 0.143, 1],
  [327.866, 502.009, 333.592, 503.181, 0.144, 1],
  [327.866, 507.173, 334.133, 508.385, 0.143, 1],
  [327.866, 516.911, 334.137, 518.104, 0.144, 1],
  [327.866, 521.737, 334.229, 522.928, 0.142, 1],
  [327.866, 531.679, 334.229, 532.764, 0.143, 1],
  [327.866, 544.827, 331.693, 547.084, 0.146, 2],
  [327.866, 537.442, 331.129, 539.858, 0.145, 2],
  [329.399, 539.858, 331.119, 544.827, 0.143, 2],
  [331.118, 537.961, 334.915, 539.347, 0.141, 2],
  [333.144, 535.483, 334.911, 537.961, 0.139, 2],
  [334.895, 535.377, 351.253, 536.944, 0.142, 2],
  [349.03, 536.933, 352.425, 539.668, 0.149, 2],
  [351.247, 535.368, 378.116, 536.927, 0.143, 2],
  [352.414, 536.916, 377.699, 538.822, 0.141, 2],
  [327.866, 548.933, 331.266, 550.899, 0.147, 1],
  [352.546, 491.205, 378.693, 492.767, 0.128, 0],
  [327.866, 490.434, 352.549, 491.796, 0.131, 0],
  [359.892, 492.745, 378.706, 534.872, 0.129, 0],
  [358.51, 505.972, 359.906, 528.462, 0.128, 0],
  [367.997, 534.868, 387.073, 535.379, 0.129, 0],
  [378.101, 535.354, 387.151, 561.39, 0.134, 0],
  [362.474, 547.497, 378.108, 561.396, 0.131, 0],
  [330.844, 559.24, 362.481, 561.378, 0.132, 0],
];
function courtGrade(x, y) {
  if (x < 327 || x > 388 || y < 490 || y > 562) return null;
  for (const c of huronCourts)
    if (x >= c[0] && x <= c[2] && y >= c[1] && y <= c[3]) return c[4];
  return null;
}
const decks = Object.values(westPorches);
// The main portal has a three-riser approach and a four-riser flight.
// A second three-riser approach from the parish court shares the half
// landing. Both align with the front edge of the masonry steps.
export const thomasSteps = {
  west: 327.96, foot: 471.69, landing: 328.914, corner: 472.644,
  start: 329.798, head: 330.99, back: 331.603, centre: 474.936,
  rise: 0.171, low: 0.151, upper: 0.298, lower: 0.318,
  north: 485.287, nStart: 329.188, nBack: 331.976, nHead: 331.108,
};
function thomasLevel(x, y) {
  if (x < 327.766 || x > 332.375 || y < 471.236 || y > 487.297) return null;
  const f = thomasSteps;
  if (Math.abs(y - f.north) <= 1.408 && x >= f.nStart - 0.42 && x < f.nBack + 0.121) {
    if (x > f.nBack - 0.044 || Math.abs(y - f.north) > 1.199) return -1;
    const step = Math.min(7, Math.max(0, 1 + Math.floor((x - f.nStart) * 6 / (f.nHead - f.nStart))));
    return f.low + step * f.rise;
  }
  if (x > f.back + 0.064 || y > f.centre + 1.661) return null;
  const u = Math.abs(y - f.centre);
  if (x > f.back - 0.122 && u < 1.614) return -1;
  if (x >= f.start && u < 1.618) {
    if (u > 1.308) return -1;
    return f.low + (4 + Math.min(3, Math.floor((x - f.start) / f.upper))) * f.rise;
  }
  if (x >= f.landing && x < f.start && y >= f.corner) {
    if (y > f.centre + 1.294 || y < f.centre - 1.428 && x > f.start - 0.203) return -1;
    return f.low + 3 * f.rise;
  }
  if (x >= f.landing && x <= f.start + 1.793 && y > f.foot - 0.24 && y < f.centre - 1.615) {
    if (x > f.start + 1.62 || x < f.landing + 0.081) return -1;
    if (y > f.corner + 0.247 && x > f.start - 0.189) return -1;
    const step = Math.min(3, Math.max(0, 1 + Math.floor((y - f.foot) / f.lower)));
    return f.low + step * f.rise;
  }
  if (x < f.landing && x >= f.west - 0.155 && u <= 1.621) {
    if (u > 1.307) return -1;
    return f.low + Math.min(3, Math.max(0, 1 + Math.floor((x - f.west) / f.lower))) * f.rise;
  }
  return null;
}
function parishCourt(x, y) {
  if (x < 327.791 || x > 387.686 || y < 453.029 || y > 491.231) return null;
  if (x > 354.103 && x < 356.28 && y > 462.278 && y < 466.442) return 0.183;
  if (x > 385.873 && x < 387.419 && y > 463.162 && y < 465.597) return 0.183;
  if (x < 334.824 && y > 461.133 && y < 477.146) return 0.149;
  if (x < 334.673 && y > 483.151 && y < 487.503) return 0.151;
  if (x < 356.24 && x > 334.768 && y > 462.805 && y < 466.098) return 0.153;
  if (x < 356.243 && x > 341.391 && y > 466.05 && y < 470.545) return 0.143;
  if (x < 347.519 && x > 341.365 && y > 470.517 && y < 475.026) return 0.142;
  if (x < 341.923 && x > 334.798 && y > 466.098 && y < 467.962) return 0.137;
  if (x < 356.262 && x > 349.481 && y > 460.297 && y < 462.811) return 0.138;
  if (x > 386.038 && x < 386.917 && y > 453.302 && y < 476.661) return 0.147;
  if (x > 376.082 && x < 387.184 && y > 476.538 && y < 491.223) return y < 485.73 ? 0.133 : 0.128;
  if (x > 333.811 && x < 346.828 && y > 487.355 && y < 490.451) return 0.129;
  if (x > 346.812 && x < 376.126 && y > 489.287 && y < 491.214 && (x < 363.926 || x > 370)) {
    if (y < 490.189 && (Math.abs(x - 348.624) < 0.993 || Math.abs(x - 362.083) < 0.993)) return 0.174;
    return 0.127;
  }
  return null;
}
function porchSurface(x, y) {
  if ((x < 327 || x > 338 || y < 491 || y > 561) &&
      (x < 195 || x > 271 || y < 471 || y > 503)) return null;
  for (const f of decks) {
    if (Math.abs(x - f.x) > (f.s ? 7 : 15) || Math.abs(y - f.y) > (f.s ? 15 : 9)) continue;
    const dx = x - f.x, dy = y - f.y;
    const u = dx * f.c + dy * f.s, v = dy * f.c - dx * f.s;
    if (u > f.a - 0.1 && u < f.b + 0.1 && v > f.front - 0.08 && v < f.rear + 0.28) {
      if (v > f.rear - 0.21 || u < f.a + 0.13 || u > f.b - 0.13 || v < f.front + 0.2) {
        if (v > f.rear - 0.21) return -1;
        // Leave a gap only at the head of a real flight.
        if (!f.flights.some(([side, centre, width]) =>
          Math.abs((side ? v : u) - centre) < width / 2 - 0.127 &&
          (side ? Math.abs(u - (side < 0 ? f.a : f.b)) < 0.3 : v < f.front + 0.25)
        )) return -1;
      }
      return f.top;
    }
    for (const [side, centre, width, run] of f.flights) {
      const d = side ? side * (u - (side > 0 ? f.b : f.a)) : f.front - v;
      if (d <= 0 || d >= f.count * run + 0.448) continue;
      const offset = Math.abs((side ? v : u) - centre);
      // The survey grades the strip of lawn at 95 mm and contains narrow
      // legacy step strips. The independent stone paving extends through
      // those strips, with the first full riser starting from this pad.
      if (d >= (f.count - 1) * run) {
        if (offset <= width / 2 + 0.117) return f.pad;
        continue;
      }
      if (offset <= width / 2 - 0.123) return f.top - Math.ceil(d / run - 1e-7) * f.rise;
      if (offset <= width / 2 + 0.11) return -1;
    }
  }
  return null;
}
// Pads in front of the paired porches deliberately split to pass the
// street trees. Widths below are the outside edges of the concrete.
export const washingtonPaths = [
  [253.914, 478.261, 255.108, 479.237],
  [254.243, 479.231, 255.448, 481.576],
  [251.791, 478.261, 253.068, 481.564],
  [241.512, 478.157, 242.733, 481.566],
  [239.773, 478.157, 240.999, 481.558],
];
function washingtonGrade(x, y) {
  if (x < 196 || x > 271 || y < 474 || y > 501) return null;
  for (const [a, b, c, d] of washingtonPaths)
    if (x >= a && y >= b && x < c && y < d) return 0.149;
  return null;
}
export function westLevel(x, y) {
  const t = thomasLevel(x, y);
  if (t !== null && t >= 0) return t;
  const parish = parishCourt(x, y);
  if (parish !== null) return parish;
  if (x > 378.34 && x < 387.426 && y > 498.21 && y < 533.906) {
    if (y > 520.207 && y < 521.597 && x < 387.401) return 0.137;
    if (x > 385.691) return 0.135;
    if (x < 379.703 || y > 533.23 || y < 498.768) return 0.13;
  }
  if (x > 384.548 && x < 386.26 && y > 561.194 && y < 568.085) return 0.167;
  if (x > 384.436 && x < 388.249 && y > 561.164 && y < 568.146) return 0.151;
  if (x > 372.859 && x < 375.297 && y > 561.129 && y < 567.873) return 0.135;
  if (x > 372.881 && x < 388.228 && y > 567.858 && y < 569.418) return 0.133;
  const z = porchSurface(x, y);
  if (z !== null && z >= 0) return z;
  return x < 271 ? washingtonGrade(x, y) : courtGrade(x, y);
}
export function westPassage(x, y) {
  const t = thomasLevel(x, y);
  if (t !== null) return t < 0;
  if (x > 327.721 && x < 387.351 && y > 453.322 && y < 491.703) {
    if (x >= 329.641 && x < 330.037 && y > 461.064 && y < 468.384)
      return y < 463.422 || y > 465.602;
    if (x >= 329.819 && x < 331.107 && Math.abs(Math.abs(y - 464.513) - 1.245) < 0.147) return true;
    if (x > 334.807 && x < 343.531 && Math.abs(y - 462.452) < 0.145) return true;
    if (x > 327.865 && x < 328.951 && y > 472.062 && y < 473.513) return true;
    if (x > 327.863 && x < 329.965 && y > 476.351 && y < 477.753) return true;
    if (x > 331.414 && x < 334.721 && y > 471.609 && y < 473.273) return true;
    if (x > 329.126 && x < 329.679 && y > 478.402 && y < 478.859) return true;
    if (x > 354.048 && x < 356.667 && y > 462.216 && y < 466.51) return x > 356.102;
    if (x > 385.693 && y > 453.516 && y < 476.711) return x < 386.219;
    if (x > 375.578 && x < 376.197 && y > 474.973 && y < 485.268) return true;
  }
  if (x > 378.149 && x < 387.211 && y > 498.067 && y < 533.947) {
    // Coach House Press. The survey's 0.7 m gap is too narrow for the
    // controller. The air bridge spans an open lane at ground level.
    if (y > 520.37 && y < 521.443) return false;
    if (y >= 521.443) return y < 533.401 && x > 378.631 && x < 386.362;
    if (y > 512.446) return x > 378.925 && x < 386.479;
    if (y > 506.32) return x > 379.443 && x < 385.996;
    return y > 498.598 && x > 378.674 && x < 385.946;
  }
  // Re-set the back wall of the green coach house to the 2025 roof edge.
  // Leave the narrow space between the first two flower boxes clear.
  if (x > 374.52 && x < 385.778 && y > 561.003 && y < 568.237) {
    if (x > 374.695 && x <= 384.806 && y > 561.476 && y < 568.016) return true;
    if (x > 384.69 && x < 385.578 && ((y > 561.435 && y < 562.035) || (y > 563.307 && y < 567.59))) return true;
    return false;
  }
  // The 2025 aerial and the 2020 addition photos show the east face at
  // x=377.6. T137787 describes the old garage past it. Free the former
  // garage footprint, retain the new projecting piers and the two doors.
  if (x > 346.181 && x < 386.555 && y > 534.227 && y < 548.291) {
    if (x >= 348.177 && x <= 377.804 && y <= 547.508) {
      if (x < 352.264) return y > 539.794;
      if (x < 352.627 && y > 536.729) return true;
      if (x >= 375.192 && y > 536.703) return true;
      if (y > 538.608) return true;
      if (y > 536.738 && y < 537.559) {
        for (const v of [352.801, 358.341, 364.002, 369.619, 375.269])
          if (Math.abs(x - v) < 0.337) return true;
      }
      return false;
    }
    if (x > 377.803 || y > 547.509 || y < 537.283) return false;
  }
  if (x > 327.655 && x < 348.341 && y > 534.626 && y < 547.8) {
    if (x > 334.18 && y > 534.832 && y < 536.952) return false;
    if (x > 345.745 && x < 348.2 && y > 539.61) return true;
    if (x > 337.871 && x < 346.242 && y > 537.375) return true;
    if (x > 334.721 && x < 338.061 && y > 537.017 && y < 542.037 && y > 540.927 - (x - 334.743)) return true;
    if (x > 328.013 && x < 328.887 && y > 540.309 && y < 542.253) return true;
    if (x > 330.984 && x < 332.376 && y > 539.643 && y < 541.984) return true;
    if (x > 332.023 && x < 333.008 && y > 543.04 && y < 544.152) return true;
  }
  if (x > 330.274 && x < 330.884 && y > 495.685 && y < 497.953) return true;
  // Stone piers, the gate opening and the canopy legs in the UHouse court.
  if (x > 327.54 && x < 335.38 && y > 547.84 && y < 559.36) {
    const u = 559.02 - y;
    if (Math.abs(x - 327.832) < 0.205 && (u < 8.006 || u > 10.135)) return true;
    if (Math.abs(u + 0.128) < 0.163 || Math.abs(u - 10.889) < 0.173) return true;
    if (x < 329.061 && (Math.abs(u - 7.818) < 0.203 || Math.abs(u - 10.371) < 0.203)) return true;
    if (Math.abs(Math.abs(u - 9.11) - 1.103) < 0.17 &&
        (Math.abs(x - 329.499) < 0.178 || Math.abs(x - 332.686) < 0.178)) return true;
  }
  const z = porchSurface(x, y);
  return z === null ? null : z < 0;
}
