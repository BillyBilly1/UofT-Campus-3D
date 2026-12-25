import { Plot, Robert } from '../house-roofs.js';
export const parcel = {
  no: 110,
  kind: Robert,
  low: -44.12,
  high: -37.97,
  front: -11.94,
  cutoff: -22.42,
  rear: -32.85,
  plate: 6.93,
  peak: 2.39,
  bayLow: -43.88,
  bayHigh: -40.21,
  bayOut: 1.35,
  porch: 'b',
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
