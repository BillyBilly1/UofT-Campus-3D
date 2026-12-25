import { Plot, Doctors } from '../house-roofs.js';
export const parcel = {
  no: 592,
  kind: Doctors,
  low: -21.92,
  high: -15.74,
  front: 123.14,
  cutoff: 112.23,
  rear: 103.49,
  plate: 6.97,
  peak: 2.53,
  bayLow: -21.65,
  bayHigh: -17.94,
  bayOut: 1.22,
  porch: 't',
  exposed: 2,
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
