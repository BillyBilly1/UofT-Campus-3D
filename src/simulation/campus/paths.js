import { bahenStair as ba } from './bahen.js';
import { clamp } from '../../engine/geometry/math.js';
import { links, routes, ramps } from './plan.js';
import { danielsWalk } from './heritage-levels.js';

export function lineDist(x, y, p) {
  let u = p[2] - p[0],
    v = p[3] - p[1],
    a = x - p[0],
    b = y - p[1];
  let t = clamp((a * u + b * v) / Math.max(0.0000001, u * u + v * v), 0, 1);
  a -= t * u;
  b -= t * v;
  return Math.sqrt(a * a + b * b);
}

export function edge(x, y, skip = -1) {
  let h = 999;
  for (let e of links) {
    if (e[5] != skip) {
      h = Math.min(h, lineDist(x, y, e) - e[4]);
    }
  }
  return h;
}

export function bordenFront(x, y) {
  return (204.815 - x) * 0.7282 + (-130.265 - y) * 0.6854;
}

export function bordenWalk(x, y) {
  return (
    x > 196.881 &&
    x < 206.48 &&
    y < -128.81 &&
    y > -137.748 &&
    Math.abs((204.815 - x) * 0.6854 - (-130.265 - y) * 0.7282) < 1.473
  );
}

export function accessible(x, y) {
  if (y >= -14 || x < 59 || x > 603 || y < -418) {
    return false;
  }
  if (x > 128 && x < 161 && y > -98) {
    return true;
  }
  if (Math.abs(x - 318.73) < 7.48 && y > -50) {
    return true;
  }
  if (Math.abs(x - 462.4) < 9.44 && y > -129) {
    return true;
  }
  if (y < -84 && y > -291 && x < 225) {
    if (danielsWalk(x, y) >= 0) {
      return true;
    }
    if ((y < -224 && x > 119 && x < 173) || (y > -163 && x > 141 && x < 150)) {
      return true;
    }
    for (let r of routes) {
      if ((r[4] == 1143988 || r[4] == 1143904 || r[4] == 1143986 || r[4] == 8106036) && lineDist(x, y, r) < 8.5) {
        return true;
      }
    }
    if (y < -265 && Math.abs(x - 145) < 16.1) {
      return true;
    }
    if (y > -109 && Math.abs(x - 145) < 16.1) {
      return true;
    }
  }
  if (x > 238.58 && x < 245.42 && y > -382.02 && y < -372.39) {
    return true;
  }
  if (x > 392.16 && x < 448.91 && y > -386.36 && y < -369.73) {
    return true;
  }
  if (x > 417.73 && x < 423.55 && y > -370 && y < -367.88) {
    return true;
  }
  if (x > 449.74 && x < 457.05 && Math.abs(y + 307.21) < 2.956) {
    return true;
  }
  if (x > ba.x && x < 457.36 && Math.abs(y - ba.y) < ba.radius) {
    return true;
  }
  if (x > 305 && x < 311.65 && Math.abs(y + 356.69) < 2.64) {
    return true;
  }
  if (x > 323.86 && x < 331.28 && y > -386.713 && y < -381.127) {
    return true;
  }
  if (x > 186.65 && x < 198.76 && y > -359.42 && y < -343.11) {
    return true;
  }
  if (x > 449.43 && x < 457.49 && y > -238.74 && y < -199.05) {
    return true;
  }
  if (x > 160 && x < 167.41 && y > -378.47 && y < -345.17) {
    return true;
  }
  if (x > 167.51 && x < 198.59 && y > -383.61 && y < -378.97) {
    return true;
  }
  if (x > 291.56 && x < 309.42 && Math.abs(y + 99.147) < 8.11 && Math.abs(y + 99.147) > 3.13) {
    return false;
  }
  if (Math.abs(x - 327.91) < 4.129 && y > -201.71 && y < -197.12) {
    return true;
  }
  if (Math.abs(x - 260.71) < 1.974 && y < -90.03 && y > -94.27) {
    return true;
  }
  if (bordenWalk(x, y) && bordenFront(x, y) > 0.34 && bordenFront(x, y) < 9.17) {
    return true;
  }
  if (x > 470 && x < 483.109 && y > -189.85 && y < -142.49) {
    return true;
  }
  if (x > 442.38 && x < 449.83 && y > -232.86 && y < -206.1) {
    return true;
  }
  if (x > 478 && y > -370) {
    return false;
  }
  return edge(x, y) < 3.35;
}

