import { M, group, block } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { quad, B, pole, face, rod, PI } from '../core/geometry.js';
import { place, Dice, label } from './design.js';
import { spadina } from '../../../simulation/campus/plan.js';
import { glazing, shopPane } from './interiors.js';
import {
  danielsGrass,
  danielsRadius,
  danielsPaver,
  danielsWestGrade,
  danielsWestEdge,
  danielsBank,
  studioLine,
} from '../../../simulation/campus/heritage-levels.js';
import { northCourt } from './context-crescent.js';

export const heritageLimestone = new M(0xb9aa94, 0.0216);

export const lightStone = new M(0xc8bba5, 0.0216);

export const heritageBrick = new M(0xb39e83, 0.0215);

export const ochre = new M(0xaa9270, 0.0215);

export const heritageSlate = new M(0x373a3f, 0.047);

export const tin = new M(0x56595d, 0.41);

export const frame = new M(0x272d31, 0.41);

export const plaster = new M(0xbab19e, -1.42);

export const heritageIronwork = new M(0x29282a, 0.36);

export const brasswork = new M(0x967344, 0.55);

export const heritageConcrete = new M(0xaaa698, 0.0214);

export const heritageLamp = new M(0xffeac4, 1.72);

export function upright(a, b, width, depth, m) {
  let axis = b.sub(a).unit(),
    out = axis
      .cross((Math.abs(axis.y) > 0.99 ? X : Y).clone())
      .unit()
      .scale(width),
    back = axis.cross(out).unit().scale(depth);
  a = a.sub(out.add(back).scale(0.5));
  b = b.sub(out.add(back).scale(0.5));
  for (let pair of [
    [new V(), out],
    [out, out.add(back)],
    [out.add(back), back],
    [back, new V()],
  ]) {
    quad(a.add(pair[0].clone()), a.add(pair[1].clone()), b.add(pair[1].clone()), b.add(pair[0].clone()), m);
  }
}

// A recessed drafting studio. Daylight enters through the same sheet that
// reflects the trees outside. Linear lights are separate from the slab.
export function drafting(x, y, z, span, room, d) {
  let wood = new M(0x9e7348, 0.0218);
  let ledge = room == 0 ? 0.92 : 0.795;
  B(x - span, y - 0.42, z + ledge - 0.083, x + span, y + 0.44, z + ledge, new M(d.tint(0xd1bf9d, 0.071)));
  for (let side of [-1, 1]) {
    let end = x + side * (span - 0.103);
    B(end - 0.044, y - 0.351, z, end + 0.044, y + 0.337, z + ledge, duplicate(wood));
  }
  for (let k = -1; k < 2; k++) {
    let t = x + k * span * 0.585;
    if (d.sample() < 0.347) {
      for (let i = 0; i < 4; i++) {
        let w = d.sample(0.059, 0.12),
          h = d.sample(0.09, 0.403);
        B(
          t - 0.226 + i * 0.13,
          y - 0.227,
          z + ledge,
          t - 0.226 + i * 0.13 + w,
          y + 0.126,
          z + ledge + h,
          new M(d.tint(0xe5dfcc, 0.12)),
        );
      }
    } else {
      B(t - 0.099, y + 0.029, z + ledge, t + 0.099, y + 0.111, z + ledge + 0.253, new M(0x403f39));
      B(t - 0.269, y + 0.044, z + ledge + 0.162, t + 0.269, y + 0.117, z + ledge + 0.514, new M(0x373638));
      if (d.sample() < 0.429) {
        B(t - 0.245, y + 0.042, z + ledge + 0.189, t + 0.246, y + 0.051, z + ledge + 0.487, new M(0x8ba0ac, -1.42));
      }
    }
  }
}

