import { tile, quad, rod } from '../core/geometry.js';
import { Finish, coating, Random, housesTone, sash, housesWall, entry, voussoirs } from './house-joinery.js';
import { duplicate, clamp } from '../../../engine/geometry/math.js';
import {
  Robert as _Robert,
  McBean,
  Doctors,
  Clements,
  EastLane,
  CarvedPair,
  PaintedPair,
  Turner,
  StCroix,
  McCurdy,
  Volkes,
  bracket,
  OLeary,
  mainRoof,
  crossGable,
} from './house-roofs.js';
import { M, group } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { brickwork } from './house-masonry.js';
import { Porch, makePorch } from './house-porches.js';
import { rearElevation } from './house-rear.js';
import { oleary, officePorch } from './house-landmarks.js';

export function palette(p) {
  let warm = tile('terracotta', 3.1, 0xf1e9e5),
    rich = tile('wine', 3.1, 0xefe4dc);
  switch (p.no) {
    case 101:
      return new Finish(duplicate(warm), 0xe2d6ba, 0x605944, 0x375644, 0x484945);
    case 99:
      return new Finish(duplicate(warm), 0xf1e5c8, 0x5a4437, 0x70342b, 0x49494a);
    case 97:
      return new Finish(duplicate(rich), 0xdbcdb6, 0x533d30, 0x3d2b23);
    case 95:
      return new Finish(duplicate(rich), 0xe8e2d4, 0x795749, 0x2d3835);
    case 93:
      return new Finish(coating(0x45596a), 0xe1ddd3, 0xbdbcb4, 0x995141, 0x424347);
    case 91:
      return new Finish(duplicate(warm), 0xe8e3d5, 0xd1caba, 0x303937, 0x434247);
    case 89:
      return new Finish(duplicate(warm), 0x46604e, 0xd7c9b2, 0x493527, 0x494846);
    case 87:
      return new Finish(duplicate(warm), 0x3a4d3e, 0xdbc9b0, 0x473634, 0x484647);
    case 85:
      return new Finish(duplicate(rich), 0xe8ded0, 0x494b40, 0x793126);
    case 83:
      return new Finish(duplicate(rich), 0xceba97, 0x5a3e35, 0x513027);
    case 81:
      return new Finish(coating(0x8e918e), 0xbec1bc, 0x2a3031, 0x1d2528, 0x404449);
    case 100:
      return new Finish(duplicate(rich), 0xe4d2b9, 0x6d4334, 0x223d43, 0x4b4848);
    case 98:
      return new Finish(tile('sand', 1.28, 0xc5baa6), 0x403633, 0xd5d0c6, 0x49342b);
    case 96:
      return new Finish(duplicate(warm), 0xd2c2a7, 0x504637, 0x77705b);
    case 94:
      return new Finish(duplicate(rich), 0xe6dcc5, 0x586151, 0x594032, 0x504e4d);
    case 92:
      return new Finish(duplicate(warm), 0xaac0ad, 0x405449, 0x274739, 0x4a4847);
    case 90:
      return new Finish(duplicate(warm), 0xe4d9ba, 0x754d3f, 0x2f3a37);
    case 88:
      return new Finish(tile('wine', 3.1, 0xc6bdb7), 0xd5c6ae, 0x694f40, 0x553a34);
    case 86:
      return new Finish(tile('terracotta', 3.1, 0xd5cabd), 0x574944, 0xd2c7b3, 0x842e27, 0x48494a);
    case 84:
      return new Finish(duplicate(rich), 0x334e44, 0xebe3d6, 0x335344, 0x3d4143);
    case 82:
      return new Finish(coating(0xd2d1bf), 0x3a3936, 0x38342e, 0x192726);
    case 80:
      return new Finish(coating(0xd4d6ce), 0x202728, 0x46504b, 0x812d27);
    case 78:
      return new Finish(duplicate(warm), 0x753e34, 0xe2d8c8, 0x552e23, 0x4a4543);
    case 76:
      return new Finish(duplicate(warm), 0x425342, 0xada88a, 0x294b3c, 0x4a4543);
    case 74:
      return new Finish(duplicate(rich), 0x4d352f, 0xcdaf87, 0x5d2d23, 0x43413e);
    case 592:
      return new Finish(duplicate(warm), 0xe5d7bc, 0x385144, 0x5b3626, 0x393d43);
  }
  return new Finish(
    duplicate(p.kind == _Robert ? warm : rich),
    p.no % 8 ? 0xe1d6c2 : 0x67645b,
    p.no % 6 ? 0x524c3f : 0x3b473f,
    p.no % 4 ? 0x754540 : 0x2f4244,
    p.kind == _Robert ? 0x4d4846 : 0x494e52,
  );
}

