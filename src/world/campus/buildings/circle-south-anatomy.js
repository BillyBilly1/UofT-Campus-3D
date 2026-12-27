// McMurrich, 12 Queen's Park Crescent W. The stone porch addresses the
// street to the east. The lighter brick elevation looks into the MSB court.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, rod, pole, quad } from '../core/geometry.js';
import { Front } from './context-skin.js';
import { place, emitter, label, Dice } from './design.js';
import { reveal } from './reveals.js';
import { glazing, upperPane } from './interiors.js';
import { quarryBand } from './trail-stone.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { trainIvy } from './trail-ivy.js';

const lime = new M(0xc1b7a6, 0.0212),
  light = new M(0xd3cab8, 0.0212),
  shadow = new M(0x736d61, 0.0212),
  coursed = new M(0x7f8081, 0.0216),
  parapet = new M(0x939391, 0.0216),
  brick = new M(0xb69e7c, 0.0215),
  cap = new M(0x454a45, 0.24),
  oak = new M(0x6e3922, 0.19),
  wood = new M(0x4e2a1e, 0.21),
  metal = new M(0x312f2d, 0.31),
  patina = new M(0x608f7f, 0.37),
  seam = new M(0x426d5c, 0.27),
  pane = glazing(upperPane);

function closeWall(f, lo, hi, mat = coursed) {
  f.panel(0, f.width, lo, hi, 0, mat);
  f.ledge(0, f.width, hi - 0.23, hi + 0.011, -0.13, 0.15, lime);
  f.ledge(0, f.width, hi + 0.01, hi + 0.076, -0.21, 0.161, cap);
}

// Rows of irregular quarry blocks retain a complete bed joint underneath.
// Frames and deep returns are kept apart from these panels.
function masonry(f, a, b, z, h, seed, base = 0x7c7c7e) {
  if (b - a < 0.028 || h - z < 0.01) return;
  const dice = new Dice(seed);
  f.panel(a, b, z, h, -0.019, new M(0x575751, 0.0212));
  const n = Math.max(1, Math.round((h - z) / 0.284));
  for (let j = 0; j < n; ++j) {
    const low = z + ((h - z) * j) / n,
      high = low + (h - z) / n;
    for (let u = a; u < b - 0.02; ) {
      const next = Math.min(b, u + dice.sample(0.406, 1.108));
      const end = b - next < 0.18 ? b : next;
      const depth = dice.sample(0.006, 0.051);
      const tint = new M(dice.tint(base, 0.136), 0.0212);
      f.panel(u + 0.005, end - 0.006, low + 0.007, high - 0.005, depth, tint);
      if (j % 3 === 0 || depth > 0.037)
        quad(
          f.at(u, high - 0.005, -0.023),
          f.at(end, high - 0.005, -0.023),
          f.at(end, high - 0.005, depth),
          f.at(u, high - 0.005, depth),
          shadow,
        );
      u = end;
    }
  }
}

function sash(f, a, b, lo, hi, divisions, rows, seed) {
  const dice = new Dice(seed);
  reveal(f, a, b, lo, hi, {
    plane: -0.17,
    depth: 1.83,
    frame: metal,
    divisions,
    blind: false,
    tint: dice.pick([0x3a4146, 0x4c5355, 0x3e4241, 0x565450]),
    glass: pane,
  });
  for (let j = 1; j < rows; ++j) {
    const z = lo + (j * (hi - lo)) / rows;
    const w = j === Math.ceil(rows / 2) ? 0.035 : 0.016;
    f.panel(a, b, z - w, z + w, -0.125, metal);
  }
  if (seed % 5 === 2) {
    f.panel(a + 0.061, b - 0.063, hi - 0.456, hi - 0.337, -1.281, new M(0xffdc9b, 1.37));
    f.ledge(a + 0.08, b - 0.075, lo + 0.48, lo + 0.553, -1.47, -0.839, wood);
  }
  if (seed % 3 === 0 && b - a > 0.51) {
    const bottom = hi - (hi - lo) * dice.sample(0.253, 0.771);
    f.panel(a + 0.04, b - 0.04, bottom, hi, -0.481, new M(0xb8ac98, 0.0218));
    f.panel(a + 0.04, b - 0.04, bottom, bottom + 0.044, -0.465, shadow);
  }
}

