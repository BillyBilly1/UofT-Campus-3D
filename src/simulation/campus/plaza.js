import { V, duplicate, resize } from '../../engine/geometry/math.js';
import { M, block, group, scene } from '../../engine/geometry/context.js';
import { rod, ring, PI, quad, pole } from '../../world/campus/core/geometry.js';
import { Z, X, Y, Collider } from './coordinates.js';
import { patchMesh } from '../../world/campus/core/shapes.js';
import { waste, bikeRing } from '../../world/campus/streets/equipment.js';
import { place, hedge } from '../../world/campus/buildings/design.js';
import { parked, Trail, Plain } from '../../modeling/vehicles/campus/cycles.js';
import { car } from '../../modeling/vehicles/campus/vehicle.js';

export function studyTable(x, y, angle) {
  let c = new V(x, y, 0.145);
  let steel = new M(0x939490, 0.367),
    deck = new M(0xaca9a5, 0.219),
    paint = new M(0x3b3937, 0.262);
  rod(c.clone(), c.add(Z.scale(0.047)), 0.219, paint, 16);
  rod(c.add(Z.scale(0.046)), c.add(Z.scale(0.682)), 0.087, duplicate(steel), 20);
  rod(c.add(Z.scale(0.666)), c.add(Z.scale(0.719)), 0.309, paint, 26, 0.42);
  rod(c.add(Z.scale(0.715)), c.add(Z.scale(0.753)), 0.583, duplicate(deck), 44);
  ring(c.add(Z.scale(0.738)), X.clone(), Y.clone(), 0.584, 0.023, duplicate(steel), 44);
  for (let d of [0.54, 0.46, 0.21, 0.194]) {
    ring(c.add(Z.scale(0.753)), X.clone(), Y.clone(), d, 0.0018, new M(0x787976), 40);
  }
  rod(c.add(Z.scale(0.748)), c.add(Z.scale(0.756)), 0.039, paint, 17);
  for (let k = 0; k < 4; k++) {
    let t = angle + 0.5 * PI * k;
    let u = new V(Math.cos(t), Math.sin(t), 0),
      s = Z.cross(u);
    let seat = c.add(u.scale(0.842)).add(Z.scale(0.462));
    rod(c.add(Z.scale(0.147)).add(u.scale(0.056)), c.add(Z.scale(0.141)).add(u.scale(0.762)), 0.033, paint);
    rod(c.add(Z.scale(0.141)).add(u.scale(0.762)), seat.sub(u.scale(0.024)), 0.033, paint);
    let profile = (j) => {
      if (j < 0.5) {
        return new V(j * 0.83 - 0.218, 0, 0.028 * (1 - Math.cos(8 * (j - 0.223))));
      }
      if (j < 0.666) {
        let a = (j - 0.5) * 9.461;
        return new V(0.197 + 0.067 * Math.sin(a), 0, 0.044 + 0.061 * (1 - Math.cos(a)));
      }
      return new V(0.264 + 0.121 * (j - 0.666), 0, 0.105 + (j - 0.666) * 1.157);
    };
    let point = (f, t) => {
      let p = profile(t);
      return seat
        .add(u.scale(p.x - 0.014 * f * f))
        .add(s.scale(f * 0.214))
        .add(Z.scale(p.z + 0.009 * f * f));
    };
    patchMesh(
      4,
      28,
      duplicate(steel),
      (f, t) => {
        return point(f * 2 - 1, t);
      },
      true,
    );
    for (let side of [-1, 1]) {
      for (let j = 0; j < 23; j++) {
        rod(point(side, j / 23), point(side, (j + 1) / 23), 0.0087, duplicate(steel), 5);
      }
      rod(
        seat
          .sub(u.scale(0.146))
          .add(s.scale(0.167 * side))
          .sub(Z.scale(0.026)),
        seat
          .add(u.scale(0.167))
          .add(s.scale(0.167 * side))
          .sub(Z.scale(0.021)),
        0.021,
        paint,
        6,
      );
      rod(seat.sub(u.scale(0.046)), seat.sub(u.scale(0.063)).add(s.scale(side * 0.177)), 0.022, paint, 5);
    }
    for (let j of [0, 1]) {
      rod(point(-1, j), point(1, j), 0.009, duplicate(steel), 7);
    }
    for (let j = 0; j < 29; j++) {
      for (let i = 0; i < 13; i++) {
        let f = -0.84 + 0.135 * i + (j & 1) * 0.052,
          t = 0.056 + j * 0.031;
        let p = point(f, t),
          a = point(f + 0.026, t).sub(p),
          b = point(f, t + 0.006).sub(p);
        p = p.add(a.cross(b).unit().scale(-0.0022));
        quad(p.sub(a), p.sub(b), p.add(a), p.add(b), new M(0x5a5b59));
      }
    }
    block(seat.x - 0.217, seat.y - 0.216, seat.x + 0.228, seat.y + 0.221);
  }
  block(x - 0.577, y - 0.579, x + 0.577, y + 0.577);
}

