import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

// Vertical post witnesses, offline only. Most poles have a circular or
// tapered riser, sometimes above a low pedestal. Follow lower polygon
// edges across packet boundaries. A door mullion or an incomplete wall
// does not provide a closed ring at the base of the riser.
export function postRings(grade){
  const groups=new Map();
  const mm=x=>Math.round(x*1000);
  function add(owner,p,a,b,c) {
    let az=p[a+2],bz=p[b+2],cz=p[c+2];
    // Choose the edge at the lower end irrespective of the triangle winding.
    if(az>bz&&az>cz){const k=a;a=c;c=k;}
    else if(bz>az&&bz>cz){const k=b;b=c;c=k;}
    az=p[a+2];bz=p[b+2];cz=p[c+2];
    const h=cz-az;
    if(h<2.15||h>22||Math.abs(az-bz)>.0006)return;
    const x=p[a],y=p[a+1],u=p[b],v=p[b+1],t=p[c],s=p[c+1];
    const d2=(u-x)**2+(v-y)**2;
    if(d2<.00008||d2>.126||Math.min((t-x)**2+(s-y)**2,(t-u)**2+(s-v)**2)>.19*.19)return;
    if(grade&&(az>1.36||az<-.65)){
      const h0=grade(x,y);
      if(az>h0+1.37||az<h0-.68)return;
    }
    const key=owner+'/'+mm(az)+'/'+mm(cz);
    let g=groups.get(key);
    if(!g){g={owner,z:az,top:cz,edges:[]};groups.set(key,g);}
    g.edges.push(x,y,u,v);
  }
  function finish(){
    const out=[];
    for(const {owner,z,top,edges}of groups.values()){
      if(edges.length<20)continue;
      const vertices=new Map();
      function vertex(x,y){
        const id=mm(x)*10000000+mm(y);
        let pt=vertices.get(id);
        if(!pt){pt={x,y,edges:[]};vertices.set(id,pt);}
        return pt;
      }
      for(let k=0;k<edges.length;k+=4){
        const f=vertex(edges[k],edges[k+1]),r=vertex(edges[k+2],edges[k+3]);
        if(f!==r&&!f.edges.includes(r)){f.edges.push(r);r.edges.push(f);}
      }
      for(const v of vertices.values()){
        if(v.visited)continue;
        const loop=[v];v.visited=true;
        let skip=false;
        for(let i=0;i<loop.length;i++){
          const t=loop[i];
          if(t.edges.length!==2)skip=true;
          for(const p of t.edges)if(!p.visited){p.visited=true;loop.push(p);}
        }
        const n=loop.length;
        if(skip||n<5||n>48)continue;
        const x=loop.reduce((s,p)=>s+p.x,0)/n,y=loop.reduce((s,p)=>s+p.y,0)/n;
        const r=Math.hypot(v.x-x,v.y-y),side=2*r*Math.sin(Math.PI/n);
        if(r<.041||r>.26)continue;
        if(loop.some(t=>Math.abs(Math.hypot(t.x-x,t.y-y)-r)>.0015||
          t.edges.some(p=>Math.abs(Math.hypot(t.x-p.x,t.y-p.y)-side)>.002)))continue;
        out.push({owner,x,y,z,top,r,n});
      }
    }
    groups.clear();
    return out;
  }
  return {add,finish};
}

// Read declared survey anchors from the same source tree as this packet.
// Their ID protects the real object, never an exemption for missing paving.
export async function surveyedPosts(base){
  const root=base+'/src/world/campus/';
  const optional=file=>fs.existsSync(root+file)?import(pathToFileURL(root+file)):{};
  const {westCollege}=await optional('streets/college-west-survey.js');
  const {supports=[]}=await optional('downtown/streets/college-masts.js');
  const {signals=[],lights=[]}=await optional('downtown/streets/college-profile.js');
  return [...(westCollege?.standards??[]).flat(),...supports.flat(),...signals,...lights]
    .map(([id,x,y])=>({id,x,y}));
}

