import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { serviceLevel, serviceSteps } from '../../../simulation/campus/north-walk.js';
import { quad, face, rod, PI } from '../core/geometry.js';
import { paths } from '../../../simulation/campus/north-routes.js';

// Concrete path to the stair at the west end of the service alley. The
// walking profile and the generated treads share the surveyed end points.
export function serviceRamp(s) {
  let p = new V(s.x, s.y),
    b = new V(s.u, s.v),
    u = b.sub(p).unit(),
    n = Z.cross(u);
  let length = b.sub(p).len(),
    q = length - 1.185,
    r = s.radius;
  let cast = new M(0xaca397, 0.0214),
    edge = new M(0x9b9082, 0.0216),
    rail = new M(0x666b68, 0.389);
  let at = (f, k, z) => {
    return p.add(u.scale(f)).add(n.scale(k)).add(Z.scale(z));
  };
  let floor = (t) => {
    let k = at(t, 0, 0);
    return t > q - 0.001 ? 0.538 : serviceLevel(s, k.x, k.y, true);
  };
  let section = (l, h, z, top, width) => {
    let a = at(l, -width, z),
      b = at(l, width, z),
      c = at(h, width, top),
      d = at(h, -width, top);
    quad(a.clone(), d.clone(), c.clone(), b.clone(), duplicate(cast));
    for (let [i, j] of [
      [a, d],
      [d, c],
      [c, b],
      [b, a],
    ]) {
      let lo = i.clone(),
        hi = j.clone();
      lo.z = hi.z = -0.083;
      quad(i.clone(), j.clone(), hi.clone(), lo.clone(), duplicate(edge));
    }
  };
  section(0, q - 1.23, 0.16, 0.538, r);
  section(q - 1.23, q, 0.538, 0.538, r);
  for (let i = 0; i < 3; ++i) {
    let l = q + 0.395 * i,
      z = 0.538 - 0.144 * (i + 1);
    section(l, l + 0.395, z, z, r);
    face(at(l + 0.331, -r + 0.147, z + 0.003), u.scale(0.041), n.scale(2 * r - 0.294), duplicate(edge));
  }
  for (let j = 1; j <= 7; ++j) {
    let x = ((q - 1.23) * j) / 7;
    face(at(x, -r, floor(x) + 0.002), u.scale(0.009), n.scale(2 * r), duplicate(edge));
  }
  for (let side of [-1, 1]) {
    let k = (r - 0.073) * side;
    let prev = at(0, k, 0.164),
      last = at(0, k, 1.107);
    for (let j = 0; j <= 9; ++j) {
      let t = j <= 7 ? ((q - 1.23) * j) / 7 : j == 8 ? q : length;
      let l = at(t, k, j > 8 ? 0.109 : floor(t)),
        h = l.add(Z.scale(0.946));
      rod(l.clone(), h.clone(), 0.024, duplicate(rail), 6);
      rod(l.clone(), l.add(Z.scale(0.071)), 0.042, duplicate(rail), 7);
      if (j) {
        rod(last.clone(), h.clone(), 0.026, duplicate(rail), 7);
        rod(prev.add(Z.scale(0.151)), l.add(Z.scale(0.151)), 0.018, duplicate(rail), 6);
      }
      prev = l;
      last = h;
    }
    let a = at(0, k, 0),
      b = at(length, k, 0);
    block(
      Math.min(a.x, b.x) - 0.027,
      Math.min(a.y, b.y) - 0.027,
      Math.max(a.x, b.x) + 0.027,
      Math.max(a.y, b.y) + 0.027,
    );
  }
}

export function classic() {
  group('Classic Avenue / asphalt turn, iron inlet and loading door');
  // Short service landing aligned with the last tangent of Classic Ave.
  // The pedestrian return to the loading door stays open on the south.
  const landing=[[0,-2.16],[1.36,-2.16],[1.77,-1.99],[1.94,-1.58],
                 [1.94,1.58],[1.77,1.99],[1.36,2.16],[0,2.16]];
  const pt=(i,k=1,h=0)=>{
    const [u,v]=landing[i];
    return new V(261.61+k*(u-.0058938073*v),101.6+k*(.0058938073*u+.99998263*v),.079+h);
  };
  for(let i=1;i<landing.length-1;i++)
    quad(pt(0),pt(i),pt(i+1),pt(i+1),new M(0x656363,.0213));
  for(let i=0;i<landing.length-1;i++){
    if(i>0)quad(pt(i,.923,.022),pt(i,1,.022),pt(i+1,1,.022),pt(i+1,.923,.022),new M(0xaa9d88,.0216));
    quad(pt(i),pt(i,1,-.143),pt(i+1,1,-.143),pt(i+1),new M(0x7b6f64,.0216));
  }
  for (let y of [94.539, 97.547]) {
    let k = new V(257.291, y, 0.063);
    rod(k.clone(), k.add(Z.scale(0.854)), 0.061, new M(0xb48533, 0.241), 8);
    rod(k.add(Z.scale(0.731)), k.add(Z.scale(0.798)), 0.064, new M(0x58534c, 0.263), 8);
    block(k.x - 0.062, y - 0.062, k.x + 0.062, y + 0.062);
  }
  block(256.075, 92.684, 256.512, 97.067);
  for (let [x, y] of [
    [258.7, 100.279],
    [236.46, 101.446],
  ]) {
    let a = new V(x - 0.366, y - 0.17, 0.082);
    face(a.clone(), X.scale(0.732), Y.scale(0.34), new M(0x252423, 0.0216));
    for (let j = 0; j < 18; ++j) {
      let q = a.add(X.scale(j * 0.041)).add(Z.scale(0.007));
      face(q.clone(), X.scale(0.019), Y.scale(0.343), new M(0x696964, 0.273));
    }
    for (let f of [0.012, 0.312]) {
      face(a.add(Y.scale(f)).add(Z.scale(0.009)), X.scale(0.736), Y.scale(0.014), new M(0x5c5d59, 0.279));
    }
  }
}

export function serviceBuild() {
  group('Centre for Biological Timing and Cognition / west loading stair');
  for (let line of paths) {
    if (line.kind == serviceSteps) {
      serviceRamp(line);
    }
  }
  classic();
}
