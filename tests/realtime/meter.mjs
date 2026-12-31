import {marketBase} from '../../src/simulation/spadina-origin.js';
// This module is only injected into a temporary copy of the UI.
import { District } from '../../src/engine/streaming/district.js';
import { route, framePose, frames } from './routes.mjs';
import { shots } from '../../tools/film/shots.mjs';
import { FlightGround } from '../../src/engine/renderer/flight-ground.js';

function gpuMeter(view, stride) {
  const backend = view.renderer.backend,
    d = backend.device;
  if (!stride || !d?.features.has('timestamp-query')) return;
  // Thirteen passes fit in one 256-byte block. Never block the RAF on readback.
  const count = 32,
    querySet = d.createQuerySet({ type: 'timestamp', count });
  const resolve = d.createBuffer({ size: 256, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
  const buffers = Array.from({ length: 4 }, () =>
    d.createBuffer({ size: 256, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }),
  );
  let sample, labels, read;
  backend.initTimestampQuery = (type, uid, desc) => {
    delete desc.timestampWrites;
    if (!sample || labels.length >= count / 2) return;
    const target = view.renderer.getRenderTarget();
    const stage =
      target === view.city?.target
        ? 'sky'
        : target === view.air.target
          ? 'main'
          : target === view.cascades?.moving.shadow.map
            ? 'wind'
            : target === view.cascades?.outer.shadow.map
              ? 'far'
              : target === view.sun.shadow.map
                ? 'sun'
                : target === view.down.shadow.map
                  ? 'spot'
                  : view.wallImages.some((x) => x.image === target)
                    ? 'glass'
                    : target === view.waterReflection
                      ? 'water'
                      : target?.texture?.name || 'post';
    const i = 2 * labels.length;
    labels.push(stage);
    desc.timestampWrites = { querySet, beginningOfPassWriteIndex: i, endOfPassWriteIndex: i + 1 };
  };
  return {
    begin(row, n) {
      if (n % stride) return;
      read = buffers.find((x) => x.mapState === 'unmapped');
      if (read) {
        sample = row;
        labels = [];
      }
    },
    end() {
      if (!sample) return;
      const row = sample,
        names = labels,
        b = read;
      sample = null;
      if (!names.length) return;
      const e = d.createCommandEncoder();
      e.resolveQuerySet(querySet, 0, 2 * names.length, resolve, 0);
      e.copyBufferToBuffer(resolve, 0, b, 0, 16 * names.length);
      d.queue.submit([e.finish()]);
      b.mapAsync(GPUMapMode.READ).then(() => {
        const times = new BigUint64Array(b.getMappedRange());
        // Pass intervals can overlap on a tile-based GPU. Count their union,
        // not the sum of the per-pass durations or a queue fence on the CPU.
        const intervals = [];
        for (let i = 0; i < names.length; i++) {
          const dt = Number(times[2 * i + 1] - times[2 * i]) / 1e6;
          if (dt < 0 || dt > 1000) {
            intervals.length = 0;
            break;
          }
          const k = 'g.' + names[i];
          row[k] = (row[k] || 0) + dt;
          intervals.push([Number(times[2 * i]) / 1e6, Number(times[2 * i + 1]) / 1e6]);
        }
        if (intervals.length) {
          intervals.sort((a, b) => a[0] - b[0]);
          let end = 0,
            union = 0;
          for (const [a, z] of intervals) {
            union += Math.max(0, z - Math.max(end, a));
            end = Math.max(end, z);
          }
          row.gpu = union;
          row.span = end - intervals[0][0];
        }
        b.unmap();
      });
    },
  };
}

export function meter(view, get, travel, stride) {
  const r = view.renderer,
    gpu = gpuMeter(view, stride),
    now = () => performance.now();
  r.backend.device?.addEventListener('uncapturederror', (e) => console.error(e.error.message));
  r.info.autoReset = false;
  let key, shot, start, rows, row, last, startCPU, ground, origin, lastRAM, ready, pending;
  const next = () => new Promise(requestAnimationFrame);
  const draw = r.render;
  r.render = function (scene, cam) {
    if (!row) return draw.call(this, scene, cam);
    const k =
      cam === view.cam
        ? 'main'
        : cam === view.mirror
          ? 'mirror'
          : cam === view.sun.shadow.camera
            ? 'sun'
            : cam === view.cascades?.moving.shadow.camera
              ? 'wind'
              : cam === view.cascades?.outer.shadow.camera
                ? 'far'
                : cam === view.city.camera
                  ? 'sky'
                  : cam === view.down.shadow.camera
                    ? 'spot'
                    : 'post';
    const t = now(),
      before = row.nested || 0;
    draw.call(this, scene, cam);
    const cost = now() - t - ((row.nested || 0) - before);
    row['c.' + k] = (row['c.' + k] || 0) + cost;
    row.nested = (row.nested || 0) + cost;
  };
  const phases = { init: now() };
  // Measure application startup and the first camera load once.
  const track = (obj, key) => {
    const f = obj[key];
    obj[key] = async function (...args) {
      const a = now();
      const res = await f.apply(this, args);
      phases[key] = now() - a;
      obj[key] = f;
      return res;
    };
  };
  track(District.prototype, 'open');
  track(District.prototype, 'refresh');
  track(view, 'prepare');
  window.rt = {
    phases,
    get view() {
      return view;
    },
    get district() {
      return get();
    },
    get ready() {
      return ready;
    },
    set ready(t) {
      ready = t;
    },
    capture() {
      return new Promise((resolve) => (this.photo = resolve));
    },
    async place(name, film = false, solar = false) {
      if (!get().campus) throw Error('Expected the single city scene');
      // The camera is driven separately from the player in this benchmark.
      // Match the split game's pilot position so streamed traffic stays
      // active for Dundas, Sullivan and Queen on a continuous map.
      const marketView = !film && ['dundas','sullivan','queen'].includes(name);
      if (marketView !== (get().w.player.p.y < -875)) {
        await travel('Campus',marketView ? marketBase+20 : 106);
      }
      this.hold = true;
      key = name;
      shot = film;
      start = null;
      if (key === 'air') {
        ground ??= new FlightGround(view);
        ground.attach(view.city, get());
      } else ground?.mesh.removeFromParent();
      view.rain.value = +(key === 'rain');
      const preset = film ? shots[key].light : 'day';
      view.light(key === 'rain' ? 2 : ['late', 'gold'].includes(preset) ? 1 : 0, preset);
      if (film && solar) {
        // The legacy UI has only three skies. This controlled comparison
        // fixes the solar bearing, retaining the original colours/exposure.
        const sun = {
          day: [-0.51, -0.72, 0.64],
          east: [0.89, 0.34, 0.6],
          late: [-0.71, -0.63, 0.51],
          gold: [-0.81, -0.54, 0.39],
        };
        view.sunVector.value.fromArray(sun[preset]).normalize();
      }
      view.cam.near = film ? (shots[key].near ?? 0.42) : 0.068;
      const p = film ? framePose(key) : route(key, 0);
      view.frame = 0;
      get().updateInstances(...p.slice(0, 2), view.range, p[2]);
      const loading = now();
      await get().refresh(...p.slice(0, 2), view.range, () => {});
      const streamMs = now() - loading;
      await next();
      await view.prepare(get());
      this.hold = false;
      for (let i = 0; i < 12; i++) await next();
      await r.backend.device?.queue.onSubmittedWorkDone();
      return {
        streamMs,
        player: [get().w.player.p.x,get().w.player.p.y],
        camera: p,
        light: view.sunVector.value.toArray(),
        sun: view.sun.intensity,
        shadow: view.sun.shadow.map.width,
        range: view.range,
        size: [view.canvas.width, view.canvas.height],
        quality: view.quality,
        backend: view.canvas.dataset.backend,
      };
    },
    async observe(ms, idle) {
      // Independent control for the browser clock and probe overhead. Keep
      // only the timestamp of each callback or paced game frame.
      const originalBegin = this.begin;
      const originalDraw = r.render;
      const stamps = [];
      start = null;
      this.hold = idle;
      r.render = draw;
      try {
        await new Promise((resolve) => {
          const stamp = (t) => {
            start ??= t;
            stamps.push(t);
            if (t - start >= ms) resolve();
            else if (idle) requestAnimationFrame(stamp);
          };
          if (idle) requestAnimationFrame(stamp);
          else this.begin = stamp;
        });
        return stamps;
      } finally {
        this.hold = false;
        this.begin = originalBegin;
        r.render = originalDraw;
      }
    },
    run(ms) {
      return new Promise((resolve) => {
        start = null;
        rows = [];
        last = undefined;
        origin = now();
        lastRAM = -Infinity;
        pending = { resolve, ms, switchAt: 15, transfers: [] };
      });
    },
    pose(t, p) {
      if (!key) return p;
      if (shot) {
        let n = frames[key];
        for (const [k, s] of Object.entries(shots)) {
          if (k === key) break;
          n += s.length;
        }
        view.breeze.value = (n / 60) * 0.916;
        return framePose(key);
      }
      return route(key, start == null ? 0 : (t - start) / 1000, get().campus);
    },
    begin(t) {
      if (!pending) return;
      startCPU = now();
      if (start == null) start = t;
      row = { t: t - start, dt: t - (last ?? t) };
      last = t;
      r.info.reset();
      gpu?.begin(row, rows.length);
    },
    step(k) {
      if (row) row[k] = now() - startCPU - (k === 'pre' ? row.sim : 0);
    },
    end() {
      if (this.photo) {
        this.photo(view.canvas.toDataURL('image/png').split(',')[1]);
        this.photo = null;
      }
      if (!row) return;
      const d = get();
      row.cpu = now() - startCPU;
      row.x = view.cam.position.x;
      row.y = view.cam.position.y;
      row.zone = d.zone;
      row.calls = r.info.render.drawCalls;
      row.tris = Math.round(r.info.render.triangles);
      row.cells = d.cells.size;
      row.loading = d.busy.size;
      if (row.t - lastRAM > 1000) {
        lastRAM = row.t;
        row.geometries = r.info.memory.geometries;
        row.heap = performance.memory?.usedJSHeapSize;
      }
      rows.push(row);
      gpu?.end();
      const sec = row.t / 1000;
      row = null;
      if (sec * 1000 >= pending.ms) {
        const { resolve, transfers } = pending,
          data = { rows, transfers, wall: now() - origin };
        pending = null;
        setTimeout(() => resolve(data), 150);
      } else if (key === 'cross' && sec >= pending.switchAt) {
        pending.switchAt += 20;
        const stamp = now(),
          transfers = pending.transfers;
        travel('Campus', Math.floor((pending.switchAt-35)/20)%2 ? 106 : marketBase+20).then(() => transfers.push(now() - stamp));
      }
    },
  };
  return window.rt;
}
