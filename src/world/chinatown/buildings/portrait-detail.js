import { Sew, tailorStrip, tone, trace, dp, value, sleeve } from '../../../modeling/cast/chinatown/wardrobe.js';
import { PI } from '../core/geometry.js';
import { Z } from '../../../simulation/chinatown/coordinates.js';
import { clamp, V, duplicate } from '../../../engine/geometry/math.js';
import { blendColour } from '../../../modeling/cast/chinatown/portrait.js';
import { firstWalker, jointsPerPerson } from '../../../simulation/chinatown/traffic.js';
import { scene } from '../../../engine/geometry/context.js';
import { Vertex } from '../../../engine/geometry/buffer.js';

// The library stores lashes and head hair under one material. Replace the
// tiny disconnected lash faces with one shaped lid edge per eye. They must
// never be a candidate surface for the larger locks of hair.
export function looseHair(q, d, id) {
  if (q.x * d > 0.081 && Math.abs(q.y) < 0.052 && q.z > 1.608 && q.z < 1.635) {
    return true;
  }
  if (id == 9 && q.x * d > 0.114 && q.y * d < -0.036 && q.z < 1.644) {
    return true;
  }
  if (id == 6 && Math.abs(q.x) < 0.035 && Math.abs(q.y) > 0.047 && q.z < 1.568) {
    return true;
  }
  return (
    id == 11 &&
    q.x * d > 0.124 &&
    q.z >= 1.635 &&
    q.z < 1.686 &&
    Math.abs(q.y * d - 0.021 + 0.43 * (q.z - 1.635)) < 0.014
  );
}

// Replace the fragmented forelock with a tapered, closed crescent running
// from the natural parting to the left temple. Both ends terminate in tips.
export function forelock(p, fore, left, head) {
  let ring = Array.from({ length: 7 }, () => new Sew());
  for (let i = 0; i <= 16; i++) {
    let t = i / 16,
      w = Math.sin(t * PI);
    let spine = p
      .add(fore.scale(0.125 + 0.012 * t + 0.0082 * w))
      .add(left.scale(-0.004 + 0.027 * t * t))
      .add(Z.scale(1.699 - 0.065 * t));
    let down = left
      .scale(0.054 * t)
      .add(fore.scale(0.012 + 0.0082 * PI * Math.cos(t * PI)))
      .sub(Z.scale(0.065))
      .unit();
    let across = fore.cross(down).unit(),
      face = down.cross(across).unit();
    let width = (0.0055 - 0.0043 * t) * clamp(4 * w, 0, 1);
    let previous = new Sew(),
      prior = new Sew();
    for (let j = 0; j <= 6; j++) {
      let angle = j == 6 ? 0 : (j * PI) / 3;
      let n = across.scale(Math.cos(angle)).add(face.scale(Math.sin(angle)));
      let q = new Sew(
        spine.add(across.scale(width * Math.cos(angle))).add(face.scale(0.49 * width * Math.sin(angle))),
        n.clone(),
        0,
        head,
      );
      if (i && j) {
        tailorStrip(prior, ring[j], q, previous, tone(0x30231e, 0.96 + 0.19 * Math.cos(angle)), -0.22);
      }
      prior = ring[j];
      previous = q;
      ring[j] = q;
    }
  }
}

