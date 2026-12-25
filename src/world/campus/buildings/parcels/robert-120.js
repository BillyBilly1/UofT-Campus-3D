import { Plot, Robert } from '../house-roofs.js';
export const parcel = {
  no: 120,
  kind: Robert,
  low: -12.31,
  high: -6.08,
  front: -12.11,
  cutoff: -22.58,
  rear: -32.63,
  plate: 6.83,
  peak: 2.37,
  bayLow: -10.17,
  bayHigh: -6.38,
  bayOut: 1.45,
  porch: 's',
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
