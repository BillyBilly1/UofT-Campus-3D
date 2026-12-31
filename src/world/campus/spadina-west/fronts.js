import {yardWalk} from '../../../simulation/campus/college-service.js';
import {collegeFrontage} from './college-west.js';
import {avenue710Walls} from './avenue-lobbies.js';
import {janiss,returnDeck720,avenueCourts} from './janiss.js';
import {crescentPair} from './crescent-pair.js';
import {podium,suite} from './sussex-podium.js';
import {mission,passage} from './mission.js';
import {leasing,directory} from './college-courts.js';
import {furnish} from '../spadina-north/room-fittings.js';
// Municipal massing edges are clockwise here, so the shop axis runs from
// the south endpoint to the north. Preserve intersections with adjoining
// massing, including the partial upper floors at 658–666.
import {B,v,rod,paint,cream,glow,wall,ink,brass,stone,lead,glass,zinc,group,panel,
  side,span,plant,door,pane,under,tri,line,flood,pavement,curtain,grille,ash,
  room,rail,flowers,pipe,casing,shade,emitter,pair,concrete} from '../spadina-link/detail.js';
import {partition} from '../spadina-link/plan.js';
import {storefront} from '../spadina-link/retail.js';
import {sash,shopUpper} from '../spadina-link/upper.js';
import {oakHouse} from './oak.js';

