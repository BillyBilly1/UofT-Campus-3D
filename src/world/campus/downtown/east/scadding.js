// 6 Trinity Square, OID 141796. Public face and west elevation are
// registered to the 2023 vertical returns and the 19 August 2026 view.
// The high screened balcony is separate from the little iron Juliet guard.
import { ShapeUtils,Vector2 } from 'three';
import {
  M,B,v,quad,tri,rod,tube,span,group,type,emitter,brass,bronze,aluminium,
  steel,led,concrete,white,TAU,slab,strip,
} from './construction.js';
import {
  wall,hole,hood,archBrick,jambs,sill,sash,shutters,louvres,downpipe,
  panel,end,bed,cladding,washed,char,soot,faded,brick,reveal,dressed,label,
  darken,overcast,lead,ink,putty,wood,shadow,shut,trim,cream,blue,sky,glass,
  tile,drip,ebon,
} from './house-craft.js';
import { scadding,scaddingDoor,scaddingStep,scad } from './heritage-plan.js';
import { scadRoof } from './scadding-roof.js';

const w=scad.width,d=9.15,entryX=scaddingDoor;
const porch=new M(0x4c5864,.0218),sable=new M(0x29313b,.0218),
  left=new M(0x32444f,.0218),cap=new M(0x66747d,.39),filter=new M(0x4b5050,-7.47),
  bronzeBlue=new M(0x24394d,.37),ribbon=new M(0xa8a58f,.46),
  fern=new M(0x777235,.33),butter=new M(0xd6c46f,.287),
  red=new M(0x7b3d2d,.29),brown=new M(0x854537,.0215);