// A shallow central inflection and raised outer corners. The old sawtooth
// outline belongs to the folded roof BEHIND the north curtain wall.
export function northFacade() {
  group('Daniels / four north storeys, structural glass and drafting studio');
  place(new V(spadina, -165.365, 0), X.scale(-1), () => {
    let dark = new M(0x282f38, 0.38),
      alu = new M(0x666b70, 0.42),
      ceiling = new M(0xd1c7ac, -1.42),
      shade = new M(0xb9b4aa, -1.42),
      trim = new M(0x6c6b68, 0.53);
    let left = -26,
      right = 22;
    let bay = 1.234;
    const pos = (x, z = 0) => new V(x, -165.365 - studioLine(spadina - x), z);
    let tip = (x) => {
      let p = pos(x);
      p.z = 17.367 - p.y * 2.219;
      return p;
    };
    let d = new Dice(23987456);
    let l = left * bay,
      r = right * bay;
    B(l + 4.559, 9.63, 0.11, r - 4.553, 21.3, 14.961, new M(0x626067));
    for (let j = 0; j < 4; j++) {
      let z = [0.21, 3.82, 8.468, 12.137][j];
      let top = [3.82, 8.468, 12.137, 17.168][j];
      B(l, 0.129, z - 0.196, r, 9.691, z, duplicate(heritageConcrete));
      B(l, 7.37, z, r, 7.551, top, j == 1 ? new M(0x968260, -1.42) : new M(0xc0b393, -1.48));
      for (let k = left; k < right; k += 4) {
        let a = k * bay,
          b = a + 4 * bay,
          m = (a + b) * 0.5;
        if (a < -29 || b > 26) {
          continue;
        }
        B(a - 0.14, 3.37, z, a + 0.14, 3.698, top, duplicate(alu));
        if (j == 0 && k >= -6 && k < 6) {
          continue;
        }
        if (j > 0 && d.sample() > 0.36) {
          drafting(m, d.sample(1.53, 2.728), z, 1.763, j, d);
        }
        for (let t of [a + 0.694, b - 0.688]) {
          B(t - 0.039, 1.03, top - 0.419, t + 0.039, 6.85, top - 0.347, new M(0x6a6762));
          B(t - 0.031, 1.036, top - 0.439, t + 0.031, 6.842, top - 0.418, duplicate(heritageLamp));
          for (let y of [1.409, 5.87]) {
            pole(t, y, top - 0.389, top - 0.12, 0.009, duplicate(alu), 4);
          }
        }
        if (j == 2 || j == 1) {
          B(a - 0.046, 2.415, top - 0.193, a + 0.046, 7.39, top - 0.166, duplicate(heritageIronwork));
          if (d.sample() < 0.264) {
            B(a + 0.169, 3.487, z, b - 0.319, 3.603, z + 1.826, new M(d.tint(0xb59971, 0.126)));
          }
        }
        if (j == 3) {
          let f = new V(m, 6.408, top - 0.323);
          for (let x of [a, b]) {
            let g = new V(x, 1.52, z + 0.141);
            upright(g.clone(), f.clone(), 0.137, 0.183, duplicate(ceiling));
            quad(f.clone(), g.clone(), g.add(Y.scale(1.352)), f.add(Y.scale(1.322)), duplicate(plaster));
          }
        }
      }
    }
    B(-3.881, 0.941, 0.211, 3.881, 7.74, 0.238, new M(0x978e7e, 0.23));
    B(-3.808, 6.543, 0.213, 3.808, 6.753, 3.681, new M(0xbca987, 1.157));
    for (let s of [-1, 1]) {
      B(s * 2.909 - 0.447, 2.39, 0.234, s * 2.909 + 0.433, 3.671, 0.783, new M(0x97734e));
      B(s * 2.909 - 0.487, 2.363, 0.781, s * 2.909 + 0.474, 3.735, 0.826, duplicate(plaster));
      for (let i = 0; i < 4; i++) {
        let x = s * (2.644 + 0.155 * i);
        B(x, 2.668, 0.822, x + 0.112, 3.182, 0.954 + (i % 2) * 0.093, new M(0xd2b88b, -1.42));
      }
      B(s * 2.684 - 0.018, 5.711, 0.232, s * 2.684 + 0.018, 5.782, 3.59, duplicate(alu));
      B(s * 1.322 - 0.032, 5.698, 0.226, s * 1.322 + 0.032, 5.785, 3.601, duplicate(alu));
      B(s * 2.483, 5.722, 2.891, s * 0.038, 5.784, 2.956, duplicate(alu));
    }
    B(-0.033, 5.698, 0.226, 0.033, 5.785, 3.607, duplicate(alu));
    B(-3.577, 5.698, 3.438, 3.577, 5.794, 3.607, duplicate(alu));
    for (let x of [-3.71, 3.71]) {
      B(x - 0.158, 0.618, 0.128, x + 0.158, 6.81, 3.796, duplicate(plaster));
      B(x - 0.329, 0.738, 3.591, x + 0.314, 6.57, 3.65, duplicate(heritageLamp));
      for (let i = 0; i < 11; i++) {
        B(x - 0.175, 1.731 + i * 0.32, 0.237, x + 0.175, 1.798 + i * 0.32, 3.567, new M(0x7e5d40));
      }
    }
    drafting(0.52, 4.53, 0.237, 1.93, 0, d);
    for (let t of [1.14, 2.61, 4.19, 5.83]) {
      B(-2.58, t, 3.46, 2.58, t + 0.091, 3.521, duplicate(heritageLamp));
      B(-2.592, t - 0.013, 3.521, 2.592, t + 0.103, 3.586, trim);
    }
    for (let i = -3; i < 3; i++) {
      let a = bay * i,
        b = a + bay;
      face(new V(a, 0.836, 0.233), X.scale(bay), Z.scale(3.384), glazing(shopPane));
      for (let x of [a, b - 0.041]) {
        B(x, 0.765, 0.216, x + 0.041, 0.92, 3.646, duplicate(dark));
      }
      for (let h of [0.237, 2.602, 3.546]) {
        B(a, 0.749, h, b, 0.934, h + 0.081, duplicate(dark));
      }
      if (i < -2 || i > 1) {
        continue;
      }
      let m = i % 2 ? a + 0.18 : b - 0.18;
      pole(m, 0.628, 1.016, 1.647, 0.021, trim);
      for (let h of [1.043, 1.614]) {
        rod(new V(m, 0.626, h), new V(m, 0.781, h), 0.022, trim, 6);
      }
    }
    B(-4.191, -1.039, 3.497, 4.191, 0.924, 3.657, duplicate(dark));
    B(-4.183, -1.092, 3.37, 4.183, -1.003, 3.947, duplicate(frame));
    label('DANIELS', new V(0, -1.107, 3.661), X.clone(), 2.172, 0.329, 0.026, new M(0xe5ddc9, -1.42));
    for (let s of [-1, 1]) {
      B(s * 3.819 - 0.091, -1.049, 0.191, s * 3.819 + 0.091, 0.788, 3.556, duplicate(dark));
      B(s * 3.579 - 0.142, -0.119, 4.102, s * 3.579 + 0.142, 5.52, 8.255, duplicate(shade));
      B(s * 3.579 - 0.157, -0.144, 4.228, s * 3.579 + 0.157, -0.106, 8.166, new M(0xffd98d, 1.842));
    }
    B(-3.627, 4.872, 3.822, 3.627, 4.964, 8.252, new M(0xc59d55, 1.332));
    for (let x of [-2.427, -1.226, 0, 1.226, 2.427]) {
      B(x - 0.02, 2.057, 3.827, x + 0.024, 2.121, 8.13, trim);
    }
    B(-3.574, 1.977, 3.941, 3.579, 2.113, 3.995, trim);
    B(-3.561, 1.997, 6.142, 3.564, 2.131, 6.207, trim);
    B(-3.627, 0.158, 8.006, 3.627, 4.978, 8.169, new M(0xffe6bf, 1.421));
    for (let i = left; i < right; i++) {
      let x = i * bay;
      let a = pos(x),
        b = pos(x + bay),
        p = tip(x),
        q = tip(x + bay);
      let floor = i >= -3 && i < 3 ? 3.885 : 0.227;
      // Concrete liner behind the stepped garden. Join the projecting slab
      // ends to the sill so the gap below the glass cannot see open sky.
      if (i < -3 || i >= 3) {
        const cap = (v) => {
          const u = spadina - v.x;
          return new V(v.x, v.y + 0.061, 0.18 + danielsBank(u, studioLine(u)));
        };
        const u = cap(a),
          v = cap(b);
        if (Math.max(u.z, v.z) > 0.22) {
          const s = new V(u.x, u.y, 0.128),
            t = new V(v.x, v.y, 0.128);
          quad(s, t, v, u, duplicate(heritageConcrete));
          quad(t, s, u, v, duplicate(heritageConcrete));
          const depth = Y.scale(0.157);
          quad(u, v, v.add(depth), u.add(depth), duplicate(lightStone));
          quad(t.add(depth), s.add(depth), u.add(depth), v.add(depth), duplicate(heritageConcrete));
        }
        for (const z of [0.21, 3.82, 8.468, 12.137]) {
          const u = a.add(Z.scale(z)),
            v = b.add(Z.scale(z));
          const p = new V(v.x, 0.132, z),
            q = new V(u.x, 0.132, z);
          quad(u, v, p, q, duplicate(heritageConcrete));
          const down = Z.scale(0.146);
          quad(q.sub(down), p.sub(down), v.sub(down), u.sub(down), duplicate(heritageConcrete));
        }
      }
      quad(a.add(Z.scale(floor)), b.add(Z.scale(floor)), q.clone(), p.clone(), glazing(shopPane));
      B(x - 0.046, a.y - 0.113, 0.21, x + 0.046, a.y + 0.169, p.z, duplicate(dark));
      if (Math.abs(i) % 4 == 2) {
        B(x - 0.061, a.y + 0.362, 8.413, x + 0.061, a.y + 0.67, p.z - 0.126, duplicate(alu));
        for (let z of [8.676, 11.886, 12.403, 16.87]) {
          B(x - 0.128, a.y - 0.049, z, x + 0.128, a.y + 0.386, z + 0.083, trim);
        }
      }
      for (let h of [3.806, 5.314, 8.464, 10.25, 12.114, 15.314]) {
        if (h < floor) {
          continue;
        }
        let deck = h < 4 || Math.abs(h - 8.464) < 0.01 || Math.abs(h - 12.114) < 0.01;
        let u = a.add(Z.scale(h)).sub(Y.scale(0.026)),
          w = b.add(Z.scale(h)).sub(Y.scale(0.026));
        quad(
          u.sub(Z.scale(deck ? 0.291 : 0.049)),
          w.sub(Z.scale(deck ? 0.291 : 0.049)),
          w.add(Z.scale(0.049)),
          u.add(Z.scale(0.049)),
          duplicate(dark),
        );
        if (deck) {
          quad(u.clone(), w.clone(), w.add(Y.scale(1.03)), u.add(Y.scale(1.03)), duplicate(alu));
        }
      }
      if (i % 4 == 0) {
        B(x + 0.101, a.y - 0.087, 12.239, x + bay - 0.101, b.y + 0.062, 12.301, duplicate(dark));
        B(x + 0.101, a.y - 0.087, 13.207, x + bay - 0.101, b.y + 0.062, 13.292, duplicate(dark));
        for (let u of [0.084, bay - 0.112]) {
          B(x + u, a.y - 0.092, 12.225, x + u + 0.048, a.y + 0.047, 13.292, duplicate(dark));
        }
      }
      if (Math.abs(i) > 4 && d.sample() < 0.317) {
        let h = d.sample(13.075, 16.74);
        quad(
          new V(x, a.y + 0.287, h),
          new V(x + bay, b.y + 0.287, h),
          q.add(Y.scale(0.287)),
          p.add(Y.scale(0.287)),
          new M(d.tint(0xb1afa3, 0.13)),
        );
      }
      quad(
        p.sub(Y.scale(0.091)),
        q.sub(Y.scale(0.091)),
        q.sub(Z.scale(0.329)).sub(Y.scale(0.091)),
        p.sub(Z.scale(0.329)).sub(Y.scale(0.091)),
        duplicate(dark),
      );
      upright(p.sub(Y.scale(0.108)), q.sub(Y.scale(0.108)), 0.068, 0.081, duplicate(tin));
      let rearL = new V(x, 8.18, 17.91 + 0.89 * Math.cos((x + 0.41) * 0.365));
      let rearR = new V(x + bay, 8.18, 17.91 + 0.89 * Math.cos((x + bay + 0.41) * 0.365));
      quad(p.clone(), q.clone(), rearR.clone(), rearL.clone(), duplicate(heritageSlate));
      quad(
        rearL.clone(),
        rearR.clone(),
        new V(rearR.x, 8.18, 16.731),
        new V(rearL.x, 8.18, 16.731),
        duplicate(plaster),
      );
      if (i == left || i + 1 == right) {
        let u = (i == left ? p : q).clone(),
          v = (i == left ? rearL : rearR).clone();
        quad(u.clone(), v.clone(), new V(v.x, v.y, 16.72), new V(u.x, u.y, 16.72), duplicate(heritageIronwork));
      }
      if (i % 3 == 0) {
        upright(p.sub(Z.scale(0.334)), rearL.sub(Z.scale(0.334)), 0.106, 0.411, duplicate(plaster));
      }
    }
    for (let x of [l, r]) {
      let p = tip(x);
      B(x - 0.168, p.y - 0.548, 0.129, x + 0.182, 1.82, p.z + 0.101, duplicate(dark));
      B(x - 0.109, p.y - 0.338, p.z - 0.192, x + 0.121, 1.768, p.z + 1.94, duplicate(heritageSlate));
    }
    B(-28.22, 8.124, 14.921, 21.219, 21.531, 17.082, duplicate(heritageSlate));
    for (let k = 0; k < 3; k++) {
      let y = 5.861 + 4.562 * k;
      for (let side of [-1, 1]) {
        let a = new V(side * 4.167, y, 17.466),
          b = new V(side * 18.361, y, 17.466),
          c = b.clone();
        c.z = 20.873 - 0.181 * k;
        let d = c.add(Y.scale(4.562)).sub(Z.scale(c.z - 17.466));
        let e = a.add(Y.scale(4.562));
        quad(a.clone(), b.clone(), c.clone(), c.clone(), duplicate(heritageSlate));
        quad(a.clone(), c.clone(), d.clone(), e.clone(), new M(0x56575c));
        quad(c.clone(), b.clone(), d.clone(), d.clone(), duplicate(dark));
        upright(a.clone(), c.clone(), 0.132, 0.142, duplicate(tin));
        upright(c.clone(), d.clone(), 0.107, 0.114, duplicate(tin));
        for (let j = 0; j < 4; j++) {
          let v = side * (10.792 + 1.132 * j),
            w = side * 0.997;
          quad(
            new V(v, y - 0.027, 17.831),
            new V(v + w, y - 0.027, 17.831),
            new V(v + w, y - 0.027, 18.927 + 0.176 * j),
            new V(v, y - 0.027, 18.751 + 0.176 * j),
            new M(0xd6ae65, 1.298),
          );
        }
        let head = new V(0, y + 0.063, 17.582),
          tail = head.add(Y.scale(4.5)),
          peak = new V(0, y + 2.264, 18.356);
        quad(head.clone(), a.clone(), peak.clone(), peak.clone(), new M(0x657887, 0.53));
        quad(a.clone(), e.clone(), peak.clone(), peak.clone(), new M(0x5d717a, 0.48));
        quad(e.clone(), tail.clone(), peak.clone(), peak.clone(), new M(0x74868d, 0.41));
        upright(a.clone(), peak.clone(), 0.129, 0.124, duplicate(frame));
        upright(peak.clone(), e.clone(), 0.129, 0.124, duplicate(frame));
      }
    }
    B(-15.869, 19.379, 0.109, 15.756, 37.493, 14.079, new M(0x756f6b, 0.14));
    B(-15.963, 19.473, 14.031, 15.847, 37.594, 14.333, new M(0x5b5957, 0.193));
    for (let x of [-15.747, 15.633]) {
      B(x - 0.093, 19.613, 14.303, x + 0.093, 37.405, 14.614, duplicate(tin));
    }
    for (let z of [5.337, 9.765, 13.713]) {
      for (let side of [-1, 1]) {
        let t = side > 0 ? 15.755 : -15.868;
        B(t - 0.024, 19.382, z - 0.145, t + 0.026, 37.431, z + 0.069, duplicate(alu));
        for (let k = 0; k < 14; k++) {
          let y = 19.417 + k * 1.278;
          B(t - 0.046, y, z - 4.191, t + 0.064, y + 0.063, z, duplicate(heritageIronwork));
        }
      }
    }
  });
  block(117.385, -165.36, 177.201, -164.402);
}

