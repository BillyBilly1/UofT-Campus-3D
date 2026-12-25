import { Plot, CarvedPair } from '../house-roofs.js';
export const parcel = {
  no: 78,
  kind: CarvedPair,
  low: 78.5,
  high: 83.89,
  front: 15.87,
  cutoff: 25.62,
  rear: 30.08,
  plate: 7.33,
  peak: 2.82,
  bayLow: 78.66,
  bayHigh: 81.97,
  bayOut: 1.13,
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
