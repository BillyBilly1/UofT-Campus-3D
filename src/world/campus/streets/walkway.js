import { easeBand } from '../../../simulation/campus/scene.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { B, tile, face, quad, rod, PI, ring, pole, iron2, silver } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { glazing, upperPane, shopPane } from '../buildings/interiors.js';
import { Dice, Wall, rosette, hedge, slabs } from '../buildings/design.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { shoulders } from '../landscape/context-garden.js';
import { field } from '../../../simulation/campus/trail.js';
import { campusLawn } from '../landscape/turf.js';

export const steelGray = 0x5b626a;

export const walkwayBrick = 0xba9c7c;

export const walkwayFirst = 486.337;

export const last = 545.78;

export function line(x) {
  return (
    121.552 +
    0.211 * easeBand(x, 493, 503) -
    0.86 * easeBand(x, 506, 521) -
    0.322 * easeBand(x, 520, 535) +
    0.084 * easeBand(x, 536, 542)
  );
}

export function walkwayHalf(x) {
  return 1.297 + 0.761 * (1 - easeBand(x, walkwayFirst, 492.3)) + 0.38 * easeBand(x, 532, 544);
}

export function grate(x, y, w) {
  let zinc = new M(0x9bb4c9, 0.412),
    frame = new M(0x8399ae, 0.344),
    rim = new M(0x637a8e, 0.278);
  B(x, y + 0.072, 0.071, x + w, y + 1.08, 0.176, new M(0x2b2927));
  B(x + 0.016, y + 0.994, 0.123, x + w - 0.014, y + 1.146, 0.293, tile('grit', 2.552, 0x9c8f80));
  B(x, y + 0.035, 0.154, x + w, y + 0.147, 0.608, new M(0x3f4245));
  let at = new V(x, y + 0.083, 0.621),
    front = new V(0, 1.038, -0.289);
  for (let q of [0, w - 0.041]) {
    let p = at.add(X.scale(q));
    face(p.clone(), front.clone(), X.scale(0.041), duplicate(frame));
    face(p.clone(), front.clone(), Z.scale(-0.052), duplicate(rim));
    face(p.add(X.scale(0.041)), front.clone(), Z.scale(-0.052), duplicate(rim));
    let a = p.sub(Z.scale(0.044)),
      b = a.add(front);
    quad(a.clone(), b.clone(), new V(b.x, b.y, 0.173), new V(a.x, a.y, 0.173), tile('bed', 1.963, 0x988d81));
  }
  let n = Math.trunc((w - 0.058) / 0.033);
  for (let i = 0; i < n; i++) {
    let p = at.add(X.scale(0.041 + ((w - 0.08) * i) / n));
    face(p.clone(), front.clone(), X.scale(0.0045), duplicate(zinc));
    face(p.clone(), front.clone(), Z.scale(-0.026), duplicate(i % 4 ? frame : rim));
    face(p.add(X.scale(0.0045)), front.clone(), Z.scale(-0.026), duplicate(frame));
  }
  for (let i = 0; i < 26; i++) {
    let p = at.add(front.scale(i / 25.0)).sub(Z.scale(0.003));
    if (!i || i == 25) {
      face(p.clone(), X.scale(w), Y.scale(0.033), duplicate(frame));
      face(p.add(Y.scale(0.031)), X.scale(w), Z.scale(-0.042), duplicate(rim));
    } else {
      face(p.clone(), X.scale(w), Y.scale(0.004), duplicate(zinc));
      face(p.clone(), X.scale(w), Z.scale(i % 6 ? -0.011 : -0.021), duplicate(rim));
      face(p.add(Y.scale(0.004)), X.scale(w), Z.scale(-0.011), duplicate(frame));
    }
  }
  for (let x0 of [w * 0.333, w * 0.666]) {
    let p = at.add(X.scale(x0)).add(Z.scale(0.002));
    face(p.clone(), X.scale(0.012), front.clone(), duplicate(zinc));
    face(p.clone(), front.clone(), Z.scale(-0.041), duplicate(rim));
    for (let u of [0.135, 0.854]) {
      rod(p.add(front.scale(u)), p.add(front.scale(u)).add(Z.scale(0.011)), 0.017, duplicate(frame), 6);
    }
  }
  for (let u of [0.064, w - 0.097]) {
    for (let j = 0; j < 2; j++) {
      let m = at.add(front.scale(j ? 0.926 : 0.033)).add(X.scale(u));
      rod(m.clone(), m.add(Z.scale(0.012)), 0.036, duplicate(rim), 9);
      rod(m.add(Z.scale(0.013)), m.add(Z.scale(0.024)), 0.018, duplicate(zinc), 6);
    }
  }
  block(x, y + 0.044, x + w, y + 1.109);
}

