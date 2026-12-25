import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z, Y } from '../../../simulation/campus/coordinates.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { quad, face, B, rod } from '../core/geometry.js';
import { smithStone, smithSlab, smithChrome, pad, smithRail, smithFlight } from './north-smith.js';
import { rosette, Dice } from './design.js';
import { glazing, shopPane } from './interiors.js';
import { Front } from './context-skin.js';

// Sidney Smith Hall / St George. Clip 170 at 325.39, 337.87 and
// 340.57 seconds shows the continuous lower flight, the short flights
// between the green islands and the four silver rails to the lobby.
// The coloured steel tables and glass return follow UTSG PSPL #5 p26.
export function ornamental(base, d, h, copper) {
  for (let i = 0; i < 21; i++) {
    let a = 2.39996 * i + d.sample(-0.21, 0.21),
      t = 0.18 + 0.027 * i;
    let n = new V(Math.cos(a), Math.sin(a)),
      l = Z.cross(n),
      v = base.add(n.scale(0.21 * h * t));
    let crest = v.add(n.scale(h * 0.58 * t)).add(Z.scale(h * d.sample(0.61, 0.91)));
    let tip = crest.add(n.scale(h * 0.48 * t)).sub(Z.scale(h * 0.5 * t));
    let half = l.scale(h * d.sample(0.013, 0.031));
    let color = copper
      ? d.pick([0x80553d, 0x71613c, 0x855743, 0x947052, 0x655038])
      : d.pick([0x456934, 0x486138, 0x68813a, 0x606d35, 0x556d36]);
    let leaf = new M(color, -0.76);
    quad(v.sub(half.scale(0.48)), v.add(half.scale(0.48)), crest.add(half), crest.sub(half), duplicate(leaf));
    quad(crest.sub(half), crest.add(half), tip.clone(), tip.clone(), new M(d.tint(color, 0.123), -0.76));
    if (!copper || i % 4) {
      continue;
    }
    let stem = v.add(n.scale(t * h * 0.651)).add(Z.scale(h * d.sample(0.953, 1.16)));
    quad(
      v.sub(l.scale(0.002)),
      v.add(l.scale(0.003)),
      stem.add(l.scale(0.004)),
      stem.sub(l.scale(0.004)),
      duplicate(leaf),
    );
    let plume = stem.add(n.scale(0.059)).add(Z.scale(h * 0.211));
    quad(
      stem.clone(),
      stem.add(plume.sub(stem).scale(0.426)).add(l.scale(0.013)),
      plume.clone(),
      stem.add(plume.sub(stem).scale(0.501)).sub(l.scale(0.012)),
      new M(0xab8864, -0.76),
    );
  }
}

export function island(left, right, d) {
  let x0 = 436.304,
    x1 = 440.319;
  let height = (x) => {
    return 2.228 - (x - 436.304) * 0.241;
  };
  let rim = (y, s) => {
    let p = new V(x0, y, height(x0)),
      q = new V(x1, y, height(x1)),
      a = p.add(Y.scale(s)),
      b = q.add(Y.scale(s));
    let lo = p.clone(),
      hi = q.clone();
    lo.z = hi.z = 0.061;
    quad(p.clone(), q.clone(), hi.clone(), lo.clone(), duplicate(smithStone));
    quad(p.clone(), q.clone(), b.clone(), a.clone(), duplicate(smithSlab));
    quad(p.clone(), a.clone(), a.sub(Z.scale(0.181)), p.sub(Z.scale(0.181)), duplicate(smithStone));
    quad(q.clone(), b.clone(), b.sub(Z.scale(0.181)), q.sub(Z.scale(0.181)), duplicate(smithStone));
    for (let j = 0; j < 5; ++j) {
      let l = p.add(q.sub(p).scale(0.2 * j)).add(Z.scale(0.004));
      face(l.clone(), q.sub(p).scale(0.0027), Y.scale(s), new M(0x7f7468, 0.0216));
    }
  };
  rim(left, 0.179);
  rim(right, -0.179);
  for (let x of [x0, x1]) {
    B(x - 0.046, left, 0.059, x + 0.064, right, height(x), duplicate(smithStone));
  }
  quad(
    new V(x0, left + 0.129, height(x0) - 0.071),
    new V(x1, left + 0.129, height(x1) - 0.071),
    new V(x1, right - 0.109, height(x1) - 0.071),
    new V(x0, right - 0.109, height(x0) - 0.071),
    new M(0x5b4934, 0.0217),
  );
  block(x0 - 0.046, left, x1 + 0.064, right);
  for (let x = x0 + 0.371; x < x1 - 0.116; x += 0.593) {
    for (let y = left + 0.357; y < right - 0.238; y += 0.543) {
      let xx = x + d.sample(-0.097, 0.097),
        yy = y + d.sample(-0.124, 0.124);
      let p = new V(xx, yy, height(xx) - 0.079);
      rosette(p.clone(), d.sample(0.68, 1.05), 6, d, d.sample() < 0.23);
    }
  }
}

