// Use the callback clock rather than timers or a GPU fence. Accept only
// stable integer refresh divisors. For example, never alternate 16/33 ms
// for 48 on a 60 Hz display. The browser can itself cap RAF at 60 Hz.
export class Pacing {
  constructor() {
    this.limit = 60;
    this.hz = 0;
    this.intervals = [];
    this.last = 0;
    this.presented = -Infinity;
    this.period = 0;
  }
  rate(limit) {
    if (!limit || !this.hz) return 0;
    const divisor = Math.round(this.hz / limit);
    return divisor > 1 && Math.abs(this.hz / divisor - limit) < 0.9 ? this.hz / divisor : 0;
  }
  set(limit) {
    this.limit = limit;
    const rate = this.rate(limit);
    this.period = rate ? 1000 / rate : 0;
    this.presented = -Infinity;
  }
  due(t) {
    const elapsed = t - this.last;
    this.last = t;
    if (elapsed > 250) {
      this.intervals.length = 0;
      this.presented = -Infinity;
    }
    if (elapsed > 2 && elapsed < 50) this.intervals.push(elapsed);
    if (this.intervals.length === 90) {
      const s = this.intervals.sort((a, b) => a - b),
        dt = s[12];
      const refresh = Math.round(1000 / dt);
      if (Math.abs(dt - s[54]) < 0.65 && Math.abs(this.hz - refresh) > 1) {
        this.hz = refresh;
        this.set(this.limit);
      }
      s.length = 0;
    }
    if (t - this.presented < this.period - 0.7) return false;
    this.presented = t;
    return true;
  }
  cycle() {
    const choices = [60];
    if (this.rate(48) || this.hz === 48) choices.push(48);
    if (this.rate(30)) choices.push(30);
    choices.push(0);
    this.set(choices[(choices.indexOf(this.limit) + 1) % choices.length]);
  }
}
