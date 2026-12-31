// OSM 30326731, 4663340 and 684635748. East and west carriageways
// coalesce beyond the streetcar tunnel. Values are interpolated at curbs.
import { axisAt,curbAt } from './bloor-road.js';
import { crown } from './site-levels.js';
export const bend=[
  [382.66,131.81,161.68],[396.6,131.81,161.68],[479.48,131.81,161.68],
  [491.35,130.83,161.42],[505.91,130.08,161.04],[515.06,129.52,160.27],
  [529.18,128.26,157.69],[540.41,126.92,154.64],[552.31,125.44,151.09],
  [564.9,124.15,147.83],[573.53,123.76,143.42],[593.2,121.34,139.42],
  [613.76,117.63,135.73],[620.24,116.59,134.42]
];
export function curbs(y) {
  let i=1;
  while(i<bend.length-1&&bend[i][0]<y)i++;
  const [a,l,r]=bend[i-1],[b,u,v]=bend[i],f=(y-a)/(b-a);
  return [l+f*(u-l),r+f*(v-r)];
}
export const sussexStops=[
  {name:'Sussex',north:false,signY:343.43,shelter:[348.12,362.38,4],
   rows:[[341.18,140.93,143.19,.162],[345.84,140.93,143.19,.322],[355.46,140.88,143.19,.322],
     [370.02,140.92,143.19,.322],[376.36,140.94,143.19,.322],[379.4,140.96,142.17,.159]]},
  {name:'Sussex',north:true,signY:373.79,shelter:[351.74,366.44,4],
   rows:[[341.66,149.29,151.42,.322],[349.15,149.29,151.42,.322],[365.13,149.29,151.53,.322],
     [375.44,149.29,151.53,.322],[379.34,150.42,151.53,.159]]}
];
// Two east arms. The west carriageway and the rail trench do not open.
// Toronto Edge of Road 22045, 7199 and 20291, fitted to the adjacent
// campus survey. A row describes the two edges of the asphalt and the
// limits of the adjoining walk. The levels and ramps between surveyed
// sections are interpolated. The retained signal bases constrain the
// flare of the two crossings at Sussex and the southern service lane.
export const eastArms=[[291,304],[481.8,494.2]];
export const sussexFaces=[];
const sections=[];
const mix=(a,b,k)=>a+(b-a)*k;
const curbLevel=x=>.205-.056*Math.max(0,
  x<150?(x-130.37)/1.44:(162.90-x)/1.22);
function returns(rows,position,split) {
  const first=sussexFaces.length;
  function points([x,s,n,y,v,h,w,ramp]) {
    const pt=(y,z)=>[position(x,y),y,z];
    // Ramp the walk at the approach to a crossing, without a vertical
    // lip on the asphalt. Keep a raised kerb beyond the crossing.
    const service=y===291||y===481.8;
    const level=service||x>164.411?w:curbLevel(x);
    const low=service?y+1.08:(x===131.81||x===161.68?382.05:Math.max(y,s-1.08));
    const high=service?v-1.08:v;
    const lip=mix(w,h,ramp);
    const a=[pt(y,level),pt(low,service?lip:level),pt(s,lip),pt(s,h)];
    if(split!=null)a.push(pt(split,h));
    a.push(pt(n,h),pt(n,lip),pt(high,service?lip:w),pt(v,w));
    return a;
  }
  let prev=points(rows[0]);
  for(const row of rows.slice(1)){
    const next=points(row);
    for(let j=1;j<prev.length;j++){
      const a=prev[j-1],b=next[j-1],c=next[j],d=prev[j];
      const type=(j===3||j===prev.length-3)?'curb':(j<3||j>prev.length-3)?'walk':'road';
      for(const [p,q,r]of [[a,b,c],[a,c,d]]){
        const det=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
        if(type==='curb'){
          if(Math.abs(q[2]-p[2])+Math.abs(r[2]-p[2])<1e-8)continue;
          if(q.every((v,i)=>v===p[i])||q.every((v,i)=>v===r[i])||p.every((v,i)=>v===r[i]))continue;
        }else if(det<1e-8)continue;
        sussexFaces.push([p,q,r,type,det]);
      }
    }
    prev=next;
  }
  extent(first);
}
function extent(first){
  const last=sussexFaces.length,vertices=sussexFaces.slice(first).flatMap(f=>f.slice(0,3));
  const xs=vertices.map(p=>p[0]),ys=vertices.map(p=>p[1]);
  sections.push([Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),first,last]);
}
const straight=x=>x;
const southLip=x=>.149-.02*(x-161.68)/(165.4-161.68);
returns([
  [161.68,292.10,302.74],[161.78,292.81,302.18],[162.06,293.36,301.80],
  [162.47,293.68,301.46],[163.08,293.85,301.25],[163.76,293.916,301.18],
  [164.411,293.9235,301.1638],
].map(([x,s,n])=>[x,s,n,291,304,southLip(x),.202,1]),straight);
// The northern lane crosses the break in the surveyed curve at 491.35.
// Keep a row at the break, rather than spanning the chord of the bend.
returns([
  [0,483.05,492.87],[.14,483.48,492.42],[.49,483.91,492.00],
  [1.00,484.20,491.73],[1.76,484.34,491.62],[2.786,484.36,491.60],
].map(([d,s,n])=>[d,s,n,481.8,494.2,.164-.035*d/(165.4-161.42),.203,1]),
  (d,y)=>curbs(y)[1]+d,491.35);
