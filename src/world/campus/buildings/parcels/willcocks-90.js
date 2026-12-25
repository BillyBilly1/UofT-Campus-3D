import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 90,
  kind: McCurdy,
  low: 36.75,
  high: 42.03,
  front: 18.63,
  cutoff: 28.55,
  rear: 36.87,
  plate: 6.79,
  peak: 2.68,
  bayLow: 38.49,
  bayHigh: 41.82,
  bayOut: 0.97,
  porch: 0,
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
