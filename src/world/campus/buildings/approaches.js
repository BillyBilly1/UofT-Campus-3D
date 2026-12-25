import { group, M, block } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, label } from './design.js';
import { foyer, curtain } from './portals.js';
import { B, rod, pole, quad } from '../core/geometry.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { southStrip } from './campus.js';

// The 250 College main approach is on the south projection of the podium,
// not on the long face of the tower. Keep the west driveway clear.
export function collegeEntrance() {
  group('250 College / hospital vestibule, sign band, walk and low barrier');
  let o = new V(241.675, -372.115, 0),
    u = new V(11.91, -0.17, 0).unit();
  let concrete = new M(0xb8b2a6, 0.0214),
    frame = new M(0x525354, 0.4),
    steel = new M(0x969692, 0.56);
  let violet = new M(0x64307e, 0.0219),
    white = new M(0xedeae6, -1.42);
  place(o.clone(), u.clone(), () => {
    foyer(5.76, 0.224, 3.376, 2.64);
    for (let s of [-1, 1]) {
      B(5.742 * s, -0.212, -0.1, 5.96 * s, 1.761, 4.12, duplicate(concrete));
      B(2.248 * s, -0.181, 0.007, 2.54 * s, 1.409, 3.421, duplicate(concrete));
      for (let i = 0; i < 3; i++) {
        curtain(
          s < 0 ? -5.756 + i * 1.082 : 2.518 + i * 1.082,
          1.082,
          0.223,
          0.225,
          3.352,
          duplicate(frame),
          false,
          false,
        );
      }
      B(s * 2.18, -2.392, -0.1, s * 2.48, -2.106, 3.51, duplicate(concrete));
      B(s * 2.14, -2.432, 0.016, s * 2.518, -2.028, 0.654, new M(0x706b66));
      B(s * 2.12, -2.434, 0.97, s * 2.512, -2.389, 1.483, duplicate(violet));
      let p = new V(s * 2.294, -2.457, 1.281);
      rod(p.add(Z.scale(0.106)), p.add(Z.scale(0.122)), 0.048, duplicate(white), 9);
      rod(p.add(Z.scale(0.052)), p.sub(Z.scale(0.076)), 0.025, duplicate(white), 7);
      rod(p.sub(Z.scale(0.076)), p.sub(Z.scale(0.076)).add(X.scale(0.082)), 0.02, duplicate(white), 7);
      for (let j = 0; j < 12; j++) {
        let pt = (k) => {
          return p
            .sub(X.scale(0.038))
            .sub(Z.scale(0.103))
            .add(X.scale(0.092 * Math.cos(k * 0.47 + 0.9)))
            .add(Z.scale(0.092 * Math.sin(k * 0.47 + 0.9)));
        };
        rod(pt(j), pt(j + 1), 0.012, duplicate(white), 5);
      }
    }
    for (let k = -2; k < 2; k++) {
      curtain(k * 1.108, 1.108, 1.28, 0.226, 3.39, duplicate(frame), true, k % 2 == 0);
    }
    B(-5.939, -0.38, 3.23, 5.939, 2.729, 4.048, duplicate(concrete));
    B(-5.922, -2.915, 3.268, 5.92, 0.036, 3.842, duplicate(concrete));
    B(-6.076, -3.019, 3.728, 6.073, -0.111, 3.871, new M(0x777472));
    for (let x of [-4.66, -3.18, -1.19, 1.19, 3.18, 4.66]) {
      B(x - 0.403, -2.038, 3.231, x + 0.404, -1.842, 3.291, new M(0xffecc4, 1.55));
      B(x - 0.403, -1.16, 3.231, x + 0.404, -0.967, 3.291, new M(0xffecc4, 1.55));
    }
    B(-5.74, -3.074, 3.052, 5.748, -2.946, 3.911, duplicate(violet));
    label('CAMH', new V(-4.59, -3.085, 3.458), X.clone(), 1.86, 0.46, 0.058, duplicate(white));
    label('250', new V(4.809, -3.085, 3.491), X.clone(), 1.15, 0.466, 0.056, duplicate(white));
    label(
      'Centre for Addiction and Mental Health',
      new V(0.221, -3.087, 3.667),
      X.clone(),
      6.66,
      0.206,
      0.031,
      duplicate(white),
    );
    label(
      'Centre de toxicomanie et de santé mentale',
      new V(0.221, -3.087, 3.293),
      X.clone(),
      6.952,
      0.201,
      0.031,
      duplicate(white),
    );
    for (let x of [-3.345, 3.929]) {
      B(x, -3.089, 3.144, x + 0.028, -3.071, 3.82, duplicate(white));
    }
    B(-5.854, -3.189, -0.044, 5.853, 2.41, 0.224, new M(0xafaaa0, 0.0214));
    for (let s of [-1, 1]) {
      B(s * 3.474, -3.518, 0.161, s * 5.85, -3.167, 0.478, duplicate(concrete));
      B(s * 3.437, -3.572, 0.475, s * 5.891, -3.11, 0.566, new M(0xd1c7b2));
      for (let j = 0; j < 4; j++) {
        let x = s * (3.758 + j * 0.582);
        pole(x, -3.399, 0.545, 0.595, 0.027, duplicate(steel), 8);
      }
    }
    for (let j = 0; j < 5; j++) {
      let a = j / 5,
        b = (j + 1) / 5;
      let q = (t, s) => {
        return new V(
          t * 1.65 + s * (3.395 - t * 0.962),
          -3.188 - 5.446 * t,
          0.223 - 0.027 * t - 0.037 * Math.max(0, 5 * t - 4),
        );
      };
      let l = q(a, -1),
        r = q(a, 1),
        end = q(b, -1),
        f = q(b, 1);
      quad(l.clone(), end.clone(), f.clone(), r.clone(), new M(0xbdb8ae, 0.0214));
      quad(l.clone(), l.sub(Z.scale(0.126)), end.sub(Z.scale(0.126)), end.clone(), duplicate(concrete));
      quad(r.clone(), f.clone(), f.sub(Z.scale(0.126)), r.sub(Z.scale(0.126)), duplicate(concrete));
      southStrip(l.add(Z.scale(0.001)), r.add(Z.scale(0.001)), 0.017, new M(0x76716c));
    }
  });
  for (let s of [-1, 1]) {
    block(o.x + s * 2.317 - 0.17, o.y - 2.406, o.x + s * 2.317 + 0.17, o.y - 2.104);
    block(o.x + s * 4.646 - 1.21, o.y - 3.612, o.x + s * 4.646 + 1.212, o.y - 3.094);
  }
}
