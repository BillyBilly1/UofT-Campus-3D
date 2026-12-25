import { Plot, Clements } from '../house-roofs.js';
export const parcel = {
  no: 83,
  kind: Clements,
  low: 74.49,
  high: 80.48,
  front: -19.23,
  cutoff: -29.1,
  rear: -37.37,
  plate: 7.51,
  peak: 3.13,
  bayLow: 76.37,
  bayHigh: 80.19,
  bayOut: 1.45,
  porch: 0,
  exposed: 1,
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
