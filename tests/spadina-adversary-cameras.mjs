import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { inventory, inside, round } from './spadina-adversary-sites.mjs';
const bridge = process.argv.includes('--link');
const out = process.env.EVIDENCE || (bridge ? 'qa/spadina-adversary/link' : 'qa/spadina-adversary/survey');
let link;
if (bridge) {
  const { sites, roofStarts } = await import('../src/world/campus/spadina-link/survey.js');
  const { baysByWall: bays, linkEntries } = await import('../src/world/campus/spadina-link/plan.js');
  const { linkRoads: roads } = await import('../src/simulation/spadina-corridor.js');
  link = { sites, roofStarts, bays, roads, linkEntries };
}
mkdirSync(out, { recursive: true });
const photos = {},
  shopShots = {},
  focus = {},
  jobs = [];
for (const zone of bridge ? ['Campus'] : ['Campus', 'Chinatown']) {
  const { pass } = load(zone);
  const survey = inventory(zone, bridge ? [] : JSON.parse(readFileSync('.cache/' + zone + '-groups.json')), link);
  photos[zone] = {};
  shopShots[zone] = {};
  focus[zone] = {};
  function camera(q, f) {
    const top = q.h,
      ground = q.base < 1,
      w = f.w;
    const nearby = survey.filter(
      (r) => r.box[0] < f.x + 35 && r.box[2] > f.x - 35 && r.box[1] < f.y + 35 && r.box[3] > f.y - 35 && r.base < 2,
    );
    function obstructed(x, y) {
      return nearby.some((r) => r.box[0] < x && r.box[2] > x && r.box[1] < y && r.box[3] > y && inside(r.ring, x, y));
    }
    let best = null,
      score = Infinity;
    const goal = Math.max(7.6, Math.min(w * 0.66, 19));
    for (const d of [goal, goal * 0.8, goal * 1.15, 5.4, 4.1, 3.0, 2.1, 1.5])
      for (const u of [0, 0.28, -0.28, 0.6, -0.6]) {
        const x = f.x + f.nx * d + f.ux * d * u,
          y = f.y + f.ny * d + f.uy * d * u;
        const X = f.x,
          Y = f.y;
        let s = 2 * Math.abs(d - goal) + Math.abs(u) * 6;
        if (ground) {
          if (obstructed(x, y)) s += 190;
          if (!pass(x, y)) s += 5;
          for (let t = 1.5; t < d - 0.1; t += 0.6)
            if (obstructed(X + ((x - X) * t) / d, Y + ((y - Y) * t) / d)) s += 15;
        }
        if (s >= score) continue;
        best = [
          x,
          y,
          ground ? 1.78 : top + 8,
          X,
          Y,
          ground ? 1.78 + Math.min(d * 0.17, Math.max(1, top * 0.36)) : top,
        ].map(round);
        score = s;
      }
    return { pose: best, occlusionRisk: score >= 20 };
  }
  for (const q of survey) {
    const bits = camera(q, q.face);
    q.pose = bits.pose;
    q.occlusionRisk = bits.occlusionRisk;
    const id = q.key;
    if (photos[zone][id]) throw Error('ambiguous ' + id);
    photos[zone][id] = q.pose;
    q.focus =
      q.source === 'Reference' ||
      q.source === 'Dundas shop' ||
      (q.face.road.startsWith('Spadina') && q.face.dist < 44) ||
      q.label.includes('Spadina') ||
      q.pieces.length > 0;
    if (q.focus) focus[zone][id] = q.pose;
    for (const f of q.pieces) {
      if (bridge)
        for (const e of f.entries) {
          const x = f.x + f.ux * e.offset + 0.705 * f.nx,
            y = f.y + f.uy * e.offset + 0.705 * f.ny;
          if (!link.linkEntries.some((p) => Math.hypot(p.x - x, p.y - y) < 0.002))
            throw Error('Mismatched portal ' + f.key);
        }
      const b = camera(q, f);
      f.pose = b.pose;
      f.occlusionRisk = b.occlusionRisk;
      shopShots[zone][f.key] = b.pose;
    }
    jobs.push(q);
  }
  console.log(
    zone,
    'sites',
    survey.length,
    'occlusion risk',
    survey.filter((r) => r.occlusionRisk).length,
    'focus',
    Object.keys(focus[zone]).length,
  );
}
const units = jobs.flatMap((q) => q.pieces.map((p) => ({ key: p.key, owner: q.key, label: p.name, pose: p.pose })));
console.log(
  'units',
  units.length,
  'door coordinates',
  jobs.flatMap((q) => q.pieces.flatMap((p) => p.entries || [])).length,
);
for (const [name, data] of Object.entries({ inventory: jobs, photos, focus, shopShots, units }))
  writeFileSync(join(out, name + '.json'), JSON.stringify(data) + '\n');
