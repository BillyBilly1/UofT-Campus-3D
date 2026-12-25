import { Plot, Robert } from '../house-roofs.js';
export const parcel = {
  no: 112,
  kind: Robert,
  low: -37.97,
  high: -31.84,
  front: -11.94,
  cutoff: -22.42,
  rear: -32.48,
  plate: 6.93,
  peak: 2.39,
  bayLow: -35.95,
  bayHigh: -32.12,
  bayOut: 1.36,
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
