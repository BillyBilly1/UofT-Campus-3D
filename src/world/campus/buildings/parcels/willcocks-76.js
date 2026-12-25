import { Plot, CarvedPair } from '../house-roofs.js';
export const parcel = {
  no: 76,
  kind: CarvedPair,
  low: 83.89,
  high: 89.64,
  front: 15.87,
  cutoff: 25.62,
  rear: 30.14,
  plate: 7.33,
  peak: 2.82,
  bayLow: 85.58,
  bayHigh: 89.45,
  bayOut: 0.99,
  porch: 'b',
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
