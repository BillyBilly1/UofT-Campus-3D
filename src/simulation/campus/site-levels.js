import { V, clamp } from '../../engine/geometry/math.js';
import { X, Z } from './coordinates.js';

export const plazaTop = 0.176;

export function seatPaving(x, y) {
  return x >= 681.41 && x < 704.99 && y >= -179.39 && y <= -169.56;
}

export function oldEdging(p) {
  return p.x > 793.78 && p.x < 806.5 && p.y > 262.82 && p.y < 272.08;
}

export const entrance = new V(739.27, -189.014, 0);

export const halfLeaf = 1.139;

export function pivot(side) {
  return entrance.add(X.scale(halfLeaf * side));
}

export function vestibule(x, y) {
  return Math.abs(x - entrance.x) < 1.159 && y > entrance.y - 1.121 && y < entrance.y + 2.408;
}

export const steps = [
  new V(792.51, 264.08),
  new V(794.4, 264.05),
  new V(796.51, 265.51),
  new V(798.16, 267.81),
  new V(800.71, 269.46),
  new V(804.43, 270.92),
  new V(806.58, 271.31),
];

export function side(j) {
  let a = steps[j].sub(steps[Math.max(0, j - 1)].clone()),
    b = steps[Math.min(6, j + 1)].sub(steps[j].clone());
  return Z.cross((j == 0 ? b.clone() : j == 6 ? a.clone() : a.unit().add(b.unit())).unit()).scale(1.034);
}

export function treads(j) {
  return Math.max(1, Math.trunc(Math.round(steps[j + 1].sub(steps[j].clone()).len() / 1.224)));
}

export function fall(x) {
  return clamp((x - 798.163) * 0.032, 0, 0.264);
}

export function level(n) {
  return 0.172 + clamp(n - 1, 0, 3) * 0.089;
}

export function garden(x, y) {
  if (x < 792.3 || x > 807 || y < 262.9 || y > 272.6) {
    return -10;
  }
  let p = new V(x, y);
  let n = 0;
  for (let j = 0; j < 6; ++j) {
    let u = steps[j + 1].sub(steps[j].clone()),
      a = p.sub(steps[j].clone());
    let count = treads(j);
    let l = side(j),
      r = side(j + 1);
    if (l.cross(a).z < 0.0001 && r.cross(a.sub(u)).z > -0.0001) {
      let lo = 0,
        hi = 1;
      for (let k = 0; k < 13; ++k) {
        let q = (lo + hi) * 0.5;
        if (l.add(r.sub(l).scale(q)).cross(a.sub(u.scale(q))).z < 0) {
          lo = q;
        } else {
          hi = q;
        }
      }
      let t = (lo + hi) * 0.5;
      if (a.sub(u.scale(t)).len() < 1.04) {
        let rise = clamp(n + t * count - 1.5, 0, 3);
        return 0.172 + rise * 0.089 - fall(steps[j].x + u.x * t);
      }
    }
    n += count;
  }
  return -10;
}

// Bloor Street West nodes from walks.json.gz, including 124690743.
// Beyond the walkable stretch the surveyed road continues so traffic
// enters from outside the north gate's view.
export const bloor = [
  new V(479.47, 630.18),
  new V(505.54, 629.79),
  new V(586.93, 629.69),
  new V(625.87, 629.76),
  new V(673.2, 629.96),
  new V(714.77, 629.41),
  new V(747.84, 628.86),
  new V(772.38, 628.44),
  new V(824.82, 627.76),
  new V(878.22, 627.94),
  new V(905.27, 627.82),
  new V(937.64, 627.67),
  new V(983.47, 627.54),
  new V(993.63, 627.59),
  new V(1126.87, 629.43),
];

// The original road still carries the westbound stream to St George.
export function siteAxis(x) {
  if (x < bloor[0].x) {
    let west = [
      new V(20.02, 629.86),
      new V(103.04, 629.78),
      new V(185.3, 629.69),
      new V(286.74, 629.58),
      new V(318.36, 629.55),
      new V(398.16, 629.96),
      new V(479.47, 630.18),
    ];
    for (let j = 1; j < west.length; ++j) {
      if (x <= west[j].x) {
        let a = west[(j - 1) >>> 0].clone(),
          d = west[j].sub(a);
        return a.y + clamp((x - a.x) / d.x, 0, 1) * d.y;
      }
    }
  }
  for (let i = 1; i < bloor.length; ++i) {
    if (x <= bloor[i].x) {
      let a = bloor[(i - 1) >>> 0].clone(),
        u = bloor[i].sub(a);
      return a.y + ((x - a.x) * u.y) / u.x;
    }
  }
  return bloor[bloor.length - 1].y;
}

export const hockeySurface = { left: 557.069, right: 683.326, south: 99.151, north: 206.342 };
export function hockey(x, y) {
  const h = hockeySurface;
  return x > h.left && x < h.right && y > h.south && y < h.north;
}

export function rebuilt(p) {
  if (hockey(p.x, p.y)) return true;
  return p.x >= bloor[0].x && p.x <= bloor[bloor.length - 1].x && Math.abs(p.y - siteAxis(p.x)) < 7.24;
}

export function north(x, y) {
  return x > bloor[0].x && x < 978 && y > 614 && y > siteAxis(x) - 10.38 && y < siteAxis(x) + 11.12;
}

export function crown(d) {
  return 0.133 - 0.011 * Math.abs(d);
}
