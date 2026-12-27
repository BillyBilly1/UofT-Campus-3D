// Late spring on the east walk. Ornamental cherry crowns, plants in the
// raised stone troughs and Virginia creeper are deterministic local meshes.
// Kept out of the campus-wide tree random stream and of the door joints.
import { block } from '../../../engine/geometry/context.js';
import { ring } from '../core/geometry.js';
import {
  B,
  X,
  Y,
  Z,
  M,
  Dice,
  v,
  rod,
  quad,
  tri,
  place,
  pole,
  pair,
  lead,
  steel,
  graphite,
  pale,
  smooth,
  zinc,
  ash,
  nickel,
} from '../buildings/gerstein-detail.js';

const tau = 2 * Math.PI;
const radial = (r, t, z = 0) => v(r * Math.cos(t), r * Math.sin(t), z);
const bark = new M(0x493930, 0.0218),
  barkSun = new M(0x63504a, 0.0218);
const soil = new M(0x574733, 0.0217),
  lime = new M(0xa3ab84, 0.276);

// Lobed silhouette and a central crease cast shadows at grazing angles.
function blade(p, u, d, col) {
  const l = p.sub(u),
    r = p.add(u),
    q = p.add(d),
    c = p.add(d.scale(0.372)).sub(Y.scale(0.018));
  quad(p.add(u.scale(0.05)), l, q, c, col);
  tri(c, q, r, col);
}
export function ivy(x, y, z, w, h, seed) {
  const dice = new Dice(seed);
  for (let k = 0; k < Math.ceil(w * 3.48); k++) {
    const dx = x + w * dice.sample(-0.352, 0.352),
      height = h * dice.sample(0.53, 1);
    let a = v(dx, y, z);
    const theta = dice.sample(0, tau),
      side = dice.sample(-1, 1);
    for (let i = 1; i <= height * 7; i++) {
      const t = i / (height * 7),
        u = dx + (0.128 + 0.137 * t) * Math.sin(i * 0.343 + theta) + side * t * t * 0.34 * w;
      const b = v(u, y - dice.sample(0.052, 0.093), z + i / 7);
      rod(a, b, 0.012, bark, 4, 0.009);
      for (let j = 0; j < 8; j++) {
        const m = new M(dice.tint(dice.pick([0x415924, 0x2d471d, 0x55732e, 0x344620]), 0.169), 0.186);
        const p = b.add(v(dice.sample(-0.254, 0.254), dice.sample(-0.06, 0.021), dice.sample(-0.073, 0.084)));
        const r = dice.sample(0.051, 0.115) * (1 - 0.41 * t * t);
        blade(p, v(r, 0.013, dice.sample(-0.04, 0.051)), v(dice.sample(-0.086, 0.086), -0.064, -1.63 * r), m);
      }
      a = b;
    }
  }
}

export function boxwood(x, dice) {
  const stem = new M(0x354123, 0.0217);
  for (let i = 0; i < 17; i++) {
    const y = -2.643 + i * 0.135;
    const a = v(x + dice.sample(-0.32, 0.32), y, 0.829);
    for (let j = 0; j < 3; j++) {
      const b = v(x + dice.sample(-0.577, 0.577), y + dice.sample(-0.187, 0.187), dice.sample(1.223, 1.467));
      rod(a, b, 0.025, bark, 4, 0.014);
      rod(v(b.x, b.y, 1.114), b, dice.sample(0.185, 0.312), stem, 6, 0.245);
    }
  }
  // Rounded shoulders, irregular clips and visible brown stems underneath.
  for (let j = 0; j < 1900; j++) {
    const theta = dice.sample(0, tau),
      phi = dice.sample(-0.278, 1.56);
    const t = 0.711 * Math.cos(phi) * dice.sample(0.88, 1.105);
    const b = v(
      x + Math.cos(theta) * t,
      dice.sample(-2.338, -0.817) + Math.sin(theta) * t,
      1.132 + 0.488 * Math.sin(phi),
    );
    const col = new M(dice.tint(dice.pick([0x3a5529, 0x4d632f, 0x3e5325, 0x566e37]), 0.184), 0.19);
    blade(b, v(0.061, 0.031, dice.sample(-0.04, 0.04)), radial(0.108, theta, dice.sample(-0.106, 0.092)), col);
  }
}

