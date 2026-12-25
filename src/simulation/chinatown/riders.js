import { npcEnabled } from '../config.js';
import { scene } from '../../engine/geometry/context.js';
import { emit as _emit, blendColour } from '../../modeling/cast/chinatown/portrait.js';
import { V } from '../../engine/geometry/math.js';
import { Y, Z } from './coordinates.js';
import { firstWalker, jointsPerPerson } from './traffic.js';

// In the same right-handed metre frame as cast::emit, solve the two-link
// poses once at build time. The car and its passengers then move as one.
// At the hip +X points towards the knees. Return to the vehicle's -X axis
// only after sharing the original skin weights across the bent joints.
export function riderAt(centre, look, driving = false) {
  if (!npcEnabled) {
    return;
  }
  let style = look % 4;
  let start = scene.v.length;
  _emit(new V(), 1, look, 2);
  let pitch = (a, p) => {
    return new V(Math.cos(a) * p.x + Math.sin(a) * p.z, p.y, Math.cos(a) * p.z - Math.sin(a) * p.x);
  };
  let yaw = (a, p) => {
    return new V(Math.cos(a) * p.x - Math.sin(a) * p.y, Math.cos(a) * p.y + Math.sin(a) * p.x, p.z);
  };
  let hip = new V(0, 0, 0.91);
  let lean = driving ? 0.081 : [0.065, 0.103, -0.012, 0.159][style];
  let nod = driving ? 0.085 : [0.103, 0.214, 0.036, 0.398][style];
  let turn = driving ? 0.023 : [-0.265, 0.093, 0.361, -0.174][style];
  let skin = (p, bone, normal) => {
    let w = normal ? 0 : 1;
    if (bone == 0) {
      return pitch(lean, p.sub(hip.scale(w)));
    }
    if (bone == 11) {
      let neck = new V(0, 0, 1.51);
      return yaw(turn, pitch(nod, p.sub(neck.scale(w)))).add(pitch(lean, neck.sub(hip)).scale(w));
    }
    let side = bone <= 5 ? -1 : 1;
    bone = ((bone - 1) % 5) + 1;
    if (bone < 4) {
      let a = driving ? -1.408 : -1.438 + 0.022 * style;
      let b = driving ? -0.512 : side < 0 ? 0.068 : -0.115;
      let spread = side * (0.048 + 0.018 * style);
      let thigh = hip.add(Y.scale(0.092 * side)),
        knee = thigh.sub(Z.scale(0.4285)),
        ankle = thigh.sub(Z.scale(0.822));
      let kk = pitch(a, knee.sub(thigh));
      let floor = kk.add(pitch(b, ankle.sub(knee)));
      let correction = (driving ? -0.557 : -0.492) - floor.z;
      if (bone == 1) {
        p = pitch(a, p.sub(thigh.scale(w)));
      } else {
        if (bone == 2) {
          let t = pitch(b, p.sub(knee.scale(w)));
          if (!normal) {
            t.z += (correction * (knee.z - p.z)) / 0.3935;
          }
          p = t.add(kk.scale(w));
        } else {
          p = yaw(side * 0.087, p.sub(ankle.scale(w))).add(floor.add(Z.scale(correction)).scale(w));
        }
      }
      return yaw(spread, p.clone()).add(thigh.sub(hip).scale(w));
    }
    let shoulder = new V(0, side * 0.201, 1.416),
      elbow = new V(-0.005, side * 0.234, 1.109);
    let upper = driving ? -0.496 : -0.205 - 0.053 * style;
    let lower = driving ? -1.694 : style == 3 ? -1.645 : -1.119 + 0.044 * side;
    let t = pitch(lean, shoulder.sub(hip));
    if (bone == 4) {
      return pitch(upper, p.sub(shoulder.scale(w))).add(t.scale(w));
    }
    return yaw(-side * (driving ? 0.076 : 0.352), pitch(lower, p.sub(elbow.scale(w)))).add(
      t.add(pitch(upper, elbow.sub(shoulder))).scale(w),
    );
  };
  for (let i = start; i < scene.v.length; i++) {
    let pt = scene.v[i];
    let a = ((((pt.joint - (firstWalker >>> 0)) >>> 0) - ((2 * jointsPerPerson) >>> 0)) >>> 0) | 0,
      b = (pt.rgb >>> 28) | 0;
    let f = (((pt.rgb >>> 24) & 15) >>> 0) / 30;
    let pose = (p, normal) => {
      let q = skin(p.clone(), a, normal)
        .scale(1 - f)
        .add(skin(p.clone(), b, normal).scale(f));
      return new V(-q.x, -q.y * (normal ? 1 / 0.89 : 0.89), q.z);
    };
    pt.p = centre.add(pose(pt.p.clone(), false));
    pt.n = pose(pt.n.clone(), true).unit();
    pt.rgb &= 0xffffff;
    pt.joint = 1;
    if (driving && a != 11 && pt.gloss < 0) {
      pt.rgb = blendColour(0x242f43, pt.rgb | 0, 0.44) >>> 0;
    }
  }
}