// Top-hung glazed vent, with a recessed jamb, rubber seat and two
// scissor stays. Each extrusion follows the same sash rotation.
export function vent(f, left, right, depth, z, top, open, upper) {
  let reveal = new M(0x313740, 0.284),
    sash = new M(0x414955, 0.225),
    seal = new M(0x1b1f24, 0.064),
    stainless = new M(0x8198ac, 0.516);
  f.frame(left, right, depth - 0.023, depth + 0.091, z, top, 0.047, duplicate(reveal));
  f.panel(left + 0.04, right - 0.04, depth + 0.014, z + 0.036, top - 0.037, new M(0x1b2026));
  let width = right - left - 0.11,
    height = top - z - 0.11;
  let rise = Math.sqrt(height * height - open * open);
  let v = new V(0, -open, rise).unit(),
    u = X.scale(-1),
    n = u.cross(v).unit();
  let foot = f.p(right - 0.055, depth - open - 0.035, top - 0.055 - rise);
  let bar = (p, along, across) => {
    face(p.clone(), along.clone(), across.clone(), duplicate(sash));
    face(p.sub(n.scale(0.044)), along.clone(), across.clone(), duplicate(reveal));
    face(p.clone(), along.clone(), n.scale(-0.044), duplicate(reveal));
    face(p.add(across), along.clone(), n.scale(-0.044), duplicate(sash));
    face(p.clone(), across.clone(), n.scale(-0.044), duplicate(seal));
    face(p.add(along), across.clone(), n.scale(-0.044), duplicate(seal));
  };
  let frame = 0.05;
  for (let x of [0, width - frame]) {
    bar(foot.add(u.scale(x)), v.scale(height), u.scale(frame));
  }
  for (let h of [0, height - frame]) {
    bar(foot.add(u.scale(frame)).add(v.scale(h)), u.scale(width - 2 * frame), v.scale(frame));
  }
  face(
    foot.add(u.add(v).scale(frame)).sub(n.scale(0.021)),
    u.scale(width - 2 * frame),
    v.scale(height - 2 * frame),
    glazing(upper ? upperPane : shopPane),
  );
  for (let x of [0.011, width - 0.011]) {
    let joint = foot
      .add(u.scale(x))
      .add(v.scale(height * 0.23))
      .sub(n.scale(0.041));
    let post = new V(joint.x, f.p(0, depth + 0.03, 0).y, joint.z + 0.139);
    rod(joint.clone(), post.clone(), 0.009, duplicate(stainless), 6);
    rod(post.sub(Z.scale(0.24)), joint.add(v.scale(0.153)), 0.009, duplicate(stainless), 6);
    rod(post.sub(X.scale(0.013)), post.add(X.scale(0.013)), 0.017, duplicate(sash), 7);
  }
}

// Recessed grey mortar, the broken arrises of the base courses and
// narrow brick slips laid crosswise immediately beneath the window.
export function walkwaySill(f, l, r) {
  let stone = new Dice((61 * l) >>> 0);
  f.panel(l, r, -0.051, 0.147, 1.282, new M(0x897967));
  for (let row = 0; row < 14; row++) {
    let pitch = 0.081,
      z = 0.147 + row * pitch + 0.004,
      top = z + pitch - 0.008;
    for (let x = l - (row & 1) * 0.1125; x < r; x += 0.225) {
      let a = Math.max(l, x + 0.004),
        b = Math.min(r, x + 0.221);
      if (b - a < 0.025) {
        continue;
      }
      let d = stone.sample(-0.072, -0.064);
      let die = stone.sample();
      let hue = stone.tint(0xc2ae95, die < 0.061 ? 0.191 : 0.079);
      if (!row) {
        hue = blendColour(hue, 0x443a30, 0.166);
      }
      let split = die < 0.031 ? stone.sample(0.011, 0.064) : stone.sample(0.0003, 0.003);
      let notch = Math.min(split * stone.sample(1.13, 1.91), 0.56 * (b - a));
      let p = f.p(a, d, z),
        q = f.p(b, d, z),
        u = f.p(a, d, top);
      let v = f.p(b, d, top - split),
        w = f.p(b - notch, d, top),
        depth = Y.scale(d + 0.05);
      quad(p.clone(), u.clone(), v.clone(), q.clone(), new M(hue));
      quad(u.clone(), w.clone(), v.clone(), v.clone(), new M(hue));
      let core = blendColour(hue, die < 0.031 ? 0xa4633e : 0x6e5a4d, die < 0.031 ? 0.569 : 0.26);
      quad(v.clone(), w.clone(), w.add(depth), v.add(depth), new M(core));
      quad(p.clone(), q.clone(), q.add(depth), p.add(depth), new M(core));
      quad(u.clone(), w.clone(), w.add(depth), u.add(depth), new M(hue));
      quad(p.clone(), u.clone(), u.add(depth), p.add(depth), new M(core));
      quad(q.clone(), v.clone(), v.add(depth), q.add(depth), new M(core));
    }
  }
  f.part(l, r, -0.112, 0.079, 1.282, 1.371, tile('grit', 2.082, 0x84715f));
  let pieces = Math.max(1, Math.trunc(Math.round((r - l) / 0.089)));
  for (let i = 0; i < pieces; i++) {
    let a = l + ((r - l) * i) / pieces,
      b = l + ((r - l) * (i + 1)) / pieces;
    f.part(
      a + 0.003,
      b - 0.003,
      stone.sample(-0.139, -0.132),
      -0.102,
      1.291,
      1.367,
      new M(stone.tint(0xb9a18c, 0.112), 0.059),
    );
  }
}