// Select an exact support triangle first. An asphalt backing below a garden,
// footway or median remains insufficient unless the upper finish is exposed
// in concentric samples outside the shaft and any small plinth.
export function postSites(records,ways,sample,grade,report,anchors=[]){
  const stats={rings:records.length,surveyed:anchors.length,matched:0,roadside:0,review:0,errors:0};
  const motor=ways.filter(s=>!['footway','pedestrian','path','steps','construction','cycleway'].includes(s.kind));
  const matched=new Set(),round=t=>Math.round(t*1000)/1000;
  for(const {owner,x,y,z,top,r,n}of records){
    const survey=anchors.find(a=>(a.x-x)**2+(a.y-y)**2<.02**2);
    if(survey)matched.add(survey);
    const h=grade(x,y);
    // Short guard rails and tall, thin downpipes belong to another test.
    if(!survey&&(r<.069||top-h>14.5||top-h<3.45||z>h+1.37||z<h-.68))continue;
    const centre=sample(x,y,h);
    if(!centre?.surface||centre.green)continue;
    let inner=0,outer=0,projected=0,city=0,lane=0;
    for(const distance of [.36,.59,.81,1.12]){
      for(let k=0;k<12;k++){
        const theta=k*Math.PI/6;
        const q=sample(x+distance*Math.cos(theta),y+distance*Math.sin(theta),h);
        if(!q?.surface)continue;
        projected++;
        if(!q.exposed)continue;
        if(distance<.6)inner++;else outer++;
        if(q.city)city++;
        if(q.lane)lane++;
      }
    }
    // A centre on a platform edge can see the same exposed half-circle
    // at both radii. Require additional support beyond that half-plane.
    if(inner+outer<18||projected<29||!survey&&Math.max(inner,outer)<15)continue;
    stats.roadside++;
    let near=Infinity,street=null;
    for(const s of motor){
      const dx=x-s.x,dy=y-s.y,t=Math.max(0,Math.min(s.length,dx*s.dx+dy*s.dy));
      const d=(dx-t*s.dx)**2+(dy-t*s.dy)**2;
      if(d<near){near=d;street=s;}
    }
    if(!street)continue;
    const gap=z-centre.z;
    const baseAbove=gap>.069&&gap<.25&&inner>=15&&outer>=10;
    const singleLane=near<=1.35**2&&outer>=13;
    const exposed=inner>=12&&outer>=10;
    const approach=baseAbove&&(city>=5||lane>=5||near<=4**2);
    if(!(survey||approach||singleLane||exposed&&(city>=8||lane>=8)))continue;
    const severe=!survey&&(singleLane&&(inner>=17||outer>=18)||inner>=22&&(city>=14||lane>=14));
    if(severe)stats.errors++;else stats.review++;
    report(owner,x,y,{z:round(z),height:round(top-z),radius:round(r),sides:n,
      road:centre.road,deckZ:round(centre.z),inner,outer,projected,city,lane,
      axis:street.id,street:street.name,distance:round(Math.sqrt(near)),pole:survey?.id},
      severe?'error':'review');
  }
  stats.matched=matched.size;
  for(const p of anchors)if(!matched.has(p)){
    stats.errors++;
    report(null,p.x,p.y,{pole:p.id},'error');
  }
  return stats;
}

