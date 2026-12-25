import { Plot, Turner } from '../house-roofs.js';
export const parcel = {
  no: 88,
  kind: Turner,
  low: 42.36,
  high: 47.89,
  front: 18.29,
  cutoff: 27.94,
  rear: 40.4,
  plate: 6.68,
  peak: 1.82,
  bayLow: 42.67,
  bayHigh: 45.82,
  bayOut: 0.86,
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
