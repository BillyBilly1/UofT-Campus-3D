const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const round = (x) => (Number.isFinite(x) ? +x.toFixed(3) : null);
const sort = (a) => a.sort((x, y) => x - y);
export function stats({ rows, transfers, startRSS, endRSS, config, before, after }) {
  const r = rows.slice(1),
    dt = sort(r.map((x) => x.dt));
  const p = (a, f) => round(a[Math.ceil(a.length * f) - 1]);
  const low = (f) => round(1000 / mean(dt.slice(-Math.ceil(dt.length * f))));
  const gpu = r.filter((x) => x.gpu > 0);
  const avg = (a, k) => round(mean(a.map((x) => x[k] || 0)));
  const stages = {};
  for (const k of new Set(r.flatMap((x) => Object.keys(x).filter((k) => /^[cg]\./.test(k)))))
    stages[k] = avg(k.startsWith('g.') ? gpu : r, k);
  return {
    n: r.length,
    seconds: round(r.at(-1).t / 1000),
    fps: round(1000 / mean(dt)),
    low1: low(0.01),
    low01: low(0.001),
    p95: p(dt, 0.95),
    p99: p(dt, 0.99),
    p999: p(dt, 0.999),
    max: p(dt, 1),
    over40: dt.filter((t) => t > 40).length,
    cpu: avg(r, 'cpu'),
    cpu99: p(sort(r.map((x) => x.cpu)), 0.99),
    sim: avg(r, 'sim'),
    pre: avg(r, 'pre'),
    gpu: avg(gpu, 'gpu'),
    span: avg(gpu, 'span'),
    gpu99: p(sort(gpu.map((x) => x.gpu)), 0.99),
    samples: gpu.length,
    calls: avg(r, 'calls'),
    tris: Math.round(avg(r, 'tris')),
    startRSS,
    endRSS,
    load: config.loadMs,
    stream: round(config.streamMs),
    transfers,
    heap: Math.round(Math.max(...rows.map((x) => x.heap || 0)) / 1048576),
    pixels: config.size,
    threadMs: round(((after.ThreadTime - before.ThreadTime) * 1000) / r.length),
    processMs: round(((after.ProcessTime - before.ProcessTime) * 1000) / r.length),
    taskMs: round(((after.TaskDuration - before.TaskDuration) * 1000) / r.length),
    stages,
  };
}
