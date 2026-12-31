// Koffler House, 13 Bancroft. The west band is level with the
// forecourt. Its last 4.013 m return to the actual brick pavement.
export const walk13={
  front:192.523, slab:200.517, slope:203.1, end:207.113,
  south:-99.813, north:-96.917, top:.184, toe:.0234, bed:.021,
};
export function kofflerApron(x,y){
  const w=walk13;
  if(x<w.front||x>w.end||y<w.south||y>w.north)return;
  const t=Math.max(0,(x-w.slope)/(w.end-w.slope));
  return w.top+(w.toe-w.top)*t;
}
