// Positive d is towards D'Arcy. Keep the railing plan, tread breaks and
// surveyed front edge in one place for geometry, walking and route tests.
export const hallRails=[.794,3.163];
export function hallLevel(u,d){
  if(d<0||d>2.133||u<.626||u>3.42)return;
  if(d<=.801)return .618;
  if(u>=1.377&&u<=2.284)return .618-(d-.801)*(.457/1.332);
  return .618-.115*Math.ceil((d-.801)/.444);
}
export function hallBarriers(at,rings){
  for(const [a,b,c,d] of [[.035,.711,3.425,3.522],[3.491,11.944,3.425,3.522],
    [.162,.65,1.695,2.19],[3.375,3.863,1.695,2.19],...hallRails.map(x=>[x-.036,x+.036,.112,2.192])])
    rings.push([at(a,-c),at(a,-d),at(b,-d),at(b,-c)]);
}
