// Design Haus replaced the four civic solids at College and Huron in 2017.
// © OpenStreetMap contributors, way 985019125, ODbL 1.0. Shared by geometry and walk.
export const designHaus = [
  [312.72,-413.49],[314.44,-411.99],[336.94,-412.29],[337.02,-410.34],
  [341.69,-410.45],[341.65,-428.89],[337.17,-428.79],[337.08,-434.83],
  [341.74,-434.92],[341.51,-454.43],[331.69,-454.2],[331.91,-444.61],
  [312.37,-444.31],[312.46,-436.19],[312.17,-436.18],
];
export function collegeRowSolid(x,y){
  if(x<310.45||x>342.04||y< -454.7||y> -410.03)return;
  let inside=false;
  for(let i=0,j=designHaus.length-1;i<designHaus.length;j=i++){
    const [a,b]=designHaus[i], [u,v]=designHaus[j];
    if((b>y)!==(v>y)&&x<a+(u-a)*(y-b)/(v-b))inside=!inside;
    const t=Math.max(0,Math.min(1,((x-a)*(u-a)+(y-b)*(v-b))/((u-a)**2+(v-b)**2)));
    if((x-a-(u-a)*t)**2+(y-b-(v-b)*t)**2<.24**2)return true;
  }
  return inside;
}