export function pictureWall() {
  group('Ferguson / garden windows and air wells');
  block(480.611, 116.49, 544.195, 117.953);
  let f = new Wall(117.347, -1);
  let r = new Dice(30647);
  let dark = new M(0x323437, 0.307),
    metal = new M(0x879298, 0.316);
  f.part(480.677, 505.09, 0.449, 1.904, 0.142, 7.349, tile('buff', 2.517, 0xb49979));
  f.part(505.026, 544.108, 0.736, 2.327, 0.143, 10.507, tile('buff', 2.517, 0xb49979));
  for (let [l, b, top, n] of [
    [480.688, 505.06, 7.325, 4],
    [505.06, 538.632, 10.517, 5],
  ]) {
    let step = (b - l) / n;
    f.part(l, b, -0.013, 0.886, 0.103, 1.317, tile('buff', 2.316, 0xcdbc9d));
    walkwaySill(f, l, b);
    f.part(l, b, 0.027, 1.171, 3.503, top, tile('buff', 2.52, 0xe5cfaa));
    f.bond(l, b, 3.513, 7.183, -0.005, 0xe3c9a8, 0.223, 0.079);
    f.panel(l, b, 0.0018, 3.513, 7.183, new M(0xa99a88));
    f.part(l, b, -0.063, 2.48, top, top + 0.085, metal);
    for (let i = 0; i < Math.trunc(n); i++) {
      let a = l + i * step,
        q = a + step;
      let bay = a < 486.7;
      let front = bay ? -0.536 : -0.126;
      let h = bay ? 3.493 : 3.478;
      if (bay) {
        f.part(a, q, -0.584, 0.998, 0.773, 0.991, metal);
        f.part(a, q, -0.594, 1.014, 3.48, 3.682, new M(steelGray));
        f.part(a, a + 0.308, -0.574, 1.036, 0.83, 3.681, duplicate(dark));
        f.part(q - 0.244, q, -0.572, 1.036, 0.83, 3.676, duplicate(dark));
        f.part(a + 0.211, q - 0.234, -0.488, 0.506, 0.941, 1.242, new M(0x66462e));
        for (let k = 0; k < 4; k++) {
          let x = a + 0.73 + 1.317 * k;
          let p = f.p(x, -0.157, 1.238);
          rod(p.clone(), p.add(Z.scale(0.207)), 0.107, new M(r.pick([0x343535, 0x8a5940, 0x3c3430])), 12, 0.163);
          rosette(p.add(Z.scale(0.208)), r.sample(0.684, 1.154), 22, r);
        }
      }
      f.panel(a + 0.113, q - 0.113, 0.019, 1.338, h, new M(r.pick([0x272a29, 0x3a3936, 0x2e2e30, 0x3e4140])));
      for (let j = 0; j < 3; j++) {
        let k = (step - 0.44) / 3,
          d = a + 0.231 + j * k;
        if (!bay && j == 1) {
          f.part(d, d + k, front - 0.008, 0.059, 1.362, h, duplicate(dark));
          f.frame(d, d + k, front - 0.046, front, 1.35, h, 0.041, metal);
        } else {
          if (!bay && j == 0 && (i == 1 || i == 3)) {
            vent(f, d, d + k, front, 1.362, h, 0.178, false);
          } else {
            f.glass(d, d + k, front, 1.362, h, 1, 0.073, 0x39424a);
          }
          if (!bay && r.sample() < 0.52) {
            f.panel(d + 0.057, d + k - 0.079, front + 0.036, h - r.sample(0.358, 1.373), h - 0.046, new M(0x51504a));
          }
        }
      }
      f.part(a - 0.077, a + 0.226, -0.182, 0.182, 1.042, h + 0.38, metal);
      f.part(a - 0.033, a + 0.167, -0.26, -0.159, 1.053, h + 0.377, new M(steelGray));
      f.part(q - 0.224, q, -0.158, 0.118, 1.356, h, new M(steelGray));
      f.part(a, q, -0.204, -0.023, h - 0.064, h + 0.037, new M(0x363735));
      f.part(a - 0.045, a + 0.107, -0.144, 0.051, h + 0.357, top + 0.032, new M(steelGray));
      f.part(a + 0.027, q, -0.194, -0.143, 1.317, 1.367, new M(0x9eabb4, 0.44));
      for (let z of [1.528, 2.412, 3.278]) {
        f.line(a + 0.075, -0.264, z, a + 0.075, -0.279, z, 0.011, new M(0xbbc2c5), 7);
        f.line(q - 0.099, -0.159, z, q - 0.099, -0.178, z, 0.011, new M(0xa4aab1), 7);
      }
      let mid = (a + q) * 0.5;
      let x = mid + 0.43;
      f.part(x - 0.79, x - 0.675, -0.128, 0.002, 5.133, 6.96, new M(0xc1ae91, 0.057));
      f.part(x + 0.675, x + 0.793, -0.128, 0.002, 5.133, 6.96, new M(0xb6a287, 0.057));
      f.part(x - 0.792, x + 0.794, -0.172, 0.002, 6.928, 7.04, new M(0xe1cbad, 0.057));
      f.part(x - 0.792, x + 0.794, -0.155, 0.002, 5.053, 5.149, new M(0x9c9894, 0.057));
      let gap = i % 3 == 1 ? 0.277 : i % 3 == 0 ? 0.024 : 0.176;
      vent(f, x - 0.681, x + 0.68, -0.038, 5.135, 6.943, gap, true);
      let side = a + 0.046;
      for (let d of [-0.211, -0.189]) {
        f.part(side - 0.061, side + 0.071, d, d + 0.023, h + 0.047, 7.183, new M(0x647c94, 0.341));
      }
      f.part(side - 0.079, side + 0.081, -0.197, -0.072, h + 0.064, 7.169, new M(0x4d6174, 0.309));
      for (let z of [4.279, 5.693, 6.84]) {
        f.part(side - 0.092, side + 0.093, -0.221, -0.044, z, z + 0.028, new M(0x8298aa, 0.361));
      }
      if (top > 8) {
        f.part(a, q, -0.081, 0.064, 7.173, 7.233, new M(0x4d5260));
        for (let k = 0; k < 4; k++) {
          let z = 7.229 + ((top - 7.229) * k) / 4;
          f.part(a + 0.206, q - 0.157, -0.047, 0.086, z, z + (top - 7.229) / 4 - 0.016, new M(0xa0a7ab, 0.063));
        }
        f.part(a - 0.03, a + 0.197, -0.19, -0.046, 7.215, top, new M(0x929da4, 0.063));
      }
      let width = bay ? 2.156 : 3.083;
      grate(mid - width * 0.512, 117.398, width);
    }
  }
  f.part(538.631, 544.166, 0.021, 0.828, 0.141, 10.519, tile('buff', 2.433, 0xb89977));
  f.bond(538.623, 544.166, 0.15, 4.717, -0.033, walkwayBrick, 0.229, 0.083);
  f.doors(541.666, -0.186, 0.151, 1.092, 2.771, steelGray, 1);
  f.glass(541.117, 542.211, -0.178, 2.926, 4.409, 1, 0.083, 0x57595c);
  f.part(540.839, 542.498, -0.913, 0.026, 4.393, 4.546, metal);
  for (let x of [539.424, 543.028]) {
    f.part(x - 0.306, x + 0.304, -0.121, 0.049, 1.523, 2.042, new M(0x29292b));
    for (let i = 0; i < 8; i++) {
      f.part(x - 0.311, x + 0.311, -0.142, -0.109, 1.53 + i * 0.066, 1.553 + i * 0.066, metal);
    }
  }
  f.part(544.013, 544.231, -0.036, 0.057, 0.166, 10.551, new M(0x978371));
  for (let j = 0; j < 8; j++) {
    let centres = [486.76, 492.87, 498.967, 505.06, 511.774, 518.489, 525.203, 531.918];
    let x = centres[j] - 0.791;
    hedge(new V(x, 118.252, 0.147), new V(x + 1.596, 118.252, 0.144), 0.582, 0.581, 0x415c2b, 59);
    for (let k = 0; k < 27; k++) {
      rosette(new V(x + r.sample(-0.17, 1.743), r.sample(117.892, 118.907), 0.14), r.sample(0.34, 0.799), 14, r);
    }
  }
}

