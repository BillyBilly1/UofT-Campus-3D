import { axisAt, junctions, curbAt } from '../../../simulation/campus/bloor-road.js';
import { trees, fittings, crossTrees, armTrees, gardenTrees } from './bloor-survey.js';
import { v,X,Y,Z,M,place,rod,B,group,emitter,pair,glazing,panel,inscription,zinc,oak,lamp,lead,charcoal } from '../buildings/bloor/detail.js';
import { pole } from '../core/geometry.js';
import { postAndRing,streetBin } from '../buildings/cycling.js';
import { hydrant } from './curbside.js';
import { dockLine } from './share.js';
import { Tree } from '../landscape/grove.js';
import { Elm,Linden,Plane,Norway,Broad,Oak,Sugar,BlueSpruce,diameter } from '../landscape/tree-sites.js';

const red=new M(0xc53432,.222), enamel=new M(0xf4f3e9,.149), blue=new M(0x215f90,.219);
export function seat() {
  for(const x of [-.7,0,.7]){
    B(x-.03,-.14,0,x+.03,.18,.42,charcoal);
    B(x-.043,-.196,.396,x+.043,.225,.453,zinc);
    rod(v(x,.165,.437),v(x,.29,.916),.026,charcoal);
    rod(v(x,-.138,.439),v(x,-.138,.645),.024,zinc);
    rod(v(x,-.138,.645),v(x,.205,.645),.024,zinc);
  }
  for(let i=0;i<5;i++){
    const y=-.196+i*.091;
    B(-.91,y,.453,.91,y+.081,.487,oak);
    B(-.91,.165+y*.23,.542+i*.078,.91,.194+y*.23,.61+i*.078,oak);
  }
}
export function transit(glass,offset=2.85) {
  pole(0,0,0,2.94,.041,red,11);
  for(const s of pair){
    const a=.052*s;
    B(-.175,a-.013,2.16,.175,a+.013,2.97,red);
    place(v(0,0),X.scale(s),()=>{
      panel(-.155,.155,-.066,2.18,2.82,enamel);
      inscription('TTC',-.127,-.069,2.633,.254,.123,red);
      for(let k=0;k<4;k++)panel(-.12,.12,-.068,2.24+k*.09,2.269+k*.09,k===0?blue:charcoal);
    });
  }
  B(-.108,-.083,.945,.108,-.038,1.52,enamel);
  for(let i=0;i<10;i++)panel(-.09,.07,-.084,1.004+i*.046,1.016+i*.046,lead);
  if(!glass)return;
  place(v(offset,1.18),X,()=>{
    for(const x of [-1.865,-.61,.61,1.865]) {
      B(x-.04,.47,.006,x+.04,.535,2.361,zinc);
      if(x<1)panel(x,x+1.21,.495,.187,2.27,glazing(-8));
    }
    for(const s of pair) {
      const a=s*1.864;
      B(a-.05,-.47,.005,a+.05,-.398,2.327,zinc);
      place(v(a,0),Y,()=>panel(-.47,.47,0,.19,2.29,glazing(-8)));
    }
    B(-2.11,-1,2.32,2.11,.67,2.401,zinc);
    B(-2.09,-.992,2.309,2.09,-.933,2.321,lamp);
    for(const h of [.193,1.147,2.282])B(-1.862,.44,h,1.862,.5,h+.034,zinc);
    seat();
  });
}
export function mail(postal) {
  const paint=postal?red:new M(0x606859,.37);
  B(-.327,-.251,0,.327,.249,.14,charcoal);
  B(-.336,-.253,.14,.336,.253,1.206,paint);
  B(-.36,-.27,1.206,.36,.267,1.248,paint);
  if(postal) {
    B(-.285,-.325,.91,.285,-.24,1.089,red);
    panel(-.251,.251,-.326,.974,1.017,charcoal);
    B(-.32,-.255,.483,.321,.255,.654,blue);
    inscription('CANADA',-.266,-.257,.523,.532,.098,enamel);
    for(let i=0;i<4;i++)panel(-.135,.13,-.255,.682+i*.044,.707+i*.044,enamel);
  }else{
    B(-.29,-.28,.192,.291,-.25,1.147,new M(0x747969,.323));
    for(let i=0;i<9;i++)panel(-.244,.244,-.282,.261+i*.026,.277+i*.026,charcoal);
    B(.214,-.325,.723,.239,-.281,.875,zinc);
  }
}
export function light(sign){
  pole(0,0,-.019,7.82,.097,zinc,10);
  for(const [z,r,h] of [[0,.183,.238],[.243,.143,.35],[7.5,.12,.17]])pole(0,0,z,z+h,r,lead,10);
  rod(v(0,0,7.556),v(0,-1.383,8.092),.047,zinc);
  rod(v(0,0,7.177),v(0,-1.024,7.955),.034,zinc);
  rod(v(0,-1.383,8.092),v(0,-1.918,8.092),.047,zinc);
  B(-.191,-2.333,7.955,.191,-1.588,8.124,zinc);
  emitter(v(0,-1.96,7.79),16,81,0xffdfb3);
  B(-.162,-2.301,7.921,.162,-1.642,7.955,lamp);
  place(v(0,0),Y,()=>{
    if(sign){
      B(-.303,-.129,2.192,.303,-.101,3.092,enamel);
      inscription('MAXIMUM',-.267,-.131,2.893,.534,.112,charcoal);
      inscription('40',-.251,-.131,2.317,.502,.47,charcoal);
    }else{
      B(-.15,-.125,2.17,.15,-.096,2.63,enamel);
      inscription('P',-.08,-.127,2.337,.16,.212,charcoal);
      rod(v(-.096,-.133,2.342),v(.1,-.133,2.562),.016,red,6);
      panel(-.12,.12,-.127,2.222,2.27,red);
    }
  });
}
function clear(x,side,r) {
  return !junctions.some(j=> (side>0?j.north:j.south) && Math.abs(x-j.x)<j.r+r);
}
function sites(){
  const rows=[];
  for(const [x,y,species,dbh,tub] of trees) {
    const a=axisAt(x),s=y>a?1:-1;
    if(!clear(x,s,2.7)||rows.some(t=>Math.hypot(x-t.p.x,y-t.p.y)<1.1))continue;
    const distance=Math.max(curbAt(x)+.913,Math.abs(a-y));
    if(distance>(x<123?10.6:x<1250?13.6:17.62))continue;
    const p=v(x,a+s*distance,.179);
    rows.push({p,species,dbh,tub});
  }
  return rows;
}
const plants=sites();
export function bloorTrees(g) {
  const old=g.placements.filter(t=>t.origin.y>590&&t.origin.y<670&&t.model<22);
  // A low conifer filled the walking line opposite the Croll shops.
  // Preserve the existing grate and trunk centre. Crown type is inferred
  // from the high-branching trees already along this pavement.
  for(const t of old)if(t.model===BlueSpruce&&Math.hypot(t.origin.x-383.691,t.origin.y-620.347)<.05) {
    t.model=Sugar;
    t.scaleXY=.835;
    t.scaleZ=1.092;
  }
  const add=(p,species,dbh) => {
    if(old.some(t=>Math.hypot(t.origin.x-p.x,t.origin.y-p.y)<3.15))return;
    const type=species.startsWith('E')?Elm:species.startsWith('L')?Linden:species.startsWith('O')?Oak:
      species.startsWith('M')?Norway:species==='PA'?Plane:Broad;
    const scale=Math.min(type===Elm?1.08:.88,Math.max(.204,(dbh||11)/diameter[type]));
    const instance=new Tree(type,p,Math.abs(31*p.x)%6.28,scale,scale**.56,53,true);
    g.placements.push(instance);
    old.push(instance);
  };
  for(const {p,species,dbh} of plants)add(p,species,dbh);
  // Two surveyed trees outside the ten-metre Bloor band flank Brunswick.
  for(const [x,y,species,dbh]of trees)
    if((x===-174.43&&y===644.55)||(x===-188.19&&y===644.92))add(v(x,y,.19),species,dbh);
  for(const [x,y,species,dbh] of armTrees)add(v(x,y,.159),species||'',dbh);
  for(const [x,y,species,dbh] of gardenTrees)add(v(x,y,.151),species||'',dbh);
  for(const [x,y] of crossTrees)add(v(x,y,.149),'',27);
  // The five former west-side tree wells are under the Devonshire
  // construction detour in May 2026. Keep the crowns on the Varsity
  // verge visible at 12:46–13:16. The original survey remains intact.
  for(const t of old){
    const p=t.origin;
    if(p.x<578.43||p.x>579.09||p.y<536.07||p.y>578.01)continue;
    const at=[[536.09,594.051,498.812],[545.48,594.328,506.703],
      [554.96,594.371,515.132],[563.85,594.49,523.218],[577.95,594.384,531.336]];
    for(const [y,x1,y1] of at)if(Math.abs(p.y-y)<.021){
      t.origin=v(x1,y1,.102);
      break;
    }
  }
}
export function furniture() {
  group('Bloor / street trees and cast grilles');
  const occupied=[];
  const reserve=(p,r)=> {
    if(occupied.some(([q,m])=>Math.hypot(q.x-p.x,q.y-p.y)<m+r))return false;
    occupied.push([p,r]);
    return true;
  };
  for(const {p,tub} of plants){
    reserve(p,.731);
    if(p.x>322&&p.x<1240)continue;
    place(p,X,()=>{
      B(-.712,-.644,-.057,.712,.644,.011,new M(0x3f382c,.0218));
      for(const s of pair){
        B(s*.661,-.638,.011,s*.726,.638,.047,lead);
        B(-.654,s*.572,.011,.654,s*.636,.047,lead);
        for(let i=-7;i<=7;i++){
          const x=i*.088;
          B(x-.024,s*(Math.abs(i)<3?.241:.004),.013,x+.024,s*.567,.031,charcoal);
        }
        if(tub)for(const i of pair) {
          rod(v(i*.413,s*.39,0),v(i*.331,s*.31,.674),.019,zinc);
          rod(v(i*.331,s*.31,.666),v(i*.331,-s*.31,.666),.019,zinc);
        }
      }
    });
  }
  group('Bloor / post and ring, transit stops, hydrants and street furniture');
  for(const [x,y,k] of fittings){
    // Both surveyed benches on Major are represented on their real wall.
    if(k==='bench'&&((x===-88.95&&y===617.69)||(x===-88.83&&y===614.75)))continue;
    const a=axisAt(x),s=y>a?1:-1;
    if(!clear(x,s,1.8))continue;
    const p=v(x,a+s*Math.min(Math.max(Math.abs(y-a),curbAt(x)+.618),curbAt(x)+2.17),.179);
    const axis=X.scale(s);
    if(!reserve(p,k==='bench'?.92:.41))continue;
    if(k==='plug')hydrant(p.x,p.y,s>0?0:Math.PI,true,p.z);
    else if(k==='bicycle_parking')postAndRing(p,axis);
    else if(k==='waste_basket')streetBin(p,axis);
    else place(p,axis,()=> {
      // Set the shelter behind the stop flag at Yonge to leave the
      // corner, curb ramp, hydrant and M433 clear of the glass side.
      if(k==='ttc'||k==='shelter')transit(k==='shelter',x===1545.67?-5.55:2.85);
      else if(k==='bench')seat();
      else mail(k==='post_box');
    });
  }
  for(const s of pair)for(let i=0;i<73;i++){
    const x=-588+i*31.21+s*5.9;
    if(x>490&&x<937||s>0&&x>1396&&x<1417||!clear(x,s,3.87))continue;
    const p=v(x,axisAt(x)+s*(curbAt(x)+.608),.178);
    if(reserve(p,.38))place(p,X.scale(s),()=>light(i%7===2));
  }
  group('Bike Share Toronto / Bloor corridor');
  // 2025 Toronto ortho. Albany docks sit beside the west wall on
  // a widened footway. Dalton uses the car parking strip on the east.
  // Position the entire rear wheel and the dock, not only the post.
  for(const [x,y,dir,count,level] of [
    [-401.54,645.45,Y,13,.181],[-109.61,655.04,Y.scale(-1),13,.133],
    // Keep the full rack on the pavement behind the original tree
    // pit at 301.044 / 619.490 and out of the bicycle through lane.
    [303.64,617.01,X.scale(-1),34,.178],[1341.35,589.83,Y,12,.17],
    [1482.87,619.32,X.scale(-1),11,.178],[1563.82,588.68,Y,12,.19],
  ]) {
    dockLine(x,y,dir,count,true,level);
    place(v(x,y,level),dir,()=>{
      B(-1.01,-.142,0,-.514,.122,1.81,charcoal);
      B(-1.022,-.155,1.54,-.498,.144,1.827,new M(0x62a23d,.246));
      inscription('BIKE',-.962,-.156,1.647,.392,.132,enamel);
      panel(-.949,-.577,-.145,1.047,1.391,blue);
      panel(-.87,-.662,-.145,.924,.988,zinc);
    });
  }
}
