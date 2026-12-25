import { Plot, Volkes } from '../house-roofs.js';
export const parcel = {
  no: 86,
  kind: Volkes,
  low: 48.56,
  high: 54.22,
  front: 18.39,
  cutoff: 28.32,
  rear: 36.18,
  plate: 7.13,
  peak: 2.05,
  bayLow: 50.52,
  bayHigh: 53.94,
  bayOut: 0.99,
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
