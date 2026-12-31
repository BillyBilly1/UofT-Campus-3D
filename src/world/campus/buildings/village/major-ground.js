import { offLane } from '../../streets/survey-cuts.js';
// Major Street. Toronto orthophoto (2025), rows centred at -280,
// -180, -80, 20, 120 and 220. Paths inherit their actual thresholds.
// Verge material under tree cover and sawcut intervals are inferred.
import {M,v,quad,group} from '../park-east/common.js';
import {activePlans,site,survey} from '../context.js';
import {getMajor} from './major.js';

const concrete=new M(0xbcb6a9,.0214),edge=new M(0xd2cbbc,.0214),
 joint=new M(0x847e70,.0214), lawn=new M(0x788453,.0214),
 path=new M(0xc6bba6,.0214), asphalt=new M(0x605f5b,.0213);
function sheet(x,u,a,b,z,m){
  if(x>u)[u,x]=[x,u];
  if(b<=a||u<=x)return;
  offLane([v(x,a,z),v(u,a,z),v(u,b,z),v(x,b,z)],m);
}
function walk(x,u,a,b){
  const n=Math.ceil((b-a)/1.85),w=(b-a)/n;
  for(let i=0;i<n;i++){
    const y=a+i*w;
    sheet(x,u,y,y+w-.027,.154,concrete);
    sheet(x,u,y+w-.027,y+w,.154,joint);
  }
  const s=Math.sign(u-x);
  sheet(x,x+s*.186,a,b,.162,edge);
  const l=s>0?b:a,r=s>0?a:b;
  offLane([v(x,l,.116),v(x,r,.116),v(x,r,.162),v(x,l,.162)],edge);
  sheet(x,x-s*.31,a,b,.123,joint);
}
function approaches(p,d){
  const start=d.dir===1?-86.52:-75.61;
  for(const t of d.lights){
    if(t.kind!=='door')continue;
    let end=d.dir===1?-Infinity:Infinity;
    for(let i=0;i<p.p.length;i++){
      const a=p.p[i],b=p.p[(i+1)%p.p.length];
      if((a.y>t.y)===(b.y>t.y))continue;
      const x=a.x+(b.x-a.x)*(t.y-a.y)/(b.y-a.y);
      if(d.dir*x>d.dir*end)end=x;
    }
    if(!Number.isFinite(end))throw Error('Missing Major path '+p.id);
    const r=Math.min(.508,t.w*.48);
    sheet(start,end,t.y-r,t.y+r,.158,path);
    for(const k of [-1,1]){
      const y=t.y+k*(r-.035);
      sheet(start,end,y-.035,y+.035,.161,edge);
    }
  }
}
export function majorGround(){
  if (!site.length) survey(); // Standalone preview has no district prepass.
  group('Major Street / Ulster junction, sidewalks and garden approaches');
  // Stop either side of Harbord. Ulster and the hospice court both
  // open to the west only. Leave their road mouths clear.
  for(const [a,b] of [[-285,194.9],[220,260.4]]){
    sheet(-84.82,-77.31,a,b,.116,asphalt);
    walk(-77.31,-75.61,a,b);
    sheet(-75.61,-66,a,b,.143,lawn);
  }
  for(const [a,b,x] of [[-285,-254,-95],[-237,-182,-94.5],
      [-172,-1.6,-96],[17,194.9,-96],[220,260.4,-96]]){
    walk(-84.82,-86.52,a,b);
    sheet(-86.52,x,a,b,.143,lawn);
  }
  for(const [a,b] of [[-254,-237],[-182,-172],[-1.6,17]]){
    sheet(-94,-84.82,a,b,.116,asphalt);
  }
  walk(-77.31,-75.61,260.4,269.1);
  sheet(-75.61,-66,260.4,269.1,.143,lawn);
  sheet(-84.82,-77.31,260.4,269.1,.116,asphalt);
  for(const p of activePlans()){
    if(p.right< -110||p.left> -50)continue;
    const d=getMajor(p);
    if(d)approaches(p,d);
  }
}
