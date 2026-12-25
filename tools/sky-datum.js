import fs from 'node:fs';

// PolygonZ heights in the regional skyline refer to sea level. The local
// campus survey already contains top elevations in game metres. Join by
// civic object ID at build time, keeping raw regional heights unmodified.
export function alignRoofs(survey) {
  const tops = new Map();
  function note(id, z) {
    if (id > 0 && z > 0) tops.set(id, Math.max(tops.get(id) ?? 0, Math.round(z * 10)));
  }
  for (const line of fs.readFileSync('assets/Campus/context.txt', 'utf8').trim().split('\n')) {
    const [id, z] = line.split(/\s+/, 2);
    note(+id, +z);
  }
  for (const f of JSON.parse(fs.readFileSync('assets/Campus/survey/facades.json', 'utf8'))) note(f[8], f[5]);
  let matched = 0,
    changed = 0,
    largest = 0;
  const { ground, rows } = survey.Campus;
  for (const row of rows) {
    const z = tops.get(row[0]);
    if (!z) continue;
    matched++;
    const delta = Math.abs(row[1] + row[2] - ground - z);
    if (delta > 0) changed++;
    largest = Math.max(largest, delta);
    row[2] = ground + z - row[1];
  }
  return { matched, changed, largestMetres: largest / 10 };
}
