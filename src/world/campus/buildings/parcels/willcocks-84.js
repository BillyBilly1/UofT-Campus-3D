import { Plot, EastLane } from '../house-roofs.js';
export const parcel = {
  no: 84,
  kind: EastLane,
  low: 54.92,
  high: 62.32,
  front: 17.18,
  cutoff: 27.68,
  rear: 33.58,
  plate: 7.92,
  peak: 3.24,
  bayLow: 57.57,
  bayHigh: 62.14,
  bayOut: 1.74,
  porch: 's',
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