// Lime mortar plinth, individually coursed limestone and a basement vent.
export function plinth(w, a, b, z, opening, seed, plain = false) {
  if (b - a <= 0) {
    return;
  }
  let r = new Random((seed * 37) >>> 0);
  w.flat(a, b, 0.001, 0.072, z, new M(0x706358));
  if (!plain) {
    let inc = (z - 0.123) / 3;
    for (let j = 0; j < 3; j++) {
      let base = 0.123 + j * inc;
      for (let i = a; i < b; ) {
        let x = Math.min(i + r.sample(0.265, 0.674), b);
        w.slab(
          i + 0.004,
          x - 0.004,
          -0.058,
          r.sample(0.023, 0.059),
          base + 0.004,
          base + inc - 0.005,
          new M(housesTone(seed % 3 ? 0x968576 : 0xaa9885, r.sample(0.84, 1.11)), 0.049),
        );
        i = x;
      }
    }
  }
  w.slab(a - 0.003, b + 0.003, -0.041, 0.089, z - 0.082, z + 0.029, new M(0xab9a88));
  if (opening && b - a > 0.79) {
    let c = (a + b) * 0.5;
    w.slab(c - 0.325, c + 0.325, 0.03, 0.081, 0.271, z - 0.167, new M(0x221d1c));
    for (let j = -3; j <= 3; j++) {
      w.slab(c + j * 0.076 - 0.009, c + j * 0.076 + 0.009, 0.073, 0.096, 0.272, z - 0.167, new M(0x45403b));
    }
    for (let h of [0.259, z - 0.184]) {
      w.slab(c - 0.339, c + 0.339, 0.037, 0.117, h, h + 0.041, new M(0x847466));
    }
  }
}

export function stringCourse(w, l, r, z, p, f, fancy) {
  if (r - l < 0.008) {
    return;
  }
  let buff = p.kind == McBean || p.kind == Doctors;
  let base = buff ? 0xc4a578 : p.kind == Clements ? 0x9c5f46 : f.trim;
  w.slab(l, r, -0.007, 0.039, z - 0.066, z + 0.024, new M(housesTone(base, 0.93)));
  w.slab(l, r, 0.009, 0.057, z + 0.012, z + 0.043, new M(base));
  if (fancy) {
    let n = Math.max(2, Math.trunc((r - l) / 0.113));
    let wdt = (r - l) / n;
    for (let i = 0; i < n; i++) {
      let a = l + i * wdt;
      let shade = housesTone(i % 4 == 1 ? 0x8b4b39 : base, 1.008 - 0.054 * (i % 3));
      w.slab(a + 0.005, a + wdt - 0.005, -0.003, i % 3 ? 0.024 : 0.043, z + 0.052, z + 0.176, new M(shade));
    }
    w.slab(l, r, -0.009, 0.043, z + 0.195, z + 0.268, new M(housesTone(base, 0.92)));
  }
}

export function leadedGlass(w, c, span, z) {
  let n = 5;
  let width = (span - 0.131) / n;
  let colors = [0x587568, 0xb5905a, 0x8c5248, 0xcabc95, 0x698580];
  for (let i = 0; i < n; i++) {
    let a = c - span * 0.5 + 0.063 + width * i;
    w.slab(a + 0.011, a + width - 0.011, -0.186, -0.168, z - 0.448, z - 0.078, new M(colors[i], 0.345));
    w.slab(a - 0.005, a + 0.006, -0.146, -0.13, z - 0.474, z - 0.052, new M(0x564937));
  }
  w.slab(c - span * 0.5, c + span * 0.5, -0.153, -0.094, z - 0.496, z - 0.456, new M(0x634b36));
}

