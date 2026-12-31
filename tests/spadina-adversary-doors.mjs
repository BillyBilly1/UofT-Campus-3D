// Scan the game's actual free-walk predicate. A parcel edge does not tell
// us where its entrance is. Keep estimates distinct from measured portals.
// Paths here are straight approaches only; no claim of full reachability.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
const source = JSON.parse(fs.readFileSync(process.env.INVENTORY || 'qa/spadina-adversary/before/inventory.json'));
const offset = process.env.OFFSET?.split(',').map(Number);
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/current';
const round = (n) => +n.toFixed(3);
const measured = process.env.CONTACT ? JSON.parse(fs.readFileSync(process.env.CONTACT)).rows : [];
const rows = [];
for (const zone of offset ? ['Campus'] : ['Campus', 'Chinatown']) {
  const { pass, height } = load(zone);
  for (const q of source) {
    if ((!offset && zone !== q.zone) || q.base > 0) continue;
    const [dx, dy] = offset && q.zone === 'Chinatown' ? offset : [0, 0];
    for (const f of [q.face, ...q.pieces]) {
      const { nx, ny, ux, uy } = f,
        w = Math.min(f.w, 110);
      const [x, y] = [f.x + dx, f.y + dy];
      const start = f.stairRun ? f.stairRun + 0.45 : 0.705;
      const at = (u, r) => [x + u * ux + r * nx, y + u * uy + r * ny];
      // Bands every <=25 cm along the surveyed edge. Require a 1.8 m
      // continuous run with no step greater than a curb/stair in each band.
      const n = Math.ceil(w / 0.25);
      const open = [];
      let across = 0,
        chain = 0,
        best = 0,
        bestCentre = null,
        ledge = 0,
        close = 0;
      function accessible(u) {
        let level = null;
        for (let i = 0; i <= 12; i++) {
          const [a, b] = at(u, start + i * 0.15);
          if (!pass(a, b)) return false;
          const h = height(a, b);
          if (!Number.isFinite(h)) return false;
          if (level !== null && Math.abs(level - h) > 0.27) {
            ledge++;
            return false;
          }
          level = h;
        }
        return true;
      }
      for (let i = 0; i < n; i++) {
        const t = ((i + 0.5) / n - 0.5) * w;
        if (pass(...at(t, 0.705))) close++;
        const ok = accessible(t);
        open.push(ok);
        if (ok) {
          chain++;
          across++;
        } else chain = 0;
        if (chain > best) {
          best = chain;
          bestCentre = t - (((chain - 1) * w) / n) * 0.5;
        }
      }
      let where = 'edge';
      let entries = [];
      if (f.entries?.length) {
        where = 'recess';
        entries = f.entries;
      } else if (typeof f.door === 'number' && f.door > 0 && f.door < 1) {
        where = f.stairRun ? 'steps' : 'fraction';
        entries = [{ offset: (f.door - 0.5) * w }];
      } else if (q.key === 'auc') {
        where = 'arch';
        entries = [{ offset: 0 }];
      }
      const access = entries.map(({ offset: u, depth }, index) => {
        const point = at(u, start);
        const approach = accessible(u);
        let clear = 0;
        for (let j = -4; j <= 4; j++) if (accessible(u + j * 0.105)) clear++;
        const atEntry = pass(...point);
        const sweep = measured.find((v) => v.key === (f.key||q.key) && (v.index??0) === index)?.tests.find((v) => v.lateral === 0);
        const margin = sweep && Number.isFinite(sweep.contact) ? sweep.contact + 0.015 : 0.27;
        const threshold = depth != null ? pass(...at(u, margin - depth)) : null;
        const inner = depth != null ? pass(...at(u, -depth - 0.43)) : null;
        return {
          x: round(point[0]),
          y: round(point[1]),
          atEntry,
          approach,
          clearWidthFraction: round(clear / 9),
          threshold,
          inner,
          nominalRecess: depth,
          ...(sweep ? { clearanceProbe: round(margin) } : {}),
          stairRun: f.stairRun,
        };
      });
      let [a, b] = f.pose || q.pose;
      const cameraFree = pass(a + dx, b + dy);
      const result = {
        key: f.key || q.key,
        zone,
        owner: q.key,
        where,
        pivot: [round(x), round(y)],
        cameraFree,
        freeAt705: round(close / n),
        straightApproach: round(across / n),
        maxApproachWidth: round((best * w) / n),
        widestAt: bestCentre === null ? null : at(bestCentre, start).map(round),
        ledges: ledge,
        access,
      };
      rows.push(result);
    }
  }
}
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(join(dir, 'doors.json'), JSON.stringify(rows) + '\n');
for (const [label, set] of Object.entries(Object.groupBy(rows, (r) => r.where))) {
  const entries = set.flatMap((s) => s.access);
  const blocked = entries.filter((e) => !e.atEntry);
  const thresholds = entries.filter((e) => e.threshold === false);
  const porous = entries.filter((e) => e.inner === true);
  console.log(
    label,
    set.length,
    'rows',
    entries.length,
    'entrances',
    blocked.length,
    'blocked at .705',
    thresholds.length,
    'blocked in recess',
    porous.length,
    'walk through back',
    set.filter((q) => !q.maxApproachWidth).length,
    'no straight approach',
  );
  for (const q of set
    .filter((q) => q.access.some((e) => !e.atEntry || e.threshold === false || e.inner === true))
    .slice(0, 10))
    console.log(' ', q.key, JSON.stringify(q.access));
}