returns([
  [126.38,383.77,392.55,0],[127.24,383.77,392.55,1],
  [129.24,383.77,392.55,1],[130.37,383.67,392.72,1],
  [131.04,383.43,392.98,1],[131.53,383.09,393.51,1],
  [131.81,382.68,394.14,1],
].map(([x,s,n,r])=>[x,s,n,381.19,395.88,.168-.004*Math.max(0,(x-130.37)/1.44),.205,r]),straight);
returns([
  [161.68,382.45,394.15,1],[161.92,382.86,393.51,1],
  [162.31,383.17,393.06,1],[162.90,383.49,392.79,1],
  [163.90,383.73,392.60,1],[165.24,383.77,392.55,1],
  [166.2,383.77,392.55,0],[168.54,383.77,392.55,0],
].map(([x,s,n,r])=>[x,s,n,381.19,395.88,.164+.004*Math.min(1,(x-161.68)/.63),.205,r])
  .concat([[189.34,384.3737,391.6156,381.45,394.0966,.129,.166,0]]),straight);

// Walks south of the two poles descend to the low side of the
// crossing. The south crosswalk is 15 mm below the main plate.
function landing(rows){
  const first=sussexFaces.length;
  for(let i=1;i<rows.length;i++){
    const [a,b]=[rows[i-1],rows[i]];
    for(let j=1;j<a.length;j++)
      for(const [p,q,r]of [[a[j-1],b[j-1],b[j]],[a[j-1],b[j],a[j]]]){
        const det=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
        if(det>1e-8)sussexFaces.push([p,q,r,'walk',det]);
      }
  }
  extent(first);
}
for(const xs of [[126.38,129.24,130.37,131.04,131.53,131.81],
    [161.68,161.92,162.31,162.90,164.411]])
  landing(xs.map(x=>[[x,378.95,x<150?.204:.202],
    [x,380.12,curbLevel(x)],[x,381.19,curbLevel(x)]]));
// The chamfered #698 storefront has a 1.30 m recess between its
// original paving and the Sussex landing. Stop at the stone façade.
landing([[[125.22,395.88,.205],[125.22,395.91,.205]],
         [[126.34,395.88,.205],[126.34,397.03,.189]]]);
landing([[[126.34,395.88,.205],[126.34,397.18,.189]],
         [[129.024,395.88,.205],[129.024,397.18,.189]]]);

// OSM 401129179 and 317741812: the loading pads are part of the walk.
// At each driveway the raised kerb and the ordinary sidewalk both stop.
export const westDrives=[[81.02,131.91,462.22,462.4],[77.41,129.51,515.58,515.12]];
function driveRows(r,t){
  const stations=[t-2.704,t+2.704];
  for(const [y]of bend)if(y>stations[0]&&y<stations[1])stations.push(y);
  return stations.sort((a,b)=>a-b).map(y=>{
    const x=curbs(y)[0];
    return [[r-5.466,y,.165],[x-.8,y,.165],[x,y,.164]];
  });
}
for(const [,r,,t]of westDrives){
  const rows=driveRows(r,t);
  landing([0,1,2].map(i=>rows.map(row=>row[i])));
  for(const sign of [-1,1]){
    const stations=[t+sign*2.704,t+sign*3.704].sort((a,b)=>a-b);
    landing([2.786,.8,0].map(d=>stations.map(y=>{
      const x=curbs(y)[0]-d;
      return [x,y,Math.abs(t-y)>3?.203:d>0?.165:.164];
    })));
  }
}
function approachHeight(x,y){
  for(const [l,r,s,t]of westDrives){
    if(x<l||x>r-5.466||y<t-4||y>t+4)continue;
    const d=Math.abs(y-s-(t-s)*(x-l)/(r-5.466-l));
    if(d<2.478)return .165;
    if(d<=2.704)return .165+.03*Math.min(1,r-5.466-x);
  }
}

