import { Plot, PaintedPair } from '../house-roofs.js';
export const parcel = {
  no: 82,
  kind: PaintedPair,
  low: 67.44,
  high: 72.88,
  front: 15.67,
  cutoff: 25.66,
  rear: 30.19,
  plate: 6.94,
  peak: 2.26,
  bayLow: 67.67,
  bayHigh: 70.91,
  bayOut: 0.83,
  porch: 's',
  exposed: 1,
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
