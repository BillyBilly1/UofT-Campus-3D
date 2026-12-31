// CampusOne at 253 College. HIDI project sheet and U of T north-west
// photograph. The two brick bookends are different heights. The recess
// between the plate-glass towers continues down to the dining hall.
import { M, B, reveal, letters, bronze, rod, v, segment, fence } from '../park-east/common.js';
import { glazing, upperPane } from '../interiors.js';

const silver=new M(0xb4babf,.339), ash=new M(0x91989f,.315), zinc=new M(0x636d76,.38);
const metal=new M(0x323c48,.45), blue=new M(0x394e60,.293), sky=new M(0x688496,.291);
const red=new M(0x8b4d3e,.0215), lintel=new M(0x77473e,.0215), buff=new M(0xaa7359,.0215);
const cast=new M(0xb8b3a8,.0214), paint=new M(0xede7d8,.32), pane=glazing(upperPane);
export const oneParcel=id=>[141681,141684,141685,141688,141691,141692,141693,141694].includes(id);
export const oneTerrace=id=>id===141679||id===141680||id===141682||id===141683||id===141687;

// Three alternating lengths of silver panels between vertical strips.
// The bedroom openings have an operable lower light. The four-storey
// glazed head and the full-height link have their own mullion spacing.
function tower(f,base,top,id) {
  const w=f.width,p=f.at(w/2,0),north=f.n.y>.94;
  const link=id===141693 && north && p.y< -414.1 || id===141694 && Math.abs(f.n.x)>.92 && p.y< -443;
  const glassEnd=id===141685 && Math.abs(f.n.x)>.9;
  const mullion=link||glassEnd;
  const crown=id===141694;
  const step=(72.9-10.6)/19;
  const n=mullion?Math.max(1,Math.round(w/1.417)):Math.max(1,Math.round(w/2.985));
  const pitch=w/n;
  if(w<1.013 || (crown&&base>=72.89)){
    f.panel(0,w,base,top,0,crown?ash:zinc);
    if(w>1)for(let j=.25;j<w-.1;j+=.314)f.ledge(j-.028,j+.026,base,top,-.026,.097,zinc);
    return;
  }
  if(base<10.6){
    f.panel(0,w,base,10.6,0,lintel);
    for(const z of [.379,4.814,9.986])if(base<z)f.ledge(0,w,z,z+.172,-.036,.086,cast);
  }
  for(let k=0;k<19;k++){
    const lo=10.6+k*step, hi=lo+step;
    const z=Math.max(base,lo);
    if(hi<=z+.001)continue;
    if(hi-z<1.821) { f.panel(0,w,z,hi,0,ash);continue; }
    for(let j=0;j<n;j++){
      const a=j*pitch,b=a+pitch,c=(a+b)*.5;
      const curtain=mullion || (k>=15 && id!==141694) ||
        (id===141693 && !north && Math.min(j,n-j-1)===0);
      const r=curtain?pitch*.499:Math.min(.561,pitch*.364);
      const offset=curtain?0:Math.min(.184,pitch*.046)*([0,1,-1,0,0,1][(j+Math.floor(k/3))%6]);
      const x=c-r+offset,y=c+r+offset;
      const sill=lo+(curtain?.27:.617),head=hi-(curtain?.33:.365);
      const frame=curtain?blue:((j%3===0&&k%4===2)?ash:silver);
      if(z>sill) { f.panel(a,b,z,hi,0,frame);continue; }
      f.panel(a,x,z,hi,0,frame);f.panel(y,b,z,hi,0,frame);
      f.panel(x,y,z,sill,0,curtain?blue:zinc);
      f.panel(x,y,head,hi,0,curtain?sky:zinc);
      reveal(f,x,y,sill,head,{plane:-.113,glass:pane,frame:metal,depth:1.151,divisions:curtain&&pitch>2?2:1,transom:curtain?.79:.284,sill:false});
      if(!curtain){
        for(const m of [x,y])f.ledge(m-.044,m+.043,z,hi,-.104,.066,metal);
        if(j%2===0)f.panel(x+.042,y-.042,sill+.042,sill+.527,-.072,blue);
      }
      f.ledge(a-.018,a+.019,z,hi,-.025,.054,curtain?metal:ash);
    }
    f.panel(0,w,hi-.038,hi,.015,metal);
  }
  if(crown) {
    f.panel(0,w,72.9,top,0,ash);
    for(let x=.634;x<w-.36;x+=1.127)f.ledge(x-.02,x+.02,72.91,top,-.052,.074,silver);
    for(let x=1.473;x<w-1.491;x+=4.413){
      f.ledge(x-.563,x+.563,74.414,76.445,-.08,.035,metal);
      for(let i=0;i<12;i++)f.ledge(x-.513,x+.513,74.503+i*.158,74.553+i*.158,.018,.104,zinc);
    }
  }
  f.ledge(-.045,w+.045,top-.141,top+.139,-.291,.148,metal);
}
function retail(f,z,h,entry) {
  const w=f.width,n=Math.max(1,Math.round(w/1.378));
  for(let j=0;j<n;j++){
    const a=j*w/n,b=(j+1)*w/n;
    const door=entry ? j===1||j===2 : j===n-2;
    const lo=door?.162:.376;
    f.ledge(a,b,z,lo,-.138,.084,cast);
    reveal(f,a,b,lo,h-.528,{frame:metal,transom:.852,depth:2.66,plane:door?-.41:-.163,blind:false});
    if(door){
      f.ledge(a+.084,a+.113,1.094,1.587,-.414,-.296,paint);
      f.ledge(a+.061,b-.061,lo,lo+.184,-.448,-.328,zinc);
    }else{
      for(const t of [.749,1.743])f.ledge(a+.089,b-.089,t,t+.063,-2.544,-1.854,ash);
      f.ledge(a+.091,b-.091,h-1.01,h-.943,-2.426,-1.61,new M(0xf6d4a1,-1.331));
    }
    f.ledge(a-.055,a+.049,lo,h,-.221,.157,metal);
  }
  f.ledge(0,w,h-.54,h,-.37,.18,metal);
  f.ledge(-.043,w+.043,h-.08,h+.045,-.14,entry?1.631:.448,ash);
  if(entry&&w>3.1) letters(f,'CAMPUSONE',w*.5,h-.464,w*.82,.317,.208,paint);
}
function college(f,z,h,id) {
  const w=f.width,entry=id===141691, north=f.n.y>.94&&w>3;
  if(north&&z<.5)retail(f,z,4.285,entry);
  else if(z<4.285) f.panel(0,w,z,4.285,0,red);
  if(entry){
    if(!north){f.panel(0,w,Math.max(4.285,z),h,0,metal);return;}
    for(let i=0;i<3;i++){
      const t=4.285+i*(h-4.285)/3;
      reveal(f,0,w,t,t+(h-4.285)/3-.497,{plane:-.196,frame:metal,depth:2.172,divisions:4});
      f.ledge(0,w,t+(h-4.285)/3-.515,t+(h-4.285)/3,-.218,.132,blue);
    }
    return;
  }
  const side=Math.abs(f.n.x)>.9;
  if(w<1.625||side){
    f.panel(0,w,Math.max(4.285,z),h,0,red);
    for(let t=Math.max(4.285,z)+.649;t<h;t+=.664) f.panel(0,w,t,t+.02,.013,lintel);
  }else{
    const n=north?4:Math.max(1,Math.round(w/3.02));
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n;
      const x=a+(b-a)*.328,y=b-(b-a)*.281;
      for(let i=0;i<7;i++){
        const lo=4.285+i*(h-4.285)/7,end=4.285+(i+1)*(h-4.285)/7;
        const t=Math.max(z,lo);
        if(end<=t)continue;
        if(end-t<2){f.panel(a,b,t,end,0,red);continue;}
        const l=i===0&&north?a+.087:x,r=i===0&&north?b-.088:y;
        f.panel(a,l,t,end,0,red);f.panel(r,b,t,end,0,red);
        f.panel(l,r,t,t+.374,0,metal);f.panel(l,r,end-.433,end,0,blue);
        reveal(f,l,r,t+.374,end-.433,{plane:-.178,frame:metal,divisions:i?1:2,transom:.278});
        for(const p of [l,r])f.ledge(p-.074,p+.074,t,end,-.203,.109,lintel);
      }
      if(b-a>1.9)for(let t=Math.max(z,4.285)+.457;t<h;t+=.548)f.panel(a+.042,x-.112,t,t+.019,.013,buff);
    }
  }
  f.ledge(-.061,w+.061,h-.284,h+.238,-.296,.136,lintel);
  f.ledge(-.087,w+.087,h+.236,h+.308,-.324,.181,metal);
}