export function northQuad() {
  group('Morrison Hall / patio and bicycles');
  waste(479.691, 110.336, 0.144, -PI * 0.5);
  for (let i = 0; i < 4; i++) {
    bikeRing(478.189, 111.326 + i * 1.023, 0.144, 0.02, i == 0 || i == 3);
  }
  for (let i of [0, 1, 3]) {
    let y = 111.326 + i * 1.023;
    let count = scene.obstacles.length;
    place(new V(478.148, y + 0.159, 0), i == 1 ? X.scale(-1) : X.clone(), () => {
      parked(0, 0, i == 0 ? 0x8b9385 : i == 3 ? 0xc6952c : 0x324342, 0.079 * i, 0.099, i == 1 ? Trail : Plain);
    });
    resize(scene.obstacles, count, () => new Collider());
    block(477.216, y - 0.118, 479.081, y + 0.413);
  }
  for (let [x, y, theta] of [
    [476.827, 117.271, 0.197],
    [479.483, 118.572, 0.575],
    [482.528, 123.418, 0.773],
    [485.24, 123.413, 0.804],
  ]) {
    studyTable(x, y, theta);
  }
  for (let y of [127.016, 130.537]) {
    hedge(new V(472.51, y, 0.146), new V(478.37, y, 0.146), 1.048, 0.68, 0x506d36, 65);
  }
  for (let k = 0; k < 5; k++) {
    let d = 0.239 * k;
    ring(new V(476.031, 104.39, 0.1471), X.clone(), Y.clone(), 0.312 - d * 0.026, 0.009, new M(0x523f36, 0.24), 24);
  }
  pole(476.031, 104.39, 0.118, 0.149, 0.276, new M(0x4b4238, 0.123), 29);
  for (let i = -6; i <= 6; i++) {
    let d = 0.039 * i,
      s = Math.sqrt(0.066 - d * d);
    rod(new V(476.031 + d, 104.39 - s, 0.149), new V(476.031 + d, 104.39 + s, 0.149), 0.0031, new M(0x382f28), 5);
    rod(new V(476.031 - s, 104.39 + d, 0.149), new V(476.031 + s, 104.39 + d, 0.149), 0.003, new M(0x3e342d), 5);
  }
  group('St George / west curb');
  for (let [y, c] of [
    [106.638, 0xe3e3de],
    [112.207, 0x9b2531],
    [118.626, 0xd9d8ce],
  ]) {
    let x = 457.681;
    place(new V(x + 7.039824, y + 0.04928, 0.002), new V(0.007, -0.999975, 0), () => {
      car(0, -7.04, c);
    });
    scene.obstacles.pop();
    block(x - 1.08, y - 2.39, x + 1.08, y + 2.39);
  }
}
