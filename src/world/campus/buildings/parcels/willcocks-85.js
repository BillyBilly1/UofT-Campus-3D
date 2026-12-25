import { Plot, Clements } from '../house-roofs.js';
export const parcel = {
  no: 85,
  kind: Clements,
  low: 68.67,
  high: 74.49,
  front: -19.23,
  cutoff: -29.1,
  rear: -35.2,
  plate: 7.51,
  peak: 3.13,
  bayLow: 68.9,
  bayHigh: 72.61,
  bayOut: 1.54,
  porch: 0,
  exposed: 2,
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
