// Exterior basement access beside the management office of 50 Stephanie.
// The low return cloud is two opposed flights, not a one-way garage ramp.
// Slab and thresholds are in Campus space so both street layers share a cut.
import {M,B,v,Z,rod,rodZ,frame,beam,emitter,div,group} from './craft.js';
import {galleryOfficeCut} from './beverley-cut.js';
import {stair50,stairMouth} from './office-plan.js';
const [l,s,r,n]=galleryOfficeCut;
const {west,east,divider,half,back,turn,tread,steps,top,rise,middle,bottom,north}=stair50;
const left=divider-half,right=divider+half,y0=stairMouth;
const cement=new M(0xb3ab9a,.0214),concrete=new M(0x979286,.0214),
  wall=new M(0xa9a597,.0214),face=new M(0x89877e,.0213),
  grit=new M(0x908e86,.0213),sill=new M(0xbdb5a3,.0212),
  lead=new M(0x383c3f,.452),paint=new M(0x313436,.0219),
  ink=new M(0x272728,.371),gasket=new M(0x303030,.294),
  zinc=new M(0x98999c,.497),alloy=new M(0xa7abac,.476),
  steel=new M(0x616562,.384),rust=new M(0x826352,.26),
  pine=new M(0x58636b,.0219),mat=new M(0x737170,.212),
  glass=new M(0xfde6b2,1.492);
