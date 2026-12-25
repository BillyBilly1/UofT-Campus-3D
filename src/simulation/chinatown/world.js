import { duplicate, resize } from '../../engine/geometry/math.js';
import { Traffic, firstWalker, jointsPerPerson } from './traffic.js';
import { base, stride, line, angle } from './moped-motion.js';

export class Column {
  constructor(x = 0, y = 0, z = 0, w = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }
}

export class Matrix {
  constructor(a, b, c, d) {
    this.columns = [duplicate(a), duplicate(b), duplicate(c), duplicate(d)];
    {
    }
  }
}

export class World {
  constructor(traffic = new Traffic(), boxes = [], fixed = 0, matrices = []) {
    this.traffic = traffic;
    this.boxes = boxes;
    this.fixed = fixed;
    this.matrices = matrices;
  }
  update(dt, eye) {
    this.traffic.frame(dt, duplicate(eye));
    this.traffic.colliders(this.boxes, this.fixed);
    resize(this.matrices, this.traffic.transforms.length, () => new Matrix());
    let i = 0;
    for (let pose of this.traffic.transforms) {
      let { c: c, s: s, t: t } = duplicate(pose);
      let h = 1,
        w = 1;
      if (i >= firstWalker) {
        let j = Math.trunc((i - firstWalker) / jointsPerPerson);
        let r = this.traffic.roots[j].clone();
        h = 0.942 + 0.022 * ((j * 5 + 2) % 7);
        w = 0.88 + 0.058 * ((j * 3 + 2) % 5);
        t.z = r.z + (t.z - r.z) * h;
        t.y = r.y + (t.y - r.y) * w;
      }
      let transform = new Matrix(
        new Column(c, 0, -s * h, 0),
        new Column(0, w, 0, 0),
        new Column(s, 0, c * h, 0),
        new Column(t.x, t.y, t.z, 1),
      );
      if (i >= firstWalker) {
        let j = Math.trunc((i - firstWalker) / jointsPerPerson),
          k = (i - firstWalker) % jointsPerPerson;
        let turn = (pivot, a) => {
          let cs = Math.cos(a),
            sn = Math.sin(a);
          for (let col = 0; col < 4; col++) {
            let v = transform.columns[col];
            let x = v.x - pivot.x * v.w,
              y = v.y - pivot.y * v.w;
            v.x = cs * x - sn * y + pivot.x * v.w;
            v.y = sn * x + cs * y + pivot.y * v.w;
          }
        };
        if (k == 11) {
          let pivot = this.traffic.neck[j].clone();
          pivot.y = this.traffic.roots[j].y + (pivot.y - this.traffic.roots[j].y) * w;
          turn(pivot.clone(), this.traffic.lookYaw[j]);
        }
        if (k == 0 || k == 4 || k == 5 || k >= 9) {
          turn(this.traffic.roots[j].clone(), this.traffic.torsoYaw[j]);
        }
      }
      if (i >= base && i < firstWalker) {
        let j = Math.trunc((i - base) / stride);
        let x = this.traffic.mopedX(j),
          y = line(j, x);
        let heading = angle(j, x),
          co = Math.cos(heading),
          sn = Math.sin(heading);
        for (let a of transform.columns) {
          let u = a.x - x * a.w,
            v = a.y - y * a.w;
          a.x = x * a.w + co * u - sn * v;
          a.y = y * a.w + sn * u + co * v;
        }
      }
      this.matrices[i++] = transform;
    }
  }
}
