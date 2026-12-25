import { Plot, Robert } from '../house-roofs.js';
export const parcel = {
  no: 114,
  kind: Robert,
  low: -31.31,
  high: -25.21,
  front: -11.22,
  cutoff: -22.04,
  rear: -32.25,
  plate: 7.16,
  peak: 2.52,
  bayLow: -29.31,
  bayHigh: -25.42,
  bayOut: 1.39,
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
