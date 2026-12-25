import { Plot, StCroix } from '../house-roofs.js';
export const parcel = {
  no: 126,
  kind: StCroix,
  low: 5.08,
  high: 10.57,
  front: -14.43,
  cutoff: -23.42,
  rear: -30.51,
  plate: 7.01,
  peak: 2.65,
  bayLow: 5.3,
  bayHigh: 8.67,
  bayOut: 0.84,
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
