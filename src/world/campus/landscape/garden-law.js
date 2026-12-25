import { M, group } from '../../../engine/geometry/context.js';
import { B as _B, face, pole, rod, quad } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { Dice, place } from '../buildings/design.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { ravineSlab, dry, ravineBlack, ravineCurve, ravineIron, seam } from './garden-gates.js';
import { steps as _steps, side, treads, level, fall } from '../../../simulation/campus/site-levels.js';

export function libraryFront(width, count, door) {
  let shadow = new M(0x3b3736, 0.241),
    steel = new M(0x524c49, 0.316),
    grey = new M(0xaea9a1, 0.0214);
  let trim = new M(0xdad9cf, 0.0214),
    back = new M(0x424a4b, 0.231),
    seal = new M(0x4a4541, 0.18);
  _B(-0.038, -0.051, 0.026, width + 0.033, 0.047, 12.576, duplicate(back));
  let bay = width / count;
  let d = new Dice(Math.trunc(width) > 30 ? 18683 : 28647);
  let veneer = (x0, x1, z, t, rows) => {
    let h = (t - z) / rows;
    for (let j = 0; j < rows; j++) {
      let a = x0;
      while (a < x1 - 0.032) {
        let b = Math.min(x1, a + d.sample(0.491, 1.286));
        if (x1 - b < 0.265) {
          b = x1;
        }
        let y = d.sample(-0.191, -0.146),
          u = z + h * j + 0.007;
        let rock = new M(d.tint(d.pick([0xafa69a, 0xb0aaa0, 0xada69d, 0x9d988f, 0xbbb6aa]), 0.065), 0.0216);
        let p = new V(a + 0.005, y, u),
          w = X.scale(b - a - 0.011);
        face(p.clone(), w.clone(), Z.scale(h - 0.011), duplicate(rock));
        face(p.add(Z.scale(h - 0.011)), w.clone(), Y.scale(-y - 0.041), duplicate(rock));
        face(p.add(w), Y.scale(-y - 0.041), Z.scale(h - 0.011), duplicate(grey));
        a = b;
      }
    }
  };
  veneer(0, width, 3.041, 4.436, 8);
  veneer(0, width, 0.041, 0.487, 3);
  _B(0, -0.213, 0.463, width, -0.081, 0.516, duplicate(grey));
  _B(0, -0.24, 4.394, width, 0.031, 4.537, duplicate(steel));
  for (let i = 0; i < count; i++) {
    let a = i * bay,
      b = a + bay;
    let entrance = door && i == Math.trunc(count / 2);
    let pier = i == 0 || i == count - 1 || (!door && i % 5 == 0);
    if (!pier) {
      let low = entrance ? 0.14 : 0.516;
      let tint = d.pick([0x50483e, 0x54504b, 0x45505a, 0x51534d]);
      face(new V(a, -0.075, low), X.scale(bay), Z.scale(3.04 - low), new M(tint, 0.367));
      _B(a - 0.024, -0.149, low, a + 0.041, -0.057, 3.043, duplicate(steel));
      _B(a, -0.144, 2.568, b, -0.056, 2.626, duplicate(shadow));
      if (entrance) {
        _B(a, -0.162, 0.142, b, -0.073, 0.506, duplicate(seal));
        for (let s of [-1, 1]) {
          let x = (a + b) * 0.5 + s * 0.113;
          pole(x, -0.233, 0.893, 1.681, 0.017, duplicate(steel), 7);
          for (let z of [0.927, 1.625]) {
            rod(new V(x, -0.23, z), new V(x, -0.078, z), 0.014, duplicate(steel), 6);
          }
        }
        _B(a - 0.533, -1.382, 3.108, b + 0.537, -0.037, 3.251, duplicate(steel));
        _B(a - 0.556, -1.408, 3.25, b + 0.556, -0.057, 3.314, duplicate(grey));
      }
      if (i % 3 != 1) {
        face(new V(a + 0.176, -0.081, 2.417), X.scale(bay - 0.348), Z.scale(0.039), new M(0xb99c69, -1.33));
      }
    } else {
      veneer(a, b, 0.507, 3.041, 15);
    }
    face(new V(a, -0.091, 4.53), X.scale(bay), Z.scale(7.761), new M(d.tint(0x384044, 0.083), 0.37));
    for (let z of [4.52, 8.051, 11.997]) {
      _B(a, -0.255, z, b, -0.09, z + 0.158, duplicate(steel));
    }
    let x = a + 0.026;
    for (let j = 0; j < 3; j++) {
      let z = 4.467 + j * 2.679;
      let l = new V(x, -0.146, z),
        r = new V(x + 0.234, -0.148, z);
      let end = new V(x + 0.672, -0.941, z),
        toe = new V(x + 0.277, -0.894, z);
      let h = Z.scale(2.653);
      face(l.clone(), toe.sub(l), h.clone(), new M(0xb9b7b0, 0.0214));
      face(toe.clone(), end.sub(toe), h.clone(), trim);
      face(end.clone(), r.sub(end), h.clone(), new M(0xd4d5ca, 0.0214));
      quad(l.add(h), toe.add(h), end.add(h), r.add(h), trim);
      quad(r.clone(), end.clone(), toe.clone(), l.clone(), duplicate(grey));
    }
  }
  _B(-0.02, -0.267, 12.352, width + 0.04, 0.052, 12.642, duplicate(grey));
  _B(-0.029, -0.299, 12.622, width + 0.046, 0.064, 12.692, duplicate(seal));
}