// Cast setts on a sand bed. Reference 170 at 07:01, 07:22 and 07:37.
// Trim each corner on both sides of a chipped arris. Keeping a vertical
// return down to the bedding is important at low grazing angles.
export function sett(c, wear, gray = false) {
  let raw = gray
    ? wear.pick([0xc5bdb5, 0xcdc7bf, 0xcfc8bf, 0xc0bbb5])
    : wear.pick([0xc8bfb7, 0xc9bdb1, 0xd1c6ba, 0xc4bdb6, 0xccc4b9]);
  let X0 = 0.5 * (c[0].x + c[2].x),
    Y0 = 0.5 * (c[0].y + c[2].y);
  let repair = gray
    ? 0.145 * (0.5 + 0.5 * Math.sin(1.8 * Y0 + 0.2 * X0))
    : 0.104 * (0.5 + 0.5 * Math.sin(1.769 * X0 - 0.724 * Y0));
  let col = wear.tint(raw, wear.sample() < 0.061 ? 0.231 : 0.093);
  let soil = 0;
  if (!gray) {
    let verge = Math.abs(Y0 - line(X0)) / walkwayHalf(X0);
    soil = 0.141 * easeBand(verge, 0.692, 1) + 0.112 * easeBand(X0, 540, 544);
    soil += 0.066 * Math.exp(-Math.pow((Y0 - line(X0) - 0.1) * 2.2, 2)) * easeBand(X0, 535, 542);
  }
  col = blendColour(col, gray ? 0x75767b : 0x736355, repair + soil);
  if (gray) {
    col = blendColour(col, 0x9b9fab, 0.386);
  }
  let pitch = wear.sample(-0.0023, 0.0023),
    slope = wear.sample(-0.0018, 0.0018);
  let inner = Array.from({ length: 8 }, () => new V()),
    rim = Array.from({ length: 8 }, () => new V());
  for (let i = 0; i < 4; i++) {
    let v = c[i].clone();
    v.z += pitch * Math.trunc(i == 1 || i == 2) + slope * Math.trunc(i > 1);
    let a = c[(i + 3) % 4].sub(c[i].clone()).unit(),
      b = c[(i + 1) % 4].sub(c[i].clone()).unit();
    let r = wear.sample(0.0046, 0.0123),
      h = wear.sample(0.0032, 0.0062);
    let chip = wear.sample() < 0.105 ? wear.sample(0.005, 0.019) : 0.0002;
    rim[2 * i] = v.add(a.scale(r)).sub(Z.scale(h));
    rim[2 * i + 1] = v.add(b.scale(r)).sub(Z.scale(h));
    let e = v.add(a.add(b).scale(wear.sample(0.0021, 0.0046)));
    inner[2 * i] = e.add(a.scale(r + chip));
    inner[2 * i + 1] = e.add(b.scale(r + 0.5 * chip));
  }
  let faceMat = tile('sidewalk', 1.635, col);
  for (let i = 1; i < 7; i++) {
    quad(inner[0].clone(), inner[i].clone(), inner[i + 1].clone(), inner[i + 1].clone(), duplicate(faceMat));
  }
  for (let i = 0; i < 8; i++) {
    let j = (i + 1) % 8;
    quad(
      rim[i].clone(),
      rim[j].clone(),
      inner[j].clone(),
      inner[i].clone(),
      new M(blendColour(col, 0x342c23, wear.sample(0.361, 0.624)), 0.076),
    );
    let a = rim[i].clone(),
      b = rim[j].clone();
    a.z = b.z = 0.128;
    quad(a.clone(), b.clone(), rim[j].clone(), rim[i].clone(), new M(wear.pick([0x4a4339, 0x453e36, 0x50473f])));
  }
  let fracture = new Dice((wear.seed ^ 0x76ed2a35) >>> 0);
  let n = ((2 + (wear.next() % ((gray ? 5 : 9) >>> 0))) >>> 0) | 0;
  for (let k = 0; k < n; k++) {
    let u = wear.sample(0.086, 0.91),
      t = wear.sample(0.112, 0.892);
    let p = c[0]
      .scale((1 - u) * (1 - t))
      .add(c[1].scale(u * (1 - t)))
      .add(c[2].scale(u * t))
      .add(c[3].scale((1 - u) * t));
    p.z += pitch * u + slope * t;
    let radius = wear.sample(0.0016, 0.0055),
      z = wear.sample(0.00042, 0.00132);
    let pigment =
      !gray && X0 > 527 && wear.sample() < 0.34
        ? 0xe3dcd0
        : wear.pick([0x574c3f, 0x988678, 0x675d53, 0x80786b, 0xbdb9b3, 0xd4c8b8]);
    let phi = fracture.sample(-PI, PI);
    let along = new V(Math.cos(phi) * radius, Math.sin(phi) * radius, 0);
    let cross = Z.cross(along).scale(fracture.sample(0.38, 0.97));
    let foot = (x, y) => {
      let d = along.scale(x).add(cross.scale(y));
      d.z = (pitch * d.x) / Math.max(0.04, c[1].x - c[0].x) + (slope * d.y) / Math.max(0.04, c[2].y - c[1].y);
      return p.add(d).sub(Z.scale(0.00023));
    };
    let l = foot(-1, fracture.sample(-0.46, 0.327)),
      a = foot(fracture.sample(-0.42, 0.1), -1);
    let r = foot(fracture.sample(0.54, 1.092), fracture.sample(-0.771, 0.03)),
      b = foot(fracture.sample(-0.18, 0.58), 1);
    let m = foot(-0.361, fracture.sample(-0.284, 0.2)).add(Z.scale(z));
    let h = foot(0.31, -0.03).add(Z.scale(z * fracture.sample(0.65, 1.193)));
    let inner = blendColour(pigment, raw, fracture.sample(0.111, 0.367));
    quad(l.clone(), a.clone(), m.clone(), m.clone(), new M(inner));
    quad(a.clone(), r.clone(), h.clone(), m.clone(), new M(blendColour(inner, 0xcabfa9, 0.141)));
    quad(r.clone(), b.clone(), h.clone(), h.clone(), new M(inner));
    quad(b.clone(), l.clone(), m.clone(), h.clone(), new M(blendColour(inner, 0x4d453b, 0.161)));
    if (k == 1 && !gray && wear.sample() < 0.212 + soil * 1.794) {
      let w = wear.sample(0.006, 0.018);
      let centre = c[1].add(c[2].sub(c[1].clone()).scale(t));
      centre.z += pitch + slope * t;
      let tip = centre
        .sub(X.scale(w * 1.67))
        .add(Y.scale(wear.sample(-0.021, 0.021)))
        .add(Z.scale(wear.sample(0.002, 0.005)));
      let stem = centre.add(X.scale(0.0019)).sub(Z.scale(0.006));
      let side = tip.sub(stem).cross(Z).scale(0.287),
        middle = stem.add(tip).scale(0.5).add(Z.scale(0.003));
      let colour = wear.pick([0x9a7147, 0x7b4d26, 0x776039, 0xb89556, 0x57442e, 0x544427]);
      quad(stem.clone(), middle.sub(side), tip.clone(), middle.clone(), new M(colour));
      quad(stem.clone(), middle.clone(), tip.clone(), middle.add(side), new M(wear.tint(colour, 0.177)));
    }
  }
}

