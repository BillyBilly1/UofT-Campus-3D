import survey from '../../../assets/skyline.json';
import { blocksFor, makeSkyData, outlineData } from '../renderer/horizon-data.js';
import { siteIndex } from './sites.js';
import { Reader, unpack, packViews } from './packet.js';

self.onmessage = async ({ data }) => {
  const { id, layout } = data;
  try {
    if (data.city) {
      const result = makeSkyData(data.city, survey);
      self.postMessage(
        { id, result },
        Object.values(result).map((a) => a.buffer),
      );
      return;
    }
    const result = await unpack(data);
    if (data.sites) {
      const reader = new Reader(result);
      reader.array(Float32Array, reader.number() * 4);
      const places = reader.array(Float32Array, reader.number() * 9);
      reader.check();
      const index = siteIndex(places, data.sites.models, data.sites.far);
      self.postMessage({ id, result: { raw: result, index } }, [
        result,
        index.placements.buffer,
        index.capacity.buffer,
        index.trees.buffer,
      ]);
      return;
    }
    if (data.horizon) {
      const shape = outlineData(result);
      const blocks = blocksFor(shape.xyz);
      const transfer = [...Object.values(shape), blocks.indices].map((a) => a.buffer);
      self.postMessage({ id, result: { ...shape, blocks } }, transfer);
      return;
    }
    const transfer = [];
    if (!layout) transfer.push(result);
    else if (result.length) {
      packViews(result);
      // All non-skin attributes are views into one packet.
      transfer.push(result[0].positions.buffer);
      for (const mesh of result) if (mesh.ids) transfer.push(mesh.ids.buffer, mesh.weights.buffer);
    }
    self.postMessage({ id, result }, transfer);
  } catch (error) {
    self.postMessage({ id, error: error.message });
  }
};
