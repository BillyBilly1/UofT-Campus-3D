import { Plot, McCurdy } from '../house-roofs.js';
export const parcel = {
  no: 94,
  kind: McCurdy,
  low: 26.17,
  high: 31.46,
  front: 18.63,
  cutoff: 28.55,
  rear: 35.76,
  plate: 6.79,
  peak: 2.68,
  bayLow: 26.42,
  bayHigh: 29.69,
  bayOut: 0.94,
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
