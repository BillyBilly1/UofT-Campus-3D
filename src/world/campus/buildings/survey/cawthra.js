// Cawthra Mansions, three wings sharing two courts. City Heritage Planning
// report 113309 pp. 31–33, roof and walk traces from 2024 ortho. The
// raised stone basement has windows of its own. No entry on College.
import { group, segment, M, plate, rod, tri, v, letters, reveal, bronze } from '../park-east/common.js';
import { courtGrounds } from './cawthra-gardens.js';
const buff=new M(0xb89868,.0215), golden=new M(0xb18b5a,.0215), key=new M(0x977856,.0215);
const sand=new M(0xc9bc9f,.0216), bed=new M(0xb2a68b,.0216), cream=new M(0xd6cfbc,.0212);
const wood=new M(0xe0dad0,.22), metal=new M(0x45444a,.381), cap=new M(0xcbc9c2,.256), zinc=new M(0x8f9293,.347);
const plots=[
  [219,[[411.68,-415.17],[422.5,-415.33],[421.71,-467.55],[410.89,-467.38]],11.21,1,11.276],
  [215,[[440.01,-415.62],[450.78,-415.77],[450.03,-467.98],[439.36,-467.53]],10.8,1,10.758],
  [211,[[471.38,-416.05],[482.2,-416.19],[481.51,-468.31],[470.7,-468.26]],11.13,3,41.176],
];
export const mansionLots=new Set([140901,140902,141187]);
function frontispiece(f,x,text) {
  // Broken swan-neck pediment. The two mouldings curl back over the
  // bracketed lintel, leaving a stone urn in the gap.
  for(const s of [-1,1]) {
    const u=x+s*1.097;
    f.ledge(u-.192,u+.192,.063,3.432,-.031,.298,sand);
    f.ledge(u-.121,u+.121,.117,3.316,.29,.383,cream);
    for(const [z,r] of [[.146,.274],[.627,.239],[3.136,.242],[3.321,.31]])
      f.ledge(u-r,u+r,z,z+.157,-.08,.437,cream);
    for(const [d,offset,r] of [[.27,0,.143],[.431,.113,.054]]){
      let prev=f.at(x+s*1.462,3.716+offset,d);
      for(let k=1;k<=19;k++){
        const t=k/19, a=t*3.9;
        const next=f.at(x+s*(1.462-1.103*t-.217*Math.sin(a)),3.716+offset+.539*Math.sin(2.413*t)+.098*t,d);
        rod(prev,next,r,cream,7);prev=next;
      }
      rod(prev,f.at(x+s*.587,4.079+offset,d),r,sand,7);
    }
  }
  for(const [z,h,d] of [[3.448,.168,.348],[3.609,.106,.457],[3.706,.07,.528]])
    f.ledge(x-1.484,x+1.484,z,z+h,-.044,d,cream);
  rod(f.at(x,3.786,.321),f.at(x,4.487,.321),.094,sand,9);
  rod(f.at(x,4.016,.321),f.at(x,4.265,.321),.181,cream,10);
  letters(f,String(text),x,3.451,.514,.141,.368,bronze);
  f.ledge(x-1.046,x+1.046,.027,.154,-.423,.449,bed);
  for(const s of [-1,1])f.ledge(x+s*.134-.016,x+s*.134+.016,.922,1.362,-.382,-.243,cream);
}
// At 211 and 219 in Isabel Amos's photographs the pale frontispiece
// continues to the eaves, with a raised attic surround over the door.
// Keep both existing upstairs lights open through the projecting band.
function entryAxis(f,x,h,no) {
  const pale=new M(0xd4c6a8,.0212), iron=new M(0x272b2a,.337), glassBar=new M(0x3f4141,.434);
  const step=(h-1.977)/3;
  for(let k=1;k<=2;k++){
    const b=1.977+step*k,t=b+step, wide=k===2?1.587:.862;
    const base=k===1?4.461:b;
    f.ledge(x-wide,x+wide,base,b+.477,-.021,.173,pale);
    for(const s of [-1,1]){
      const u=x+s*.586,r=x+s*wide;
      f.ledge(Math.min(u,r),Math.max(u,r),b+.477,t-.456,-.019,.173,pale);
      const j=x+s*.634;
      f.ledge(j-.049,j+.049,b+.443,t-.423,.167,.215,cream);
    }
    f.ledge(x-wide,x+wide,t-.456,t-.019,-.02,.173,pale);
    f.ledge(x-.733,x+.733,b+.358,b+.466,.133,.243,cream);
    f.ledge(x-wide-.063,x+wide+.063,t-.152,t-.021,.153,.219,sand);
    if(k===2) {
      for(let j=0;j<14;j++){
        const p=t=>f.at(x+.684*Math.cos(t),h-.432+.238*Math.sin(t),.192);
        rod(p(j*Math.PI/14),p((j+1)*Math.PI/14),.049,cream,6);
      }
      f.ledge(x-.111,x+.111,h-.266,h-.123,.173,.246,cream);
    }
  }
  // Paired dark leaves, kickplates, pulls and small rectangular lights.
  for(const s of [-1,1]){
    const c=x+s*.494;
    f.ledge(c-.471,c+.471,.17,.568,-.379,-.317,iron);
    f.ledge(c-.394,c+.394,.247,.467,-.32,-.303,glassBar);
    for(const j of [-1,1]){
      const a=c+j*.417;
      f.ledge(a-.037,a+.037,.488,2.71,-.376,-.323,iron);
    }
    for(const z of [1.134,1.953,2.646])f.ledge(c-.448,c+.448,z,z+.044,-.373,-.321,iron);
    f.ledge(c-.019,c+.019,.558,2.655,-.368,-.329,iron);
    const u=x+s*.146;
    for(const z of [.986,1.271])rod(f.at(u,z,-.305),f.at(u,z,-.204),.016,bronze,6);
    rod(f.at(u,.984,-.202),f.at(u,1.28,-.202),.019,zinc,8);
    const rail=x+s*1.213;
    for(const d of [.583,1.491])rod(f.at(rail,.134,d),f.at(rail,1.062,d),.026,iron,6);
    rod(f.at(rail,1.069,.391),f.at(rail,1.069,1.529),.028,iron,6);
    for(let j=0;j<5;j++){
      const u=.72+j*.143;
      rod(f.at(rail,.158,u),f.at(rail,1.046,u),.011,iron,5);
    }
  }
  // A shallow stone apron over the courtyard flags. The graded path
  // reaches this threshold without a jump. The precise riser is inferred.
  f.ledge(x-1.277,x+1.277,.092,.172,.419,1.572,sand);
  f.ledge(x-1.278,x+1.278,.129,.173,1.554,1.661,cream);
  f.ledge(x-.203,x+.203,3.315,3.438,.35,.555,iron);
  f.ledge(x-.148,x+.148,3.292,3.327,.419,.517,new M(0xffe5bd,1.452));
  for(const s of [-1,1]){
    const y=x+s*.323;
    f.ledge(y-.071,y+.071,3.489,3.599,.345,.403,pale);
  }
  if(no!==215) {
    const c=x+(no===219?2.386:-2.391);
    f.ledge(c-.598,c+.598,1.327,1.902,.065,.474,glassBar);
    f.ledge(c-.556,c+.556,1.375,1.847,.451,.521,cap);
    for(let j=0;j<6;j++)f.ledge(c-.442,c+.444,1.443+j*.052,1.464+j*.052,.518,.532,metal);
  }
}
function cooler(f,x,z) {
  f.ledge(x-.374,x+.374,z,z+.433,-.154,.418,zinc);
  f.ledge(x-.342,x+.342,z+.026,z+.394,.414,.447,cap);
  for(let i=0;i<6;i++)f.ledge(x-.302,x+.301,z+.049+i*.052,z+.073+i*.052,.442,.462,metal);
  for(const s of [-1,1])rod(f.at(x+.281*s,z-.298,.022),f.at(x+.281*s,z+.012,.341),.015,zinc,5);
}
function arch(f,x,r,z) {
  for(let i=0;i<13;i++){
    const a=i*Math.PI/13,b=(i+1)*Math.PI/13;
    const point=(t,R)=>f.at(x+R*Math.cos(t),z+R*Math.sin(t),.083);
    const fill=t=>f.at(x+r*Math.cos(t),z+r*Math.sin(t),.057);
    tri(f.at(x,z,.057),fill(b),fill(a),cream);
    rod(point(a,r),point(b,r),.075,sand,6);
    rod(point(a,r-.045),point(a,r+.134),.012,key,5);
  }
  f.ledge(x-.091,x+.091,z+r-.1,z+r+.226,-.042,.163,cream);
}
function elevation(f,index,no,h,door) {
  const w=f.width, long=index%2===1;
  const axes=long?[2.228,5.39,8.278,11.104,14.031,17.493,20.327,23.011,26.095,29.194,31.826,34.627,38.069,41.118,44.038,46.783,49.887]:
    index===0?[1.318,w/2,w-1.318]:[1.646,4.294,6.429,w-1.681];
  const step=(h-1.977)/3;
  for(let k=0;k<4;k++){
    const z=k===0?-.161:1.977+step*(k-1),top=k===0?1.977:1.977+step*k;
    const material=k===0?bed:no===211?golden:buff;
    let edge=0;
    for(const [j,c] of axes.entries()){
      const portal=door && Math.abs(c-door)<.7;
      const x=portal?door:c,wide=long&&[0,5,8,11,16].includes(j);
      const r=portal&&k<2?1.014:wide?.874:k?.586:.497;
      const a=x-r,b=x+r;
      f.panel(edge,a,z,top,0,material);
      if(portal&&k<=1){
        if(!k) {
          reveal(f,a,b,.148,3.396,{depth:2.561,plane:-.375,frame:bronze,divisions:2,transom:.775,blind:false});
          f.panel(a,b,z,.148,0,bed);
          frontispiece(f,x,no);
          entryAxis(f,x,h,no);
        } else f.panel(a,b,3.396,top,0,material);
      } else{
        const lo=k?z+.477:.381,hi=k?top-.456:1.598;
        f.panel(a,b,z,lo,0,material);f.panel(a,b,hi,top,0,material);
        reveal(f,a,b,lo,hi,{plane:-.144,frame:wood,divisions:wide?2:1,transom:.494,depth:1.452});
        f.ledge(a-.117,b+.117,lo-.098,lo,-.076,.128,sand);
        f.ledge(a-.094,b+.094,hi,hi+.127,-.041,.064,k?key:sand);
        if(k>0 && long && ((no===219&&index===1&&[2,7,11].includes(j)&&k===2)||
          (no===211&&index===3&&[1,6,12,14].includes(j)&&k===1)||
          (no===215&&index===3&&[4,6,8,15].includes(j)&&k===3))) cooler(f,x,lo+.031);
        if(k===1 && ((index===0&&j===1)||(long&&(j===4||j===12))))arch(f,x,r+.082,hi+.018);
        if(!k)for(let t=a+.146;t<b;t+=.193)rod(f.at(t,lo,.039),f.at(t,hi,.039),.012,metal,5);
      }
      edge=b;
    }
    f.panel(edge,w,z,top,0,material);
    if(k===0||k===2){
      for(const [a,b] of door&&k===0?[[0,door-1.23],[door+1.23,w]]:[[0,w]]){
        f.ledge(a-.031,b+.031,top-.173,top-.038,-.041,.112,sand);
        f.ledge(a-.043,b+.043,top-.038,top+.041,-.041,.157,cream);
      }
    }
  }
  for(let k=0;k<30;k++){
    const z=2.034+k*(h-2.471)/30,r=k%2?.459:.722;
    for(const x of [0,w-r])f.ledge(x,x+r,z,z+(h-2.471)/30-.013,-.036,.063,k%2?key:golden);
  }
  for(const [a,b,d] of [[-.394,-.252,.183],[-.132,.039,.382],[.038,.101,.476],[.101,.164,.434]])
    f.ledge(-.071,w+.071,h+a,h+b,-.137,d,cream);
  for(let j=.214;j<w;j+=.558){
    f.ledge(j-.082,j+.082,h-.271,h-.088,.01,.32,sand);
    f.ledge(j-.056,j+.056,h-.315,h-.197,.038,.241,cream);
  }
  for(const x of [.286,w-.286])rod(f.at(x,.33,.182),f.at(x,h-.119,.182),.052,zinc,6);
}
export function cawthra(){
  group('考斯拉公寓三栋院落 · Cawthra Mansions at 211, 215 and 219 College');
  for(const [number,p,h,side,station] of plots){
    p.forEach((a,i)=>elevation(segment(a,p[(i+1)%4]),i,number,h,i===side?station:null));
    plate(p,h,cap);
    const f=segment(p[1],p[2]);
    f.ledge(10.93,44.803,h,h+.133,-5.277,-4.841,zinc);
    f.ledge(10.69,11.132,h,h+.121,-6.849,-4.841,zinc);
    for(let j=0;j<3;j++){
      const x=41.846+j*1.691;
      f.ledge(x,x+1.296,h,h+.638,-6.168,-4.152,cream);
      for(let k=0;k<7;k++)f.ledge(x+.145,x+1.142,h+.081+k*.067,h+.105+k*.067,-4.166,-4.066,metal);
      f.ledge(x+.176,x+1.092,h+.629,h+.709,-5.649,-4.66,zinc);
    }
    for(let j=0;j<26;j++)f.ledge(1.125+j*1.93,1.148+j*1.93,h,h+.011,-10.513,-.217,cream);
  }
  courtGrounds(plots[0][1],false);
  courtGrounds(plots[1][1],true);
}
