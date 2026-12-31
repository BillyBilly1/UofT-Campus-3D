import { cecil, minsk } from './civic.js';
import { garage, lofts, markers } from './market.js';
import { darcy, oxford, tavern } from './corners.js';
const custom = {
  140466: oxford,
  141256: darcy,
  141254: tavern,
  141244: tavern,
  141160: cecil,
  140213: minsk,
  140522: lofts,
  140535: lofts,
  140658: garage,
};
export function signature(id, r, h) {
  const build = custom[id];
  if (build) build(id, r, h);
  return Boolean(build);
}
export function finish() {
  markers();
}
