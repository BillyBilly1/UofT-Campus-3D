import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Render from the public M13 landing, then hold the scene/window still.
// Change just the LOD origin, to distinguish mesh swaps from wind,
// perspective, parallax and the head motion of the avatar.
async function sweep() {
  const frame = () => new Promise(requestAnimationFrame);
  const street = document.querySelector('#street');
  const test = document.createElement('canvas');
  const { width, height } = street;
  test.width = width;
  test.height = height;
  const ctx = test.getContext('2d', { willReadFrequently: true });
  const read = () => {
    ctx.drawImage(street, 0, 0);
    return ctx.getImageData(0, 0, width, height).data;
  };
  await frame();
  let last = read(),
    peak = 0,
    still = 0,
    at = 0;
  if (!last.some((n, index) => index % 4 !== 3 && n > 20)) throw Error('blank canvas');
  const changes = [];
  for (let step = -4; step <= 152; step++) {
    window.probeDistance = Math.max(step, 0) * 0.075;
    await frame();
    const now = read();
    let n = 0,
      total = 0;
    for (let j = 0; j < last.length; j += 4) {
      let delta = Math.abs(now[j] - last[j]) + Math.abs(now[j + 1] - last[j + 1]) + Math.abs(now[j + 2] - last[j + 2]);
      n += delta > 90;
      total += delta;
    }
    last = now;
    if (step <= 0) still = Math.max(still, n);
    else if (n > peak) {
      peak = n;
      at = step;
    }
    changes.push({ step, changed: n, mae: +(total / (width * height * 3)).toFixed(5) });
  }
  // Replay the same metres in reverse after the shadow and mirrors
  // have caught up. This crop is the crown above the centre of M13.
  const seen = new Map(),
    returns = [];
  for (const distance of [0, 2.25, 4.5, 6.75, 9, 11.25, 9, 6.75, 4.5, 2.25, 0]) {
    window.probeDistance = distance;
    for (let i = 0; i < 6; i++) await frame();
    const now = read();
    if (!seen.has(distance)) {
      seen.set(distance, now);
      continue;
    }
    const was = seen.get(distance);
    let changed = 0;
    for (let y = 0; y < height * 0.43; y++)
      for (let x = Math.floor(width * 0.25); x < width * 0.72; x++) {
        const j = (y * width + x) * 4;
        if (Math.abs(now[j] - was[j]) + Math.abs(now[j + 1] - was[j + 1]) + Math.abs(now[j + 2] - was[j + 2]) > 90)
          changed++;
      }
    returns.push({ distance, changed });
  }
  return { pose: field.inspect(), width, height, peak, at, still, returns, changes };
}
export async function runBand(evaluate, send, root) {
  await evaluate('field.goto("Campus",13)');
  await evaluate('field.turn(0,9,0,24)');
  await evaluate("field.tap('KeyP');field.turn(0,0,0,12)");
  const data = await evaluate('(' + sweep + ')()');
  writeFileSync(join(root, 'band.json'), JSON.stringify(data, null, 2));
  console.log(JSON.stringify({ ...data, changes: undefined }));
  if (process.env.PICTURES !== '1') return;
  for (const [index, distance] of [0, 4.5, 6.75].entries()) {
    await evaluate('window.probeDistance=' + distance + ';field.turn(0,0,0,5)');
    const snap = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(root, 'sample-' + index + '.png'), Buffer.from(snap.data, 'base64'));
  }
}
