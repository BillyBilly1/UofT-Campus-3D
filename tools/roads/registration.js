import { transferPair } from './transfers.js';
import {addRanges,campusTriangles} from '../campus-triangles.js';
import {east,north} from '../../src/simulation/spadina-origin.js';
import {caps} from './checks.js';

// A fan with a common elevated hub also escapes a polygon-only check. Link
// consecutive spokes, independent of packet order. Check an affine ellipse
// across the linked rim, not just the circular footprint of a bounding box.
export function fans(){
  const hubs=new Map(),rims=new Map();
  // A frame around an opening and a lower road can have identical XY
  // vertices with opposite winding. Preserve level at *both* cancellation
  // stages, including within one author's group. Fit ellipses only in XY.
  const xyz=(a,b,z)=>Math.round(a*1000)+','+Math.round(b*1000)+','+Math.round(z*1000);
  function edge(id,x,y,u,v,r,s,z1=0,z2=0,z=(z1+z2)/2,finish=0){
    // The two halves of a strip around a crown also make regular
    // hexagons. Cancel shared edges before testing an exposed rim.
    const a=xyz(u,v,z1),b=xyz(r,s,z2);
    if(!rims.delete(id+':'+b+'/'+a))rims.set(id+':'+a+'/'+b,finish);
    const d=Math.hypot(u-x,v-y);
    if(d<.5||d>44||Math.hypot(u-r,v-s)>1.95*d)return;
    const next=Math.hypot(r-x,s-y);
    if(next<.54*d||next>1.86*d)return;
    const key=id+':'+xyz(x,y,z);
    if(!hubs.has(key))hubs.set(key,{x,y,z,id,ring:new Map()});
    hubs.get(key).ring.set(a,[u,v,b,r,s,a]);
  }
  function audit(report){
    // Ear clipping, a noncentral fan and independent triangulation may
    // have no common hub. Trace the actual uncancelled boundary of each
    // group as well. Never bridge an ambiguous fork with a made-up edge.
    const found = new Map();
    const record=(id,x,y,r,s,detail)=>{
      const key=id+':'+Math.round(x*4)+':'+Math.round(y*4);
      const list=found.get(key);
      if(list?.some(([u,v,a,b,z])=>Math.abs(z-detail.z)<.002 && Math.hypot(u-x,v-y)<.04 &&
        Math.abs((a+b)-(r+s))<.16))return;
      if(!list)found.set(key,[]);
      found.get(key).push([x,y,r,s,detail.z]);
      report('radial-mesh',x,y,id,{r,s,...detail});
    };
    // A tile boundary between identical finishes is not an exposed
    // edge, even if the two authors have separate object IDs. A colour
    // change still exposes a patch and must remain eligible for review.
    const shared=new Map();
    for(const [key,finish] of rims) {
      const [a,b]=key.slice(key.lastIndexOf(':')+1).split('/');
      const reverse=finish+':'+b+'/'+a;
      const match=shared.get(reverse);
      if(match) {
        rims.delete(key);
        rims.delete(match);
        shared.delete(reverse);
      } else shared.set(finish+':'+a+'/'+b,key);
    }
    shared.clear();
    for(const {id,x,y,z,ring} of hubs.values()){
      if(ring.size<4)continue;
      for(const row of ring.values()){
        const outline=[],vertices=[];
        let curr=row;
        do{
          outline.push(curr.slice(0,2));vertices.push(curr[5]);
          const last=curr;
          curr=ring.get(curr[2]);
          if(!curr||curr===row){outline.push(last.slice(3,5));vertices.push(last[2]);break;}
        }while(outline.length<257);
        if(outline.length<5)continue;
        const hit=[...caps(outline,curr!==row,true)].find(h=>Math.hypot(h.x-x,h.y-y)<.06);
        if(hit){
          let exposed=0;
          for(let j=1;j<outline.length;j++)
            if(rims.has(id+':'+vertices[j-1]+'/'+vertices[j]))exposed++;
          if(exposed<Math.ceil(hit.n*.6))continue;
          record(id,x,y,hit.r,hit.s,{segments:ring.size,exposed,method:'hub',z});
          break;
        }
      }
    }
    hubs.clear();
    // Check each authored rim and also the union at matching XYZ. A fan
    // may be split between independently emitted parcels or packet cells.
    // Never weld the spans of an overpass to the surface beneath it.
    const links=new Map(),incoming=new Map(),welded=new Map(),branches=[];
    function link(a,b){
      // At a T-joint stop each incoming chain and start *every* outgoing
      // one at this vertex. A diameter may be one edge on the approach
      // and two edges on the fan. Dropping the first chord hides the cap.
      if(links.has(a)){
        if(links.get(a))branches.push([a,links.get(a)]);
        branches.push([a,b]);
        links.set(a,null);
      }else links.set(a,b);
      incoming.set(b,(incoming.get(b)??0)+1);
    }
    for(const entry of rims.keys()){
      const k=entry.lastIndexOf('/'),a=entry.slice(0,k),cut=a.lastIndexOf(':');
      const b=a.slice(0,cut+1)+entry.slice(k+1);
      link(a,b);
      const left=a.slice(cut+1),right=entry.slice(k+1);
      if(!welded.delete(right+'/'+left))welded.set(left+'/'+right,a.slice(0,cut));
    }
    rims.clear();
    function trace(start,joined,branch) {
      const id=start.slice(0,start.lastIndexOf(':'));
      const point=v=>v.slice(v.lastIndexOf(':')+1).split(',').slice(0,2).map(q=>+q/1000);
      const level=k=>+k.slice(k.lastIndexOf(',')+1)/1000;
      const loop=[point(start)],ids=[],grades=[level(start)];
      let a=start,b=branch??links.get(a),multiple=false;
      if (!b)return;
      while (b) {
        links.delete(a);
        if(joined){
          const owner=welded.get(a+'/'+b);
          if(ids.length&&owner!==ids[0])multiple=true;
          ids.push(owner);
        }
        if(b===start)break;
        loop.push(point(b));grades.push(level(b));
        if(incoming.get(b)!==1)break;
        a=b;b=links.get(b);
      }
      const open=b!==start;
      if(loop.length<5||(joined&&!multiple))return;
      for(const hit of caps(loop,open)){
        if(hit.n<5)continue;
        const detail={segments:hit.n,exposed:hit.n,method:'boundary',closed:!!hit.closed,z:grades[hit.index]};
        let primary=id;
        if(joined){
          const used=new Set();
          for(let i=0;i<hit.n;i++)used.add(ids[(hit.index+i)%ids.length]);
          if(used.size<2)continue;
          detail.method='joined-boundary';
          detail.contributors=[...used].sort();
          primary=detail.contributors[0];
        }
        record(primary,hit.x,hit.y,hit.r,hit.s,detail);
      }
    }
    function walk(joined){
      for(const [a,b] of branches)trace(a,joined,b);
      branches.length=0;
      for (const start of links.keys())if(incoming.get(start)!==1)trace(start,joined);
      for (const start of links.keys())trace(start,joined);
      links.clear();incoming.clear();
    }
    walk(false);
    for (const entry of welded.keys()){
      const k=entry.indexOf('/'),a=entry.slice(0,k);
      link(a,entry.slice(k+1));
    }
    walk(true);
    welded.clear();
    return [...found.values()].reduce((n,v)=>n+v.length,0);
  }
  return {edge,audit};
}