const sub=bottom-.263;
function treadPanel(x,u,y,t,z,up){
  const yNose=up?y:t;
  B(x,y,sub,u,t,z,concrete);
  B(x+.003,yNose-.012,z-.034,u-.002,yNose+.013,z+.002,sill);
  const toward=up?1:-1;
  for(let i=0;i<3;i++){
    const j=yNose+toward*(.044+.015*i);
    B(x+.044,j-.003,z-.002,u-.047,j+.004,z+.003,mat);
  }
}
function stepFinish(){
  B(l,s,sub-.114,r,n,sub,concrete);
  B(west,back,sub,east,turn,middle,grit);
  for(let j=0;j<steps-1;j++){
    const y=turn+tread*j,t=y+tread,z=(j+1)*rise;
    treadPanel(west,left,y,t,middle+z,true);
    treadPanel(right,east,y,t,middle-z,false);
    B(left,y,sub,right,t,middle+z+.104,wall);
  }
  // Landing at basement level continues under the entrance slab.
  B(west,y0,sub,east,north,bottom,grit);
  B(l,y0,top-.139,r,n,top,cement);
  // The 139 mm approach slab is shallower than a 165 mm riser. Carry
  // its vertical return down behind the upper tread; the opposite bay
  // must stay open at basement level.
  B(west-.021,y0-.003,top-rise-.027,left+.023,y0+.117,top-.061,concrete);
  B(l+.037,y0-.028,top-.047,divider,y0+.023,top+.003,sill);
  for(let t of [y0+.042,y0+.064,y0+.085])
    B(west+.03,t,top-.007,left-.031,t+.009,top+.004,steel);
  B(l,s,sub,west,y0,.462,wall);
  B(east,s,sub,r,y0,.491,wall);
  B(west,s,sub,east,back,.466,wall);
  B(l-.017,s-.021,.445,r+.015,back+.018,.509,sill);
  B(l-.018,back+.018,.444,west+.022,y0+.037,.495,sill);
  B(east-.021,back+.023,.456,r+.019,y0+.034,.519,sill);
  B(right,y0-.049,top-.128,east,y0+.086,.438,wall);
  B(left,y0-.021,sub,right,y0,top+.144,wall);
  B(left,y0-.066,.412,east-.017,y0+.088,.48,sill);
  // The last slab and rim retain the soil above the sunken landing.
  B(l,y0,sub,west,n,top-.135,wall);
  B(east,y0,sub,r,n,top-.136,wall);
  B(west,north,sub,east,n,top-.135,wall);
  B(west+.006,back+.008,middle-.025,east-.005,back+.073,middle+.021,face);
  B(west+.002,back+.022,.339,east-.002,back+.039,.377,face);
  for(let i of [0,1]){
    const x=divider+(i?.243:-.216),y=back+.359,z=middle;
    B(x-.127,y-.096,z-.021,x+.128,y+.094,z+.008,steel);
    B(x-.111,y-.084,z+.005,x+.114,y+.077,z+.013,gasket);
    for(let j=0;j<7;j++)B(x-.105+j*.034,y-.079,z+.008,x-.093+j*.034,y+.078,z+.017,j===1?rust:zinc);
  }
}
function upright(x,y,a,b){
  B(x-.058,y-.061,a-.017,x+.052,y+.054,a+.025,lead);
  B(x-.023,y-.023,a+.023,x+.025,y+.025,b,paint);
  B(x-.027,y-.026,b-.065,x+.029,y+.029,b-.023,ink);
  for(let k of [-1,1])rodZ(x+.039*k,y+.027*k,a+.018,a+.033,.007,zinc,6);
}
function edgeRail(x,y,u,t,a,b,n){
  const d=Math.hypot(x-u,y-t);
  for(let i=0;i<=n;i++)upright(div(i,n,x,u),div(i,n,y,t),a,b);
  for(let h of [a+.096,b-.097,b])
    beam(v(x,y,h),v(u,t,h),.037,.045,paint,Z);
  const steps=Math.max(2,Math.ceil(d/.117));
  for(let i=1;i<steps;i++){
    const p=div(i,steps,x,u),q=div(i,steps,y,t);
    if(Math.abs(Math.round(n*i/steps)-n*i/steps)*d/n<.041)continue;
    B(p-.009,q-.009,a+.1,p+.008,q+.008,b-.101,lead);
  }
}
function grip(x,dir,k){
  const z=middle+.887,h=z+dir*steps*rise;
  const a=v(x,turn-.247,z),b=v(x,turn-.067,z),
    c=v(x,y0+.078,h),d=v(x,y0+.288,h);
  for(let [f,g]of [[a,b],[b,c],[c,d]]){
    rod(f,g,.023,steel,11);
  }
  for(let p of [a,d]){
    if(dir===1&&p===d){
      // The end of the upper handrail returns to the entrance slab.
      rodZ(p.x,p.y,top,p.z+.018,.023,steel,11);
      rodZ(p.x,p.y,top-.002,top+.034,.061,lead,9);
      continue;
    }
    const q=p.add(v(k*.081,0,-.078));
    rod(p,q,.022,zinc,9);
    rod(q,q.add(v(k*.037,0,0)),.033,lead,9);
  }
  for(let i of [.207,.687]){
    const p=b.add(c.sub(b).scale(i)),q=p.add(v(0,0,-.071));
    rod(p,q,.014,zinc,9);
    if(dir===1&&q.z>.41){
      const seat=v(x-.111,q.y,.486);
      rod(q,seat,.016,lead,7);
      B(seat.x-.068,seat.y-.038,.474,seat.x+.041,seat.y+.043,.506,zinc);
    }else rod(q,q.add(v(k*.098,0,-.011)),.016,lead,7);
  }
}
function handrails(){
  edgeRail(l+.072,s+.095,l+.072,y0-.036,.495,1.431,3);
  edgeRail(r-.071,s+.129,r-.071,y0-.042,.519,1.448,3);
  edgeRail(l+.187,s+.076,r-.172,s+.076,.509,1.445,2);
  edgeRail(divider,y0+.024,r-.176,y0+.024,.48,1.379,1);
  grip(west+.089,1,-1);grip(east-.093,-1,1);
  const a=v(divider,turn-.027,middle+1.141),b=v(divider,y0-.024,1.355);
  rod(a,b,.03,lead,12);
  for(let j=0;j<steps;j++){
    const y=j===steps-1?b.y-.023:turn+.047+j*tread,x=divider,h=middle+rise*(j+1);
    const z=a.z+(b.z-a.z)*(y-a.y)/(b.y-a.y);
    B(x-.016,y-.019,j===steps-1?top-rise+.061:h+.031,x+.017,y+.024,z,lead);
    B(x-.039,y-.043,h+.082,x+.039,y+.047,h+.115,zinc);
    if(j<steps-1){
      const r=y+tread*.5;
      const stop=a.z+(b.z-a.z)*(r-a.y)/(b.y-a.y);
      B(x-.008,r-.009,h+.082,x+.009,r+.012,stop,paint);
    }
  }
}
function doorAtBottom(){
  // No readable doorway photograph. Keep a plain leaf, louvres and closer.
  const x=divider+.509,a=x-.5,b=x+.503,t=north-.127,z=bottom+.017;
  frame(a,b,t,z,z+2.154,.067,.108,lead);
  B(a+.062,t+.039,z+.002,b-.068,t+.092,z+2.099,pine);
  B(a+.078,t+.031,z+.021,b-.079,t+.067,z+.298,zinc);
  B(a-.015,t-.129,z-.018,b+.016,t+.111,z+.02,alloy);
  B(a+.114,t+.021,z+.831,a+.213,t+.052,z+1.217,lead);
  rod(v(a+.169,t-.018,z+.971),v(a+.169,t+.035,z+.971),.027,zinc,10);
  rod(v(a+.161,t-.017,z+.971),v(a+.331,t-.017,z+.971),.019,alloy,10);
  B(a+.253,t+.017,z+.408,b-.254,t+.059,z+.765,steel);
  for(let j=0;j<9;j++){
    const h=z+.442+j*.034;
    B(a+.268,t+.012,h,b-.269,t+.022,h+.021,lead);
  }
  const l=divider-.587;
  for(let k=0;k<4;k++){
    rodZ(l+k*.114,north-.082,bottom+.051,-.076,.018,k?zinc:lead,8);
    for(let j=0;j<3;j++)rodZ(l+k*.114,north-.082,bottom+.22+j*.802,bottom+.253+j*.802,.024,steel,8);
  }
  B(l-.114,north-.136,bottom+.737,l+.486,north-.018,bottom+1.332,steel);
  B(l-.093,north-.157,bottom+.759,l+.459,north-.116,bottom+1.309,face);
  B(l+.314,north-.175,bottom+1.027,l+.372,north-.121,bottom+1.121,gasket);
  B(x-.162,t-.058,z+2.181,x+.148,t+.111,z+2.287,lead);
  B(x-.131,t-.089,z+2.184,x+.128,t-.025,z+2.239,glass);
  emitter(v(x,t-.284,z+2.172),1.821,.492,0xffdfbc);
}
export function serviceStair(){
  group('Gallery Towers · courtyard double-return stair');
  stepFinish();
  handrails();
  doorAtBottom();
}
