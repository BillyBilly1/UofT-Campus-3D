import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 96,
  kind: McCurdy,
  low: 20.21,
  high: 25.58,
  front: 18.57,
  cutoff: 28.48,
  rear: 32.96,
  plate: 6.76,
  peak: 2.74,
  bayLow: 20.49,
  bayHigh: 23.82,
  bayOut: 0.92,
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