function casement(f, l, r, lo, hi, seed) {
  sash(f, l, r, lo, hi, 3, 5, seed);
  f.ledge(l - 0.092, r + 0.093, lo - 0.094, lo + 0.015, -0.127, 0.157, lime);
  f.ledge(l - 0.111, r + 0.113, lo - 0.176, lo - 0.089, -0.106, 0.106, shadow);
  for (const x of [l, r]) f.ledge(x - 0.036, x + 0.036, lo, hi, -0.16, 0.013, shadow);
  // A low segmental lintel with narrow vertical joints.
  const mid = (l + r) / 2;
  for (let k = 0; k < 9; ++k) {
    const u = mid + (k / 9 - 0.5) * (r - l + 0.153);
    const v = mid + ((k + 1) / 9 - 0.5) * (r - l + 0.153) - 0.009;
    const crest = (x) => hi + 0.241 - 0.125 * ((x - mid) / (r - l)) ** 2;
    quad(
      f.at(v, hi, 0.066),
      f.at(u, hi, 0.066),
      f.at(u, crest(u), 0.066),
      f.at(v, crest(v), 0.066),
      k % 2 ? parapet : coursed,
    );
  }
}

function globe(x) {
  const brass = new M(0x66523b, 0.42),
    white = new M(0xfff4dc, 1.57);
  rod(new V(x, -0.45, 2.891), new V(x, -1.027, 2.891), 0.063, brass, 9);
  pole(x, -1.027, 2.798, 3.016, 0.097, metal, 12);
  for (let i = -4; i < 4; ++i) {
    const radius = (t) => Math.max(0.021, 0.245 * Math.sqrt(1 - (t / 4) ** 2));
    rod(
      new V(x, -1.027, 3.193 + i * 0.061),
      new V(x, -1.027, 3.193 + (i + 1) * 0.061),
      radius(i),
      white,
      12,
      radius(i + 1),
    );
  }
  emitter(new V(x, -1.173, 3.263), 7.6, 22, 0xffdba4, 3);
}

