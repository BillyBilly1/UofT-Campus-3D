import { Camera } from '../../engine/photo/camera.js';
import { defaults, clamp, focal, rad } from '../../engine/photo/optics.js';
import { locations } from './locations.js';
import { $, icon, time, controls } from './controls.js';

function page(t, options) {
  const tool = (id, symbol, label) =>
    `<button id="${id}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`;
  document.body.innerHTML = `
  <header>
    <div class="brand">${icon('lens')}<strong>${t('电影级摄影', 'Cinematic Photo Mode')}</strong><small>UofT Campus 3D</small></div>
    <div class="tools">
      ${tool('grid', 'grid', t('三分线 · G', 'Thirds grid · G'))}
      ${tool('expand', 'expand', t('隐藏面板 · I', 'Hide controls · I'))}
      ${tool('reset', 'reset', t('重置 · R', 'Reset · R'))}
      ${tool('close', 'close', t('退出 · Esc', 'Close · Esc'))}
    </div>
  </header>
  <main>
    <section id="stage">
      <div class="bar">
        <select id="location" aria-label="${t('取景位置', 'Camera position')}">
          <option value="-1">${t('当前视角', 'Current view')}</option>
          ${options.map(({ name }, i) => `<option value="${i}">${name}</option>`).join('')}
        </select>
        <span id="meta"></span>
      </div>
      <div id="viewport">
        <div id="frame">
          <canvas id="live" tabindex="0" aria-label="${t('画面预览', 'Live view')}"></canvas>
          <div id="guide" hidden></div>
          <img id="print" hidden alt="${t('渲染成片', 'Rendered photograph')}">
        </div>
        <div id="busy" role="status">
          <strong id="message">${t('正在准备镜头', 'Preparing camera')}</strong>
          <progress max="1" value="0"></progress>
          <button id="cancel">${t('取消', 'Cancel')}</button>
        </div>
      </div>
      <div class="bar keys">
        <span><kbd>WASD</kbd> ${t('移动', 'Move')}</span>
        <span><kbd>Q E</kbd> ${t('升降', 'Down / up')}</span>
        <span>${t('拖动旋转 · 滚轮变焦', 'Drag to look · Scroll to zoom')}</span>
        <span id="heightInfo"></span>
      </div>
    </section>
    <aside>
      <nav id="tabs"></nav>
      <div id="sheets"></div>
      <div id="actions">
        <div class="spec"><span id="size"></span><span id="format"></span></div>
        <button id="render" class="accent" disabled>${icon('camera')}${t('一键电影级渲染', 'Render photo')}</button>
        <div id="result" hidden>
          <a id="save" class="accent">${icon('export')}${t('保存原图', 'Save original')}</a>
          <button id="edit">${t('继续调整', 'Edit')}</button>
        </div>
      </div>
    </aside>
  </main>
  <div id="alert" role="alert" hidden></div>`;
}