function bay(a,b,h,no,name,rhythm,colour,use,upper='cream') {
  const q=partition([1,no,name,'',upper,rhythm,colour,use],a,b);
  const z=storefront(0,q,h);
  shopUpper(0,q,h,z);
}
function pitch(a,b,h,rise,m) {
  const c=(a+b)/2;
  tri(v(a,0,h),v(b,0,h),v(c,0,h+rise),m);
  for(const s of pair){
    const end=s<0?a:b;
    for(const d of [0,5.33]){
      rod(v(end,-.125+d,h),v(c,-.125+d,h+rise),.114,cream,5);
      rod(v(end,-.098+d,h-.212),v(c,-.098+d,h+rise-.212),.047,stone,5);
    }
    const edge=v(end,-.092,h), top=v(c,-.092,h+rise);
    const back=v(0,5.72,0);
    const [l,r]=s<0?[edge,top]:[top,edge];
    tri(l,r,r.add(back),lead);tri(l,r.add(back),l.add(back),lead);
  }
  grille(c-.313,c+.313,-.046,h+.29,.429,ink);
  B(c-.46,-.099,h+.224,c+.46,.044,h+.296,cream);
}
function harbord() {
  group('Harbord / 648–656 Spadina · 维多利亚山墙和五间铺面');
  span([126.63,215.34],[126.38,245.91],w=>{
    bay(0,7.84,7.64,'648','648','WDww','charcoal/ivory/frame','reception','grey g');
    bay(7.84,14.98,7.64,'650','PIG OUT BBQ','dwWw','black/red/apron','noodle','rust at');
    bay(14.98,19.73,7.64,'652','bb.q CHICKEN','wdW','red/white/board','noodle','grey g');
    bay(19.73,24.36,7.64,'654','654','Wdw','bottle/ivory/wood','reception','brick aa');
    bay(24.36,w,7.64,'656','CORA PIZZA','wWd','scarlet/white/apron','noodle','ox tw');
    pitch(8.23,14.62,7.64,2.124,wall.rust);
    pitch(19.8,24.24,7.64,1.756,wall.brick);
    pitch(24.55,w-.11,7.64,1.934,wall.ox);
    // The contemporary infill has a separate upper flat and folded
    // aluminium reveals, interrupting the three older gables.
    sash(14.98,19.73,7.64,10.532,wall.grey,'g',ink);
    B(14.994,-.26,10.396,19.72,9.23,10.533,zinc);
    for(const x of [14.98,19.61]){
      B(x,-.143,3.54,x+.126,8.72,10.45,paint.charcoal);
      B(x-.172,-.288,3.573,x+.136,.194,10.48,stone);
    }
    line('PICK UP & DELIVERY',27.38,-.389,3.081,3.057,.124,cream);
    for(const x of [8.11,14.64,24.55,w-.16]){
      pipe(x,-.188,.367,7.58,.061,lead);
      for(let h=.455;h<7.4;h+=1.332)pipe(x,-.188,h,h+.042,.079,zinc);
    }
    shade(8.14,14.67,-.136,3.026,1.01,.355,paint.black,paint.red,.188);
    for(let j=0;j<21;j++)B(24.581+j*.266,-.112,4.146,24.666+j*.266,.099,4.306,wall.brick);
  });
}
function lobby(w,no,base,material){
  const c=w*.5, a=c-2.17,b=c+2.17;
  // Cut a deep entrance. The ceiling has a lit inner row of downlights
  // and perforated soffit. The glazed second screen is inside the lobby.
  for(const [l,r] of [[0,a],[b,w]]){
    B(l,0,.015,r,.311,base,material);
    B(l,-.026,.123,r,.333,.447,stone);
    for(let h=.524;h<base-.352;h+=.172)panel(l,r,-.003,h,h+.007,stone);
    const x=(l+r)*.5;
    B(x-.486,-.169,1.127,x+.486,.041,1.748,ink);
    line(no,x,-.183,1.364,.81,.205,cream);
    line('SPADINA',x,-.181,1.206,.713,.084,brass);
  }
  B(a,.01,.087,b,5.91,.194,stone);
  B(a,0,base-.45,b,5.86,base,material);
  for(const [x,d] of [[a,1],[b,-1]]){
    B(x-.182,-.228,.14,x+.182,1.41,base-.379,ink);
    for(let u=0;u<6;u++)for(let j=0;j<25;j++)
      panel(x-.163+u*.056,x-.111+u*.056,-.23,.185+j*.118,.295+j*.118,(j+u)%3?paint.charcoal:ironTile);
    side(x,1.4,5.91,.172,base,cream);
    pane(x+d*.18*(d>0?1:6),x+d*.18*(d>0?6:1),.227,base-.46,1,zinc,1.18,1,1.05);
  }
  door(c,1.288,.19,2.137,2.39,zinc);
  panel(c-1.08,c+1.08,1.23,2.578,base-.46,glass);
  door(c,3.796,.19,2.13,2.366,ink);
  panel(a,b,5.783,.153,base,wall.brown);
  B(a+.123,4.336,.182,c-.426,4.871,1.181,stone);
  for(let i=0;i<7;i++)for(let j=0;j<6;j++){
    const x=a+.173+i*.183,h=.215+j*.144;
    panel(x,x+.17,4.333,h,h+.129,zinc);
    panel(x+.086,x+.151,4.331,h+.071,h+.097,ink);
  }
  B(a-.33,-1.52,base-.542,b+.33,1.43,base-.31,lead);
  for(let u=0;u<41;u++)B(a-.289+u*.118,-1.489,base-.564,a-.228+u*.118,1.33,base-.531,zinc);
  directory(c,a,b,no);
  if(no!=='710')line(no,c,-1.535,base-.516,1.08,.192,brass);
  for(const p of pair) {
    flood(c+p*.941,-.75,base-.593,.111);
    flowers(c+p*2.827,-.893,1.25,no==='710'?paint.yellow:paint.rose);
  }
  emitter(v(c,.222,base-.78),7.1,34,0xffdfb5,2);
}
const ironTile=paint.black;
const towers=new Map([
  // occupied storeys above the storefront, base height, cladding
  [137816,[21,4.194,wall.sand]],[137831,[6,3.733,wall.cream]]
]);
function balconies(w,z,top,n,count,m,style){
  const dx=w/count,dz=(top-z)/n;
  for(let j=0;j<n;j++) {
    const t=z+j*dz;
    B(-.027,-1.46,t-.204,w+.036,.2,t+.014,stone);
    B(0,-1.49,t-.183,w,-1.458,t-.04,cream);
    for(let i=0;i<count;i++){
      const l=i*dx,r=l+dx;
      panel(l,r,0,t,t+.233,m);
      panel(l,r,0,t+dz-.478,t+dz,m);
      pane(l+.174,r-.199,t+.201,t+dz-.409,3,ink,.014,i+j,1.741,.808);
      if(style===666&&j<3){
        const type=['LCTNBVSHRBNTLS','VBNRHLTCSHNVBR','SRLVHBSRVTLHNS'][j][i];
        furnish(type,l+.174,r-.199,.014,t+.201,t+dz-.409,Math.min(1.741,.63*(dx-.373)+.32));
        if((j===0&&[2,6,12].includes(i))||(j===1&&[0,8].includes(i))){
          const x=r-.291;
          B(x-.063,-1.231,t+.034,x+.057,.119,t+1.736,lead);
          B(x-.591,-.822,t+.017,x-.073,-.393,t+.436,lead);
          B(x-.632,-.862,t+.435,x-.036,-.367,t+.518,cream);
        }
      }
      for(const x of [l+.079,r-.093])B(x-.097,-.148,t,x+.106,.251,t+dz-.209,m);
      if(style===666&&i%3===1){
        B(l,-1.44,t,r,-1.389,t+1.042,stone);
        B(l,-1.508,t+.988,r,-1.361,t+1.062,cream);
      } else {
        B(l,-1.396,t+.074,r,-1.327,t+.142,ink);
        B(l,-1.396,t+1.036,r,-1.327,t+1.111,zinc);
        for(let k=0;k<4;k++){
          const a=l+dx*k/4,b=a+dx*.25;
          panel(a+.024,b-.024,-1.36,t+.143,t+1.033,glass);
          B(a-.019,-1.412,t+.025,a+.021,-1.301,t+1.106,ink);
        }
      }
      if(j<4&&i%3!==2){
        B(l+.39,-1.1,t,l+.851,-.656,t+.391,lead);
        B(l+.451,-1.046,t+.353,l+.788,-.745,t+.629,paint.bottle);
      }
    }
    for(let i=0;i<=count;i++)if(i===0||i===count||i%2===0){
      const x=dx*i;
      B(x-.065,-1.423,t,x+.072,.052,t+dz-.018,concrete);
    }
  }
}
function sideWindows(w,z,h,levels,n,m,trim=stone){
  for(let j=0;j<levels;j++){
    const a=z+(h-z)*j/levels,b=a+(h-z)/levels;
    for(let i=0;i<n;i++){
      const l=w*i/n,r=w*(i+1)/n;
      if(j<3 && b-a>2.15) sash(l,r,a,b,m,i%3===1?'t':'w',ink,trim);
      else {
        const p=l+(r-l)*.181,q=r-(r-l)*.181;
        panel(l,p,0,a,b,m);panel(q,r,0,a,b,m);
        panel(p,q,0,a,a+.7,m);panel(p,q,0,b-.46,b,m);
        pane(p,q,a+.7,b-.46,2,ink,.039,j+i,1.39,.695);
        B(p-.072,-.127,a+.617,q+.072,.156,a+.704,trim);
      }
    }
    B(0,-.065,b-.131,w,.04,b,trim);
  }
}
function apartments(id,i,z,h,w){
  const [levels,base,m]=towers.get(id);
  if(id===137831&&z===0){avenue710Walls(w,i,h,base);return;}
  if(z>0||w<2.3) {
    panel(0,w,0,z-.011,h,m);
    if(w>2.96)grille(.42,w-.4,-.02,z+.63,Math.min(1.28,h-z-.91),lead);
    return;
  }
  if(id===137816&&i===10){
    const cut=18.51;
    leasing(cut,w,base);
    suite(cut,w);
    lobby(cut,'666',base,wall.sand);
    span([cut,0],[w,0],u=>curtain(0,u,.28,.159,base,15,1,[9,10],3.95));
    for(const x of [cut,25.92,33.42,40.91,w-.17])B(x-.14,-.634,.153,x+.141,.33,base,cream);
    B(cut,-1.17,base-.335,w,.196,base-.099,stone);
  }else if(w>5.6)sideWindows(w,.106,base,1,Math.max(2,Math.round(w/3.73)),m);
  else panel(0,w,0,0,base,m);
  if(id===137816&&(i===2||i===10))balconies(w,base,h,levels,14,m,666);
  else sideWindows(w,base,h,levels,Math.max(1,Math.round(w/3.29)),m);
}
const sussexSquare=new Set([139594,139595,139596,139597,139598,139599]);
export function westElevation(f,id,i,z,h){
  const w=f.width;
  if(collegeFrontage(f,id,i,z,h))return true;
  if((id===137893||id===137859)&&crescentPair(f,id,i,z,h))return true;
  if(id===137813&&z<.2&&mission(f,i,h))return true;
  if(id===139579&&z<.2){
    if(i===1&&w>1.4){passage(f);return true;}
    // The 620 mm return is a limestone jamb, not another shop bay.
    // A full-depth display case here used to cross the service door.
    if(i===0){
      const a=f.at(w,0),b=f.at(0,0);
      span([a.x,a.y],[b.x,b.y],()=>{
        B(0,-.012,.129,w,.151,h,stone);
        B(.017,-.045,.139,w-.013,.053,.412,lead);
        for(let t=.476;t<h-.034;t+=.621)panel(.003,w-.003,-.018,t,t+.012,zinc);
      });
      return true;
    }
  }
  if(id===139102&&(i===4||i===5))return true;
  const slab=id===138455||id===138456||id===138457;
  if(!(slab||towers.has(id)||sussexSquare.has(id)||id===139591||id===137898))return false;
  const a=f.at(w,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],()=>{
    if(slab)janiss(id,i,z,h,w);
    else if(towers.has(id))apartments(id,i,z,h,w);
    else if(id===139591&&i===18){
      podium(w,h);
    } else if(id===137898&&i===2){
      bay(0,6.987,h,'644','644','dWW','ink/ivory/wood','reception','ox aa/ww');
      bay(6.987,w,h,'646','646','wdW','bottle/white/metal','studio','clay ww/aa');
      pitch(.26,6.74,h,2.2,wall.ox);pitch(7.14,w-.19,h,2.13,wall.clay);
    } else if(w<1.551||h-z<2.4)panel(0,w,0,z,h,sussexSquare.has(id)?cream:wall.ox);
    else {
      const setback=sussexSquare.has(id);
      const n=Math.max(1,Math.round((h-z)/3.16));
      if(setback&&i===22&&id===139599) {
        room(0,w,4.361,'666','desk',cream,ink,3,1);
        sideWindows(w,4.361,h,n-1,2,cream,ink);
      } else sideWindows(w,z,h,n,Math.max(1,Math.round(w/(setback?2.67:3.02))),setback?cream:wall.rust,setback?ink:stone);
    }
  });
  return true;
}
export function residences(){
  oakHouse();
  harbord();
  group('Spadina / entry courts at 666, 710 and 720');
  returnDeck720();
  avenueCourts();
  pavement(112.19,299.62,130.05,349.09,.188);
  // Flush thresholds and a drainage break inside the 666 forecourt.
  // Clear of the outer through-walk. Joint layout is interpretive.
  for(const y of [321.876,326.289]){
    B(112.387,y,.182,121.677,y+.145,.198,lead);
    for(let i=0;i<9;i++){
      const x=112.417+i*1.024;
      B(x,y+.011,.193,x+.993,y+.136,.201,stone);
    }
  }
  B(113.41,322.021,.18,115.146,326.277,.197,ink);
  for(let j=0;j<33;j++){
    const x=113.436+j*.051;
    B(x,322.054,.194,x+.023,326.237,.201,zinc);
  }
  for(const y of [320.764,327.52]){
    B(115.221,y-.318,.181,115.565,y+.318,.195,lead);
    for(let j=0;j<7;j++)B(115.247,y-.285+j*.088,.193,115.54,y-.252+j*.088,.198,ink);
  }
  pavement(120.78,441.86,130.04,455.73,.189);
  pavement(119,464.24,129.28,502.1,.19);
  pavement(125.69,246,129.76,273.16,.189);
  // Short private paths from the pavement to the existing closed doors.
  // Keep the service road at 255 clear of the neighbouring building.
  pavement(125.86,-321.136,129.404,-319.034,.166);
  pavement(124.379,-346.455,129.22,-338.436,.158);
  for (const path of yardWalk) pavement(...path);
  pavement(72.803,769.553,80.572,771.604,.174);
  pavement(78.071,761.473,80.541,769.584,.177);
  pavement(111.184,765.712,112.425,767.992,.166);
  // End of the service route. Follow the cast apron across the gate.
  for(const x of [201.813,204.481]){
    B(x-.144,-442.924,.148,x+.149,-441.811,.158,ink);
    for(let j=0;j<12;j++)B(x-.132,-442.913+j*.091,.156,x+.14,-442.876+j*.091,.164,zinc);
  }
  for(const [x,y,z] of [[102.78,467.3,15.113],[88.41,483,53.04],[102.13,498.32,41.89],[86.52,444.8,17.81],[103.44,337.71,66.39]]){
    plant(x,y,z,4.427,2.679,1.54,zinc);
    plant(x+4.81,y,z,1.72,2.061,.937,lead);
  }
}
