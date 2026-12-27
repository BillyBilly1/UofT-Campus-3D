import { M, group } from '../../../engine/geometry/context.js';
import { PI, quad, rod } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { tri } from '../buildings/botany.js';

import { place } from '../buildings/design.js';

import {
  cross,
  rose,
  michaelDormer,
  steeple,
  michaelEdge,
  michaelStone,
  michaelBuff,
} from '../landscape/garden-mike.js';
import { southChurch } from './park-east/basil-front.js';
export function basil() {
  group("St Basil's Church / south gable, copper spire and pointed dormers");
  southChurch();
  place(new V(1240.95, 242.9, 0), new V(11.21, -3.3, 0).unit(), () => {
    let l = new V(-0.161, -0.115, 12.226),
      r = new V(11.787, -0.115, 12.226),
      a = new V(5.91, -0.115, 20.425);
    let L = new V(-1.568, 49.895, 12.226),
      R = new V(15.069, 49.895, 12.226),
      A = new V(6.729, 49.895, 20.425);
    tri(L.clone(), A.clone(), R.clone(), duplicate(michaelBuff));
    for (let [p, q] of [
      [l, L],
      [r, R],
    ]) {
      if(p===l)quad(q.clone(),p.clone(),a.clone(),A.clone(),new M(0x505957,0.194));
      else {
        const corner=new V(15.968,5.748,12.226),rise=new V(6.006,5.748,20.425);
        quad(p,corner,rise,a,new M(0x505957,.194));
        quad(corner,q,A,rise,new M(0x505957,.194));
      }
      rod(p.clone(), a.clone(), 0.177, duplicate(michaelStone), 6);
      rod(q.clone(), A.clone(), 0.181, duplicate(michaelStone), 6);
      rod(p===l?p.clone():new V(15.968,5.748,12.226), q.clone(), 0.117, duplicate(michaelEdge), 7);
      for (let i = 0; i < 19; i++) {
        let t = i / 19;
        const start=p===l?p:new V(15.968,5.748,12.226),ridge=p===l?a:new V(6.006,5.748,20.425);
        rod(start.add(ridge.sub(start).scale(t)), q.add(A.sub(q).scale(t)), 0.023, duplicate(michaelEdge), 4);
      }
    }
    rod(a.clone(), A.clone(), 0.138, duplicate(michaelEdge), 8);
    cross(a.sub(Y.scale(0.031)), 0.843, duplicate(michaelEdge));
    for (let j = 0; j < 3; j++) {
      let t = (j * 2 * PI) / 3 + 0.5 * PI;
      rose(new V(6.729 + 1.081 * Math.cos(t), 49.934, 14.668 + 1.081 * Math.sin(t)), 0.893, 7, true);
    }
    for (let i = 0; i < 8; i++) {
      let y = 4.232 + 5.938 * i;
      place(new V(-0.0282 * y, y, 0), Y.scale(-1), michaelDormer);
      if ((y > 8 && y < 16) || y > 40) {
        place(new V(15.901 - 0.019 * y, y, 0), Y.clone(), michaelDormer);
      }
    }
    place(new V(14.458, 2.912, 0), X.clone(), steeple);
  });
}
