// Shallow carved details in the gatehouse. Lion and bull follow the two
// visible examples. Locations and iconography of the rest are inferred.
// All are fixed low reliefs, tooled from the stone of their surrounds.
import { v, quad, cut, sides, tau, B, rod } from './stone.js';

const ash = cut(0xb1a590),
  high = cut(0xc8b99e),
  clay = cut(0x948875),
  deep = cut(0x726854);

// Local X follows the bed. A small returned lip and convex facets pick
// up oblique light across the carved hollows. Back is buried in the bed.
function chisel(x, y, z, tilt, size = 1) {
  const c = Math.cos(tilt) * size,
    s = Math.sin(tilt) * size;
  const p = (u, h, q) => v(x + c * u - s * h, y - q * size, z + c * h + s * u);
  const lobe = (u, h, a, b, r = 0.042, m = ash, angle = 0, base = 0) => {
    const ca = Math.cos(angle),
      sa = Math.sin(angle);
    const at = (k, t, d) => {
      const X = a * t * Math.cos((k * tau) / 8),
        Y = b * t * Math.sin((k * tau) / 8);
      return p(u + X * ca - Y * sa, h + X * sa + Y * ca, base + r * d);
    };
    const centre = p(u, h, base + r);
    for (let k = 0; k < 8; k++) {
      const f = at(k, 0.72, 0.755),
        g = at(k + 1, 0.72, 0.755);
      quad(at(k, 1, -0.247), at(k + 1, 1, -0.247), g, f, m);
      quad(f, g, centre, centre, m);
    }
  };
  const stroke = (points, r = 0.008, m = ash, q = 0.027) => {
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i];
      rod(p(a[0], a[1], a[2] ?? q), p(b[0], b[1], b[2] ?? q), a[3] ?? r, m, 5, b[3] ?? r);
    }
  };
  return { lobe, stroke };
}
export function zodiac(x, y, z, tilt, id) {
  const { lobe, stroke } = chisel(x, y, z, tilt);
  // Aries, Taurus, Leo, Capricorn. Vary mane, horn, legs and carried tail.
  if ([0, 1, 4, 9].includes(id)) {
    const lion = id === 4,
      goat = id === 9;
    lobe(-0.019, -0.003, 0.089, 0.055, 0.047, ash, -0.11);
    lobe(-0.063, -0.024, 0.043, 0.058, 0.041, ash, 0.31, 0.013);
    const face = lion ? 0.057 : 0.036;
    lobe(0.05, 0.021, 0.048, 0.055, 0.064, ash, 0.36);
    lobe(0.082, face - 0.019, 0.031, 0.039, 0.037, high, 0.46, 0.032);
    lobe(0.099, face - 0.034, 0.018, 0.013, 0.021, clay, 0, 0.049);
    lobe(0.082, face - 0.009, 0.006, 0.006, 0.006, deep, 0, 0.069);
    for (const i of [-1, 1]) {
      const u = i < 0 ? -0.074 : 0.036;
      stroke(
        [
          [u, -0.02, 0.036, 0.019],
          [u + 0.016, -0.061, 0.039, 0.013],
          [u + 0.008, -0.093],
          [u + 0.034, -0.092],
        ],
        0.009,
        ash,
        0.035,
      );
    }
    if (goat) {
      stroke(
        [
          [-0.058, -0.039],
          [-0.095, -0.077],
          [-0.079, -0.104],
          [-0.04, -0.096],
          [-0.028, -0.079],
        ],
        0.012,
        high,
      );
      stroke(
        [
          [0.045, 0.04],
          [0.013, 0.116],
          [-0.052, 0.128],
          [-0.067, 0.096],
        ],
        0.008,
        high,
        0.045,
      );
    } else {
      stroke(
        [
          [-0.076, 0.018],
          [-0.109, 0.067],
          [-0.093, 0.094],
          [-0.067, 0.092],
          [-0.054, 0.069],
        ],
        0.008,
        high,
      );
      if (lion) {
        for (let j = 0; j < 6; j++)
          lobe(0.041 - 0.013 * Math.sin(j * 0.61), 0.082 - j * 0.019, 0.028, 0.011, 0.018, high, 0.57, 0.034);
        stroke(
          [
            [0.058, -0.012, 0.056, 0.017],
            [0.082, 0.033],
            [0.108, 0.071],
          ],
          0.011,
          ash,
          0.06,
        );
      } else if (id === 0) {
        stroke(
          [
            [0.069, 0.043],
            [0.05, 0.08],
            [0.015, 0.067],
            [0.018, 0.039],
            [0.043, 0.038],
            [0.048, 0.052],
          ],
          0.011,
          high,
          0.057,
        );
        for (let j = 0; j < 4; j++) lobe(-0.065 + j * 0.02, 0.035, 0.017, 0.021, 0.022, high, 0, 0.014);
      } else {
        stroke(
          [
            [0.041, 0.043],
            [0.001, 0.077],
            [0.018, 0.105, 0.044, 0.003],
          ],
          0.011,
          high,
          0.048,
        );
        stroke(
          [
            [0.081, 0.05],
            [0.111, 0.061],
            [0.103, 0.098, 0.041, 0.003],
          ],
          0.009,
          ash,
          0.042,
        );
      }
    }
  } else if (id === 2) {
    for (const s of sides) {
      const u = s * 0.05;
      lobe(u, 0.071, 0.032, 0.043, 0.047);
      lobe(u, -0.029, 0.046, 0.075, 0.042, ash, -0.21 * s);
      stroke(
        [
          [u * 1.51, 0.007],
          [u * 1.989, -0.043],
          [u * 1.068, -0.067],
          [0, -0.041],
        ],
        0.013,
        high,
        0.032,
      );
      for (let i = 0; i < 4; i++) lobe(u - 0.024 + i * 0.016, 0.099, 0.014, 0.013, 0.014, high, 0, 0.024);
    }
  } else if (id === 3 || id === 7) {
    const scorpion = id === 7;
    lobe(0, 0.016, scorpion ? 0.034 : 0.065, 0.048, 0.048);
    for (const s of sides) {
      for (let i = 0; i < 3; i++)
        stroke(
          [
            [0.022 * s, 0.036 - i * 0.024],
            [0.073 * s, 0.027 - i * 0.034],
            [0.094 * s, 0.014 - i * 0.043],
          ],
          0.007,
          ash,
          0.022,
        );
      stroke(
        [
          [0.033 * s, 0.036],
          [0.085 * s, 0.058],
          [0.071 * s, 0.102],
          [0.044 * s, 0.081],
        ],
        0.011,
        high,
      );
      lobe(s * 0.034, 0.086, 0.014, 0.027, 0.032, ash, s * 0.26);
    }
    if (scorpion) {
      for (let i = 0; i < 5; i++)
        lobe(-0.017 * Math.sin(i * 0.87), -0.031 - i * 0.017, 0.021, 0.015, 0.04 - i * 0.003);
      stroke(
        [
          [0, -0.103],
          [0.042, -0.099],
          [0.064, -0.076],
          [0.043, -0.059],
        ],
        0.009,
        high,
      );
    }
  } else if (id === 5) {
    // Sheaf of grain.
    for (let j = -2; j <= 2; j++) {
      stroke(
        [
          [-j * 0.019, -0.103],
          [0, -0.028],
          [0.033 * j, 0.057],
        ],
        0.007,
        ash,
      );
      for (let i = 0; i < 3; i++)
        lobe(0.032 * j, 0.043 - 0.013 * Math.abs(j) + 0.021 * i, 0.015, 0.024, 0.033, high, -0.25 * j);
    }
    stroke(
      [
        [-0.039, -0.025],
        [0, -0.031],
        [0.038, -0.025],
      ],
      0.012,
      high,
      0.043,
    );
  } else if (id === 6) {
    stroke(
      [
        [0, -0.095],
        [0, 0.097],
      ],
      0.013,
      ash,
    );
    stroke(
      [
        [-0.095, 0.035],
        [0, 0.073],
        [0.095, 0.035],
      ],
      0.012,
      high,
      0.036,
    );
    lobe(0, -0.086, 0.044, 0.016);
    for (const s of sides) {
      stroke(
        [
          [s * 0.02, -0.028],
          [s * 0.067, 0.036],
          [s * 0.111, -0.028],
        ],
        0.005,
      );
      lobe(s * 0.064, -0.037, 0.046, 0.022, 0.043, high);
    }
  } else if (id === 8) {
    stroke(
      [
        [-0.096, 0.004],
        [-0.087, 0.072],
        [-0.043, 0.091],
        [0.017, 0.083],
        [0.062, 0.046],
        [0.073, -0.011],
        [0.047, -0.079],
        [0.003, -0.101],
      ],
      0.012,
    );
    stroke(
      [
        [0.003, -0.101],
        [-0.064, -0.049],
        [-0.096, 0.004],
      ],
      0.005,
    );
    stroke(
      [
        [-0.084, -0.071],
        [0.085, 0.095],
        [0.042, 0.086],
        [0.085, 0.095],
        [0.077, 0.049],
      ],
      0.008,
      high,
      0.044,
    );
  } else if (id === 10) {
    lobe(-0.026, 0.037, 0.059, 0.057, 0.048);
    lobe(0.022, 0.024, 0.047, 0.023, 0.049, high, -0.67);
    stroke(
      [
        [-0.054, 0.069],
        [-0.101, 0.044],
        [-0.085, 0.002],
        [-0.051, -0.008],
      ],
      0.012,
    );
    for (let j = 0; j < 3; j++)
      stroke(
        [
          [0.053 + 0.017 * j, 0.001],
          [0.053 + 0.016 * j, -0.041],
          [-0.049 + 0.029 * j, -0.065 - j * 0.018],
          [-0.087, -0.053 - j * 0.017],
        ],
        0.008,
        high,
      );
  } else {
    for (const s of sides) {
      lobe(s * 0.016, s * 0.042, 0.087, 0.042, 0.046, ash, 0.34);
      lobe(-s * 0.079, s * 0.021, 0.027, 0.046, 0.031, high, -0.32);
      lobe(s * 0.073, s * 0.061, 0.007, 0.007, 0.009, deep, 0, 0.036);
      for (let i = 0; i < 4; i++)
        lobe(s * (0.033 - i * 0.019), s * (0.049 - 0.006 * i), 0.008, 0.028, 0.007, high, -0.32, 0.041);
    }
  }
}

