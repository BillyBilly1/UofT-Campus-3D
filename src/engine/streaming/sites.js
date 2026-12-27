// Build once on the packet worker. Transforms are immutable. Keep the
// district's original per-model order so subsequent partial uploads of
// instanced batches and the authored LOD thresholds remain deterministic.
export function siteIndex(data, models, far, color) {
  const grid = new Map(),
    placements = new Float32Array((data.length / 9) * 10);
  const capacity = new Uint32Array(models),
    trees = [];
  for (let i = 0; i < data.length; i += 9) {
    const tree = data[i + 7] < far;
    if (tree) trees.push(i);
    else {
      const a = Math.floor(data[i] / 32),
        b = Math.floor(data[i + 1] / 32);
      const key = a + 65536 * b;
      if (!grid.has(key)) grid.set(key, { cx: a * 32 + 16, cy: b * 32 + 16, offsets: [] });
      grid.get(key).offsets.push(i);
    }
    const k = (i / 9) * 10,
      placement = placements;
    capacity[data[i + 7]]++;
    placement[k] = data[i];
    placement[k + 1] = data[i + 1];
    placement[k + 2] = data[i + 2];
    placement[k + 3] = data[i + 5];
    placement[k + 4] = Math.cos(data[i + 3]);
    placement[k + 5] = Math.sin(data[i + 3]);
    placement[k + 6] = data[i + 4];
    if (tree) {
      const mark = data[i + 8];
      placement[k + 7] = mark ? (mark & 16 ? 0.564 : 1) : 0;
      placement[k + 8] = (mark & 15) * 0.113;
      placement[k + 9] = 0.085 * Math.sin(data[i] * 5.18 + data[i + 1] * 3.742);
    } else if (color) color.setHex(data[i + 8]).toArray(placement, k + 7);
    else placement[k + 7] = placement[k + 8] = placement[k + 9] = 1;
  }

  // Transfer a single slab of indices, including the non-tree grid.
  const indices = new Uint32Array(data.length / 9);
  indices.set(trees);
  const blocks = [];
  let offset = trees.length;
  for (const block of grid.values()) {
    indices.set(block.offsets, offset);
    const end = offset + block.offsets.length;
    blocks.push({ cx: block.cx, cy: block.cy, offsets: indices.subarray(offset, end) });
    offset = end;
  }
  return { placements, capacity, trees: indices.subarray(0, trees.length), blocks };
}
