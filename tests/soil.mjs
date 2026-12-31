import { prepare } from '../tools/source.js';
import { generateCity } from '../src/world/campus/core/district.js';
import { rootSamples } from '../src/world/campus/landscape/root-contact.js';
import { writeFileSync } from 'node:fs';
prepare('Campus');
const mesh = generateCity();
console.log(mesh.roots);
console.time('Root support');
const samples = rootSamples(mesh);
console.timeEnd('Root support');
let total = {};
const sites = samples.map(({ centre: q, rim, r, tree }) => {
  const same = rim.filter((e) => Math.abs(e.floor - q.floor) < 0.021);
  const diff = q.z - q.floor;
  const kind = !Number.isFinite(diff)
    ? 'no ground'
    : q.over != null
      ? 'occupied'
      : Math.abs(diff) > 0.08
        ? 'offset'
        : q.tag === 0.0217
          ? 'soil'
          : q.layer
            ? 'layer'
            : q.tag;
  total[kind] = (total[kind] ?? 0) + 1;
  return { ...q, r, model: tree.model, seating: tree.base?.model, kind, same: same.length, diff };
});
console.log(sites.length, total);
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(sites, null, 1));