export function ravineLibrary() {
  group('Bora Laskin Law Library / limestone fins and stepped forecourt');
  place(new V(806.78, 337.65, 0), new V(0.16, -43.73, 0).unit(), () => {
    libraryFront(43.734, 32, false);
  });
  place(new V(816.98, 337.69, 0), new V(-10.2, -0.04, 0).unit(), () => {
    libraryFront(10.204, 7, true);
  });
  _B(808.893, 337.702, 0.062, 814.927, 343.391, 0.161, new M(0x99938c, 0.0222));
  _B(810.453, 337.553, 0.159, 813.105, 338.762, 0.189, duplicate(ravineSlab));
}

// Broad lower landing with three shallow risers. Keep the highest step
// and grate below .475 m so every tread survives the walking-grid filter.
export function lawStair(origin, u, length) {
  let precast = new M(0x8f8a84, 0.0214),
    nose = new M(0xbcb6a9, 0.0214),
    tread = new M(0xb3b0a7, 0.0214);
  place(origin.clone(), u.clone(), () => {
    let first = 5.184,
      run = 0.436,
      top = 0.27;
    let stop = first + 3 * run;
    _B(-0.216, -3.112, -0.083, first, 3.112, 0.019, new M(0x685f56, 0.0214));
    let jitter = new Dice(1936489);
    for (let j = 0; j < 32; j++) {
      let y = -3.112 + j * 0.1945 + 0.0025;
      for (let x = -0.214; x < first - 0.033; ) {
        let next = x + (x < -0.211 && j % 2 ? 0.167 : 0.341);
        if (next > first - 0.084) {
          next = first;
        }
        let z = jitter.sample(0.024, 0.026);
        let p = new V(x, y, z),
          width = new V(next - x - 0.004, 0, 0),
          height = new V(0, 0.1884, 0);
        face(p.clone(), width.clone(), height.clone(), new M(jitter.tint(0xa19a92, 0.081), 0.0214));
        if (jitter.sample() < 0.32) {
          face(p.add(width), width.scale(-1), Z.scale(-0.005), duplicate(precast));
        }
        x = next;
      }
    }
    for (let j = 0; j < 3; j++) {
      let x = first + j * run,
        h = (j + 1) * 0.09;
      _B(x, -1.778, -0.058, x + run, 1.778, h, duplicate(tread));
      _B(x - 0.017, -1.792, h - 0.023, x + 0.067, 1.792, h + 0.002, duplicate(nose));
    }
    let rise = new V(length - stop, 0, 0.004 - top);
    let a = new V(stop, -1.778, top);
    face(a.clone(), rise.clone(), Y.scale(3.556), new M(0x958e88, 0.0222));
    for (let s of [-1, 1]) {
      let y = s * 1.791;
      let b = new V(stop, 1.778 * s, top);
      quad(b.clone(), b.add(rise), b.add(rise).sub(Z.scale(0.068)), b.sub(Z.scale(0.37)), duplicate(precast));
      _B(0.118, s * 2.931, 0.013, first, s * 3.06, 0.025, duplicate(nose));
      _B(4.592, s * 1.741, -0.062, first, s * 3.112, 0.064, duplicate(tread));
      _B(first - 0.287, y, -0.108, first + 1.428, s * 3.441, 0.957, duplicate(precast));
      for (let k = 0; k < 6; k++) {
        let x = stop + (k * (length - stop)) / 6;
        let h = 0.945 + 0.457 * Math.sin(k * 0.551);
        let end = x + (length - stop) / 6;
        _B(x, s * 1.786, -0.087, end - 0.008, s * 2.332, h, new M(0x79726d, -0.694));
        _B(x - 0.023, s * 1.718, h, end + 0.018, s * 2.382, h + 0.086, duplicate(nose));
        _B(x + 0.014, s * 2.378, h + 0.064, end, s * 3.35, h + 0.119, duplicate(dry));
        _B(x + 0.009, s * 2.326, -0.058, end - 0.007, s * 3.347, h + 0.069, duplicate(precast));
        _B(x - 0.017, s * 3.342, h - 0.068, end, s * 3.443, h + 0.135, duplicate(ravineSlab));
      }
      let foot = new V(first - 0.546, s * 1.609, 0.882),
        c = new V(stop, s * 1.609, 1.212);
      rod(foot.clone(), c.clone(), 0.024, duplicate(ravineBlack), 8);
      ravineCurve(
        Y.clone(),
        foot.clone(),
        foot.sub(X.scale(0.397)),
        foot.sub(X.scale(0.427)).sub(Z.scale(0.312)),
        foot.sub(X.scale(0.283)).sub(Z.scale(0.469)),
        0.024,
        0.024,
      );
      rod(
        foot.sub(X.scale(0.283)).sub(Z.scale(0.46)),
        foot.sub(X.scale(0.283)).sub(Z.scale(0.824)),
        0.023,
        duplicate(ravineBlack),
        8,
      );
      let end = new V(length - 0.081, s * 1.609, 0.891);
      rod(c.clone(), end.clone(), 0.024, duplicate(ravineBlack), 8);
      for (let j = 0; j < 7; j++) {
        let at = c.add(end.sub(c).scale(j / 6));
        rod(at.clone(), at.sub(Z.scale(0.105)), 0.014, duplicate(ravineBlack), 6);
        rod(at.sub(Z.scale(0.105)), at.add(Y.scale(s * 0.228)).sub(Z.scale(0.105)), 0.014, duplicate(ravineBlack), 6);
      }
      _B(0.941, s * 2.377, 0.019, 2.207, s * 2.514, 0.033, duplicate(nose));
      _B(1.136, s * 1.677, 0.019, 1.284, s * 2.658, 0.03, duplicate(ravineSlab));
    }
    for (let x of [3.17, 7.22]) {
      let z = x < first ? 0.019 : top - ((x - stop) * 0.266) / (length - stop);
      _B(x - 0.179, -0.25, z + 0.005, x + 0.179, 0.25, z + 0.014, new M(0x494742, 0.256));
      for (let i = -4; i <= 4; i++) {
        _B(x + 0.034 * i - 0.009, -0.244, z + 0.014, x + 0.034 * i + 0.009, 0.244, z + 0.021, new M(0x696866, 0.314));
      }
      for (let j = -1; j <= 1; j++) {
        _B(x - 0.178, 0.151 * j - 0.009, z + 0.021, x + 0.178, 0.151 * j + 0.009, z + 0.026, duplicate(ravineIron));
      }
    }
  });
}