export function bayPanel(w, span, side, p, f, sill, head, low, high, upper, detailed) {
  let middle = side == 1;
  let width = middle ? clamp(span * 0.69, 0.86, 1.497) : clamp(span * 0.582, 0.448, 0.881);
  let arc =
    (p.kind == EastLane || p.kind == CarvedPair) && middle
      ? 0.271
      : p.kind == Doctors || p.kind == PaintedPair || p.kind == Turner || p.kind == StCroix
        ? 0
        : p.kind == McBean || p.kind == Clements || p.kind == _Robert
          ? 0.117
          : 0.09;
  if (middle && span > 2.35) {
    let half = span * 0.5;
    for (let i = 0; i < 2; i++) {
      let c = half * (i + 0.5),
        wid = Math.min(0.916, half - 0.268);
      sash(
        w,
        f,
        half * i,
        half * (i + 1),
        low,
        high,
        c,
        wid,
        sill,
        head,
        arc,
        p.no + side + i + Math.trunc(upper) * 5,
        detailed,
        0.64,
      );
      if (p.kind == Doctors) {
        leadedGlass(w, c, wid, head);
      }
    }
  } else {
    sash(
      w,
      f,
      0,
      span,
      low,
      high,
      span * 0.5,
      width,
      sill,
      head,
      arc,
      p.no + side + Math.trunc(upper) * 3,
      detailed,
      middle ? 0.716 : 0.468,
    );
    if (p.kind == Doctors) {
      leadedGlass(w, span * 0.5, width, head);
    }
  }
}

export function bay(p, f, w, z, floor) {
  let a = p.a(),
    b = p.b(),
    depth = p.bayOut;
  let cheek = Math.min(0.857, Math.min(0.233 * (b - a), 0.754 * depth));
  let single = p.kind == McCurdy || p.kind == Turner || p.kind == Volkes;
  let band = p.kind == McBean || p.kind == Doctors;
  let pts = [w.at(a, 0, 0), w.at(a + cheek, depth, 0), w.at(b - cheek, depth, 0), w.at(b, 0, 0)];
  for (let j = 0; j < 3; j++) {
    let edge = pts[j + 1].sub(pts[j].clone());
    let size = edge.len();
    let panel = new housesWall(pts[j].clone(), edge.unit());
    plinth(panel, 0, size, z, j == 1, p.no + j, p.simple());
    let lowHead = Math.min(3.181, floor - 0.423);
    bayPanel(panel, size, j, p, f, 1.237, lowHead, z, floor, false, !p.simple());
    if (!single) {
      bayPanel(panel, size, j, p, f, floor + 0.694, p.plate - 0.795, floor, p.plate, true, !p.simple());
      stringCourse(panel, 0, size, floor, p, f, band);
      stringCourse(panel, 0, size, p.plate - 0.398, p, f, false);
    } else {
      panel.slab(-0.036, size + 0.036, -0.052, 0.107, floor - 0.211, floor - 0.041, new M(f.trim));
      panel.slab(-0.049, size + 0.049, 0.011, 0.132, floor - 0.062, floor + 0.024, new M(f.sash));
    }
  }
  if (single) {
    let high = w.at((a + b) * 0.5, 0, floor + 0.49);
    for (let j = 0; j < 3; j++) {
      let l = pts[j].add(Z.scale(floor)),
        r = pts[j + 1].add(Z.scale(floor));
      quad(l.clone(), r.clone(), high.clone(), high.clone(), new M(f.roof));
      rod(l.clone(), high.clone(), 0.03, new M(0x625a50), 5);
    }
    rod(pts[3].add(Z.scale(floor)), high.clone(), 0.03, new M(0x625a50), 5);
    let mid = (a + b) * 0.5;
    for (let i = 0; i < 2; i++) {
      let l = i ? mid : a,
        r = i ? b : mid;
      sash(
        w,
        f,
        l,
        r,
        floor,
        p.plate,
        (l + r) * 0.5,
        0.904,
        floor + 0.678,
        p.plate - 0.545,
        p.kind == McCurdy ? 0.105 : 0,
        p.no + i * 4,
        true,
      );
    }
  }
  w.flat(a, b, -1.413, z, p.plate - 0.162, new M(0x463833));
}

