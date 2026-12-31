import {World as Market} from '../chinatown/world.js';
import {east,north} from '../spadina-origin.js';
import { duplicate, resize } from '../../engine/geometry/math.js';
import {
  Traffic,
  firstWalker,
  firstMarket,
  jointsPerPerson,
  firstDoor,
  firstWheel,
  firstEntry,
  firstCollege,
  firstVisitors,
  firstGerstein,
  firstTrinity,
  firstQuad,
  firstCarlton,
} from './traffic.js';
import { Consist, roadPose } from './articulation.js';
import { westbound } from './rail506.js';
import { pivot as _pivot } from './site-levels.js';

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
    this.market = new Market();
    this.traffic = traffic;
    this.boxes = boxes;
    this.fixed = fixed;
    this.matrices = matrices;
  }
  update(dt, eye) {
    this.traffic.frame(dt, duplicate(eye));
    this.traffic.colliders(this.boxes, this.fixed);
    // One collision list for physical walking. The Dundas simulator and
    // vehicle meshes retain their own local axles and signal cycle.
    const market = this.market;
    const active = Math.abs(eye.y - north) < 580 && Math.abs(eye.x - east) < 760;
    if(active || !market.matrices.length) {
      market.update(dt, {...eye,x:eye.x-east,y:eye.y-north});
      for (const b of market.boxes) this.boxes.push({
        left:b.left+east,right:b.right+east,bottom:b.bottom+north,top:b.top+north,
      });
    }
    let train = new Consist(this.traffic.railDistance());
    let west = westbound(this.traffic.carltonX);
    resize(this.matrices, this.traffic.transforms.length, () => new Matrix());
    let i = 0;
    for (let pose of this.traffic.transforms) {
      if(i>=firstMarket && i<firstWalker){
        const src=market.matrices[i-firstMarket+1];
        const m=this.matrices[i++]=new Matrix(...src.columns);
        m.columns[3].x+=east;
        m.columns[3].y+=north;
        continue;
      }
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
        turn(this.traffic.roots[j].clone(), this.traffic.pathAngle[j]);
      }
      if (i >= 2 && i < firstDoor) {
        let automobile = i < firstWheel ? i - 2 : Math.trunc((i - firstWheel) / 2);
        let frame = roadPose(automobile, this.traffic.vehicleY(automobile));
        for (let q of transform.columns) {
          let x = q.x - this.traffic.transforms[2 + automobile].t.x * q.w,
            y = q.y + 7.04 * q.w;
          q.z += frame.p.z * q.w;
          q.x = frame.p.x * q.w + frame.t.x * x - frame.t.y * y;
          q.y = frame.p.y * q.w + frame.t.y * x + frame.t.x * y;
        }
      } else {
        if (i >= firstEntry && i < firstWalker) {
          const door =
            i >= firstQuad ? this.traffic.quadEntry :
            i >= firstTrinity ? this.traffic.trinity :
            i >= firstGerstein ? this.traffic.gerstein :
            i >= firstVisitors ? this.traffic.visitorsEntry : i >= firstCollege ? this.traffic.college : null;
          const side = (i - firstEntry) % 2 === 0 ? -1 : 1;
          const p = door ? door.pivot(side) : _pivot(side);
          const angle = -side * (door ? door.angle() : this.traffic.entryAngle()),
            cx = Math.cos(angle),
            sy = Math.sin(angle);
          transform = new Matrix(
            new Column(cx, sy, 0, 0),
            new Column(-sy, cx, 0, 0),
            new Column(0, 0, 1, 0),
            new Column(p.x * (1 - cx) + p.y * sy, p.y * (1 - cx) - p.x * sy, 0, 1),
          );
        } else {
          if (i == 1 || (i >= firstDoor && i < firstEntry)) {
            let slot = i - firstCarlton;
            let f = slot < 0 ? train.frame(i) : west.frame(slot ? firstDoor + slot - 1 : 1);
            if (i >= firstDoor && i < firstDoor + 6) {
              let delta = pose.t.sub(this.traffic.transforms[1].t.clone());
              f.o = f.o.add(f.x.scale(delta.x)).add(f.y.scale(delta.y));
            }
            transform = new Matrix(
              new Column(f.x.x, f.x.y, 0, 0),
              new Column(f.y.x, f.y.y, 0, 0),
              new Column(0, 0, 1, 0),
              new Column(f.o.x, f.o.y, f.o.z, 1),
            );
          }
        }
      }
      this.matrices[i++] = transform;
    }
  }
}