// Behind the playhouse (170, 07:01) the short, sand-filled joints
// run across the walkway. A separate narrow border turns at each end.
export function walkwayCrown(x, y) {
  let wheel = (y - line(x)) / walkwayHalf(x);
  let root = Math.exp(-2.93 * ((x - 512.188) * (x - 512.188) + (y - 122.85) * (y - 122.85)));
  return (
    0.145 +
    0.0021 * Math.sin(x * 2.65 + y * 0.82) +
    0.0014 * Math.cos(x * 1.047 - y * 3.02) -
    0.0034 * wheel * wheel +
    0.0067 * root +
    0.0016 * Math.cos(y * 13.68 + 0.476 * x)
  );
}

export function bedding(x, y, extent, r) {
  let pieces = Math.trunc(107 * extent);
  for (let i = 0; i < pieces; i++) {
    let d = extent * Math.sqrt(r.sample()),
      a = r.sample(-PI, PI);
    let k = x + d * Math.cos(a),
      b = y + 0.693 * d * Math.sin(a);
    let p = new V(k, b, 0.132);
    let w = r.sample(0.003, 0.018);
    let u = X.scale(w),
      v = Y.scale(w * r.sample(0.43, 0.95)),
      top = new V(p.x + w * 0.173, p.y, walkwayCrown(k, b) + r.sample(-0.0028, 0.0028));
    let colour = r.pick([0x4f3d2a, 0x604531, 0x6f6052, 0x867255, 0x44392e, 0x7e684e]);
    quad(p.sub(u), p.sub(v), top.clone(), top.clone(), new M(colour));
    quad(p.sub(v), p.add(u), top.clone(), top.clone(), new M(colour));
    quad(p.add(u), p.add(v), top.clone(), top.clone(), new M(r.tint(colour, 0.18)));
    quad(p.add(v), p.sub(u), top.clone(), top.clone(), new M(colour));
  }
}

