// Run via tests/performance.mjs --stability [--webgl]. Look straight across
// Front Campus. With a level lens, strafing has no vertical parallax.
export async function checkStability() {
  const canvas = document.getElementById('street');
  const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
  const pose = () => canvas.dataset.location.split(',').map(Number);
  for (const code of ['KeyP', 'KeyQ']) { // Freeze traffic and wind, select High.
    key(code, true);
    key(code, false);
  }
  await new Promise(resolve => setTimeout(resolve, 1000));
  const [start, , , yaw, pitch] = pose();
  if (pitch || yaw !== 90 || canvas.dataset.paused !== 'true') throw Error('Expected a level M107 view');

  // Track the masonry across the centre of the screen. Solve the two
  // optical flow equations jointly so horizontal motion stays independent.
  const w = 896, h = 256;
  const ctx = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
  function pixels() {
    ctx.drawImage(canvas, (canvas.width - w) >> 1, (canvas.height - h) >> 1, w, h, 0, 0, w, h);
    return ctx.getImageData(0, 0, w, h).data;
  }
  function vertical(a, b) {
    let xx = 0, xy = 0, yy = 0, xt = 0, yt = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x += 2) {
      const i = (y * w + x) * 4 + 1;
      const dx = (a[i + 4] - a[i - 4] + b[i + 4] - b[i - 4]) / 4;
      const dy = (a[i + 4 * w] - a[i - 4 * w] + b[i + 4 * w] - b[i - 4 * w]) / 4;
      const dt = a[i] - b[i];
      xx += dx * dx;
      xy += dx * dy;
      yy += dy * dy;
      xt += dx * dt;
      yt += dy * dt;
    }
    return Math.abs((xx * yt - xy * xt) / (xx * yy - xy * xy));
  }
  const report = { backend: canvas.dataset.backend };
  for (const [name, keys] of [['idle', []], ['walk', ['KeyD']], ['run', ['ShiftLeft', 'KeyA']], ['stop', []]]) {
    for (const code of keys) key(code, true);
    const offsets = [];
    let prior;
    const begin = performance.now();
    while (performance.now() - begin < 850) {
      await new Promise(requestAnimationFrame);
      const current = pixels();
      // A browser callback may precede the next paced draw.
      if (!current.some((v, i) => i % 4 === 1 && v > 32)) continue;
      if (prior) offsets.push(vertical(prior, current));
      prior = current;
    }
    for (const code of keys) key(code, false);
    const p95 = offsets.sort((a, b) => a - b)[Math.floor(0.95 * offsets.length)];
    if (offsets.length < 6 || !(p95 < 0.25)) throw Error(name + ' vertical movement (px) ' + p95);
    report[name] = { samples: offsets.length, p95: +p95.toFixed(4), x: pose()[0] };
  }
  if (!(report.walk.x > start && report.run.x < start)) throw Error('Walking or sprinting did not advance');
  return report;
}
