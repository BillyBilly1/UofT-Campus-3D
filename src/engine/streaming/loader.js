import { workerBudget, lightest } from './parallelism.js';
import { unpack } from './packet.js';

// file:// cannot fetch local packets in every browser. Only the script tag
// touches disk on the page. The workers return transferable geometry buffers.
const pool = [],
  pending = new Map();
let nextId = 0;
function fallback() {
  for (const worker of pool) worker.terminate();
  pool.length = 0;
  for (const { job, resolve, timer } of pending.values()) {
    clearTimeout(timer);
    resolve(job.city ? undefined : unpack(job));
  }
  pending.clear();
}
if (window.Worker) {
  const url = URL.createObjectURL(new Blob([PACKET_WORKER], { type: 'text/javascript' }));
  try {
    const count = workerBudget(navigator.hardwareConcurrency, navigator.deviceMemory);
    for (let i = 0; i < count; i++) {
      const worker = new Worker(url);
      worker.bytes = 0;
      worker.onerror = (event) => {
        event.preventDefault();
        fallback();
      };
      worker.onmessage = ({ data: { id, result, error } }) => {
        const task = pending.get(id);
        if (!task) return;
        clearTimeout(task.timer);
        pending.delete(id);
        worker.bytes -= task.cost;
        if (error) task.reject(new Error(error));
        else task.resolve(result);
      };
      pool.push(worker);
    }
  } catch {
    fallback();
  }
  // Keep the Blob URL alive until each worker has fetched its script.
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export function loadWidth(moving = false) {
  if (moving) return Math.max(1, Math.min(3, Math.ceil(pool.length / 3)));
  return Math.max(1, pool.length);
}

function submit(job) {
  const lane = lightest(pool, job.id);
  const cost = job.horizon ? 32 * 1024 * 1024 : job.city ? 8 * 1024 * 1024 : job.encoded.length + 4096;
  lane.bytes += cost;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(fallback, 5000);
    pending.set(job.id, { job, resolve, reject, timer, cost });
    try {
      lane.postMessage(job);
    } catch {
      fallback();
    }
  });
}

async function readPacket(zone, name, layout, local = false) {
  const encoded = await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.receive = resolve;
    script.src = 'data/' + zone + '/' + name + '.js';
    script.onload = script.onerror = () => {
      script.remove();
      reject(new Error('无法读取 ' + zone + '/' + name + '.js'));
    };
    document.head.append(script);
  });
  // A failed worker returns the original packet. Skyline can also decode
  // that format synchronously on browsers without Blob workers.
  const job = { encoded, layout, id: nextId++, horizon: name === 'outline' ? zone : null };
  if (local || !pool.length) return unpack(job);
  if (name === 'sites' && zone === 'Campus') {
    const { models, far } = window.Toronto[zone];
    job.sites = { models, far };
  }
  return submit(job);
}

// Retry a transient local read once, using the main thread on retry.
export async function loadPacket(zone, name, layout) {
  try {
    if (name === 'outline' && pool.length) {
      // The two surveys are independent. Build the distant blocks while
      // the local silhouette is still reading and inflating from disk.
      const [outline, city] = await Promise.all([readPacket(zone, name, layout), submit({ id: nextId++, city: zone })]);
      if (outline.xyz && city) outline.city = city;
      return outline;
    }
    return await readPacket(zone, name, layout);
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 120));
    try {
      return await readPacket(zone, name, layout, true);
    } catch (error) {
      throw new Error(zone + '/' + name + '.js 读取失败（' + error.message + '）');
    }
  }
}