function cherry(x, y, height, seed) {
  const rand = new Dice(seed),
    foot = v(x, y, 0.113);
  const twist = radial(0.064, rand.sample(0, tau), height * 0.364);
  const fork = foot.add(twist);
  block(x - 0.085, y - 0.085, x + 0.085, y + 0.085);
  pole(x, y, 0.111, 0.135, 0.628, soil, 19);
  for (let i = 0; i < 69; i++) {
    const t = rand.sample(0, tau),
      p = foot.add(radial(rand.sample(0.119, 0.636), t, 0.025));
    tri(
      p,
      p.add(radial(0.121, t, 0.008)),
      p.add(radial(0.049, t + 1.74, 0.016)),
      new M(rand.tint(0x927454, 0.179), 0.23),
    );
  }
  rod(foot, fork, 0.082, bark, 9, 0.054);
  function bloom(p) {
    for (let j = 0; j < 28; j++) {
      const theta = rand.sample(0, tau),
        a = p.add(radial(rand.sample(0.018, 0.286), theta, rand.sample(-0.156, 0.193)));
      const r = rand.sample(0.031, 0.069),
        side = radial(r, theta + 1.57, rand.sample(-0.061, 0.057));
      const color = new M(
        rand.tint(rand.pick([0xe9d1cc, 0xe5b5b7, 0xf7e3df, 0xfff0ed, 0xb87887, 0xe9c5c6, 0x718139]), 0.118),
        0.197,
      );
      const up = radial(r * 0.74, theta, 1.38 * r);
      const b = a.add(side),
        c = a.add(up),
        e = a.sub(side),
        root = a.sub(up.scale(0.545));
      quad(root, b, c, e, color);
      const q = a.add(radial(r * 0.936, theta, 0.016));
      tri(root, e, q, color);
      tri(b, root, q, color);
      tri(q, e, c, color);
      tri(q, c, b, color);
    }
  }
  for (let k = 0; k < 7; k++) {
    const theta = k * 2.399 + seed,
      start = fork.sub(Z.scale(rand.sample(0, 0.376)));
    const branch = start.add(radial(height * rand.sample(0.068, 0.184), theta, height * 0.232));
    rod(start, branch, 0.043, barkSun, 7, 0.032);
    for (let i = 0; i < 4; i++) {
      const t = theta + rand.sample(-0.937, 0.894);
      const b = branch.add(radial(height * rand.sample(0.044, 0.199), t, rand.sample(0.443, 1.265)));
      rod(branch, b, 0.023, bark, 6, 0.013);
      for (let j = 0; j < 4; j++) {
        const q = b.add(radial(rand.sample(0.054, 0.571), t + j * 1.577, rand.sample(-0.129, 0.671)));
        rod(b, q, 0.01, barkSun, 4, 0.005);
        bloom(q);
      }
    }
  }
}

// Parted clumps allow the mulch, crowns and low stone border to read
// separately. Each stem is bent away from the centre of its clump.
function border(x, y, w, d, seed) {
  const dice = new Dice(seed);
  B(x, y, 0.044, x + w, y + d, 0.171, soil);
  for (const t of [y, y + d]) B(x - 0.057, t - 0.061, 0.109, x + w + 0.059, t + 0.059, 0.215, ash);
  for (const t of [x, x + w]) B(t - 0.064, y, 0.109, t + 0.068, y + d, 0.217, ash);
  for (let k = 0; k < w * d * 3.42; k++) {
    const p = v(x + dice.sample(0.097, w - 0.097), y + dice.sample(0.1, d - 0.1), 0.171);
    const h = dice.sample(0.185, 0.539);
    const hue = dice.pick([0x727438, 0x60662c, 0x8c7b37, 0x947041, 0x5a6434, 0x3f5427]);
    for (let j = 0; j < 19; j++) {
      const t = j * 2.397;
      const r = radial(dice.sample(0.013, 0.031), t + 1.571);
      const a = p.add(radial(dice.sample(0.07, 0.16), t, dice.sample(0.26, 0.83) * h));
      const b = a.add(radial(dice.sample(0.034, 0.229), t, h * dice.sample(-0.19, 0.686)));
      const col = new M(dice.tint(hue, 0.187), -0.76);
      quad(p.sub(r), p.add(r), a.add(r), a.sub(r), col);
      tri(a.sub(r), a.add(r), b, col);
    }
  }
}

