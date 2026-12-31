// Survey-derived curves used by both the draw mesh and walkable surfaces.
export const TAU = Math.PI * 2;
export const near = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
export const between = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
export const disk = (x, y, r, n = 48, s = r) =>
  Array.from({ length: n }, (_, i) => [x + r * Math.cos(TAU * i / n), y + s * Math.sin(TAU * i / n)]);
// Normal offsets are taken along the corner bisector. The outer corners
// of adjacent sections meet, even at the two tight turns of the north tip.
export function inset(line, distance, closed = false) {
  const n = line.length;
  const normal = (i,j) => {
    const a=line[(i+n)%n], b=line[(j+n)%n], k=1/near(a,b);
    return [(a[1]-b[1])*k,(b[0]-a[0])*k];
  };
  return line.map(([x,y],i) => {
    const a = i || closed ? normal(i-1,i) : normal(0,1),
      b = i<n-1 || closed ? normal(i,i+1) : normal(n-2,n-1);
    const d = distance / Math.max(.38, 1 + a[0]*b[0] + a[1]*b[1]);
    return [x+d*(a[0]+b[0]),y+d*(a[1]+b[1])];
  });
}

