import { spadina } from './plan.js';
import { clamp } from '../../engine/geometry/math.js';

// Shared north glass line in world coordinates. The two corners flare
// outwards by 854 mm at different rates.
export function studioLine(x) {
  const u = x - spadina;
  return -165.365 + 0.854 * clamp((Math.abs(u) - 13.58) / (u > 0 ? 18.51 : 13.57), 0, 1);
}

// Shared sections for the movement solver and the two planted banks.
// The walls either side of the lawn begin alongside the terrace steps.
export function danielsBank(x, y) {
  let offset = Math.abs(x - spadina);
  let side = clamp((offset - 4.91) / 11.38, 0, 1);
  let rise = clamp((-y - 134.18) / 28.8, 0, 1);
  let away = clamp((47.1 - offset) / 21.67, 0, 1);
  let end = 177.35 - 1.24 * clamp((x - 171) / 5, 0, 1);
  let fall = away * away * (3 - 2 * away) * clamp((y + end) / 13.55, 0, 1);
  let raw = fall * rise * side * (2 - side) * (6.336 + 0.115 * Math.cos(0.465 * x + 0.37 * y));
  if (x > 148.8 && x < 157.5 && y > -165.6 && y < -140.25) {
    let center = 152.38 + 0.132 * (y + 153),
      weight = clamp((2.56 - Math.abs(x - center)) / 0.958, 0, 1);
    weight *= clamp((-140.25 - y) / 2.3, 0, 1) * clamp((y + 165.6) / 3.36, 0, 1);
    let level = 0;
    for (let top of [-144.43, -147.36, -150.5]) {
      level += 0.329 * clamp((y - top + 1.03) / 1.03, 0, 1);
    }
    raw += (level - raw) * weight;
  }
  return raw;
}

export function danielsGrass(y) {
  return 0.218 + 0.391 * clamp(Math.min((y + 142.352) / 4.216, (-132.85 - y) / 3.287), 0, 1);
}

export function danielsRadius(yFraction) {
  let t = clamp((-yFraction - 0.801) / 0.179, 0, 1);
  return 61.87 - 2.59 * t * t * (3 - 2 * t);
}

export function danielsWestEdge(x) {
  return -184.251 + 4.468 * clamp((x - 89.6) / 10.3, 0, 1);
}

export function danielsWestGrade(x) {
  return 0.181 + 0.008 * clamp((x - 81) / 36, 0, 1);
}

export function danielsPaver(x, y) {
  if (x > 200 && y > -187.7 && y < -172.7) {
    return 0.126;
  }
  let rise = clamp((y + 139) / 10, 0, 1);
  return 0.165 + 0.064 * rise + danielsBank(x, y);
}

// The east apron is cast above the old grass triangulation. Its link
// slab and three risers follow eastApron in buildings/heritage-wings.
export function danielsApron(x, y) {
  if (x < 176.85 || x > 207.676 || y < -186.351 || y > -174.228) return null;
  if (x >= 176.883 && x <= 177.524 && y >= -176.701) return 0.615;
  if (x >= 177.36 && x <= 207.42 && y > -176.64 && y <= -174.324) {
    return 0.139 + clamp((207.42 - x) / 29.94, 0, 1) * 0.477;
  }
  if (y > -176.639) return null;
  if (x <= 190.382) return 0.617;
  if (x < 191.55) return 0.14 + 0.477 * clamp((191.55 - x) / 1.106, 0, 1);
  return 0.14;
}

export function danielsWalk(x, y) {
  if (x < 118 && x > 80.74 && y > -186.58 && y < danielsWestEdge(x) - 0.19) {
    return danielsWestGrade(x);
  }
  if (y > -164.047 && y < -124.803) {
    let r = x - spadina,
      u = Math.abs(r),
      t = (-132.85 - y) / 28.81;
    if (t >= 0 && t < 0.994) {
      let d = u - (2.74 + 17.13 * t + 2.85 * t * t);
      if (d >= 0.139 && d < 1.742) {
        return 0.205 + danielsBank(x, y);
      }
    }
    if (u < 4.353) {
      if (y >= -142.352 && y <= -132.85) {
        return danielsGrass(y);
      }
      return 0.21;
    }
  }
  const apron = danielsApron(x, y);
  if (apron !== null) return apron;
  if (x > 143.776 && x < 147.215 && y > -250.47 && y < -225.244) {
    return 0.154 + clamp((y + 227.027) / 1.131, 0, 1) * 0.437;
  }
  if (y > -247.5 && y < -123.3 && x > 79.9 && x < 206.6) {
    let r = Math.hypot(x - 143.2, y + 186.5);
    if (r > 58 && Math.abs(r - danielsRadius((y + 186.5) / r)) < 0.952) {
      return danielsPaver(x, y);
    }
  }
  return -1;
}