// Flank details become prominent from Robert, the lanes and the Spadina side.
export function downspout(w, x, z, projection, f) {
  let col = housesTone(f.sash, 0.83);
  let back = 0.097;
  let axis = [
    w.at(x, projection, z),
    w.at(x, projection, z - 0.178),
    w.at(x, back, z - 0.486),
    w.at(x, back, 0.417),
    w.at(x, 0.296, 0.258),
    w.at(x, 0.547, 0.218),
  ];
  for (let i = 0; i < 5; i++) {
    rod(axis[i].clone(), axis[i + 1].clone(), 0.047, new M(col, 0.212), 7);
  }
  for (let h = 0.589; h < z - 0.346; h += 1.75) {
    w.wallEdge(x, back, h, h + 0.056, 0.061, new M(0x64645c), 7);
    w.slab(x - 0.036, x + 0.036, -0.021, 0.069, h, h + 0.038, new M(col));
  }
}

export function flank(p, w, f, side, z, floor) {
  let width = p.depth();
  let vis = p.exposed & (1 << side);
  let wall = side
    ? new housesWall(w.at(p.width(), 0, 0), w.out.scale(-1))
    : new housesWall(w.at(0, -width, 0), w.out.clone());
  let ft = duplicate(f);
  if (f.brick.size < 0) {
    ft.brick = new M(f.brick.col | 0);
  }
  if (!vis) {
    wall.flat(0, width, 0, 0.099, p.plate, duplicate(ft.brick));
    return;
  }
  let count = p.kind == Doctors ? 4 : 3;
  let inc = width / count;
  plinth(wall, 0, width, z, false, p.no);
  for (let i = 0; i < count; i++) {
    let a = i * inc,
      b = (i + 1) * inc,
      c = (a + b) * 0.5;
    let office = p.kind == Doctors && side && i == 1,
      oriel = p.no == 100 && !side && i == 1;
    let sideEntry = p.no == 87 && !side && i == 2;
    if (office || sideEntry) {
      c = office ? 123.14 - 118.75 : width - 1.467;
      wall.flat(a, c - 0.533, 0, z, floor, duplicate(ft.brick));
      wall.flat(c + 0.533, b, 0, z, floor, duplicate(ft.brick));
      wall.flat(c - 0.533, c + 0.533, 0, z, 0.803, duplicate(ft.brick));
      wall.flat(c - 0.533, c + 0.533, 0, 3.351, floor, duplicate(ft.brick));
      entry(wall, ft, c, 0.803, office ? 592 : 0, 3.351, office);
    } else {
      if (i != 1 || p.no % 2 == 0) {
        sash(wall, ft, a, b, z, floor, c, 0.874, 1.37, 3.054, p.kind == Doctors ? 0 : 0.095, p.no + i, true, 0.812);
        if (p.kind == Doctors) {
          leadedGlass(wall, c, 0.874, 3.054);
        }
      } else {
        wall.flat(a, b, 0, z, floor, duplicate(ft.brick));
      }
    }
    if (oriel) {
      wall.flat(a, b, 0, floor, p.plate, duplicate(ft.brick));
      let bay = wall.move(c - 1.054, 0.541);
      sash(bay, ft, 0, 2.108, floor + 0.21, p.plate - 0.41, 1.054, 1.411, floor + 0.612, p.plate - 0.743, 0, p.no - 2);
      for (let x of [c - 1.054, c + 1.054]) {
        wall.slab(x - 0.043, x + 0.043, -0.021, 0.568, floor + 0.21, p.plate - 0.406, new M(f.trim));
      }
      wall.slab(c - 1.124, c + 1.124, -0.01, 0.622, p.plate - 0.471, p.plate - 0.36, new M(f.roof));
      wall.slab(c - 1.124, c + 1.124, -0.01, 0.61, floor + 0.099, floor + 0.248, new M(f.sash));
      for (let x of [c - 0.733, c + 0.733]) {
        bracket(wall, x, 0.028, floor + 0.105, 1.06, f.trim, true);
      }
    } else {
      sash(
        wall,
        ft,
        a,
        b,
        floor,
        p.plate,
        c,
        0.888,
        floor + 0.662,
        p.plate - 0.741,
        p.kind == Doctors ? 0 : 0.095,
        p.no + i + 8,
        false,
      );
      if (p.kind == Doctors) {
        leadedGlass(wall, c, 0.888, p.plate - 0.741);
      }
    }
  }
  stringCourse(wall, 0, width, floor, p, ft, false);
  if (p.no == 87 && !side) {
    downspout(wall, 0.23, p.plate - 0.17, 0.191, ft);
  } else {
    downspout(wall, side ? 0.18 : width - 0.175, p.plate - 0.17, 0.191, ft);
  }
}

