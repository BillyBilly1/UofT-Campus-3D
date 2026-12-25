import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 100,
  kind: McCurdy,
  low: 9.47,
  high: 14.84,
  front: 18.28,
  cutoff: 28.48,
  rear: 36.21,
  plate: 6.76,
  peak: 2.74,
  bayLow: 9.7,
  bayHigh: 12.96,
  bayOut: 0.96,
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
