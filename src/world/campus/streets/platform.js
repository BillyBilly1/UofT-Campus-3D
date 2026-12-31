import { M, scene, block, group } from '../../../engine/geometry/context.js';
import { V, resize, clamp, duplicate, copySign } from '../../../engine/geometry/math.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { face as _face, PI, quad, box, rod, tile } from '../core/geometry.js';
import { label as _label, Dice } from '../buildings/design.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { spadina } from '../../../simulation/campus/plan.js';
import { glazing } from '../buildings/interiors.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { startY, crescentLength, position, crescentSample, streetWidth } from '../../../simulation/campus/arc.js';
import { wcGrade } from '../../../simulation/campus/grade.js';

export const slabZ = 0.175;

export const roofGlass = -6.32;

export const redEnamel = 0xb21c2f;

export const nightBlue = 0x135589;

export const pale = 0xf0efea;

export const extrusion = new M(0x929698, 0.364);

export const bright = new M(0xb2b4b5, 0.546);

export const jointMetal = new M(0x656461, 0.148);

export const rubberGasket = new M(0x333437, 0.138);

export const galvanized = new M(0x828789, 0.148);

export function platformRadial(a) {
  return new V(Math.cos(a), Math.sin(a), 0);
}

// Thin ink is cut directly into triangles. The paper, vinyl, seal and
// protective glass are separate surfaces, including the reverse display.
export class Print {
  constructor(p, right) {
    this.o = p.clone();
    this.u = right.clone();
    this.n = right.cross(Z);
    {
    }
  }
  at(x, z, d = 0) {
    return this.o.add(this.u.scale(x)).add(Z.scale(z)).add(this.n.scale(d));
  }
  rect(x, z, w, h, d, ink) {
    _face(this.at(x - w * 0.5, z - h * 0.5, d), this.u.scale(w), Z.scale(h), ink);
  }
  disc(x, z, r, d, ink, sides = 17) {
    let p = this.at(x, z, d),
      last = p.add(this.u.scale(r));
    for (let j = 1; j <= sides; j++) {
      let a = (2 * PI * j) / sides;
      let q = p.add(
        this.u
          .scale(Math.cos(a))
          .add(Z.scale(Math.sin(a)))
          .scale(r),
      );
      quad(p.clone(), last.clone(), q.clone(), q.clone(), ink);
      last = q;
    }
  }
  dash(x0, z0, x1, z1, w, d, ink) {
    let a = this.at(x0, z0, d),
      b = this.at(x1, z1, d),
      lateral = b.sub(a).cross(this.n.clone()).unit().scale(w);
    _face(a.sub(lateral.scale(0.5)), b.sub(a), lateral.clone(), ink);
  }
  type(word, x, z, w, h, d, ink) {
    let first = scene.v.length;
    _label(word, this.at(x, z, d), this.u.clone(), w, h, 0, ink);
    for (let k = first; k < scene.v.length; k++) {
      scene.v[k].n = this.n;
    }
  }
  crest(z, scale, d, ink, field) {
    for (let s of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        let x = 0.201 + 0.069 * j;
        this.dash(
          s * 0.166 * scale,
          z + (0.037 * j - 0.116) * scale,
          s * (x + 0.131) * scale,
          z + (0.037 * j - 0.116) * scale,
          0.018 * scale,
          d,
          ink,
        );
      }
      this.dash(s * 0.239 * scale, z + 0.127 * scale, s * 0.137 * scale, z - 0.183 * scale, 0.024 * scale, d, ink);
      this.dash(s * 0.247 * scale, z + 0.128 * scale, 0, z + 0.128 * scale, 0.023 * scale, d, ink);
      this.dash(s * 0.139 * scale, z - 0.183 * scale, 0, z - 0.183 * scale, 0.023 * scale, d, ink);
    }
    this.rect(0, z - 0.03 * scale, 0.302 * scale, 0.182 * scale, d + 0.0007, new M(field));
    this.type('TTC', 0, z - 0.018 * scale, 0.311 * scale, 0.143 * scale, d + 0.00135, ink);
  }
}

export function noSmoking(p) {
  p.disc(0, 0, 0.049, 0.0014, new M(0xcbcfce));
  p.disc(0, 0, 0.042, 0.0023, new M(0x515659));
  p.rect(0, -0.009, 0.058, 0.008, 0.0032, new M(0xd3d5d5));
  p.rect(-0.016, -0.009, 0.003, 0.012, 0.0039, new M(0x626562));
  p.dash(0.017, 0.001, 0.013, 0.013, 0.004, 0.0033, new M(0xd3d5d5));
  p.dash(0.013, 0.013, 0.016, 0.023, 0.004, 0.0033, new M(0xd3d5d5));
  p.dash(-0.035, 0.035, 0.035, -0.035, 0.008, 0.0048, new M(0xd3d5d5));
}

// From the September 2014 TTC manual, C-13. The narrow white cylinder
// starts 1700 mm above the platform and carries a 915 x 165 mm face.
export function postSign(p, north) {
  p.rect(0, 0, 0.165, 0.915, 0, new M(0xdeddd8, 0.052));
  p.rect(0, 0.38, 0.165, 0.155, 0.0011, new M(redEnamel));
  p.crest(0.378, 0.169, 0.0023, new M(pale), redEnamel);
  p.rect(0, 0.243, 0.144, 0.088, 0.0013, new M(redEnamel));
  p.type('510', 0, 0.244, 0.106, 0.054, 0.0026, new M(pale));
  p.rect(0, 0.149, 0.144, 0.082, 0.0013, new M(nightBlue));
  p.type('310', -0.009, 0.149, 0.086, 0.048, 0.0026, new M(pale));
  p.disc(0.049, 0.155, 0.011, 0.0026, new M(pale), 9);
  p.disc(0.055, 0.16, 0.01, 0.0033, new M(nightBlue), 9);
  p.rect(0.004, -0.035, 0.112, 0.123, 0.0008, new M(0xb8b6ac));
  p.rect(0.005, -0.05, 0.085, 0.041, 0.0013, new M(0x9d9c96));
  p.disc(0, -0.16, 0.028, 0.0014, new M(0x285075), 12);
  p.disc(-0.009, -0.145, 0.005, 0.0026, new M(pale), 6);
  p.dash(-0.006, -0.15, -0.003, -0.161, 0.005, 0.0026, new M(pale));
  p.dash(-0.003, -0.16, 0.011, -0.16, 0.004, 0.0026, new M(pale));
  p.dash(0.011, -0.16, 0.019, -0.169, 0.004, 0.0026, new M(pale));
  p.disc(-0.006, -0.169, 0.012, 0.0021, new M(pale), 10);
  p.disc(-0.006, -0.169, 0.008, 0.0028, new M(0x285075), 9);
  p.rect(0, -0.225, 0.142, 0.034, 0.0012, new M(0x25272a));
  p.type('Next vehicle', 0, -0.225, 0.119, 0.019, 0.0028, new M(pale));
  p.rect(0, -0.36, 0.165, 0.195, 0.0011, new M(redEnamel));
  p.type(north ? '7358' : '8134', 0, -0.309, 0.126, 0.04, 0.0026, new M(pale));
  p.rect(0, -0.386, 0.146, 0.071, 0.0021, new M(nightBlue));
  p.type('Text to', 0, -0.368, 0.082, 0.017, 0.003, new M(pale));
  p.type('898882', 0, -0.4, 0.126, 0.027, 0.003, new M(pale));
}

