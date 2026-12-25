import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 97,
  kind: McBean,
  low: 22.47,
  high: 28.48,
  front: -19.02,
  cutoff: -29.12,
  rear: -36.49,
  plate: 7.19,
  peak: 2.91,
  bayLow: 22.93,
  bayHigh: 26.49,
  bayOut: 1.02,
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
