import { Dice, slabs, hedge, rosette } from '../buildings/design.js';
import { V, clamp, duplicate, copyRows, extend, resize, append } from '../../../engine/geometry/math.js';
import { M, group, scene } from '../../../engine/geometry/context.js';
import { quad, B as _B, tile, box, rod, pole, PI } from '../core/geometry.js';
import { court as _court, spur } from '../../../simulation/campus/trail.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { campusLawn } from './turf.js';
import { Vertex, VertexBuffer } from '../../../engine/geometry/buffer.js';
import { Tree } from './grove.js';
import { modelCount, Broad, Sugar, Linden, Crimson, Open, Oak, Norway, Chestnut, Plane } from './tree-sites.js';

export const left = 531.863;

export const right = 535.113;

export const rearOuter = 545.779;

export const steelFrame = 0x31302f;

// Fill the cut-back portions of the old rectangular sand bed with a
// low, uneven turf shoulder and a band of exposed earth next to the setts.
export function shoulders(lo, hi, from, to, across, section) {
  let n = Math.trunc(Math.ceil((to - from) / 0.228));
  let d = new Dice((lo * 1271) >>> 0);
  for (let s of [1, -1]) {
    let prev = Array.from({ length: 3 }, () => new V());
    let previous = 0;
    for (let i = 0; i <= n; ++i) {
      let t = from + ((to - from) * i) / n;
      let bounds = section(t);
      let inward = s > 0 ? bounds.lo : bounds.hi;
      let pt = (u, z) => {
        let x = (s > 0 ? lo : hi) + s * u;
        return across ? new V(t, x, z) : new V(x, t, z);
      };
      let width = inward + 0.013,
        lip = width * clamp(d.sample(0.086, 0.231) / width, 0.14, 0.9);
      let row = [pt(-0.013, 0.1385), pt(inward - lip, d.sample(0.14, 0.153)), pt(inward, 0.139)];
      if (i && Math.max(previous, inward) > 0.001) {
        for (let k = 0; k < 2; ++k) {
          let soil = new M(d.tint(k ? 0x5e4e38 : 0x445328, 0.132), -0.693);
          if (Math.trunc(s > 0) != Math.trunc(across)) {
            quad(prev[k].clone(), prev[k + 1].clone(), row[k + 1].clone(), row[k].clone(), duplicate(soil));
          } else {
            quad(prev[k].clone(), row[k].clone(), row[k + 1].clone(), prev[k + 1].clone(), duplicate(soil));
          }
        }
      }
      copyRows(row, 3, prev);
      previous = inward;
    }
  }
}

export function rearPavers(x0, x1, y0, y1, grade, across, rng) {
  let run = across ? x1 - x0 : y1 - y0,
    width = across ? y1 - y0 : x1 - x0;
  let lanes = Math.max(1, Math.trunc(Math.round(width / 0.307)));
  let pitch = width / lanes;
  let turn = across && x0 == right && y0 > 180;
  let at = (u, t, z) => {
    if (!across) {
      u = _court(y0 + t).map(u, width);
    }
    if (turn) {
      u = spur(x0 + t).map(u, width);
    }
    return new V(x0 + (across ? t : u), y0 + (across ? u : t), z);
  };
  if (!across) {
    shoulders(x0, x1, y0, y1, false, _court);
  }
  if (turn) {
    shoulders(y0, y1, x0, x1, true, spur);
  }
  _B(x0, y0, 0.071, x1, y1, grade - 0.008, new M(0x726e64, 0.076));
  let dark = new M(0x655d53, 0.06);
  for (let i = 0; i < lanes; i++) {
    let edge = i == 0 || i + 1 == lanes;
    let u = i * pitch + 0.0017;
    let a = 0;
    while (a < run - 0.049) {
      let length = edge ? 0.366 : pitch * rng.pick([1, 1, 2, 2, 2]);
      if (!edge && a == 0 && i % 2) {
        length = 0.5 * pitch;
      }
      let t = run - a - length < 0.143 ? run : a + length;
      if (t - a < 0.048) {
        break;
      }
      let l = u + rng.sample(-0.0008, 0.0011),
        r = u + pitch - rng.sample(0.0026, 0.0047);
      let b = a + 0.0023,
        h = t - 0.0028;
      let lip = rng.sample(0.0027, 0.0052),
        gap = grade - 0.0081,
        z = grade + rng.sample(-0.0017, 0.0014);
      let p = at(l, b, gap),
        q = at(r, b, gap),
        u1 = at(r, h, gap),
        s = at(l, h, gap);
      let A = at(l + lip, b + lip, z + rng.sample(-0.0008, 0.0007));
      let B = at(r - lip, b + lip, z + rng.sample(-0.0009, 0.0013));
      let C = at(r - lip, h - lip, z + rng.sample(-0.0007, 0.0008));
      let D = at(l + lip, h - lip, z + rng.sample(-0.0012, 0.0014));
      let hue = rng.tint(rng.pick([0xa9a8a5, 0x969692, 0xa3a3a1, 0xbab9b3, 0xa5a5a2, 0x989797]), 0.084);
      let slate = tile('sidewalk', 2.1, hue);
      if (across) {
        [B, D] = [D, B];
        [q, s] = [s, q];
      }
      quad(A.clone(), B.clone(), C.clone(), D.clone(), duplicate(slate));
      let side = tile('curb', 2.35, blendColour(hue, 0x584940, 0.18));
      quad(p.clone(), q.clone(), B.clone(), A.clone(), duplicate(side));
      quad(q.clone(), u1.clone(), C.clone(), B.clone(), duplicate(side));
      quad(u1.clone(), s.clone(), D.clone(), C.clone(), duplicate(side));
      quad(s.clone(), p.clone(), A.clone(), D.clone(), duplicate(side));
      if (rng.sample() < (edge ? 0.336 : 0.137)) {
        let where = at(rng.sample(l + 0.037, r - 0.035), b, grade - 0.003);
        let dir = new V(0.003, 0.005, 0.002);
        quad(
          where.sub(dir),
          where.add(Y.scale(0.007)),
          where.add(dir),
          where.add(Z.scale(0.004)),
          rng.sample() < 0.64 ? duplicate(dark) : new M(0xb4a594, 0.087),
        );
      }
      a = t;
    }
  }
}