export function routeMap(p, north) {
  p.rect(0, 0, 0.917, 1.044, 0, new M(0xc7c9c5));
  p.rect(0, 0, 0.891, 1.019, 0.002, new M(0xe2dccc));
  p.rect(0, 0.454, 0.891, 0.111, 0.003, new M(redEnamel));
  p.type('Plan your trip', -0.176, 0.456, 0.426, 0.055, 0.004, new M(pale));
  p.type('510', 0.297, 0.454, 0.144, 0.055, 0.004, new M(pale));
  let d = new Dice(17253);
  p.rect(0, -0.43, 0.884, 0.148, 0.0026, new M(0x93b8c8));
  for (let i = 0; i < 13; i++) {
    let x = -0.425 + i * 0.066,
      w = d.sample(0.029, 0.055),
      h = d.sample(0.015, 0.058);
    p.rect(x + w * 0.5, -0.353 - h * 0.5, w, h, 0.003, new M(0xd9dacc));
  }
  p.type('Lake Ontario', -0.21, -0.454, 0.19, 0.023, 0.005, new M(0x365065));
  for (let k = 0; k < 13; k++) {
    let z = 0.344 - 0.05636 * k;
    for (let x = -0.433; x < 0.426; ) {
      let w = Math.min(0.432 - x, d.sample(0.017, 0.046));
      let size = k < 10 ? 0.048 : 0.036;
      let color = d.pick([0xc7c3b8, 0xd3cdbb, 0xd3cbbf, 0xd3cbbb, 0xc6c3b6]);
      if (k < 4 && x > -0.142 && x < 0.153) {
        color = d.pick([0xaac8ab, 0xc3d2b3, 0xbacdbb]);
      }
      let split = k < 10 && d.sample() < 0.418;
      if (split) {
        p.rect(x + w * 0.5, z - size * 0.25, w, size * 0.39, 0.0027, new M(color));
        p.rect(x + w * 0.5, z - size * 0.75, w, size * 0.39, 0.0027, new M(color));
      } else {
        p.rect(x + w * 0.5, z - size * 0.51, w, size, 0.0027, new M(color));
      }
      x += w + d.sample(0.0026, 0.006);
    }
    if (k < 11) {
      p.rect(0, z, 0.868, 0.004, 0.003, new M(0xadaea4));
    }
  }
  p.type('U of T', 0.059, 0.24, 0.108, 0.026, 0.005, new M(0x43674b));
  p.disc(0.164, 0.226, 0.047, 0.0034, new M(0x9abb96), 12);
  p.disc(0.164, 0.226, 0.022, 0.0036, new M(0xc6d2b9), 10);
  for (let z of [-0.288, -0.281, -0.275]) {
    p.dash(-0.428, z - 0.018, 0.425, z + 0.056, 0.003, 0.0038, new M(0x929288));
  }
  p.rect(0, 0.344, 0.868, 0.012, 0.0048, new M(0x52915b));
  p.disc(-0.366, 0.344, 0.024, 0.0052, new M(0x518a55), 14);
  p.type('2', -0.366, 0.344, 0.014, 0.026, 0.0064, new M(pale));
  let gold = 0xd3a835;
  p.rect(0.239, 0.083, 0.013, 0.526, 0.0048, new M(gold));
  p.dash(0.239, -0.18, 0.324, -0.216, 0.013, 0.0048, new M(gold));
  p.dash(0.324, -0.216, 0.394, -0.18, 0.013, 0.0048, new M(gold));
  p.rect(0.394, 0.084, 0.013, 0.533, 0.0048, new M(gold));
  p.disc(0.239, 0.263, 0.022, 0.0052, new M(gold), 14);
  p.type('1', 0.239, 0.263, 0.014, 0.025, 0.0064, new M(0x49332a));
  for (let x of [0.239, 0.394]) {
    for (let z of [0.344, 0.1186, 0.0058, -0.107, -0.163]) {
      p.disc(x, z, 0.008, 0.0053, new M(0x615e55), 9);
      p.disc(x, z, 0.005, 0.0058, new M(pale), 9);
    }
  }
  p.rect(0.214, -0.454, 0.342, 0.046, 0.0049, new M(0xe1ded3));
  p.rect(0.121, -0.454, 0.105, 0.032, 0.0058, new M(redEnamel));
  p.type('510', 0.121, -0.454, 0.066, 0.019, 0.0065, new M(pale));
  p.type(north ? 'Northbound' : 'Southbound', 0.272, -0.454, 0.168, 0.022, 0.0065, new M(0x29333a));
  p.rect(-0.233, 0.012, 0.01, 0.702, 0.0052, new M(redEnamel));
  p.rect(0.049, -0.332, 0.565, 0.011, 0.0052, new M(redEnamel));
  p.rect(0.326, -0.276, 0.011, 0.121, 0.0052, new M(redEnamel));
  let labels = [
    'Spadina Station',
    'Sussex',
    'Harbord',
    'Willcocks',
    'College',
    'Nassau',
    'Dundas',
    'Sullivan',
    'Queen',
    'King',
    'Front',
    'Bremner',
    'Queens Quay',
  ];
  for (let i = 0; i < 13; i++) {
    let z = 0.344 - i * 0.05636;
    p.disc(-0.233, z, 0.011, 0.006, new M(0x772830), 9);
    p.disc(-0.233, z, 0.007, 0.0067, new M(pale), 9);
    let w = 0.0158 * labels[i].length;
    p.type(
      labels[i],
      -0.199 + w * 0.5,
      z + (i == 0 ? -0.016 : i == 12 ? 0.019 : 0),
      w,
      0.023,
      0.007,
      new M(i == 3 ? redEnamel : 0x27292b),
    );
  }
  p.rect(-0.345, 0.176, 0.156, 0.05, 0.0061, new M(redEnamel));
  let tip = p.at(-0.243, 0.176, 0.0063);
  quad(
    p.at(-0.268, 0.158, 0.0063),
    tip.clone(),
    p.at(-0.268, 0.193, 0.0063),
    p.at(-0.268, 0.193, 0.0063),
    new M(redEnamel),
  );
  p.type('You are here', -0.345, 0.174, 0.139, 0.018, 0.0077, new M(pale));
  for (let j = 0; j < 3; j++) {
    let x = -0.127 + j * 0.148;
    p.disc(x, -0.332, 0.011, 0.006, new M(0x772830), 8);
    p.disc(x, -0.332, 0.006, 0.007, new M(pale), 8);
    p.type(
      j == 0 ? 'Rees' : j == 1 ? 'Harbourfront' : 'Ferry Docks',
      x,
      -0.382,
      j ? 0.115 : 0.052,
      0.017,
      0.0073,
      new M(0x17262a),
    );
  }
  p.disc(0.326, -0.217, 0.014, 0.007, new M(0x612529), 9);
  p.rect(0.191, -0.216, 0.214, 0.032, 0.0062, new M(0xe4ded1));
  p.type('Union Station', 0.191, -0.216, 0.188, 0.025, 0.0076, new M(0x322f2b));
}