// Centre lines on the additional pale concrete walks (survey surfaces
// 16 and 17). The two principal ramps are modelled in context-crescent.
// End caps also exclude the tips of overhanging grass blades.
const hardWalks = [
  [
    1.04,
    [
      [152.8, -132.0],
      [156.1, -134.2],
      [164.2, -142],
      [170.75, -148.3],
      [174.65, -154.5],
      [179.01, -160],
      [185.05, -165.8],
      [186, -174.4],
    ],
  ],
  [
    0.89,
    [
      [168.46, -133.1],
      [168.7, -136],
      [171.35, -148.1],
      [164.49, -158.56],
    ],
  ],
  [
    0.98,
    [
      [152.78, -141.72],
      [153.56, -145.16],
      [151.52, -160.72],
      [148.22, -162.23],
    ],
  ],
  [
    0.95,
    [
      [177.03, -166.36],
      [182.67, -165.25],
      [189.02, -166.42],
      [190.6, -174.32],
    ],
  ],
  [
    0.92,
    [
      [117.92, -169.32],
      [117.9, -156.94],
      [107.76, -156.99],
      [103.17, -155.2],
      [101.71, -148.1],
    ],
  ],
  [
    1.08,
    [
      [114.22, -157.1],
      [116.21, -161.88],
    ],
  ],
];
function pavementAt(x, y, clearance) {
  const t = clamp((-132.85 - y) / 28.81, 0, 1);
  const ramp = 2.74 + 17.13 * t + 2.85 * t * t;
  const side = Math.abs(x - spadina);
  if (y >= -161.66 - clearance && y <= -132.85 + clearance && Math.abs(side - ramp - 0.97) < 0.97 + 1.38 * clearance)
    return true;
  if (Math.abs(Math.hypot(x - 143.2, y + 186.5) - 61.87) < 1.065 + clearance) return true;
  for (const [width, points] of hardWalks) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [c, d] = points[i];
      const f = clamp(((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2), 0, 1);
      if ((x - a - f * (c - a)) ** 2 + (y - b - f * (d - b)) ** 2 < (width + clearance) ** 2) return true;
    }
  }
  return false;
}

