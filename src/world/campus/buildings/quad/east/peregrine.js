// REW southeast view. Two rows of punched windows precede the
// narrow loggia on St Luke Lane, then two wider recessed stacks.
// The curved glass itself has no opaque end wall between the panes.
import { B,M,v,X,Y,Z,face,rod,quad,panel,plate,rect,glazing,group,grille,span,ash,zinc,cream,lead,oak } from '../../axis-north/fabric.js';
import { faceBrick } from '../../../../../engine/materials/masonry.js';
import { elevation,elevations,roomLight,sash,handrail,guard,levels,coping,exhaust,housing,cooler,room,living,study } from './assembly.js';
import { dining,bayCorner,slats } from './suites.js';
import { conduit,duct,rainPipe,steelDoor } from './st-luke-craft.js';
import { branch,portal,side,roundLow,roundHigh,terraces,attic,plant,podium } from './peregrine-site.js';
export const peach=new M(0xc18d65,faceBrick),tobacco=new M(0x9f704e,faceBrick),sand=new M(0xd8b193,.0216);
export const creamBrick=new M(0xd4ba96,faceBrick),steel=new M(0xd0cbc1,.44),shadow=new M(0x403d38,.383);
const pearl=new M(0xb9beb8,.417),fog=new M(0xa4b9b4,.446),glass=glazing(-7),deck=new M(0x969591,.0214);
const tile=new M(0x776763,.0219),sill=new M(0xbdac9a,.0214),gasket=new M(0x484647,.44),slate=new M(0x54585b,.437);
const double=sash([.529],steel,[.283,.697],[1,.297,.684]),wide=sash([.358,.683],steel,[.706]);
const door=sash([.322,.678],steel,[.824]),fans=handrail(3,steel);
const lower=levels(podium,33.014,9),upper=levels(33.014,45.751,5);
const roof=45.762,leaf=new M(0x516640,.411);
function stonePier(fine){
  panel(-.036,.036,0,0,1,sand);
  if(!fine)return;
  B(-.027,-.043,.02,.032,.047,.989,sill);
  for(const z of [.163,.347,.534,.724])panel(-.031,.028,-.046,z,z+.029,creamBrick);
}
function vent(fine){
  panel(-.126,.128,.008,.002,.114,gasket);
  if(fine)for(let i=0;i<3;i++)B(-.136,-.019,i*.039,.133,.018,i*.039+.017,sill);
}
function stack(w,fit,breaks,rows,m=peach){
  const low=rows[0],top=rows.at(-1);
  for(let j=0;j<breaks.length;j++){
    const [left,shape]=breaks[j];
    const a=w*left,b=w*(breaks[j+1]?.[0]??1);
    if(shape==='wall'){B(a-.018,.004,low,b+.018,.298,top,m);continue;}
    const porch=shape==='open'||shape==='deep';
    const l=a+(porch?.198:.463),r=b-(porch?.198:.463);
    B(a-.015,0,low,l,.344,top,m);
    B(r,0,low,b+.015,.343,top,m);
    if(porch)for(const x of [l,r])B(x-.033,.064,low,x+.037,1.454,top,m);
    for(let i=1;i<rows.length;i++){
      const z=rows[i-1],t=rows[i];
      if(porch){
        const d=shape==='deep'?1.816:1.355;
        B(l-.036,-.013,z-.072,r+.032,d+.147,z+.095,deck);
        B(l-.036,-.041,z-.051,r+.032,.037,z+.079,sill);
        B(l-.021,d-.057,t-.336,r+.024,d+.171,t,tobacco);
        roomLight(fit,l,r,z+.091,t-.328,{frame:door,depth:1.813,glass,back:living,contents:dining},d);
        B(l-.012,.044,z+.129,r+.01,.127,z+1.071,pearl);
        fit(fans,l,.057,z+.066,(r-l)/4,1,41);
        B(l-.042,.011,z+1.101,r+.039,.136,z+1.15,steel);
        if(i===rows.length-1||i===rows.length-3){
          B(l-.028,.013,t-.388,r+.027,d+.036,t,m);
          B(l-.044,-.021,t-.392,r+.056,.101,t-.343,sand);
        }
      }else{
        const bot=z+.664,head=t-.373;
        B(l,.001,z,r,.391,bot,m);
        B(l,.001,head,r,.391,t,m);
        roomLight(fit,l,r,bot,head,{frame:shape==='wide'?wide:double,glass,depth:1.931,
          set:.127,back:j%3===0?study:living,blind:i%4===0?.46:0,contents:j%3===1?bayCorner:slats});
        B(l-.047,-.066,bot-.084,r+.045,.236,bot+.019,sill);
        B(l-.023,-.032,head-.009,r+.019,.154,head+.068,sand);
        if(j%2===0)fit(vent,r+.198,-.022,bot+.492,1,1,24);
      }
    }
  }
}
function sunroom(curve,rows){
  const [cx,cy]=curve===roundLow?[1507.3,-299.006]:[1506.335,-298.719];
  for(let j=1;j<rows.length;j++){
    const z=rows[j-1],t=rows[j];
    for(let i=1;i<curve.length;i++){
      const [x,y]=curve[i-1],[u,vv]=curve[i];
      const inner=(x,y,h)=>v(cx+(x-cx)*.51,cy+(y-cy)*.51,h);
      const start=v(x,y,z),end=v(u,vv,z);
      quad(start,end,inner(u,vv,z),inner(x,y,z),deck);
      quad(inner(x,y,t),inner(u,vv,t),v(u,vv,t),v(x,y,t),cream);
      quad(inner(x,y,z),inner(u,vv,z),inner(u,vv,t),inner(x,y,t),room);
      span([x,y],[u,vv],w=>{
        B(-.019,.011,z,w+.018,.163,z+.603,fog);
        panel(0,w,.064,z+.598,t-.15,glass);
        B(-.023,-.044,z,.021,.107,t,steel);
        for(const h of [z+.047,z+.596,z+1.028,t-.596,t-.139]){
          B(-.011,-.047,h-.021,w+.008,.093,h+.022,steel);
        }
        B(0,.015,t-.149,w,.108,t,pearl);
      });
    }
    for(const p of [curve[0],curve.at(-1)]){
      quad(v(...p,z),innerEnd(p,z),innerEnd(p,t),v(...p,t),sill);
    }
    function innerEnd([x,y],h){return v(cx+(x-cx)*.51,cy+(y-cy)*.51,h);}
  }
}
function southFace(){
  elevation(...branch,(w,fit)=>{
    stack(w,fit,[[0,'double'],[.117,'double'],[.231,'deep'],[.483,'double'],
      [.602,'double'],[.721,'deep'],[.895,'double']],[...lower,...upper.slice(1)],tobacco);
    B(-.012,-.041,45.73,w+.013,1.669,47.218,creamBrick);
    B(-.028,-.083,47.169,w+.031,1.691,47.411,sand);
    for(const x of [.086,.513,.857])fit(stonePier,w*x,-.065,45.798,1,1.312,38);
  });
  // T139509 projects past the lower wall as a high strip of decks.
  elevation(...portal,(w,fit)=>{
    stack(w,fit,[[0,'double'],[.137,'deep'],[.359,'double'],[.501,'double'],[.644,'deep'],[.87,'double']],lower,tobacco);
    for(let j=1;j<=8;j++){
      const z=lower[j];
      B(2.872,-1.911,z-.126,15.891,.059,z+.073,deck);
      B(2.816,-1.953,z-.122,15.949,-1.871,z+.081,sill);
      for(const x of [2.948,9.228,15.864])B(x-.068,-1.914,z-.123,x+.071,.079,z+1.152,pearl);
      for(const [l,r] of [[2.919,9.22],[9.26,15.867]]){
        guard(fit,fans,l,r,-1.883,z+.072,pearl);
      }
    }
  });
  elevation([1487.07,-301.94],roundHigh[0],(w,fit)=>{
    stack(w,fit,[[0,'double'],[.151,'open'],[.343,'double'],[.489,'double'],[.656,'deep'],[.866,'double']],upper,creamBrick);
    for(let j=0;j<5;j++){
      const z=upper[j];
      B(2.936,-3.638,z-.131,15.951,.081,z+.059,deck);
      B(2.934,-3.665,z-.118,15.967,-3.58,z+.066,sill);
      if(j===4)continue;
      for(const x of [2.973,9.306,15.899])B(x-.065,-3.636,z+.046,x+.068,.011,z+1.153,pearl);
      for(const [l,r] of [[2.962,9.303],[9.328,15.937]])guard(fit,fans,l,r,-3.62,z+.073,pearl);
    }
  });
  span(branch[1],[1487.07,-301.94],w=>B(-.044,.011,32.958,w+.072,.145,47.218,peach));
  sunroom(roundLow,lower);sunroom(roundHigh,upper);
}
function laneAndCourt(){
  elevation(...side,(w,fit)=>{
    stack(w,fit,[[0,'double'],[.087,'double'],[.169,'open'],[.253,'double'],[.327,'deep'],
      [.512,'double'],[.599,'double'],[.686,'deep'],[.879,'double']],lower);
    for(const j of [1,3,5,7])fit(stonePier,5.346,-.074,lower[j]+.112,1,.604,39);
  });
  const laneUpper=[roundHigh.at(-1),[1508.06,-288.62],[1503.71,-288.84],[1503.61,-281.27],[1501.89,-281.23]];
  for(let i=1;i<laneUpper.length;i++){
    elevation(laneUpper[i-1],laneUpper[i],(w,fit)=>{
      if(i%2===0)B(-.074,0,33.014,w+.063,.326,45.772,peach);
      else stack(w,fit,[[0,'double'],[.313,'double'],[.639,'wide']],upper);
    });
  }
  const rear=[[1511.76,-264.51],[1489.73,-264.52],[1489.32,-276.76],
    [1491.55,-280.49],[1491.48,-282.63],[1470.07,-283.53],[1464.44,-283.54],[1464.63,-303.86]];
  for(let i=1;i<rear.length;i++){
    elevation(rear[i-1],rear[i],(w,fit)=>{
      const height=i<3?33.014:i===7?45.718:26.077;
      const t=height===33.014?lower:levels(podium,height,i===7?14:6);
      if(i===1)stack(w,fit,[[0,'double'],[.125,'double'],[.254,'open'],[.392,'wide'],[.575,'deep'],[.804,'wide']],t);
      else if(i===2)stack(w,fit,[[0,'wide'],[.252,'double'],[.445,'wall'],[.771,'double']],t,tobacco);
      else if(i===5)stack(w,fit,[[0,'double'],[.144,'open'],[.284,'wide'],[.5,'double'],[.66,'deep'],[.876,'double']],t,tobacco);
      else{
        B(-.023,.013,podium,w+.031,.398,height,tobacco);
        for(let x=1;x<w;x+=2.72)B(x-.016,-.031,podium,x+.017,.047,height,sand);
      }
    });
  }
  const notch=[[1491.77,-285.08],[1470.77,-285.06],[1470.89,-288.4],[1467.17,-288.59],[1467.18,-290.74],[1464.59,-290.64]];
  for(let i=1;i<notch.length;i++)elevation(notch[i-1],notch[i],(w,fit)=>{
    if(i===1)stack(w,fit,[[0,'double'],[.141,'wide'],[.331,'double'],[.509,'open'],[.654,'wide'],[.864,'double']],levels(26.061,roof,7));
    else B(-.069,.042,26.061,w+.071,.283,45.772,tobacco);
  });
}
function garden(){
  const surface=33.014;
  const terrace=[...roundLow,side[1],[1489.73,-264.52],[1489.32,-276.76],[1501.84,-276.65],[1501.89,-281.23],
    [1503.61,-281.27],[1503.71,-288.84],[1508.06,-288.62],...roundHigh.slice().reverse(),[1487.07,-301.94],[1487.2,-303.7]];
  coping(terrace,surface,sand,tile,.156);
  const rail=handrail(6,steel);
  for(const [a,b] of [side,[side[1],[1489.73,-264.52]],[[1489.73,-264.52],[1489.32,-276.76]]]){
    elevation(a,b,(w,fit)=>{
      const n=Math.ceil(w/4);
      for(let i=0;i<n;i++)guard(fit,rail,i*w/n,(i+1)*w/n,.216,surface+.149);
    });
  }
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const x=1492.08+i*2.944,y=-274.516+j*2.466;
    B(x,y,surface,x+2.914,y+2.434,surface+.068,sill);
  }
  for(const [x,y] of [[1491.057,-271.448],[1492.081,-267.076],[1503.912,-267.243]]){
    B(x,y,surface,x+4.236,y+1.026,surface+.574,tobacco);
    B(x+.051,y+.079,surface+.571,x+4.164,y+.944,surface+.618,shadow);
    for(let i=0;i<7;i++){
      const mid=v(x+.376+i*.579,y+.508,surface+.754);
      rod(mid,mid.add(Z.scale(.312)),.394,leaf,6,.306);
    }
  }
  // An inferred seating area on the surveyed common terrace.
  for(const [x,y] of [[1493.106,-267.649],[1504.841,-267.847],[1492.143,-272.053]]){
    for(const u of [x+.196,x+2.116]){
      B(u-.044,y+.036,surface+.059,u+.049,y+.507,surface+.464,slate);
      B(u-.043,y+.466,surface+.456,u+.049,y+.519,surface+.911,steel);
    }
    for(let i=0;i<5;i++)B(x,y+i*.103,surface+.456,x+2.306,y+.091+i*.103,surface+.521,oak);
    for(let i=0;i<3;i++)B(x,y+.412,surface+.598+i*.118,x+2.306,y+.464,surface+.699+i*.118,oak);
  }
  for(const x of [1499.441,1503.522]){
    const p=v(x,-270.748,surface+.06);
    rod(p,p.add(Z.scale(.978)),.075,slate,10);
    rod(p.add(Z.scale(.78)),p.add(Z.scale(.941)),.098,cream,12);
    rod(p.add(Z.scale(.941)),p.add(Z.scale(1.023)),.118,steel,12,.078);
  }
  housing(rect(1504.25,-276.394,1507.113,-272.127),surface,35.911,peach,[0,1]);
}
function roofPlant(){
  coping(attic,45.762,tobacco,tile,.197);
  const area=[[1464.44,-283.54],[1470.07,-283.53],[1491.48,-282.63],[1491.77,-285.08],[1470.77,-285.06],
    [1470.89,-288.4],[1467.17,-288.59],[1467.18,-290.74],[1464.59,-290.64]];
  coping(area.reverse(),26.064,tobacco,deck,.137);
  housing(plant,33.011,48.709,peach,[2,3,6]);
  // T139517 is a narrow mechanical room in the rear roof step.
  housing([[1477.47,-289.61],[1484.17,-289.72],[1484.21,-287.34],[1477.51,-287.22]],45.731,47.786,sand,[0,2]);
  cooler(1493.944,-286.662,48.725,3.672,7.221,1.182,2);
  for(const x of [1492.777,1493.239])conduit(x,-289.819,x,-278.123,48.936,.104);
  for(const y of [-289.885,-287.499,-283.264])exhaust(1499.379,y,48.711,.431,.822);
  duct([[1481.63,-291.675],[1481.63,-294.26],[1490.971,-294.26],[1490.971,-290.912]],45.917,.739,.56);
  for(const x of [1468.716,1472.324,1476.784,1481.312])exhaust(x,-295.237,45.762,.334,.833);
}
export function peregrine(){
  group('格伦维尔街合作住宅 · Peregrine Co-operative, corner solaria');
  southFace();laneAndCourt();
  group('格伦维尔街十八号露台与机房 · Peregrine terrace and penthouse');
  garden();roofPlant();
}