const base=[[-.31,.462,overcast],[.462,1.819,dressed,'patch'],[1.819,2.117,faded]];
const south=[...base,[2.117,8.413,washed],[8.413,11.964,char]];
const sides=[...base,[2.117,8.413,soot],[8.413,11.956,char]];
function strings(l,r) {
  B(l,-.029,1.791,r,.003,1.832,darken);
  B(l,-.041,1.83,r,.002,1.862,brick);
  B(l,-.021,1.891,r,.007,2.123,cladding);
}
function belt(n) {
  B(0,-.032,8.412,n,.052,8.486,char);
  B(0,-.071,8.485,n,.022,8.581,brick);
  for(let j=0;j<Math.floor(n/.44);j++){
    const a=.071+j*.441;
    B(a,-.067,8.318,a+.096,.033,8.415,soot);
    B(a,-.024,8.692,a+.099,.019,8.763,ink);
    B(a-.015,-.048,8.751,a+.117,.009,8.797,char);
  }
}
function historicPlaque(x,y,z) {
  // Raised rim and crest. No reproduction of the archival text.
  B(x-.279,y,z-.303,x+.277,.024,z+.312,ribbon);
  B(x-.252,y-.013,z-.287,x+.252,y+.011,z+.298,bronzeBlue);
  for(const s of [-1,1]){
    const profile=(t,delta,offset)=>v(x+s*(.185-(.078+delta)*Math.sin(t)),y+offset,z+.391-(.079+delta)*Math.cos(t));
    for(let j=0;j<8;j++){
      const a=j*Math.PI/16,b=(j+1)*Math.PI/16;
      const C=v(x+s*.048,y-.014,z+.269);
      if(s===1)tri(C,profile(a,.016,-.014),profile(b,.016,-.014),bronzeBlue);
      else tri(C,profile(b,.016,-.014),profile(a,.016,-.014),bronzeBlue);
      tube(profile(a,.008,-.014),profile(b,.008,-.014),.009,ribbon,5);
    }
  }
  rod(v(x,y-.009,z+.342),v(x,y-.026,z+.342),.113,ribbon,20);
  rod(v(x,y-.024,z+.342),v(x,y-.03,z+.342),.099,bronzeBlue,20);
  const crest=new M(0x9b9da0,.44);
  const eye=(a,b)=>v(x+a,y-.041,z+.342+b);
  for(const s of [-1,1]){
    const marks=[[.002,-.059],[.047,-.056],[.069,-.043],[.059,-.022],[.04,-.013],[.033,.027],[.044,.041],[.024,.054],[.006,.044]];
    for(let i=1;i<marks.length;i++){
      const P=k=>eye(marks[k][0]*s,marks[k][1]);
      tube(P(i-1),P(i),.005,crest,4);
    }
    tube(eye(.056*s,-.021),eye(.064*s,.023),.006,crest,4);
    tube(eye(.041*s,-.011),eye(.019*s,.008),.005,crest,4);
    rod(v(x+.217*s,y-.014,z+.266),v(x+.217*s,y-.026,z+.266),.008,brass,6);
  }
  B(x-.018,y-.045,z+.331,x+.018,y-.029,z+.362,crest);
  for(let k=-1;k<=1;k++)B(x+.016*k-.004,y-.044,z+.393,x+.016*k+.004,y-.024,z+.408,crest);
    type('THE REVEREND',x,y-.019,z+.238,.314,.027,ribbon,1,0);
  type('HENRY SCADDING',x,y-.019,z+.195,.413,.038,ribbon,3,0);
  type('1813 - 1901',x,y-.019,z+.147,.183,.026,ribbon,1,0);
  for(let j=0;j<14;j++) {
    const h=z+.106-j*.0277;
    let u=x-.218,w=0;
    const limit=x+(j===13?.032:j===5||j===9?.152:.217);
    while(u<limit-.011){
      const run=Math.min(limit,u+.019+((j*71+w*137)%17)*.003);
      panel(u,run,y-.016,h,h+.006,trim);
      const letters=Math.max(1,Math.floor((run-u)/.012));
      for(let k=0;k<letters;k++){
        const a=u+(k+.06)*(run-u)/letters;
        if((j+w+k)%3===0)panel(a,a+.004,y-.016,h+.006,h+.011,trim);
      }
      u=run+.008+((j+w*113)%4)*.002;
      w++;
    }
  }
}
function entrance(p) {
  const [l,z,r,h]=p,x=entryX;
  jambs(p,.426,dressed,shadow,overcast);
  const [L,b,R,t]=scaddingStep;
  B(L,b,-.059,R,t,.397,overcast);
  B(l-.03,-.067,.394,r+.039,.38,z+.023,reveal);
  B(l-.142,-.028,h-.018,r+.141,.122,h+.098,darken);
  B(l-.131,-.063,h+.036,r+.136,.083,h+.097,dressed);
  for(const s of [-1,1]) {
    const U=(s<0?l:r),u=U+s*.071;
    B(u-.063,-.066,2.117,u+.062,.174,h+.059,dressed);
    B(U,.112,z,U-.057*s,.294,h,porch);
    const a=x+s*.253;
    B(a-.247,.198,z+.019,a+.246,.313,h-.029,porch);
    for(const height of [z+.359,z+1.544]) {
      const H=height<1?.484:1.012;
      B(a-.137,.172,height-H*.5,a+.139,.202,height+H*.5,sable);
      B(a-.122,.157,height-H*.5+.022,a+.122,.175,height+H*.5-.022,blue);
      for(const X of [a-.151,a+.151])B(X-.012,.145,height-H*.5-.018,X+.012,.201,height+H*.5+.018,left);
    }
    const k=x+s*.071;
    rod(v(k,.155,1.435),v(k,.21,1.435),.037,ink,10);
    rod(v(k,.166,1.435),v(k,.103,1.435),.016,bronze,8,.024);
    rod(v(k,.121,1.435),v(k,.078,1.435),.027,ebon,12,.023);
    B(x+s*.006,.145,z+.021,x+s*.027,.201,h-.04,blue);
  }
  for(let j=0;j<3;j++){
    const k=.04*j;
    B(l,.107+k,h-.035-k,r,.201,h-.009-k,porch);
  }
  B(x-.223,.117,1.697,x-.111,.159,1.731,porch);
  rod(v(x-.153,.12,1.715),v(x-.153,.101,1.715),.021,lead,8);
  B(l-.109,-.047,1.871,l-.035,.004,2.005,lead);
  B(l-.103,-.053,1.877,l-.042,-.041,1.992,cream);
  rod(v(l-.073,-.052,1.941),v(l-.073,-.067,1.941),.018,red,8);
  type('6',2.458,-.056,2.887,.089,.181,bronze,2,.067);
  historicPlaque(2.735,-.034,2.382);
}
function vent(p,n) {
  const [l,z,r,h]=p,x=(l+r)/2;
  jambs(p,.228,wood,shadow);
  for(let j=0;j<n;j++){
    const u=l+(r-l)*(j+.5)/n;
    louvres(u,.062,z,(r-l)/n-.018,h-z,false);
  }
  archBrick(p,.229,.062,[ink,sable,ebon],.074,.003);
  B(l-.052,-.033,z-.077,r+.052,.117,z,overcast);
}
function littleBalcony(p) {
  const [l,z,r]=p;
  B(l-.043,-.276,z-.089,r+.049,-.04,z-.009,lead);
  for(let j=0;j<13;j++) {
    const x=l+.016+(r-l-.032)*j/12;
    const q=t=>v(x,-.081-.179*Math.min(1,Math.sin(t*Math.PI*.693)*1.87),z+.626*t);
    for(let k=0;k<4;k++)tube(q(k/4),q((k+1)/4),.011,ink,5);
    rod(q(1),q(1).add(v(0,0,.048)),.018,ink,6,.005);
  }
  for(const x of [l+.016,r-.016])for(const h of [z+.182,z+.53])tube(v(x,-.266,h),v(x,.012,h),.015,ink,6);
  for(const t of [.15,.527])tube(v(l-.047,-.263,z+t),v(r+.046,-.263,z+t),.017,ink,6);
}
function bracket() {
  // Curled blade mount on the left shutter. The panel is absent in 2026.
  const x=.447,z=3.894;
  B(x-.021,-.129,z-.233,x+.026,.033,z+.177,lead);
  for(const h of [z-.135,z+.109])tube(v(x,-.103,h),v(x,-.674,z-.106),.012,cap,6);
  for(const [y,h,k,s]of [[-.213,z-.053,.11,1],[-.514,z-.054,.067,-1],[-.685,z-.073,.047,-1]]) {
    const q=t=>v(x,y+s*Math.sin(t*4.642)*k*(1-t*.622),h-Math.cos(t*4.642)*k*(1-t*.622));
    for(let i=0;i<11;i++)tube(q(i/11),q((i+1)/11),.012,cap,5);
  }
}
function pierced(l,r,y,z,h,n) {
  B(l,y-.038,z,r,y+.039,z+.055,cream);
  B(l,y-.041,z+h-.063,r,y+.052,z+h,putty);
  const u=(r-l)/n,d=h-.103;
  const trimColour=new M(0x9ba2a0,.0218);
  for(let i=0;i<n;i++) {
    const x=l+u*(i+.5),c=z+h*.5;
    // Openwork leaves on the rebuilt fourth-floor screen. Each returning
    // block has a real 3-lobed pierced light and a reverse-side reveal.
    const p=(s,j)=>{
      const f=j/32;
      return [x+s*u*.417*(1-.73*(2*f-1)**2),z+.052+d*f];
    };
    const scallop=(s,j)=>{
      const f=j/30,k=Math.sqrt(Math.max(.001,1-(2*((f*3)%1)-1)**2));
      return [x+s*u*(.061+.184*k)*Math.sin(Math.PI*(.12+.76*f))**.59,c+d*(f-.5)*.731];
    };
    const arc=Array.from({length:33},(_,j)=>p(1,j)).concat(Array.from({length:33},(_,j)=>p(-1,32-j)));
    const hole=Array.from({length:31},(_,j)=>scallop(-1,j)).concat(Array.from({length:31},(_,j)=>scallop(1,30-j)));
    const [a,b]=[arc,hole].map(poly=>poly.map(([u,v])=>new Vector2(u,v)));
    const hits=ShapeUtils.triangulateShape(a,[b]);
    const coords=[...arc,...hole];
    const pt=(i,d)=>v(coords[i][0],y+d,coords[i][1]);
    for(const [i,j,k]of hits){
      tri(pt(i,-.026),pt(j,-.026),pt(k,-.026),trimColour);
      tri(pt(k,.021),pt(j,.021),pt(i,.021),wood);
    }
    for(const [start,count]of [[0,arc.length],[arc.length,hole.length]]){
      for(let k=0;k<count;k++){
        const j=k+start,m=start+(k+1)%count;
        quad(pt(j,-.026),pt(j,.021),pt(m,.021),pt(m,-.026),start?shut:wood);
      }
    }
    for(const s of [-1,1]){
      for(let k=0;k<16;k++){
        const q=j=>v(p(s,j)[0],y-.033,p(s,j)[1]);
        tube(q(2*k),q(2*k+2),.016,putty,5);
      }
      for(let k=0;k<30;k++){
        const q=j=>v(scallop(s,j)[0],y-.026,scallop(s,j)[1]);
        tube(q(k),q(k+1),.0086,cream,5);
      }
    }
    for(const s of [-1,1]) {
      const path=k=>v(x+u*(k-.5),y-.018,c+s*d*(.487-.153*(2*k-1)**2));
      for(let j=0;j<10;j++)tube(path(j/10),path((j+1)/10),.018,putty,5);
      if(i===n-1)continue;
      const U=x+u*.5,W=c+s*d*.368;
      for(const k of [-1,0,1]){
        const theta=Math.PI*.5+k*.811;
        const a=v(U,y-.024,W),b=v(U+.046*Math.cos(theta),y-.029,W-s*.044*Math.sin(theta));
        tube(a,b,.014,wood,5);
        rod(b,b.add(v(0,-.018,0)),.022,putty,7);
      }
    }
  }
}
function balcony() {
  const l=3.943,r=6.139,b=-.926,z=8.962,h=11.439;
  B(l-.054,b-.06,z-.121,r+.053,.044,z,lead);
  B(l-.079,b-.073,z-.054,r+.071,.031,z+.016,cream);
  for(const x of [l,l+.696,r-.683,r]){
    B(x-.064,b,z-.216,x+.064,.009,z-.119,sable);
    B(x-.069,-.103,z-.801,x+.069,.013,z-.178,sable);
    const p=t=>v(x,b+.087+.756*Math.sin(t*Math.PI*.45),z-.193-.531*(1-Math.cos(t*Math.PI*.499)));
    for(let i=0;i<7;i++)tube(p(i/7),p((i+1)/7),.052,x===l?cream:sable,7);
    B(x-.062,-.181,z-.744,x+.062,.061,z-.627,sable);
  }
  for(const x of [l,r]) {
    B(x-.044,b-.051,z,x+.044,b+.044,h-.056,cream);
    B(x-.039,-.041,z,x+.039,.032,h+.173,wood);
  }
  for(const x of [l+(r-l)/3,r-(r-l)/3])B(x-.027,b-.046,z+.62,x+.026,b+.037,h-.124,wood);
  pierced(l,r,b,z+.013,.752,6);
  span([l,0],[l,b],n=>pierced(0,n,0,z+.013,.752,2));
  span([r,b],[r,0],n=>pierced(0,n,0,z+.013,.752,2));
  for(const [a,c]of [[[l,b],[r,b]],[[l,0],[l,b]],[[r,b],[r,0]]]){
    span(a,c,n=>{
      panel(0,n,.019,z+.76,h-.157,filter);
      const screens=Math.ceil(n/.044);
      for(let i=0;i<screens;i++)panel(n*i/screens,n*(i+.712)/screens,.034,z+.763,h-.164,ink);
      for(let i=0;i<28;i++)panel(0,n,.047,z+.751+.054*i,z+.768+.054*i,shadow);
      B(-.044,-.069,h-.203,n+.047,.072,h-.114,lead);
      const count=Math.round(n/.102);
      for(let i=0;i<count;i++){
        const x=n*(i+.5)/count;
        B(x-.018,-.066,h-.286,x+.019,.009,h-.169,putty);
      }
    });
  }
  const pts=[[l-.128,b-.135],[r+.127,b-.135],[r+.126,.031],[l-.126,.031]];
  for(let i=0;i<4;i++){
    const j=(i+1)%4,p=(t,s=0)=>v(...pts[t],h+(t<2?-.093:.122)+s);
    quad(p(i),p(j),p(j,.084),p(i,.084),lead);
  }
  quad(v(...pts[0],h-.009),v(...pts[1],h-.009),v(...pts[2],h+.206),v(...pts[3],h+.206),slateTop);
  quad(v(...pts[3],h+.122),v(...pts[2],h+.122),v(...pts[1],h-.093),v(...pts[0],h-.093),ebon);
}
const slateTop=new M(0x54595e,.0228);
function street() {
  group('6 Trinity Square • Scadding House / south door and hand-cut verandah');
  const door=hole(entryX,.423,1.141,2.778),grilles=[hole(3.467,.726,.511,1.798),hole(5.157,.746,.927,1.798)];
  const low=hole(1.547,3.167,1.297,4.477),french=hole(5.174,2.952,1.22,5.109);
  const mid=[hole(1.553,6.039,1.286,7.753),hole(5.181,6.041,1.223,7.771)];
  const garret=hole(1.578,9.348,.738,10.998),doors=hole(5.047,8.968,1.267,11.094);
  wall(w,south,[door,...grilles,low,french,...mid,garret,doors],13);
  strings(0,door[0]);
  strings(door[2],w);
  belt(w);
  entrance(door);
  grilles.forEach((p,i)=>vent(p,i+1));
  for(const [i,p]of [low,french,...mid].entries()){
    sash(p,{split:true,transom:i===0?0:i===1?.485:.212,rows:2,cols:2,
      blind:i===2?.211:0,shadowLevel:i,glassTint:i===0?sky:glass,glow:i===3});
    sill(p,i===1?.242:.164);
    hood(p,i===0?.84:1);
    archBrick([p[0]-.041,0,p[2]+.041,p[3]+.153],.203,.008,cladding,.13,.093);
    shutters(p,[.903,1.552,1.217,1.208][i],i===1?.617:.591);
  }
  littleBalcony(french);
  bracket();
  sash(garret,{cols:2,rows:2,shadowLevel:5});
  sill(garret);
  archBrick(garret,.243,.025,[soot,brick,faded]);
  sash(doors,{cols:2,rows:2,split:true,shadowLevel:6,blind:.233,glassTint:sky});
  balcony();
  downpipe(w-.035,-.076,.44,12.064,.033);
}
function returnWest(){
  group('6 Trinity Square • west wall, repairs and basement bond');
  span([0,d],[0,0],n=>{
    const low=hole(4.359,3.296,.886,5.105),high=hole(4.419,6.164,.911,7.984);
    wall(n,sides,[low,high],34);
    strings(0,n);
    belt(n);
    for(const [i,p]of [low,high].entries()){
      sash(p,{cols:3,rows:2,glassTint:sky,shadowLevel:2+i});
      sill(p,.194,false);
      archBrick(p,.226,.012,[char,soot,faded],.074,.041);
    }
    B(.118,-.016,4.092,1.508,.003,4.426,brown);
    B(1.509,-.016,4.154,1.641,.003,4.337,brown);
    B(1.631,-.014,4.153,1.761,.004,4.258,brick);
    B(n-.644,-.072,2.949,n-.437,.014,3.196,ink);
    panel(n-.632,n-.447,-.078,2.963,3.18,cream);
    type('6',n-.538,-.091,3.071,.123,.173,ink,2,.015);
    const x=n-1.712,z=2.57;
    B(x-.522,-.025,z-.331,x+.522,.004,z+.333,fern);
    for(const [i,line]of ['BEAUTIFUL','OFFICE SPACE','for not-for-profit agencies','in this historic building'].entries())
      type(line,x,-.034,z+.22-.132*i,[.598,.729,.899,.838][i],[.082,.076,.059,.058][i],butter,1,0);
    // The obsolete private contact line is omitted.
    const U=n-2.398;
    B(U-.153,-.097,5.786,U+.153,.017,5.971,lead);
    B(U-.201,-.196,5.795,U+.198,-.071,5.994,shut);
    quad(v(U-.184,-.212,5.791),v(U+.184,-.212,5.791),v(U+.184,-.206,5.945),v(U-.184,-.206,5.945),led);
    B(U-.188,-.213,5.764,U+.19,-.116,5.791,lead);
    emitter(v(U,-.346,5.719),3.18,1.059,0xffedd5);
    downpipe(.146,-.065,.412,12.038,.054,6);
    for(const u of [.548,.841]){
      rod(v(u,-.184,.745),v(u,.053,.745),.076,red,8);
      rod(v(u,-.194,.745),v(u,-.149,.745),.101,red,10);
      for(let j=0;j<6;j++){
        const p=t=>v(u+.073*Math.cos(t*TAU/6),-.193,.745+.073*Math.sin(t*TAU/6));
        tube(p(j),p(j+1),.011,bronze,4);
      }
    }
  });
}
// The north openings are inferred from the vertical returns and historic
// rear images. Their joinery and the east fire escape still need close views.
function returns(){
  group('6 Trinity Square • north elevation and east escape');
  span([w,d],[0,d],n=>{
    const list=[
      hole(2.072,1.11,.807,2.408),hole(5.776,1.028,.833,2.454),
      hole(2.115,3.21,1.191,5.106),hole(5.764,3.208,1.174,5.074),
      hole(2.105,6.247,1.222,8.071),hole(5.779,6.233,1.176,8.061),
      hole(3.014,9.176,.914,10.847),
    ];
    wall(n,sides,list,77);
    strings(0,list[0][0]);strings(list[0][2],list[1][0]);strings(list[1][2],n);
    belt(n);
    list.forEach((p,i)=>{
      sash(p,{cols:i<2?2:3,rows:2,glassTint:sky,blind:[.52,0,.21,0,.63,.332,.11][i],shadowLevel:i});
      archBrick(p,.208,.012,[soot,char,brick]);
      sill(p,.135,false);
    });
    downpipe(1.003,-.114,.518,11.998,.037,5);
  });
  span([w,0],[w,d],n=>{
    const list=[hole(3.599,3.072,.981,5.216),hole(3.587,6.136,1.021,8.252),
      hole(3.602,9.199,.982,11.306),hole(1.417,3.218,.811,5.106)];
    wall(n,sides,list,24); strings(0,n);belt(n);
    for(const [i,p]of list.entries()){
      sash(p,{rows:i===3?2:3,cols:2,transom:i===3?.49:.187,glassTint:sky,shadowLevel:i});
      archBrick(p,.227,.019,[brick,soot]);
      sill(p,.12);
    }
    // Narrow switchbacks in the gap between the house and Eaton Centre.
    // Three near landings at the doors and four far half-landings follow
    // independent runs of returns at z ≈ 1.0 / 4.0 / 7.0 / 10.0.
    const x0=2.992,x1=4.209,x2=6.788,x3=7.897;
    for(const u of [x0,x1,x2,x3])B(u-.031,-1.132,-.083,u+.029,-1.073,u<x2?10.201:11.682,ebon);
    const land=(a,b,z,far)=>{
      B(a,-1.131,z-.084,b,.011,z,tile);
      for(let j=0;j<9;j++)B(a,-1.099+j*.121,z,b,-1.091+j*.121,z+.013,lead);
      for(const h of [.41,1.004]){
        tube(v(a,-1.094,z+h),v(b,-1.094,z+h),.024,ink,6);
        const u=far?b:a;
        tube(v(u,-1.094,z+h),v(u,-.016,z+h),.024,ink,6);
        if(far)tube(v(a,-.026,z+h),v(b,-.026,z+h),.021,ink,6);
      }
      for(const u of [a+.049,b-.047]){
        tube(v(u,-.029,z-.608),v(u,-1.102,z-.056),.041,lead,6);
        tube(v(u,-.034,z),v(u,-.034,z+1.017),.025,ink,6);
      }
      for(let i=1;i<8;i++){
        const x=a+(b-a)*i/8;
        tube(v(x,-1.097,z),v(x,-1.097,z+1.018),.011,ink,5);
      }
    };
    const run=(z,t,far)=>{
      const y=far?-.291:-.825,l=x1,r=x2;
      for(let j=1;j<=9;j++){
        const a=l+(r-l)*(j-1)/9,b=l+(r-l)*j/9;
        const h=z+(t-z)*(t<z?j:j-1)/9;
        B(a,y-.263,h-.042,b,y+.267,h,ebon);
      }
      for(const Y of [y-.25,y+.248]){
        tube(v(l,Y,z-.089),v(r,Y,t-.089),.048,ink,6);
        tube(v(l,Y,z+.991),v(r,Y,t+.991),.021,ink,6);
        for(let j=0;j<=4;j++){
          const a=l+(r-l)*j/4,b=z+(t-z)*j/4;
          tube(v(a,Y,b-.087),v(a,Y,b+1.01),.017,lead,5);
        }
      }
    };
    for(const [i,p]of list.slice(0,3).entries()){
      const z=p[1]-.049,t=z+1.512;
      land(x0,x1,z,false);
      land(x2,x3,t,true);
      run(z,z-1.54,true);
      run(z,t,false);
      if(!i){
        land(x2,x3,z-1.54,true);
        run(.021,z-1.54,false);
      }
    }
  });
}
export function scaddingHouse(){
  span(scadding[0],scadding[1],()=>{
    street();
    returnWest();
    returns();
    scadRoof(w,d);
  });
}
