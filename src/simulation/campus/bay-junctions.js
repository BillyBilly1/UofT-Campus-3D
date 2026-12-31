// Shared metre stations at Surrey, Grenville, Bay and the Yonge returns.
// Slabs are partitioned at the same gradient knots in tools/roads/bay.py.
import {baySurvey} from './bay-survey.js';
const clamp=t=>Math.max(0,Math.min(t,1));
export function bayLevel(kind,x,y) {
  if(y>=-11) {
    const bloor=clamp((y-596.4)/16.72);
    const east=clamp((x-1354.6)/13.4);
    if (kind==='walk'||kind==='score'||kind==='back')
      return .166+.01*bloor+.014*clamp((x-1354.6)/4.9)+.112*clamp((x-1359.5)/8.5);
    // Three different western surveys. Irwin meets its own shallow
    // ramp before crossing the lane to the east of St Joseph.
    if(y>237.15&&y<277&&x>1348.4)
      return .134-(.018-.004*8/54)*clamp((x-1348.4)/8.6);
    const west=y>=400?.038*clamp((1320-x)/20.17):
      -.005*clamp((1325-x)/(1325-(y<30?1315.79:y<173?1299.83:1310)));
    return .134+.067*east+west-.025*bloor;
  }
  if(kind==='bank')return .169;
  if(kind==='apron')return x<1340?.153:.149;
  if(kind==='drive')return .165;
  const east=clamp((x-1354.6)/13.4);
  if(kind==='stock'||kind==='joint')return .166;
  if(kind==='walk'){
    return .166+.014*clamp((x-1354.6)/4.9)+.112*clamp((x-1359.5)/8.5)
        +.016*clamp((-382.61-y)/4);
  }
  if(y< -382.61)return .134+.04*clamp((-387.51-y)/3.99);
  const west=clamp((1316-x)/(1316-(y< -260?1299.64:1288.42)));
  return .134+.067*east+(y< -260?-.008:.008)*west;
}
function contains(x,y,ring) {
  let hit=false,a=ring.at(-1);
  for(const b of ring) {
    if((a[1]>y)!==(b[1]>y)&&x<a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))hit=!hit;
    a=b;
  }
  return hit;
}
const key=(x,y)=>(Math.floor(x/12)+2048*Math.floor(y/12));
const cells=new Map();
for(const [kind,rings] of baySurvey.layers) {
  const x=rings[0].map(p=>p[0]),y=rings[0].map(p=>p[1]);
  for(let u=Math.floor(Math.min(...x)/12);u<=Math.floor(Math.max(...x)/12);u++)
    for(let v=Math.floor(Math.min(...y)/12);v<=Math.floor(Math.max(...y)/12);v++) {
      const id=u+2048*v;
      if(!cells.has(id))cells.set(id,[]);
      cells.get(id).push({kind,rings});
    }
}
export function bayJunction(x,y) {
  if(x<1283||x>1395.85||y< -393.031||y>613.12)return;
  for(const {kind,rings} of cells.get(key(x,y))??[]) {
    if(contains(x,y,rings[0])&&!rings.slice(1).some(r=>contains(x,y,r)))return kind==='ink'||kind==='amber'?'road':kind==='score'||kind==='back'?'walk':kind;
  }
}
export function bayJunctionZ(x,y){
  const kind=bayJunction(x,y);
  if(kind)return bayLevel(kind,x,y);
}
