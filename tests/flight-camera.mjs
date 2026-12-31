// Run via tests/performance.mjs --flight. Only exercise public controls in
// the offline game, including an uninterrupted take-off and a streamed return.
export async function fly() {
  const el = (id) => document.getElementById(id);
  const data = el('street').dataset;
  const key = (code, held) => window.dispatchEvent(new KeyboardEvent(held ? 'keydown' : 'keyup', { code }));
  const tap = (code) => {
    key(code, true);
    key(code, false);
  };
  const pose = () => data.location.split(',').map(Number);
  const ready = () => data.ready === 'true';
  const launch = () => data.flight === 'launch';
  const live = () => data.flight === 'fly';
  const speed = () => Number(el('airspeed').textContent);
  const check = (ok, reason) => {
    if (!ok) throw Error(reason + ' ' + JSON.stringify(data));
  };
  const frame = () => new Promise(requestAnimationFrame);
  const until = async (done, reason, timeout = 18000) => {
    const start = performance.now();
    while (!done()) {
      check(el('retry').hidden && performance.now() - start < timeout, reason);
      await frame();
    }
  };
  const report = { backend: data.backend };
  const ground = data.location;
  el('drone').click();
  await until(launch, 'Pilot unavailable');
  const start = performance.now();
  await until(live, 'Launch stalled');
  report.launchMs = Math.round(performance.now() - start);
  check(report.launchMs > 5800 && !el('instruments').hidden && el('launch').hidden, 'Takeoff sequence');
  check(/^\d\d:\d\d:\d\d$/.test(el('localClock').textContent), 'Clock');
  check(document.querySelector('.battery').textContent.includes('∞'), 'Battery');
  const before = el('drone').title;
  el('language').click();
  check(before !== el('drone').title && document.querySelector('.battery').textContent.includes('∞'), 'Language');
  tap('KeyI');
  check(el('hud').hidden, 'Hide FPV');
  tap('KeyI');
  tap('KeyP');
  await until(() => data.paused === 'true', 'Pause');
  const hover = data.location;
  key('KeyW', true);
  for (let j = 0; j < 10; j++) await frame();
  key('KeyW', false);
  check(!speed() && data.location === hover, 'Motion during pause');
  tap('KeyP');
  key('Space', true);
  key('ShiftLeft', true);
  await until(() => pose()[2] > 48, 'Climb');
  key('Space', false);
  await until(() => !speed(), 'Hover');
  key('KeyW', true);
  await until(() => speed() === 88, 'Speed cap');
  // The public pose is sampled every 240 ms. Measure between two actual
  // sample frames, rather than pairing a stale pose with a fresh clock.
  const previous = data.location;
  let begin = await frame();
  const atCap = begin;
  while (previous === data.location) {
    check(begin - atCap < 2000, 'No cruise sample');
    begin = await frame();
  }
  const first = pose();
  let end = begin;
  while (pose()[1] < 178) {
    check(speed() <= 88, 'Overspeed');
    check(end - begin < 18000, 'Long flight');
    end = await frame();
  }
  const kmh = (pose()[1] - first[1]) * 3600 / (end - begin);
  check(kmh > 86 && kmh <= 88.01, 'Cruise speed ' + kmh);
  report.cruiseKmh = kmh.toFixed(2);
  key('KeyW', false);
  key('ShiftLeft', false);
  key('KeyC', true);
  const top = pose()[2];
  await until(() => pose()[2] < top - 3, 'Descend');
  key('KeyC', false);
  key('ArrowRight', true);
  await until(() => Math.abs(pose()[3] - first[3]) > 15, 'Steer');
  key('ArrowRight', false);
  report.distance = el('homeDistance').textContent;
  report.duration = el('airTime').textContent;
  tap('KeyX');
  await until(() => ready() && !data.flight && data.location === ground, 'Return after streaming');
  tap('KeyX');
  await until(launch, 'Relaunch');
  tap('KeyP');
  await until(() => data.paused === 'true' && el('launch').innerText.includes('P'), 'Launch pause hint');
  tap('Escape');
  await until(() => !data.flight && ready() && data.paused === 'false', 'Abort from pause');
  tap('KeyX');
  tap('Enter');
  await until(live, 'Skip');
  tap('Tab');
  await until(() => ready() && !data.flight && data.zone === 'Chinatown', 'Change district', 40000);
  const street = data.location;
  tap('KeyT');
  tap('KeyQ'); // High uses a wider cached skyline on the pilot camera.
  tap('KeyX');
  await until(launch, 'Night flight');
  await until(live, 'Night takeoff');
  tap('KeyL');
  key('KeyA', true);
  await until(() => speed() > 4, 'Strafe');
  key('KeyA', false);
  tap('KeyM');
  await until(() => el('panel').open && !data.flight, 'Walking map');
  el('panel').close();
  await until(() => data.location === street, 'Street pose restored');
  // Reuse the same controls after a streamed return and a district change.
  // The public pose must advance and return on every cycle, even after
  // aborting while the radio is showing a live camera.
  for (let i = 0; i < 4; i++) {
    el('drone').click();
    await until(launch, 'Button relaunch');
    if (!i) {
      const opened = performance.now();
      await until(() => performance.now() - opened > 3300, 'Radio preview');
      check(launch(), 'Early handoff');
      const text = el('launch').innerText;
      tap('KeyP');
      await until(() => data.paused === 'true' && el('launch').innerText.includes('P'), 'Radio pause hint');
      // A quality resize replaces the horizon texture even on a fixed-size
      // screen. A live HUD alone cannot tell if the 3D image went black.
      tap('KeyQ');
      await new Promise(resolve => setTimeout(resolve, 400));
      const sample = new OffscreenCanvas(32, 18).getContext('2d', { willReadFrequently: true });
      await until(() => {
        sample.drawImage(el('street'), 0, 0, 32, 18);
        const pixels = sample.getImageData(0, 0, 32, 18).data;
        return pixels.some((v, i) => i % 4 !== 3 && v > 32);
      }, 'Blank radio view after resize', 3000);
      tap('KeyP');
      await until(() => data.paused === 'false' && el('launch').innerText === text, 'Radio resume');
    } else {
      el('skip').click();
      await until(() => live() && data.location !== street, 'Skipped launch stalled');
      check(pose().every(Number.isFinite), 'Invalid flight pose');
    }
    el('drone').click();
    await until(() => !data.flight && ready() && data.location === street, 'Button return');
    check(el('drone').getAttribute('aria-pressed') === 'false' &&
      el('launch').hidden && el('instruments').hidden, 'Stale flight controls');
  }
  report.returned = [ground, street];
  return report;
}
