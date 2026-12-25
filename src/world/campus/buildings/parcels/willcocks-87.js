import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 87,
  kind: McBean,
  low: 55.31,
  high: 62.52,
  front: -19.6,
  cutoff: -29.05,
  rear: -40.65,
  plate: 7.06,
  peak: 2.72,
  bayLow: 57.01,
  bayHigh: 60.89,
  bayOut: 1.46,
  porch: 'w',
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
