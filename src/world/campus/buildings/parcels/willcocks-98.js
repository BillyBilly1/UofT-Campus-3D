import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 98,
  kind: McCurdy,
  low: 14.84,
  high: 20.21,
  front: 18.42,
  cutoff: 28.48,
  rear: 33.1,
  plate: 6.76,
  peak: 2.74,
  bayLow: 16.68,
  bayHigh: 19.96,
  bayOut: 0.91,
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