function chair(x, y, a) {
  place(v(x, y, 0.189), radial(1, a), () => {
    for (const s of pair) {
      for (const k of pair) rod(v(0.233 * s, 0.236 * k, 0.005), v(0.18 * s, -0.185 * k, 0.461), 0.014, pale, 6);
      rod(v(s * 0.189, 0.18, 0.418), v(s * 0.197, 0.277, 0.843), 0.014, pale, 6);
    }
    for (let k = 0; k < 6; k++) B(-0.208, -0.216 + k * 0.074, 0.447, 0.208, -0.149 + k * 0.074, 0.477, lime);
    for (let k = 0; k < 3; k++)
      B(-0.208, 0.223 + 0.017 * k, 0.639 + 0.075 * k, 0.208, 0.253 + 0.017 * k, 0.701 + 0.075 * k, pale);
  });
  block(x - 0.181, y - 0.184, x + 0.18, y + 0.185);
}
function table(x, y, k) {
  pole(x, y, 0.182, 0.211, 0.261, pale, 12);
  pole(x, y, 0.201, 0.874, 0.036, pale, 9);
  pole(x, y, 0.869, 0.904, 0.456, pale, 20);
  pole(x, y, 0.906, 0.918, 0.447, lime, 20);
  block(x - 0.331, y - 0.327, x + 0.324, y + 0.324);
  for (const a of k) chair(x + 0.727 * Math.cos(a), y + 0.727 * Math.sin(a), a - Math.PI / 2);
}

export function cycle(x, y, a) {
  place(v(x, y, 0.168), radial(1, a), () => {
    for (const side of pair) {
      const c = v(side * 0.518, 0, 0.335);
      ring(c, X, Z, 0.332, 0.021, graphite, 20);
      ring(c, X, Z, 0.305, 0.011, nickel, 20);
      for (let j = 0; j < 9; j++) {
        const t = (j * tau) / 9;
        rod(c, c.add(v(Math.cos(t) * 0.304, 0, Math.sin(t) * 0.304)), 0.004, zinc, 3);
      }
    }
    const head = v(0.329, 0, 0.87),
      bb = v(-0.083, 0, 0.277),
      seat = v(-0.246, 0, 0.847),
      rear = v(-0.518, 0, 0.335);
    for (const [s, t] of [
      [rear, seat],
      [rear, bb],
      [seat, head],
      [seat, bb],
      [bb, head],
      [v(0.518, 0, 0.335), head],
    ])
      rod(s, t, 0.023, steel, 6);
    rod(head, v(0.309, 0, 0.983), 0.022, zinc, 6);
    rod(v(0.325, -0.267, 1), v(0.325, 0.267, 1), 0.017, graphite, 6);
    rod(seat, v(-0.269, 0, 0.991), 0.017, nickel, 6);
    B(-0.39, -0.064, 0.944, -0.146, 0.064, 0.988, graphite);
    ring(bb, X, Z, 0.098, 0.009, lead, 12);
  });
}

// Dense established vines on the piers, with individual leaves around the
// edge of a wavy matte backing. Keep the glazed cantilever unobstructed.
export function creeper(a, b, z, h, seed) {
  const dice = new Dice(seed);
  const m = new M(0x273921, 0.176);
  for (let j = 0; j < 7; j++) {
    const x = a + ((b - a) * j) / 7,
      dx = (b - a) / 7;
    const e = h - dice.sample(0.035, 0.529);
    B(x, -dice.sample(0.104, 0.166), z + dice.sample(0.022, 0.685), x + dx + 0.011, 0.009, e, m);
    for (let t = z + 0.137; t < e; t += dice.sample(0.104, 0.18)) {
      const p = v(x + dice.sample(-0.098, 0.128), dice.sample(-0.213, -0.149), t);
      for (let k = 0; k < 3; k++) {
        const c = dice.pick([0x3c562a, 0x395026, 0x283917, 0x455725, 0x3f582d]);
        const u = p.add(v(dice.sample(-0.101, 0.121), dice.sample(-0.068, 0.006), dice.sample(-0.061, 0.1)));
        blade(
          u,
          v(dice.sample(0.066, 0.123), 0.011, dice.sample(-0.045, 0.058)),
          v(dice.sample(-0.122, 0.122), -0.054, -0.134),
          new M(dice.tint(c, 0.224), 0.177),
        );
      }
    }
  }
}

