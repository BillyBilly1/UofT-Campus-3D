// Short, separate tracing runs only. Record wall time and CPU time for
// top-level tasks. Do not include trace overhead in the 60 s tables.
export function trace() {
  const threads = new Map();
  let complete;
  const done = new Promise((resolve) => (complete = resolve));
  return {
    feed({ method, params }) {
      if (method === 'Tracing.tracingComplete') complete();
      if (method !== 'Tracing.dataCollected') return;
      for (const e of params.value) {
        const key = e.pid + '.' + e.tid;
        if (!threads.has(key))
          threads.set(key, { name: '', gc: 0, collections: 0, maxGC: 0, runs: 0, wall: 0, cpu: 0, max: 0, timed: 0 });
        const thread = threads.get(key);
        if (e.name === 'thread_name') thread.name = e.args.name;
        if (e.ph === 'X' && (e.name === 'MinorGC' || e.name === 'MajorGC') && e.dur) {
          thread.gc += e.dur;
          thread.collections++;
          thread.maxGC = Math.max(thread.maxGC, e.dur);
        }
        if (e.ph !== 'X' || !e.name.endsWith('::RunTask') || !e.dur) continue;
        thread.runs++;
        thread.wall += e.dur;
        thread.max = Math.max(thread.max, e.dur);
        if (e.tdur != null) {
          thread.cpu += e.tdur;
          thread.timed++;
        }
      }
    },
    async finish(frames) {
      await done;
      return Array.from(threads.values())
        .filter((t) => t.runs > 0 && /CrRendererMain|GpuMain|Compositor|DedicatedWorker|Viz|CrBrowserMain/.test(t.name))
        .map((t) => ({
          thread: t.name,
          tasks: t.runs,
          collections: t.collections,
          gcMs: t.gc / 1000,
          maxGC: t.maxGC / 1000,
          timed: t.timed,
          wallMs: t.wall / 1000 / frames,
          cpuMs: t.timed ? t.cpu / 1000 / frames : null,
          maxTask: t.max / 1000,
        }));
    },
  };
}
