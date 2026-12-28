// Civic lots used by the Bloor landmarks. Keep the raw survey (including
// courtyards and walk lines) intact. The old roof stream has no object IDs.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';

// Leave the central approach to the old hall open. Group the original
// street trees along the two sides of the forecourt, outside the doorways.
export const bloorTrees = new Map([
  [735, [732.84, 603.01]],
  [737, [733.842, 609.535]], // clear the glazed return of the 273 vestibule
  [739, [731.2, 610.24]],
  [743, [727.7, 613.16]],
  [746, [730.85, 616]],
  [752, [763.258, 609.431]], // north of the Castle Memorial stair and court
  [754, [764.25, 612.58]],
  [758, [766.22, 618.8]],
]);

export function bloorLot(id) {
  return id === 138497 || (id >= 138556 && id <= 138562) || (id >= 139739 && id <= 139777);
}

export function bloorRoofs(replaced = bloorLot) {
  const { lots } = JSON.parse(gunzipSync(fs.readFileSync('assets/Campus/lots.json.gz')));
  const cm = (n) => Math.round(n * 100);
  const key = (x, y) => cm(x) + ',' + cm(y);
  const byHeight = new Map();
  for (const [id, h, points] of lots) {
    if (!replaced(id)) continue;
    const level = cm(h);
    if (!byHeight.has(level)) byHeight.set(level, []);
    byHeight.get(level).push(new Set(points.map(([x, y]) => key(x, y))));
  }
  // A few collinear points disappear when the survey is triangulated.
  return (h, ring) => byHeight.get(cm(h))?.some((set) => ring.every(([x, y]) => set.has(key(x, y)))) ?? false;
}
