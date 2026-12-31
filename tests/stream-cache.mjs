import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
export async function record({ evaluate, send, rss }) {
  const root = process.env.EVIDENCE;
  const stops = (process.env.STOPS || '13,45,91,127,105,164,19,-1,-33,19,164,105,127,91,45,13,-1,-33')
    .split(',')
    .map(Number);
  const result = [];
  for (const [i, n] of stops.entries()) {
    const zone = n > 0 ? 'Campus' : 'Chinatown';
    const start = await evaluate('field.goto("' + zone + '",' + Math.abs(n) + ')');
    const final = await evaluate('field.turn(0,0,' + (process.env.LIGHT ?? (i % 2 ? 2 : 0)) + ',12)');
    const beforeGC = rss();
    if (process.env.FORCE_GC === '1') await send('HeapProfiler.collectGarbage');
    const mem = await send('Runtime.getHeapUsage');
    const data = {
      i,
      n,
      backend: final.backend,
      ms: start.ms,
      pose: final.pose,
      draw: final.metrics,
      preGC: beforeGC,
      rss: rss(),
      backing: +(mem.backingStorageSize / 1048576).toFixed(1),
      ...(await evaluate('window.cacheInfo()')),
    };
    if (process.env.PICTURES === '1' && n === 13) {
      await evaluate("field.tap('KeyP');field.turn(0,8,0,8)");
      const snap = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(join(root, 'stop-' + i + '.png'), Buffer.from(snap.data, 'base64'));
    }
    result.push(data);
    console.log(JSON.stringify(data));
    writeFileSync(join(root, 'summary.json'), JSON.stringify(result, null, 2));
  }
}
