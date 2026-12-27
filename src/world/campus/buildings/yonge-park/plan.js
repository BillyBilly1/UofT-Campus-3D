// Consolidated ground footprints. The 3D Massing records split each property
// at every change in roof elevation, even where the base is continuous.
export const eaton = [
  [1473, -477.3],
  [1514, -477.3],
  [1514.16, -566.81],
  [1553.21, -566.2],
  [1550.79, -413.81],
  [1472.94, -413.81],
];
export const aura = [
  [1461, -656.3],
  [1550.3, -658.19],
  [1556, -652.46],
  [1555.2, -606.24],
  [1552.21, -606.24],
  [1554.46, -594.51],
  [1461, -594.1],
];
export const rings = [eaton, aura];
export const stops = [
  ['学院公园与卡卢厅', 'College Park and The Carlu', 1574.12, -400.13, -2.45, 0.39],
  ['学院公园公寓', 'College Park Apartments', 1561.35, -517.91, 3.125, 0.14],
  ['奥拉大厦与宜家', 'Aura at College Park and IKEA', 1582.13, -671.12, 2.618, 0.411],
];
export function level() {
  return null;
}

// © OpenStreetMap contributors, way 27778414. Short service court to Walton.
export const chelseaBase = [
  [1467.19, -763.63],
  [1494.86, -764.09],
  [1495.07, -751.15],
  [1521.88, -724.41],
  [1521.81, -707],
  [1532.34, -706.84],
  [1532.27, -684.24],
  [1524.9, -684.27],
  [1524.92, -683.18],
  [1425.75, -683.29],
  [1425.59, -707.97],
  [1436.61, -708.03],
  [1437.64, -746.31],
  [1465.68, -746.25],
  [1465.8, -758.7],
  [1467.23, -758.72],
];
rings.push(chelseaBase);

// 420 Yonge. The pavilion is the fourth building; everything after it
// describes the footprints of the fixed park furniture.
import { pavilion, seats, treeSites } from './court.js';
rings.push(pavilion);
for (const [x,y,a] of seats) {
  const c=Math.cos(a),s=Math.sin(a);
  rings.push([[-1,-.27],[1,-.27],[1,.27],[-1,.27]].map(([u,v])=>[x+c*u-s*v,y+s*u+c*v]));
}
for (const [x,y] of treeSites) rings.push([[x-.13,y-.13],[x+.13,y-.13],[x+.13,y+.13],[x-.13,y+.13]]);