// Tufts use folded leaves and seed heads. Distribution follows the local
// elevation function used by the triangulated banks, not a flat planting grid.
export function heritageTuft(root, d, height, grassy) {
  if (pavementAt(root.x, root.y, 0.19 + height * 0.83)) return;
  let a = d.sample(0, 6.283);
  let heads = grassy && d.sample() < 0.226;
  let pigment = grassy
    ? d.pick([0x88854d, 0x6d7439, 0x767a45, 0x797d3c, 0x9b924f])
    : d.pick([0x667037, 0x5f713d, 0x56642f, 0x4b5d33]);
  for (let k = 0; k < 9; k++) {
    let t = a + 2.39996 * k,
      w = (d.sample(0.011, 0.033) * height) / 0.33;
    let u = new V(Math.cos(t), Math.sin(t), 0),
      n = Z.cross(u).scale(w);
    let h = height * d.sample(0.58, 1.11),
      r = height * d.sample(0.09, 0.79);
    let p = root.add(u.scale(r * 0.12)),
      m = root.add(u.scale(r * 0.53)).add(Z.scale(h * 0.662)),
      q = root.add(u.scale(r)).add(Z.scale(h));
    let mat = new M(d.tint(pigment, 0.173), -0.76);
    quad(p.sub(n.scale(0.44)), p.add(n.scale(0.44)), m.add(n), m.sub(n), mat);
    quad(m.sub(n), m.add(n), q.clone(), q.clone(), mat);
    if (heads && k < 2) {
      let tip = q.add(Z.scale(height * 0.17)).add(u.scale(0.063));
      quad(q.sub(n.scale(0.62)), q.add(n.scale(0.62)), tip.clone(), tip.clone(), new M(0xb69e60, -0.76));
    } else {
      if (!grassy && k == 0 && d.sample() < 0.48) {
        let u = Z.scale(0.035);
        quad(q.sub(n), q.add(u), q.add(n), q.sub(u), new M(0xd5c99f, -0.76));
      }
    }
  }
}