window.startStudio = async (entry, finish) => {
  const t = (zh, en) => (entry.zh ? zh : en);
  document.documentElement.lang = entry.zh ? 'zh-CN' : 'en';
  const options = locations(entry.zone, entry.zh);
  page(t, options);
  const p = { ...defaults, ...entry.lens };
  const live = $('live'),
    ctx = live.getContext('2d', { alpha: false });
  const held = new Set();
  let camera,
    ready = false,
    closed = false,
    controller,
    result,
    drawing,
    dirty = false;
  let idle,
    warning,
    drag,
    grid = false,
    refined = false;
  const progress = document.querySelector('progress');
  const locked = () => !ready || !!controller || !!result;
  const hideBusy = () => {
    $('busy').hidden = true;
  };
  function report(error) {
    console.error(error);
    clearTimeout(warning);
    $('alert').hidden = false;
    $('alert').textContent = t(
      '摄影渲染失败。可降低分辨率或重新进入摄影模式。',
      'Could not render. Lower the resolution or reopen Photo Mode.',
    );
    warning = setTimeout(() => ($('alert').hidden = true), 6500);
  }
  function close() {
    if (closed) return;
    closed = true;
    controller?.abort();
    clearTimeout(idle);
    if (result) URL.revokeObjectURL(result);
    // Destroy only the device allocated by the private renderer.
    const backend = camera?.renderer?.backend;
    backend?.device?.destroy();
    backend?.gl?.getExtension('WEBGL_lose_context')?.loseContext();
    finish();
  }
  $('close').onclick = close;
  $('cancel').onclick = () => (controller ? controller.abort() : close());
  const ui = controls(t, p, change);

  function fit() {
    if (!ui.valid()) return;
    const box = $('viewport'),
      aspect = p.width / p.height;
    const w = Math.max(1, Math.min(box.clientWidth, box.clientHeight * aspect));
    $('frame').style.width = w + 'px';
    $('frame').style.height = w / aspect + 'px';
  }
  new ResizeObserver(fit).observe($('viewport'));
  function change() {
    ui.sync();
    $('render').disabled = locked() || !ui.valid();
    $('size').textContent = ui.valid() ? p.width + ' × ' + p.height : t('请调整尺寸', 'Check size');
    $('format').textContent = 'PNG  ·  ' + p.samples + '×';
    if (!ui.valid()) return;
    fit();
    $('meta').textContent =
      focal(p).toFixed(1) + ' mm   /   ' + time(p.hour) + '   /   ' + (p.ev >= 0 ? '+' : '') + p.ev.toFixed(2) + ' EV';
    $('heightInfo').textContent = 'Z  ' + p.z.toFixed(1) + ' m';
    if (locked()) return;
    refined = false;
    dirty = true;
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (!locked() && !closed) {
        refined = true;
        dirty = true;
      }
    }, 260);
  }
  async function preview() {
    const scale = Math.min(1280 / Math.max(p.width, p.height), Math.sqrt(940000 / (p.width * p.height)));
    const w = Math.max(1, Math.round(p.width * scale)),
      h = Math.max(1, Math.round(p.height * scale));
    const samples = refined && p.aperture > 0 ? Math.min(6, p.samples) : 1;
    await camera.shoot({ ...p, width: w, height: h, samples }, { preview: true });
    if (closed) return;
    if (live.width !== w || live.height !== h) {
      live.width = w;
      live.height = h;
    }
    ctx.drawImage(camera.canvas, 0, 0);
    await camera.renderer.backend.device?.queue.onSubmittedWorkDone();
    if (camera.fault) throw camera.fault;
  }

  function overlay() {
    $('guide').hidden = !grid || !!result;
    $('grid').setAttribute('aria-pressed', String(grid));
  }
  function expand() {
    document.body.classList.toggle('immersive');
    $('expand').setAttribute('aria-pressed', String(document.body.classList.contains('immersive')));
  }
  function position(i) {
    const output = { width: p.width, height: p.height, samples: p.samples };
    Object.assign(p, defaults, options[i]?.pose || entry.lens, output);
    change();
    live.focus();
  }
  $('location').onchange = (e) => position(+e.target.value);
  $('grid').onclick = () => {
    grid = !grid;
    overlay();
  };
  $('expand').onclick = expand;
  $('reset').onclick = () => {
    if (locked()) return;
    ui.reset();
    $('location').value = '-1';
    Object.assign(p, defaults, entry.lens);
    change();
  };
  function turn(dx, dy) {
    p.yaw = ((p.yaw + dx + 540) % 360) - 180;
    p.pitch = clamp(p.pitch + dy, -89, 89);
    change();
  }
  live.onpointerdown = (e) => {
    if (locked()) return;
    live.focus();
    live.setPointerCapture(e.pointerId);
    drag = e;
  };
  live.onpointermove = (e) => {
    if (!drag || locked()) return;
    const ratio = p.fov / live.clientHeight;
    turn((drag.clientX - e.clientX) * ratio, (drag.clientY - e.clientY) * ratio);
    drag = e;
  };
  live.onlostpointercapture = () => (drag = null);
  live.onwheel = (e) => {
    e.preventDefault();
    if (locked()) return;
    p.fov = clamp(p.fov * Math.exp(0.0016 * e.deltaY), 12, 100);
    change();
  };
  window.onblur = () => held.clear();
  window.onkeyup = (e) => held.delete(e.code);
  window.onkeydown = (e) => {
    if (e.key === 'Escape') {
      if (controller) controller.abort();
      else if (result) $('edit').click();
      else if (document.body.classList.contains('immersive')) expand();
      else close();
      return;
    }
    if (e.metaKey || e.ctrlKey) {
      if (e.code === 'KeyS') {
        e.preventDefault();
        if (result) $('save').click();
      }
      return;
    }
    if (locked() || !e.target.matches || e.target.matches('input:not([type=range])')) return;
    if (e.target.matches('input,select') && e.code.startsWith('Arrow')) return;
    if (e.code.startsWith('Arrow')) e.preventDefault();
    held.add(e.code);
    if (e.repeat) return;
    if (e.code === 'KeyG') $('grid').click();
    if (e.code === 'KeyI') expand();
    if (e.code === 'KeyR') $('reset').click();
    if (e.code === 'KeyO') close();
  };
  function move(dt) {
    const key = (k) => Number(held.has(k));
    const forward = key('KeyW') - key('KeyS'),
      right = key('KeyD') - key('KeyA');
    const lift = key('KeyE') - key('KeyQ');
    const dx = key('ArrowLeft') - key('ArrowRight'),
      dy = key('ArrowUp') - key('ArrowDown');
    if (!(forward || right || lift || dx || dy)) return;
    const speed = dt * (key('ShiftLeft') || key('ShiftRight') ? 26 : 5);
    const a = p.yaw * rad;
    p.x += speed * (forward * Math.cos(a) + right * Math.sin(a));
    p.y += speed * (forward * Math.sin(a) - right * Math.cos(a));
    p.z = clamp(p.z + speed * lift, -30, 220);
    turn(dx * dt * 48, dy * dt * 48);
  }
  let last = performance.now();
  function frame(now) {
    if (closed) return;
    if (!locked()) {
      move(clamp((now - last) / 1000, 0, 0.08));
      if (dirty && !drawing && ui.valid()) {
        dirty = false;
        drawing = preview()
          .catch(report)
          .finally(() => (drawing = null));
      }
    }
    last = now;
    requestAnimationFrame(frame);
  }
  function lockUI(lock) {
    for (const id of ['tabs', 'sheets', 'location', 'reset', 'grid', 'expand']) $(id).inert = lock;
    $('render').disabled = lock;
    held.clear();
    drag = null;
  }
  $('edit').onclick = () => {
    URL.revokeObjectURL(result);
    result = null;
    $('save').removeAttribute('href');
    $('print').removeAttribute('src');
    $('result').hidden = $('print').hidden = true;
    $('render').hidden = false;
    lockUI(false);
    overlay();
    change();
    live.focus();
  };
  $('render').onclick = async () => {
    if (locked() || !ui.valid()) return;
    const job = (controller = new AbortController());
    lockUI(true);
    $('busy').hidden = false;
    $('cancel').focus();
    const update = (f) => {
      progress.value = f;
      $('message').textContent =
        (f >= 0.98 ? t('编码 PNG', 'Encoding PNG') : t('电影级渲染', 'Rendering')) + ' · ' + Math.floor(f * 100) + '%';
    };
    update(0);
    try {
      await drawing;
      const png = await camera.shoot(p, { signal: job.signal, progress: update });
      if (closed || job.signal.aborted) return;
      result = URL.createObjectURL(png);
      $('print').src = $('save').href = result;
      $('save').download = 'UofT-' + entry.zone + '-' + p.width + 'x' + p.height + '-' + Date.now() + '.png';
      $('format').textContent = 'PNG  ·  ' + (png.size / 1e6).toFixed(2) + ' MB';
      $('render').hidden = true;
      $('result').hidden = $('print').hidden = false;
      overlay();
      $('save').focus();
    } catch (error) {
      if (!closed && !job.signal.aborted) report(error);
    } finally {
      controller = null;
      if (!closed) {
        hideBusy();
        if (!result) {
          lockUI(false);
          change();
          live.focus();
        } else {
          // Reclaim the large render targets while reviewing the saved image.
          drawing = preview()
            .catch(report)
            .finally(() => (drawing = null));
        }
      }
    }
  };
  try {
    change();
    camera = new Camera(document.createElement('canvas'));
    await camera.load(entry, (f) => (progress.value = f * 0.76));
    if (closed) return;
    for (const option of $('shadow').options) option.disabled = +option.value > camera.maxShadow;
    p.shadow = Math.min(p.shadow, camera.maxShadow);
    await preview();
    if (closed) return;
    ready = true;
    hideBusy();
    change();
    live.focus();
    requestAnimationFrame(frame);
  } catch (error) {
    if (closed) return;
    report(error);
    $('message').textContent = t('无法启动摄影模式', 'Camera unavailable');
    $('cancel').textContent = t('返回游戏', 'Back to game');
  }
};
