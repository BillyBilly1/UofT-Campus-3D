import {nbDoor,nbGate} from '../src/simulation/chinatown/thresholds.js';
import {willisonDoor,willisonLobby,willisonGarage} from '../src/simulation/willison-entrance.js';
import {sullivanDoors} from '../src/simulation/sullivan-entrances.js';
import {dundasDoors} from '../src/simulation/dundas-entrances.js';
import {huronDoors} from '../src/simulation/huron-entrances.js';
import {vintageDoors} from '../src/simulation/kensington-heritage.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {districtUnits} from '../src/world/chinatown/spadina-south/district-plan.js';
import {peterDoors} from '../src/world/chinatown/spadina-south/peter20-plan.js';
import {surface} from '../src/simulation/chinatown/scene.js';
// Retain the inexpensive 1/16 m flood fill behind each shop, but recover
// the actual outer boundary from the final built triangles for each door.
// Axes s and n run along and out from the glass. The output uses ordinary
// axis-aligned site boxes, so walking, sweep tests and guides agree.
import {rowDoors,mezcalNorth} from '../src/world/chinatown/spadina-south/market-row-site.js';
import {edgeLots} from '../src/world/chinatown/spadina-south/edge-plan.js';

// 130, stone lobby and art shop. Recover the separate planes from
// actual geometry, including the recessed transom and both sets of pulls.
export function fashionDoors(){
  const [,,r]=edgeLots.find(([id])=>id===136556);
  const [x0,y0]=r[1],dx=r[2][0]-x0,dy=r[2][1]-y0;
  const t=Math.hypot(dx,dy),c=dx/t,s=dy/t;
  return [[.27+.22*.54,.45,1.862],[.49+.51*.34,.89,2.11]].map(([f,d,w])=>({
    x:x0+dx*f-s*d,y:y0+dy*f+c*d,s,c,w,d,z:.145,spacing:.00008
  }));
}
export function districtDoors(){
  const [, ,r]=edgeLots.find(([id])=>id===136986);
  const [x0,y0]=r[2],dx=r[3][0]-x0,dy=r[3][1]-y0;
  const t=Math.hypot(dx,dy),c=dx/t,s=dy/t;
  return districtUnits.map(([id,,,u,w,plane])=>{
    const d=plane+.419;
    return {id,x:x0+c*u-s*d,y:y0+s*u+c*d,s,c,w,d,z:.138};
  });
}
// OID 137098. Trace the entire Queen W frontage on its surveyed
// tangent. Using the full depth of the double doors includes both
// sets of display mullions and prevents clipping the brass pulls.
function eastQueen(){
  const x0=418.059-east,y0=-1462.102-north;
  const len=Math.hypot(13.335,.019),c=-13.335/len,s=-.019/len;
  const u=len*.5,d=.316;
  return {x:x0+c*u-s*d,y:y0+s*u+c*d,s,c,w:len-.244,d,z:.145,spacing:.00005};
}
function queen(){
  const [, ,r]=edgeLots.find(([id])=>id===137502);
  const [x0,y0]=r[3],dx=r[0][0]-x0,dy=r[0][1]-y0;
  const w=Math.hypot(dx,dy),s=dy/w,c=dx/w;
  // Two full-height lights and two pairs of hinged leaves along Queen.
  return [[2.182,.157,3.1],[7.369,.082,2.415],[12.269,.157,3.724],[18.39,.082,2.417]].map(([u,d,w])=>
    ({x:x0+c*u-s*d,y:y0+s*u+c*d,s,c,w,d,z:.145}));
}
function crop(points,i,value,sign){
  const out=[];
  let a=points.at(-1);
  for(const b of points){
    const l=(a[i]-value)*sign,r=(b[i]-value)*sign;
    if(l*r<0)out.push(a.map((v,j)=>v+(b[j]-v)*l/(l-r)));
    if(r>=0)out.push(b);
    a=b;
  }
  return out;
}
// Rasterize only the narrow threshold along its dominant city axis. Each
// column carries the maximum outward extent, including brass pulls, slim
// transoms at waist height and oblique brick jambs. Depth samples are
// never used as clearance: the controller applies player radius once.
function opening({x,y,s,c,z,d,w,spacing=.0003}){
  const horizontal=Math.abs(c)>=Math.abs(s),bevel=Math.min(Math.abs(c),Math.abs(s))>.18;
  const side=horizontal?-Math.sign(c):Math.sign(s),span=w*.5+.147;
  const lip=d+.209,heel=-.176;
  const local=(u,n)=>[x+c*u+s*n,y+s*u-c*n];
  const corners=[local(-span,lip),local(span,lip),local(span,heel),local(-span,heel)];
  const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
  const l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),t=Math.max(...ys);
  const a=bevel?-span:horizontal?l:b, step=bevel?.000092:spacing;
  const hit=new Float64Array(Math.ceil(((bevel?span:horizontal?r:t)-a)/step)+2).fill(-Infinity);
  function include(X,Y,Z,U,V,W,A,B,C){
    const proj=(i,j,k)=>[(i-x)*c+(j-y)*s,(i-x)*s-(j-y)*c,k];
    let pts=[proj(X,Y,Z),proj(U,V,W),proj(A,B,C)];
    for(const [i,v,f] of [[0,-span,1],[0,span,-1],[1,heel,1],[1,lip,-1],[2,z+.28,1],[2,z+1.8,-1]]){
      pts=crop(pts,i,v,f);
      if(!pts.length)return;
    }
    const axis=([u,n])=>{
      if(bevel)return [u,n];
      const [X,Y]=local(u,n);
      return horizontal?[X,side*Y]:[Y,side*X];
    };
    let p=axis(pts.at(-1));
    for(const point of pts){
      const q=axis(point), [j,k]=q[0]>p[0]?[p,q]:[q,p];
      const start=Math.max(0,Math.floor((j[0]-a)/step));
      const end=Math.min(hit.length-1,Math.floor((k[0]-a)/step));
      for(let i=start;i<=end;i++){
        const u=a+step*(i+(k[1]<j[1]?0:1));
        const f=k[0]===j[0]?0:Math.min(1,Math.max(0,(u-j[0])/(k[0]-j[0])));
        const z=k[0]===j[0]?Math.max(k[1],j[1]):j[1]+(k[1]-j[1])*f;
        if(z>hit[i])hit[i]=z;
      }
      p=q;
    }
  }
  function install({walls,width,left,bottom,R},boxes){
    let count=0;
    for(let i=0;i<hit.length;){
      if(!Number.isFinite(hit[i])){i++;continue}
      let j=i+1,lo=hit[i],hi=hit[i];
      while(j<hit.length&&hit[j]>=hi-.0024&&hit[j]<=lo+.0024){
        hi=Math.max(hi,hit[j]);lo=Math.min(lo,hit[j]);j++;
      }
      const u=a+step*i,v=a+step*j,d=side*(hi+lo)*.5;
      const f=Math.min(d,d-side*.091),g=Math.max(d,d-side*.091);
      if(bevel){
        // 594 has a clipped corner. Reducing its returns on a global
        // axis would fill the left-hand recess. Trace the raked profile
        // in the plane of the door before emitting short stair steps.
        const line=(s,t,x,y)=>{
          const start=local(s,t),end=local(x,y);
          // Boxes on a bevel can bridge an open jamb. Put point
          // contacts on the line instead. With a 24 cm player radius
          // the 17 mm maximum chord misses a straight face by <0.16 mm.
          const stride=.017;
          const steps=Math.ceil(Math.hypot(end[0]-start[0],end[1]-start[1])/stride);
          boxes.push({left:start[0],right:start[0],bottom:start[1],top:start[1]});
          for(let k=1;k<=steps;k++){
            const X=start[0]+k*(end[0]-start[0])/steps,Y=start[1]+k*(end[1]-start[1])/steps;
            boxes.push({left:X,right:X,bottom:Y,top:Y});
          }
        };
        line(u,hi,v,hi);
        if(Number.isFinite(hit[j])&&Math.abs(hi-hit[j])>.0024)line(v,hi,v,hit[j]);
      }else boxes.push(horizontal?{left:u,right:v,bottom:f,top:g}:{left:f,right:g,bottom:u,top:v});
      count++;i=j;
    }
    if(!count)throw Error('No sill geometry at '+[x,y]);
    for(let j=Math.floor((b-bottom)*R);j<=Math.ceil((t-bottom)*R);j++)
      for(let i=Math.floor((l-left)*R);i<=Math.ceil((r-left)*R);i++){
        const X=left+i/R-x,Y=bottom+j/R-y,u=X*c+Y*s,n=X*s-Y*c;
        if(Math.abs(u)<span-.038&&n>heel+.038&&n<lip-.039)walls[j*width+i]=0;
      }
  }
  return {l,r,b,t,include,install};
}
export function shopSills(mesh,triangles,raster){
  // Bounds must grow with the actual door set, including new cross
  // streets. The former fixed rectangle excluded doors east of Queen.
  // The 152 mm sill is above the 145 mm Peter/Queen pavement. Use the
  // approach grade to retain the lower glazing bead at ankle height.
  // The landing at 129 has its own raised walking surface.
  const peter=Object.values(peterDoors).map(q=>({...q,z:surface(q.x+.35*q.s,q.y-.35*q.c)}));
  peter.push(eastQueen());
  const streets=[fashionDoors(),queen(),[...Object.values(rowDoors),mezcalNorth],peter,districtDoors(),Object.values(vintageDoors),Object.values(huronDoors),[nbDoor,nbGate],Object.values(sullivanDoors),[willisonDoor,willisonLobby,willisonGarage],Object.values(dundasDoors)].map(rows=>{
    const doors=rows.map(opening);
    return {doors,l:Math.min(...doors.map(d=>d.l)),r:Math.max(...doors.map(d=>d.r)),
      b:Math.min(...doors.map(d=>d.b)),t:Math.max(...doors.map(d=>d.t))};
  });
  const doors=streets.flatMap(g=>g.doors);
  triangles(mesh,(x,y,z,u,v,w,a,b,h)=>{
    if(Math.min(z,w,h)>2.748||Math.max(z,w,h)<.406)return;
    const left=Math.min(x,u,a),right=Math.max(x,u,a);
    const bottom=Math.min(y,v,b),top=Math.max(y,v,b);
    for(const g of streets){
      if(g.l>right||g.r<left||g.b>top||g.t<bottom)continue;
      for(const door of g.doors){
        if(door.l>right||door.r<left||door.b>top||door.t<bottom)continue;
        door.include(x,y,z,u,v,w,a,b,h);
      }
    }
  });
  const start=mesh.boxes.length;
  for(const door of doors)door.install(raster,mesh.boxes);
  console.log('Shop sills',doors.length,'lights and doors,',mesh.boxes.length-start,'wall segments');
}