export function rearFence(p, q) {
  let n = Math.max(1, Math.trunc(Math.round(q.sub(p).len() / 0.135)));
  let ox = new M(0x282c2d, 0.259);
  for (let i = 0; i <= n; i++) {
    let a = p.add(q.sub(p).scale(i / n));
    let post = i == 0 || i == n || i % 13 == 0;
    let r = post ? 0.027 : 0.013;
    box(a.sub(new V(r, r, 0.018)), a.add(new V(r, r, post ? 1.093 : 1.018)), duplicate(ox));
  }
  for (let h of [0.172, 0.946]) {
    box(p.add(new V(-0.016, -0.016, h)), q.add(new V(0.016, 0.016, h + 0.034)), duplicate(ox));
  }
}

export function rearBench(y) {
  let x = 531.364;
  let iron = new M(0xadafa9, 0.367);
  let d = new Dice((y * 17221) >>> 0);
  for (let p of [y - 0.842, y + 0.842]) {
    rod(new V(x - 0.169, p, 0.157), new V(x + 0.025, p, 0.531), 0.034, duplicate(iron), 7);
    rod(new V(x + 0.192, p, 0.157), new V(x + 0.053, p, 0.531), 0.031, duplicate(iron), 7);
    rod(new V(x - 0.173, p, 0.529), new V(x + 0.238, p, 0.529), 0.025, duplicate(iron), 7);
    rod(new V(x - 0.169, p, 0.514), new V(x - 0.307, p, 1.021), 0.031, duplicate(iron), 7);
    rod(new V(x + 0.21, p, 0.537), new V(x + 0.21, p, 0.796), 0.027, duplicate(iron), 7);
    rod(new V(x + 0.21, p, 0.791), new V(x - 0.233, p, 0.791), 0.026, duplicate(iron), 7);
    _B(x - 0.208, p - 0.036, 0.126, x + 0.229, p + 0.036, 0.186, new M(0x626362));
    for (let u of [x - 0.147, x + 0.163]) {
      pole(u, p, 0.182, 0.193, 0.022, duplicate(iron), 8);
      pole(u, p, 0.192, 0.204, 0.017, new M(0x817e75), 6);
    }
  }
  for (let i = 0; i < 5; i++) {
    let a = x - 0.195 + i * 0.09;
    _B(a, y - 0.971, 0.535, a + 0.083, y + 0.971, 0.588, new M(d.tint(0x8b7c71, 0.126), -0.718));
  }
  for (let i = 0; i < 4; i++) {
    let z = 0.636 + i * 0.103,
      a = x - 0.163 - 0.029 * i;
    _B(a - 0.048, y - 0.971, z, a + 0.017, y + 0.971, z + 0.089, new M(d.tint(0x84776f, 0.122), -0.718));
    for (let p of [y - 0.84, y + 0.84]) {
      rod(new V(a, p, z + 0.049), new V(a + 0.026, p, z + 0.049), 0.014, duplicate(iron), 6);
    }
  }
}

