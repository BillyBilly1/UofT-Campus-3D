// Use the normal key handlers including the debounced quality resize.
export async function exercise() {
  const frame = () => new Promise(requestAnimationFrame);
  const pause = async (n) => {
    for (let i = 0; i < n; i++) await frame();
  };
  const tap = (code) => {
    for (const e of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(e, { code }));
  };
  const v = rt.view;
  const samples = [];
  for (const code of ['KeyJ', 'KeyJ', 'KeyJ', 'KeyJ', 'KeyJ', 'KeyY', 'KeyT', 'KeyQ', 'KeyQ', 'KeyQ', 'KeyY', 'KeyT']) {
    tap(code);
    await new Promise((resolve) => setTimeout(resolve, 230));
    await pause(10);
    samples.push([
      code,
      v.preset,
      v.quality,
      v.range,
      v.sun.shadow.map.width,
      v.air.target.samples,
      v.canvas.width,
      v.canvas.height,
      v.rain.value,
      v.renderer.info.memory.textures,
    ]);
  }
  if (
    new Set(samples.map((x) => x[1])).size !== 5 ||
    new Set(samples.map((x) => x[2])).size !== 3 ||
    samples.some((x) => x[5] !== 4) ||
    v.quality !== 1 ||
    v.time !== 0 ||
    v.rain.value
  )
    throw Error(JSON.stringify(samples));
  return samples;
}


// The display may be capped by the browser. Inspect frames actually drawn,
// independently of the menu label. Always return to the default 60 target.
export async function measurePacing() {
  const next = () => new Promise(requestAnimationFrame);
  const control = document.getElementById('frameRate');
  const samples = [];
  const v = rt.view;
  const mode = () => +(control.textContent.match(/(30|48|60)/)?.[0] ?? 0);
  const original = mode();
  for (let i = 0; i < 4; i++) {
    const limit = mode();
    const t0 = await next();
    const first = v.frame;
    let last = first;
    let previous = t0;
    const intervals = [];
    let t;
    for (let j = 0; j < 120; j++) {
      t = await next();
      if (v.frame === last) continue;
      intervals.push(t - previous);
      previous = t;
      last = v.frame;
    }
    // Report what the browser did even if the OS delayed one callback.
    const hz = (120 * 1000) / (t - t0);
    const frames = last - first;
    intervals.sort((a, b) => a - b);
    if (!frames || (limit === 48 && Math.abs(hz - 60) < 1)) throw Error('Invalid pacing');
    samples.push({ limit, hz, frames, callbacks: 120, median: intervals[Math.floor(intervals.length / 2)], max: intervals.at(-1) });
    control.click();
    if (mode() === original) break;
  }
  return samples;
}