// South face steps down towards the residential lane. Back-of-house
// detailing here and the fan positions are inferred, not measured.
function podium(f,z,h,id){
  const w=f.width,east=id===141687, court=id===141686 && f.n.x>.93;
  const south=f.n.y<-.94;
  const n=w<1.692?0:Math.max(1,Math.round(w/(east?3.418:2.913)));
  if(!n||h-z<1.617||Math.abs(f.n.x)>.931&&!east&&!court){
    f.panel(0,w,z,h,0,red);
    if(w>.161)f.ledge(0,w,h-.237,h+.14,-.126,.099,metal);
    return;
  }
  let base=z;
  for(let i=0;i<6;i++){
    const hi=[4.36,7.481,10.6,13.291,15.9,21.2][i];
    if(hi<=base||hi>h+.01)continue;
    for(let j=0;j<n;j++){
      const p=w*j/n,q=w*(j+1)/n;
      const a=p+(q-p)*.217,b=q-(q-p)*.217;
      const service=((south||east)&&j===1&&i===0) || (court&&i===0&&j%3===1);
      const lo=service?.161:base+.595,head=hi-.475;
      f.panel(p,a,base,hi,0,red);f.panel(b,q,base,hi,0,red);
      f.panel(a,b,base,lo,0,lintel);f.panel(a,b,head,hi,0,red);
      if(i===5 || service) {
        f.ledge(a,b,lo,head,-.11,.025,metal);
        for(let k=lo+.095;k<head;k+=.162)f.ledge(a+.043,b-.043,k,k+.039,.016,.079,zinc);
      }else reveal(f,a,b,lo,head,{frame:metal,transom:.265,depth:1.16,divisions:east?2:1});
      f.ledge(a-.094,b+.094,lo-.089,lo,-.048,.113,cast);
    }
    base=hi;
  }
  f.panel(0,w,base,h,0,red);
  f.ledge(-.041,w+.045,h-.326,h+.096,-.118,.098,lintel);
  f.ledge(-.064,w+.068,h+.092,h+.199,-.156,.176,metal);
  if(south&&w>4)fence(f,.146,w-.167,h+.148,h+1.211,-.217,metal);
}
export function oneTerraceWall(f,z,h,pts,id) { podium(f,z,h,id); }
export function oneElevation(f,id,z,h) {
  if(!oneParcel(id))return false;
  const p=f.at(f.width/2,0,.087);
  if(id===141681||id===141684) {
    if(f.n.y<-.9)z=Math.max(z,15.9);
    podium(f,z,h,id);
  } else if(id===141688||id===141691||id===141692){
    if(id===141688&&f.n.y<-.9)z=Math.max(z,10.6);
    college(f,z,h,id);
  }else{
    if((id===141685&&f.n.y>.9&&p.x>=213.3&&p.x<215.32)||
      (id===141694&&Math.abs(f.n.x)>.94&&p.y> -450.15&&p.y< -426.33))z=Math.max(z,10.6);
    tower(f,z,h,id);
  }
  return true;
}
export function oneServices() {
  for(const [x,y,z,w,d] of [[218,-447,77.9,4.714,7.846],[225.16,-436.892,77.9,6.117,6.227],[235.93,-443.932,10.6,4.499,3.161]]) {
    B(x,y,z,x+w,y+d,z+.194,cast);
    B(x+.151,y+.158,z+.193,x+w-.15,y+d-.154,z+1.397,zinc);
    for(let i=0;i<8;i++)B(x+.211,y+.087,z+.271+i*.131,x+w-.221,y+.171,z+.313+i*.131,metal);
    for(const s of [.27,.73]){
      const c=x+s*w;
      for(let j=0;j<7;j++)B(c-.736,y+d*.48-.598+j*.186,z+1.391,c+.738,y+d*.48-.505+j*.186,z+1.459,metal);
    }
  }
  for(const x of [216.27,233.99]) {
    rod(v(x,-449.946,78.097),v(x,-427.261,78.097),.123,ash,8);
    for(let j=0;j<11;j++){
      const y=-448.513+j*2.043;
      B(x-.277,y,77.893,x+.271,y+.179,78.106,metal);
    }
  }
  for(const [a,b] of [[[208,-461.143],[222.12,-461.131]],[[230.743,-457.68],[244.668,-457.628]],
    [[211.83,-413.703],[220.881,-413.701]],[[226.887,-413.664],[238.29,-413.611]]]){
    const f=segment(a,b);
    f.ledge(0,f.width,72.852,73.42,-.13,.131,silver);
    f.ledge(0,f.width,73.41,73.503,-.144,.161,metal);
  }
}