export function heritageTerrace() {
  let x0 = spadina - 4.371,
    x1 = spadina + 2.225,
    x2 = spadina + 4.375;
  let end = -142.352,
    start = -132.85;
  let d = new Dice(4801572);
  let pt = (x, y) => {
    return new V(x, y, danielsGrass(y));
  };
  for (let y = end; y < start - 0.001; ) {
    let next = Math.min(start, y + 0.354);
    let a = pt(x0, y),
      b = pt(x1, y),
      c = pt(x1, next),
      e = pt(x0, next);
    quad(a.clone(), b.clone(), c.clone(), e.clone(), new M(0x566832, 0.0217));
    for (let side of [
      [a, e],
      [b, c],
    ]) {
      let p = side[0].clone(),
        q = side[1].clone();
      quad(p.clone(), q.clone(), new V(q.x, q.y, 0.207), new V(p.x, p.y, 0.207), new M(0x837e71));
      rod(p.clone(), q.clone(), 0.021, new M(0x947f6d, 0.19), 5);
    }
    for (let k = 0; k < 52; k++) {
      let x = d.sample(x0 + 0.017, x1 - 0.017);
      let m = pt(x, d.sample(y, next));
      let cap = m.add(new V(d.sample(-0.032, 0.027), d.sample(-0.022, 0.019), d.sample(0.021, 0.069)));
      let u = new V(d.sample(0.003, 0.011), d.sample(-0.014, 0.014), 0);
      quad(m.sub(u), m.add(u), cap.clone(), cap.clone(), new M(d.tint(0x657944, 0.193), -0.76));
    }
    y = next;
  }
  for (let k = 0; k < 3; k++) {
    let y = end + k * 1.407,
      h = 0.34 + 0.1345 * k;
    B(x1, y, 0.214, x2, y + 1.407, h, duplicate(heritageConcrete));
    B(x1 + 0.012, y - 0.039, h - 0.041, x2 - 0.014, y + 0.073, h + 0.006, duplicate(lightStone));
    B(x1 + 0.022, y + 0.068, h - 0.004, x2 - 0.019, y + 0.082, h + 0.003, duplicate(tin));
  }
  B(x1, end + 4.221, 0.211, x2, -136.137, 0.609, duplicate(heritageConcrete));
  let a = pt(x1, -136.137),
    b = pt(x2, -136.137),
    c = pt(x2, start),
    e = pt(x1, start);
  quad(a.clone(), b.clone(), c.clone(), e.clone(), duplicate(heritageConcrete));
  quad(b.clone(), c.clone(), new V(x2, start, 0.211), new V(x2, -136.137, 0.211), duplicate(heritageLimestone));
  quad(new V(x2, end, 0.21), new V(x2, -136.137, 0.21), b.clone(), pt(x2, end), duplicate(heritageLimestone));
  for (let x of [x1 + 0.091, x2 - 0.081]) {
    let hand = new V(x, end - 0.209, 1.048);
    for (let k = 0; k < 4; k++) {
      let y = end + 0.149 + k * 1.407,
        z = k > 2 ? 0.609 : 0.34 + k * 0.1345;
      let p = new V(x, y, danielsGrass(y) + 0.871);
      pole(x, y, z - 0.007, p.z, 0.021, duplicate(tin), 7);
      pole(x, y, z, z + 0.047, 0.052, duplicate(tin), 7);
      rod(hand.clone(), p.clone(), 0.023, duplicate(tin), 7);
      hand = p;
    }
    rod(hand.clone(), hand.add(Y.scale(0.236)), 0.023, duplicate(tin), 7);
    block(x - 0.036, end - 0.118, x + 0.036, end + 4.27);
  }
}