// Original transit posters. These do not assert the identity of a
// commercial campaign at Willcocks on the filming date.
export function display(print, theme, north) {
  let p = print;
  let lit = (color) => {
    return new M(color, 1.461);
  };
  let base = theme == 0 ? 0x142d4c : theme == 1 ? 0x723236 : 0x154c51;
  let haze = theme == 0 ? 0x86b3c7 : theme == 1 ? 0xe49c6a : 0x75b5a3;
  let sun = theme == 1 ? 0xffdba4 : 0xf7c680;
  let front = theme == 0 ? 0x132038 : theme == 1 ? 0x402334 : 0x123036;
  let first = scene.v.length;
  p.rect(0, 0, 1.029, 1.681, 0, lit(base));
  for (let i = first; i < scene.v.length; i++) {
    if (scene.v[i].p.z < print.o.z) {
      scene.v[i].rgb = haze >>> 0;
    }
  }
  p.disc(0.17, 0.042, 0.241, 0.0013, lit(sun), 35);
  let r = new Dice((1718461 + 113 * theme) >>> 0);
  for (let k = 0; k < 2; k++) {
    let x = -0.514;
    while (x < 0.51) {
      let w = Math.min(0.514 - x, r.sample(0.033, 0.116)),
        h = r.sample(0.214, 0.514) - 0.079 * k;
      p.rect(x + 0.5 * w, -0.545 + h * 0.5, w, h, 0.0022 + k * 0.0015, lit(k ? front : base));
      if (k && w > 0.057) {
        for (let j = 0; j < 3; j++) {
          p.rect(x + w * 0.67, -0.557 + h - 0.03 * j, 0.017, 0.008, 0.0048, lit(haze));
        }
      }
      x += w;
    }
  }
  let x = theme == 1 ? 0.225 : -0.215;
  let a = p.at(x - 0.032, -0.414, 0.0054),
    b = p.at(x + 0.032, -0.414, 0.0054);
  quad(a.clone(), b.clone(), p.at(x + 0.012, 0.145, 0.0054), p.at(x - 0.012, 0.145, 0.0054), lit(front));
  p.rect(x, 0.192, 0.009, 0.305, 0.0061, lit(front));
  p.rect(x, 0.11, 0.081, 0.031, 0.0069, lit(front));
  p.rect(x, 0.082, 0.046, 0.019, 0.0069, lit(front));
  p.rect(0, -0.682, 1.029, 0.315, 0.0065, lit(front));
  p.type(theme == 0 ? 'SPADINA' : theme == 1 ? 'TORONTO' : 'Willcocks', 0, 0.656, 0.815, 0.135, 0.008, lit(pale));
  p.rect(-0.314, 0.486, 0.208, 0.096, 0.0082, lit(redEnamel));
  p.type('510', -0.314, 0.486, 0.146, 0.052, 0.0092, lit(pale));
  p.type(north ? 'SPADINA STATION' : 'TO UNION STATION', 0.111, 0.481, 0.591, 0.049, 0.008, lit(pale));
  p.type('Toronto', -0.158, -0.691, 0.524, 0.104, 0.0084, lit(pale));
  new Print(p.at(0.293, 0), p.u.clone()).crest(-0.687, 0.21, 0.0083, lit(pale), front);
}

// Wrap the printed polymer strip around the stop cylinder, including
// lettering and the thin mounting seams. Clip wide faces into axial
// strips before bending so their chords never cut through the cylinder.
export function platformSleeve(origin, right, north) {
  let radius = 0.085,
    step = 0.011;
  let face = new Print(origin.clone(), right.clone());
  let start = scene.v.length;
  postSign(face, north);
  let plane = scene.v.slice(start);
  resize(scene.v, start, () => new Vertex());
  let dot = (p, q) => {
    return p.x * q.x + p.y * q.y + p.z * q.z;
  };
  let point = (p) => {
    let a = p.x / radius;
    return origin
      .add(
        right
          .scale(Math.sin(a))
          .add(face.n.scale(Math.cos(a)))
          .scale(radius + p.y),
      )
      .add(Z.scale(p.z));
  };
  let clip = (polygon, count, result, cut, keepRight) => {
    let n = 0;
    for (let i = 0; i < count; i++) {
      let a = polygon[i].clone(),
        b = polygon[(i + 1) % count].clone();
      let inValue = keepRight ? a.x >= cut : a.x <= cut;
      let next = keepRight ? b.x >= cut : b.x <= cut;
      if (inValue) {
        result[n++] = a;
      }
      if (Math.trunc(inValue) != Math.trunc(next)) {
        result[n++] = a.add(b.sub(a).scale((cut - a.x) / (b.x - a.x)));
      }
    }
    return n;
  };
  for (let i = 0; i < plane.length; i += 3) {
    let p = Array.from({ length: 3 }, () => new V()),
      q = Array.from({ length: 7 }, () => new V()),
      r = Array.from({ length: 7 }, () => new V());
    let a = 1,
      b = -1;
    for (let j = 0; j < 3; j++) {
      let local = plane[i + j].p.sub(origin);
      p[j] = new V(dot(local.clone(), right.clone()), dot(local.clone(), face.n.clone()), local.z);
      a = Math.min(a, p[j].x);
      b = Math.max(b, p[j].x);
    }
    for (let j = Math.trunc(Math.floor(a / step)); j * step < b; j++) {
      let m = clip(p, 3, q, j * step, true);
      let n = clip(q, m, r, (j + 1) * step, false);
      let angle = ((j + 0.5) * step) / radius;
      let normal = right.scale(Math.sin(angle)).add(face.n.scale(Math.cos(angle)));
      for (let k = 2; k < n; k++) {
        let x = point(r[0].clone()),
          y = point(r[k - 1].clone()),
          z = point(r[k].clone());
        if (y.sub(x).cross(z.sub(x)).len() < 1e-8) {
          continue;
        }
        for (let pt of [x.clone(), y.clone(), z.clone()]) {
          scene.v.push(new Vertex(pt.clone(), normal.clone(), 0, 0, plane[i].rgb, 0, plane[i].gloss, 0));
        }
      }
    }
  }
}