function entrance() {
  // Tie the threshold to OSM footway 240329270, including the shallow joint
  // at the paved turn towards Queen's Park Crescent.
  const paving = new M(0xadaba1, 0.0214);
  B(-1.489, -2.748, 0.089, 1.52, -0.018, 0.169, paving);
  for (const x of [-0.618, 0.638]) B(x, -2.735, 0.153, x + 0.011, -0.037, 0.171, shadow);
  B(-1.479, -1.553, 0.148, 1.514, -1.541, 0.17, shadow);
  B(-1.571, -0.53, 0.029, 1.571, 0.083, 0.208, lime);
  B(-1.642, -0.671, 0.074, 1.642, -0.503, 0.173, shadow);
  B(-1.157, 0.243, 0.203, 1.157, 0.452, 3.929, wood);
  B(-1.09, 0.04, 3.032, 1.09, 0.242, 3.863, oak);
  for (const side of [-1, 1]) {
    const centre = side * 0.55;
    B(centre - 0.548, 0.184, 0.196, centre + 0.548, 0.278, 3.225, oak);
    for (const z of [0.43, 1.697]) {
      B(centre - 0.398, 0.14, z, centre + 0.398, 0.192, z + 1.073, wood);
      B(centre - 0.365, 0.118, z + 0.053, centre + 0.365, 0.16, z + 1.021, oak);
    }
    pole(0.126 * side, 0.037, 1.11, 1.594, 0.029, new M(0xb29251, 0.51), 9);
    for (const z of [1.139, 1.57]) rod(new V(0.126 * side, 0.017, z), new V(0.126 * side, 0.218, z), 0.022, metal, 8);
    B(1.114 * side, -0.669, 0.163, 1.884 * side, 0.389, 3.317, coursed);
    for (let j = 0; j < 3; ++j) {
      const x = (1.186 + 0.193 * j) * side;
      const y = -0.211 - 0.212 * j;
      pole(x, y, 0.179, 3.145, 0.155, lime, 10);
      for (let k = 1; k < 7; ++k) pole(x, y, 0.131 + k * 0.437, 0.148 + k * 0.437, 0.16, shadow, 10);
      for (const [h, r, m] of [
        [0.21, 0.208, shadow],
        [0.306, 0.199, light],
        [3.059, 0.216, shadow],
        [3.16, 0.234, light],
      ])
        pole(x, y, h, h + 0.1, r, m, 10);
    }
    globe(side * 1.797);
    const end = new V(side * 2.264, -1.084, 4.037),
      peak = new V(0, -1.084, 5.378);
    const roof = Y.scale(1.32);
    const points = [end, peak, peak.add(roof), end.add(roof)];
    if (side > 0) points.reverse();
    quad(...points, patina);
    rod(end, peak, 0.071, seam, 7);
    rod(end.sub(Z.scale(0.127)), peak.sub(Z.scale(0.127)), 0.101, lime, 7);
    for (let k = 0; k < 5; ++k) {
      const a = end.add(peak.sub(end).scale((k + 0.34) / 5));
      rod(a, a.add(roof), 0.021, seam, 5);
    }
  }
  B(-1.941, 0.05, 3.196, 1.941, 0.332, 4.988, coursed);
  B(-1.941, -0.617, 4.098, 1.941, 0.071, 4.133, shadow);
  quad(
    new V(-2.174, -0.688, 4.012),
    new V(2.174, -0.688, 4.012),
    new V(0, -0.688, 5.291),
    new V(0, -0.688, 5.291),
    parapet,
  );
  for (let i = 0; i < 3; ++i)
    quarryBand(
      0,
      -0.251 - 0.229 * i,
      3.166,
      1.046 + 0.189 * i,
      0.631 + 0.201 * i,
      0.16,
      0.52,
      i === 0 ? light : lime,
      true,
      18,
    );
  for (let j = 0; j < 19; ++j) {
    const u = Math.cos((Math.PI * (j + 0.5)) / 19);
    const x = 1.486 * u,
      z = 3.162 + 1.124 * Math.sqrt(1 - Math.abs(u)) * (1 + 0.233 * Math.abs(u));
    rod(new V(x, -0.808, z), new V(x, -0.703, z), 0.051, lime, 7, 0.072);
  }
  for (const s of [-1, 1]) {
    for (const k of [0.842, 1.503, 2.234, 2.912]) B(s * 1.14, -0.662, k, s * 1.881, -0.473, k + 0.017, shadow);
    B(s * 1.13, -0.681, 3.082, s * 1.919, -0.492, 3.211, light);
    B(s * 1.11, -0.707, 3.056, s * 1.956, -0.496, 3.108, lime);
    const p = new V(s * 2.221, -1.145, 4.005),
      q = new V(0, -1.145, 5.326);
    const v = [p, q, q.add(Y.scale(0.106)), p.add(Y.scale(0.106))];
    if (s === 1) v.reverse();
    quad(...v, patina);
    rod(p, q, 0.099, patina, 7);
    rod(p.sub(Z.scale(0.073)), q.sub(Z.scale(0.073)), 0.061, seam, 6);
  }
  for (const x of [-3.44, -2.03]) pole(x, -1.19, 0.081, 1.588, 0.032, metal, 8);
  B(-3.55, -1.244, 0.727, -1.92, -1.146, 1.623, new M(0x163e73, 0.22));
  const white = new M(0xe6ede8, 0.241);
  label('McMurrich', new V(-3.032, -1.251, 1.453), X, 0.871, 0.136, 0.009, white);
  inscription('BUILDING', -2.514, -1.251, 1.407, 0.474, 0.071, white);
  inscription('FACULTY OF MEDICINE', -3.46, -1.252, 1.216, 1.146, 0.075, white);
  inscription('PUBLIC HEALTH SCIENCES', -3.46, -1.252, 1.056, 1.229, 0.061, white);
  inscription('12 QUEENS PARK CRES W', -3.46, -1.252, 0.841, 1.433, 0.093, white);
}

