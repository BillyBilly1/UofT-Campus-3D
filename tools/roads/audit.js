import {insetSurvey} from './inset-audit.js';
import {postRings,postSites,surveyedPosts,jointedPosts} from './posts.js';
// Offline audit of the final translated world, before any delivery target.
// Run from the project root. Optional arguments replay a frozen packet set.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {contacts,roadFace,paint,asphalt,pedestrianDeck} from './contacts.js';
import {streetTreeMask,treeMask} from './tree-signature.js';
import {footing} from './footing.js';
import {fans,registration} from './registration.js';
import {pathToFileURL} from 'node:url';
import {exception,exceptions} from './exceptions.js';
import {cameraGrade} from './profile.js';
import {campusTriangles,addRanges} from '../campus-triangles.js';
import {readPacket} from '../read-packet.js';
import {axisRings,inside} from '../../src/simulation/campus/axis.js';
import {yongeRings} from '../../src/simulation/campus/yonge.js';
import {routes,segments} from './routes.js';
import {applySurvey} from './survey.js';
import {atCellBoundary,caps,controls,interiorMask,travellingHeight} from './checks.js';
const base=process.argv[2]||'.', output=process.argv[3]||'.cache/road-audit.json';
const read=k=>fs.readFileSync(base+'/'+k,'utf8'),json=k=>JSON.parse(read('.cache/'+k+'.json'));
const meta=json('Campus'),inventory=routes(),ways=[...segments(inventory)];
const groups=[null],spans=new Map(),issues=[],stats={};
const round=x=>Math.round(x*1000)/1000;
function report(type,x,y,id,details={},severity='review'){
  if(!Number.isFinite(x+y))throw Error('Invalid audit coordinates '+id);
  const note=severity==='review'&&exception(type,x,y,type==='tree-on-road'&&details.kind===2?groups.find(g=>g?.id===details.surface)?.name:'');
  if(note){details.exception=note.ref;severity='exception';}
  issues.push({type,severity,id,x:round(x),y:round(y),...details});
}
for(const [key,prefix] of [['Campus-groups','A'],['Campus-market-groups','H']]){
  json(key).forEach(({name,spans:parts,bounds},i)=>{
    const id=groups.push({id:prefix+String(i+1).padStart(3,'0'),name})-1;
    if(bounds[2]<32&&bounds[5]>-5)addRanges(spans,{spans:parts},id);
  });
}
if(groups.length>65535||spans.size===0)throw Error('Invalid street group inventory');
const layers=JSON.parse(read('assets/Campus/survey/surfaces.json'));
if(base==='.'||fs.existsSync(base+'/assets/Campus/survey/road-recuts.json'))applySurvey(layers,base);
const returns=base+'/src/world/campus/buildings/yonge-returns/';
if(fs.existsSync(returns+'streets.js')){
  const prepared=fs.existsSync(returns+'surface-plan.js');
  if(prepared){
    const {fitted}=await import(pathToFileURL(returns+'fitted.js'));
    const hash=createHash('sha256').update(fs.readFileSync(returns+'streets.js')).digest('hex');
    if(hash!==fitted.hash)throw Error('Stale Yonge survey indices. Reconcile and rebuild with tools/roads/returns.py');
    stats.yongeEnds=fitted.ends.length;
  }
  const {paving}=await import(pathToFileURL(returns+(prepared?'surface-plan.js':'streets.js')));
  for(const [i,[walk,loop]] of paving.entries())if(!walk)for(const {x,y,r,s,n} of caps(loop))
    report('regular-endcap',x,y,'yonge-return-'+i,{r:round(r),s:round(s),chords:n},'error');
}
// Treat the thin paving band, stair fronts and changes of finish as
// independent owners. Check the final rings after survey patches, not
// just the importer log or the primary asphalt layer.
stats.ringChecks={};
for(const layer of [5,6,7,8,9,10,11,12,13]){
  let checked=0;
  for(const [i,poly] of layers[layer].polygons.entries())for(const [j,loop] of poly.entries()){
    checked++;
    for(const {x,y,r,s,n,closed} of caps(loop)){
      const type=layer===12?'regular-endcap':'pedestrian-endcap';
      const annulus=layer===5&&!j&&closed&&n===12&&poly.length===2&&poly[1].length===12
        &&Math.abs(r-3.145)<.012&&Math.abs(s-3.124)<.012
        &&poly[1].every(([u,v])=>Math.hypot(u-x,v-y)>2.91&&Math.hypot(u-x,v-y)<3.08);
      report(type,x,y,'survey-'+layer+'-'+i,{r:round(r),s:round(s),chords:n,ring:j},
        annulus&&exception(type,x,y)?'review':'error');
    }
  }
  stats.ringChecks[layer]=checked;
}