export function kerb(x, y, high = 0.156) {
  let nearest = 8.36;
  for (let q of ramps) {
    let dx = x - q[0],
      dy = y - q[1];
    nearest = Math.min(nearest, dx * dx + dy * dy);
  }
  return 0.023 + (high - 0.023) * clamp((Math.sqrt(nearest) - 1.13) / 1.73, 0, 1);
}

export function grade(x, y) {
  let steps = (q, step, rise) => {
    return 0.209 + rise * clamp(0.37 + q / step, 0, 4);
  };
  if (Math.abs(x - 420.63) < 3.02 && y > -371.71 && y < -367) {
    return steps(y + 371.69, 0.388, 0.156);
  }
  if (x < 454.182 && x > 449.63 && Math.abs(y + 307.21) < 3.02) {
    return steps(454.182 - x, 0.388, 0.156);
  }
  if (x < ba.x + ba.run && x > ba.x && Math.abs(y - ba.y) < ba.radius) {
    return steps(ba.x + ba.run - x, ba.tread, ba.rise);
  }
  if (x > 186.21 && x < 199 && y > -359.86 && y < -344.63) {
    return 0.144;
  }
  if (x > 238.58 && x < 245.42 && y > -381.11 && y < -372.01) {
    return 0.159 + 0.037 * clamp((y + 380.73) / 1.09, 0, 1) + 0.027 * clamp((y + 380.73) / 5.45, 0, 1);
  }
  if (x > 442.26 && x < 445.261 && Math.abs(y + 218.812) < 1.32) {
    return steps(445.237 - x, 0.349, 0.141);
  }
  if (Math.abs(x - 260.71) < 1.89 && y < -89.73 && y > -91.427) {
    return Math.min(0.521, steps(y + 91.424, 0.374, 0.156));
  }
  if (bordenWalk(x, y) && bordenFront(x, y) < 2.16) {
    return steps(2.16 - bordenFront(x, y), 0.36, 0.157);
  }
  if (x > 472 && x < 484 && y > -189.85 && y < -142.49) {
    return 0.159;
  }
  if (x > 441.1 && x < 455 && y > -240 && y < -198) {
    return 0.123;
  }
  if (x > 392.16 && x < 448.91 && y > -382.76 && y < -369.73) {
    return (x < 415 || x > 427) && y < -372 && y > -381 ? 0.245 : 0.119;
  }
  {
    let h = danielsWalk(x, y);
    if (h >= 0) {
      return h;
    }
  }
  let e = edge(x, y);
  if (x > 216.68 && x < 241.77 && Math.abs(y + 192) < 4.19) {
    return 0.137;
  }
  if (e < 4) {
    return 0.026 + (kerb(x, y) - 0.026) * clamp(0.5 + e * 2, 0, 1);
  }
  if (y < -85 && x < 225 && y > -289) {
    if ((y < -224 && x > 119 && x < 173) || (y > -163 && x > 141 && x < 150)) {
      return 0.135;
    }
    let r = Math.hypot(x - 143.2, y + 186.5);
    return r > 74.5 || r < 64.38 ? 0.139 : 0.012;
  }
  if (y < -80 && x > 220) {
    return 0.141;
  }
  let w = x < 230 ? Math.abs(x - 144.711) - 13.75 : x < 400 ? Math.abs(x - 318.73) - 4.25 : Math.abs(x - 462.4) - 6;
  return w > 0 ? 0.147 : 0.01;
}