export class Island {
  constructor(s) {
    this.side = s;
    this.entry = s < 0 ? 12.6 : -9.5;
    this.along = Y.scale(-s);
    this.in = X.scale(-s);
    {
    }
  }
  at(t, u, z) {
    return new V(spadina + this.side * u, this.entry - this.side * t, z);
  }
  deck(t) {
    return 0.014 + 0.161 * clamp(t / 2.3, 0, 1);
  }
  part(t, u, z, len, depth, h, mat) {
    box(this.at(t - 0.5 * len, u - 0.5 * depth, z), this.at(t + 0.5 * len, u + 0.5 * depth, z + h), mat);
  }
  obstacle(a, b, u, w) {
    let p = this.at(a, u, 0),
      q = this.at(b, w, 0);
    block(p.x, p.y, q.x, q.y);
  }
  peg(t, u, z, h, radius, mat, n = 8, endRadius = -1) {
    rod(this.at(t, u, z), this.at(t, u, z + h), radius, mat, n, endRadius);
  }
  upright(t) {
    let u = 5.065,
      h = slabZ + 2.399;
    this.peg(t, u, slabZ - 0.011, 0.046, 0.161, duplicate(jointMetal), 14);
    for (let sign of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        let a = (PI * (i + 0.062)) / 6,
          b = a + 0.18;
        let c = this.at(t, u, slabZ + 0.02);
        let p = c.add(
            this.along
              .scale(Math.cos(a))
              .add(this.in.scale(Math.sin(a)))
              .scale(sign * 0.163),
          ),
          q = c.add(
            this.along
              .scale(Math.cos(b))
              .add(this.in.scale(Math.sin(b)))
              .scale(sign * 0.163),
          );
        quad(
          p.sub(Z.scale(0.011)),
          q.sub(Z.scale(0.008)),
          q.add(Z.scale(0.002)),
          p.add(Z.scale(0.006)),
          new M(i % 2 == 0 ? 0x544d44 : 0x737169, 0.148),
        );
      }
    }
    this.peg(t, u, slabZ + 0.03, 0.044, 0.163, duplicate(bright), 14, 0.088);
    this.peg(t, u, slabZ + 0.062, 0.029, 0.079, duplicate(extrusion), 11);
    for (let j = 0; j < 5; j++) {
      let a = (2 * PI * j) / 5;
      this.peg(t + 0.116 * Math.cos(a), u + 0.116 * Math.sin(a), slabZ + 0.047, 0.012, 0.009, duplicate(jointMetal), 5);
    }
    this.part(t, u, slabZ + 0.062, 0.097, 0.104, h - slabZ - 0.039, duplicate(extrusion));
    for (let sign of [-1, 1]) {
      this.part(t + sign * 0.051, u, slabZ + 0.071, 0.023, 0.096, h - slabZ - 0.062, duplicate(bright));
      this.part(t + sign * 0.037, u - 0.056, slabZ + 0.082, 0.006, 0.008, h - slabZ - 0.109, duplicate(jointMetal));
    }
    this.peg(t, u, h - 0.073, 0.11, 0.082, duplicate(extrusion), 11);
  }
  roof(t, f, dz = 0) {
    let u = 5.282 - 1.58 * f;
    let z = slabZ + 2.504 + 0.121 * (1 - (2 * f - 1) * (2 * f - 1));
    return this.at(t, u, z + dz);
  }
  rib(t) {
    let half = 0.035;
    for (let i = 0; i < 10; i++) {
      let a = 0.043 + i * 0.091,
        b = a + 0.091;
      let pt = (f, dir, bottom) => {
        let z = bottom ? -0.207 + 0.156 * f : -0.005;
        return this.roof(t + half * dir, f, z);
      };
      for (let s of [-1, 1]) {
        quad(pt(a, s, false), pt(b, s, false), pt(b, s, true), pt(a, s, true), duplicate(extrusion));
      }
      for (let low of [true, false]) {
        quad(pt(a, -1, low), pt(b, -1, low), pt(b, 1, low), pt(a, 1, low), duplicate(low ? jointMetal : bright));
      }
      if (i == 0 || i == 9) {
        let u = i == 0 ? a : b;
        quad(pt(u, -1, true), pt(u, -1, false), pt(u, 1, false), pt(u, 1, true), duplicate(extrusion));
      }
    }
    for (let f of [0.224, 0.827]) {
      let p = this.roof(t, f, -0.049);
      rod(p.sub(this.along.scale(0.042)), p.add(this.along.scale(0.042)), 0.011, duplicate(jointMetal), 6);
    }
  }
  canopyPane(a, b) {
    for (let j = 0; j < 12; j++) {
      let v0 = j / 12,
        v1 = (j + 1) / 12;
      let p = this.roof(a, v0),
        q = this.roof(b, v0),
        r = this.roof(b, v1),
        s = this.roof(a, v1);
      let start = scene.v.length;
      quad(p.clone(), q.clone(), r.clone(), s.clone(), glazing(roofGlass));
      for (let k = start; k < scene.v.length; k++) {
        scene.v[k].v = v0 + (v1 - v0) * scene.v[k].v;
      }
      for (let pair of [
        [p, s],
        [q, r],
      ]) {
        quad(
          pair[0].clone(),
          pair[1].clone(),
          pair[1].sub(Z.scale(0.011)),
          pair[0].sub(Z.scale(0.011)),
          new M(0x6f9695, 0.37),
        );
      }
    }
    for (let f of [0, 1]) {
      _face(this.roof(a, f), this.along.scale(b - a), Z.scale(-0.011), new M(0x82a5a0, 0.374));
    }
  }
  canopy(centre) {
    let spacing = 1.31,
      half = 1.5 * spacing;
    for (let i = 0; i < 4; i++) {
      let t = centre + (i - 1.5) * spacing;
      this.upright(t);
      this.rib(t);
      if (i < 3) {
        this.canopyPane(t - (i ? -0.003 : 0.063), t + spacing + (i == 2 ? 0.063 : -0.003));
      }
    }
    for (let f of [0.138, 0.815]) {
      let p = this.roof(centre - half - 0.032, f, f > 0.5 ? -0.117 : -0.189);
      rod(p.clone(), p.add(this.along.scale(2 * half + 0.064)), f > 0.5 ? 0.034 : 0.058, duplicate(bright), 9);
    }
    this.part(centre, 5.065, slabZ + 2.367, 2 * half + 0.022, 0.099, 0.078, duplicate(extrusion));
    this.part(centre, 5.078, slabZ + 2.401, 2 * half - 0.102, 0.114, 0.022, duplicate(bright));
    this.obstacle(centre - half - 0.093, centre + half + 0.093, 4.901, 5.224);
  }
  lampbox(t, theme) {
    let z = slabZ + 1.212;
    this.part(t, 5.065, slabZ + 0.076, 1.197, 0.147, 2.289, duplicate(jointMetal));
    for (let sign of [-1, 1]) {
      let u = 5.065 + sign * 0.079;
      for (let e of [-1, 1]) {
        this.part(t + e * 0.569, u, z - 1.103, 0.058, 0.04, 2.201, duplicate(extrusion));
      }
      this.part(t, u, z - 1.102, 1.113, 0.04, 0.246, duplicate(extrusion));
      this.part(t, u, z + 0.854, 1.113, 0.04, 0.257, duplicate(extrusion));
      let out = this.in.scale(-sign),
        direction = this.along.scale(-sign);
      let ad = new Print(this.at(t, u, z).add(out.scale(0.011)), direction.clone());
      let first = scene.v.length;
      display(ad, (theme + Math.trunc(sign > 0)) % 3, this.side > 0);
      for (let k = first; k < scene.v.length; k++) {
        scene.v[k].p.x = ad.o.x + 0.175 * (scene.v[k].p.x - ad.o.x);
      }
      let cover = new Print(this.at(t, u, z).add(out.scale(0.026)), direction.clone());
      cover.rect(0, 0, 1.063, 1.722, 0, glazing());
      let name = new Print(this.at(t, u, z).add(out.scale(0.023)), direction.clone());
      for (let e of [-1, 1]) {
        this.part(t + e * 0.535, u + sign * 0.02, z - 0.868, 0.013, 0.016, 1.74, duplicate(rubberGasket));
        this.part(t, u + sign * 0.02, z + e * 0.864 - 0.0075, 1.075, 0.016, 0.015, duplicate(rubberGasket));
        this.part(t + e * 0.529, u + sign * 0.021, z + 0.877, 0.009, 0.009, 0.203, duplicate(bright));
        this.part(t + e * 0.225, u + sign * 0.021, z + 0.883, 0.009, 0.01, 0.186, duplicate(jointMetal));
      }
      this.part(t + 0.348, u + sign * 0.022, z - 1.102, 0.011, 0.012, 0.224, duplicate(jointMetal));
      this.part(t, u + sign * 0.016, z + 0.882, 0.445, 0.021, 0.192, duplicate(bright));
      name.rect(0, 0.978, 0.441, 0.189, 0.0046, new M(0xd5d5cd));
      name.disc(0.488, -0.926, 0.016, 0.001, duplicate(jointMetal), 11);
      name.disc(0.488, -0.926, 0.011, 0.002, new M(0x686261), 9);
      name.rect(0.488, -0.926, 0.003, 0.014, 0.0028, new M(0x393733));
      let stain = new Dice((Math.abs(t) * 2337 + 523 * sign) >>> 0);
      for (let i = 0; i < 67; i++) {
        let x = stain.sample(-0.511, 0.511),
          a = i < 28 ? 0.963 : -0.865;
        let h = stain.sample(0.017, 0.115),
          w = stain.sample(0.002, 0.01);
        let label = i < 28 && Math.abs(x) < 0.223;
        if (i < 28) {
          a = stain.sample(0.915, 0.944);
        }
        let d = label ? 0.0051 : 0.0004;
        let col = stain.pick(label ? [0xcacbc6, 0xbdbebd, 0xc0bfb6] : [0x807f7b, 0x888986, 0x939393, 0x797b7a]);
        let l = i < 28 ? 0.877 : a - h;
        let b = stain.sample(-0.003, 0.008);
        quad(
          name.at(x, l, d),
          name.at(x + w * 0.6, l, d),
          name.at(x + w + b, a, d),
          name.at(x + b, a, d),
          new M(col, 0.27),
        );
      }
      name.type('astral', 0, 0.994, 0.309, 0.083, 0.0063, new M(0x22252b));
      for (let x of [-0.545, 0.545]) {
        for (let y of [-1.084, 1.078]) {
          let p = name.at(x, y);
          rod(p.sub(out.scale(0.012)), p.add(out.scale(0.002)), 0.0095, duplicate(bright), 6);
        }
      }
    }
  }
  flankGlass(t, map, tab) {
    let h = 2.212,
      u = 5.065;
    let z = slabZ + 0.146;
    let p = this.at(t - 0.594, u, z);
    _face(p.clone(), this.along.scale(1.188), Z.scale(h), glazing());
    for (let side of [-1, 1]) {
      let a = t + side * 0.597;
      this.part(a, u, z, 0.012, 0.029, h, duplicate(rubberGasket));
      for (let h0 of [z + 0.042, z + 1.76]) {
        this.part(a - 0.019 * side, u, h0, 0.047, 0.043, 0.086, duplicate(bright));
      }
    }
    let smoke = map ? 0.907 : 1.033;
    for (let sign of [-1, 1]) {
      let strip = new Print(this.at(t, u + sign * 0.003, z + smoke), this.along.scale(-sign));
      for (let x of [-0.315, 0.315]) {
        for (let k of [-0.009, 0.009]) {
          strip.rect(x, k, 0.547, 0.007, 0, new M(0xb4bebb, 0.1));
        }
      }
      noSmoking(new Print(this.at(t, u + sign * 0.007, z + smoke), this.along.scale(-sign)));
    }
    if (tab) {
      this.part(t + 0.459, 5.065, z + 1.763, 0.271, 0.009, 0.14, new M(nightBlue));
      this.part(t + 0.576, 5.065, z + 1.779, 0.032, 0.031, 0.097, duplicate(jointMetal));
    }
    if (!map) {
      return;
    }
    let hmid = z + 1.605;
    this.part(t, 5.043, hmid - 0.551, 0.965, 0.039, 1.094, duplicate(extrusion));
    let first = scene.v.length;
    let origin = this.at(t, 5.019, hmid);
    routeMap(new Print(origin.clone(), this.along.clone()), this.side > 0);
    for (let k = first; k < scene.v.length; k++) {
      scene.v[k].p.x = origin.x + 0.276 * (scene.v[k].p.x - origin.x);
    }
    _face(this.at(t - 0.464, 5.013, hmid - 0.529), this.along.scale(0.928), Z.scale(1.052), glazing());
  }
  shelter(centre, index) {
    this.canopy(centre);
    this.lampbox(centre, index);
    this.flankGlass(centre - 1.31, false, index == 0);
    this.flankGlass(centre + 1.31, index == 0, false);
  }
  guardLeg(t, u) {
    let z = this.deck(t);
    this.peg(t, u, z - 0.006, 0.023, 0.082, duplicate(extrusion), 11);
    this.peg(t, u, z + 0.009, 1.013, 0.024, duplicate(galvanized), 8);
    this.peg(t, u, z + 0.015, 0.023, 0.033, duplicate(jointMetal), 8, 0.026);
    for (let i = 0; i < 3; i++) {
      let a = (2 * PI * i) / 3;
      this.peg(t + 0.063 * Math.cos(a), u + 0.063 * Math.sin(a), z + 0.015, 0.013, 0.0095, duplicate(jointMetal), 6);
    }
  }
  guard(a, b, end = false) {
    if (b - a < 0.214) {
      return;
    }
    let u = 5.172;
    let n = Math.max(1, Math.trunc(Math.round((b - a) / 1.473)));
    for (let i = 0; i <= n; i++) {
      let t = a + ((b - a) * i) / n;
      this.guardLeg(t, u);
      if (i) {
        for (let z of [0.543, 1.008]) {
          let p = this.at(t - (b - a) / n, u, slabZ + z),
            q = this.at(t, u, slabZ + z);
          rod(p.clone(), q.clone(), 0.0241, duplicate(galvanized), 8);
          rod(p.sub(this.along.scale(0.028)), p.add(this.along.scale(0.029)), 0.0267, duplicate(extrusion), 8);
        }
      }
    }
    this.obstacle(a, b, u - 0.028, u + 0.028);
    if (!end) {
      return;
    }
    let low = slabZ + 0.543,
      high = slabZ + 1.008,
      centre = 4.208,
      r = 0.137;
    for (let z of [low, high]) {
      rod(this.at(b, u, z), this.at(b, centre, z), 0.0241, duplicate(galvanized), 8);
    }
    this.guardLeg(b, 4.389);
    for (let sign of [-1, 1]) {
      let p = this.at(b, centre, sign > 0 ? high : low);
      for (let i = 1; i <= 8; i++) {
        let a = (PI * i) / 16;
        let q = this.at(b, centre - r * Math.sin(a), (sign > 0 ? high : low) - sign * r * (1 - Math.cos(a)));
        rod(p.clone(), q.clone(), 0.0241, duplicate(galvanized), 7);
        p = q;
      }
    }
    rod(this.at(b, centre - r, low + r), this.at(b, centre - r, high - r), 0.0241, duplicate(galvanized), 8);
    this.obstacle(b - 0.034, b + 0.034, centre - r, u);
  }
  poleSign(t) {
    let u = 4.923,
      z = this.deck(t),
      h = z + 1.7;
    this.peg(t, u, z - 0.012, 0.028, 0.142, duplicate(jointMetal), 12);
    this.peg(t, u, z + 0.014, 0.047, 0.118, duplicate(extrusion), 12, 0.076);
    this.peg(t, u, z + 0.051, 2.545, 0.059, new M(0x999d9f, 0.148), 12);
    for (let j = 0; j < 4; j++) {
      let a = 0.785 + j * PI * 0.5;
      this.peg(t + 0.113 * Math.cos(a), u + 0.113 * Math.sin(a), z + 0.016, 0.018, 0.014, duplicate(jointMetal), 6);
    }
    this.peg(t, u, h - 0.003, 0.923, 0.082, new M(0xc9c8bf, 0.064), 22);
    this.peg(t, u, h - 0.003, 0.196, 0.083, new M(redEnamel), 22);
    this.peg(t, u, h + 0.756, 0.166, 0.083, new M(redEnamel), 22);
    this.peg(t, u, h + 0.916, 0.011, 0.083, new M(0x8a1c2f), 22, 0.071);
    let direction = this.along.scale(0.814).add(this.in.scale(0.581)).unit();
    platformSleeve(this.at(t, u, h + 0.4575), direction.clone(), this.side > 0);
    for (let dz of [0.41, 0.736, 1.136, 1.498]) {
      this.peg(t, u, z + dz, 0.024, 0.062, duplicate(extrusion), 11);
      if (dz > 0.722) {
        let a = dz * 8.41;
        let n = platformRadial(a),
          across = Z.cross(n);
        let c = this.at(t, u, z + dz + 0.089).add(n.scale(0.0593));
        let poster = new Print(c.clone(), across.clone());
        poster.rect(0, 0, 0.065, 0.093, 0, new M(dz > 1.2 ? 0xacafa3 : 0xe6dfce));
        poster.rect(0, 0.026, 0.054, 0.014, 0.001, new M(0x333537));
        for (let j = 0; j < 4; j++) {
          poster.rect(0, 0.006 - j * 0.009, 0.044 - (j % 3) * 0.004, 0.003, 0.0015, new M(0x555356));
        }
      }
    }
    let r = new Dice((47217 + this.side) >>> 0);
    for (let j = 0; j < 41; j++) {
      let a = r.sample(-0.8, 1.3);
      let n = this.in.scale(Math.cos(a)).add(this.along.scale(Math.sin(a))),
        right = Z.cross(n);
      let height = r.sample(0.465, 1.668);
      let p = this.at(t, u, z + height).add(n.scale(0.0596));
      let dx = right.scale(r.sample(0.002, 0.017)),
        dz = Z.scale(r.sample(0.002, 0.035)).add(n.scale(r.sample(0.0003, 0.0024)));
      quad(
        p.clone(),
        p.add(dx),
        p.add(dz).add(dx.scale(0.67)),
        p.add(dz),
        new M(r.pick([0xc6c6b9, 0x545653, 0x323938, 0x7e8686])),
      );
    }
    this.obstacle(t - 0.081, t + 0.081, u - 0.08, u + 0.08);
  }
  leanSeat(t) {
    for (let side of [-1, 1]) {
      let x = t + 0.632 * side;
      this.peg(x, 4.953, slabZ - 0.012, 0.028, 0.104, duplicate(jointMetal), 10);
      this.peg(x, 4.953, slabZ + 0.014, 0.447, 0.038, duplicate(extrusion), 9);
      rod(this.at(x, 4.681, slabZ + 0.391), this.at(x, 5.046, slabZ + 0.391), 0.034, duplicate(extrusion), 7);
      rod(this.at(x, 4.965, slabZ + 0.387), this.at(x, 5.059, slabZ + 0.846), 0.021, duplicate(extrusion), 7);
    }
    for (let i = 0; i < 6; i++) {
      let u = 4.668 + i * 0.063,
        h = slabZ + 0.415 + 0.011 * Math.abs(i - 2);
      for (let s of [-1, 1]) {
        let x = t + 0.632 * s;
        this.part(x, u, slabZ + 0.397, 0.054, 0.039, h - slabZ - 0.39, duplicate(jointMetal));
        this.peg(x, u, h + 0.029, 0.004, 0.006, duplicate(bright), 5);
      }
      this.part(t, u, h, 1.591, 0.054, 0.031, new M(i % 2 ? 0x80796e : 0x8c8378, -0.718));
    }
    for (let z of [0.691, 0.782]) {
      this.part(t, 5.016, slabZ + z, 1.584, 0.033, 0.077, new M(0x867a6c, -0.718));
    }
    for (let x of [t - 0.759, t, t + 0.759]) {
      this.part(x, 4.727, slabZ + 0.443, 0.073, 0.044, 0.009, duplicate(jointMetal));
      rod(this.at(x, 4.727, slabZ + 0.444), this.at(x, 4.727, slabZ + 0.607), 0.017, duplicate(galvanized), 7);
      rod(this.at(x, 4.727, slabZ + 0.607), this.at(x, 5.026, slabZ + 0.64), 0.017, duplicate(galvanized), 7);
    }
    this.obstacle(t - 0.808, t + 0.808, 4.623, 5.049);
  }
  bollard(t, dir) {
    let u = 5.056;
    let along = [
      0.0, 0.013, 0.037, 0.074, 0.156, 0.244, 0.331, 0.366, 0.394, 0.419, 0.444, 0.47, 0.499, 0.536, 0.582, 0.651, 0.75,
      0.863, 0.99, 1.11, 1.243, 1.397, 1.514, 1.594, 1.673, 1.717, 1.763, 1.791, 1.812, 1.823, 1.827,
    ];
    let shoulder = (s) => {
      let taper = 0.557 - 0.168 * s;
      let height = taper + (0.806 - taper) / (1 + Math.exp((s - 0.427) * 40));
      if (s > 1.621) {
        height -= 0.119 * (1 - Math.sqrt(Math.max(0, 1 - Math.pow((s - 1.621) / 0.206, 2))));
      }
      return Math.max(0.131, height);
    };
    let point = (s, k) => {
      let location = [0, 0.973, 1, 1, 0.945, 0.911, 0.863, 0.751, 0.613, 0.389, 0];
      let x = t + dir * s;
      let h = shoulder(s),
        edge = Math.min(s, 1.827 - s);
      let round = clamp(edge / 0.063, 0, 1);
      let width = 0.207 - 0.062 * (1 - Math.sqrt(Math.max(0, 1 - (1 - round) * (1 - round))));
      let base = this.deck(x);
      let m = Math.min(k, 20 - k);
      let cap = clamp((h - 0.111) / 0.178, 0, 1);
      let profile = [
        -0.019,
        -0.016,
        0.025,
        0.082,
        0.099,
        0.109,
        0.117 + (h - 0.117) * 0.28,
        h - 0.051 * cap,
        h - 0.022 * cap,
        h - 0.006 * cap,
        h,
      ];
      return this.at(x, u + (k < 10 ? -1 : 1) * width * location[m], base + profile[m]);
    };
    for (let i = 1; i < along.length; i++) {
      for (let j = 1; j < 20; j++) {
        let first = scene.v.length;
        quad(
          point(along[i - 1], j),
          point(along[i], j),
          point(along[i], j + 1),
          point(along[i - 1], j + 1),
          new M(0xcdd0ce, -0.721),
        );
        for (let k = first; k < scene.v.length; k++) {
          let p = scene.v[k].p.clone();
          let h = p.z - this.deck((this.entry - p.y) * this.side);
          let stain = clamp((0.403 - h) * 0.489, 0, 0.25);
          let speck = 0.025 * Math.sin(27 * p.y + 5.96 * p.z) + 0.042 * Math.cos(4.35 * p.y + 17.35 * p.z);
          let erode = clamp(0.423 + stain + speck, 0, 1);
          scene.v[k].rgb = blendColour(0xf8fafb, 0x909395, erode) >>> 0;
        }
      }
    }
    for (let s of [along[0], along[along.length - 1]]) {
      for (let i = 1; i <= 9; i++) {
        quad(point(s, i), point(s, 20 - i), point(s, 19 - i), point(s, i + 1), new M(0xd5d5d0, -0.721));
      }
    }
    let centre = t + dir * 0.163,
      h = this.deck(centre) + 0.796;
    this.part(centre, u, h, 0.358, 0.316, 0.013, new M(0xa1a1a0, 0.063));
    for (let i = 0; i < 12; i++) {
      let pt = (j, end) => {
        let a = (PI * j) / 12;
        let s = Math.cos(a),
          z = Math.pow(Math.max(0, Math.sin(a)), 0.69);
        return this.at(
          centre + end * 0.181,
          u + 0.171 * copySign(Math.pow(Math.abs(s), 0.587), s),
          h + 0.011 + 0.061 * z,
        );
      };
      quad(pt(i, -1), pt(i, 1), pt(i + 1, 1), pt(i + 1, -1), new M(0xd7d8d6, -0.721));
      for (let side of [-1, 1]) {
        let c = this.at(centre + 0.181 * side, u, h + 0.011);
        quad(c.clone(), pt(i, side), pt(i + 1, side), pt(i + 1, side), new M(0xd4d4d1, -0.721));
      }
    }
    this.obstacle(t, t + dir * 1.827, u - 0.207, u + 0.207);
  }
  hazard(t) {
    let u = 5.071;
    this.peg(t, u, slabZ - 0.015, 0.038, 0.091, duplicate(extrusion), 10);
    this.peg(t, u, slabZ + 0.011, 1.584, 0.032, duplicate(galvanized), 8);
    this.part(t, u, slabZ + 0.548, 0.069, 0.314, 1.035, duplicate(jointMetal));
    let marker = new Print(this.at(t + 0.036, u, slabZ + 1.068), this.in.scale(-1));
    marker.rect(0, 0, 0.292, 1.01, 0, new M(0xe2a420));
    for (let i = 0; i < 4; i++) {
      let z = -0.488 + i * 0.237;
      quad(
        marker.at(-0.146, z + 0.124, 0.003),
        marker.at(0.146, z, 0.003),
        marker.at(0.146, z + 0.121, 0.003),
        marker.at(-0.146, z + 0.245, 0.003),
        new M(0x262427),
      );
    }
    for (let z of [-0.413, 0.433]) {
      marker.disc(0, z, 0.009, 0.005, new M(0x969388), 7);
    }
    this.obstacle(t - 0.038, t + 0.038, u - 0.15, u + 0.15);
  }
  build() {
    group(this.side < 0 ? 'Spadina / 8134 southbound' : 'Spadina / 7358 northbound');
    let first = this.side < 0 ? 8.605 : 12.496,
      second = this.side < 0 ? 12.708 : 17.282,
      third = this.side < 0 ? 17.427 : 21.386;
    this.bollard(2.141, -1);
    this.bollard(2.966, 1);
    this.poleSign(this.side < 0 ? 5.922 : 9.817);
    this.guard(5.021, first - 2.143);
    this.guard(third + 2.123, 37.641, true);
    this.leanSeat(third + 4.388);
    this.hazard(37.873);
    this.shelter(first, 0);
    this.shelter(second, 1);
    this.shelter(third, 2);
  }
}

