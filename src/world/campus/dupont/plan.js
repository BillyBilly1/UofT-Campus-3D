// The two GLASS headhouses, not the subway platforms, occupy the sidewalk.
// The two station sites face one another across Dupont. The west end of
// the NW vault stops against 282 Dupont. Survey and sources in docs.
import { lots } from './lots.js';
const rect = (a, b, c, d) => [
  [a, b],
  [c, b],
  [c, d],
  [a, d],
];
export const portals = [
  { x: 101.66, y: 1592.56, sign: 1, left: -6.22 },
  { x: 145.92, y: 1560.94, sign: -1, left: -5.03 },
];
function archPlan({ x, y, sign, left }) {
  const right = 5.96,
    points = [];
  for (let k = 0; k <= 8; k++) {
    const a = Math.PI * (k / 8 - 0.5);
    points.push([right + 2.24 * Math.cos(a), 2.24 * Math.sin(a)]);
  }
  if (sign === 1) points.push([left, 2.24], [left, -2.24]);
  else
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI * (k / 8 + 0.5);
      points.push([left + 2.24 * Math.cos(a), 2.24 * Math.sin(a)]);
    }
  return points.map(([u, v]) => [x + sign * u, y + sign * v]);
}
export const lift = rect(133.7, 1553.8, 137.55, 1557.8);
export const yard = [
  [95.46, 1603.89],
  [105.63, 1603.89],
  [111.51, 1609.77],
  [111.51, 1622.91],
  [95.46, 1622.91],
];
export const hydro = [
  [137.3, 1658.8],
  [158.6, 1658.8],
  [158.6, 1680.9],
  [137.3, 1680.9],
];
// Principal masses only. Roof components of the Walmer/Spadina compound
// overhang the rear alleys. Block the houses, not the public paths.
export const terraces = [
  rect(38.9, 1718.14, 55.4, 1736.5),
  [
    [38.9, 1736.7],
    [55.4, 1736.7],
    [55.4, 1746],
    [61.45, 1746],
    [61.45, 1756.4],
    [42.9, 1756.4],
    [42.9, 1746],
    [38.9, 1746],
  ],
  rect(43.7, 1756.5, 61.45, 1770.4),
  rect(76.5, 1733.6, 100.24, 1751.9),
  rect(76.5, 1752.05, 100.24, 1771.1),
];
export const embankments = [rect(-204, 1625, 113.58, 1658.2), rect(135.04, 1625, 368, 1658.2)];
export const median = rect(124.03, 1626.04, 124.64, 1657.79);
// Facets that project beyond the measured wall are also used by the
// collision layer, so a porch cannot be walked through on the diagonal.
export const facades = {
  359820: { 8: 'd', 10: 'ts', 14: 'st', 16: 'd' },
  357611: { 2: 'ts', 4: 'sdpb' },
  357603: { 7: 'b', 9: 'pp', 11: 't' },
  357644: { 16: 'as', 18: 'd', 0: 'pt' },
  359821: { 7: 'tp', 9: 'd', 11: 'b' },
  357700: { 11: 'sppt', 1: 'ss' },
  357727: { 5: 'a', 7: 'sdspb', 8: 'sss' },
  357072: { 1: 'sp', 3: 't', 5: 'd' },
  357056: { 0: 'ts', 10: 'sa', 12: 'dd' },
  357101: { 9: 'pstdp' },
  359817: { 0: 'b', 2: 'ppas' },
  357109: { 1: 'pd', 11: 'btp' },
  357194: { 5: 't', 7: 'dd', 9: 'b' },
  358474: { 4: 'd', 6: 'sa', 8: 'd', 3: 'ss' },
  356330: { 0: 'std', 14: 'p' },
  356326: { 1: 'st', 3: 'd', 15: 'd' },
  357783: { 1: 'sd', 3: 't' },
  357737: { 2: 'pssb' },
  357805: { 0: 's', 1: 'p', 11: 's' },
  357954: { 0: 'b', 11: 'p' },
  357903: { 0: 'a', 2: 't', 4: 'p' },
  357876: { 0: 't', 2: 'ds' },
  357970: { 0: 'bps' },
  359822: { 0: 'stp' },
  357724: { 1: 't', 11: 'bs', 13: 'dd' },
  357718: { 7: 'a', 9: 'pp', 11: 't', 6: 'sas' },
  357151: { 5: 'd', 7: 'bat' },
  357349: { 5: 'td', 8: 's' },
  357168: { 1: 't', 9: 'b', 11: 'dsp' },
  357398: { 8: 'pst' },
  357399: { 5: 'tp' },
  357125: { 0: 'ts', 12: 'a', 14: 'pp' },
  357207: { 10: 't', 12: 'dpb', 14: 'a' },
  357118: { 9: 'b', 11: 'dpss', 12: 'tsa' },
  359818: { 7: 'b', 9: 'dd', 11: 't' },
};
export const stepDepth = (deep, short) => (deep && !short ? 0.908 : 0.416);
function stepRings() {
  const rings = [];
  for (const [id, faces] of Object.entries(facades)) {
    // The Madison inventory fronts use geometry blocks at their surveyed
    // stairs and bays, rather than the older porch polygons.
    if ([357151, 357349, 357168, 357398, 357399, 357125, 357207, 357118].includes(+id)) continue;
    const ring = lots[id][1],
      short = [356326, 356330, 358474].includes(Number(id));
    for (const [i, code] of Object.entries(faces)) {
      const [x, y] = ring[i],
        [u, v] = ring[(+i + 1) % ring.length];
      const w = Math.hypot(u - x, v - y),
        dx = (u - x) / w,
        dy = (v - y) / w;
      const local = (s, d) => [x + s * dx + d * dy, y + s * dy - d * dx];
      for (let j = 0; j < code.length; j++) {
        const c = code[j],
          pitch = w / code.length,
          mid = (j + 0.5) * pitch;
        if (+id === 357954 && +i === 0) {
          // 169 Walmer: retain only the exposed polygon of the bay. The
          // upper bay spans the re-entrant corner, but the solid house and
          // the veranda already occupy its north cheek at ground level.
          // Exact intersections of the bay with the porch's south end.
          rings.push([
            ring[0],
            ring[12],
            [43.611514674214284, 1495.2389871100893],
            [43.144586519773675, 1495.2469348233565],
            local(1.257, 1.897),
            local(w, 1.178),
            local(w, 0),
          ]);
          continue;
        }
        const bay = c === 'b' && pitch > 2.112;
        if (!bay && c !== 'p' && c !== 'd') continue;
        const r = bay ? Math.min(pitch * 0.414, 1.606) : Math.min(pitch * 0.454, 1.064);
        const d =
          +id === 357644 && +i === 0
            ? 0.369
            : bay
              ? short
                ? 0.416
                : 0.761
              : stepDepth(c === 'p', short) + 0.263 * (short ? 3 : 4);
        if (+id === 357954 || +id === 359822) {
          const depth = +id === 357954 ? 0.889 : 1.012;
          rings.push([
            local(0.063, 0),
            local(0.063, depth),
            local(mid - r, depth),
            local(mid - r, d),
            local(mid + r, d),
            local(mid + r, depth),
            local(w - 0.089, depth),
            local(w - 0.089, 0),
          ]);
        } else rings.push([local(mid - r, 0), local(mid - r, d), local(mid + r, d), local(mid + r, 0)]);
      }
    }
  }
  return rings;
}
export const dupontRings = [
  ...Object.entries(lots)
    .filter(([id]) => id !== '358893' && id !== '358895')
    .map(([, row]) => row[1]),
  ...portals.map(archPlan),
  lift,
  yard,
  hydro,
  ...terraces,
  ...embankments,
  median,
  ...stepRings(),
  rect(111.23, 1590.51, 111.55, 1594.72),
  rect(111.53, 1591.91, 112.1, 1593.81),
  rect(96.38, 1597.99, 102.31, 1600.54),
  rect(140.02, 1696.45, 151.52, 1697.24),
];