export function sussexReturn(x,y){
  for(const [l,s,r,n,first,last]of sections){
    if(x<l||y<s||x>r||y>n)continue;
    for(let i=first;i<last;i++){
      const [a,b,c,type,det]=sussexFaces[i];
      if(type==='curb')continue;
      const u=(x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]);
      const v=(y-a[1])*(b[0]-a[0])-(x-a[0])*(b[1]-a[1]);
      if(u>=-1e-8&&v>=-1e-8&&u+v<=det+1e-8)
        return a[2]+(u*(b[2]-a[2])+v*(c[2]-a[2]))/det;
    }
  }
}
// The importer uses these same boundaries, including both branch lanes.
// A different edge would leave strips of the old .166 m survey across
// the low approaches or a wedge of exposed lawn near the curved portal.
export function sussexFootprints(){
  const box=(l,s,r,n)=>[[l,s],[r,s],[r,n],[l,n]];
  const rows=[395.88,...bend.map(v=>v[0]).filter(y=>y>395.88&&y<529.18),529.18];
  const east=rows.map(y=>[curbs(y)[1]+2.786,y]);
  const west=rows.map(y=>[curbs(y)[0]-2.786,y]);
  return [
    [[125.22,395.88],[129.024,395.88],[129.024,397.18],
     [126.34,397.18],[126.34,397.03],[125.22,395.91]],
    ...westDrives.map(([,r,,t])=>box(r-5.466,t-2.704,r,t+2.704)),
    box(126.7,215.896,168.54,244.67),
    box(126.428,215.896,126.7,245.84),
    box(126.7,244.67,168.54,274.18),box(126.38,245.84,126.7,381.19),
    box(168.54,215.896,196.32,219.15),
    box(126.7,274.18,164.411,381.19),
    [[126.38,381.19],[168.54,381.19],[189.34,381.45],
     [189.34,394.0966],[168.54,395.88],[126.38,395.88]],
    [...east,...west.reverse()],
  ];
}

export function sussexHeight(x,y){
  if(x<134&&y>=458.69&&y<=518.84){
    const drive=approachHeight(x,y)??sussexReturn(x,y);
    if(drive!==undefined)return drive;
  }
  if(x>=121.89&&x<129.024&&y>=397.18&&y<=438.38){
    if(y<403.66&&x>=126.28)return .189;
    if(y>=403.66&&y<409.93)return .192;
    if(y>=409.93&&x>=125.92)return .191;
  }
  if(x>=125.22&&x<=189.34&&y>=274.18&&y<=494.2){
    const hit=sussexReturn(x,y);
    if(hit!==undefined)return hit;
    if(x>=161.68&&x<=164.411&&y<381.19)return .202;
    if(x>=164.411&&x<=165.4&&y>=293.92&&y<=301.17){
      const s=293.94-.020*Math.min(1,(x-161.70)/3.29);
      const n=301.18-.020*Math.min(1,(x-161.74)/3.29);
      if(y>=s&&y<=n)return southLip(x);
    }
    if(x>164&&x<=165.4&&y>=484.36&&y<=491.60){
      return .129+.035*Math.min(1,(165.4-x)/(165.4-curbs(y)[1]));
    }
  }
  if(y>=380&&y<395&&x>=143.265&&x<=149.495)return .164;
  if(y>382.05&&y<382.66&&x>131.81&&x<161.68)
    return .149+.015*(y-382.05)/.61;
  if(y>=613.76 && y<624 && x>=112 && x<=139) {
    const r=curbAt(x), edge=axisAt(x)-r;
    const f=Math.min(1,Math.max(0,(y-613.76)/(edge-613.76)));
    const d=Math.abs(x-(126.68+(124.36-126.68)*f))-(9.05+(8.26-9.05)*f);
    if(y<=edge && d<=0) return .164+(crown(r)-.164)*f;
    if(y<=edge && d<2.78) return .178+(d<.19?.033:.025)*(1-f);
    if(y>edge && d<=0) return crown(y-axisAt(x));
  }
  if(y>=382.66&&y<613.76){
    const [l,r]=curbs(y);
    if(x>=l&&x<=r)return .164;
    if(x>=l-2.786&&x<=r+2.786)return Math.abs(y-388.08)<4.45?.164:.203;
  }
  if(y>340&&y<380&&x>139&&x<152)
    for(const stop of sussexStops)for(let j=1;j<stop.rows.length;j++){
      const [a,l,r,h]=stop.rows[j-1],[b,u,v,k]=stop.rows[j];
      if(y<a||y>b)continue;
      const f=(y-a)/(b-a);
      if(x>=l+f*(u-l)&&x<=r+f*(v-r))return h+f*(k-h);
    }
  if(y>=244&&y<380){
    const c=144.711+1.669*Math.max(0,Math.min(1,(y-244)/110));
    if(Math.abs(x-c)<=3.115)return .164;
  }
  if(y>=215.896&&y<244&&x>=144.33&&x<148.46)return .145;
}
