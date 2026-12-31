// Mapped outside face at the ground floor. Keep the entrances in the same
// frame as the projecting Bay Street auditorium and the Elm service access.
export const elm=[1259.722,-798.411],dock=[1259.56,-773.51],
  nw=[1287.198,-725.058],sw=[1287.374,-773.406],
  eastCorner=[1326.774,-798.033],bayEnd=[1326.512,-726.138];
export const northEdge=[bayEnd,[1320.872,-726.158],[1320.868,-724.958],
  [1307.868,-725.006],[1307.88,-728.078],[1304.78,-728.088],[1304.794,-732.018],
  [1297.694,-732.046],[1297.868,-725.044],[1295.758,-725.052],[1295.76,-725.852],
  [1289.306,-725.876],[1289.302,-724.856],nw];
function face([x,y],[u,v]){
  const w=Math.hypot(u-x,v-y),dx=(u-x)/w,dy=(v-y)/w;
  return (a,d)=>[x+dx*a-dy*d,y+dy*a+dx*d];
}
const south=face(elm,eastCorner), frontage=face(eastCorner,bayEnd),alley=face(nw,sw);
export const gilganPlan=[elm,
  ...[[1.48,9.811],[15.014,21.879]].flatMap(([a,b])=>[south(a,-.111),south(a+.207,.166),south(b-.21,.166),south(b,-.111)]),
  south(26.39,-.067),eastCorner,frontage(13.42,-.075),frontage(13.43,-.39),
  frontage(13.63,-.39),frontage(13.64,-.068),frontage(16.32,-.082),frontage(16.33,-.396),
  frontage(16.52,-.396),frontage(16.53,-.069),frontage(19.31,-.077),frontage(19.32,-.475),
  frontage(19.87,-.475),frontage(19.88,-.042),frontage(20.242,-.04),
  ...Array.from({length:13},(_,k)=>{
    const theta=1.5*Math.PI+(k-6)*.115;
    return frontage(21.435+1.235*Math.cos(theta),.952+1.235*Math.sin(theta));
  }),
  frontage(22.76,-.056),frontage(23.04,-.368),frontage(23.25,-.368),
  frontage(24.17,-.116),frontage(35.558,-.116),frontage(37.58,-.069),
  ...northEdge,alley(.154,-.035),alley(9.09,-.094),alley(33.2,-.094),alley(48.28,-.033),sw,dock];