// Paired tall stone surrounds extend across several storeys. Keep the actual
// window behind the arch, with individual sash muntins and a recessed room.
function greatBay(f, x, index) {
  const r = 1.635,
    low = 5.22,
    spring = 15.397;
  const a = x - r,
    b = x + r;
  const top = 17.219;
  f.panel(a, b, spring, top, -0.112, parapet);
  for (const s of [-1, 1]) {
    const mid = x + s * 0.851;
    let z = low;
    for (let j = 0; j < 3; ++j) {
      const end = j === 2 ? spring : low + (j + 1) * 3.496 - 0.834;
      sash(f, mid - 0.73, mid + 0.73, z, end, 2, 4, index * 91 + j);
      f.ledge(mid - 0.789, mid + 0.786, z - 0.104, z + 0.047, -0.21, 0.111, light);
      if (j !== 2) {
        f.panel(mid - 0.801, mid + 0.811, end, end + 0.846, 0, shadow);
        f.ledge(mid - 0.776, mid + 0.776, end + 0.012, end + 0.833, -0.097, 0.082, lime);
        f.panel(mid - 0.691, mid + 0.691, end + 0.101, end + 0.727, 0.086, parapet);
      }
      z = end + 0.834;
    }
    f.ledge(x + s * r - 0.127, x + s * r + 0.126, low - 0.181, spring + 0.047, -0.226, 0.187, lime);
  }
  f.ledge(x - 0.157, x + 0.157, low - 0.154, spring + 0.97, -0.242, 0.174, lime);
  f.ledge(x - 0.084, x + 0.084, low, spring + 0.923, 0.143, 0.247, light);
  place(f.at(x, 0), f.u.scale(-1), () => {
    for (const [rad, rise, depth, material] of [
      [1.49, 0.918, 0.187, lime],
      [1.624, 1.057, 0.228, shadow],
      [1.744, 1.183, 0.342, light],
    ]) {
      quarryBand(0, -depth, spring, rad, rise, 0.123, 0.472, material, true, 18);
    }
    for (let j = 0; j < 14; ++j) {
      const pt = (i) => {
        const t = Math.cos((Math.PI * i) / 14);
        return new V(t * 1.499, -0.035, spring + 0.93 * Math.sqrt(1 - Math.abs(t)) * (1 + 0.233 * Math.abs(t)));
      };
      const a = pt(j),
        b = pt(j + 1);
      const c = new V(0, -0.035, spring);
      quad(c, a, b, b, pane);
      quad(c.add(Y.scale(0.05)), a.add(Y.scale(0.05)), b.add(Y.scale(0.05)), b.add(Y.scale(0.05)), metal);
    }
  });
}

// Short runs of ivy follow individual stone joints around the lower porch.
// The extended climbing vines are shared LOD instances. Here the irregular
// top edge and leaves also need to follow the pitched coping.
function porchIvy(f, x, z, w, h, depth, seed) {
  const dice = new Dice(seed);
  for (let i = 0; i < 18; ++i) {
    const t = i / 17;
    const centre = x + (t - 0.5) * w;
    const crown = z + h * (0.791 + 0.228 * Math.sin(t * 3.91) + dice.sample(-0.31, 0.18));
    const off = depth + dice.sample(0.023, 0.106);
    for (let j = 0; j < 13; ++j) {
      const b = z + ((crown - z) * j) / 13;
      const a = centre + dice.sample(-0.147, 0.146);
      const r = dice.sample(0.069, 0.139);
      const base = f.at(a, b, off);
      const mid = f.at(a, b + r, off + 0.109);
      const end = f.at(a + dice.sample(-r, r), b + 2.31 * r, off + 0.042);
      const l = f.at(a - r, b + r, off + 0.067),
        u = f.at(a + r, b + r, off + 0.061);
      const c = dice.pick([0x567538, 0x748d35, 0x3e6221, 0x4c6226, 0x759041]);
      quad(u, base, mid, mid, new M(dice.tint(c, 0.21), -0.76));
      quad(u, mid, end, end, new M(c, -0.76));
      quad(mid, l, end, end, new M(dice.tint(c, 0.23), -0.76));
      quad(mid, base, l, l, new M(dice.tint(c, 0.16), -0.76));
    }
  }
}

