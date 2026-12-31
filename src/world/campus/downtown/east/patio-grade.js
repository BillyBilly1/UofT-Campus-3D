// James forecourt terrain, registered to the crossing at X=1470.75.
// 2023 TRCA ground returns at y -1302 put the street at ~89.28–89.32 m
// and the approach at ~88.60–88.65 m. The two sculpted beds separate
// the sloped middle aisle from the lower side plazas. No V-shaped cuts
// in the shared landscape. Keep the edge at street level.
import {inside,closeTo,within} from './navigation.js';
export const highCourt=.218,lowCourt=-.451;
export const arc=(x,y,a,b,r,n)=>Array.from({length:n+1},(_,i)=>{
  const t=(a+(b-a)*i/n)*Math.PI/180;return [x+Math.cos(t)*r,y+Math.sin(t)*r];
});
export const petals=[
  arc(1479.505,-1294.904,140,298,5.544,32),
  arc(1479.216,-1310.837,132,58,5.911,23),
];
const [a,b]=petals;
export const nw=-1285.818,sw=-1318.707,westX=1470.75,eastX=1488.687;
export const northLight=a[0][1],southLight=b[0][1];
export const rampOutline=[
  [westX,southLight],...b,[eastX,b.at(-1)[1]],
  [eastX,a.at(-1)[1]],...a.slice().reverse(),[westX,northLight],
];
export const sidePlazas=petals.map(line=>[...line,[eastX,line.at(-1)[1]],[eastX,line[0][1]]]);
export const returns=petals.map(line=>[[1473.539,line[0][1]],line[0]]);
export const stationsRamp=[
 [westX,highCourt],[1473.646,highCourt],[1475.127,.109],[1477.511,-.088],
 [1480.113,-.292],[1482.113,lowCourt],[eastX,lowCourt],
];
export function rampLevel(x) {
  if(x<=1473.646)return highCourt;
  for(let j=2;j<stationsRamp.length;j++){
    const [a,h]=stationsRamp[j-1],[b,k]=stationsRamp[j];
    if(x<=b)return h+(k-h)*(x-a)/(b-a);
  }
  return lowCourt;
}
export const rises=5;
export const stepTape=[
 [[1473.608,northLight],[1473.426,-1288.274],[1473.377,nw]],
 [[1473.611,southLight],[1473.432,-1308.46],[1473.337,-1311.598],
   [1473.692,-1314.215],[1474.456,-1316.707],[1475.327,sw]],
];
export const stepDepth=.331;
export const riser=k=>highCourt-(highCourt-lowCourt)*k/rises;
function heightOutside(x,y,k){
  const row=stepTape[k];
  for(let j=1;j<row.length;j++){
    const [u,a]=row[j-1],[v,b]=row[j];
    if(k?y>=b:y<=b){
      const start=u+(v-u)*(y-a)/(b-a);
      return riser(Math.min(rises,Math.max(0,Math.ceil((x-start)/stepDepth))));
    }
  }
  return highCourt;
}
export function patioSurface(x,y){
  if(x<westX||x>eastX||y<sw||y>nw)return highCourt;
  if(y>=northLight)return heightOutside(x,y,0);
  if(y<=southLight)return heightOutside(x,y,1);
  if(x>1482.12)return lowCourt;
  if(x<1473.608)return highCourt;
  if(y< -1304.89&&inside(x,y,sidePlazas[1]))return lowCourt;
  if(y> -1300.462&&inside(x,y,sidePlazas[0]))return lowCourt;
  return rampLevel(x);
}
export function patioRail(x,y){
  return x>=1473.107&&x<=1475.764&&returns.some(segment=>closeTo(x,y,segment,.372,false));
}
// Blend the difference between the two surveyed entrance datums only
// on the public indoor aisle. Keep the facade and both drums level.
export const matEnd=1491.33;
export const jamesWalk=x=>lowCourt+(.325-lowCourt)*Math.max(0,Math.min(1,(x-matEnd)/(1508.82-matEnd)));