// 50 cm grid. Bounds grow with new cells. Two non-round offsets avoid
// sampling the diagonal of every second tile. Depth is signed in 0.25 mm.
const xs=meta.cells.map(c=>c[0]),ys=meta.cells.map(c=>c[1]);
const left=64*Math.min(...xs)-64,bottom=64*Math.min(...ys)-64;
const width=(64*Math.max(...xs)+128-left)*2,height=(64*Math.max(...ys)+128-bottom)*2;
const count=width*height,offset=22000;
const road=new Int32Array(count),top=new Int32Array(count),deck=new Uint16Array(count),owner=new Uint16Array(count);
const kind=new Uint8Array(count),clash=new Uint8Array(count);
const pos=(x,y)=>{
  const i=Math.round((x-left)*2-.536),j=Math.round((y-bottom)*2-.417);
  return i<0||i>=width||j<0||j>=height?-1:j*width+i;
};
const X=i=>left+(i%width+.536)/2,Y=i=>bottom+(Math.floor(i/width)+.417)/2;
// Authoring profiles bound the traffic lanes, excluding the last metre
// of gutter. The broader scan also covers service roads with no profile.
// Keep the two evidence classes separate from parcel support and roof felt.
const lanes=new Uint8Array(count);
for(const s of ways){
  if(!Number.isFinite(s.w))continue;
  const n=Math.ceil(s.length/.36);
  for(let i=0;i<=n;i++){
    const t=i/n,x=s.x+t*(s.u-s.x),y=s.y+t*(s.v-s.y),w=s.w+t*(s.r-s.w);
    for(let j=-w+.95;j<w-.95;j+=.32){
      const q=pos(x-s.dy*j,y+s.dx*j);
      if(q>=0)lanes[q]=1;
    }
  }
}
const insets=await insetSurvey(base);
const foot=footing(),faces=new Set(),radial=fans(),spatial=contacts(groups,report);
const verticalPosts=postRings(cameraGrade);
const surveyed=await surveyedPosts(base), segmented=jointedPosts(surveyed,cameraGrade);
let triangles=0,roads=0;
// Some street trees follow the benches in the prototype table. Read
// *all* static pack headers, including packs with no local terrain spans.
const vegetation=new Map();
for(const key of meta.packs)if(!spans.has(key))spans.set(key,new Map());
function classify(id,material) {
  if(id>=meta.far)vegetation.set(id,(vegetation.get(id)??0)|treeMask(material.length,i=>material[i]));
}
for(const {p,rgb,material,indices,runs} of campusTriangles(read,meta,spans,classify)){
  for(const [id,start,end] of runs)for(let k=start;k<end;k+=3){
    const i=indices[k],a=i*3,b=3*indices[k+1],c=3*indices[k+2],x=p[a],y=p[a+1],z=p[a+2];
    const spanZ=Math.max(z,p[b+2],p[c+2])-Math.min(z,p[b+2],p[c+2]);
    if(spanZ>=2.15)verticalPosts.add(id,p,a,b,c);
    if(spanZ>=1.45)segmented.add(id,p,a,b,c);
    if(z>32||z<-5)continue;
    // Filter roof finishes using the model's local grade, including the
    // negative part of Yonge and the elevated Queen’s Park bridge.
    if(z>1||z<-.075){
      const grade=cameraGrade(x,y);
      if(Math.abs(grade-z)>1.15)continue;
    }
    const u=p[b]-x,v=p[b+1]-y,r=p[c]-x,s=p[c+1]-y,area=u*s-v*r;
    const mat=Math.round(material[i]*10000),col=rgb[i]&0xffffff,R=col>>16,G=col>>8&255,B=col&255;
    const ink=(mat===1200&&col===0xf1eeea)||(mat===1300&&col===0xe0b260)||(mat===1210&&col===0xe8e5d9)||(mat===214&&col===0xe5e1d5);
    const inset=ink&&area>0&&insets.take(col,[a,b,c].map(j=>[p[j],p[j+1],p[j+2]]));
    const pavement=inset||asphalt(mat,col,x,y),mark=inset||!pavement&&paint(mat,col);
    const dz=p[b+2]-z,ez=p[c+2]-z;
    if(pavement&&Math.hypot(area,v*ez-s*dz,u*ez-r*dz)<1e-9){
      report('degenerate-road',x,y,groups[id].id,{},'error');
    }
    if(area<.002&&(pavement||mat===214))
      foot.scan(groups[id].id,area,x,y,z,u,v,dz,r,s,ez);
    if(area<.00004&&!inset)continue;
    const dx=(dz*s-ez*v)/area,dy=(ez*u-dz*r)/area;
    if(dx*dx+dy*dy>.28)continue;
    const support=pavement||mark||pedestrianDeck(mat,col,groups[id].name);
    if(!support&&(mat> -7500||mat< -7900))
      spatial.scanFinish(id,mat,col,p,a,b,c);
    if (support && (inset||area>(mark?.001:.00006))) {
      const h=z+(dz+ez)/3,mx=x+(u+r)/3,my=y+(v+s)/3;
      const inclined=mx>1150&&my>765&&my<2240;
      const close=inclined?Math.abs(cameraGrade(mx,my)-h)<.55 :
        h>=-.001&&h<=(mx>803&&mx<864&&my>-70&&my<90?5:.46);
      if (close) {
        const point=i=>[p[i],p[i+1],p[i+2]];
        const face=roadFace(id,mat,col,point(a),point(b),point(c),mark);
        if(inset&&face)face.inset=true;
        spatial.add(face);
      }
    }
    const x0=(x-left)*2-.536,y0=(y-bottom)*2-.417;
    const lo=Math.max(0,Math.ceil(x0+Math.min(0,u,r)*2)),hi=Math.min(width-1,Math.floor(x0+Math.max(0,u,r)*2));
    const low=Math.max(0,Math.ceil(y0+Math.min(0,v,s)*2)),high=Math.min(height-1,Math.floor(y0+Math.max(0,v,s)*2));
    const bike=!pavement&&mat===219||col===0x65945d||col===0x40836d||col===0x437f54||col===0x658347;
    // A pale concrete wheel track can use the same packed shader as
    // asphalt. Its measured upper face is walkable but never infers a
    // second motor lane, e.g. the east lane at Spadina and Dundas.
    const hard=mat===214||mat===213&&Math.max(R,G,B)-Math.min(R,G,B)<20;
    const type=pavement?1:bike?5:mat===217||mat===230&&G>R||mat===-6930||mat===-6940||G>R+6&&G>B+10?2:hard?3:mat===224?6:4;
    triangles++;
    if(pavement){
      roads++;
      const finish=mat*0x1000000+col;
      if(area>.00004){
        radial.edge(groups[id].id,x,y,p[b],p[b+1],p[c],p[c+1],p[b+2],p[c+2],z,finish);
        radial.edge(groups[id].id,p[b],p[b+1],p[c],p[c+1],x,y,p[c+2],z,p[b+2],finish);
        radial.edge(groups[id].id,p[c],p[c+1],x,y,p[b],p[b+1],z,p[b+2],p[c+2],finish);
      }
      const key=[a,b,c].map(t=>p[t]+','+p[t+1]+','+p[t+2]).sort().join('/');
      if(faces.has(key))report('duplicate-face',x,y,groups[id].id,{area:round(area/2)});
      faces.add(key);
    }
    for(let row=low;row<=high;row++)for(let j=lo;j<=hi;j++){
      const A=(j-x0)*s-(row-y0)*r,B=(row-y0)*u-(j-x0)*v;
      if(A<0||B<0||A+B>area*2)continue;
      const q=row*width+j,h=offset+Math.round(4000*(z+.5*((j-x0)*dx+(row-y0)*dy)));
      if(pavement&&(h>=offset-6||x>1225&&y>790)){
        if(road[q]&&Math.abs(road[q]-h)<=3&&A>1e-5&&B>1e-5&&2*area-A-B>1e-5)clash[q]=1;
        if(h>road[q]+3)clash[q]=0;
        if(h>=road[q]){road[q]=h;deck[q]=id;}
      }
      if(h>=top[q]){top[q]=h;owner[q]=id;kind[q]=type;}
    }
  }
}
Object.assign(stats,{triangles,roads,ways:inventory.length,segments:ways.length,cells:meta.cells.length,groups:groups.length-1});
const label=q=>({surface:groups[owner[q]]?.id,road:groups[deck[q]]?.id,top:top[q]?round((top[q]-offset)/4000):null,z:road[q]?round((road[q]-offset)/4000):null,kind:kind[q]});
stats.contacts=spatial.finish((x,y)=>label(pos(x,y)));
const deep=q=>road[q]&&road[q-2]&&road[q+2]&&road[q-2*width]&&road[q+2*width];
// Flood-fill connected evidence. Report an actual hit, never a centroid in a
// hole. A backing slab can also be tagged asphalt, so keep its owner.
const city=interiorMask(JSON.parse(fs.readFileSync('assets/Campus/survey/road-interior.json')).polygons,
  left,bottom,width,height);