export function lids(face, eyes, mid, fore, lateral, strand) {
  for (let sign of [1, -1]) {
    let prev = Array.from({ length: 3 }, () => new Sew());
    for (let i = 0; i <= 16; i++) {
      let t = (i - 8) / 8;
      let at = mid.add(lateral.scale(t * 0.0133)).sub(Z.scale(0.00046));
      let visible = (h) => {
        let o = at.add(Z.scale(sign * h));
        let globe = trace(eyes, o.clone(), fore.clone(), 0.161),
          skin = trace(face, o.clone(), fore.clone(), 0.174);
        return globe.part && (!skin.part || dp(globe.p.sub(skin.p.clone()), fore.clone()) > 0);
      };
      if (!visible(0)) {
        prev[0] = new Sew(new V(), new V());
        prev[1] = new Sew(new V(), new V());
        prev[2] = new Sew(new V(), new V());
        continue;
      }
      let lo = 0,
        hi = 0.0073;
      for (let k = 0; k < 6; k++) {
        let h = (lo + hi) * 0.5;
        if (visible(h)) {
          lo = h;
        } else {
          hi = h;
        }
      }
      let taper = Math.sqrt(1 - t * t);
      let src = at.add(Z.scale(hi * sign));
      let edge = Z.scale(sign * (0.00019 + 0.00072 * taper));
      let a = trace(eyes, at.add(Z.scale(sign * lo)), fore.clone(), 0.161);
      let b = trace(face, src.add(edge.scale(0.58)), fore.clone(), 0.174);
      let c = trace(face, src.add(edge.scale(2.15)), fore.clone(), 0.174);
      if (!a.part || !b.part || !c.part || a.p.sub(b.p.clone()).len() > 0.004) {
        prev[0] = new Sew(new V(), new V());
        prev[1] = new Sew(new V(), new V());
        prev[2] = new Sew(new V(), new V());
        continue;
      }
      a = a.shift(fore.scale(0.00074).sub(edge.scale(0.24)));
      b = b.shift(fore.scale(0.00042 + 0.00067 * taper));
      c = c.shift(fore.scale(-0.00023));
      let colour = blendColour(c.rgb | 0, b.rgb | 0, 0.51);
      let root = sign > 0 ? blendColour(strand, colour, 0.21) : blendColour(colour, 0xae6351, 0.25);
      tailorStrip(prev[0], a, b, prev[1], root, sign > 0 ? -0.22 : 0.12);
      tailorStrip(prev[1], b, c, prev[2], tone(colour, sign > 0 ? 0.92 : 1.05), 0.12);
      prev[0] = a;
      prev[1] = b;
      prev[2] = c;
    }
  }
}

// Short tapered tufts bridge a hard boundary between scalp and hair.
// For the closely cropped heads use the colour transition on the scalp,
// which has no separate hair mesh. Hats cover this area entirely.
export function hairline(face, hair, p, fore, left, id) {
  let cropped = id == 3 || id == 10 || id == 12 || id == 13;
  for (let j = 0; j < 51; j++) {
    let phase = 2.399963 * j + 0.71 * id;
    let y = 0.00248 * (j - 25) + 0.00052 * Math.sin(phase);
    let origin = p.add(left.scale(y));
    let skin = (z) => {
      return trace(face, origin.add(Z.scale(z)), fore.clone(), 0.181);
    };
    let start = skin(1.655);
    if (!start.part) {
      continue;
    }
    let covered = (z) => {
      let a = skin(z);
      if (!a.part) {
        return false;
      }
      if (cropped) {
        return value(a.rgb | 0) < 0.62 * value(start.rgb | 0);
      }
      let b = trace(hair, origin.add(Z.scale(z)), fore.clone(), 0.189);
      return b.part && dp(b.p.sub(a.p.clone()), fore.clone()) > 0;
    };
    let z = 1.655;
    while (z < 1.745 && !covered(z)) {
      z += 0.005;
    }
    if (z >= 1.745 || z < 1.657) {
      continue;
    }
    for (let step = 0.0025; step > 0.00014; step *= 0.5) {
      if (covered(z - step)) {
        z -= step;
      }
    }
    let root = cropped ? skin(z + 0.003) : trace(hair, origin.add(Z.scale(z)), fore.clone(), 0.189);
    let tip = skin(z - 0.0029 - 0.0016 * Math.sin(phase * 3.3));
    if (!tip.part || !root.part || root.p.sub(tip.p.clone()).len() > 0.019) {
      continue;
    }
    let sweep = left.scale(0.0017 * Math.sin(0.93 * id) + 0.00069 * Math.cos(phase));
    let width = left.scale(0.00109 + 0.00032 * Math.cos(phase * 2.1));
    tip = tip.shift(sweep.sub(fore.scale(0.00012)));
    let mid = skin(z - 0.0003);
    if (!mid.part) {
      continue;
    }
    mid = mid.shift(sweep.scale(0.45).add(fore.scale(0.00037)));
    let crest = mid.shift(fore.scale(0.00027));
    let tone0 = blendColour(root.rgb | 0, tip.rgb | 0, cropped ? 0.65 : 0.51);
    tailorStrip(root, mid.shift(width.clone()), tip, crest, tone(tone0, 1.07), -0.22);
    tailorStrip(root, crest, tip, mid.shift(width.scale(-1)), tone(tone0, 0.91), -0.22);
  }
}