export function patioGlass(w, z, h, vent) {
  let n = Math.max(1, Math.trunc(Math.round(w.width / 1.51)));
  let frame = new M(0x605e57, 0.413),
    seal = new M(0x343734, 0.261),
    trim = new M(0xa0a097, 0.507);
  w.ledge(-0.022, w.width + 0.029, z, z + 0.183, 0.011, 0.254, duplicate(smithStone));
  w.ledge(-0.026, w.width + 0.027, h - 0.084, h + 0.089, 0.019, 0.261, duplicate(smithChrome));
  for (let j = 0; j < n; ++j) {
    let l = (w.width * j) / n,
      r = (w.width * (j + 1)) / n;
    w.panel(l, r, z + 0.117, h - 0.042, 0.037, new M(j % 3 ? 0x444841 : 0x3e4542, 0.21));
    if (j % 4 == 1) {
      w.panel(l, r, h - 0.789, h - 0.067, 0.06, new M(0xada38f, 0.0218));
    }
    w.panel(l, r, z + 0.204, h - 0.079, 0.112, glazing(shopPane));
    w.ledge(l, l + 0.073, z + 0.085, h - 0.013, 0.046, 0.218, duplicate(frame));
    if (j % 4 == 1) {
      w.ledge(l, r, h - 0.82, h - 0.769, 0.095, 0.126, trim);
    }
    if (vent && j % 2 == 0) {
      let low = z + 0.584,
        top = h - 0.273,
        b = l + 0.513;
      let a = w.at(l + 0.08, low, 0.398),
        u = w.at(b, low, 0.398),
        v = w.at(l + 0.08, top, 0.224),
        t = w.at(b, top, 0.224);
      quad(a.clone(), u.clone(), t.clone(), v.clone(), new M(0x383936, 0.377));
      for (let e of [
        [a, u],
        [u, t],
        [t, v],
        [v, a],
      ]) {
        rod(e[0].clone(), e[1].clone(), 0.022, trim, 5);
      }
      for (let p of [a.clone(), u.clone()]) {
        rod(p.clone(), p.sub(w.n.scale(0.211)), 0.012, duplicate(seal), 5);
      }
    }
  }
}

export function eastFlights() {
  group('Sidney Smith / broad podium stair and planted landings');
  pad(436.33, 445.923, 29.412, 73.426, 0.144);
  pad(436.33, 445.86, 26.989, 29.412, 2.061);
  smithRail(new V(445.8, 27.04, 2.061), new V(445.8, 29.31, 2.061), 0.972);
  smithRail(new V(436.37, 29.31, 2.061), new V(445.8, 29.31, 2.061), 0.972);
  smithFlight(442.72, 440.36, 29.412, 75.73, 0.145, 1.102, 6, false);
  pad(438.69, 440.36, 29.412, 75.73, 1.102);
  let breaks = [29.412, 30.68, 36.487, 40.762, 47.204, 51.604, 58.316, 62.544, 69.122, 75.73];
  let d = new Dice(204342585);
  for (let i = 0; i < 9; ++i) {
    let a = breaks[i],
      b = breaks[i + 1];
    if (i % 2) {
      smithFlight(438.69, 436.33, a, b, 1.102, 2.062, 6, false);
    } else {
      island(a, b, d);
    }
  }
  for (let y of [77.985, 78.964]) {
    smithRail(new V(442.72, y, 0.257), new V(440.36, y, 1.118), 0.934, false);
    smithRail(new V(440.36, y, 1.102), new V(438.69, y, 1.102), 0.969, false);
    smithRail(new V(438.69, y, 1.214), new V(436.33, y, 2.078), 0.934, false);
  }
  patioGlass(new Front(new V(432.97, 48.238), new V(432.97, 29.589)), 2.062, 4.825, true);
  patioGlass(new Front(new V(432.949, 48.282), new V(422.94, 48.282)), 5.845, 8.383, false);
  block(432.906, 29.521, 433.39, 48.281);
}
