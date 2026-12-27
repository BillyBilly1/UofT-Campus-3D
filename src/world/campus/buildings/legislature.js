// Queen's Park, Toronto. Plan set out in metres from civic lot 137696.
// See docs/legislature.md for the underlying survey and elevation references.
import { group, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { angle, origin } from '../../../simulation/campus/legislature.js';
import { B, pole, quad } from '../core/geometry.js';
import { place } from './design.js';
import { sides, trim } from './legislature/stone.js';
import { lamp } from './legislature/porch.js';
import { centre } from './legislature/centre.js';
import { wings } from './legislature/wings.js';
import { library } from './legislature/library.js';

// The two high poles stand on the outer lawns. Wind and creases are
// modelled in the flag surface. Both are visible from the central path.
function standard(x, y, canada) {
  const white = new M(0xf8f5e9),
    red = new M(0xc62639),
    blue = new M(0x223767);
  pole(x, y, 0.1, 20.35, 0.087, new M(0xb1aaa1, 0.4));
  pole(x, y, 20.35, 20.48, 0.117, trim, 8);
  const p = (u, v, d = 0) =>
    new V(
      x + 4.28 * u,
      y - 0.41 * u - 0.31 * Math.sin(8 * u) - d,
      20.19 - v * 2.14 - 0.73 * u + 0.21 * Math.sin(u * 6.6),
    );
  function patch(a, b, c, d, m, depth = 0) {
    const n = Math.ceil((b - a) * 30);
    for (let i = 0; i < n; i++) {
      const l = a + (i * (b - a)) / n,
        r = a + ((i + 1) * (b - a)) / n;
      const q = [p(l, d, depth), p(r, d, depth), p(r, c, depth), p(l, c, depth)];
      quad(...q, m);
      quad(...q.reverse(), m);
    }
  }
  if (canada) {
    patch(0, 0.25, 0, 1, red);
    patch(0.25, 0.75, 0, 1, white);
    patch(0.75, 1, 0, 1, red);
    const leaf = [
      [0, 0.089],
      [0.042, 0.249],
      [0.091, 0.204],
      [0.074, 0.448],
      [0.142, 0.346],
      [0.152, 0.433],
      [0.208, 0.406],
      [0.189, 0.55],
      [0.207, 0.59],
      [0.104, 0.736],
      [0.117, 0.79],
      [0, 0.762],
    ];
    for (const s of sides) {
      for (let i = 1; i < leaf.length; i++) {
        const q = ([u, v]) => p(0.5 + s * u, v, 0.042);
        const a = q(leaf[i - 1]),
          b = q(leaf[i]),
          o = p(0.5, 0.594, 0.083);
        quad(o, a, b, b, red);
        quad(o, b, a, a, red);
      }
    }
    patch(0.492, 0.508, 0.72, 0.916, red, 0.046);
  } else {
    patch(0, 1, 0, 1, red);
    patch(0, 0.457, 0, 0.46, blue, 0.027);
    patch(0.193, 0.261, 0, 0.46, white, 0.044);
    patch(0, 0.457, 0.161, 0.311, white, 0.044);
    patch(0.209, 0.245, 0, 0.46, red, 0.063);
    patch(0, 0.457, 0.194, 0.278, red, 0.063);
    patch(0.664, 0.815, 0.41, 0.666, new M(0x547743), 0.034);
    patch(0.663, 0.816, 0.338, 0.412, white, 0.045);
  }
}

// The surveyed turf stops short of the east pavilion. Continue the verge
// under the porte-cochère and connect to the Wellesley lawn in the north.
// The access lane and fence line here are inferred, not survey edges.
function eastGround() {
  const lawn = new M(0x667742, 0.0217),
    paving = new M(0x797a7f, 0.0222),
    border = new M(0xaaa596, 0.0214);
  B(46.5, -57.5, 0.041, 86.8, 66.83, 0.089, lawn);
  // Turn the truncated south drive into the carriage lane. The quarter
  // circle meets both centre lines tangentially and clears the flagpole.
  const bend = (i, r, z) => {
    const a = (i * Math.PI) / 64;
    return new V(45.65 + r * Math.sin(a), -3.88 - r * Math.cos(a), z);
  };
  B(29.4, -33.07, 0.06, 45.65, -28.69, 0.132, paving);
  for (let i = 0; i < 32; i++) {
    const band = (r, R, z, m) => quad(bend(i, R, z), bend(i + 1, R, z), bend(i + 1, r, z), bend(i, r, z), m);
    band(24.81, 29.19, 0.132, paving);
    for (const r of [24.59, 29.19]) band(r, r + 0.22, 0.16, border);
  }
  for (const v of [-33.29, -28.69]) B(31.46, v, 0.06, 45.65, v + 0.22, 0.16, border);
  B(70.46, -3.88, 0.06, 74.84, 65.62, 0.132, paving);
  B(69.1, 31.29, 0.06, 70.46, 42.29, 0.169, border);
  for (const u of [70.35, 74.95]) {
    for (const [a, b] of [
      [-3.88, 31.29],
      [42.29, 65.62],
    ])
      B(u - 0.11, a, 0.08, u + 0.11, b, 0.16, border);
  }
  for (const v of [3.8, 25.74, 47.84, 61.72]) lamp(76.31, v, 0.089);
}

function approach() {
  B(-11.39,-7.82,.052,11.39,-5.857,.181,new M(0xb8aba0,.0214));
  for(const s of sides) standard(30.58*s,-54.59,s<0);
}

export function legislature() {
  group('Queen’s Park / Ontario Legislative Building · 安大略省议会大楼 / round arches and copper domes');
  place(new V(...origin), new V(Math.cos(angle), Math.sin(angle)), () => {
    centre();
    wings();
    library();
    approach();
    eastGround();
  });
}
