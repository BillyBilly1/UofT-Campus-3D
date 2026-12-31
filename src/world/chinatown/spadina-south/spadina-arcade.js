// Above and below grade, 162–166A Spadina. The upper nail salon
// occupies two adjacent windows. The alteration shop, tattoo studio
// and convenience store are separate lower units. 2026 street-side
// observations establish their order. Interiors, exact cuts and stair
// runs are estimates. Do not use upper signs to name basement doors.
import {B,v,rod,pole,section,glass,red,oak,cast,daylight,slate,zinc,tin,cream,iron,
  panel,roofPanel,letters,roundel} from './kit.js';
import {paint,chamber,springDoor,surround,black,chalk,brass,redOak} from './joinery.js';
import {studioContents} from './merchants.js';
import {arcadeSteps,arcadeBounds,upper,lower} from '../../../simulation/spadina-arcade.js';
const teal=paint(0x167a84,.371),tile=paint(0x2396a5,.38),post=paint(0x8c4b37,.0215),
  faded=paint(0x735749,.0215),wire=paint(0x303d38,.321),apricot=paint(0xcc8146,.22),
  bone=paint(0xdacbbc,.0214),ink=paint(0x19191c,.22),azure=paint(0x31598b,.25),
  enamel=paint(0xf2ebd5,.304),yellow=paint(0xecb340,.22),leaf=paint(0x477260,.0217),
  blush=paint(0xdb9189,.263),wine=paint(0x913c45,.228),neon=paint(0xff5045,1.348);