export function margin(x, next, side, r) {
  let edge = (a, k, z) => {
    return new V(a, line(a) + side * (walkwayHalf(a) + k), z);
  };
  let width = (u) => {
    return 0.081 + 0.021 * Math.cos(u * 2.27 + side) + 0.012 * Math.sin(u * 11.9);
  };
  let a = width(x);
  let tint = r.pick([0x65533f, 0x665642, 0x574635, 0x67523b, 0x796853]);
  tint = r.tint(tint, 0.078);
  let earth = new Dice((r.seed ^ 0xa5713c5e) >>> 0);
  let bed = (i, j) => {
    let d = x + (next - x) * (i / 9),
      t = j * 0.25;
    let z = 0.1376 + 0.00235 * t + 0.00137 * Math.sin(d * 103 + t * 19) + 0.00081 * Math.cos(d * 253 + t * 13);
    return edge(d, t * width(d), z);
  };
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 4; j++) {
      let p = bed(i, j),
        q = bed(i + 1, j),
        u = bed(i, j + 1),
        v = bed(i + 1, j + 1);
      let k = earth.tint(tint, 0.079);
      if (side > 0) {
        quad(p.clone(), q.clone(), v.clone(), u.clone(), new M(k));
      } else {
        quad(p.clone(), u.clone(), v.clone(), q.clone(), new M(k));
      }
    }
  }
  for (let j = 0; j < 28; j++) {
    let d = earth.sample(x, next),
      g = earth.sample(-PI, PI),
      rad = earth.sample(0.0021, 0.0082);
    let p = edge(d, earth.sample(0.002, width(d)), 0.1356);
    let l = new V(Math.cos(g), Math.sin(g), 0).scale(rad),
      s = Z.cross(l).scale(earth.sample(0.41, 0.91));
    let m = p.add(l.scale(0.071)).add(Z.scale(earth.sample(0.003, 0.0081)));
    let k = earth.pick([0x614736, 0x635543, 0x48412e, 0x8c755d, 0x7a6d65, 0xa58b71]);
    let h = m.sub(l.scale(0.55)).sub(Z.scale(0.0008));
    quad(p.sub(l), p.sub(s), m.clone(), h.clone(), new M(k));
    quad(p.sub(s), p.add(l), m.clone(), m.clone(), new M(k));
    quad(p.add(l), p.add(s), m.clone(), m.clone(), new M(earth.tint(k, 0.162)));
    quad(p.add(s), p.sub(l), h.clone(), m.clone(), new M(k));
  }
  for (let i = 0; i < 8; i++) {
    let o = edge(r.sample(x, next), r.sample(0.007, a), 0.132);
    let phi = r.sample(-PI, PI),
      w = r.sample(0.007, 0.032);
    let l = new V(w * Math.cos(phi), w * Math.sin(phi), 0),
      n = l.cross(Z).scale(r.sample(0.23, 0.71));
    let c = o.add(Z.scale(r.sample(0.009, 0.022)));
    let k = r.pick([0x63432a, 0x776a52, 0x604832, 0xb5905f, 0xc8c1a7, 0x42432a, 0x968661]);
    quad(o.sub(l), c.add(n), o.add(l.scale(0.633)), c.clone(), new M(k));
    quad(c.clone(), o.add(l.scale(0.633)), c.sub(n), o.sub(l), new M(r.tint(k, 0.22)));
    if (i % 3 == 0) {
      let h = r.sample(0.011, 0.061);
      for (let j = 0; j < 3; j++) {
        let f = o
          .add(Z.scale(h))
          .add(l.scale(r.sample(-1.5, 1.6)))
          .add(n.scale(r.sample(-1.9, 2.1)));
        let tip = f.add(l.scale(0.47)).sub(Z.scale(r.sample(0, 0.012)));
        let b = n.scale(r.sample(0.16, 0.48));
        let g = r.pick([0x685b2e, 0x4f601f, 0x364c16, 0x7d7830]);
        quad(o.sub(b), o.add(b), f.add(b.scale(0.46)), f.sub(b.scale(0.46)), new M(g));
        quad(f.sub(b.scale(0.46)), f.add(b.scale(0.46)), tip.clone(), tip.clone(), new M(r.tint(g, 0.14)));
      }
    }
  }
}

