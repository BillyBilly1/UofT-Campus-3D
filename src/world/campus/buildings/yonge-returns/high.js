// Street windows, slab ends, curtain tracks and setbacks. The primary
// masses are the city's stepped height samples, not an extruded OSM outline.
import {
  v,
  X,
  Y,
  Z,
  B,
  M,
  face,
  panel,
  pane,
  door,
  canopy,
  glazing,
  lead,
  bronze,
  slate,
  iron,
  zinc,
  ash,
  ice,
  sea,
  stone,
  linen,
  cream,
  chalk,
  ironstone,
} from '../axis-north/fabric.js';
const aqua = new M(0x667e80, 0.462),
  smoke = new M(0x44535e, 0.47),
  frost = new M(0x9cb1af, 0.462);
const walls = [0x525150, 0x454c50, 0x353e45, 0x635846, 0x3e4549, 0x514648].map(
  (c, i) => new M(c, 0.37913 + i * 0.000054),
);
function deck(l, r, z, d, tint, cap) {
  // Structural slab, underside, continuous cap and individual glass panels.
  face(v(l, -d, z), X.scale(r - l), Y.scale(d), ash);
  face(v(l, -d, z - 0.18), Y.scale(d), X.scale(r - l), lead);
  panel(l, r, -d, z - 0.18, z, cap);
  panel(l, r, -d + 0.038, z, z + 0.99, tint);
  panel(l, r, -d + 0.022, z + 0.99, z + 1.05, iron);
  for (const x of [l, r]) {
    face(v(x, -d, z - 0.18), Y.scale(d), Z.scale(0.18), cap);
    face(v(x, -d, z), Y.scale(d), Z.scale(1.04), tint);
  }
  for (let x = l; x < r; x += 1.68) panel(x, x + 0.034, -d + 0.024, z, z + 0.99, zinc);
}
export function high(w, site, sill, front, index) {
  const { h, oid, name, kind, levels, mat } = site;
  const casa = kind === 'wrap' || name.startsWith('Casa '),
    hotel = name === 'Four Seasons',
    drew = name.includes('George Drew'),
    maples = name.includes('Maples') || name.includes('Carlton Court'),
    institute = /Institute|Management|Corus|Toronto Hydro|School/.test(name);
  const concreteFrame = kind === 'flats' && !institute && !casa && mat !== 'glass';
  const offices = kind === 'office' || institute;
  const sheet =
    site.paint ||
    (drew
      ? stone
      : maples
        ? cream
        : concreteFrame
          ? site.wall
          : hotel
            ? frost
            : casa
              ? ice
              : [aqua, smoke, ironstone, frost][oid % 4]);
  const trim = hotel ? pewter : offices ? zinc : concreteFrame ? iron : slate;
  const chaz = name === 'Chaz' && h > 100;
  const n = chaz ? 47 : levels || Math.max(1, Math.round((h - 1.26) / (offices ? 3.65 : 3.01)));
  const lobby = n <= 1 ? h - 0.24 : Math.min(5.6, 1.31 + h / n),
    step = (h - lobby - 0.22) / Math.max(1, n - 1);
  const bays = Math.max(1, Math.round(w / (offices ? 2.92 : maples ? 3.85 : concreteFrame ? 3.39 : 3.62))),
    width = w / bays;
  const mullion = offices ? 0.089 : concreteFrame ? 0.195 : 0.072;
  const bay = Math.floor((bays - 1) * 0.5);
  if (sill >= lobby) panel(0, w, 0.026, -2, lobby + step * Math.floor((sill - lobby) / step), sheet);
  if (sill < lobby) {
    panel(0, w, 0, -2, 0.31, ironstone);
    for (let i = 0; i < bays; i++) {
      const l = width * i,
        r = l + width;
      if (front && i === bay && width > 1.93 && lobby > 2.96) {
        const x = (l + r) * 0.5;
        B(l, 0.065, 0.235, r, 2.8, 0.295, stone);
        B(l, 0.1, lobby - 0.42, r, 2.8, lobby - 0.26, cream);
        for (const u of [l, r]) B(u - 0.086, -0.105, 0.21, u + 0.086, 2.83, lobby, ironstone);
        panel(l, r, 2.71, 0.28, lobby - 0.32, walls[3]);
        B(x - 0.59, 1.68, 0.29, x + 0.59, 2.16, 1.25, bronze);
        door(x, 0.32, 0.296, width - 0.23, 2.46, trim);
        panel(l, r, 0.32, 2.76, lobby - 0.32, glazing());
        canopy(Math.max(0.02, l - 0.7), Math.min(w, r + 0.7), 0.04, 2.99, 1.58, trim);
      } else pane(l + 0.1, r - 0.1, 0.31, lobby - 0.25, 2, trim, 0, i, 1.65);
      panel(l, l + 0.1, 0, 0.22, lobby - 0.25, sheet);
      panel(r - 0.1, r, 0, 0.22, lobby - 0.25, sheet);
    }
    B(0, -0.09, lobby - 0.25, w, 0.06, lobby, sheet);
  }

  if (n > 1) {
    const first = Math.max(0, Math.floor((sill - lobby) / step));
    const low = lobby + step * first;
    for (let i = 0; i <= bays; i++) {
      const x = i * width,
        a = Math.max(0, x - mullion),
        b = Math.min(w, x + mullion);
      if (drew || hotel || (concreteFrame && i % 3 === 1))
        B(a, -(drew ? 0.37 : hotel ? 0.15 : 0.12), low, b, 0.22, h - 0.21, sheet);
      else panel(a, b, 0, low, h - 0.21, trim);
    }
    for (let f = first; f < n - 1; f++) {
      const z = lobby + step * f,
        t = z + step;
      const bot = z + (maples ? 0.73 : concreteFrame ? 0.62 : hotel ? 0.18 : 0.35),
        top = t - (offices ? 0.51 : concreteFrame ? 0.38 : 0.29);
      panel(0, w, 0.016, z, bot, sheet);
      panel(0, w, 0.016, top, t, sheet);
      face(v(0.02, 0.015, bot), X.scale(w - 0.04), Y.scale(1.51), ash);
      face(v(0.02, 0.015, top), Y.scale(1.51), X.scale(w - 0.04), lead);
      for (let i = 0; i < bays; i++) {
        const l = i * width + mullion,
          r = (i + 1) * width - mullion,
          a = (i * 23 + f * 19 + oid + index) % 41;
        panel(l, r, 1.49, bot, top, walls[a % 6]);
        panel(l, r, 0.162, bot, top, glazing(-7));
        for (const x of [l, r]) face(v(x, 0.01, bot), Y.scale(1.51), Z.scale(top - bot), ironstone);
        const x = l + (r - l) * (offices ? 0.5 : i % 2 ? 0.64 : 0.36);
        panel(x - 0.031, x + 0.031, 0.096, bot, top, trim);
        if (a % 4 === 0)
          panel(l + 0.016, r - 0.02, 0.392, top - (top - bot) * (0.19 + 0.078 * (a % 9)), top, linen);
        if (offices || maples) panel(l, r, 0.089, top - 0.49, top - 0.437, trim);
        if (
          !(chaz && (f === 34 || f === 35 || f === 36)) &&
          !offices &&
          !casa &&
          w > 5.1 &&
          ((maples && i % 3 === 2) || (concreteFrame && i % 4 === 0) || (!concreteFrame && i % 5 < 2))
        ) {
          deck(
            l,
            r,
            z,
            maples ? 1.38 : concreteFrame ? 0.96 : 1.19,
            concreteFrame ? stone : sea,
            maples ? cream : chalk,
          );
        }
      }
      if (casa) deck(0, w, z, 1.53, sea, chalk);
      else if (hotel || (!offices && !concreteFrame && f % 3 === 2))
        B(0, -0.112, z, w, 0.02, z + 0.098, hotel ? pewter : chalk);
      else if (drew) B(0, -0.16, top + 0.08, w, 0.02, top + 0.29, smoke);
    }
  }
  panel(0, w, 0, h - 0.22, h, sheet);
}
const pewter = new M(0xa5a5a0, 0.41);
