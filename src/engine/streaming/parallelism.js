// Reserve CPU capacity for rendering, input, the browser GPU process and
// compositor. Avoid making a second large set of inflight buffers on phones.
export function workerBudget(cores = 4, memory = 0) {
  const cap = memory && memory <= 4 ? 2 : 8;
  return Math.max(1, Math.min(cap, Math.floor(cores / 2)));
}

// Outline and lighting packets take much longer than small street cells.
// Choose an idle worker first, rotating ties, then the least queued bytes.
export function lightest(pool, id) {
  let best = pool[id % pool.length];
  for (let k = 1; best.bytes > 0 && k < pool.length; k++) {
    const lane = pool[(id + k) % pool.length];
    if (lane.bytes < best.bytes) best = lane;
  }
  return best;
}
