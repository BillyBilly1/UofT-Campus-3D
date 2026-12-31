import { firstDoor, length as _length, axleHalf, hinges, gap } from './traffic.js';
import { X, Y, Z } from './coordinates.js';
import { V } from '../../engine/geometry/math.js';
import { tramTrack, platformNose, northFleet, carDir, carX } from './mobility.js';
import { noseToStart, southbound, Basis, startY, crescentSample, streetWidth } from './arc.js';
import { siteAxis, bloor, crown } from './site-levels.js';
import { throughOffset } from './bathurst-turn.js';
import { collegePose } from './college-traffic.js';

export function coach(body) {
  return body ? firstDoor + 5 + body : 1;
}

export function cuff(hinge, east) {
  return firstDoor + 10 + 2 * hinge + Math.trunc(east);
}

export function leafCoach(leaf) {
  return leaf == 0 ? 0 : leaf < 3 ? 1 : leaf < 5 ? 3 : 4;
}

export class RailFrame {
  constructor(x = X.clone(), y = Y.clone(), o = new V()) {
    this.x = x;
    this.y = y;
    this.o = o;
  }
  apply(p) {
    return this.o.add(this.x.scale(p.x)).add(this.y.scale(p.y)).add(Z.scale(p.z));
  }
  along(rear, cross = 0) {
    return this.apply(new V(tramTrack + cross, platformNose + rear, 0));
  }
  static aligned(y, contact, rear) {
    let x = new V(y.y, -y.x, 0).unit();
    return new RailFrame(x.clone(), y.clone(), contact.sub(x.scale(tramTrack)).sub(y.scale(platformNose + rear)));
  }
}

export class Consist {
  constructor(s) {
    this.body = Array.from({ length: 5 }, () => new RailFrame());
    this.rubber = Array.from({ length: 8 }, () => new RailFrame());
    {
      if (s <= noseToStart) {
        let straight = new RailFrame(X.clone(), Y.clone(), Y.scale(-s));
        this.body.fill(straight);
        this.rubber.fill(straight);
        return;
      }
      for (let i of [0, 2, 4]) {
        let bogie = i == 0 ? 4.97 : i == 2 ? _length * 0.5 : _length - 4.97;
        let d = s - bogie;
        let front = southbound(d + axleHalf);
        let rear = southbound(d - axleHalf);
        this.body[i] = RailFrame.aligned(rear.sub(front).unit(), front.add(rear).scale(0.5), bogie);
      }
      this.connect();
    }
  }
  connect() {
    for (let i of [1, 3]) {
      let a = hinges[i - 1],
        b = hinges[i];
      let start = this.body[i - 1].along(a),
        end = this.body[i + 1].along(b);
      this.body[i] = RailFrame.aligned(end.sub(start).scale(1 / (b - a)), start.clone(), a);
    }
    for (let i = 0; i < 4; i++) {
      let a = hinges[i] - 0.5 * gap,
        b = a + gap;
      let l = this.body[i],
        r = this.body[i + 1];
      for (let side = 0; side < 2; side++) {
        let cross = side ? 1.21 : -1.21;
        let rear = r.along(b, cross),
          front = l.along(a, cross);
        let y = rear.sub(front).scale(1 / gap),
          x = r.x.add(l.x.clone()).scale(0.5);
        this.rubber[i * 2 + side] = new RailFrame(
          x.clone(),
          y.clone(),
          front.sub(x.scale(tramTrack + cross)).sub(y.scale(platformNose + a)),
        );
      }
    }
  }
  frame(bone) {
    if (bone == 1) {
      return this.body[0];
    }
    if (bone < firstDoor + 6) {
      return this.body[leafCoach(bone - firstDoor)];
    }
    if (bone < firstDoor + 10) {
      return this.body[bone - firstDoor - 5];
    }
    return this.rubber[bone - firstDoor - 10];
  }
}

export function roadPose(car, y) {
  if (car >= northFleet) {
    let dir = carDir(car);
    const offset=throughOffset(y,-dir);
    const lateral=offset===1.631?0:dir*(throughOffset(y+2,-dir)-throughOffset(y-2,-dir));
    let t = new V(4, siteAxis(y + 2) - siteAxis(y - 2)-lateral, 0).unit().scale(dir);
    let right = new V(t.y, -t.x, 0);
    return new Basis(
      new V(y, siteAxis(y), y < bloor[0].x ? 0.129 : crown(offset)).add(right.scale(offset)),
      t.clone(),
      right.clone(),
    );
  }
  if (car >= 5) {
    return collegePose(y, carDir(car));
  }
  let side = carDir(car) < 0 ? -1 : 1;
  if (car >= 3 || y >= startY) {
    return new Basis(new V(carX(car), y, 0), Y.scale(carDir(car)), X.scale(side));
  }
  let q = crescentSample(side, startY - y);
  let width = (streetWidth(startY - y) - 8.4) / 3.7;
  let offset = car == 2 ? 6.692 + 2.488 * width : 3.28 + 2.47 * width;
  q.p = q.p.add(q.n.scale(offset));
  q.t = q.t.scale(-side);
  return q;
}