export const support = 14.545;

export const runZ = 5.717;

export const wireR = 0.0085;

export const stations = [
  startY,
  -78.14,
  -49.72,
  -16.605,
  17.886,
  48.743,
  79.315,
  109.909,
  141.72,
  173.406,
  217.38, // Harbord north curb. Span and both shaft colliders travel together.
  237,
];

export const bronze = new M(0x51473b, 0.089);

export const steelSpan = new M(0x3d4243, 0.27);

export const hanger = new M(0xc0c1bc, 0.148);

export const blackPorcelain = new M(0x312c2a, 0.394);

export const overheadGreen = new M(0x264942, 0.139);

export const zinc = new M(0x8e8f87, 0.285);

export function contact(j, side) {
  let stagger = (j & 1 ? 0.116 : -0.122) * side;
  return new V(spadina + side * 1.65 + stagger, stations[j], runZ + wireR);
}

// North of Harbord the east curb follows the streetcar portal out
// to 161.68. The guy span, insulator and collider follow the same pole.
export function shaftOffset(side,y) {
  return side>0 && y>=215.896 ? 162.50-spadina : support;
}
export function bridge(x, y) {
  let u = (x - spadina) / shaftOffset(x-spadina,y);
  return new V(x, y, 6.027 + 0.737 * u * u + 0.025 * u);
}

