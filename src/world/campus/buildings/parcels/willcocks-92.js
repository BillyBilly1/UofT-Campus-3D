import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 92,
  kind: McCurdy,
  low: 31.46,
  high: 36.75,
  front: 18.63,
  cutoff: 28.55,
  rear: 32.86,
  plate: 6.79,
  peak: 2.68,
  bayLow: 33.19,
  bayHigh: 36.47,
  bayOut: 0.93,
  porch: 't',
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
