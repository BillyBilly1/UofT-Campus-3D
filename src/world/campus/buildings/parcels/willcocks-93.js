import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 93,
  kind: McBean,
  low: 34.87,
  high: 40.79,
  front: -19.37,
  cutoff: -28.84,
  rear: -37.08,
  plate: 7.12,
  peak: 2.9,
  bayLow: 35.55,
  bayHigh: 38.98,
  bayOut: 1.48,
  porch: 's',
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
