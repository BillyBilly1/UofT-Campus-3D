import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
async function drive(ms, keys) {
  const raf = () => new Promise(requestAnimationFrame);
  const key = (code, down) =>
    window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, bubbles: true }));
  const start = await raf();
  window.streamStats();
  let prev = start;
  for (const code of keys) key(code, true);
  const times = [];
  while (prev - start < ms) {
    const t = await raf();
    times.push(t - prev);
    prev = t;
  }
  for (const code of keys) key(code, false);
  const rows = window.streamStats();
  return { rows, times, pose: field.inspect() };
}
const round = (x) => Math.round(x * 100) / 100;
function distribution(data) {
  const ordered = data.slice().sort((a, b) => a - b);
  const at = (p) => round(ordered[Math.min(ordered.length - 1, Math.floor(ordered.length * p))] ?? 0);
  return {
    min: at(0),
    median: at(0.5),
    p95: at(0.95),
    p99: at(0.99),
    max: at(1),
    mean: round(ordered.reduce((a, b) => a + b, 0) / Math.max(ordered.length, 1)),
  };
}
export async function traverse({ evaluate, send, rss }) {
  const root = process.env.EVIDENCE;
  if (process.env.CHECK === 'band') return (await import('./stream-band.mjs')).runBand(evaluate, send, root);
  const result = [];
  const stops = (process.env.STOPS || '13,107,45,91,105,-1,-13,-33').split(',').map(Number);
  for (const [i, n] of stops.entries()) {
    const zone = n > 0 ? 'Campus' : 'Chinatown',
      label = (n > 0 ? 'CA' : 'CH') + Math.abs(n);
    const start = await evaluate('field.goto("' + zone + '",' + Math.abs(n) + ')');
    const period = process.env.LIGHT != null ? +process.env.LIGHT : i % 2 ? 2 : 0;
    await evaluate('field.turn(0,0,' + period + ',22)');
    const phase = process.env.CHECK || 'both';
    for (const [name, ms, keys] of [
      ['walk', Number(process.env.WALK_MS) || 6600, ['ShiftLeft', 'KeyW']],
      ['turn', Number(process.env.TURN_MS) || 4300, ['ArrowRight']],
    ]) {
      if (phase !== 'both' && phase !== name) continue;
      const { rows, times, pose } = await evaluate('(' + drive + ')(' + ms + ',' + JSON.stringify(keys) + ')');
      const summary = {
        zone,
        label,
        ms: start.ms,
        name,
        backend: pose.backend,
        period,
        frames: times.length,
        avgFPS: round((times.length * 1000) / times.reduce((a, b) => a + b, 0)),
        distance: round(Math.hypot(rows[0].x - rows.at(-1).x, rows[0].y - rows.at(-1).y)),
        raf: distribution(times),
        over24: times.filter((t) => t > 24).length,
        over40: times.filter((t) => t > 40).length,
        draw: distribution(rows.map((r) => r.draw)),
        sim: distribution(rows.map((r) => r.sim)),
        instances: distribution(rows.filter((r) => r.rebin).map((r) => r.instances)),
        treeOnly: distribution(rows.filter((r) => r.treePass && !r.rebin).map((r) => r.instances)),
        schedule: distribution(rows.filter((r) => r.loads).map((r) => r.schedule)),
        maxTasks: Math.max(...rows.map((r) => r.tasks)),
        maxCells: Math.max(...rows.map((r) => r.cells)),
        reflect: rows.filter((r) => r.mirror).length,
        switches: rows.filter((r) => r.change).length,
        water: rows.filter((r) => r.poolChange).length,
        buffers: round((await send('Runtime.getHeapUsage')).backingStorageSize / 1048576),
        rss: rss(),
      };
      result.push(summary);
      const id = String(i).padStart(2, '0') + '-' + label + '-' + name;
      writeFileSync(
        join(root, id + '.json'),
        JSON.stringify({ start, pose, summary, times, rows }, (key, val) =>
          typeof val === 'number' ? +val.toFixed(5) : val,
        ),
      );
      if (process.env.PICTURES === '1') {
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        writeFileSync(join(root, id + '.png'), Buffer.from(data, 'base64'));
      }
      console.log(JSON.stringify(summary));
      writeFileSync(join(root, 'summary.json'), JSON.stringify(result, null, 2));
    }
  }
}