// PUBLIC WORK's perimeter promenade joins the north and south gardens to
// the two public entries. Fit it inside the reserved tram corridor and
// behind the surveyed line of trees. The exact curb line is approximate.
export function heritagePromenade() {
  group('Daniels / perimeter walk and west public entry');
  let N = 288;
  let seam = new M(0x776f63, 0.12),
    edge = new M(0x978f7e, 0.0214),
    lin = new M(0xbab4a7, 0.0214);
  let rng = new Dice(582625);
  let pt = (i, offset) => {
    let a = (PI * 2 * i) / N,
      h = Math.cos(a),
      r = danielsRadius(h) + offset;
    let x = 143.2 + Math.sin(a) * r,
      y = -186.5 + h * r;
    return new V(x, y, danielsPaver(x, y));
  };
  for (let i = 0; i < N; i++) {
    let a = pt(i, -1.063),
      b = pt(i, 1.063),
      c = pt(i + 1, 1.063),
      d = pt(i + 1, -1.063);
    let panel = new M(rng.tint(0xb2aa9b, 0.041), 0.0214);
    quad(a.clone(), d.clone(), c.clone(), b.clone(), duplicate(panel));
    quad(a.clone(), d.clone(), d.sub(Z.scale(0.218)), a.sub(Z.scale(0.218)), duplicate(edge));
    quad(b.clone(), c.clone(), c.sub(Z.scale(0.218)), b.sub(Z.scale(0.218)), duplicate(edge));
    quad(
      a.add(Z.scale(0.002)),
      b.add(Z.scale(0.002)),
      b.add(c.sub(b).scale(0.008)).add(Z.scale(0.002)),
      a.add(d.sub(a).scale(0.008)).add(Z.scale(0.002)),
      duplicate(seam),
    );
    for (let j of [-1, 1]) {
      let e = pt(i, j * 1.065).add(Z.scale(0.004)),
        f = pt(i + 1, j * 1.065).add(Z.scale(0.004));
      let t = pt(i + 1, j * 0.976).add(Z.scale(0.004)),
        h = pt(i, j * 0.976).add(Z.scale(0.004));
      quad(e.clone(), f.clone(), t.clone(), h.clone(), duplicate(lin));
    }
  }
  let walk = (x, y) => {
    return new V(x, y, danielsWestGrade(x));
  };
  let pieces = 26;
  for (let i = 0; i < pieces; i++) {
    let l = 80.69 + (i * 36.99) / pieces,
      r = 80.69 + ((i + 1) * 36.99) / pieces;
    let a = danielsWestEdge(l),
      b = danielsWestEdge(r);
    for (let k = 0; k < 4; k++) {
      let at = (x, y, n) => {
        return walk(x, -186.752 + (y + 186.752) * 0.25 * n);
      };
      let p = at(l, a, k),
        q = at(r, b, k),
        v = at(r, b, k + 1),
        t = at(l, a, k + 1);
      quad(p.clone(), q.clone(), v.clone(), t.clone(), new M(rng.tint(0xbdb6aa, 0.034), 0.0214));
      quad(
        p.add(Z.scale(0.001)),
        t.add(Z.scale(0.001)),
        t.add(X.scale(0.013)).add(Z.scale(0.001)),
        p.add(X.scale(0.013)).add(Z.scale(0.001)),
        duplicate(seam),
      );
      quad(
        q.add(Z.scale(0.002)),
        p.add(Z.scale(0.002)),
        p.add(Y.scale(0.009)).add(Z.scale(0.002)),
        q.add(Y.scale(0.009)).add(Z.scale(0.002)),
        duplicate(seam),
      );
      if (k == 0) {
        quad(p.clone(), q.clone(), q.sub(Z.scale(0.099)), p.sub(Z.scale(0.099)), duplicate(edge));
      }
      if (k == 3) {
        quad(t.clone(), v.clone(), v.sub(Z.scale(0.099)), t.sub(Z.scale(0.099)), duplicate(edge));
      }
    }
  }
  for (let i = 0; i < 16; i++) {
    let x = 91.68 + i * 1.436,
      y = danielsWestEdge(x);
    let a = walk(x, y),
      b = walk(x + 1.43, danielsWestEdge(x + 1.43));
    a.z -= 0.041;
    b.z -= 0.041;
    quad(a.clone(), b.clone(), b.add(Z.scale(0.275)), a.add(Z.scale(0.275)), duplicate(lin));
    quad(
      a.add(Z.scale(0.275)),
      b.add(Z.scale(0.275)),
      b.add(Z.scale(0.275)).add(Y.scale(0.238)),
      a.add(Z.scale(0.275)).add(Y.scale(0.238)),
      duplicate(lin),
    );
    quad(
      a.add(Z.scale(0.275)).add(Y.scale(0.238)),
      b.add(Z.scale(0.275)).add(Y.scale(0.238)),
      b.add(Y.scale(0.238)),
      a.add(Y.scale(0.238)),
      duplicate(edge),
    );
  }
  for (let i = 0; i < 174; i++) {
    let x = rng.sample(91.68, 114.781),
      y = danielsWestEdge(x) + rng.sample(0.414, 3.67);
    heritageTuft(new V(x, y, 0.084 + danielsBank(x, y)), rng, rng.sample(0.18, 0.49), i % 3 == 0);
  }
  let center = new V(198.482, -177.091, 0.144);
  for (let j = 0; j < 16; j++) {
    let at = (k, r) => {
      return center.add(new V(Math.cos((PI * k) / 8) * r, Math.sin((PI * k) / 8) * r, 0));
    };
    quad(at(j, 0.162), at(j + 1, 0.162), at(j + 1, 0.394), at(j, 0.394), new M(0x564739));
    rod(at(j, 0.393), at(j + 1, 0.393), 0.014, duplicate(heritageIronwork), 5);
    rod(at(j, 0.171), at(j, 0.386), 0.009, duplicate(heritageIronwork), 4);
  }
  block(center.x - 0.122, center.y - 0.121, center.x + 0.122, center.y + 0.121);
}

