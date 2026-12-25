import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 101,
  kind: McBean,
  low: 9.34,
  high: 15.08,
  front: -19.52,
  cutoff: -29.46,
  rear: -36.74,
  plate: 7.31,
  peak: 2.86,
  bayLow: 10.23,
  bayHigh: 13.53,
  bayOut: 1.48,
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
