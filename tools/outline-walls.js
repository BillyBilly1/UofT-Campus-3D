// Short piers around large windows fail a triangle area test, even on
// otherwise continuous walls. Match the original surveyed segments, not
// their AABBs or a replacement prism. Keep the actual masonry and glass.
import { readFileSync } from 'node:fs';
const pierced = new Set([
  139246,138673,139320,137790,139600,139165,139274,139342,138622,138551,
  137718,138322,138328,138547,138621,139168,139169,139214,139215,
  137699,137703,137715,137741,138321,138330,138332,138454,138545,138546,
  138593,138639,138661,138668,138687,138701,138715,139164,139185,139187,
  139193,139205,139207,139244,139266,139268,139355,139737,139790,139791,
]);
export function wallSegments() {
  const bins = new Map();
  const index = (x,y) => (x>>4)+65536*(y>>4);
  for(const [x,y,u,v,z,h,,,id] of JSON.parse(readFileSync('assets/Campus/survey/facades.json'))) {
    if(!pierced.has(id))continue;
    const length=Math.hypot(u-x,v-y);
    if(length<1.7)continue;
    const dx=(u-x)/length,dy=(v-y)/length;
    const wall={x,y,z,h,length,dx,dy};
    for(let a=Math.floor(Math.min(x,u)-2); a<Math.max(x,u)+18; a+=16)
      for(let b=Math.floor(Math.min(y,v)-2); b<Math.max(y,v)+18; b+=16){
        const k=index(a,b);
        if(!bins.has(k))bins.set(k,[]);
        bins.get(k).push(wall);
      }
  }
  return (x,y,z,nx,ny)=>{
    const rows=bins.get(index(x,y));
    if(!rows)return false;
    for(const r of rows){
      if(z<r.z-.15||z>r.h+.15)continue;
      const dx=x-r.x,dy=y-r.y;
      if(Math.abs(dx*r.dy-dy*r.dx)>1.13)continue;
      const s=dx*r.dx+dy*r.dy;
      if(s<-.15||s>r.length+.15)continue;
      const tangent=nx*r.dx+ny*r.dy;
      if(tangent*tangent < .03*(nx*nx+ny*ny))return true;
    }
    return false;
  };
}

// The axis, Yonge and Annex extensions do not all have entries in the
// campus facade survey. Orthographic comparisons identified these returns
// and setbacks. The survey supplies probe lines ONLY. A municipal polygon
// cannot contribute even a single vertex to the building silhouette.
const returns = new Set([
  137816,138719,139594,139595,139596,139597,139598,139599,139601,
  139677,139678,141533,141536,141537,141540,356901,359688,360562,
  360436,360491,357483,357484,359974,360456,359944,356899,356906,
  356523,356524,142118,172848,359158,359157,140013,176370,
]);
function* elevations(){
  yield* JSON.parse(readFileSync('assets/Campus/survey/facades.json'));
  const {rows}=JSON.parse(readFileSync('assets/skyline.json')).Campus;
  for(const row of rows){
    if(!returns.has(row[0]))continue;
    for(let a=row.length-2,b=3;b<row.length;a=b,b+=2)
      yield [row[a]/10,row[a+1]/10,row[b]/10,row[b+1]/10,2.8,row[1]/10+6];
  }
}

// Resolve sub-threshold masonry, glazing and spandrels in the surveyed
// facade's own (station, height) frame. A probe must hit real geometry.
// Open porticoes, passageways and the space below bridges remain empty.
// The near sheet is selected at the surveyed line. Existing detailed
// faces within the window reveal can already block the corresponding ray.
export function wallCoverage(){
  const bins=new Map(), list=[];
  const key=(x,y)=>(x>>4)+65536*(y>>4);
  const density=3;
  for(const [x,y,u,v,b,top] of elevations()){
    const length=Math.hypot(u-x,v-y), z=Math.max(2.8,b)+.1;
    if(length<1.5 || top-z<.5)continue;
    const cols=Math.ceil(length*density),rows=Math.ceil((top-z)*density);
    const wall={x,y,top,z,cols,rows,dx:(u-x)/length,dy:(v-y)/length, pixels:new Int32Array(cols*rows)};
    list.push(wall);
    for(let a=Math.floor(Math.min(x,u)-2);a<Math.max(x,u)+18;a+=16)
      for(let b=Math.floor(Math.min(y,v)-2);b<Math.max(y,v)+18;b+=16){
        const k=key(a,b);
        if(!bins.has(k))bins.set(k,[]);
        bins.get(k).push(wall);
      }
  }
  function cover(index,x,y,z,u,v,j,l,m,n,kept){
    const walls=bins.get(key(x+(u+l)/3,y+(v+m)/3));
    if(!walls)return;
    const low=z+Math.min(0,j,n), high=z+Math.max(0,j,n);
    const distance=kept?1.42:.92;
    for(const p of walls){
      if(low>p.top||high<p.z)continue;
      const q=x-p.x, r=y-p.y;
      const d=q*p.dy-r*p.dx, e=u*p.dy-v*p.dx, f=l*p.dy-m*p.dx;
      if(d+Math.min(0,e,f)>distance||d+Math.max(0,e,f)<-distance)continue;
      const a=q*p.dx+r*p.dy, b=u*p.dx+v*p.dy, c=l*p.dx+m*p.dy;
      const det=b*n-c*j;
      if(Math.abs(det)<.0005)continue;
      const left=Math.max(0,Math.floor((a+Math.min(0,b,c))*density));
      const right=Math.min(p.cols,Math.ceil((a+Math.max(0,b,c))*density));
      if(left>=right)continue;
      const bottom=Math.max(0,Math.floor((low-p.z)*density));
      const top=Math.min(p.rows,Math.ceil((high-p.z)*density));
      for(let h=bottom;h<top;h++)for(let w=left;w<right;w++){
        const k=w+p.cols*h, old=p.pixels[k];
        if(old<0 || (!kept && old))continue;
        const s=(w+.5)/density-a, t=(h+.5)/density+p.z-z;
        const g=(s*n-t*c)/det, k2=(t*b-s*j)/det;
        if(g>=0&&k2>=0&&g+k2<=1&&Math.abs(d+e*g+f*k2)<=distance)
          p.pixels[k]=kept?-1:index+1;
      }
    }
  }
  function missing(){
    const found=new Set();
    for(const {pixels} of list)for(let j=0;j<pixels.length;j++)
      if(pixels[j]>0)found.add(pixels[j]-1);
    return [...found];
  }
  return {cover,missing};
}
