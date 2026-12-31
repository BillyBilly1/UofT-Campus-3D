import {
  M,v,B,quad,tri,span,group,rod,tube,pole,TAU,disk,plate,slab,strip,
  led,warm,nickel,bronze,brass,white,concrete,emitter,type,
} from './construction.js';
import {
  ashlar,front,bed,end,lip,slant,molded,relief,archivolt,tympanum,order,boss,leaf,corbels,
  registerRow,line,sashLight,light,lunette,ash,pink,tawny,pinkRed,umber,walnut,dark,rust,
  brown,cherry,pale,lead,sheet,rib,edge,coal,sash,bronzeCast,gable,
} from './old-stone.js';
import { level,podium as floor,mainDoor,openings,round } from './old-plan.js';
import { spire,pinnacle } from './old-clock.js';
const L=1393.722,R=1408.825,X=mainDoor[0],spring=6.424;
const mahogany=new M(0x523328,.0218),gold=new M(0x8c6337,.462),stone=new M(0xb98873,.0212),
  rose=new M(0x977261,.0212),mask=new M(0xa37d66,.0212),polished=new M(0xb79582,.0212),
  polishedLight=new M(0xc5a393,.0212),rail=new M(0x373638,.429),shadow=new M(0x211f1d,.36);

function grotesque(x,y,z,r,mode) {
  // Carved stone masks. Portraits and relief expression are unverified.
  rod(v(x,y+.019,z),v(x,y-r*.592,z),r,rose,11,r*.878);
  const d=y-r*.674;
  rod(v(x,d+r*.183,z+r*.061),v(x,d-r*.055,z-r*.132),r*.838,mask,13,r*.736);
  rod(v(x,d-r*.04,z-r*.304),v(x,d-r*.088,z-r*.572),r*.569,polished,11,r*.372);
  rod(v(x,d+r*.123,z+r*.304),v(x,d-r*.091,z+r*.301),r*.693,tawny,13,r*.612);
  for(const s of [-1,1]){
    const t=x+s*r*.357;
    rod(v(t,d-r*.048,z+r*.143),v(t,d-r*.143,z+r*.143),r*.183,umber,9);
    rod(v(t,d-r*.124,z+r*.133),v(t,d-r*.176,z+r*.112),r*.091,tawny,7);
    tube(v(t-s*r*.296,d-r*.171,z+r*.332),v(t+s*r*.282,d-r*.084,z+r*(mode?.331:.477)),r*.076,ash,6);
    rod(v(x+s*r*.717,d+r*.073,z),v(x+s*r*.808,d-r*.135,z-r*.088),r*.173,pink,7,r*.12);
    tube(v(t-s*r*.256,d,z+r*.329),v(t+s*r*.303,d,z+r*(mode?.34:.482)),r*.104,pale,5);
    tube(v(x,d-r*.157,z-r*.409),v(t,d-r*.128,z-r*(mode?.497:.351)),r*.081,dark,6);
  }
  rod(v(x,d,z+r*.176),v(x,d-r*.318,z-r*.182),r*.172,ash,6,r*.228);
}
function wave(l,r,z,d,rise,cells,rad,material,phase=1) {
  const count=cells*7;
  const t=i=>v(l+(r-l)*i/count,d-Math.sin(i*Math.PI/7)*rad*.601,z+phase*rise*Math.cos(i*Math.PI/7));
  for(let k=0;k<count;k++)tube(t(k),t(k+1),rad,material,5);
}
function volute(x,y,z,w,h,side,material){
  const p=i=>{
    const a=i*TAU/19;
    return v(x+Math.cos(a)*w*side*(1-i/32),y-.018*Math.sin(a),z+Math.sin(a)*h*(1-i/32));
  };
  for(let i=0;i<26;i++)tube(p(i),p(i+1),.011,material,5);
}
// The outer edge of the plinth is split stone. Each face has a small
// setback at the heel, a broken crown and independent relief. The two
// central blocks carry white prohibition plaques.
function splitBase(l,r,j) {
  const left=l-.063,right=r+.057;
  // A roughly dressed split face has wide lands and short chips along
  // the joints. Register the major courses before the irregular edge.
  const courses=[[-.002,.158,-.607],[.166,.335,-.574]];
  for(let h=0;h<2;h++) {
    const [z,t,b]=courses[h],part=left+(right-left)*(h?.578:.335);
    for(const [a,c] of [[left,part-.004],[part+.004,right]]){
      const n=Math.ceil((c-a)/.053),depth=b-.022*Math.sin(h+3*j+a*5);
      B(a,depth+.026,floor+z,c,-.472,floor+t,h?stone:rose);
      let prev;
      for(let i=0;i<=n;i++){
        const x=a+(c-a)*i/n,w=j*13.1+i*3.712+h;
        const y=depth+(i===0||i===n?.019:.006*Math.cos(w));
        const pos=[
          v(x,b+.044,floor+z),v(x,y+.012,floor+z+.018+.009*Math.sin(w)),
          v(x,y,floor+z+.029+.009*Math.sin(w)),
          v(x,y-.002*Math.cos(w*3),floor+t-.033+.009*Math.cos(w)),
          v(x,y+.012,floor+t-.018+.007*Math.cos(w)),
          v(x,b+.044,floor+t)];
        if(prev)for(let k=0;k<5;k++)quad(prev[k],pos[k],pos[k+1],prev[k+1],k===0?rose:k===4?tawny:k===2?(h?stone:rose):pink);
        if(!i||i===n)for(let k=1;k<5;k++)tri(pos[0],pos[i?k:k+1],pos[i?k+1:k],rose);
        prev=pos;
      }
    }
  }
  if(j!==1&&j!==2)return;
  const x=(l+r)*.5+(j===1?.224:-.234),d=-.693,z=floor+.391;
  const enamel=new M(0xe4ded1,.338),red=new M(0xa02f28,.338);
  B(x-.194,d,z-.112,x+.194,d+.037,z+.116,enamel);
  for(const u of [x-.162,x+.162]){
    B(u-.017,d+.038,z-.113,u+.017,-.466,z+.082,rail);
    rod(v(u,d,z+.092),v(u,d-.011,z+.092),.006,rail,5);
  }
  const q=x-.121;
  rod(v(q,d,z),v(q,d-.009,z),.052,red,16);
  rod(v(q,d-.009,z),v(q,d-.013,z),.043,enamel,16);
  front(q-.024,q+.023,d-.016,z-.009,z,rail);
  tube(v(q-.036,d-.017,z+.036),v(q+.036,d-.017,z-.036),.006,red,5);
  // No legible policy text in the reference. Preserve the small layout
  // and the warning symbol without inventing a bylaw number or wording.
  for(const i of [0,1,2,3]){
    const h=z+.051-i*.032;
    for(let k=0;k<3;k++){
      const u=x-.052+.069*k;
      front(u,u+.041+.005*((i+k)%4),d-.004,h,h+.009,rail);
    }
  }
}
function helicalShaft(x,y,b,t,r,s) {
  const steps=24,count=22;
  const P=(angle,rad,z)=>v(x+rad*Math.cos(angle),y+rad*Math.sin(angle),z);
  for(let j=0;j<count;j++){
    const slope=s*.74;
    for(let k=0;k<steps;k++){
      const a=TAU*(j+.5)/count+slope*k/steps,
        z=b+(t-b)*k/steps,H=b+(t-b)*(k+1)/steps;
      const pt=(d,h,R)=>P(a+d*TAU/count+(h?1:0)*slope/steps,r*R,h?H:z);
      // Continuous broad helical flutes with a narrow raised arris.
      quad(pt(-.5,0,.977),pt(.31,0,.977),pt(.31,1,.977),pt(-.5,1,.977),polished);
      quad(pt(.31,0,.977),pt(.423,0,1.014),pt(.423,1,1.014),pt(.31,1,.977),polishedLight);
      quad(pt(.423,0,1.014),pt(.5,0,.977),pt(.5,1,.977),pt(.423,1,1.014),stone);
    }
  }
}
function smallArc(x,d,z,w,h,n,m,angle=0,r=.009,from=0,to=TAU) {
  const pt=i=>{
    const a=from+(to-from)*i/n,dx=Math.cos(a)*w,dz=Math.sin(a)*h;
    return v(x+dx*Math.cos(angle)-dz*Math.sin(angle),d-.008*Math.sin(a),z+dz*Math.cos(angle)+dx*Math.sin(angle));
  };
  for(let j=0;j<n;j++)tube(pt(j),pt(j+1),r,m,5);
}
function florets(l,r,z,d,count){
  const pitch=(r-l)/count;
  for(let j=0;j<count;j++){
    const x=l+(j+.5)*pitch;
    rod(v(x,d+.031,z),v(x,d-.007,z),.073,umber,12);
    for(let k=0;k<6;k++){
      const a=k*TAU/6;
      const p=v(x+.046*Math.cos(a),d-.004,z+.046*Math.sin(a));
      rod(p,p.add(v(0,-.023,0)),.017,polishedLight,5,.012);
    }
    rod(v(x,d-.003,z),v(x,d-.033,z),.019,ash,6);
    if(j>0){
      const u=x-pitch*.5;
      leaf(u,d+.023,z-.039,.049,.076,polishedLight,kick(j));
    }
  }
  function kick(i) { return i%2?.749:-.724; }
}
function innerRails(l,r) {
  for(const s of [-1,1]) {
    const x=s<0?l+.091:r-.091,d=-.914,h=floor+.876;
    const curve=(t,y,r,hg)=>v(x,y+.101*r*Math.cos(t),hg+.101*r*Math.sin(t));
    // Scroll terminal, a short level return and the wall anchor further
    // inside. The straight stair rails finish independently below it.
    for(let i=0;i<16;i++){
      const a=i*TAU/15+Math.PI*.5;
      tube(curve(a,d,1-i*.037,h-.101),curve(a+TAU/15,d,1-(i+1)*.037,h-.101),.016,rail,6);
    }
    tube(v(x,d,h),v(x,.729,h),.022,rail,7);
    pole(x,d+.118,floor-.013,h,.017,rail,6);
    pole(x,d+.118,floor+.037,floor+.082,.046,rail,8);
    tube(v(x,.729,h),v(x+s*.136,.833,h),.021,rail,7);
    for(const t of [.18,.669]){
      tube(v(x,t,h),v(x,t,h-.103),.016,rail,5);
      tube(v(x,t,h-.103),v(x+s*.177,t,h-.103),.016,rail,5);
    }
  }
}
function clustered(l,r,j){
  const mid=(l+r)/2,span=r-l;
  const crown=spring-.643,base=floor+.664;
  B(l-.081,-.544,floor,r+.075,.497,floor+.284,rose);
  B(l-.032,-.495,floor+.274,r+.041,.483,floor+.439,pink);
  splitBase(l,r,j);
  slant(l-.033,r+.033,0,floor+.438,floor+.56,.483,.41,tawny);
  const n=span>1.31?3:2,pitch=(span-.098)/n,rad=pitch*.417;
  for(let i=0;i<n;i++) {
    const x=l+.049+pitch*(i+.5);
    pole(x,-.165,floor+.433,floor+.623,rad*1.273,tawny,16);
    pole(x,-.165,floor+.614,base+.088,rad*1.084,pink,16);
    if(i===1&&n===3)helicalShaft(x,-.165,base+.078,crown,rad,j===1?1:-1);
    else pole(x,-.165,base+.076,crown,rad,polishedLight,22);
    pole(x,-.165,crown-.149,crown-.102,rad*1.112,ash,20);
    rod(v(x,-.165,crown-.103),v(x,-.165,crown-.052),rad*1.12,pink,20,rad*1.214);
    pole(x,-.165,crown-.052,crown+.018,rad*1.217,polishedLight,20);
    pole(x,-.165,crown+.018,crown+.044,rad*1.153,ash,20);
    rod(v(x,-.165,crown+.024),v(x,-.165,spring-.154),rad*.998,tawny,16,rad*1.633);
    for(let k=-2;k<=2;k++) {
      const dx=rad*k*.394,d=-.165-rad*1.32*Math.sqrt(Math.max(.012,1-(k*.361)**2));
      leaf(x+dx,d,crown+.057,rad*.693,.256,k%2?pink:pale,-k*.231);
    }
    for(const s of [-1,1]){
      const d=-.165-rad*1.483;
      grotesque(x+s*.111,d-.078,crown+.19,.091,(i+j)%2);
      volute(x+s*.168,d-.034,crown+.147,.083,.124,s,polishedLight);
      leaf(x+s*.076,d,crown+.047,.083,.099,cherry,-s*.534);
      smallArc(x+s*.112,d-.119,crown+.191,.105,.122,15,pale,s*.291,.007);
      smallArc(x+s*.131,d-.087,crown+.099,.061,.049,9,tawny,s*.721,.008,0,4.964);
    }
  }
  const A=l-.096,C=r+.096;
  B(A,-.614,spring-.294,C,.531,spring-.097,rose);
  const count=n===3?7:5;
  florets(A,C,spring-.017,-.757,n===3?10:6);
  for(const s of [-1,1])wave(A,C,spring-.224,-.711,.081,count,.013,polishedLight,s);
  for(let i=0;i<count;i++){
    const u=A+(C-A)*(i+.5)/count;
    grotesque(u,-.697,spring-.217,.088,(i+j)%2);
    smallArc(u,-.716,spring-.226,.104,.089,13,polishedLight,.341,.011,-.373,5.226);
  }
  B(A-.053,-.727,spring-.117,C+.046,.578,spring+.074,pink);
  for(let j=0;j<n*6;j++){
    const x=A+(C-A)*(j+.5)/(n*6);
    front(x-.027,x+.027,-.732,spring-.116,spring-.073,dark);
    rod(v(x,-.727,spring-.094),v(x,-.744,spring-.094),.017,pale,6);
    if(j%2===1)rod(v(x,-.726,spring-.063),v(x,-.742,spring-.063),.014,ash,6);
  }
}
function door(l,r,centre){
  const x=(l+r)/2,d=4.917,h=floor+2.556,w=(r-l)*.433;
  end(l,.313,d+.28,floor,spring,brown);end(r,d+.28,.313,floor,spring,tawny);
  innerRails(l,r);
  front(l,r,d+.183,floor,spring+.122,shadow);
  for(let i=0;i<6;i++){
    const z=floor+(spring-floor)*i/6;
    for(const u of [l+.019,r-.019])end(u,.482,d,z,z+.014,umber);
  }
  for(const side of [-1,1]){
    const a=side<0?x-w:x+.021,b=side<0?x-.021:x+w;
    B(a,d-.069,floor,b,d+.077,h,mahogany);
    B(a+.078,d-.091,floor+.133,b-.086,d-.061,h-.097,centre?walnut:mahogany);
    for(let i=0;i<3;i++)for(let k=0;k<4;k++) {
      const u=a+.127+i*(b-a-.214)/3,t=u+(b-a-.224)/3-.037,z=floor+.24+k*.513;
      B(u,d-.117,z,t,d-.085,z+.421,mahogany);
      B(u+.031,d-.131,z+.036,t-.031,d-.101,z+.384,centre?walnut:brown);
      if(k<3)front(u+.063,t-.061,d-.135,z+.078,z+.364,shadow);
    }
    const u=x+side*.161;
    for(const z of [floor+.899,floor+1.331])
      rod(v(u,d-.103,z),v(u,d-.264,z),.024,gold,8);
    tube(v(u,d-.231,floor+.866),v(u,d-.231,floor+1.36),.029,brass,8);
    for(const z of [floor+.789,floor+1.868])B(x+side*(w-.02),d-.166,z,x+side*(w-.347),d-.132,z+.057,bronze);
  }
  lip(x-w-.08,x+w+.082,h-.037,h+.164,.183,mahogany,d);
  sashLight(x-w,x+w,d-.072,h+.143,spring,{depth:.081,bar:.059,rail:0,lights:5,seed:centre?7:2});
  // Amber fanlights behind the deep inner arch. The smaller capitals
  // and reveals line the doors independently of the outer vault.
  const amber=new M(0xdfaa65,1.137);
  const P=i=>v(x+w*.979*Math.cos(i*Math.PI/25),d-.047,spring+.018+w*.971*Math.sin(i*Math.PI/25));
  for(let i=0;i<25;i++)tri(v(x,d-.047,spring+.008),P(i),P(i+1),amber);
  lip(x-w,x+w,spring-.112,spring+.014,.216,mahogany,d);
  archivolt(x,d-.149,spring,w-.015,.114,.158,mahogany,{joints:false,n:23});
  archivolt(x,d-.211,spring,w+.089,.077,.159,polished,{n:25,beads:true});
  for(const q of [x-w,x+w]){
    order(q,d-.177,floor,spring,.091,2,rose);
    order(q,d-.298,floor+.081,spring-.072,.076,1,polished);
  }
  for(let i=0;i<18;i++){
    const u=x-w+.043+2*w*i/18;
    B(u,d-.242,spring-.134,u+.056,d-.177,spring-.071,gold);
  }
  archivolt(x,d,spring,w,.117,.14,walnut,{joints:false,n:23});
  rod(v(x,2.19,spring+.509),v(x,2.19,spring+.251),.117,bronze,8);
  pole(x,2.19,spring+.199,spring+.252,.139,warm,8);
  emitter(v(x,2.295,spring+.15),3.86,1.321,0xffddbd);
}
function carvedRing(x,z,r,depth,count,phase){
  // Recessed, interlacing bands at both sides of the smooth voussoirs.
  // Lay out in polar coordinates so the narrow and broad arches do not
  // share the same count, spacing or layer intersections.
  const n=count*5;
  function P(i,s) {
    const u=Math.PI*i/n;
    const trace=Math.PI*i/5;
    const R=r+s*.061*Math.cos(trace+phase);
    return v(x+Math.cos(u)*R,depth-.011*Math.sin(trace+phase)*s,z+Math.sin(u)*R);
  }
  for(let k=0;k<n;k++)for(const s of [-1,1])tube(P(k,s),P(k+1,s),.014,pale,4);
  for(let i=1;i<count;i++){
    const a=i*Math.PI/count;
    const t=x+r*Math.cos(a),h=z+r*Math.sin(a);
    const A=v(t,depth+.011,h),C=v(t,depth-.027,h);
    rod(A,C,.047,umber,7,.031);
    rod(C,v(t,depth-.039,h),.022,polished,6,.015);
  }
}
function carvedFrieze(){
  const width=R-L-.68,x0=L+.33;
  const make=(x,h,r,m)=>{
    const A=v(x,-.029,h-r),B=v(x+r,-.029,h),
      C=v(x,-.029,h+r),D=v(x-r,-.029,h),O=v(x,-.088,h);
    tri(A,B,O,m);tri(B,C,O,tawny);tri(C,D,O,m);tri(D,A,O,ash);
  };
  // Two-tone geometric field above the springers.
  const pitch=width/23;
  for(let j=0;j<23;j++){
    const x=x0+(j+.5)*pitch;
    make(x,9.358,pitch*.523,j%2?rust:pink);
    const t=Math.abs(x-X),outer=x<X?1396.107:1405.857;
    const z=Math.max(8.055,spring+Math.sqrt(Math.max(0,2.681**2-t**2)),
      spring+Math.sqrt(Math.max(0,2.274**2-(x-outer)**2)));
    for(let h=8.919;h>z+.147;h-=.389)make(x,h,.218,pinkRed);
  }
  for(const s of [-1,1]){
    const x=X+s*2.878;
    boss(x,-.091,8.661,.469,tawny,12);
    for(let j=0;j<14;j++){
      const a=j*TAU/14,t=(j+1)*TAU/14,k=(a+t)*.5;
      const p=(q,r)=>v(x+Math.cos(q)*r,-.149,8.661+Math.sin(q)*r);
      tri(p(a,.418),p(k,.587),p(t,.418),j%2?rust:pink);
    }
    const u=X+s*2.63;
    for(let j=0;j<5;j++) {
      const z=spring+.197+j*.258;
      const w=.063+.021*j;
      for(const d of [-1,1])volute(u+d*w,-.442,z,w,.147,d,ash);
    }
  }
  lip(L+.163,R-.169,9.553,9.717,.26,pale);
  for(let j=0;j<72;j++){
    const x=L+.229+j*.206;
    lip(x-.052,x+.052,9.566,9.678,.298,pinkRed);
    leaf(x,-.307,9.571,.086,.101,ash,0);
  }
}
function arcade(){
  const piers=[
    [L-.13,openings[0][0]],
    [openings[0][1],openings[1][0]],
    [openings[1][1],openings[2][0]],
    [openings[2][1],R-.226],
  ];
  for(const [i,[l,r]] of piers.entries()){
    B(l+.074,.276,floor,r-.074,4.983,spring,rose);
    front(l,r,.234,spring,10.873,tawny);
    clustered(l,r,i);
    if(i===1||i===2){
      const x=(l+r)*.5;
      const crown=spring-.623;
      for(const sign of [-1,1]) {
        const p=sign>0?r:l;
        span([p,-.433],[p,-.433+sign],()=>{
          for(let k=0;k<5;k++){
            const x=sign*(.044+.167*k);
            volute(x,-.033,crown+.242,.083,.102,sign,pale);
            grotesque(x,-.049,crown+.194,.064,k%2);
            boss(x,-.079,spring-.173,.066,polishedLight,7);
          }
        });
      }
      for(let j=0;j<7;j++){
        const H=spring+.036+j*.187;
        leaf(x,-.342,H,.114,.193,j%2?pink:ash,(j%2-.5)*1.763);
      }
    }
  }
  for(const [i,[l,r]] of openings.entries()){
    const x=(l+r)*.5,radius=(r-l)*.5;
    door(l,r,i===1);
    tympanum(x,.192,spring,10.894,radius,tawny,1,33);
    // Barrel soffits, a carved inner band, a run of beads, alternating
    // rough voussoirs, an outer foliage course and a bronze drip cap.
    archivolt(x,.125,spring,radius,.183,.113,pink,{n:27,into:5.186});
    archivolt(x,0,spring,radius+.006,.209,.229,tawny,{n:31,beads:true,into:.151});
    archivolt(x,0,spring,radius+.216,.119,.312,pink,{n:35,beads:true});
    archivolt(x,0,spring,radius+.34,.387,.317,stone,{n:25,alternate:tawny,key:true});
    archivolt(x,0,spring,radius+.729,.118,.389,pale,{n:37,beads:true});
    carvedRing(x,spring,radius+.108,-.256,i===1?46:37,.14);
    carvedRing(x,spring,radius+.781,-.417,i===1?55:46,-.38);
    // Spherical bead course and outer weather cap. Both spring into the
    // capitals, and continue around the arch instead of a row of discs.
    const beadCount=i===1?81:68;
    for(let j=0;j<beadCount;j++){
      const a=Math.PI*(j+.5)/beadCount;
      const u=x+Math.cos(a)*(radius+.269),h=spring+Math.sin(a)*(radius+.269);
      rod(v(u,-.326,h),v(u,-.357,h),.043,ash,7,.048);
      rod(v(u,-.357,h),v(u,-.378,h),.047,pale,7,.03);
    }
    archivolt(x,-.396,spring,radius+.849,.059,.074,lead,{n:39,joints:false,into:.393});
    archivolt(x,-.381,spring,radius+.845,.021,.079,ash,{n:39,joints:false,into:.317});
    for(let k=1;k<23;k++){
      const a=k*Math.PI/23,r=radius+.119;
      const t=x+r*Math.cos(a),z=spring+r*Math.sin(a);
      for(const s of [-1,1])leaf(t,-.229,z,.052,.091,ash,a+s*.681);
    }
    const count=i===1?31:25;
    for(let j=0;j<count;j++){
      const a=Math.PI*(j+.5)/count,s=Math.sin(a),c=Math.cos(a),R=radius+.561;
      leaf(x+c*R,-.373,spring+s*R,.115,.149,j%2?pink:rose,a-Math.PI*.713);
    }
    if(i===1)for(const s of [-1,1]){
      boss(X+s*2.434,-.294,8.565,.365,pink,9);
      grotesque(X+s*2.444,-.461,8.083,.147,s>0);
    }
  }
  for(const u of [L+.081,R-.021]) {
    B(u-.281,-.391,floor,u+.283,.676,11.082,rose);
    for(let j=0;j<13;j++)front(u-.282,u+.289,-.396,floor+j*.598,floor+.021+j*.598,pinkRed);
    for(const z of [floor+.424,spring-1.06,spring+.077,9.522,10.694])molded(u-.355,u+.362,z,.663,-.361);
    boss(u,-.429,spring-.466,.214,ash,8);boss(u,-.437,10.86,.241,pink,9);
  }
  carvedFrieze();
  for(let j=0;j<22;j++){
    const x=L+.334+(R-L-.658)*(j+.5)/22;
    const s=j%2?1:-1;
    leaf(x,-.173,9.227,.483,.361,pink,s*.787);
  }
  lip(L,R,9.644,10.772,.124,dark);
  molded(L-.153,R+.087,9.65,.617,-.198);
  molded(L-.158,R+.077,10.655,.737,-.201);
  for(const s of [-1,1]){
    wave(L+.193,R-.199,9.874,-.193,.094,49,.019,rose,s);
    wave(L+.193,R-.199,10.458,-.193,.109,49,.02,stone,s);
  }
  for(let j=0;j<62;j++){
    const x=L+.182+(R-L-.432)*(j+.5)/62,d=-.163;
    leaf(x,d,9.809,.147,.201,stone,.427*(j%2?1:-1));
    leaf(x,d,10.414,.119,.188,pink,2.713*(j%2?1:-1));
  }
  for(let i=0;i<3;i++){
    const x=i===0?L+.552:i===1?X:R-.575;
    for(const s of [-1,1])volute(x+s*.161,-.246,10.144,.186,.194,s,tawny);
    grotesque(x,-.222,10.147,i===1?.214:.142,i%2===1);
  }
  type('MUNICIPAL',(L+X)*.5,-.271,10.177,5.841,.337,rose,1,.038,umber,0,.143);
  type('BUILDINGS',(R+X)*.5,-.271,10.177,5.913,.337,rose,1,.038,umber,0,.143);
  boss(X,-.238,10.146,.313,tawny,12);
}
function upperBay(){
  const pitch=(R-L-.936)/4;
  ashlar(L,L+.485,10.767,19.19,.217,'pink');
  ashlar(R-.469,R,10.767,19.19,.217,'pink');
  for(let j=0;j<4;j++){
    const l=L+.468+j*pitch,r=l+pitch,x=(l+r)*.5;
    for(const [z,h,b,t] of [[10.769,15.464,11.021,14.968],[15.44,19.376,15.86,18.909]]){
      registerRow(l,r,z,h,line(l+.229,r-.229,2,1.024,b,t,
         {lights:1,rail:.728,depth:.386,trim:false,sill:false}),{seed:13*j+(z>12?7:1),y:.112,tone:'pink'});
      lip(l,r,b-.128,b,.136,pink,.033);
      lip(l,r,t-.052,t+.138,.117,umber,.08);
    }
    lip(x-.093,x+.089,10.917,19.343,.079,pink);
    if(j===0)order(l,-.098,10.842,19.294,.177,1,pink);
    for(let i=-1;i<=1;i++) {
      const u=r+i*.311;
      for(const [z,h] of [[10.823,15.373],[15.543,19.354]])order(u,-.081,z,h,.143,1,i===0?polishedLight:pink);
    }
  }
  relief(L,R,14.913,15.827,-.086,2);
  molded(L,R,19.277,1.445,-.157);
  arcadeAttic();
}
function arcadeAttic(){
  const w=1.669;
  registerRow(L,R,19.481,24.772,line(L+.707,R-.759,4,w,20.022,22.213,
      {bow:w*.5,rail:0,fan:1,arc:.349,arch:rust,order:true,lights:2,count:17}),{seed:225});
  for(let i=0;i<5;i++){
    const x=L+.664+(R-L-1.417)*i/4;
    boss(x,-.084,22.384,.396,tawny,8);
  }
  relief(L-.021,R+.089,23.261,24.356,0,2);
  molded(L-.023,R+.033,24.535,1.214,-.081);
  const l=L+.064,r=R-.067,n=r-l;
  registerRow(l,r,24.609,28.787,line(l+.637,r-.622,5,1.367,25.242,27.997,
    {bow:.6835,rail:0,arc:.263,arch:pinkRed,order:true,count:11}),{seed:245,tone:'pink'});
  relief(l,r,28.508,29.136,-.003,1);
  gable((l+r)*.5,-.028,28.728,38.077,n+.267,7.114,stone,rust);
  for(let j=-1;j<=1;j++){
    const x=(l+r)*.5+j*1.862,b=29.811,t=j===0?33.722:32.987;
    const r0=.634;
    front(x-r0,x+r0,-.161,b,t-r0,coal);
    for(let i=0;i<16;i++){
      const a=Math.PI*i/16,u=Math.PI*(i+1)/16;
      const P=q=>v(x+Math.cos(q)*r0,-.163,t-r0+Math.sin(q)*r0);
      tri(v(x,-.163,t-r0),P(a),P(u),coal);
    }
    archivolt(x,-.168,t-r0,r0,.249,.267,rust,{n:13,alternate:pink});
    for(const s of [-1,1])order(x+s*.754,-.237,b,t-r0,.114,1,tawny);
    lip(x-.041,x+.039,b,t-r0,.047,bronzeCast,-.169);
  }
  lip(X-3.571,X+3.845,29.336,29.758,.244,ash);
  boss((l+r)*.5,-.18,35.181,.83,ash,12);
  for(const s of [-1,1]) {
    const x=s<0?l:r;
    B(x-.188,-.205,24.35,x+.187,.276,29.671,pink);
    pinnacle(x,-.021,29.624,1.037);
  }
}
function turrel(){
  group('Old City Hall • eastern circular stair, gallery and conical cap');
  const [x,y]=round,z=level;
  const point=(r,a)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
  for(const [b,t,r,m] of [[z-.104,3.882,3.214,brown],[3.882,4.178,3.455,pink],
    [4.178,9.861,3.192,rose],[9.861,10.603,3.457,pinkRed],[10.603,15.341,3.198,tawny],
    [15.341,15.666,3.447,pinkRed],[15.666,20.582,3.194,tawny],[20.582,21.018,3.379,pink],
    [21.018,24.631,3.262,pink],[24.631,25.239,3.42,rust],[25.239,26.851,3.34,stone]]){
    if(t-b<1.88)pole(x,y,b,t,r,m,40);
    else {
      const p=disk(x,y,r,16);
      for(let j=0;j<16;j++){
        if(j>0&&j<7)continue;
        span(p[j],p[(j+1)%16],n=>{
          if(b<4||j%2===0&&b<10)ashlar(0,n,b,t,0,b<4?'base':'red');
          else {
            const w=b>20?.674:.783;
            registerRow(0,n,b,t,[{x:n*.5,w,b:b+.563,t:t-.669,bow:w*.5,
              trim:false,arc:.132,rail:b>20?0:.551,sill:false,lights:1,count:9}],{seed:j,tone:'pink'});
            order(.031,-.063,b+.443,t-.672-w*.5,.093,1,pale);
          }
        });
      }
    }
  }
  for(let j=0;j<36;j++) {
    const a=j*TAU/36;
    const [u,t]=point(3.337,a);
    pole(u,t,25.457,26.404,.127,pink,7);
    pole(u,t,26.306,26.582,.193,tawny,7);
  }
  spire(round,26.821,32.901,3.52,36,sheet);
  pinnacle(x,y,32.863,1.127);
}
export function triplePortal(){
  group('Old City Hall • carved entrance, clustered shafts and vaulted recesses');
  span([0,-1408.521],[1,-1408.521],()=>{
    B(L,-.014,level-.072,R,5.188,floor-.016,rose);
    // The last stair tread ends at world Y -1408.487.
    bed(L,R,.034,5.183,floor,stone);
    arcade();
    group('Old City Hall • council windows and formal gable');
    upperBay();
  });
  turrel();
}
