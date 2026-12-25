import { group, scene, M, block } from '../../../engine/geometry/context.js';
import { glazing } from '../../../world/chinatown/buildings/interiors.js';
import { V, duplicate, nearest } from '../../../engine/geometry/math.js';
import { oval, patchMesh } from '../../../world/chinatown/core/shapes.js';
import { rod, tile, PI, quad, iron, steel, box, face, ring } from '../../../world/chinatown/core/geometry.js';
import { Fleet } from '../../../engine/geometry/library.js';
import { VertexBuffer, Vertex } from '../../../engine/geometry/buffer.js';
import { firstWheel } from '../../../simulation/chinatown/traffic.js';
import { Y, Z, X } from '../../../simulation/chinatown/coordinates.js';
import { npcEnabled } from '../../../simulation/config.js';
import { portrait } from '../../cast/chinatown/portrait.js';

export class autoBodyPoint {
  constructor(p = Array(3).fill(0), n = Array(3).fill(0), material = 0, uv = Array(2).fill(0)) {
    this.p = p;
    this.n = n;
    this.material = material;
    this.uv = uv;
  }
}

export class Shell {
  constructor(points = [], indices = []) {
    this.points = points;
    this.indices = indices;
  }
}

let carFleet;
export function car(x, y, paint, distantParked = false) {
  let suv = paint == 0x474b54 || paint == 0x35262a || paint == 0xd9d8ce || paint == 0x394652 || paint == 0x355260;
  group((scene.joint ? 'Traffic / ' : 'Street / ') + (suv ? 'SUV ' : 'Sedan ') + String(Math.trunc(x)));
  let m = new M(paint, 0.617),
    gl = glazing(-9),
    chrome = new M(0xbcc6c8, 0.75),
    seal = new M(0x111419, 0.16);
  let dir = y > -3 ? -1 : 1,
    h = suv ? 1.558 : 1.389;
  let bulb = (tint, power) => {
    return new M(tint, scene.joint ? power : 0.7);
  };
  let P = (a, b, z) => {
    return new V(x + dir * a, y + dir * b, z);
  };
  let E = (u, v, z, radius, t, e = 0.65) => {
    oval(P(u, v, z), radius.clone(), duplicate(t), 16, 8, e);
  };
  let edge = (a, b, r, t) => {
    rod(a.clone(), b.clone(), r, duplicate(t), 6);
  };
  let fleet = (carFleet ??= new Fleet(scene.sourceDir + '/../autos.mesh'));
  let shell = fleet.shell[+suv];
  let finish = [
    m,
    duplicate(gl),
    duplicate(chrome),
    new M(0xdce4ed, 0.91),
    new M(0xe38a30, 0.48),
    bulb(0x951020, 1.52),
    bulb(0xf4f5ff, 3.57),
    bulb(0xf7291b, 2.1),
    new M(0x4f535a, 0.68),
    tile('matAutoTrim', 0, paint, 0.617),
    tile('matAutoTrim', 0, 0xdadada, 0.28),
    new M(0xd8dbe3, 0.65),
    new M(0x191a1d, 0.55),
    new M(0x1e1f21, 0.13),
    new M(0x18191b, 0.21),
  ];
  let vertices = new VertexBuffer();

  for (let a of shell.points) {
    let t = duplicate(finish[a.material]);
    let p = P(a.p[0] / 12500, a.p[1] / 12500, a.p[2] / 12500);
    let n = new V(a.n[0] * dir, a.n[1] * dir, a.n[2]).unit();
    vertices.push(new Vertex(p.clone(), n.clone(), a.uv[0] / 65535, a.uv[1] / 65535, t.col, t.tex, t.g, scene.joint));
  }
  for (let i = 0; i < shell.indices.length; i += 3) {
    let a = duplicate(vertices[shell.indices[i]]),
      b = duplicate(vertices[shell.indices[i + 1]]),
      c = duplicate(vertices[shell.indices[i + 2]]);
    if (suv && scene.joint && a.gloss == -9) {
      let mid = a.p
        .add(b.p.clone())
        .add(c.p.clone())
        .scale(1 / 3);
      let longitudinal = (mid.x - x) * dir;
      if (Math.abs(mid.y - y) > 0.42 && mid.z > 0.608 && mid.z < 0.976 && Math.abs(longitudinal) > 1.96) {
        let lamp = longitudinal > 0 ? bulb(0xfff2db, 2.14) : bulb(0xad0f0e, 1.62);
        for (let t of [a, b, c]) {
          t.gloss = lamp.g;
          t.rgb = lamp.col;
        }
      }
    }
    scene.v.push(a);
    scene.v.push(b);
    scene.v.push(c);
  }
  for (let q of [-1, 1]) {
    for (let sx of [-1, 1]) {
      let w = sx * 1.411;
      let body = scene.joint;
      if (body >= 2 && body < 5) {
        scene.joint = ((((firstWheel >>> 0) + (Math.imul((body - 2) >>> 0, 2) >>> 0)) >>> 0) + ((sx > 0) >>> 0)) >>> 0;
      }
      let hub = P(w, (suv ? 0.906 : 0.882) * q, 0.333);
      let rim = (z, r, turn) => {
        return hub.add(Y.scale(q * dir * z)).add(new V(Math.cos(turn), 0, Math.sin(turn)).scale(r));
      };
      class Ring {
        constructor(depth = 0, radius = 0) {
          this.depth = depth;
          this.radius = radius;
        }
      }
      let tire = [
        new Ring(-0.214, 0.226),
        new Ring(-0.214, 0.286),
        new Ring(-0.205, 0.312),
        new Ring(-0.187, 0.329),
        new Ring(-0.153, 0.332),
        new Ring(-0.141, 0.332),
        new Ring(-0.137, 0.326),
        new Ring(-0.131, 0.326),
        new Ring(-0.127, 0.332),
        new Ring(-0.092, 0.332),
        new Ring(-0.088, 0.325),
        new Ring(-0.082, 0.325),
        new Ring(-0.078, 0.332),
        new Ring(-0.035, 0.332),
        new Ring(-0.023, 0.328),
        new Ring(-0.014, 0.322),
        new Ring(-0.002, 0.307),
        new Ring(0.002, 0.291),
        new Ring(0.001, 0.271),
        new Ring(0.003, 0.267),
        new Ring(0.004, 0.253),
        new Ring(0.002, 0.24),
        new Ring(0.002, 0.225),
        new Ring(-0.011, 0.22),
      ];
      patchMesh(
        distantParked ? 16 : 48,
        distantParked ? 6 : tire.length - 1,
        new M(0x1b1b1e),
        (u, v) => {
          let { depth: d, radius: r } = tire[nearest(v * (tire.length - 1))];
          return rim(d, r, 2 * u * PI);
        },
        true,
      );
      rod(hub.sub(Y.scale(q * dir * 0.21)), hub.sub(Y.scale(q * dir * 0.045)), 0.229, new M(0x28272a), 24);
      rod(hub.sub(Y.scale(q * dir * 0.044)), hub.sub(Y.scale(q * dir * 0.04)), 0.165, new M(0x656366, 0.3), 24);
      patchMesh(
        distantParked ? 14 : 40,
        distantParked ? 4 : 7,
        duplicate(chrome),
        (u, t) => {
          return rim(0.005 + 0.011 * Math.sin(t * 2 * PI), 0.222 + 0.011 * Math.cos(t * 2 * PI), u * 2 * PI);
        },
        true,
      );
      let spokes = suv ? 5 : paint % 2 ? 7 : 10;
      for (let k = 0; k < spokes; k++) {
        let a = (2 * PI * k) / spokes;
        for (let j = 0; j < (spokes > 7 ? 1 : 2); j++) {
          let t = a + j * 0.213;
          let d = j ? 0.02 : 0.016;
          let p = rim(0.023, 0.045, a),
            end = rim(0.003, 0.222, t);
          let shift = new V(-Math.sin(t), 0, Math.cos(t)).scale(d),
            offset = Y.scale(dir * q * 0.012);
          quad(p.sub(shift), end.sub(shift.scale(0.58)), end.add(shift.scale(0.58)), p.add(shift), duplicate(chrome));
          for (let f of [-1, 1]) {
            quad(
              p.add(shift.scale(f)),
              end.add(shift.scale(f * 0.58)),
              end.add(shift.scale(f * 0.58)).sub(offset),
              p.add(shift.scale(f)).sub(offset),
              new M(iron),
            );
          }
        }
      }
      rod(hub.sub(Y.scale(q * dir * 0.039)), hub.add(Y.scale(0.023 * q * dir)), 0.062, new M(steel), 16);
      rod(hub.add(Y.scale(0.023 * q * dir)), hub.add(Y.scale(0.028 * q * dir)), 0.029, duplicate(seal), 16);
      for (let i = 0; i < 5; i++) {
        let bolt = rim(0.023, 0.045, (2 * PI * i) / 5);
        rod(bolt.clone(), bolt.add(Y.scale(q * dir * 0.008)), 0.007, duplicate(chrome), 6);
      }
      scene.joint = body;
      patchMesh(34, 2, duplicate(seal), (u, t) => {
        let ang = u * PI;
        return P(w + 0.386 * Math.cos(ang), q * (0.55 + 0.275 * t), 0.311 + 0.387 * Math.sin(ang));
      });
      E(w, q * 0.621, 0.409, new V(0.387, 0.077, 0.29), duplicate(seal));
    }
    let plate = q > 0 ? (suv ? 0.478 : 0.462) : suv ? 0.953 : 0.792;
    let base = q > 0 ? 2.345 : suv ? 2.255 : 2.218;
    box(P(q * (base - 0.036), -0.169, plate - 0.086), P(q * (base + 0.007), 0.169, plate + 0.086), duplicate(seal));
    box(P(q * (base + 0.007), -0.154, plate - 0.076), P(q * (base + 0.009), 0.154, plate + 0.076), new M(0xe5e6de));
    let variant = (paint >>> 0) % 7 | 0;
    let digits = [
      [7 & 255, 5 & 255, 5 & 255, 5 & 255, 7 & 255],
      [2 & 255, 6 & 255, 2 & 255, 2 & 255, 7 & 255],
      [7 & 255, 1 & 255, 7 & 255, 4 & 255, 7 & 255],
      [7 & 255, 1 & 255, 7 & 255, 1 & 255, 7 & 255],
      [5 & 255, 5 & 255, 7 & 255, 1 & 255, 1 & 255],
      [7 & 255, 4 & 255, 7 & 255, 1 & 255, 7 & 255],
      [7 & 255, 4 & 255, 7 & 255, 5 & 255, 7 & 255],
      [7 & 255, 1 & 255, 1 & 255, 1 & 255, 1 & 255],
      [7 & 255, 5 & 255, 7 & 255, 5 & 255, 7 & 255],
      [7 & 255, 5 & 255, 7 & 255, 1 & 255, 7 & 255],
      [6 & 255, 5 & 255, 6 & 255, 5 & 255, 6 & 255],
      [7 & 255, 4 & 255, 4 & 255, 4 & 255, 7 & 255],
      [5 & 255, 5 & 255, 7 & 255, 5 & 255, 5 & 255],
      [7 & 255, 2 & 255, 2 & 255, 2 & 255, 2 & 255],
    ];
    for (let j = 0; j < 7; j++) {
      let num = j < 4 ? 10 + ((j + variant) % 4) : (j * 5 + variant * 3) % 10;
      for (let r = 0; r < 5; r++) {
        for (let i = 0; i < 3; i++) {
          if (digits[num][r] & (4 >> i)) {
            let b = q * ((j - 3) * 0.035 + 0.008 * (i - 1) + (j >= 4 ? 0.012 : 0) - 0.005);
            let z = plate + 0.013 - r * 0.011;
            face(P(q * (base + 0.01), b, z), Y.scale(q * dir * 0.008), Z.scale(0.011), new M(0x2b4368));
          }
        }
      }
    }
    for (let j = 0; j < 9; j++) {
      face(
        P(q * (base + 0.01), q * (j - 4) * 0.012, plate + 0.037),
        Y.scale(q * dir * 0.008),
        Z.scale(0.01),
        new M(0x3c5178),
      );
    }
  }
  if (!suv) {
    for (let side of [-1, 1]) {
      for (let u of [0.026, -1.041]) {
        let z = 0.88 - 0.038 * u;
        E(u, 0.871 * side, z, new V(0.092, 0.024, 0.022), duplicate(seal));
        E(u, 0.894 * side, z + 0.005, new V(0.099, 0.016, 0.015), duplicate(paint % 2 ? chrome : m));
      }
    }
    for (let l = 0; l < 6; l++) {
      let z = 0.327 + 0.023 * l;
      for (let side of [-1, 1]) {
        edge(P(2.319, 0, z), P(2.263, 0.387 * side, z), 0.0065, new M(iron));
      }
    }
  }
  let hide = new M(suv ? 0x39353a : 0x37383e, 0.081),
    trim = new M(suv ? 0x5d5450 : 0x4b494a, 0.068);
  box(P(-1.81, -0.773, 0.29), P(1.226, 0.773, 0.452), duplicate(seal));
  box(P(0.656, -0.768, 0.332), P(1.254, 0.768, 0.812), duplicate(seal));
  E(0.762, 0.371, 0.818, new V(0.251, 0.236, 0.102), duplicate(hide), 0.58);
  E(0.031, 0, 0.624, new V(0.628, 0.114, 0.247), duplicate(seal), 0.35);
  for (let s of [-1, 1]) {
    box(P(-1.705, 0.727 * s, 0.334), P(1.124, 0.789 * s, 0.881), duplicate(hide));
    for (let lateral of [0.193, -0.772]) {
      let top = suv ? 1.207 : 1.108;
      E(lateral - 0.28, s * 0.395, 0.62, new V(0.092, 0.248, 0.294), duplicate(hide), 0.37);
      E(lateral, s * 0.395, 0.589, new V(0.307, 0.237, 0.079), trim, 0.49);
      E(lateral - 0.255, s * 0.395, 0.856, new V(0.101, 0.242, 0.249), duplicate(hide), 0.53);
      for (let k of [-0.184, 0.184]) {
        edge(P(lateral - 0.119, s * 0.395 + k, 0.68), P(lateral - 0.238, s * 0.395 + k, 1.008), 0.054, trim);
      }
      for (let k of [-0.071, 0.071]) {
        edge(P(lateral - 0.262, s * 0.395 + k, 1.012), P(lateral - 0.262, s * 0.395 + k, top), 0.011, new M(steel));
      }
      E(lateral - 0.278, s * 0.395, top, new V(0.071, 0.134, 0.102), duplicate(hide), 0.44);
    }
  }
  E(-1.513, 0, 0.742, new V(0.351, 0.772, 0.168), duplicate(hide), 0.47);
  let steering = P(0.508, 0.382, 0.894);
  rod(steering.clone(), P(0.74, 0.382, 0.779), 0.043, new M(iron), 10);
  ring(
    steering.clone(),
    Y.clone(),
    X.scale(0.34 * dir)
      .add(Z)
      .unit(),
    0.167,
    0.016,
    duplicate(seal),
    20,
  );
  for (let s of [-1, 1]) {
    edge(steering.clone(), steering.add(Y.scale(0.165 * s)), 0.018, duplicate(seal));
  }
  E(0.5, 0.382, 0.894, new V(0.041, 0.071, 0.056), duplicate(hide));
  edge(P(0.17, 0, h - 0.037), P(0.27, 0, h - 0.164), 0.014, duplicate(seal));
  E(0.27, 0, h - 0.164, new V(0.03, 0.114, 0.045), duplicate(seal), 0.38);
  if (suv) {
    for (let s of [-1, 1]) {
      let sweep = (y) => {
        return P(0.907 - 0.231 * y * y, y, 1.168 + 0.006 * s);
      };
      let middle = 0.301 * s + 0.062;
      edge(P(0.916 - 0.06, 0.47 * s, 1.133), sweep(middle), 0.0055, duplicate(seal));
      for (let j = -4; j < 4; j++) {
        edge(sweep(middle + 0.061 * j), sweep(middle + 0.061 * (j + 1)), 0.006, duplicate(seal));
      }
    }
  }
  if (npcEnabled && scene.joint) {
    let jacket = scene.joint == 2 ? 0x54454a : scene.joint == 3 ? 0x45454d : 0x414855;
    let skin = scene.joint == 3 ? 0x92543c : 0xce9071;
    let z = suv ? 1.261 : 1.184;
    E(0.114, 0.382, 0.865, new V(0.166, 0.206, 0.281), new M(jacket));
    E(0.112, 0.382, 1.081, new V(0.076, 0.072, 0.089), new M(skin));
    portrait(P(0.132, 0.382, z - 1.628), dir, ((12 + scene.joint) >>> 0) | 0, skin, 0x2c211c, scene.joint == 4 ? 6 : 1);
    for (let s of [-1, 1]) {
      let elbow = P(0.246, 0.378 + s * 0.189, 0.753),
        hand = P(0.522, 0.382 + s * 0.135, 0.962);
      rod(P(0.119, 0.382 + s * 0.159, 0.993), elbow.clone(), 0.063, new M(jacket), 9);
      rod(elbow.clone(), hand.clone(), 0.041, new M(jacket), 8);
      oval(hand.clone(), new V(0.041, 0.033, 0.054), new M(skin), 10, 8);
    }
    edge(P(0.166, 0.543, 1.044), P(0.236, 0.197, 0.677), 0.022, duplicate(seal));
  }
  block(x - 2.394, y - 1.07, x + 2.394, y + 1.07);
}