// The garment itself buckles where material gathers at a belt, bent elbow
// or shoulder. Differentiate the profile on the tangent plane for continuous
// highlights. No coincident surfaces, independent strips or extra rig joints.
export function drape(v, origin, d, id) {
  if (v.gloss != -0.16) {
    return;
  }
  let q = v.p.sub(origin);
  if (q.z < 0.9 || q.z > 1.45) {
    return;
  }
  let part = ((v.joint - (firstWalker >>> 0)) >>> 0) % (jointsPerPerson >>> 0);
  let arm = part == 4 || part == 5 || part == 9 || part == 10;
  if (!arm && part != 0) {
    return;
  }
  let side = q.y < 0 ? -1 : 1;
  let seed = id * 2.39996 + side * d * 0.913;
  let a = Math.sin(seed),
    b = Math.cos(seed * 1.75);
  let x = q.x * d,
    y = Math.abs(q.y);
  let offset = 0;
  let grad = new V();
  let ridge = (z, dx, dy, w, h) => {
    let t = (q.z - z) / w;
    if (Math.abs(t) > 3.5) {
      return;
    }
    let amount = h * Math.exp(-t * t);
    offset += amount;
    grad = grad.add(new V(-dx * d, -dy * side, 1).scale((-2 * t * amount) / w));
  };
  if (arm) {
    let pull = clamp((q.z - sleeve[id] - 0.029) * 28, 0, 1);
    if (pull == 0) {
      return;
    }
    let z = 1.119 + 0.018 * a,
      y0 = y - 0.231;
    if (sleeve[id] < 1.12) {
      ridge(z + 0.39 * x - 0.21 * y0, 0.39, -0.21, 0.017, 0.0052 * pull);
      ridge(z - 0.029 + 0.23 * x - 0.18 * y0, 0.23, -0.18, 0.014, -0.0037 * pull);
      ridge(z + 0.048 - 0.22 * x + 0.34 * y0, -0.22, 0.34, 0.016, 0.0049 * pull);
      ridge(z + 0.081 - 0.31 * x + 0.36 * y0, -0.31, 0.36, 0.021, -0.0028 * pull);
    }
    let cap = 1.358 + 0.015 * b + 0.52 * x - 0.32 * y0;
    ridge(cap, 0.52, -0.32, 0.018, 0.0033 * pull);
    ridge(cap - 0.025, 0.52, -0.32, 0.014, -0.0026 * pull);
  } else {
    let pull = clamp((y - 0.018) * 18, 0, 1);
    if (!pull || q.z > 1.277) {
      return;
    }
    let z = 1.036 + 0.027 * a + 0.102 * x;
    let bias = 0.23 + 0.21 * b;
    ridge(z + bias * y, 0.102, bias, 0.021, 0.0047 * pull);
    ridge(z - 0.026 + bias * y, 0.102, bias, 0.015, -0.0031 * pull);
    ridge(z + 0.021 + (0.72 + 0.21 * a) * y, 0.102, 0.72 + 0.21 * a, 0.018, 0.0032 * pull);
    ridge(z + 0.057 - 0.14 * y, 0.102, -0.14, 0.018, -0.0021 * pull);
  }
  v.p = v.p.add(v.n.scale(offset));
  v.n = v.n.sub(grad.sub(v.n.scale(dp(grad.clone(), v.n.clone())))).unit();
  v.rgb = (((v.rgb & 0xff000000) >>> 0) | (tone(v.rgb | 0, 1 + Math.min(offset, 0) * 14) >>> 0)) >>> 0;
}

