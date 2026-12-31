// Cross sections of actual opaque and glazed surfaces. A recorded breach
// locates the surface. It never supplies a wall. If a doorway is opened or
// the wall moves, only slices of the current model can block this walk.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {east,north} from '../../src/simulation/spadina-origin.js';
const marketFile=new URL('../../assets/Campus/survey/market-wall-probes.json',import.meta.url);
const filename=new URL('../../assets/Campus/survey/wall-probes.json',import.meta.url);
export function readProbes(filenameOverride=filename){
  return new Map(JSON.parse(fs.readFileSync(filenameOverride)));
}
export function probesFrom(report,market=false){
  const targets=new Map();
  for(const {severity,object,objectName,points} of report.issues){
    if(severity!=='error'||!(market?/^H\d+$/:/^A\d+$/).test(object))continue;
    if(!targets.has(objectName))targets.set(objectName,new Map());
    const values=targets.get(objectName);
    for(const {x,y,z} of points){
      const v=[x,y,z].map(k=>Math.round(k*1e4)/1e4);
      values.set(v.join('/'),v);
    }
  }
  return Array.from(targets,([name,q])=>[name,[...q.values()]]);
}
// Keep observations in linked-world coordinates for reviewers. Test them
// against the surviving local mesh after district ownership has been applied.
// A retired facade produces no segments even when an old probe is retained.
export function marketWallSlices(mesh,probes=readProbes(marketFile),log=true){
  const local=new Map(Array.from(probes,([name,points])=>[
    name,points.map(([x,y,z])=>[x-east,y-north,z])
  ]));
  return wallSlices(mesh,local,log).map(([x,y,u,v,h])=>
    [x+east,y+north,u+east,v+north,h].map(Math.fround));
}
export function combineProbes(...sources){
  const all=new Map();
  for(const source of sources)for(const [name,rows] of source){
    if(!all.has(name))all.set(name,new Map());
    const unique=all.get(name);
    for(const p of rows){
      if(p.length!==3||!p.every(Number.isFinite))throw Error('Bad facade probe '+name);
      unique.set(p.join('/'),p);
    }
  }
  return Array.from(all,([name,p])=>[name,[...p.values()]]);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const [input,output,scope]=process.argv.slice(2);
  if(!input||!output||input===output||scope&&scope!=='--market')
    throw Error('Expected <reviewed report.json> <probes.json> [--market]');
  const rows=probesFrom(JSON.parse(fs.readFileSync(input)),scope==='--market');
  if(!rows.length)throw Error('No confirmed static street crossings in report');
  const merged=combineProbes(fs.existsSync(output)?readProbes(output):[],rows);
  fs.writeFileSync(output,'[\n'+merged.map(r=>'  '+JSON.stringify(r)).join(',\n')+'\n]\n');
}
function distance(row,p){
  const [x,y,u,v]=row;
  const dx=u-x,dy=v-y;
  const t=Math.max(0,Math.min(1,((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy)));
  return Math.hypot(x+t*dx-p[0],y+t*dy-p[1]);
}
// One signal at a given body height can lie on either triangle of
// a wall. Coalesce its full contiguous cross section along the actual
// vertical plane. Never join across an unmeshed opening.
export function sliceGroup(probes){
  const planes=Map.groupBy(probes,q=>q[2]);
  const rows=new Map();
  for(const [z,pts] of planes){
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    rows.set(z,{l:Math.min(...xs)-32,r:Math.max(...xs)+32,b:Math.min(...ys)-32,t:Math.max(...ys)+32,pts,pieces:[]});
  }
  function add(x,y,z,u,v,w,a,b,c){
    if(z>w){[x,u]=[u,x];[y,v]=[v,y];[z,w]=[w,z];}
    if(w>c){[a,u]=[u,a];[b,v]=[v,b];[c,w]=[w,c];}
    if(z>w){[x,u]=[u,x];[y,v]=[v,y];[z,w]=[w,z];}
    if(c-z<.001)return;
    const minX=Math.min(x,u,a),maxX=Math.max(x,u,a),minY=Math.min(y,v,b),maxY=Math.max(y,v,b);
    for(const [h,r]of rows){
      if(h<z||h>=c||minX>r.r||maxX<r.l||minY>r.t||maxY<r.b)continue;
      const t=(h-z)/(c-z),p=h<w?(h-z)/(w-z):(h-w)/(c-w);
      const X=x+t*(a-x),Y=y+t*(b-y),U=h<w?x+(u-x)*p:u+(a-u)*p,V=h<w?y+(v-y)*p:v+(b-v)*p;
      if((X-U)**2+(Y-V)**2<1e-10)continue;
      r.pieces.push([X,Y,U,V,h]);
    }
  }
  function finish(out) {
    for(const {pieces,pts} of rows.values()){
      // Tall context meshes may span an entire district. Test the
      // expanded segment bounds first. The exact witness test and full
      // collinear chains stay unchanged, including at page boundaries.
      const edges=pieces.filter(line=>{
        const l=Math.min(line[0],line[2])-.0015,r=Math.max(line[0],line[2])+.0015;
        const b=Math.min(line[1],line[3])-.0015,t=Math.max(line[1],line[3])+.0015;
        return pts.some(p=>p[0]>=l&&p[0]<=r&&p[1]>=b&&p[1]<=t&&distance(line,p)<.0015);
      });
      for(const line of edges){
        const [x,y,u,v,z]=line, d=Math.hypot(u-x,v-y);
        const s=(u-x)/d,t=(v-y)/d;
        let low=0,high=d;
        const spans=[];
        for(const [p,q,r,h]of pieces){
          if(Math.abs((p-x)*t-(q-y)*s)>.0002||Math.abs((r-x)*t-(h-y)*s)>.0002)continue;
          const m=(p-x)*s+(q-y)*t,n=(r-x)*s+(h-y)*t;
          spans.push([Math.min(m,n),Math.max(m,n)]);
        }
        spans.sort((a,b)=>a[0]-b[0]);
        let l=Infinity,r=-Infinity;
        for(const [a,b]of spans){
          if(a>r+.0003){l=a;r=b;}
          else r=Math.max(r,b);
          if(l<=.0003&&r>=d-.0003){low=l;high=r;}
        }
        const segment=[x+low*s,y+low*t,x+high*s,y+high*t,z].map(Math.fround);
        if(segment[0]>segment[2]||segment[0]===segment[2]&&segment[1]>segment[3])segment.splice(0,4,...segment.slice(2,4),...segment.slice(0,2));
        if(Math.hypot(segment[0]-segment[2],segment[1]-segment[3])<.0001)continue;
        out.set(segment.join('/'),segment);
      }
    }
  }
  return {add,finish};
}
export function wallSlices(mesh,probes=readProbes(),log=true){
  const out=new Map(),owners=new Set();
  const {pages,words,length,size}=mesh.core.raw;
  for(let k=0;k<mesh.groups.length;k++){
    const [name,start]=mesh.groups[k],end=mesh.groups[k+1]?.[1]??length;
    if(!probes.has(name))continue;
    const scope=sliceGroup(probes.get(name)),before=out.size;
    for(let i=start;i<end;i+=3){
      const j=Math.floor(i/size),a=(i%size)*12;
      if(words[j][a+11])continue;
      const b=(a+12)%(size*12),c=(b+12)%(size*12);
      const A=pages[j],B=b?A:pages[j+1],C=c>b?B:pages[j+1];
      scope.add(A[a],A[a+1],A[a+2],B[b],B[b+1],B[b+2],C[c],C[c+1],C[c+2]);
    }
    scope.finish(out);
    if(before!==out.size)owners.add(name);
  }
  if(log)console.log('Street facade slices',out.size,'groups',owners.size,'of',probes.size);
  return [...out.values()];
}