export function libraryGarden() {
  // Keep the sightline to the banners and the four-step
  // approach unobstructed. Furniture sits on the north side of the apron.
  table(731.74, -64.63, [0.69, 3.634, 4.982]);
  table(728.49, -64.15, [0.22, 2.207, 4.944]);
  table(729.83, -66.993, [3.01, 4.904, 6.086]);
  for (let i = 0; i < 4; i++) {
    const x = 730.1 + 1.341 * i;
    ring(v(x, -60.09, 0.633), Y, Z, 0.417, 0.021, zinc, 18);
    pole(x, -60.09, 0.124, 1.12, 0.034, steel, 8);
    block(x - 0.064, -60.372, x + 0.064, -59.81);
    if (i === 1 || i === 3) cycle(x + 0.184, -60.16, 1.428 + i * 0.119);
  }
  // The foreground saplings are kept off the crossing and the bench slabs.
  cherry(728.827, -62.086, 5.03, 6337);
  cherry(730.133, -81.748, 4.89, 8061);
  border(728.258, -87.553, 2.634, 3.202, 289);
  border(731.381, -86.602, 4.448, 6.108, 143);
  border(732.583, -56.716, 3.29, 9.095, 67);
  border(744.352, -37.031, 26.79, 1.28, 99);
  border(739.337, -37.193, 4.042, 1.153, 345);
  border(771.946, -36.957, 3.583, 1.461, 393);
  // Short grasses picked out against the dark mulch in the north bed.
  const rand = new Dice(133);
  for (let i = 0; i < 97; i++) {
    const p = v(rand.sample(744.344, 770.927), rand.sample(-36.87, -36.108), 0.174);
    const hue = rand.pick([0x66813d, 0x566825, 0x769748, 0x71973e]);
    for (let j = 0; j < 11; j++) {
      const t = j * 2.397;
      blade(
        p.add(radial(0.182, t, 0.251)),
        radial(rand.sample(0.034, 0.063), t + 1.53),
        radial(rand.sample(0.121, 0.286), t, rand.sample(0.062, 0.424)),
        new M(rand.tint(hue, 0.193), -0.76),
      );
    }
  }
}

// Slatted park seats in front of the old leaded-glass stacks. The raised
// side rail bends back into each leg, leaving the underside of the seat open.
export function stackCourt() {
  function bench(x, y, a) {
    place(v(x, y, 0.107), radial(1, a), () => {
      for (const s of pair) {
        const u = s * 0.742;
        rod(v(u, -0.338, 0.014), v(u, -0.203, 0.443), 0.029, graphite, 7);
        rod(v(u, 0.297, 0.014), v(u, 0.207, 0.444), 0.029, graphite, 7);
        rod(v(u, -0.249, 0.406), v(u, 0.211, 0.406), 0.035, graphite, 7);
        rod(v(u, 0.206, 0.399), v(u, 0.344, 0.854), 0.028, graphite, 7);
        rod(v(u, -0.197, 0.408), v(u, -0.181, 0.62), 0.023, graphite, 7);
        rod(v(u, -0.181, 0.62), v(u, 0.266, 0.62), 0.023, graphite, 7);
      }
      for (let j = -16; j <= 16; j++) {
        const u = 0.0482 * j;
        B(u - 0.017, -0.232, 0.435, u + 0.017, 0.211, 0.464, steel);
        rod(v(u, 0.203, 0.458), v(u, 0.333, 0.851), 0.016, steel, 5);
      }
      rod(v(-0.749, 0.334, 0.847), v(0.749, 0.334, 0.847), 0.024, graphite, 7);
    });
  }
  for (const x of [790.59, 793.37, 796.21, 799.27, 802.33]) {
    bench(x, -107.436, Math.PI);
    block(x - 0.73, -107.658, x + 0.73, -107.218);
  }
  for (const y of [-99.612, -102.119, -104.712]) {
    bench(790.46, y, 1.572);
    block(790.239, y - 0.738, 790.677, y + 0.738);
  }
}

// Low concrete parapet along the Anatomy Lane approach. The model stops
// at the visible outer railing. The below-grade drive is not navigable.
export function anatomyParapet() {
  const formed = new M(0xaaa69e, 0.0214);
  const end = 755.916;
  for (const y of [-148.94, -150.074]) {
    for (let j = 0; j < 9; j++) {
      const a = 745.96 + j * 1.104,
        b = a + 1.096,
        h = 0.196 + Math.min(1.036, 0.142 * j);
      const k = 0.196 + Math.min(1.036, 0.142 * (j + 1));
      const p = v(a, y, h),
        q = v(b, y, k),
        u = Y.scale(0.174),
        lip = Z.scale(0.173);
      const c = v(a, y, 0.078),
        d = v(b, y, 0.078);
      quad(c, d, q, p, formed);
      quad(d.add(u), c.add(u), p.add(u), q.add(u), formed);
      quad(p, q, q.add(u), p.add(u), formed);
      quad(p.add(lip), q.add(lip), q.add(lip).add(u), p.add(lip).add(u), smooth);
      quad(p, q, q.add(lip), p.add(lip), ash);
      quad(q.add(u), p.add(u), p.add(u).add(lip), q.add(u).add(lip), ash);
      if (j % 2 === 1) B(a - 0.053, y + 0.021, h, a + 0.05, y + 0.168, h + 0.203, steel);
    }
    B(end - 0.022, y, 0.103, end + 0.267, y + 0.171, 1.402, formed);
    block(746.014, y, end + 0.217, y + 0.163);
  }
  B(745.881, -150.009, 0.102, end, -148.877, 0.159, ash);
}