// The garden shortcut bends east from Bennett Gates. Its long shallow
// stone steps have dark front nosings and no handrail, as in #171 at 443 s.
export function gardenSteps() {
  let p = _steps;
  let start = p[0].clone(),
    north = start.add(side(0)),
    south = start.sub(side(0));
  let A = new V(791.07, 263.08, 0.168),
    D = new V(791.13, 265.11, 0.168);
  quad(A.clone(), south.add(Z.scale(0.172)), north.add(Z.scale(0.172)), D.clone(), new M(0xa6a193, 0.0214));
  quad(A.clone(), D.clone(), D.sub(Z.scale(0.11)), A.sub(Z.scale(0.11)), duplicate(seam));
  let n = 0;
  let prev = Array.from({ length: 2 }, () => new V());
  for (let j = 0; j < 6; j++) {
    let point = (t, s, z) => {
      return p[j]
        .add(side(j).scale(s))
        .scale(1 - t)
        .add(p[j + 1].add(side(j + 1).scale(s)).scale(t))
        .add(Z.scale(z));
    };
    let count = treads(j);
    for (let i = 0; i < count; i++, n++) {
      let a = i / count,
        b = (i + 1) / count;
      let h = level(n);
      let z0 = h - fall(p[j].x);
      let z1 = h - fall(p[j + 1].x);
      let at = (t, s) => {
        return point(t, s, z0 + t * (z1 - z0));
      };
      let l = at(a, -1),
        r = at(a, 1),
        e = at(b, -1),
        f = at(b, 1);
      quad(l.clone(), e.clone(), f.clone(), r.clone(), new M(0xb3aea4, 0.0214));
      if (n > 1 && n <= 4) {
        quad(l.clone(), r.clone(), prev[1].clone(), prev[0].clone(), new M(0x91887b, 0.0214));
        quad(
          l.add(Z.scale(0.002)),
          at(a + 0.097, -1).add(Z.scale(0.002)),
          at(a + 0.097, 1).add(Z.scale(0.002)),
          r.add(Z.scale(0.002)),
          new M(0x60656a, 0.24),
        );
      }
      for (let s of [-1, 1]) {
        let A = at(a, s),
          B = at(b, s);
        let lowA = new V(A.x, A.y, 0.045),
          lowB = new V(B.x, B.y, 0.045);
        if (s > 0) {
          quad(A.clone(), B.clone(), lowB.clone(), lowA.clone(), duplicate(seam));
        } else {
          quad(B.clone(), A.clone(), lowA.clone(), lowB.clone(), duplicate(seam));
        }
        let shoulder = (t, p) => {
          let start = clamp((p.x - 793.82) * 0.613, 0, 1);
          let end = clamp((805.41 - p.x) * 0.417, 0, 1);
          let dir = side(j)
            .add(
              side(j + 1)
                .sub(side(j))
                .scale(t),
            )
            .unit()
            .scale(s);
          let toe = p.add(dir.scale(0.097 + start * end * 1.339));
          return new V(toe.x, toe.y, 0.081);
        };
        let C = shoulder(b, B.clone()),
          D = shoulder(a, A.clone());
        let sideA = A.clone(),
          sideB = B.clone();
        if (n == 0) {
          sideA.z = 0.094;
        } else {
          sideA.z = prev[+(s > 0)].z - 0.027;
        }
        sideB.z = B.z - 0.027;
        if (j == 5 && i == count - 1) {
          sideB.z = 0.094;
        }
        if (s > 0) {
          quad(sideA.clone(), sideB.clone(), C.clone(), D.clone(), new M(0x54662c, 0.0217));
        } else {
          quad(sideB.clone(), sideA.clone(), D.clone(), C.clone(), new M(0x54662c, 0.0217));
        }
      }
      if (n == 0) {
        quad(l.clone(), r.clone(), new V(r.x, r.y, 0.05), new V(l.x, l.y, 0.05), duplicate(seam));
      }
      if (j == 5 && i == count - 1) {
        quad(f.clone(), e.clone(), new V(e.x, e.y, 0.05), new V(f.x, f.y, 0.05), duplicate(seam));
      }
      prev[0] = e;
      prev[1] = f;
    }
  }
}

export function customSteps(a, b) {
  // #201, 809–822 s: transverse rubber strips at the Burwash passage,
  // not two elevated flights with continuous rails across the lane.
  if(Math.abs(a.x-1118.63)<0.03 && Math.abs(a.y-368.38)<0.03)return true;
  // These three flights are already modelled in engineering.js. The
  // generic survey extrusion used to place a second rail across each one.
  if ((Math.abs(a.x-523.85)<0.03 && Math.abs(a.y+390.38)<0.03) ||
      (Math.abs(a.x-588.33)<0.03 && Math.abs(a.y+379.7)<0.03) ||
      (Math.abs(a.x-707.25)<0.03 && Math.abs(a.y+388.88)<0.03)) return true;
  if (Math.abs(a.x - 799.01) < 0.03 && Math.abs(a.y - 347.04) < 0.03) {
    lawStair(a.clone(), b.sub(a).unit(), b.sub(a).len());
    return true;
  }
  if (Math.abs(a.x - 792.51) < 0.03 && Math.abs(a.y - 264.08) < 0.03) {
    gardenSteps();
    return true;
  }
  return false;
}
