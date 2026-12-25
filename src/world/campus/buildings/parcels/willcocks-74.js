import { Plot, OLeary } from '../house-roofs.js';
export const parcel = {
  no: 74,
  kind: OLeary,
  low: 89.64,
  high: 94.83,
  front: 14.94,
  cutoff: 25.58,
  rear: 30.61,
  plate: 7.43,
  peak: 3.23,
  bayLow: 91.51,
  bayHigh: 94.62,
  bayOut: 1.08,
  porch: 'r',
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