const ceiling=4.077, soffit=upper-.151, lowerWindow=.946;
const [a,b,c,d]=arcadeBounds;
function jamb(l,r,h,skin,base=.139){
  B(l,-.043,base,r,.526,h,skin);
  if(skin===teal){
    for(let j=1; j<5; j++){
      const x=l+(r-l)*j/5;
      panel(x-.004,x+.004,-.046,base,h,tile);
    }
    for(let z=base+.089;z<h-.009;z+=.093)panel(l,r,-.047,z,z+.006,tile);
  }else{
    for(let z=base+.078;z<h-.009;z+=.079)panel(l,r,-.046,z,z+.004,faded);
  }
}
function fallGuard(l,r,y,z,tone,spans){
  for(const h of [z+.106,z+.966])B(l,y-.023,h,r,y+.021,h+.037,tone);
  for(let i=0;i<=spans;i++){
    const u=l+(r-l)*i/spans;
    B(u-.027,y-.029,z-.021,u+.026,y+.028,z+1.002,tone);
    if(i===spans)break;
    const n=Math.ceil((r-l)/spans/.148);
    for(let j=1;j<n;j++){
      const x=u+(r-l)*j/(n*spans);
      B(x-.009,y-.011,z+.138,x+.009,y+.011,z+.97,tone);
    }
  }
}
function steps(f,skin){
  const {l,r,rise,run,nose,count,depth}=f;
  const up=rise>0,top=up?upper:lower;
  const end=nose+count*run;
  for(let i=0;i<count;i++){
    const y=nose+i*run,z=.14+(i+1)*rise;
    B(l,y,lower-.091,r,y+run,z,skin);
    // The nosing sits fully on the step. It never spans the next tread.
    B(l+.025,y+(up?.005:run-.056),z-.004,r-.025,y+(up?.053:run-.008),z+.003,up?tin:zinc);
    for(const x of [l+.003,r-.042]){
      B(x,y,Math.min(.138,z)-.081,x+.039,y+run,z+.106,wire);
      if(i%2===0)pole(x+.018,y+.038,z+.084,z+.939,.019,wire,7);
    }
  }
  B(l,end,lower-.102,r,depth+.087,top,skin);
  for(const x of [l-.032,r+.032]){
    // Continuous side cheek and guard, with an open top flight.
    B(x-.038,nose,lower-.111,x+.038,depth+.063,up?.146:.231,skin);
    const t=x<l?x+.052:x-.051;
    const y1=nose+.038,y2=end+.038;
    for(const h of [.574,.935]){
      const p=v(t,y1,.14+rise+h),q=v(t,y2,top+h);
      rod(p,q,.025,wire,7);rod(q,v(t,depth-.087,top+h),.025,wire,7);
    }
    for(const y of [end+.033,depth-.107])pole(t,y,top-.014,top+.958,.024,wire,7);
    if(!up){
      for(let y=nose+.058;y<.082;y+=.124)pole(t,y,.216,1.085,.011,wire,5);
      B(t-.021,nose+.015,1.072,t+.021,.146,1.118,wire);
      for(const y of [nose+.03,.096])pole(t,y,.189,1.107,.027,wire,7);
    }
  }
  B(l+.126,depth-.527,top-.003,r-.143,depth-.209,top+.003,slate);
  for(let i=0;i<6;i++)B(l+.148,depth-.506+i*.049,top+.002,r-.152,depth-.49+i*.049,top+.006,zinc);
}
function board(l,r,y,z,h,text,colour,lettersColour,scale){
  B(l,y,z,r,y+.119,z+h,colour);
  B(l-.006,y-.018,z+h-.038,r+.008,y+.121,z+h+.015,iron);
  letters(text,(l+r)*.5,y-.023,z+h*.467,(r-l)*scale,h*.522,lettersColour,1,.013);
}
function windowPanel(l,r,y,b,t,n,m){
  panel(l,r,y,b,t,glass);
  surround(l+.018,r-.018,b+.022,t-.025,y-.057,y+.031,m,.047);
  for(let j=1;j<n;j++){
    const x=l+(r-l)*j/n;
    B(x-.023,y-.063,b,x+.026,y+.03,t,m);
  }
  B(l,y-.061,t-.307,r,y+.025,t-.265,m);
}
function interior(l,r,y,z,t,f,name){
  // Use the existing custom counters and fittings with a new origin.
  section(v(l,y,z-.151),v(r,y,z-.151),width=>{
    studioContents(width,f.l-l+.203,f.r-l-.204,t-z+.15,name);
  });
}
function raised(l,r,f,name){
  const barber=name==='NASIM BARBER', y=f.depth, top=3.704;
  const doorL=f.l+.203,doorR=f.r-.204,left=l+.192,right=r-.173;
  chamber(left,right,upper,ceiling,y,7.692,oak,barber?faded:bone,cream,enamel);
  const sill=upper+.262;
  // Tall windows face the street across a narrow elevated landing.
  B(left,.088,soffit, f.l,y+.043,upper,slate);
  B(left,y-.043,upper,doorL,y+.069,sill,barber?wire:chalk);
  windowPanel(left,doorL,y+.084,sill,top,barber?3:4,iron);
  B(doorR,y-.047,upper,right,y+.094,top,barber?teal:post);
  springDoor(doorL,doorR,y+.025,upper,top,ink,barber?'166':'162');
  interior(left,right,y,upper,top,f,name);
  for(const x of [left+.621,(left+right)*.5,right-.552]){
    B(x-.051,y+.289,3.913,x+.051,6.491,3.961,daylight);
    pole(x,1.094,3.971,4.058,.094,iron,8);
    pole(x,1.094,3.957,3.976,.064,daylight,8);
  }
  B(left,.071,4.011,right,y+.051,ceiling,faded);
  B(left,y-.081,top,right,y+.096,ceiling,post);
  board(left+.011,right-.02,.187,top-.024,.39,barber?'NASIM BARBER SHOP':'AMAZING NAILS',barber?enamel:black,barber?black:chalk,.791);
  fallGuard(left+.056,f.l-.049,.151,upper,wire,3);
  if(!barber){
    letters('OPEN',left+.575,y+.017,3.007,.657,.177,neon,1,.008);
    letters('NAILS',left+1.851,y+.009,3.038,.794,.291,neon,1,.009);
  }else{
    for(let i=0;i<12;i++){
      const z=2.039+i*.092;
      pole(left+.176,.037,z,z+.092,.081,[red,chalk,azure][i%3],10);
    }
    for(const z of [2.01,3.137])pole(left+.176,.037,z,z+.05,.095,tin,10);
    B(right-.031,.035,.151,right+.143,2.786,ceiling,teal);
    for(let z=.224;z<ceiling;z+=.094)B(right-.042,.049,z,right-.029,2.763,z+.006,tile);

  }
}
function salonWindow(){
  const l=b+.168,r=c-.179,y=1.368,z=upper+.198;
  B(l,.094,soffit,r,y+.05,upper,slate);
  chamber(l,r,upper,ceiling,y,5.732,bone,chalk,cream,enamel);
  B(l,y-.033,upper,r,y+.068,z,cream);
  windowPanel(l,r,y+.046,z,3.687,5,iron);
  B(l,y-.047,3.662,r,y+.11,ceiling,post);
  B(l,.035,4.018,r,y+.113,ceiling,faded);
  board(l,r,.152,3.682,.386,'AMAZING NAILS',black,chalk,.698);
  fallGuard(l+.045,r-.045,.147,upper,wire,4);
  for(const [j,x]of [l+.72,l+2.19,r-.727].entries()){
    for(const k of [-.401,.383])B(x+k-.042,2.531,upper,x+k+.042,3.078,upper+.718,oak);
    B(x-.516,2.451,upper+.703,x+.515,3.164,upper+.766,chalk);
    for(let k=0;k<6;k++){
      const p=x-.352+.14*k;
      pole(p,2.819,upper+.766,upper+.903,.039,[wine,leaf,ink,cream,blush,yellow][k],7);
      pole(p,2.819,upper+.903,upper+.974,.023,iron,6);
    }
    pole(x,3.512,upper,upper+.045,.217,zinc,9);
    pole(x,3.512,upper+.037,upper+.468,.04,iron,7);
    pole(x,3.512,upper+.452,upper+.556,.213,j?blush:wine,10);
    B(x-.503,1.719,3.882,x+.504,4.371,3.935,daylight);
    B(x-.49,5.615,upper+.974,x+.488,5.689,3.216,brass);
    panel(x-.443,x+.441,5.612,upper+1.018,3.174,slate);
  }
  for(let i=0;i<5;i++)B(l+.225+i*.919,1.72,3.571,l+.929+i*.919,1.804,3.638,daylight);
}
function basement(l,r,f,up,market){
  const left=l+.192,right=r-.173,doorL=f.l+.189,doorR=f.r-.181,
    side=up.l-.074,y=f.depth,axis=up.depth+.139, frame=market?ink:wine;
  // The flight above is solid. The cellar only widens into the full
  // parcel behind its landing. Keep fittings clear of the return wall.
  chamber(left,right,lower,soffit,axis,7.692,slate,market?cream:ink,post,bone);
  roofPanel(left,side,y+.047,axis,lower,slate);
  B(left-.139,lowerWindow,lower-.044,left,axis,soffit,post);
  B(side,y,lower-.043,up.l,axis,soffit,post);
  B(side,up.depth+.081,lower-.043,right,axis,soffit,post);
  B(right,lowerWindow,lower-.036,right+.117,7.782,soffit,post);
  B(left-.047,7.681,lower-.021,right+.053,7.853,soffit,post);
  B(left,y-.042,lower,doorL,y+.065,soffit,frame);
  springDoor(doorL,doorR,y+.023,lower,soffit-.024,frame,market?'166A':'');
  B(doorR,y-.043,lower,side,y+.065,lower+.326,frame);
  windowPanel(doorR,side,y+.086,lower+.326,soffit-.031,2,frame);
  B(f.r+.074,lowerWindow-.023,lower-.036,side,lowerWindow+.092,.141,post);
  B(f.r+.064,.053,.103,side,lowerWindow+.035,.156,cast);
  fallGuard(f.r+.067,side,.099,.142,wire,2);
  // The header is carried by the deck edge. Keep the down-flight
  // headroom clear all the way to the recessed door.
  board(left+.018,up.l-.051,.002,soffit+.018,.383,
    market?'UNDER PRICE':'TATTOO',market?enamel:black,market?azure:neon,.812);
  if(market){
    interior(left,right,axis+.145,lower,soffit,{l:l+2.443,r:l+3.981},'UNDER PRICE');
    for(let i=0;i<3;i++){
      const x=doorR+.089+i*.366;
      panel(x,x+.317,y+.006,-.755,-.328,[yellow,chalk,red][i]);
      for(let j=0;j<4;j++)panel(x+.031,x+.268,y+.003,-.684+j*.079,-.656+j*.079,azure);
    }
    letters('OPEN',doorR+.577,y-.032,.472,.749,.234,neon,1,.012);
  }else{
    // Ink rack, reclining chair with a separate headrest, framed flash
    // and a work light at the back of the visible studio.
    B(left+.071,4.914,lower,left+1.489,5.418,lower+.883,redOak);
    B(left+.033,4.858,lower+.879,left+1.541,5.444,lower+.944,black);
    for(let i=0;i<12;i++){
      const x=left+.216+.096*i;
      pole(x,5.093,lower+.938,lower+1.063,.043,[wire,wine,teal,brass][i%4],7);
      pole(x,5.093,lower+1.059,lower+1.093,.024,ink,6);
    }
    for(let k=0;k<3;k++){
      const x=left+.377+k*1.231;
      B(x,7.568,lower+.822,x+.841,7.666,.854,brass);
      panel(x+.054,x+.785,7.562,lower+.887,.797,bone);
      for(let j=0;j<3;j++)roundel(x+.419,7.551,-.136+j*.327,.118,j===1?wine:ink,9);
    }
    const x=right-1.287;
    pole(x,4.713,lower,lower+.093,.412,iron,12);
    pole(x,4.713,lower+.091,lower+.692,.103,zinc,10);
    B(x-.431,3.875,lower+.68,x+.431,5.289,lower+.812,ink);
    B(x-.392,5.197,lower+.786,x+.392,5.503,lower+1.276,black);
    B(x-.218,5.131,lower+1.142,x+.218,5.366,lower+1.357,wine);
    pole(x+.61,4.261,lower,.584,.035,brass,8);
    rod(v(x+.61,4.261,.569),v(x,4.481,.733),.028,brass,7);
    pole(x,4.481,.601,.767,.151,enamel,9);
  }
  for(const x of [left+.691,right-.841])B(x-.103,3.115,soffit-.091,x+.104,6.531,soffit-.041,daylight);
}
function alteration(){
  const l=b+.168,r=c-.179;
  B(l,lowerWindow,lower-.055,r,7.804,soffit,post);
  B(l,.103,.138,r,lowerWindow+.038,.157,cast);
  panel(l+.038,r-.047,lowerWindow-.029,.154,soffit,tin);
  for(let z=.194;z<soffit;z+=.064)B(l+.062,lowerWindow-.064,z,r-.096,lowerWindow-.03,z+.016,iron);
  board(l+.098,r-.074,.007,soffit+.018,.383,'MINA DESIGN & ALTERATION',chalk,wine,.905);
  fallGuard(l+.044,r-.036,.155,.156,apricot,4);
  for(let k=0;k<4;k++){
    const x=l+.183+k*1.175;
    rod(v(x,.127,.282),v(x+.917,.127,1.118),.016,apricot,5);
    rod(v(x,.127,1.118),v(x+.917,.127,.282),.016,apricot,5);
  }
}
// Two projecting signs, as seen looking north and south in April 2026.
// Size and mounting details inferred. Both are fixed above head height.
function projecting(x,barber){
  const a=barber?-1.293:-1.012,b=-.222,z=barber?2.827:3.017,t=barber?3.816:3.836;
  B(x-.059,-.174,z-.109,x+.057,.028,t+.112,iron);
  for(const h of [z+.084,t-.087]){
    B(x-.041,a+.027,h-.023,x+.042,-.097,h+.021,iron);
    for(const s of [-1,1])B(x+s*.042-.009,-.188,h-.021,x+s*.042+.01,-.169,h+.021,zinc);
  }
  B(x-.071,a,z,x+.071,b,t,barber?bone:black);
  for(const h of [z,t-.031])B(x-.082,a-.013,h,x+.082,b+.012,h+.031,tin);
  for(const side of [-1,1]){
    const l=side===1?a:b,r=side===1?b:a;
    section(v(x+side*.072,l,0),v(x+side*.072,r,0),w=>{
      if(barber){
        for(let j=0;j<6;j++){
          const u=.053+j*(w-.093)/6;
          panel(u,u+.081,-.007,z+.092,z+.195,j%2?azure:red);
        }
        letters('NASIM',w*.5,-.013,z+.672,w*.816,.182,iron,1,.008);
        letters('BARBER',w*.5,-.013,z+.402,w*.764,.125,wine,1,.008);
      }else{
        letters('NAILS',w*.5,-.016,z+.483,w*.799,.154,blush,1,.009);
        panel(.108,w-.108,-.009,z+.236,z+.261,chalk);
      }
    });
  }
}
export function spadinaArcade(){
  const [lowA,highA,lowB,highB]=arcadeSteps;
  for(const [i,x] of arcadeBounds.entries()){
    jamb(x-(i?.179:0),x+(i===3?0:.192),ceiling,i>1?teal:post);
    B(x-(i?.179:0),.52,lower-.09,x+(i===3?0:.192),7.802,ceiling,i>1?teal:post);
  }
  for(const f of arcadeSteps)steps(f,cast);
  raised(a,b,highA,'AMAZING NAILS');
  salonWindow();
  raised(c,d,highB,'NASIM BARBER');
  basement(a,b,lowA,highA,false);
  basement(c,d,lowB,highB,true);
  alteration();
  projecting(b,false);projecting(d-.084,true);
}
