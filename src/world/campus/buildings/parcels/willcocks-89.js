import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 89,
  kind: McBean,
  low: 49.5,
  high: 55.31,
  front: -19.6,
  cutoff: -29.05,
  rear: -40.65,
  plate: 7.06,
  peak: 2.72,
  bayLow: 49.73,
  bayHigh: 53.44,
  bayOut: 1.36,
  porch: 'b',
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
