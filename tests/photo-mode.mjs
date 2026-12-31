// Run from the offline Chromium harness. No files are saved by this test.
export async function checkPhotoMode(large) {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const assert = (condition, label) => {
    if (!condition) throw Error(label);
  };
  const until = async (condition, label) => {
    const deadline = performance.now() + 45000;
    while (!condition()) {
      assert(performance.now() < deadline, label);
      await wait(40);
    }
  };
  const street = document.getElementById('street');
  const settings = () =>
    [
      street.width,
      street.height,
      street.dataset.zone,
      street.dataset.location,
      ...['quality', 'light', 'rain', 'mirror'].map((id) => document.getElementById(id).textContent),
    ].join('|');
  const before = settings();
  const frame = () => document.getElementById('studio');
  const el = (id) => frame()?.contentDocument?.getElementById(id);
  const key = (code) => window.dispatchEvent(new KeyboardEvent('keydown', { code }));
  const set = (id, v) => {
    const input = el(id);
    input.value = String(v);
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
  };
  const tab = (i) => el('tabs').children[i].click();
  const size = (i) => el('sizes').children[i].click();
  const live = () => el('live') && el('busy').hidden && !el('render').disabled;
  const pixels = () => {
    const c = document.createElement('canvas');
    c.width = 80;
    c.height = 45;
    const ctx = c.getContext('2d');
    ctx.drawImage(el('live'), 0, 0, 80, 45);
    return ctx.getImageData(0, 0, 80, 45).data;
  };
  const different = (a, b) => a.reduce((sum, v, i) => sum + Math.abs(v - b[i]), 0) / a.length;
  key('KeyO');
  await until(live, 'open');
  await wait(600);
  const day = pixels();
  set('focal', 50);
  assert(Math.abs(+el('fov').value - 22.9) < 0.15, 'lens coupling');
  set('aperture', 37);
  set('focus', 6);
  set('roll', 3);
  el('grid').click();
  assert(!el('guide').hidden, 'grid');
  el('reset').click();
  tab(1);
  set('hour', 0);
  await until(() => different(day, pixels()) > 8, 'night preview');
  set('hour', 17.5);
  for (const weather of ['clear', 'clouds', 'overcast', 'mist', 'rain', 'wet']) {
    set('weather', weather);
    await wait(90);
  }
  set('azimuth', 199);
  set('altitude', 31);
  assert(el('auto').getAttribute('aria-pressed') === 'false', 'sun control');
  el('auto').click();
  tab(2);
  for (const [k, v] of Object.entries({
    ev: 0.32,
    kelvin: 5300,
    sun: 0.9,
    ambient: 1.2,
    shadow: 2048,
    softness: 3,
    distance: 98,
    reflections: 0.5,
    water: 0.5,
    metal: 0.5,
    bloom: 0.45,
    grade: 'mono',
    ao: 0.8,
  }))
    set(k, v);
  tab(3);
  size(5);
  set('width', 12288);
  set('height', 12000);
  assert(el('render').disabled, 'memory bound');
  size(4);
  set('samples', 48);
  el('render').click();
  const progress = frame().contentDocument.querySelector('progress');
  await until(() => progress.value > 0 && progress.value < 0.95, 'progress');
  const stoppedAt = progress.value;
  el('cancel').click();
  await until(live, 'cancel');
  assert(!el('save').hasAttribute('href'), 'partial download');
  const images = [];
  async function render(w, h) {
    el('render').click();
    await until(() => el('print').naturalWidth && !el('result').hidden, 'result');
    const img = el('print');
    // naturalWidth becomes available from the PNG header before a large
    // scanout is ready for drawImage. Wait for the decoded pixels too.
    await img.decode();
    assert(img.naturalWidth === w && img.naturalHeight === h, 'dimensions');
    assert(el('save').href === img.src && el('guide').hidden, 'clean save');
    const test = document.createElement('canvas');
    test.width = 80;
    test.height = 45;
    const ctx = test.getContext('2d');
    ctx.drawImage(img, 0, 0, 80, 45);
    const bytes = ctx.getImageData(0, 0, 80, 45).data;
    const red = bytes.filter((v, i) => i % 4 === 0);
    assert(Math.max(...red) - Math.min(...red) > 35, 'blank ' + w + ' / ' + el('format').textContent);
    if (!images.length)
      assert(
        bytes.every((v, i) => i % 4 !== 0 || Math.abs(v - bytes[i + 2]) < 2),
        'monochrome',
      );
    images.push([w, h, el('format').textContent]);
    el('edit').click();
    await until(live, 'edit');
  }
  size(5);
  set('width', 955);
  set('height', 613);
  set('samples', 4);
  await render(955, 613);
  el('reset').click();
  tab(3);
  size(1);
  await render(2048, 1152);
  if (large) {
    size(4);
    await render(7680, 4320);
  }
  assert(el('alert').hidden, 'camera error');
  el('close').click();
  await wait(450);
  assert(!frame() && settings() === before, 'restore quality and pose');
  key('KeyI');
  key('KeyI');
  assert(!document.getElementById('hud').hidden, 'HUD');
  return { backend: street.dataset.backend, zone: street.dataset.zone, stoppedAt, images, restored: true };
}
