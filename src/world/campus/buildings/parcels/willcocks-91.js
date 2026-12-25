import { Plot, McBean } from '../house-roofs.js';
export const parcel = {
  no: 91,
  kind: McBean,
  low: 40.79,
  high: 46.77,
  front: -19.37,
  cutoff: -28.84,
  rear: -37.08,
  plate: 7.12,
  peak: 2.9,
  bayLow: 42.55,
  bayHigh: 46.15,
  bayOut: 1.03,
  porch: 's',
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