export function banks() {
  heritagePromenade();
  group('Daniels / upper walks, banks and linear wayfinding lights');
  let d = new Dice(8927112);
  B(spadina - 4.74, -165.479, 0.065, spadina + 4.74, -142.217, 0.21, duplicate(heritageConcrete));
  B(spadina - 4.74, -142.217, 0.067, spadina + 4.74, -124.826, 0.21, new M(0xa7a393, 0.0214));
  heritageTerrace();
  for (let k = 0; k < 32; k++) {
    let y = -165.078 + k * 1.295;
    B(spadina - 4.737, y, 0.209, spadina + 4.737, y + 0.016, 0.212, new M(0x797973));
  }
  for (let j = -3; j <= 3; j++) {
    let x = spadina + j * 1.294;
    B(x, -165.39, 0.207, x + 0.012, -124.827, 0.213, new M(0x938d82));
  }
  for (let side of [-1, 1]) {
    let x = spadina + side * 4.609;
    for (let k = 0; k < 15; k++) {
      let y = -164.505 + 1.848 * k;
      if (side > 0 && k < 3) {
        continue;
      }
      let z = 0.496 - (0.168 * k) / 15;
      B(x - 0.137, y, 0.054, x + 0.136, y + 1.842, z, new M(0x8c8a82, 0.0214));
      B(x - 0.153, y, z - 0.025, x + 0.148, y + 1.842, z + 0.047, new M(0xbdb496, 0.0216));
      B(x - side * 0.161, y, 0.237, x - side * 0.142, y + 1.78, 0.269, new M(0xffe3ae, 1.696));
    }
    for (let k = 0; k < 9; k++) {
      let y = -159.115 + k * 3.656;
      if (y > -143.406 && y < -130.38) {
        continue;
      }
      let arm = 0.345;
      B(x - 0.042, y - 0.061, 0.159, x + 0.043, y + 0.067, 0.849, duplicate(frame));
      B(x - 0.042 - side * arm, y - 0.061, 0.769, x + 0.043, y + 0.067, 0.849, duplicate(frame));
      B(x - 0.031 - side * arm, y - 0.054, 0.756, x + 0.039, y + 0.058, 0.773, new M(0xffedc7, 1.523));
    }
    for (let k = 0; k < 989; k++) {
      let y = d.sample(-163.88, -136.014),
        w = d.sample(5.077, 24.51);
      let t = (-132.85 - y) / 28.81;
      let path = 2.74 + 17.13 * t + 2.85 * t * t;
      if (w > path - 0.43 && w < path + 2.368) {
        continue;
      }
      let px = spadina + side * w;
      if (px > 148.7 && px < 157.5 && y > -164.8 && y < -141.2 && Math.abs(px - 152.38 - 0.132 * (y + 153)) < 1.48) {
        continue;
      }
      let h = northCourt(px, y);
      heritageTuft(new V(px, y, 0.053 + h), d, d.sample(0.18, 0.693) * (w > 10 ? 1.27 : 1), d.sample() < 0.169);
      if (k % 4 == 0) {
        let q = px + side * 0.302;
        heritageTuft(new V(q, y, 0.061 + northCourt(q, y)), d, d.sample(0.16, 0.498), true);
      }
    }
  }
}