function crescentFront() {
  // Clockwise line from the north end southwards, normal towards the street.
  const f = new Front(new V(809.07, -181.33), new V(809.36, -224.63));
  // OSM 23433608 meets footway 240329270 at y = -213.64. Use that station
  // along the city facade. The equal bay pitch is estimated from views.
  const bays = 10,
    w = f.width / bays,
    porch = (-213.64 - f.o.y) / f.u.y;
  for (let i = 0; i < bays; ++i) {
    const x = (i + 0.5) * w,
      a = i * w,
      b = (i + 1) * w;
    if (i === 7) {
      masonry(f, a, porch - 1.867, -0.135, 5.233, 3742);
      masonry(f, porch + 1.867, b, -0.135, 5.233, 2741);
      place(f.at(porch, 0, 0.112), f.u.scale(-1), entrance);
    } else {
      let last = a;
      for (const sx of [-1, 1]) {
        const mid = x + sx * 0.95;
        masonry(f, last, mid - 0.542, -0.135, 4.416, i * 323 + sx);
        masonry(f, mid - 0.542, mid + 0.542, -0.135, 1.174, 378 + i);
        masonry(f, mid - 0.542, mid + 0.542, 3.647, 4.416, 184 + i);
        casement(f, mid - 0.542, mid + 0.542, 1.174, 3.65, i * 54 + sx);
        last = mid + 0.542;
      }
      masonry(f, last, b, -0.135, 4.416, 581 + i);
      f.panel(a, b, 4.38, 5.138, -0.106, shadow);
      quad(f.at(b, 4.41, 0.159), f.at(a, 4.41, 0.159), f.at(a, 5.119, -0.033), f.at(b, 5.119, -0.033), cap);
      for (let k = 0; k < 7; ++k) {
        const m = a + (k * w) / 7;
        rod(f.at(m, 4.424, 0.16), f.at(m, 5.111, -0.028), 0.017, metal, 4);
      }
      f.ledge(a, b, 4.283, 4.411, -0.148, 0.239, shadow);
    }
    const r = 1.635;
    masonry(f, a, x - r, 4.996, 17.223, i * 512 + 19);
    masonry(f, x + r, b, 4.996, 17.223, i * 317 + 41);
    f.ledge(x - r, x + r, 4.918, 5.237, -0.071, 0.121, parapet);
    greatBay(f, x, i);
    for (let k = 0; k < 14; ++k) {
      const z = 4.923 + k * 0.938;
      const stem = Math.min(0.34, a);
      f.ledge(a - stem, a + 0.343, z, z + 0.931, -0.149, 0.485, k % 3 ? coursed : parapet);
    }
    f.ledge(a - 0.286, a + 0.364, 17.94, 18.051, -0.03, 0.527, lime);
    if ([1, 4, 6, 7, 8].includes(i)) {
      const start = f.at(a - 0.355, 0, 0.494),
        end = f.at(a + 0.349, 0, 0.494);
      trainIvy(end, start, 0.761, i === 7 ? 14.123 : 8.213, 6513 + i, 3.391);
      trainIvy(f.at(a + 0.353, 0, 0.192), f.at(a - 0.371, 0, 0.192), 0.971, 4.291, 1712 + i);
      porchIvy(f, a, 4.185, 1.027, i === 7 ? 7.117 : 3.225, 0.589, 4328 + i);
    }
  }
  for (const s of [-1, 1]) {
    porchIvy(f, porch + s * 2.94, 4.311, 2.74, 1.011, 0.293, 1431 + s);
    porchIvy(f, porch + s * 1.519, 3.981, 0.831, 0.421, 1.181, 882 + s);
  }
  masonry(f, 0, f.width, 17.217, 20.107, 68312, 0x75746f);
  f.ledge(0, f.width, 18.128, 18.309, -0.142, 0.248, lime);
  f.ledge(0, f.width, 19.908, 20.126, -0.142, 0.231, parapet);
  f.ledge(0, f.width, 20.119, 20.187, -0.16, 0.234, cap);
  for (let i = 0; i < 78; ++i) {
    const x = ((i + 0.5) * f.width) / 78;
    f.ledge(x - 0.114, x + 0.114, 17.829, 18.126, 0, 0.196, lime);
  }
}

