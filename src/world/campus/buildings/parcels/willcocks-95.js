import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 95,
  kind: McBean,
  low: 28.48,
  high: 34.62,
  front: -19.02,
  cutoff: -29.12,
  rear: -36.49,
  plate: 7.19,
  peak: 2.91,
  bayLow: 30.11,
  bayHigh: 33.54,
  bayOut: 1.07,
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