stats.insets=insets.finish(report);
stats.posts=postSites(segmented.finish(verticalPosts.finish()),ways,(x,y,h)=>{
  const q=pos(x,y);
  if(q<0)return;
  const f=spatial.support(x,y,h),z=(road[q]-offset)/4000;
  return {surface:f&&asphalt(f.deck.mat,f.deck.col,x,y)&&Math.abs(f.z-h)<.49,
    exposed:kind[q]===1&&road[q]&&Math.abs(z-h)<.49&&Math.abs(top[q]-road[q])<=12,
    z:f?.z,road:groups[f?.deck.id]?.id,green:kind[q]===2,lane:lanes[q],city:city[q]};
},cameraGrade,(owner,x,y,detail,severity)=>{
  const id=groups[owner]?.id??'pole-'+detail.pole;
  report(owner?'post-on-road':'missing-survey-post',x,y,id,detail,severity);
},surveyed);
const flags=new Uint8Array(count);
let citySamples=0;
for(let q=2*width;q<count-2*width;q++)if(road[q]){
  if(city[q])citySamples++;
  if(clash[q]&&kind[q]===1&&top[q]<=road[q]+3)flags[q]=1;
  else if(deep(q)||city[q]){
    // A horizontal footway can cover the whole lane where a traffic
    // profile was never supplied. Also scan the municipal interior.
    const diff=top[q]-road[q];
    if(kind[q]===2&&diff>=0)flags[q]=2;
    if(lanes[q]&&kind[q]===6&&diff>5&&diff<1000)flags[q]=4;
    if(kind[q]===3&&diff>140&&diff<1000)flags[q]=3;
  }
}
const neighbours=[-1,1,-width,width,1-width,-1-width,1+width,-1+width];
for(let i=0;i<count;i++)if(flags[i]){
  const list=[i],code=flags[i];flags[i]=0;
  for(let j=0;j<list.length;j++)for(const d of neighbours){
    const q=list[j]+d;
    if(flags[q]===code){flags[q]=0;list.push(q);}
  }
  if(list.length<6)continue;
  const q=list[list.length>>1];
  report(['','coplanar','green-over-road','paving-over-road','apron-over-road'][code],X(q),Y(q),groups[deck[q]].id,
    {...label(q),area:list.length/4,laneArea:list.reduce((a,b)=>a+lanes[b],0)/4,cityArea:list.reduce((a,b)=>a+city[b],0)/4});
}
const lines=new Map(),ringGrid=new Map(),cell=(x,y)=>Math.floor(x/32)+Math.floor(y/32)*10000;
const archived=base==='.'?null:await import(pathToFileURL(base+'/src/simulation/campus/axis.js'));
const back=base==='.'?null:await import(pathToFileURL(base+'/src/simulation/campus/yonge.js'));
for(const [domain,loops]of [['axis',archived?.axisRings??axisRings],['yonge',back?.yongeRings??yongeRings]])for(const [i,ring]of loops.entries()){
  const x=ring.map(p=>p[0]),y=ring.map(p=>p[1]);
  for(let a=Math.floor(Math.min(...x)/32);a<=Math.floor(Math.max(...x)/32);a++)
    for(let b=Math.floor(Math.min(...y)/32);b<=Math.floor(Math.max(...y)/32);b++){
      const key=a+10000*b;
      if(!ringGrid.has(key))ringGrid.set(key,[]);
      ringGrid.get(key).push([domain+'-'+i,ring]);
    }
}
let probes=0,edges=0,sections=0;
const recorded=new Set(),rampTransitions=[];
const travel=q=>travellingHeight(road[q],top[q],kind[q]);
for(const s of ways){
  const authored=Number.isFinite(s.w)&&Number.isFinite(s.r);
  if(authored){
    const key=[[s.x,s.y],[s.u,s.v]].map(p=>p.map(round).join(',')).sort().join('/');
    if(lines.has(key))report('duplicate-axis',s.x,s.y,s.id,{other:lines.get(key),name:s.name});
    lines.set(key,s.id);
    if(Math.min(s.w,s.r)<=0||Math.abs(s.w-s.r)>Math.max(1,.55*s.length))
      report('width-change',s.x,s.y,s.id,{name:s.name,from:s.w,to:s.r});
  }
  const n=Math.ceil(s.length/.5);
  let prev,missing=0,obstruction=0;
  for(let j=0;j<=n;j++){
    const t=j/n,x=s.x+t*(s.u-s.x),y=s.y+t*(s.v-s.y),q=pos(x,y),w=s.w+t*(s.r-s.w);
    const once=(code,details={},severity='review')=>{
      const key=code+':'+s.id;
      if(recorded.has(key))return;
      recorded.add(key);report(code,x,y,s.id,{name:s.name,...label(q),...details},severity);
    };
    probes++;
    if(prev){
      const boundary=atCellBoundary(x,y,prev.x,prev.y);
      if(boundary)edges++;
      if(road[q]&&road[prev.q]){
        const a=travel(prev.q),b=travel(q),dz=Math.abs(b-a);
        if(dz>480||Math.abs(road[q]-road[prev.q])>480){
          const row={previous:label(prev.q).z,fromSurface:label(prev.q).surface,
            levels:[round((a-offset)/4000),round((b-offset)/4000)],delta:round(dz/4000)};
          if(boundary&&dz>480)once('cell-seam',row);
          if(dz>560)once('grade-step',row);
          if(dz<=480&&Math.abs(road[q]-road[prev.q])>480)
            rampTransitions.push({id:s.id,name:s.name,x:round(x),y:round(y),...label(q),...row,boundary});
        }
      }
    }
    let section;
    if(authored){
      const side=d=>pos(x-s.dy*w*d,y+s.dx*w*d);
      section=[-.65,-.3,.3,.65].map(f=>top[side(f)]);
      if(prev?.section){
        sections++;
        const abrupt=section.filter((z,i)=>Math.abs(z-prev.section[i])>240&&
          Math.max(z,prev.section[i])<offset+1520&&Math.min(z,prev.section[i])>offset-80);
        if(abrupt.length>=3)once('section-step',{across:abrupt.length,
          from:prev.section.map(h=>round((h-offset)/4000)),to:section.map(h=>round((h-offset)/4000))});
      }
      const covered=road[q]||road[side(.55)]||road[side(-.55)];
      if(!covered){if(++missing>=7)once('alignment-gap');}else missing=0;
      if(kind[q]===2&&road[q]&&top[q]>road[q]+60&&kind[side(.45)]===2&&kind[side(-.45)]===2){
        if(++obstruction>=5)once('green-across-lanes',{},'error');
      }else obstruction=0;
      const loops=ringGrid.get(cell(x,y))||[];
      for(const [key,loop] of loops)if(inside(x,y,loop,0)&&inside(x-s.dy*w*.3,y+s.dx*w*.3,loop,0)&&inside(x+s.dy*w*.3,y-s.dx*w*.3,loop,0))
        once('solid-footprint',{object:key});
    }
    prev={x,y,q,section};
  }
}
Object.assign(stats,{probes,edges,sections,citySamples,rampTransitions});
const bytes=readPacket(Buffer.from(read('data/Campus/sites.js').split('"')[1],'base64'));
const boxes=bytes.readUInt32LE(0),instances=bytes.readUInt32LE(4+boxes*16);
stats.trees=0;
for(let i=0;i<boxes+instances;i++){
  const box=i<boxes,off=box?4+i*16:8+boxes*16+(i-boxes)*36;
  const f=n=>bytes.readFloatLE(off+n*4);
  const x=box?(f(0)+f(2))/2:f(0),y=box?(f(1)+f(3))/2:f(1),q=pos(x,y);
  if(!box){
    if(f(7)>=meta.far&&vegetation.get(f(7))!==streetTreeMask)continue;
    stats.trees++;
  }
  if(!lanes[q]||!deep(q)||top[q]-road[q]>800)continue;

  report(box?'solid-on-road':'tree-on-road',x,y,(box?'box-':'tree-')+(box?i:i-boxes),{...label(q),span:box?[round(f(2)-f(0)),round(f(3)-f(1))]:undefined});
}
stats.boxes=boxes;stats.instances=instances;
const anchors=controls.map(([name,x,y])=>({name,x,y,...label(pos(x,y))}));
for(const a of anchors){
  if(a.z==null||a.kind===2||a.kind===6||Math.abs(a.top-a.z)>.04)
    report('blocked-control',a.x,a.y,a.name,{...a},'error');
}
for(const row of issues){
  if(row.type==='solid-footprint'&&row.id.startsWith('profile-branch-'))row.severity='error';
  if(row.type==='coplanar'&&row.area>=5&&row.laneArea>=3)row.severity='error';
  if(row.type==='apron-over-road'&&row.area>=8&&row.road!==row.surface)row.severity='error';
  if(row.type==='duplicate-face'&&row.area>=1)row.severity='error';
  if(row.severity==='review'&&row.laneArea===0&&row.cityArea===0&&row.type!=='coplanar')row.severity='context';
}
stats.footing=await foot.audit(base,read,report);
stats.rims=radial.audit((type,x,y,id,detail)=>report(type,x,y,id,detail,exception(type,x,y)?'review':'error'));
const manifests=base+'/src/world/spadina/court-boundaries.js';
const panels=fs.existsSync(manifests)?(await import(pathToFileURL(manifests))).courtPanels:null;
stats.registration=registration(read,json,report,panels);
const byType=Object.fromEntries(Object.entries(Object.groupBy(issues,row=>row.type)).map(([k,v])=>[k,v.length]));
const errors=issues.filter(i=>i.severity==='error');
fs.writeFileSync(output,JSON.stringify({stats,byType,anchors,exceptions,issues,objects:groups.slice(1)},null,2)+'\n');
console.log('Road audit',stats,byType,'errors',errors.length,errors.slice(0,10));
if(errors.length&&base==='.')process.exitCode=1;
