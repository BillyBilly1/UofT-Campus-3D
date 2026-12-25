import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 99,
  kind: McBean,
  low: 15.08,
  high: 21.99,
  front: -19.52,
  cutoff: -29.46,
  rear: -36.74,
  plate: 7.31,
  peak: 2.86,
  bayLow: 16.64,
  bayHigh: 21.03,
  bayOut: 1.23,
  porch: 't',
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