export function rearWing(p,w,f) {
  rearElevation(p,w,f);
}

export function housesEntrance(p, f, w, t, z, floor) {
  let left = t.centre < p.a();
  let a = left ? 0 : p.b(),
    b = left ? p.a() : p.width(),
    c = t.centre;
  let jamb = 0.509,
    head = t.level + 2.528;
  brickwork(w, a, c - jamb, z, floor, duplicate(f.brick), p.no <= 84 || p.no == 592);
  brickwork(w, c + jamb, b, z, floor, duplicate(f.brick), p.no <= 84 || p.no == 592);
  w.flat(c - jamb, c + jamb, 0, z, t.level, duplicate(f.brick));
  w.flat(c - jamb, c + jamb, 0, head, floor, duplicate(f.brick));
  entry(w, f, c, t.level, p.no, head, p.no == 74 || p.no == 592);
  if (p.kind == Clements && !p.porch) {
    voussoirs(w, c, head - 0.006, 0.569, 0.106, 0.122, 0xbf9b72, 11);
  }
  sash(
    w,
    f,
    a,
    b,
    floor,
    p.plate,
    c,
    Math.min(1.128, (b - a) * 0.598),
    floor + 0.652,
    p.plate - 0.679,
    p.kind == PaintedPair || p.kind == Doctors ? 0 : 0.114,
    p.no + 12,
    !p.simple(),
  );
  stringCourse(w, a, b, floor, p, f, p.kind == McBean);
  let l = left ? p.b() : 0,
    r = left ? p.width() : p.a();
  if (r - l > 0.004) {
    w.flat(l, r, 0, z, p.plate, duplicate(f.brick));
    stringCourse(w, l, r, floor, p, f, p.kind == McBean);
    if (r - l > 0.187 && p.kind != Doctors) {
      downspout(w, l + (r - l) * 0.512, p.plate - 0.137, 0.26, f);
    }
  }
}

export function house(p) {
  let w = p.facing();
  let f = palette(p);
  let t = new Porch(p);
  group((p.simple() ? 'Robert / ' : p.kind == Doctors ? 'Spadina / ' : 'Willcocks / ') + String(p.no));
  let z = Math.min(0.786, t.level - 0.016),
    floor = p.plate * 0.335 + 1.395;
  floor = clamp(floor, 3.572, 4.125);
  plinth(w, 0, p.width(), z, false, p.no, p.simple());
  rearWing(p, w, f);
  flank(p, w, f, 0, z, floor);
  flank(p, w, f, 1, z, floor);
  if (p.kind == OLeary) {
    oleary(p, f, w, t, z, floor);
  } else {
    housesEntrance(p, f, w, t, z, floor);
    bay(p, f, w, z, floor);
  }
  if (p.kind == Doctors) {
    officePorch(p, f);
  }
  w.obstacle(p.a() + 0.104, p.b() - 0.104, 0, p.bayOut);
  makePorch(p, w, t, f);
  mainRoof(p, w, f);
  crossGable(p, f, w);
}