export function shaft(side, y, near) {
  let x = spadina + side * shaftOffset(side,y);
  let h = bridge(x, y).z;
  let groundZ = wcGrade(x, y);
  let ring = (z, height, r, m, tip = -1) => {
    rod(new V(x, y, z), new V(x, y, z + height), r, m, near ? 11 : 7, tip);
  };
  ring(groundZ - 0.023, 0.139, 0.276, tile('grit', 4, 0xc6bfb3));
  ring(groundZ + 0.104, 0.063, 0.237, duplicate(jointMetal));
  ring(groundZ + 0.165, 0.083, 0.216, duplicate(overheadGreen), 0.177);
  ring(groundZ + 0.242, 0.369, 0.177, duplicate(overheadGreen), 0.162);
  ring(groundZ + 0.605, 0.059, 0.17, duplicate(overheadGreen), 0.134);
  ring(groundZ + 0.662, 7.143 - groundZ - 0.662, 0.129, duplicate(overheadGreen), 0.084);
  ring(h - 0.133, 0.171, 0.108, duplicate(jointMetal));
  ring(h - 0.097, 0.057, 0.113, duplicate(overheadGreen));
  ring(7.133, 0.082, 0.093, duplicate(overheadGreen), 0.077);
  ring(7.2, 0.242, 0.065, duplicate(zinc), 0.052);
  ring(7.426, 0.054, 0.062, duplicate(zinc), 0.028);
  if (near) {
    for (let k = 0; k < 6; k++) {
      let p = new V(x, y, groundZ + 0.16).add(platformRadial((PI * k) / 3).scale(0.22));
      rod(p.clone(), p.add(Z.scale(0.038)), 0.018, duplicate(galvanized), 6);
    }
    for (let z of [0.366, 0.719, 1.25, 2.69, 5.886]) {
      ring(z, 0.028, z < 0.72 ? 0.18 : z < 4 ? 0.136 : 0.108, duplicate(z < 0.72 ? overheadGreen : zinc));
    }
    let p = new V(x, y, groundZ + 1.559),
      u = Y.scale(side);
    let tag = new Print(p.add(X.scale(-0.132 * side)), u.scale(-1));
    tag.rect(0, 0, 0.116, 0.202, 0, new M(0xd9cdc1, 0.06));
    tag.rect(0, 0.064, 0.105, 0.024, 0.0015, new M(redEnamel));
    for (let i = 0; i < 4; i++) {
      tag.rect(0, 0.031 - 0.019 * i, 0.083 - (i % 2) * 0.022, 0.008, 0.002, new M(0x534742));
    }
    for (let sign of [-1, 1]) {
      let q = new V(x, y, h).add(X.scale(-side * 0.152)).add(Y.scale(sign * 0.047));
      rod(new V(x, y, h), q.clone(), 0.017, duplicate(steelSpan), 6);
      rod(q.clone(), q.add(X.scale(-side * 0.196)).sub(Z.scale(0.018)), 0.011, duplicate(zinc), 6);
    }
  }
  block(x - 0.24, y - 0.24, x + 0.24, y + 0.24);
}

