import { unpack } from './packet.js';

self.onmessage = async ({ data }) => {
  const { id, layout } = data;
  try {
    const result = await unpack(data);
    const transfer = [];
    if (!layout) transfer.push(result);
    else if (result.length) {
      // All non-skin attributes are views into one packet.
      transfer.push(result[0].positions.buffer);
      for (const mesh of result) if (mesh.ids) transfer.push(mesh.ids.buffer, mesh.weights.buffer);
    }
    self.postMessage({ id, result }, transfer);
  } catch (error) {
    self.postMessage({ id, error: error.message });
  }
};