// Preserve short base castings and leaning lamps. A tilted pole has no
// constant-Z rim. Verify BOTH closed rings of each frustum in 3D, then
// require a second, connected length with the same axis. The surveyed
// point still has to match the physical foot to within 20 mm.
export function jointedPosts(anchors,grade) {
  const local=new Map(),spans=new Map();
  const key=(x,y)=>Math.floor(x)*32768+Math.floor(y);
  for(const site of anchors){
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const k=key(site.x+i,site.y+j);
      if(!local.has(k))local.set(k,[]);
      local.get(k).push(site);
    }
  }
  function add(owner,p,a,b,c){
    const near=local.get(key(p[a],p[a+1]));
    if(!near)return;
    if(p[a+2]>p[b+2])[a,b]=[b,a];
    if(p[b+2]>p[c+2])[b,c]=[c,b];
    if(p[a+2]>p[b+2])[a,b]=[b,a];
    const lo=p[a+2],hi=p[c+2];
    if(hi-lo>18 || hi-lo<1.45 || Math.min(p[b+2]-lo,hi-p[b+2])>.035)return;
    const lower=p[b+2]-lo<hi-p[b+2],j=lower?a:c;
    const len=Math.hypot(p[j]-p[b],p[j+1]-p[b+1]);
    if(len<.01||len>.3)return;
    for(const site of near){
      if(Math.hypot(p[a]-site.x,p[a+1]-site.y)>.52||
         Math.hypot(p[c]-site.x,p[c+1]-site.y)>.72)continue;
      if(!spans.has(site))spans.set(site,[]);
      const list=spans.get(site);
      let row=list.find(r=>r.owner===owner&&Math.abs(r.lo-lo)<.04&&Math.abs(r.hi-hi)<.04);
      if(!row){row={owner,lo,hi,base:[],tip:[],faces:[]};list.push(row);}
      row.faces.push([a,b,c].map(i=>[p[i],p[i+1],p[i+2]]));
      (lower?row.base:row.tip).push([p[j],p[j+1],p[j+2]],[p[b],p[b+1],p[b+2]]);
    }
  }
  const vertex=p=>p.map(x=>Math.round(x*1000)).join('/');
  function rim(edges){
    const key=vertex;
    const groups=new Map();
    for(let i=0;i<edges.length;i+=2){
      for(const j of [i,i+1]){
        const p=edges[j],id=key(p);
        if(!groups.has(id))groups.set(id,{p,links:new Set()});
        groups.get(id).links.add(key(edges[j===i?i+1:i]));
      }
    }
    const n=groups.size;
    if(n<6||n>32||Array.from(groups.values()).some(q=>q.links.size!==2))return;
    const pts=Array.from(groups.values(),q=>q.p);
    const [x,y,z]=[0,1,2].map(i=>pts.reduce((s,p)=>s+p[i],0)/n);
    const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
    const r=dist(pts[0],[x,y,z]),side=2*r*Math.sin(Math.PI/n);
    if(r<.035||r>.26)return;
    for(const {p,links} of groups.values()){
      if(Math.abs(dist(p,[x,y,z])-r)>.0015)return;
      for(const id of links)if(Math.abs(dist(p,groups.get(id).p)-side)>.002)return;
    }
    return {x,y,z,n,r,pts,groups};
  }
  // Each unique side face must share its two longitudinal edges with
  // neighbours. Two intact rims alone could hide a split or twisted body.
  function closed(faces,a,b) {
    const triangles=new Set(),edges=new Map();
    for(const face of faces){
      const ids=face.map(vertex),key=[...ids].sort().join('|');
      if(triangles.has(key))continue;
      triangles.add(key);
      const lo=ids.filter(i=>a.groups.has(i)),hi=ids.filter(i=>b.groups.has(i));
      if(lo.length*hi.length!==2||new Set(ids).size!==3)return false;
      for(const l of lo)for(const h of hi){
        const p=a.groups.get(l).p,q=b.groups.get(h).p;
        // No side may run through the opposite half of the shaft.
        if((p[0]-a.x)*(q[0]-b.x)+(p[1]-a.y)*(q[1]-b.y)+(p[2]-a.z)*(q[2]-b.z)<=0)return false;
        const k=l+'|'+h;
        edges.set(k,(edges.get(k)||0)+1);
      }
    }
    return triangles.size===2*a.n&&edges.size===2*a.n&&Array.from(edges.values()).every(n=>n===2);
  }
  function finish(records){
    for(const [site,list] of spans){
      if(records.some(p=>Math.hypot(site.x-p.x,site.y-p.y)<.02))continue;
      const candidates=[];
      for(const q of list){
        const a=rim(q.base),b=rim(q.tip);
        if(!a||!b||a.n!==b.n||!closed(q.faces,a,b))continue;
        const dx=(b.x-a.x)/(b.z-a.z),dy=(b.y-a.y)/(b.z-a.z);
        if(Math.hypot(dx,dy)>.11)continue;
        // Both end faces must be normal to the measured sloping axis.
        if([a,b].some(u=>u.pts.some(([x,y,z])=>Math.abs(x*dx+y*dy+z-(u.x*dx+u.y*dy+u.z))>.0015)))continue;
        candidates.push({a,b,owner:q.owner,dx,dy});
      }
      for(const {a,b,owner,dx,dy} of candidates){
        if(Math.hypot(a.x-site.x,a.y-site.y)>=.02||Math.abs(a.z-grade(site.x,site.y))>.32)continue;
        const next=candidates.find(p=>p.owner===owner&&p.b.z-a.z>3.45&&
          Math.hypot(p.dx-dx,p.dy-dy)<.006&&Math.abs(p.a.r-b.r)<.006&&
          Math.hypot(p.a.x-b.x,p.a.y-b.y,p.a.z-b.z)<.004);
        if(!next)continue;
        records.push({owner,x:a.x,y:a.y,z:a.z,top:next.b.z,r:a.r,n:a.n,segments:2});
        break;
      }
    }
    spans.clear();
    return records;
  }
  return {add,finish};
}