export function rearLight(x, y) {
  let post = new M(0x2a2928, 0.243);
  pole(x, y, 0.139, 0.211, 0.18, new M(0x989594, 0.178), 9);
  pole(x, y, 0.185, 0.378, 0.118, duplicate(post), 9);
  rod(new V(x, y, 0.31), new V(x, y, 4.17), 0.078, duplicate(post), 10, 0.052);
  pole(x, y, 4.091, 4.253, 0.113, duplicate(post), 10);
  pole(x, y, 4.234, 4.82, 0.127, new M(0xf5e5bd, 1.791), 12);
  pole(x, y, 4.803, 4.872, 0.182, duplicate(post), 11);
  rod(new V(x, y, 4.871), new V(x, y, 4.995), 0.184, duplicate(post), 10, 0.036);
}

export function soil(x, y, radius, d) {
  let n = 25;
  let start = d.sample(0, 2 * PI);
  let rim = (i, scale, h) => {
    let a = start + (i * 2 * PI) / n;
    let t = radius * scale * (0.967 + 0.057 * Math.cos(a * 3.1) + 0.017 * Math.sin(a * 5.7));
    return new V(x + t * Math.cos(a), y + t * Math.sin(a), h);
  };
  let colour = d.pick([0x514234, 0x45372c, 0x544132, 0x584833]);
  for (let i = 0; i < n; i++) {
    let a = rim(i, 1, 0.137),
      b = rim(i + 1, 1, 0.137);
    let c = rim(i + 1, 0.756, 0.177),
      q = rim(i, 0.756, 0.177),
      o = new V(x, y, 0.205);
    quad(o.clone(), q.clone(), c.clone(), c.clone(), new M(d.tint(colour, 0.103), -0.693));
    quad(q.clone(), a.clone(), b.clone(), c.clone(), new M(d.tint(colour, 0.143), -0.693));
  }
}

export function rearBuild() {
  group('Whitney Hall / path to the east court');
  let r = new Dice(8924476);
  rearPavers(left, right, 147.61, 214.164, 0.145, false, r);
  for (let west of [true, false]) {
    let edge = (y) => {
      let bend = _court(y);
      return new V(west ? left + bend.lo : right - bend.hi, y, 0.141);
    };
    for (let y = 147.615; y < 214; y += 0.483) {
      if (y > 183.376 && y < 187.8) {
        continue;
      }
      if (!west && y < 150.534) {
        continue;
      }
      if (west && ((y > 153.126 && y < 155.97) || (y > 197.07 && y < 199.92))) {
        continue;
      }
      let a = edge(y),
        b = edge(y + 0.476),
        out = X.scale(west ? -0.018 : 0.018);
      if (!west) {
        [a, b] = [b, a];
      }
      let kerb = new M(0x88847d, 0.0214);
      quad(a.clone(), b.clone(), b.add(out), a.add(out), duplicate(kerb));
      quad(a.add(out), b.add(out), b.add(out).sub(Z.scale(0.037)), a.add(out).sub(Z.scale(0.037)), duplicate(kerb));
    }
  }
  rearPavers(right, rearOuter, 147.61, 150.532, 0.145, true, r);
  rearPavers(right, rearOuter, 183.87, 187.8, 0.145, true, r);
  rearPavers(528.884, left, 183.87, 187.8, 0.145, true, r);
  rearPavers(519.411, 528.884, 183.87, 187.8, 0.161, true, r);
  slabs(515.995, 527.815, 187.8, 192.973, 0.166, 0.298, 0.431, 0xafa69b, 0.006, true);
  slabs(521.361, 527.08, 179.598, 183.866, 0.164, 0.333, 0.473, 0xb4a99f, 0.006, true);
  slabs(left, right, 214.164, 225.634, 0.145, 0.467, 0.518, 0xb3ada6, 0.006, true);
  slabs(490.927, 519.41, 185.159, 187.503, 0.166, 0.521, 0.51, 0xb4aea8, 0.008, true);
  for (let [lo, hi] of [
    [168.45, 185.151],
    [187.508, 204.218],
  ]) {
    slabs(492.371, 493.692, lo, hi, 0.167, 0.514, 0.53, 0xb0a599, 0.006, true);
    slabs(512.41, 513.726, lo, hi, 0.165, 0.527, 0.536, 0xada798, 0.006, true);
    let y = lo < 175 ? lo : hi - 1.286;
    slabs(493.693, 512.404, y, y + 1.28, 0.162, 0.533, 0.42, 0xbdb4a8, 0.006, true);
    let a = lo < 175 ? lo + 1.311 : lo + 0.027,
      b = lo < 175 ? hi - 0.042 : hi - 1.326;
    _B(493.735, a, 0.118, 512.382, b, 0.163, new M(0x40562e, -0.693));
    for (let x of [495.277, 510.714]) {
      hedge(new V(x - 0.844, a + 0.716, 0.161), new V(x + 0.833, a + 0.716, 0.161), 0.693, 0.67, 0x436332, 21);
      hedge(new V(x - 0.871, b - 0.781, 0.161), new V(x + 0.854, b - 0.781, 0.161), 0.668, 0.716, 0x36492b, 21);
    }
  }
  for (let y of [184.432, 188.151]) {
    rearLight(497.511, y);
    rearLight(511.897, y);
  }
  for (let y of [183.732, 187.949]) {
    rearFence(new V(529.369, y, 0.145), new V(531.649, y, 0.145));
    let lo = y < 185 ? 179.296 : y,
      hi = y < 185 ? y : 193.434;
    rearFence(new V(529.369, lo, 0.145), new V(529.369, hi, 0.145));
  }
  for (let y of [153.314, 167.644, 181.102, 193.854, 209.387]) {
    rearLight(535.552, y);
  }
  for (let y of [154.79, 198.74]) {
    slabs(530.881, left, y - 1.173, y + 1.173, 0.145, 0.336, 0.455, 0xb6aba3, 0.006, true);
    rearBench(y);
  }
  for (let [low, high] of [
    [150.621, 179.393],
    [193.387, 218.915],
  ]) {
    _B(529.173, low, 0.072, 530.872, high, 0.139, new M(0x45352c, -0.693));
    _B(530.877, low, 0.071, 531.847, high, 0.132, new M(0x43582c, -0.693));
  }
  campusLawn(right + 0.006, rearOuter - 0.011, 150.549, 183.837, 0.14);
  campusLawn(right + 0.006, rearOuter - 0.011, 187.821, 206.087, 0.14);
  campusLawn(right + 0.008, rearOuter - 0.011, 139.762, 147.587, 0.141);
  for (let p of [
    new V(530.953, 176.118, 0.719),
    new V(530.899, 194.087, 0.832),
    new V(535.977, 191.482, 0.837),
    new V(536.112, 202.688, 0.907),
    new V(540.313, 156.215, 0.776),
    new V(541.141, 165.697, 0.684),
    new V(539.629, 175.123, 0.777),
    new V(541.219, 193.744, 0.744),
    new V(541.657, 181.647, 1.23),
  ]) {
    soil(p.x, p.y, p.z, r);
  }
}