function courtWall(f, count, levels, h) {
  const w = f.width / count;
  const pitch = (h - 1.36) / levels;
  for (let j = 0; j < levels; ++j) {
    const z = j * pitch - 0.139;
    for (let i = 0; i < count; ++i) {
      const x = (i + 0.5) * w;
      const r = w * (i % 4 === 2 || i % 4 === 0 ? 0.293 : 0.196);
      const l = x - r,
        b = x + r;
      const bottom = z + 1.157,
        top = z + pitch - 0.654;
      f.panel(i * w, l, z, z + pitch, 0, brick);
      f.panel(b, (i + 1) * w, z, z + pitch, 0, brick);
      f.panel(l, b, z, bottom, 0, brick);
      f.panel(l, b, top, z + pitch, 0, brick);
      casement(f, l, b, bottom, top, i + 113 * j);
      if (r > 0.726) f.ledge(x - 0.047, x + 0.047, bottom, top, -0.202, 0.021, metal);
      if (i % 4 === 1) f.ledge(i * w - 0.226, i * w + 0.181, z, z + pitch, -0.032, 0.237, brick);
    }
  }
  const wEnd = levels * pitch - 0.139;
  f.panel(0, f.width, wEnd, h, 0, brick);
  f.ledge(0, f.width, wEnd - 0.047, wEnd + 0.122, -0.032, 0.236, lime);
  f.ledge(0, f.width, h - 0.31, h + 0.012, -0.06, 0.181, lime);
  f.ledge(0, f.width, h, h + 0.073, -0.15, 0.188, cap);
}

// OID 138687 wraps around the low semicircular lecture room. Use the
// intermediate civic vertices to keep the curvature and tapered joints.
function lectureRoom() {
  const arc = [
    [791.5, -163.87],
    [792.61, -163.25],
    [793.77, -162.72],
    [794.97, -162.28],
    [796.2, -161.94],
    [797.46, -161.69],
    [798.72, -161.55],
    [800, -161.5],
    [801.28, -161.55],
    [802.55, -161.7],
    [803.8, -161.95],
    [805.03, -162.3],
    [806.23, -162.74],
    [807.39, -163.27],
    [808.51, -163.89],
    [808.96, -164.17],
  ];
  for (let i = 1; i < arc.length; ++i) {
    const f = new Front(new V(...arc[i - 1]), new V(...arc[i]));
    const w = f.width;
    if (i % 2 === 0 && i < 15) {
      masonry(f, 0, w, -0.136, 3.89, 117 + i);
      masonry(f, 0, w, 10.689, 13.19, 491 + i);
      sash(f, 0, w, 3.89, 10.689, 2, 8, 173 + i);
      f.ledge(0, w, 6.919, 7.351, -0.288, 0.124, lime);
      f.ledge(0, w, 3.724, 3.913, -0.11, 0.192, lime);
      f.ledge(0, w, 10.619, 10.814, -0.122, 0.154, lime);
    } else masonry(f, 0, w, -0.14, 13.19, 427 + i);
    for (const [z, h, d] of [
      [0.32, 0.153, 0.161],
      [3.217, 0.193, 0.137],
      [11.352, 0.21, 0.19],
      [13.011, 0.186, 0.182],
    ])
      f.ledge(-0.016, w + 0.016, z, z + h, -0.074, d, lime);
    f.ledge(-0.023, w + 0.023, 13.165, 13.236, -0.143, 0.188, cap);
    if (i % 2 === 1) f.ledge(w * 0.375, w * 0.62, 3.401, 11.359, -0.021, 0.219, parapet);
  }
  courtWall(new Front(new V(791.63, -181.54), new V(791.5, -163.87)), 5, 3, 13.19);
  const side = new Front(new V(808.96, -164.17), new V(809.07, -181.33));
  const w = side.width / 5;
  for (let i = 0; i < 5; ++i) {
    const a = i * w,
      b = (i + 1) * w;
    masonry(side, a, a + 0.794, -0.139, 13.19, 740 + i);
    masonry(side, b - 0.794, b, -0.139, 13.19, 410 + i);
    let z = -0.139;
    for (let j = 0; j < 3; ++j) {
      const bottom = 1.106 + j * 3.97,
        top = bottom + 2.307;
      masonry(side, a + 0.794, b - 0.794, z, bottom, 443 + j);
      casement(side, a + 0.794, b - 0.794, bottom, top, 67 * i + j);
      z = top;
    }
    masonry(side, a + 0.794, b - 0.794, z, 13.19, 306 + i);
  }
  side.ledge(0, side.width, 12.971, 13.231, -0.14, 0.176, lime);
}

