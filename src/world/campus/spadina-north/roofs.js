// The City supplies a horizontal ring and a height. The roof *inside* that
// ring is inferred. Re-using each shared ridge node prevents cracks even at
// very acute re-entrant corners of a rear wing.
import { ShapeUtils, Vector2 } from 'three';
import { v, tri, quad, Z, chimney, lead, span, panel, face, X, Y } from './parts.js';
import { roofLines } from './roof-lines.js';
export function pitched(id, p, h, pitch, roof, m, trim) {
  const [nodes, faces] = roofLines[id];
  const max = Math.max(...nodes.map((q) => q[2]));
  const points = [
    ...p.map(([x, y]) => v(x, y, h)),
    ...nodes.map(([x, y, d]) => v(x, y, h + (pitch * d) / max)),
  ];
  for (const f of faces) {
    const plane = f.map((i) => new Vector2(points[i].x, points[i].y));
    for (const [a, b, c] of ShapeUtils.triangulateShape(plane, []))
      tri(points[f[a]], points[f[b]], points[f[c]], roof);
    // Seamed ridge and valley flashing, counted once per common edge.
    for (let j = 0; j < f.length; j++) {
      const a = f[j],
        b = f[(j + 1) % f.length];
      if (a >= b || b < p.length) continue;
      const u = points[a].add(Z.scale(0.041)),
        k = points[b].add(Z.scale(0.041));
      const cross = Z.cross(k.sub(u));
      if (cross.len() < 1.08) continue;
      const dl = cross.unit().scale(0.051),
        dz = Z.scale(0.061);
      quad(u, u.sub(dl).sub(dz), k.sub(dl).sub(dz), k, lead);
      quad(u, k, k.add(dl).sub(dz), u.add(dl).sub(dz), lead);
    }
  }
  for (const [i, a] of p.entries())
    span(a, p[(i + 1) % p.length], (w) => {
      panel(-0.02, w + 0.02, -0.072, h - 0.119, h + 0.023, trim);
      face(v(0, -0.072, h + 0.023), X.scale(w), Y.scale(0.131), lead);
      face(v(0, -0.072, h - 0.119), Y.scale(0.131), X.scale(w), trim);
      // The north return of 145 Madison is visible end-on from the
      // stepped front. Close off the exposed end of the eaves there.
      if (id === 357110 && i === 1) {
        face(v(w, -0.072, h - 0.119), Y.scale(0.131), Z.scale(0.142), trim);
      }
    });
  // The attic and exposed southern chimney at No. 169 are modelled together.
  if (id === 357255) return;
  if (id === 359824) {
    chimney(47.914,1319.878,h-.028,h+pitch+1.029,.819,m);
    return;
  }
  const eligible = nodes.filter((q) => q[2] >= Math.min(max * 0.69, 2.54));
  const [x, y, q] = eligible[0];
  chimney(x, y, h - 0.041, h + (pitch * q) / max + 0.864, 0.779, m);
  const second = eligible.findLast(([u, v, r]) => Math.hypot(u - x, v - y) > 9.43 && r > 2.016);
  if (second) chimney(...second.slice(0, 2), h - 0.07, h + (pitch * second[2]) / max + 0.722, 0.749, m);
}