export function clump(out, id, near) {
  let first = scene.v.length;
  let d = new Dice((1149321 + (Math.imul(id >>> 0, 2941) >>> 0)) >>> 0);
  if (near) {
    rosette(new V(0, 0, 0.008), 1.106, 16, d);
    rosette(new V(-0.185, 0.248, 0.019), 0.882, 11, d);
    rosette(new V(0.187, -0.186, 0.012), 0.827, 9, d);
  }
  for (let j = 0; j < (near ? 23 : 11); j++) {
    let a = j * 2.39996;
    let u = new V(Math.cos(a), Math.sin(a), 0),
      side = Z.cross(u);
    let base = u.scale(d.sample(0.02, 0.137)),
      mid = base.add(u.scale(d.sample(0.081, 0.216))).add(Z.scale(d.sample(0.202, 0.449)));
    let width = side.scale(d.sample(0.049, 0.091)),
      tip = mid.add(u.scale(d.sample(0.116, 0.237))).sub(Z.scale(d.sample(0.081, 0.192)));
    let crease = mid.sub(Z.scale(0.031));
    let colour = d.pick([0x375928, 0x466731, 0x456534, 0x496d2d]);
    quad(mid.sub(width), tip.clone(), crease.clone(), base.clone(), new M(colour, -0.76));
    quad(crease.clone(), tip.clone(), mid.add(width), base.clone(), new M(d.tint(colour, 0.064), -0.76));
  }
  if (id != 1) {
    for (let j = 0; j < (near ? 4 : 2); j++) {
      let p = new V(d.sample(-0.317, 0.311), d.sample(-0.317, 0.311), d.sample(0.356, 0.531));
      let u = new V(Math.cos(j * 1.14), Math.sin(j * 1.14), d.sample(0.031, 0.367));
      if (near) {
        rod(new V(p.x * 0.59, p.y * 0.569, 0.029), p.clone(), 0.0033, new M(0x39562a), 4, 0.002);
      }
      for (let k = 0; k < 5; k++) {
        let t = (2 * PI * k) / 5;
        let v = Z.cross(u)
          .scale(Math.sin(t))
          .add(u.scale(Math.cos(t)));
        let t1 = p.add(v.scale(0.029)).add(Z.scale(0.014)),
          w = Z.cross(v).scale(0.018);
        quad(p.clone(), t1.sub(w), t1.add(v.scale(0.019)), t1.add(w), new M(0xe6e4cf, 0.089));
      }
    }
  }
  extend(out, scene.v.slice(first), scene.v.length - first);
  resize(scene.v, first, () => new Vertex());
}