// Split individual long edges, making the same decision on adjacent faces.
// A new point keeps both rig channels and the interpolated secondary weight.
// Leave seams with a change of bones intact.
export function refineEdge(mid, a, b, origin, d, id) {
  if (a.gloss != b.gloss || a.joint != b.joint || a.rgb >>> 28 != b.rgb >>> 28) {
    return false;
  }
  let q = a.p.add(b.p.clone()).scale(0.5).sub(origin);
  let delta = b.p.sub(a.p.clone());
  if (a.gloss == -0.16) {
    if (q.z < 0.965 || q.z > 1.42 || delta.len() < 0.037 || Math.abs(q.y) < 0.028) {
      return false;
    }
    if (Math.abs(q.y) < 0.17 && q.z > 1.173) {
      return false;
    }
    if (Math.abs(q.y) > 0.17 && (q.z < sleeve[id] + 0.04 || (q.z > 1.213 && q.z < 1.315))) {
      return false;
    }
  } else {
    if (a.gloss == 0.12) {
      if (q.x * d < 0.052 || q.z < 1.505 || q.z > 1.685 || delta.len() < 0.0145) {
        return false;
      }
      if (Math.abs(q.z - 1.63) < 0.024 && Math.abs(q.y) < 0.056) {
        return false;
      }
    } else {
      return false;
    }
  }
  if (dp(a.n.clone(), b.n.clone()) < 0.71) {
    return false;
  }
  mid = a;
  mid.p = a.p.add(b.p.clone()).scale(0.5);
  mid.n = a.n.add(b.n.clone()).unit();
  mid.u = (a.u + b.u) * 0.5;
  mid.v = (a.v + b.v) * 0.5;
  let weight = Math.trunc((((((((a.rgb >>> 24) & 15) >>> 0) + (((b.rgb >>> 24) & 15) >>> 0)) >>> 0) + 1) >>> 0) / 2);
  mid.rgb =
    (((((a.rgb & 0xf0000000) >>> 0) | ((weight << 24) >>> 0)) >>> 0) |
      (blendColour(a.rgb | 0, b.rgb | 0, 0.5) >>> 0)) >>>
    0;
  let curve = b.n
    .scale(dp(b.n.clone(), delta.clone()))
    .sub(a.n.scale(dp(a.n.clone(), delta.clone())))
    .scale(0.125);
  mid.p = mid.p.add(curve.scale(Math.min(1, 0.00088 / Math.max(0.000001, curve.len()))));
  drape(mid, origin.clone(), d, id);
  return true;
}

export function sculpt(a, mesh, origin, d, id) {
  let raw = duplicate(mesh);
  for (let vert of mesh) {
    drape(vert, origin.clone(), d, id);
  }
  let tri = (a, b, c) => {
    if (b.p.sub(a.p.clone()).cross(c.p.sub(a.p.clone())).len() < 1e-10) {
      return;
    }
    scene.v.push(a);
    scene.v.push(b);
    scene.v.push(c);
  };
  for (let i = 0; i < a.elements.length; i += 3) {
    let ix = a.elements[i];
    let A = mesh[ix[0]],
      B = mesh[ix[1]],
      C = mesh[ix[2]];
    if (A.gloss == -0.22) {
      if (
        !looseHair(
          A.p
            .add(B.p.clone())
            .add(C.p.clone())
            .scale(1 / 3)
            .sub(origin),
          d,
          id,
        )
      ) {
        tri(A, B, C);
      }
      continue;
    }
    let mid = Array.from({ length: 3 }, () => new Vertex());
    let split = Array.from({ length: 3 }, () => false);
    let count = 0,
      last = 0,
      skip = 0;
    for (let k = 0; k < 3; k++) {
      split[k] = refineEdge(mid[k], raw[ix[k]], raw[ix[(k + 1) % 3]], origin.clone(), d, id);
      if (split[k]) {
        count++;
        last = k;
      } else {
        skip = k;
      }
    }
    if (!count) {
      tri(A, B, C);
      continue;
    }
    if (count == 3) {
      for (let k = 0; k < 3; k++) {
        tri(mesh[ix[k]], mid[k], mid[(k + 2) % 3]);
      }
      tri(mid[0], mid[1], mid[2]);
    } else {
      if (count == 1) {
        let r = mesh[ix[(last + 2) % 3]];
        tri(mesh[ix[last]], mid[last], r);
        tri(mid[last], mesh[ix[(last + 1) % 3]], r);
      } else {
        let u = (skip + 1) % 3,
          w = (skip + 2) % 3;
        tri(mid[u], mesh[ix[w]], mid[w]);
        tri(mesh[ix[skip]], mesh[ix[u]], mid[u]);
        tri(mesh[ix[skip]], mid[u], mid[w]);
      }
    }
  }
}