// The civic roof surface already covers the main block and round-ended
// wing. Two raised rectangles on it are OIDs 138696 and 138697. Their
// footprints and height come from the survey. The seam pattern is inferred.
function roofUpstands() {
  for (const [x, y, w, d, z, angle] of [
    [795.612, -203.803, 2.96, 3.957, 20.79, 0.009],
    [795.769, -211.008, 9.612, 5.816, 20.6, 0.027],
  ]) {
    place(new V(x, y, z), new V(Math.cos(angle), Math.sin(angle)), () => {
      const n = Math.ceil(w / 0.871);
      B(-w / 2, -d / 2, -0.047, w / 2, d / 2, 0.039, cap);
      for (let j = 0; j < n; j++) {
        const l = w * (j / n - 0.5);
        B(l + 0.012, -d / 2 + 0.023, 0.038, l + w / n - 0.014, d / 2 - 0.023, 0.076, shadow);
      }
      for (const side of [-1, 1]) B(-w / 2, (side * d) / 2 - 0.034, 0.021, w / 2, (side * d) / 2 + 0.034, 0.097, cap);
    });
  }
}

function westAnnex() {
  for (const [a, b, n] of [
    [[785.32, -213.01], [789.56, -213.28], 2],
    [[785.33, -218.44], [785.32, -213.01], 2],
    [[789.58, -218.56], [785.33, -218.44], 2],
  ])
    courtWall(new Front(new V(...a), new V(...b)), n, 3, 11.99);
}

export function mcMurrich() {
  crescentFront();
  lectureRoom();
  courtWall(new Front(new V(789.58, -218.56), new V(789.39, -181.56)), 12, 4, 20.11);
  courtWall(new Front(new V(789.1, -224.72), new V(789.11, -218.63)), 2, 4, 20.11);
  courtWall(new Front(new V(809.36, -224.63), new V(789.1, -224.72)), 6, 4, 20.11);
  for (const [x, y, u, v, z] of [
    [789.11, -218.63, 789.58, -218.56, -0.14],
    [789.39, -181.56, 794.56, -181.63, -0.14],
    [802.44, -181.72, 809.07, -181.33, 13.05],
    [802.23, -177.15, 802.44, -181.72, 13.05],
    [794.54, -177.38, 802.23, -177.15, 13.05],
    [794.56, -181.63, 794.54, -177.38, 13.05],
  ])
    closeWall(new Front(new V(x, y), new V(u, v)), z, 20.11);
  westAnnex();
  roofUpstands();
}