export function rearPlant(g) {
  let base = g.high.length >>> 0;
  for (let j = 0; j < 4; j++) {
    clump(append(g.high, new VertexBuffer()), j, true);
    clump(append(g.low, new VertexBuffer()), j, false);
  }
  let d = new Dice(427002);
  for (let [low, high] of [
    [150.621, 179.393],
    [193.387, 218.915],
  ]) {
    for (let x of [529.667, 530.211, 530.663]) {
      for (let y = low + 0.423; y < high - 0.272; y += d.sample(0.329, 0.616)) {
        if (x < 530.321 && y > 173.372 && y < 178.201) {
          continue;
        }
        if (x > 530.1 && (Math.abs(y - 176.118) < 0.631 || Math.abs(y - 194.087) < 0.736)) {
          continue;
        }
        let scale = d.sample(0.559, 0.954);
        g.placements.push(
          new Tree(
            (base + (d.next() % 4)) >>> 0,
            new V(x + d.sample(-0.17, 0.128), y, 0.139),
            d.sample(0, 2 * PI),
            scale,
            scale * d.sample(1, 1.38),
            20,
          ),
        );
      }
    }
  }
}

export function treesAlongPath(g) {
  if (g.high.length < modelCount) {
    return;
  }
  let tree = (x, y, model, s, a, height) => {
    g.placements.push(new Tree(model >>> 0, new V(x, y, 0.14), a, s, height, x > 530 ? 0 : 29));
  };
  tree(497.887, 178.8, Broad, 0.837, 2.833, 0.991);
  tree(505.671, 174.483, Sugar, 0.917, 0.553, 1.048);
  tree(507.991, 195.114, Linden, 0.919, 1.35, 1.115);
  tree(499.544, 199.257, Crimson, 0.814, 1.923, 0.987);
  tree(476.233, -37.661, Linden, 0.714, 2.41, 1.13);
  tree(478.419, -51.566, Broad, 0.831, 4.413, 1.11);
  tree(492.487, -29.351, Linden, 0.615, 2.355, 1.091);
  tree(540.667, 135.42, Linden, 1.11, 2.37, 1.141);
  tree(541.227, 144.17, Open, 0.917, 1.534, 1.121);
  tree(540.313, 156.215, Broad, 1.043, 0.931, 1.125);
  tree(541.141, 165.697, Oak, 1.098, 3.826, 1.147);
  tree(539.629, 175.123, Norway, 1.015, 5.026, 1.19);
  tree(541.657, 181.647, Open, 1.038, 0.63, 1.042);
  tree(535.977, 191.482, Oak, 0.987, 4.139, 1.166);
  tree(541.219, 193.744, Open, 1.18, 1.391, 1.15);
  tree(536.112, 202.688, Chestnut, 1.061, 5.544, 1.046);
  tree(541.814, 205.696, Sugar, 0.97, 0.278, 1.164);
  tree(540.615, 214.249, Plane, 1.177, 0.413, 1.191);
  tree(539.851, 222.581, Norway, 0.877, 1.688, 0.96);
  let lean = (mesh) => {
    for (let p of mesh) {
      let s = p.p.z * 0.164;
      let forward = p.p.x + s,
        d = 1;
      if (forward < -0.37) {
        let u = forward + 0.37;
        d = 1 / (1 + u * u * 6.25);
        forward = -0.37 + Math.atan(u * 2.5) * 0.4;
      }
      p.p.x = forward;
      p.n = new V(p.n.x / d, p.n.y, p.n.z - 0.164 * p.n.x).unit();
    }
    return mesh;
  };
  let bent = g.high.length >>> 0;
  let high = lean(duplicate(g.high[Open])),
    low = lean(duplicate(g.low[Open]));
  g.high.push(high);
  g.low.push(low);
  g.placements.push(new Tree(bent, new V(530.953, 176.118, 0.14), 0.011, 1.014, 1.151, 0));
  g.placements.push(new Tree(bent, new V(530.899, 194.087, 0.14), -0.013, 1.294, 1.205, 0));
}