// Both independent packets must still encode the same road after shifting
// to the Campus origin. Compare actual Float32 corners, not bounds alone.
// Double-sided blades, joints and vehicles are outside the asphalt sample.
export function registration(read,json,report,panels){
  const sets=[json('Chinatown-groups'),json('Campus-market-groups')];
  const signals=new Map(),surplus=[],courts=new Map(),transfers=[];
  let total=0,miss=0,checked=0;
  for(const [index,groups] of sets.entries()){
    const zone=index?'Campus':'Chinatown',meta=json(zone);
    const spans=new Map();
    for(const [i,g] of groups.entries()){
      if(g.bounds[2]<.5&&g.bounds[5]>-.5)addRanges(spans,g,i);
    }
    const load=k=>read(k.replace('data/Campus/','data/'+zone+'/'));
    for(const {p,material,indices,runs,rgb} of campusTriangles(load,meta,spans)){
      for(const [id,a,b] of runs)for(let k=a;k<b;k+=3){
        const i=indices[k],j=indices[k+1],h=indices[k+2];
        const tag=Math.round(material[i]*10000);
        if((tag!==213&&tag!==214&&tag!==219)||p[i*3+2]<-.002||p[i*3+2]>.32)continue;
        const [u,v,w]=[i,j,h].map(q=>q*3);
        const corner=o=>[index?p[o]:Math.fround(p[o]+east),index?p[o+1]:Math.fround(p[o+1]+north),p[o+2]];
        const xyz=corner(u),l=corner(v),r=corner(w);
        // Threshold in the same Float32 frame. Otherwise identical faces
        // on either side of the cutoff spuriously differ after translation.
        const area=(l[0]-xyz[0])*(r[1]-xyz[1])-(l[1]-xyz[1])*(r[0]-xyz[0]);
        if(area<=1e-8)continue;
        const col=rgb[i]&0xffffff;
        const points=[xyz,l,r];
        const key=id+'/'+tag+'/'+col+'/'+points.map(q=>q.join()).sort().join('/');
        const item={id,points,area:area*.5,tag,col};
        if(index===0){
          const row=signals.get(key);
          if(row)row.count++;
          else signals.set(key,{item,count:1});
          ++total;
        }else{
          ++checked;
          const row=signals.get(key);
          if(row) {
            if(--row.count===0)signals.delete(key);
          } else surplus.push(item);
        }
      }
    }
  }
  function error(item,side) {
    const {id,points,area,residual}=item;
    const [x,y,z]=points[0], size=residual??area;
    report('zone-seam',x,y,'H'+String(id+1).padStart(3,'0'),{
      name:sets[side][id]?.name,z,side:side?'Campus':'Chinatown',area:size,tag:item.tag,
      color:item.col.toString(16)},size>.02?'error':'review');
    miss++;
  }
  function difference(item,side) {
    const name=sets[side][item.id]?.name??'';
    // The service courts and the three Phoebe yard slabs deliberately
    // transfer different footprints. Match exact material and plane before
    // the independent delivered-area comparison. No blanket H-group waiver.
    const flat=z=>item.points.every(p=>Math.abs(p[2]-z)<.00002);
    const yard=name.endsWith('Huron and Phoebe yard lane')&&item.tag===213&&
      ((item.col===0x888579&&(flat(.132)||flat(.139)))||
       (item.col===0xbfb9ac&&flat(.14)));
    const court=name.includes('Spadina service courts ')&&flat(.118);
    // The original east Dundas pours are cut to Beverley and its
    // through lanes in Campus. Only verified horizontal slabs with
    // the original six finishes can use that transfer manifest.
    const dundas=name==='02 Paving / curbs and sidewalks' && item.tag===214 &&
      item.points.every(([x,y,z])=>x>312&&x<501&&y>-1000&&y< -935 && z>.1399&&z<.1461) &&
      flat(item.points[0][2]) &&
      [0xb4aca0,0xb7b2aa,0xb3aea5,0xb4aea6,0xb6b0a7,0xb2aca4].includes(item.col);
    if(!panels||!(yard||court||dundas)||name!==sets[1-side][item.id]?.name)
      return error(item,side);
    if(!courts.has(item.id))courts.set(item.id,[[],[]]);
    courts.get(item.id)[side].push(item);
  }
  for(const {item,count} of signals.values())for(let n=0;n<count;++n)difference(item,0);
  for(const extra of surplus)difference(extra,1);
  for(const [id,[source,delivered]] of courts) {
    const yard=sets[0][id].name.endsWith('Huron and Phoebe yard lane');
    // yard-cover.js only yields to actual traffic decks, not every garden
    // or building reserve. It emits only the uncoloured remainder.
    const through=sets[0][id].name==='02 Paving / curbs and sidewalks';
    const manifest=(yard||through)
      ? poly=>panels(poly,true,0,0,through?'through':true).filter(([,tone])=>!tone)
      : panels;
    const {missing,extra,retired,kept}=transferPair(source,delivered,manifest);
    for(const item of missing)error(item,0);
    for(const item of extra)error(item,1);
    transfers.push({id:'H'+String(id+1).padStart(3,'0'),name:sets[0][id].name,
      source:source.length,delivered:delivered.length,removedArea:retired,retainedArea:kept,
      manifest:through?'Dundas / through':yard?'yard-cover / trafficOnly':'service court'});
  }
  if(!total||!checked)throw Error('No translated road triangles');
  return {source:total,translated:checked,mismatched:miss,transfers};
}
