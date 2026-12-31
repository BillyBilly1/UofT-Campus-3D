import {closedConic,halfConic} from './ellipse.js';
// Fit the ordered boundary, not its bounding box. An affine transform of
// regular angles covers projected discs and elliptical end caps at any
// heading. Positive winding excludes traffic-island holes and inside bends.
// For odd counts there is no sample at the apex: use the mean of the two
// neighbouring samples and undo its cosine shrinkage.
const angleTable = Array.from({length:129},(_,n) => n < 4 ? [] :
  Array.from({length:n+1},(_,j) => [Math.cos(Math.PI*j/n), Math.sin(Math.PI*j/n)]));
const tolerance = .034;
const valid = (r,s,det) => r >= .55 && r <= 22 && s >= .45*r && s <= 2.4*r && det > .8*r*s;
function disc(loop) {
  const n=loop.length;
  if (n<6 || n>256) return;
  let x=0,y=0,rx=0,ry=0,sx=0,sy=0;
  for (let j=0;j<n;j++) {
    const [u,v]=loop[j],t=2*Math.PI*j/n,c=Math.cos(t),s=Math.sin(t);
    x+=u; y+=v; rx+=u*c; ry+=v*c; sx+=u*s; sy+=v*s;
  }
  x/=n; y/=n; rx*=2/n; ry*=2/n; sx*=2/n; sy*=2/n;
  const r=Math.hypot(rx,ry),s=Math.hypot(sx,sy);
  if (!valid(r,s,rx*sy-ry*sx)) return;
  for (let j=0;j<n;j++) {
    const [u,v]=loop[j],t=2*Math.PI*j/n,c=Math.cos(t),h=Math.sin(t);
    if(Math.hypot(u-x-rx*c-sx*h,v-y-ry*c-sy*h)>tolerance)return;
  }
  return {x,y,r,s,n,closed:true};
}
export function* caps(loop,open=false,knownHub=false) {
  if(loop.length<5)return;
  const last=loop.at(-1),first=loop[0];
  if(Math.hypot(last[0]-first[0],last[1]-first[1])<.001)loop=loop.slice(0,-1);
  const whole=!open&&(disc(loop)??closedConic(loop));
  if(whole){yield {...whole,index:0};return;}
  const point=i=>loop[i%loop.length];
  const limit=Math.min(loop.length-1,angleTable.length-1);
  for(let i=0;i<loop.length;i++){
    const [a,b]=point(i),[e,f]=point(i+1),[g,h]=point(i+2);
    if((e-a)*(h-b)-(f-b)*(g-a)<=0)continue;
    const firstLength=(e-a)**2+(f-b)**2;
    const bound=open?Math.min(limit,loop.length-1-i):limit;
    for(let n=bound;n>=4;n--){
      const [c,d]=point(i+n),x=(a+c)/2,y=(b+d)/2,rx=a-x,ry=b-y;
      const rr=rx*rx+ry*ry;
      if(rr<.55**2||rr>22**2)continue;
      const table=angleTable[n],mid=n>>1;
      const [u,v]=point(i+mid),[p,q]=(n&1)?point(i+mid+1):[u,v];
      const scale=.5/table[mid][1],sx=(u+p-2*x)*scale,sy=(v+q-2*y)*scale;
      const [cos,sin]=table[1];
      const aligned=Math.abs(e-x-rx*cos-sx*sin)<=tolerance&&Math.abs(f-y-ry*cos-sy*sin)<=tolerance;
      const r=Math.sqrt(rr),s=Math.hypot(sx,sy);
      let matched=aligned && valid(r,s,rx*sy-ry*sx);
      for(let j=1;matched && j<n;j++){
        const [px,py]=point(i+j),[k,l]=table[j];
        if(Math.hypot(px-x-rx*k-sx*l,py-y-ry*k-sy*l)>tolerance){matched=false;break;}
      }
      const hit=matched?{x,y,r,s,n}:halfConic(point,i,n,x,y,rx,ry,rr,firstLength,knownHub);
      if(hit){yield {...hit,index:i};i+=n-1;break;}
    }
  }
}
export function atCellBoundary(x,y,u,v){
  return Math.floor(x/64)!==Math.floor(u/64)||Math.floor(y/64)!==Math.floor(v/64);
}
// Isolated gates for confirmed defects. The raster remains a warning for a
// possible bridge or traffic island until the two layers are disambiguated.
export const controls=[
  ['Bridgman Ave',-77,1704],['College tracks',653,-400.7],
  ['Wellesley W',1264,8],['St Joseph',1331,158],
  ['St Mary',1301,367],['Russell',35,-187],['Robert',0,-299],
  ['McCaul',693,-431],['Sussex',19,387],['Classic',168.47,105.46],
  ['Russell at Spadina',60.35,-187.33],['Dupont',-137.23,1556.71],
  ['Spadina north',136.77,504.71],['Spadina portal',137.27,494.71],
  ['Spadina cut',137.27,419.21],['Sussex junction',133.77,388.21],
  ['Tower Road',704.27,186.71],['Back Campus',703.27,160.21],
  ['College west crossing',94.27,-378.29],['College threshold',75.27,-376.79],
  ['Spadina east link',162.77,296.21],['Spadina ramp junction',162.77,487.21],
  ['Crescent south turn',215.27,-197.79],['Crescent north turn',215.77,-186.29],
  ['St Mary east',1347.27,366.21],['Irwin',1425.77,239.21],
  ['Ursula west grade',218.27,-192.29],['Ursula east grade',233.27,-192.29]
];

// Rasterize in the same sampling frame as audit.js. A scanline's odd
// crossings lie inside the road, including road polygons with island holes.
export function interiorMask(polygons,left,bottom,width,height) {
  const mask=new Uint8Array(width*height);
  for(const rings of polygons){
    const scan=new Map();
    for(const ring of rings)for(let i=0;i<ring.length;i++){
      let [x,y]=ring[i],[u,v]=ring[(i+1)%ring.length];
      if(y===v)continue;
      if(y>v)[x,y,u,v]=[u,v,x,y];
      const last=Math.min(height,Math.ceil((v-bottom)*2-.417));
      for(let r=Math.max(0,Math.ceil((y-bottom)*2-.417));r<last;r++){
        const q=x+(u-x)*(bottom+(r+.417)/2-y)/(v-y);
        if(!scan.has(r))scan.set(r,[]);
        scan.get(r).push(Math.ceil((q-left)*2-.536));
      }
    }
    for(const [r,hits]of scan){
      hits.sort((a,b)=>a-b);
      if(hits.length%2)throw Error('Unpaired city boundary at '+(bottom+(r+.417)/2));
      for(let i=0;i<hits.length;i+=2){
        const a=Math.max(0,hits[i]),b=Math.min(width,hits[i+1]);
        if(b>a)mask.fill(1,r*width+a,r*width+b);
      }
    }
  }
  return mask;
}

// Samples use 4,000 counts per metre, common origin. Compare the exposed
// paving where a concrete apron climbs above old asphalt. Never use turf,
// walls, roofs, a detached bridge or a missing sample to bridge a kerb gap.
export function travellingHeight(road,upper,kind) {
  if(!road)return 0;
  if((kind===3||kind===6)&&upper>=road&&upper-road<=.23*4000)return upper;
  return road;
}
