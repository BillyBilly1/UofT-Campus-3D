import { edgeLots } from '../world/campus/spadina-north/edge-plan.js';
// Resolve civic and shop searches to public viewpoints, keeping the
// angle, landing and room checks identical to a normal map visit.
import { northStops, southStops } from '../simulation/spadina.js';
import { parcels } from '../world/campus/spadina-north/plan.js';
import { lots } from '../world/chinatown/spadina-south/plan.js';
import { fronts } from '../world/chinatown/spadina-south/frontages.js';

function aliases(stops) {
  const words = stops.map((q) => new Set([q[6] || '']));
  function add([x, y], names) {
    let best = Infinity,
      idx;
    for (const [i, [, , a, b]] of stops.entries()) {
      const d = (x - a) ** 2 + (y - b) ** 2;
      if (d < best) {
        best = d;
        idx = i;
      }
    }
    for (const name of names) if (name) words[idx].add(name);
  }
  function table(base) {
    return Object.fromEntries(words.map((row, i) => [base + i + 1, [...row].join(' ')]));
  }
  return { add, table };
}
export function northNames(base) {
  const { add, table } = aliases(northStops);
  for (const [, , name, ring] of [...parcels, ...edgeLots.map(([id, h, n, , ring]) => [id, h, n, ring])]) {
    const centre = ring.reduce(([a, b], [x, y]) => [a + x / ring.length, b + y / ring.length], [0, 0]);
    add(centre, [name]);
  }
  add([110, 1590], ['292 Dupont Shoppers Drug Mart', '282 Dupont Modern Laundry', '284 Dupont Krispy Kreme']);
  add(
    [138, 1564],
    ['272 Dupont D&D Express Mart', 'XC Art Restoration', 'The Backyard Smokehouse', 'Wey Cup', 'Casa Mezcal'],
  );
  add([103, 750], ['Toronto Public Library Spadina Road Library 多伦多图书馆']);
  return table(base);
}
export function southNames(base) {
  const { add, table } = aliases(southStops);
  add(
    [-102, -253],
    ['Atkinson Housing Co-op 合作住宅', 'Paul Lane Gardens', 'Napanee Court', 'Cameron basketball courts'],
  );
  add([-24.06,-462.33],['Mina Design & Alteration 改衣店','Tattoo 纹身店']);
  for (const [face, units] of Object.entries(fronts)) {
    const [id, k] = face.split('/').map(Number);
    const ring = lots.find((q) => q[0] === id)[3];
    const a = ring[k],
      b = ring[(k + 1) % ring.length];
    let start = 0;
    for (const [end, no, title, line] of units) {
      const f = (end + start) / 2;
      const location = a.map((q, i) => q + f * (b[i] - q));
      const street = parseInt(no, 10) >= 340 ? 'Queen Street West' : 'Spadina Avenue';
      add(location, [no + ' ' + street, title, line]);
      start = end;
    }
  }
  return table(base);
}
