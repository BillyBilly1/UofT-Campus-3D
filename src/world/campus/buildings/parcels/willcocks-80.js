import { Plot, PaintedPair } from '../house-roofs.js';
export const parcel = {
  no: 80,
  kind: PaintedPair,
  low: 72.88,
  high: 78.33,
  front: 15.67,
  cutoff: 25.66,
  rear: 30.24,
  plate: 6.94,
  peak: 2.26,
  bayLow: 74.8,
  bayHigh: 78.13,
  bayOut: 0.87,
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