export function northWalk() {
  let l = 545.779,
    r = 548.968,
    ya = 116.951,
    yb = 204.122;
  slabs(l, r, 88.341, ya, 0.145, 0.419, 0.272, 0xb4a99e, 0.009, true);
  slabs(l, r, yb, 228, 0.145, 0.419, 0.272, 0xb4a99e, 0.009, true);
  B(l, ya, 0.09, r, yb, 0.1325, new M(0x302b24));
  shoulders(l, r, ya, yb, false, field);
  let wear = new Dice(83721),
    jitter = new Dice(381135);
  let stone = (corners) => {
    for (let p of corners) {
      p.x = l + field(p.y).map(p.x - l, r - l);
    }
    sett(corners, wear, true);
  };
  let n = 252;
  let dy = (yb - ya) / n;
  for (let j = 0; j < n; ++j) {
    let y = ya + j * dy;
    for (let i = 0; i < 12 + (j & 1); i++) {
      let dx = (r - l) / 12,
        x = l + dx * (i - 0.5 * (j & 1));
      let a = Math.max(x, l) + 0.0028,
        b = Math.min(x + dx, r) - 0.0031;
      let z = wear.sample(0.143, 0.1456) + 0.0018 * Math.cos(0.78 * x + 1.2 * y);
      let turn = b - a > 0.231 && jitter.sample() < 0.324;
      if (turn) {
        let mid = y + dy * 0.5;
        for (let k = 0; k < 2; k++) {
          let v = (k ? mid : y) + 0.0026,
            w = (k ? y + dy : mid) - 0.0026;
          let c = [new V(a, v, z), new V(b, v, z), new V(b, w, z), new V(a, w, z)];
          stone(c);
        }
      } else {
        let top = [
          new V(a, y + 0.003, z),
          new V(b, y + 0.003, z),
          new V(b, y + dy - 0.003, z),
          new V(a, y + dy - 0.003, z),
        ];
        stone(top);
      }
    }
  }
}

