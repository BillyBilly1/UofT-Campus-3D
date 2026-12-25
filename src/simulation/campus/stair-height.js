import { clamp } from '../../engine/geometry/math.js';

export function receivingFloor(y) {
  if (y < -16.886) {
    return 0.144 + 0.046 * clamp((-16.886 - y) / 2.844, 0, 1);
  }
  let u = Math.min((-10.322 - y) / 3.038, (16.752 + y) / 3.392);
  return 0.144 + 0.026 * clamp(u, 0, 1);
}

export function stairHeight(x, y, camera, existing) {
  let flight = (a, b, low, high, n) => {
    let t = clamp((y - a) / (b - a), 0, 1);
    if (!camera) {
      t = clamp((1 + Math.floor(t * n)) / n, 0, 1);
    }
    return low + (high - low) * t;
  };
  if (Math.abs(x - 209.453) < 1.139 && y < -14.51 && y > -17.181) {
    return flight(-14.53, -16.138, 0.139, 1.048, 6);
  }
  if (x > 224 && x < 235.3 && y < -10.322 && y > -16.73) {
    return receivingFloor(y);
  }
  if (x > 173.64 && x < 189.166 && y < -9.235 && y > -18.13) {
    return 0.15;
  }
  if (x >= 174.526 && x <= 184.574 && y <= -18.13 && y > -23.39) {
    if (y >= -20.9) {
      return flight(-18.13, -20.9, 0.156, 1.394, 8);
    }
    if (y > -21.452) {
      return 1.394;
    }
    return flight(-21.452, -23.275, 1.394, 2.045, 6);
  }
  if (x >= 326.388 && x < 363.981 && y >= 11.067 && y <= 21) {
    if (x >= 347.422 && x <= 350.76 && y < 12.561) {
      return flight(11.067, 12.561, 0.145, -0.662, 5);
    }
    return -0.662;
  }
  if (x > 425.011 && x < 445.912 && y >= 10.979 && y <= 29.32) {
    if (y < 13.198) {
      return flight(10.979, 13.198, 0.141, 1.094, 6);
    }
    if (y <= 20.917) {
      return 1.1;
    }
    if (x > 439.42 && y < 23.276) {
      return 1.105;
    }
    if (y < 23.276) {
      return flight(20.917, 23.276, 1.102, 2.062, 6);
    }
    return 2.066;
  }
  if (x >= 423.02 && x <= 425.011 && y >= 13.194 && y <= 29.32) {
    if (y < 20.917) {
      return 1.1;
    }
    if (y < 23.276) {
      return flight(20.917, 23.276, 1.102, 2.062, 6);
    }
    return 2.066;
  }
  if (x > 425.99 && x < 447.347 && y > 68.36 && y < 73.34) {
    let run = (start, end, low, high) => {
      let t = clamp((start - x) / (start - end), 0, 1);
      if (!camera) {
        t = clamp((1 + Math.floor(6 * t)) / 6, 0, 1);
      }
      return low + (high - low) * t;
    };
    if (x > 445.363) {
      return run(447.347, 445.363, 0.144, 1.103);
    }
    if (x > 443.674) {
      return 1.106;
    }
    if (x > 441.556) {
      return run(443.674, 441.556, 1.104, 2.062);
    }
    return 2.062;
  }
  return existing;
}
