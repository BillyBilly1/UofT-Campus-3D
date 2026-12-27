// East door centre and stair limits, shared by the model and walking surface.
export const bahenStair = { x: 448.49, y: -267.68, radius: 3.98, run: 5.96, tread: 0.4, rise: 0.148 };

export function onBahenStair(x, y) {
  const s = bahenStair;
  return x > s.x && x < s.x + s.run && Math.abs(y - s.y) < s.radius;
}