export function insulator(at, direction, near) {
  let u = direction.unit();
  rod(at.sub(u.scale(0.109)), at.add(u.scale(0.109)), 0.018, duplicate(steelSpan), 6);
  if (!near) {
    rod(at.sub(u.scale(0.092)), at.add(u.scale(0.092)), 0.047, duplicate(blackPorcelain), 6);
    return;
  }
  rod(at.sub(u.scale(0.079)), at.add(u.scale(0.079)), 0.033, duplicate(blackPorcelain), 7);
  for (let s of [-1, 1]) {
    let end = at.add(u.scale(s * 0.057));
    rod(end.sub(u.scale(0.023)), end.add(u.scale(0.023)), 0.054, duplicate(blackPorcelain), 8);
    rod(end.sub(u.scale(0.01)), end.add(u.scale(0.01)), 0.06, new M(0x42352c, 0.264), 8);
    rod(at.add(u.scale(s * 0.079)), at.add(u.scale(s * 0.113)), 0.019, duplicate(zinc), 6);
  }
}

export function span(j) {
  let y = stations[j];
  let near = Math.abs(y) < 65;
  for (let s of [-1, 1]) {
    shaft(s, y, near);
  }
  let n = near ? 28 : 12;
  for (let k = 0; k < n; k++) {
    const left = shaftOffset(-1,y), right=shaftOffset(1,y);
    const a = spadina - left + (left+right)*k/n,
      b = spadina - left + (left+right)*(k+1)/n;
    rod(bridge(a, y), bridge(b, y), 0.0096, duplicate(steelSpan), 5);
  }
  for (let s of [-1, 1]) {
    let wire = contact(j, s),
      head = bridge(wire.x, y),
      end = bridge(wire.x + s * 1.037, y);
    insulator(head.clone(), X.clone(), near);
    insulator(end.clone(), X.clone(), near);
    if (near) {
      insulator(bridge(spadina + s * (shaftOffset(s,y) - 1.043), y), X.clone(), near);
    }
    rod(head.sub(Z.scale(0.128)), head.clone(), 0.011, duplicate(bronze), 6);
    rod(head.sub(Z.scale(0.129)), head.sub(Z.scale(0.095)), 0.032, duplicate(jointMetal), 6);
    for (let sign of [-1, 1]) {
      let adjacent = j + sign;
      if (adjacent < 0 || adjacent >= stations.length) {
        continue;
      }
      let axis = contact(adjacent, s).sub(wire).unit();
      let foot = wire.add(axis.scale(1.526));
      rod(head.sub(Z.scale(0.121)), foot.add(Z.scale(0.032)), 0.0079, duplicate(steelSpan), 5);
      rod(
        foot.sub(axis.scale(0.124)).add(Z.scale(0.016)),
        foot.add(axis.scale(0.124)).add(Z.scale(0.016)),
        0.017,
        duplicate(bronze),
        6,
      );
      rod(
        foot.sub(axis.scale(0.034)).add(Z.scale(0.037)),
        foot.add(axis.scale(0.034)).add(Z.scale(0.037)),
        0.013,
        duplicate(zinc),
        5,
      );
    }
    let q = end.sub(Z.scale(0.042));
    let x = [0.07, 0.164, 0.243, 0.792, 0.954, 1];
    let z = [-0.074, -0.059, -0.063, -0.163, -0.209, -0.257];
    for (let k = 0; k < 6; k++) {
      let p = end
        .scale(1 - x[k])
        .add(head.scale(x[k]))
        .add(Z.scale(z[k]));
      rod(q.clone(), p.clone(), k > 0 ? 0.013 : 0.0085, duplicate(k > 0 ? hanger : steelSpan), 6);
      q = p;
    }
    rod(q.clone(), wire.add(Z.scale(0.013)), 0.011, duplicate(hanger), 6);
    rod(
      wire.sub(Y.scale(0.076)).add(Z.scale(0.014)),
      wire.add(Y.scale(0.076)).add(Z.scale(0.014)),
      0.016,
      duplicate(bronze),
      6,
    );
    if (near) {
      rod(
        head.sub(X.scale(0.038)).sub(Z.scale(0.041)),
        head.add(X.scale(0.038)).sub(Z.scale(0.041)),
        0.018,
        duplicate(blackPorcelain),
        7,
      );
    }
  }
}

