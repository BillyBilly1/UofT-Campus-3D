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
    resolve(unpack(job));
  }
  pending.clear();
}
if (window.Worker) {
  const url = URL.createObjectURL(new Blob([PACKET_WORKER], { type: 'text/javascript' }));
  try {
    const count = Math.min(3, Math.max(1, (navigator.hardwareConcurrency || 4) - 2));
    for (let i = 0; i < count; i++) {
      const worker = new Worker(url);
      worker.onerror = (event) => {
        event.preventDefault();
        fallback();
      };
      worker.onmessage = ({ data: { id, result, error } }) => {
        const task = pending.get(id);
        if (!task) return;
        clearTimeout(task.timer);
        pending.delete(id);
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
  const job = { encoded, layout, id: nextId++ };
  if (local || !pool.length) return unpack(job);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(fallback, 5000);
    pending.set(job.id, { job, resolve, reject, timer });
    pool[job.id % pool.length].postMessage(job);
  });
}

// Retry a transient local read once, using the main thread on retry.
export async function loadPacket(zone, name, layout) {
  try {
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
