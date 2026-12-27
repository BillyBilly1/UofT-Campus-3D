import { M } from '../../../engine/geometry/context.js';
import { B as _B, face, rod, quad } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { Dice, place } from '../buildings/design.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { ravineSlab, dry, ravineBlack, ravineCurve, ravineIron, seam } from './garden-gates.js';
import { steps as _steps, side, treads, level, fall } from '../../../simulation/campus/site-levels.js';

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
  // Hart House. The surveyed flights and side ramp are built into the
  // entrances, and the quad terrace edges leave a through path.
  if (Math.hypot(a.x-773.79,a.y-85.29)<.03 || Math.hypot(a.x-729.26,a.y-90.4)<.03 ||
    Math.hypot(a.x-764.05,a.y-93.68)<.03 || Math.hypot(a.x-771.42,a.y-90.27)<.03 ||
    Math.hypot(a.x-758.88,a.y-90.08)<.03 || Math.hypot(a.x-770.98,a.y-130.59)<.03 ||
    Math.hypot(a.x-770.99,a.y-120)<.03) return true;
  // Replaced by the full-width approach on Queen’s Park and a side ramp.
  if (Math.hypot(a.x - 862.32, a.y - 403.32) < 0.03) return true;
  if (Math.hypot(a.x - 896.96, a.y - 322.81) < 0.03) return true;
  // Replace the schematic strips by the two Gardiner flights and the
  // raised Ionic portico, each shared with the analytical walking grade.
  if (Math.hypot(a.x - 950.78, a.y - 533.05) < 0.03 || Math.hypot(a.x - 953.46, a.y - 581.44) < 0.03) return true;
  // South door of Old Vic. Both flights and the central rail are modelled in the portico.
  if (Math.abs(a.x - 1050.98) < .03 && Math.abs(a.y - 366.62) < .03) return true;
  if (Math.abs(a.x - 986.83) < .03 && Math.abs(a.y - 356.12) < .03) return true;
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
