// A cut-in stripe forms part of the load-bearing surface itself. Prove
// that each delivered vertex, its grade and ink match the actual survey
// partition. A material or a street name alone never certifies a mark.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {ShapeUtils,Vector2} from 'three';

const key=(rgb,p)=>rgb+'|'+p.map(q=>q.map(Math.fround).join('/')).sort().join('|');
export function insetRecord(){
  const expected=new Map(),counts={expected:0,matched:0,missing:0,duplicate:0,area:0};
  // Small triangles can connect two longer pieces across a grade cut.
  // Keep the main inventory comparable and verify the small pieces by
  // exactly the same XYZ and pigment rule, without a location exception.
  counts.small={expected:0,matched:0,missing:0,duplicate:0,area:0};
  function register(label,ink,rings,grade){
    const lines=rings.map(r=>r.map(([x,y])=>new Vector2(Math.fround(x),Math.fround(y))));
    const triangles=ShapeUtils.triangulateShape(lines[0],lines.slice(1)),p=lines.flat();
    for(const tri of triangles){
      const points=tri.map(i=>[p[i].x,p[i].y,Math.fround(grade(p[i].x,p[i].y))]);
      const [[x,y,z],[u,v],[a,b]]=points,area=((u-x)*(b-y)-(v-y)*(a-x))/2;
      if(!(area>0))continue;
      const tally=area<=.0005?counts.small:counts;
      const k=key(ink,points);
      if(expected.has(k))throw Error('Duplicate inset survey '+[label,x,y]);
      expected.set(k,{label,x,y,z,area,tally,seen:false});
      tally.expected++;
    }
  }
  function take(ink,points){
    const row=expected.get(key(ink,points));
    if(!row)return false;
    if(row.seen){row.tally.duplicate++;return false;}
    row.seen=true;row.tally.matched++;row.tally.area+=row.area;return true;
  }
  function finish(report){
    for(const {seen,label,x,y,z,area,tally}of expected.values())if(!seen){
      tally.missing++;
      report('inset-missing',x,y,label,{z,area},'error');
    }
    return counts;
  }
  return {register,take,finish};
}
export async function insetSurvey(base){
  const record=insetRecord(),file=f=>base+'/src/simulation/campus/'+f+'.js';
  const load=f=>import(pathToFileURL(file(f)));
  if(fs.existsSync(file('bay-survey'))&&fs.existsSync(file('bay-junctions'))){
    const {baySurvey}=await load('bay-survey'),{bayLevel}=await load('bay-junctions');
    for(const [kind,rings]of baySurvey.layers){
      if(kind!=='ink'&&kind!=='amber')continue;
      record.register('Bay Street / '+kind,kind==='amber'?0xe0b260:0xe5e1d5,rings,(x,y)=>bayLevel(kind,x,y));
    }
  }
  if(fs.existsSync(file('richmond-survey'))&&fs.existsSync(file('richmond'))){
    const {richmond}=await load('richmond-survey'),{richmondHeight}=await load('richmond');
    for(const [kind,rings]of richmond.layers)if(kind==='paint')
      record.register('University Avenue / Richmond',0xe8e5d9,rings,(x,y)=>richmondHeight(kind,y,x));
  }
  const courts=base+'/src/world/campus/streets/college-lot-survey.js';
  if(fs.existsSync(courts)){
    const {lots}=await import(pathToFileURL(courts));
    const {courtHeight}=await import(pathToFileURL(base+'/src/world/campus/streets/college-courts.js'));
    for(const [id,kind,rings]of lots.layers)if(kind==='stall')
      record.register('College lot '+id,0xf1eeea,rings,(x,y)=>courtHeight(id,kind,x,y));
  }
  return record;
}
