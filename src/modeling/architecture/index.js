import { Model } from '../primitives/index.js';
function arch(w, h, pointed = false) {
  const pts = [
      [-w / 2, 0],
      [w / 2, 0],
    ],
    spring = h - (pointed ? w * 0.88 : w / 2);
  if (spring < 0) throw Error('Arch height is too small');
  for (let i = 0; i <= 40; i++) {
    const t = (Math.PI * i) / 40,
      x = Math.cos(t);
    pts.push([
      (x * w) / 2,
      spring + (h - spring) * (pointed ? Math.sqrt(Math.max(0, 1 - Math.abs(x) * 0.72 - x * x * 0.28)) : Math.sin(t)),
    ]);
  }
  return pts;
}
export class Building extends Model {
  wall(o = {}) {
    const { width: w = 6, height: h = 3, depth: d = 0.3, openings = [], collision = false } = o,
      b = this.local(o);
    const holes = (open) =>
      open.map(({ x = 0, sill = 0, width, height, style }) => {
        const points =
          style === 'arch' || style === 'gothic'
            ? arch(width, height, style === 'gothic')
            : [
                [-width / 2, 0],
                [width / 2, 0],
                [width / 2, height],
                [-width / 2, height],
              ];
        return points.map(([u, v]) => [u + x, v + sill]);
      });
    // Openings at grade are cut into the outer contour, avoiding coincident edges.
    const ground = openings.filter((r) => !r.sill).sort((a, b) => (a.x ?? 0) - (b.x ?? 0));
    let outer = [[-w / 2, 0]];
    for (let ring of holes(ground)) outer.push(ring[0], ...ring.slice(2).reverse(), ring[1]);
    outer.push([w / 2, 0], [w / 2, h], [-w / 2, h]);
    b.extrude({ points: outer, holes: holes(openings.filter((r) => r.sill)), depth: d, rotation: [90, 0, 0] });
    if (collision) {
      let edge = -w / 2;
      for (const { x = 0, width } of [...ground, { x: w / 2, width: 0 }]) {
        let right = x - width / 2;
        if (right > edge) b.collision({ position: [(edge + right) / 2, 0, 0], width: right - edge, depth: d });
        edge = x + width / 2;
      }
    }
    return b;
  }
  floor(o = {}) {
    return this.box({ width: 8, depth: 8, height: 0.22, material: 'concrete', ...o });
  }
  window(o = {}) {
    const {
      width: w = 1.45,
      height: h = 2.3,
      frame: t = 0.078,
      depth: d = 0.15,
      style = 'sash',
      glass = 'upperGlass',
      trim = 'steel',
      panes = 2,
    } = o;
    const b = this.local(o),
      curve = ['gothic', 'arch'].includes(style);
    const profile = (w, h) =>
      curve
        ? arch(w, h, style === 'gothic')
        : [
            [-w / 2, 0],
            [w / 2, 0],
            [w / 2, h],
            [-w / 2, h],
          ];
    const inner = profile(w - 2 * t, h - 2 * t).map(([x, z]) => [x, z + t]);
    b.extrude({ points: profile(w, h), holes: [inner], depth: d, rotation: [90, 0, 0], material: trim });
    b.extrude({ points: inner, depth: 0.012, rotation: [90, 0, 0], material: glass });
    for (let i = 1; i < panes; i++) {
      const x = (i / panes - 0.5) * w,
        head = curve
          ? Math.max(...inner.filter(([u]) => Math.abs(u - x) < 0.05 * w).map((p) => p[1]), h - w * 0.88)
          : h;
      b.box({ position: [x, -0.022, head / 2], width: t * 0.64, depth: d * 0.72, height: head, material: trim });
    }
    if (style !== 'fixed')
      b.box({ position: [0, -0.018, h * 0.44], width: w, depth: d * 0.76, height: t * 0.65, material: trim });
    b.box({ position: [0, -d * 0.22, 0], width: w + 0.14, depth: d + 0.14, height: 0.1, material: trim });
    return b;
  }
  windowArray(o = {}) {
    const { columns = 4, rows = 2, spacing = 3, rowHeight = 3.6, sill = 0.9 } = o,
      g = this.local(o);
    for (let row = 0; row < rows; row++)
      for (let i = 0; i < columns; i++)
        g.window({
          ...o,
          rotation: 0,
          scale: 1,
          position: [(i - (columns - 1) / 2) * spacing, 0, sill + row * rowHeight],
        });
    return g;
  }
  facade(o = {}) {
    const { width = 15, height = 8, columns = 4, rows = 2, depth = 0.3, sill = 0.8, window = {} } = o;
    const b = this.local(o),
      opening = { width: 1.6, height: 2.3, ...window },
      spacing = width / columns,
      rowHeight = height / rows;
    const openings = Array.from({ length: columns * rows }, (_, i) => ({
      ...opening,
      x: ((i % columns) - (columns - 1) / 2) * spacing,
      sill: sill + Math.floor(i / columns) * rowHeight,
    }));
    b.wall({ width, height, depth, openings, collision: o.collision });
    b.windowArray({ ...opening, rows, columns, spacing, rowHeight, sill, position: [0, -depth * 0.36, 0] });
    return b;
  }
  curtainWall(o = {}) {
    const { width = 12, height = 9, columns = 6, rows = 3 } = o;
    return this.windowArray({
      ...o,
      width: width / columns,
      height: height / rows,
      spacing: width / columns,
      rowHeight: height / rows,
      sill: 0,
      frame: 0.043,
      trim: 'steel',
      panes: 1,
      style: 'fixed',
      glass: 'glass',
    });
  }
  door(o = {}) {
    const { width: w = 1.25, height: h = 2.4, leaves = 1, paint = 'wood' } = o,
      b = this.local(o);
    for (let i = 0; i < leaves; i++) {
      const x = ((i + 0.5) * w) / leaves - w / 2;
      b.box({ position: [x, 0, h / 2], width: w / leaves - 0.016, height: h, depth: 0.11, material: paint });
      b.box({
        position: [x + ((i % 2 ? -0.34 : 0.34) * w) / leaves, -0.076, 1.08],
        width: 0.04,
        height: 0.32,
        depth: 0.07,
        material: 'brass',
      });
    }
    return b;
  }
  archEntrance(o = {}) {
    const { width: w = 3, height: h = 4, depth = 0.8, trim = 0.32, style = 'arch' } = o;
    const b = this.local(o);
    b.wall({
      width: w + 2 * trim,
      height: h + trim,
      depth,
      openings: [{ width: w, height: h, style }],
      collision: o.collision,
    });
    for (let s of [-1, 1])
      b.box({ width: trim + 0.12, height: 0.28, depth: depth + 0.17, position: [(s * (w + trim)) / 2, 0, 0.14] });
    return b;
  }
  column(o = {}) {
    const { height: h = 3.6, radius: r = 0.26 } = o;
    return this.lathe({
      ...o,
      profile:
        o.profile ??
        [
          [0, 0],
          [1.5, 0],
          [1.5, 0.049],
          [1.15, 0.055],
          [1.18, 0.078],
          [1, 0.1],
          [0.88, 0.89],
          [1.12, 0.91],
          [1, 0.925],
          [1.5, 0.964],
          [1.5, 1],
          [0, 1],
        ].map(([u, v]) => [u * r, v * h]),
    });
  }
  arcade(o = {}) {
    const { count = 4, width = 3, trim = 0.25 } = o,
      b = this.local(o);
    b.repeat({ count, step: [width + 2 * trim, 0, 0] }, (c) =>
      c.archEntrance({ ...o, rotation: 0, scale: 1, position: [0, 0, 0], width, trim }),
    );
    return b;
  }
  stairs(o = {}) {
    const { steps = 6, rise = 0.16, run = 0.3, width = 2 } = o,
      b = this.local(o);
    b.repeat({ count: steps, step: [0, run, 0] }, (c, i) =>
      c.box({ position: [0, 0, (rise * (i + 1)) / 2], width, height: rise * (i + 1), depth: run }),
    );
    return b;
  }
  railing(o = {}) {
    const { width = 5, height = 1, posts = 10, rise = 0 } = o,
      g = this.local(o);
    g.repeat({ count: posts + 1, step: [width / posts, 0, rise / posts] }, (c) =>
      c.cylinder({ radius: 0.024, height, position: [0, 0, height / 2] }),
    );
    g.sweep({
      path: [
        [0, 0, height],
        [width, 0, height + rise],
      ],
      radius: 0.047,
    });
    return g;
  }
  dome(o = {}) {
    const { radius = 3, height = radius } = o;
    return this.lathe({
      ...o,
      profile: Array.from({ length: 33 }, (_, i) => [
        radius * Math.cos((i * Math.PI) / 64),
        height * Math.sin((i * Math.PI) / 64),
      ]),
    });
  }
  spire(o = {}) {
    return this.cone({ radius: 1, segments: 8, height: 5, material: 'copper', ...o });
  }
  roof(o = {}) {
    const { width = 8, depth = 6, height: h = 2, hip = 0 } = o;
    const w = width / 2,
      d = depth / 2,
      t = Math.min(d, hip);
    return this.custom({
      material: 'slate',
      ...o,
      vertices: [
        [-w, -d, 0],
        [w, -d, 0],
        [w, d, 0],
        [-w, d, 0],
        [0, t - d, h],
        [0, d - t, h],
      ],
      faces: [
        [0, 1, 4],
        [1, 2, 5],
        [1, 5, 4],
        [2, 3, 5],
        [3, 0, 4],
        [3, 4, 5],
        [1, 0, 3],
        [1, 3, 2],
      ],
    });
  }
}