export function corbel(x, y, z, id) {
  const { lobe, stroke } = chisel(x, y, z, 0, 1.48);
  B(x - 0.148, y + 0.014, z - 0.164, x + 0.148, y + 0.142, z + 0.189, clay);
  B(x - 0.187, y - 0.097, z + 0.17, x + 0.187, y + 0.153, z + 0.221, ash);
  B(x - 0.194, y - 0.073, z + 0.214, x + 0.194, y + 0.154, z + 0.246, high);
  lobe(0, -0.036, 0.117, 0.113, 0.068, ash);
  lobe(0, 0.049, 0.067, 0.081, 0.097, ash);
  for (const s of sides) {
    for (let j = 0; j < 4; j++)
      lobe(s * (0.042 + 0.009 * j), 0.104 - j * 0.032, 0.031, 0.022, 0.041, id === 0 ? high : ash, 0.52 * s, 0.03);
    lobe(0.027 * s, 0.062, 0.023, 0.009, 0.012, high, -s * 0.16, 0.087);
    lobe(0.026 * s, 0.05, 0.013, 0.006, 0.009, clay, 0, 0.091);
    stroke(
      [
        [s * 0.092, -0.021, 0.046],
        [s * 0.069, -0.089, 0.049],
        [s * 0.041, -0.061, 0.087],
      ],
      0.026,
    );
    for (let j = 0; j < 3; j++) lobe(s * (0.031 + j * 0.012), -0.057, 0.009, 0.021, 0.017, high, s * 0.39, 0.098);
    for (let j = 0; j < 3; j++)
      stroke(
        [
          [s * 0.009, -0.018 - j * 0.012],
          [s * 0.05, -0.037 - j * 0.014],
          [s * 0.081, -0.024 - j * 0.007],
        ],
        0.004,
        clay,
        0.061,
      );
  }
  lobe(0, 0.042, 0.013, 0.026, 0.019, high, 0, 0.091);
  lobe(0, 0.014, 0.021, 0.005, 0.011, clay, 0, 0.087);
  if (id === 0 || id === 1) {
    // Bound volume and rolled charter.
    B(x - 0.094, y - 0.142, z - 0.132, x + 0.094, y - 0.094, z - 0.072, clay);
    for (const a of [-0.131, -0.081]) B(x - 0.099, y - 0.153, z + a, x + 0.098, y - 0.099, z + a + 0.009, high);
    if (id === 1) rod(v(x - 0.088, y - 0.108, z - 0.142), v(x + 0.088, y - 0.108, z - 0.142), 0.022, high, 9);
  } else if (id === 2) {
    stroke(
      [
        [-0.067, -0.116],
        [-0.035, -0.092],
        [0.052, -0.011],
        [0.088, 0.087],
      ],
      0.01,
      high,
      0.105,
    );
  } else {
    stroke(
      [
        [-0.074, -0.095],
        [0.068, -0.038],
        [0.08, -0.074],
        [0.059, -0.078],
      ],
      0.007,
      high,
      0.103,
    );
    lobe(-0.067, -0.097, 0.021, 0.021, 0.009, high, 0, 0.104);
  }
}
