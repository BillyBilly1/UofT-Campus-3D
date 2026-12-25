import { Plot, Robert } from '../house-roofs.js';
export const parcel = {
  no: 118,
  kind: Robert,
  low: -18.55,
  high: -12.31,
  front: -12.11,
  cutoff: -22.58,
  rear: -32.63,
  plate: 6.83,
  peak: 2.37,
  bayLow: -18.27,
  bayHigh: -14.45,
  bayOut: 1.45,
  porch: 'h',
};
export default function site(p = parcel) {
  return new Plot(
    p.no,
    p.kind,
    p.low,
    p.high,
    p.front,
    p.cutoff,
    p.rear,
    p.plate,
    p.peak,
    p.bayLow,
    p.bayHigh,
    p.bayOut,
    p.porch,
    p.exposed,
  );
}
