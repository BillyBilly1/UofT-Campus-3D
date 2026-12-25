// Independent wall targets keep their own projection and validity. A
// long facade can exchange priority with a cross street without changing
// texture slots. Never fade an old reflection on a new plane.
import { samePlane } from '../streaming/panes.js';
export class WallHistory {
  constructor() {
    this.slots = [0, 1].map(() => ({ patch: null, strength: 0, request: null, target: 0, fresh: false }));
  }
  update(primary, secondary, fill, elapsed, reset = false) {
    const slots = this.slots;
    const step = Math.min(1, Math.max(0.001, elapsed) / 0.29);
    for (const s of slots) {
      s.request = null;
      s.target = 0;
      s.fresh = false;
      if (reset) {
        s.patch = null;
        s.strength = 0;
      }
    }
    const match = (patch) => slots.find((s) => samePlane(s.patch, patch));
    function request(slot, patch, weight) {
      if (!slot || !patch) return;
      slot.fresh = !slot.patch;
      slot.request = patch;
      slot.target = weight;
    }
    const a = match(primary),
      b = match(secondary);
    if (a) request(a, primary, 1);
    if (b && b !== a) request(b, secondary, fill);
    const empty = () => slots.find((s) => !s.patch && !s.request);
    if (!a && primary) request(empty(), primary, 1);
    if (!b && secondary && fill > 0) request(empty(), secondary, fill);
    for (const s of slots) {
      const delta = s.target - s.strength;
      s.strength = reset ? s.target : s.strength + Math.max(-step, Math.min(delta, step));
      if (s.request) s.patch = s.request;
      if (!s.strength) s.patch = null;
    }
    return slots;
  }
}
