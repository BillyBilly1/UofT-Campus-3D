import { Plot, StCroix } from '../house-roofs.js';
export const parcel = {
  no: 128,
  kind: StCroix,
  low: 10.57,
  high: 16.05,
  front: -14.43,
  cutoff: -23.42,
  rear: -30.51,
  plate: 7.01,
  peak: 2.65,
  bayLow: 12.42,
  bayHigh: 15.84,
  bayOut: 0.84,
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