export function brickPath() {
  group('University College / winding paver walk');
  let r = new Dice(30839),
    wear = new Dice(89211),
    jitter = new Dice(293811);
  slabs(480.729, walkwayFirst, 116.951, 126.894, 0.144, 0.264, 0.212, 0xaaa099, 0.007, true);
  let border = 0.137;
  let rows = 12;
  let n = 321;
  let step = (last - walkwayFirst) / n;
  let at = (x, t, z) => {
    return new V(x, line(x) + t * walkwayHalf(x), z);
  };
  let edge = (x, t) => {
    return line(x) + t * (walkwayHalf(x) - border);
  };
  for (let i = 0; i < n; i++) {
    let x = walkwayFirst + step * i;
    let a = x + 0.0039,
      b = x + step - 0.0037;
    let jitterAt = (j) => {
      return (2 * (j - 0.5 * (i & 1))) / rows - 1;
    };
    for (let j = 0; j < rows + (i & 1); j++) {
      let t0 = Math.max(-1, jitterAt(j)),
        t1 = Math.min(1, jitterAt(j + 1));
      let l = edge(a, t0) + jitter.sample(0.003, 0.005),
        h = edge(a, t1) - jitter.sample(0.003, 0.005);
      let low = edge(b, t0) + jitter.sample(0.003, 0.005),
        high = edge(b, t1) - jitter.sample(0.003, 0.005);
      let drain = i >= 26 && i < 29;
      if (drain && h > 121.245 && l < 121.86) {
        if (l < 121.213) {
          h = high = 121.244;
        } else {
          if (h > 121.892) {
            l = low = 121.862;
          } else {
            continue;
          }
        }
      }
      let z = walkwayCrown((a + b) * 0.5, (l + h) * 0.5) + r.sample(-0.0015, 0.0015);
      let c = [new V(a, l, z), new V(b, low, z), new V(b, high, z), new V(a, h, z)];
      sett(c, wear);
    }
    for (let s of [-1, 1]) {
      let q = edge(a, s),
        h = edge(b, s);
      let z = walkwayCrown(a, q) + r.sample(-0.0006, 0.002);
      let c = [
        new V(a, q + s * 0.004, z),
        new V(b, h + s * 0.004, z),
        new V(b, h + s * (border - 0.0035), z),
        new V(a, q + s * (border - 0.0035), z),
      ];
      if (s < 0) {
        (([c[0], c[3]] = [c[3], c[0]]), ([c[1], c[2]] = [c[2], c[1]]));
      }
      sett(c, wear);
      if ((s < 0 && (a < 540.87 || a > 542.43)) || (s > 0 && (a < 530.07 || a > 535.825))) {
        margin(x, x + step, s, jitter);
      }
    }
  }
  for (let i = 0; i < n; i++) {
    let x = walkwayFirst + step * i,
      b = x + step;
    quad(at(x, -1, 0.132), at(b, -1, 0.132), at(b, 1, 0.132), at(x, 1, 0.132), new M(0x3b332c));
    for (let j of [-1, 1]) {
      let y = j > 0 ? 126.903 : 117.079;
      let p = at(x, j, 0.132),
        q = at(b, j, 0.132);
      quad(p.clone(), q.clone(), new V(b, y, 0.132), new V(x, y, 0.132), new M(j > 0 ? 0x4a392a : 0x364520, -0.693));
    }
  }
  B(walkwayFirst, 117.08, -0.041, last, 126.954, 0.107, new M(0x544737));
  for (let j = 0; j < 17; j++) {
    let x = walkwayFirst + ((last - walkwayFirst) * j) / 17,
      b = walkwayFirst + ((last - walkwayFirst) * (j + 1)) / 17;
    let y = Math.min(line(x) - walkwayHalf(x), line(b) - walkwayHalf(b)) - 0.042;
    if (b < 541.02) {
      campusLawn(x, b, 118.727, y, 0.139);
    }
    if (b < 530.14 && (b <= 497 || x >= 504.5)) {
      campusLawn(x, b, Math.max(line(x) + walkwayHalf(x), line(b) + walkwayHalf(b)) + 0.071, 125.863, 0.138);
    }
  }
  for (let x of [505.779, 510.77, 516.247, 524.607]) {
    hedge(new V(x, 125.216, 0.142), new V(x + 2.951, 125.216, 0.142), 0.827, 0.531, 0x3d582e, 73);
  }
  hedge(new V(528.865, 118.232, 0.137), new V(535.92, 118.223, 0.137), 0.695, 0.655, 0x334e21, 104);
  hedge(new V(537.943, 118.229, 0.137), new V(540.117, 118.233, 0.137), 0.77, 0.684, 0x32451e, 121);
  hedge(new V(544.238, 117.071, 0.126), new V(545.33, 117.033, 0.126), 0.579, 1.11, 0x183218, 131);
  for (let x of [509.32, 521.21]) {
    B(x, 125.276, 0.159, x + 0.994, 125.857, 0.973, new M(0xa5a5a0, 0.259));
    B(x - 0.009, 125.26, 0.965, x + 1.004, 125.868, 1.021, new M(0xcfcbc1));
    let p = new V(x + 0.407, 125.269, 0.596);
    rod(p.clone(), p.sub(Y.scale(0.012)), 0.313, new M(0x444544, 0.243), 24);
    for (let i = 0; i < 7; i++) {
      let a = (i * 2 * PI) / 7;
      let u = X.scale(Math.cos(a)).add(Z.scale(Math.sin(a))),
        v = u.cross(Y);
      let c = p.sub(Y.scale(0.014));
      quad(
        c.sub(v.scale(0.027)),
        c.add(u.scale(0.279)).sub(v.scale(0.035)),
        c.add(u.scale(0.273)).add(v.scale(0.097)),
        c.add(v.scale(0.02)),
        new M(0x777675),
      );
    }
    for (let j = 1; j <= 9; j++) {
      ring(p.sub(Y.scale(0.019)), X.clone(), Z.clone(), j * 0.034, 0.003, new M(0xafafaa), 22);
    }
    rod(p.sub(Y.scale(0.003)), p.sub(Y.scale(0.034)), 0.063, new M(0xcccabf), 12);
    for (let i = 0; i < 11; i++) {
      B(x + 0.781, 125.271, 0.323 + 0.046 * i, x + 0.938, 125.282, 0.333 + 0.046 * i, new M(0x4f5458));
    }
  }
  for (let x of [493.88, 508.15, 512.27, 519.74, 529.65, 536.3]) {
    let y = x < 500 ? 124.167 : x < 510 ? 125.05 : x < 534 ? 124.62 : 123.36;
    let p = new V(x, y, 0.143);
    for (let k = 0; k < 49; k++) {
      let a = wear.sample(-PI, PI),
        radius = wear.sample(0.276, 1.066);
      let q = p.add(X.scale(radius * Math.cos(a))).add(Y.scale(0.873 * radius * Math.sin(a)));
      if (k % 4 == 0) {
        rosette(q.clone(), wear.sample(0.168, 0.387), 11, wear);
      } else {
        let t = q.add(new V(wear.sample(-0.174, 0.176), wear.sample(-0.146, 0.137), wear.sample(0.004, 0.024)));
        rod(
          q.clone(),
          t.clone(),
          wear.sample(0.003, 0.017),
          new M(wear.pick([0x5b4330, 0x67472e, 0x714b2f])),
          4,
          0.001,
        );
      }
    }
  }
  for (let p of [
    new V(541.875, 120.22, 0.384),
    new V(543.08, 121.31, 0.207),
    new V(543.413, 120.739, 0.311),
    new V(544.102, 121.08, 0.188),
    new V(545.135, 120.981, 0.232),
    new V(536.456, 121.311, 0.162),
    new V(521.126, 120.205, 0.122),
    new V(507.6, 122.531, 0.23),
    new V(499.33, 121.476, 0.079),
  ]) {
    bedding(p.x, p.y, p.z, jitter);
  }
  let x = walkwayFirst + 26 * step,
    dx = 3 * step,
    y = 121.248,
    dy = 0.609;
  B(x, y, 0.13, x + dx, y + dy, 0.133, new M(0x151514));
  for (let a of [x, x + dx - 0.023]) {
    B(a, y, 0.128, a + 0.023, y + dy, 0.148, new M(0x735b46, 0.288));
  }
  for (let a of [y, y + dy - 0.026]) {
    B(x + 0.022, a, 0.128, x + dx - 0.022, a + 0.026, 0.148, new M(0x695441, 0.277));
  }
  for (let k = 0; k < 15; k++) {
    let xx = x + 0.022 + ((dx - 0.045) / 16) * (1 + k);
    B(xx - 0.008, y + 0.025, 0.133, xx + 0.008, y + dy - 0.025, 0.146, new M(0x6d6155, 0.284));
  }
  for (let i = 1; i < 4; i++) {
    B(
      x + 0.02,
      y - 0.01 + i * dy * 0.25,
      0.132,
      x + dx - 0.02,
      y + 0.009 + i * dy * 0.25,
      0.147,
      new M(0x716254, 0.281),
    );
  }
  for (let a of [x + 0.012, x + dx - 0.012]) {
    for (let b of [y + 0.061, y + dy - 0.061]) {
      pole(a, b, 0.146, 0.15, 0.0075, new M(iron2), 9);
      pole(a, b, 0.149, 0.151, 0.0047, new M(silver), 6);
    }
  }
}