// Register the copper to the track as it fans out around the crescent.
// Chords, not a flexible spline, span each pair of fittings. Bias the
// pull-offs away from the centre of curvature to keep the contact strip
// over the shoe between the fittings as well as at the poles.
export const curveIntervals = 24;

export function curveContact(side, i) {
  if (!i) {
    return contact(0, side);
  }
  let s = (crescentLength(side) * i) / curveIntervals;
  let entry = Math.min(s, crescentLength(side) - s);
  let pull = entry < 41 ? -0.139 : entry > 56 ? 0.106 : 0;
  return position(side, s, pull + (i % 2 ? 0.029 : -0.022), runZ + wireR);
}

export function curve(side) {
  for (let i = 1; i <= curveIntervals; i++) {
    let p = curveContact(side, i - 1),
      q = curveContact(side, i);
    rod(p.clone(), q.clone(), wireR, duplicate(bronze), 8);
    let s = (crescentLength(side) * i) / curveIntervals;
    let a = crescentSample(side, s);
    let throat = i == 1 || i >= curveIntervals - 1;
    let reach = throat ? streetWidth(s) + 0.844 : -3.13;
    let column = position(side, s, reach, 0.101);
    let tip = column.add(Z.scale(7.05)),
      shoe = q.add(Z.scale(0.027));
    let elbow = column.add(Z.scale(6.245));
    let out = a.n.scale(throat ? -1 : 1);
    rod(column.clone(), tip.clone(), 0.112, duplicate(overheadGreen), 6, 0.078);
    rod(column.clone(), column.add(Z.scale(0.216)), 0.21, duplicate(jointMetal), 7, 0.16);
    rod(tip.clone(), tip.add(Z.scale(0.071)), 0.096, duplicate(zinc), 6, 0.063);
    rod(elbow.sub(Z.scale(0.112)), elbow.add(Z.scale(0.089)), 0.129, duplicate(overheadGreen), 6);
    let top = shoe.add(Z.scale(0.488));
    if (throat) {
      rod(tip.sub(Z.scale(0.114)), top.clone(), 0.013, duplicate(steelSpan), 5);
      if (side < 0) {
        rod(top.clone(), curveContact(1, i).add(Z.scale(0.515)), 0.014, duplicate(steelSpan), 5);
      }
    } else {
      rod(elbow.clone(), top.add(out.scale(0.278)), 0.042, duplicate(galvanized), 6, 0.023);
      rod(tip.sub(Z.scale(0.132)), top.sub(out.scale(0.419)), 0.013, duplicate(steelSpan), 5);
      rod(elbow.clone(), top.add(out.scale(0.219)).sub(Z.scale(0.231)), 0.018, duplicate(overheadGreen), 5);
    }
    insulator(top.add(out.scale(0.022)), out.clone(), false);
    rod(top.clone(), shoe.clone(), 0.015, duplicate(hanger), 5);
    rod(
      throat ? top.add(tip.sub(Z.scale(0.114)).sub(top).scale(0.045)) : top.add(out.scale(0.219)).sub(Z.scale(0.231)),
      shoe.clone(),
      0.012,
      duplicate(steelSpan),
      5,
    );
    rod(
      q.sub(a.t.scale(0.119)).add(Z.scale(0.015)),
      q.add(a.t.scale(0.119)).add(Z.scale(0.015)),
      0.018,
      duplicate(bronze),
      6,
    );
  }
}

export function overheadBuild() {
  group('Spadina / copper contact wires and span fittings');
  for (let j = 0; j < stations.length; j++) {
    span(j);
    if (j) {
      for (let s of [-1, 1]) {
        rod(contact(j - 1, s), contact(j, s), wireR, duplicate(bronze), 8);
      }
    }
  }
  for (let s of [-1, 1]) {
    curve(s);
  }
}

export function platformBuild() {
  new Island(-1).build();
  new Island(1).build();
  overheadBuild();
}
