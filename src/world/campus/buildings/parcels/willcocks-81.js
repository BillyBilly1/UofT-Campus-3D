import { Plot, Clements } from '../house-roofs.js';
export const parcel = {
  no: 81,
  kind: Clements,
  low: 82.76,
  high: 89.7,
  front: -19.27,
  cutoff: -29.5,
  rear: -36.81,
  plate: 7.47,
  peak: 3.07,
  bayLow: 83.27,
  bayHigh: 87.12,
  bayOut: 1.47,
  porch: 'h',
  exposed: 3,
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
