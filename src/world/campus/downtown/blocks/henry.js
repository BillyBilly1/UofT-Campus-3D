// Holy Trinity Russian Orthodox Church, formerly Beth Jacob Synagogue.
// The drum and western belfries are separate from the surveyed flat nave.
// See the elevation photograph and municipal roof comparison in the ledger.
import { M,v,Z,two,frame,plate,sides,rod,pole,quad,tile,steel,iron,ink,zinc,dark,tri } from '../geometry.js';
import { arc,roundHead,rectangle,disk,cut,returnAt,carved,band,lancet,glazingAt,PI,TAU } from '../architecture/tracery.js';
import { clear,vision,ceramic,ivory } from './parts.js';
import { raised } from '../architecture/sign.js';
import { henryDoor,run,centre,first,tread,rise,landing,risers,bars } from './henry-plan.js';

const limestone=new M(0xc9bcaa,.0214),trim=new M(0xe0d7c6,.0214),cast=new M(0xa69782,.0214),
  warm=new M(0x957a5a,.26),bronze=new M(0x63452d,.495),gold=new M(0xcfab5e,.486),
  oak=new M(0x865336,.35),frameOak=new M(0x744729,.34),reveal=new M(0x513727,.341),
  pewter=new M(0x737779,.417),green=new M(0x448776,.411),ridge=new M(0x6e9c89,.42),
  slate=new M(0x655653,.37),brown=new M(0x512e23,.342),bright=new M(0xe7e5de,.378),
  red=new M(0x9e3423,.361),pavement=new M(0xbdb7aa,.0214),
  paleGlass=new M(0x484a4b,.342),night=new M(0x28272c,.31);
const base=.215,top=base+rise*risers,drip=15.979;
function steps(f) {
  for(let j=0;j<risers;j++){
    const z=base+(j+1)*rise,d=first+tread*j,b=j===risers-1?.115:d+tread;
    f.box(centre-3.845,d,.12,centre+3.845,b,z-.044,cast);
    for(let k=0;k<6;k++){
      const a=centre-3.846+k*1.282;
      f.box(a+.001,d-.018,z-.046,a+1.28,b,z,pavement);
      f.box(a+.018,d+.018,z,a+1.264,d+.043,z+.0026,steel);
    }
  }
  for(const a of bars){
    const p=(d,h)=>f.p(centre+a,d,h);
    for(let j=0;j<risers;j+=3){
      const z=base+(j+1)*rise,d=first+tread*j+.076;
      rod(p(d,z),p(d,z+.901),.022,iron,9);
      rod(p(d,z),p(d,z+.047),.077,ink,12);
    }
    for(const h of [.901,.511]){
      const b=base+rise+h,t=top+h;
      rod(p(first-.145,b),p(first+.076,b),.026,iron,9);
      rod(p(first+.076,b),p(-landing+.076,t),.026,iron,9);
      rod(p(-landing+.076,t),p(-landing+.343,t),.026,iron,9);
    }
    for(const [d,z] of [[first-.145,base+rise],[-landing+.343,top]])
      rod(p(d,z+.511),p(d,z+.901),.026,iron,9);
  }
}
function doors(f,x,z,h,r,m,d=.239) {
  const t=h-.069;
  const hole=roundHead(x,z,h,r,28);
  returnAt(f,hole,-.098,d+.057,m);
  band(f,roundHead(x,z,h,r-.079,28),hole,d-.092,d+.03,frameOak,true);
  f.box(x-r,d-.113,t,x+r,d+.098,h+.061,oak);
  f.box(x-r,d-.119,t+.022,x+r,d-.109,t+.038,warm);
  for(const s of two){
    const a=x+s*(r-.074)/2,half=(r-.085)/2;
    f.box(a-half,d-.031,z,a+half,d+.115,t,frameOak);
    for(let i=0;i<5;i++){
      const low=z+.106+(t-z-.192)*i/5,high=z+.106+(t-z-.192)*(i+1)/5-.074;
      for(const k of two){
        const b=a+k*half*.467,hw=half*.417;
        f.box(b-hw,d-.064,low,b+hw,d-.026,high,reveal);
        f.box(b-hw+.018,d-.076,low+.018,b+hw-.018,d-.055,high-.018,warm);
        f.box(b-hw+.029,d-.084,low+.031,b+hw-.029,d-.065,high-.031,oak);
      }
      if(i<4)f.box(a-half,d-.055,high,a+half,d-.023,high+.071,oak);
    }
    const a1=x+s*.103;
    f.box(a1-.04,d-.092,z+.81,a1+.04,d-.079,z+1.287,bronze);
    for(const u of [.873,1.23])rod(f.p(a1,d-.17,z+u),f.p(a1,d-.07,z+u),.017,bronze,8);
    rod(f.p(a1,d-.17,z+.858),f.p(a1,d-.17,z+1.245),.021,bronze,9);
    for(const u of [.277,1.14,1.996]){
      const p=a+s*(half-.02);
      rod(f.p(p,d-.065,z+u-.048),f.p(p,d-.065,z+u+.052),.014,bronze,7);
    }
  }
  const tHead=arc(x,h,r-.076,28);
  glazingAt(f,tHead,d-.004,d+.824,night,vision);
  for(let i=-2;i<=2;i++){
    const a=(r-.076)*i/2.88;
    const rise=Math.sqrt((r-.076)**2-a*a);
    f.box(x+a-.028,d-.079,h,x+a+.028,d+.053,h+rise,oak);
  }
  f.box(x-r,-.101,z-.034,x+r,d+.072,z+.013,trim);
  return hole;
}
function portal(f,brick){
  const holes=[];
  for(const p of [-2.222,0,2.222]){
    const x=centre+p,h=3.704,r=.752;
    holes.push(doors(f,x,top,h,r,trim));
    const line=r=>arc(x,h,r,27);
    band(f,line(r),line(r+.092),-.134,-.066,limestone);
    band(f,line(r+.092),line(1.074),-.193,.007,trim,false,cast);
    band(f,line(1.074),line(1.097),-.215,-.113,limestone);
    f.box(x-1.102,-.212,h-.081,x+1.102,.035,h+.086,limestone);
  }
  for(const p of [-3.333,-1.111,1.111,3.333]){
    const a=centre+p;
    f.box(a-.357,-.186,top,a+.357,.041,3.65,trim);
    f.box(a-.372,-.211,top,a+.372,.055,top+.188,limestone);
    f.box(a-.389,-.225,3.563,a+.389,.065,3.692,limestone);
  }
  for(const s of two){
    const x=centre+s*3.918;
    holes.push(lancet(f,x,2.117,2.779,.161,0,0,limestone,ivory,paleGlass,.096));
    f.box(x-.433,-.064,base,x+.434,.103,top+.154,limestone);
    f.box(x-.44,-.11,top+.122,x+.438,.09,top+.184,trim);
    for(let z=2.22;z<2.845;z+=.242)f.box(x+s*.295-.061,-.063,z,x+s*.295+.061,.034,z+.098,trim);
  }
  for(const a of [-2.445,2.445]){
    const x=centre+a;
    f.box(x-.084,-.121,4.591,x+.084,.027,5.183,iron);
    const b=f.p(x,-.312,4.771),t=f.p(x,-.312,5.049);
    rod(f.p(x,-.023,4.715),b,.031,iron,6);rod(b,t,.118,ink,6,.142);
    rod(b.add(Z.scale(.034)),t.sub(Z.scale(.033)),.132,limestone,6,.158);
    rod(t,t.add(Z.scale(.089)),.174,iron,6,.063);
    for(const s of two)rod(b.add(f.along.scale(.119*s)),t.add(f.along.scale(.15*s)),.012,iron,5);
  }
  f.box(centre-1.35,-.222,2.651,centre-.89,-.183,3.228,bronze);
  for(let j=0;j<6;j++)f.wall(centre-1.302+(j%2)*.03,centre-.94-(j%2)*.03,-.225,3.137-j*.06,3.149-j*.06,gold);
  f.wall(centre-1.208,centre-1.022,-.226,2.745,2.757,gold);
  cut(f,rectangle(0,run,-.081,5.232),0,brick,holes);
  steps(f);
}

function signGlass(f,x,h,r,n) {
  const glass=disk(x,h,r,n),castR=disk(x,h,r+.095,n);
  band(f,glass,castR,.035,.176,bright,true);
  band(f,disk(x,h,r-.029,n),glass,.063,.133,pewter,true);
  glazingAt(f,glass,.124,.762,paleGlass);
  for(const s of two){
    const k=r*.69;
    rod(f.p(x+k,.097,h+s*k),f.p(x-k,.097,h-s*k),.008,pewter,5);
  }
  return castR;
}
function bigLight(f) {
  const S=9.327,R=3.12,H=5.743;
  const opening=roundHead(centre,H,S,R,52);
  // An actual pierced stone spandrel between three oculi and the tall lights.
  const lights=[];
  for(const i of [-1,0,1]){
    const x=centre+i*1.922,h=9.33,r=.903;
    const p=roundHead(x,6.029,h,r,22);
    lights.push(p);
    band(f,roundHead(x,6.029,h,r-.052,22),p,.069,.153,pewter,true);
    glazingAt(f,p,.121,1.744,paleGlass);
    for(let j=0;j<4;j++){
      const z=6.836+j*.863;
      f.box(x-r+.036,.087,z-.019,x+r-.036,.131,z+.021,pewter);
    }
    for(const k of [-1,1]){
      const a=x+k*.302;
      f.box(a-.011,.091,6.029,a+.011,.118,h+.839,pewter);
    }
    lights.push(signGlass(f,x-i*.568,i?10.666:11.009,i?.431:.598,32));
  }
  cut(f,opening,.094,bright,lights);
  for(const p of lights)returnAt(f,p,.094,.158,ivory);
  const mould=w=>roundHead(centre,H,S,R+w,52);
  for(const [a,b,d,e,m] of [[0,.08,.027,.104,ivory],[.08,.154,-.061,.092,limestone],
    [.154,.237,-.128,.03,trim],[.237,.454,-.216,.045,limestone],[.454,.482,-.236,.012,trim]]){
    band(f,mould(a),mould(b),d,e,m,true);
  }
  for(const s of two){
    const x=centre+s*(R+.492);
    for(let j=0;j<6;j++)f.box(x-.109,-.083,6.21+j*.527,x+.109,.03,6.386+j*.527,limestone);
    f.box(x-.155,-.192,9.237,x+.159,.048,9.397,trim);
    f.box(s<0?0:x,-.093,9.224,s<0?x:run,.014,9.372,limestone);
  }
  return opening;
}
function crest(f,brick){
  // A small gilded coloured tympanum set in the stepped parapet.
  const h=13.757,r=.759,c=centre;
  cut(f,roundHead(c,13.09,h,r),-.048,gold);
  for(const [j,m] of [red,green,new M(0x405e86,.307)].entries()){
    const x=c+(j-1)*.421,y=13.647+(1-Math.abs(j-1))*.197;
    cut(f,disk(x,y+.081,.194,14),-.055,trim);
    cut(f,disk(x,y+.081,.146,14),-.061,warm);
    cut(f,[[x-.259,13.121],[x+.216,13.121],[x+.106,y-.094],[x-.084,y-.069]],-.078-j*.002,m);
  }
  band(f,roundHead(c,13.09,h,r),roundHead(c,13.066,h,r+.082),-.103,.043,brown,true);
  f.box(c-.93,-.14,12.979,c+.93,.041,13.086,slate);
  for(const s of two)for(let j=0;j<6;j++){
    const x=c+s*(1.188+.56*j),z=13.652-j*.236;
    const p=roundHead(x,z-.417,z,.233,10);
    cut(f,p,-.008,brown);
    band(f,p,roundHead(x,z-.441,z,.291,10),-.084,.014,brick,true);
    f.box(x-.293,-.117,z-.493,x-.178,.041,z-.374,limestone);
  }
  const gable=[[0,13.62],[centre-.658,15.352],[centre-.658,15.712],[centre+.658,15.712],
               [centre+.658,15.352],[run,13.62]];
  for(let i=0;i<gable.length-1;i++){
    const [x,z]=gable[i],[u,t]=gable[i+1];
    quad(f.p(x,-.157,z),f.p(u,-.157,t),f.p(u,-.157,t+.136),f.p(x,-.157,z+.136),trim);
    quad(f.p(x,.42,z+.136),f.p(x,-.157,z+.136),f.p(u,-.157,t+.136),f.p(u,.42,t+.136),pewter);
  }
  const base0=f.p(centre,.015,15.816);
  cross(base0,1.43,f.along,pewter);
  const w=10.366,sill=5.29,x0=centre-w/2,n=22;
  f.box(.018,-.449,5.081,run-.018,.174,sill+.031,limestone);
  f.box(.023,-.477,sill-.049,run-.023,.084,sill+.045,trim);
  const pier=[],N=19;
  for(let i=0;i<N;i++)pier.push(roundHead((i+.5)*run/N,5.321,5.585,.146,10));
  carved(f,rectangle(.029,run-.029,5.272,5.851),-.351,-.125,brick,pier);
  f.box(.015,-.41,5.842,run-.015,-.076,5.924,trim);
  f.box(.01,-.433,5.92,run-.01,-.042,5.974,slate);
  f.wall(.012,run-.012,.003,5.226,5.831,brick);
  // Red metal Cyrillic Х and В attached to the openwork railing.
  raised(f,'ХВ',centre,-.49,5.395,1.492,.69,red,'serif');
}
function cross(b,H,dir,metal){
  const a=(u,h)=>b.add(dir.scale(u*H)).add(Z.scale(h*H));
  rod(b,a(0,1),.034*H,metal,8);
  for(const [w,h,t] of [[.146,.872,0],[.321,.671,0],[.156,.275,-.06]])
    rod(a(-w,h-t),a(w,h+t),.027*H,metal,7);
  rod(b,a(0,.162),.114*H,metal,14,.049*H);
}

function capOfDome(o,R,H,m,trim,n,k,seams) {
  const p=(i,j,extra=0)=>{
    const a=i*TAU/n,b=j*PI*.5/k,r=(R+extra)*Math.cos(b);
    return v(o.x+r*Math.cos(a),o.y+r*Math.sin(a),o.z+(H+extra)*Math.sin(b));
  };
  for(let i=0;i<n;i++)for(let j=0;j<k;j++){
    quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),m);
    if(i%seams===0&&j<k-1)rod(p(i,j,.011),p(i,j+1,.011),.016,trim,5);
    if(j%4===0&&j<k-2)rod(p(i,j,.007),p(i+1,j,.007),.013,trim,5);
  }
  pole(o.x,o.y,o.z-.102,o.z+.057,R+.024,trim,n);
  pole(o.x,o.y,o.z+H-.051,o.z+H+.124,.139,bronze,16);
  cross(o.add(Z.scale(H+.098)),R<3?1.04:1.846,frame(...henryDoor).along,R<3?pewter:gold);
}
function belfry(x,y,m) {
  const a=(i,r,h)=>v(x+r*Math.cos(i*PI/4+PI/8),y+r*Math.sin(i*PI/4+PI/8),h);
  const h=15.682;
  for(const [z,t,r,m] of [[h-.21,h+.014,2.079,trim],[h+.014,h+.193,1.988,bright],
     [h+1.84,h+1.92,1.938,trim],[h+1.92,h+2.049,1.956,bright],[h+2.048,h+2.183,1.824,green]]){
    for(let i=0;i<8;i++){
      quad(a(i,r,z),a(i+1,r,z),a(i+1,r,t),a(i,r,t),m);
      tri(a(i,r,t),a(i+1,r,t),v(x,y,t),m);
    }
  }
  for(let i=0;i<8;i++){
    const p=a(i,1.832,0),q=a(i+1,1.832,0);
    const f=frame([p.x,p.y],[q.x,q.y]),r=.393,c=f.width/2;
    const b=roundHead(c,h+.229,h+1.341,r,14);
    cut(f,rectangle(0,f.width,h+.16,h+1.863),0,bright,[b]);
    returnAt(f,b,0,.126,trim);
    band(f,b,roundHead(c,h+.215,h+1.341,r+.103,14),-.098,.038,trim,true);
    cut(f,b,.132,night);
    for(let j=0;j<9;j++)f.box(c-r,.067,h+.312+j*.122,c+r,.139,h+.364+j*.122,dark);
    for(const k of [.081,f.width-.081]){
      const q=f.p(k,-.088,0);
      pole(q.x,q.y,h+.214,h+1.381,.061,ceramic,9);
      pole(q.x,q.y,h+1.377,h+1.447,.085,trim,10);
    }
  }
  capOfDome(v(x,y,h+2.167),1.774,1.229,green,ridge,40,12,2);
}
function tower(f,brick,isDoor) {
  const holes=[],w=f.width,c=w*.5;
  if(isDoor){
    holes.push(doors(f,c,base,2.806,.928,brick,.328));
    const profile=a=>arc(c,2.806,.928+a,26);
    band(f,profile(0),profile(.134),-.104,.035,brick,false,brown);
    band(f,profile(.134),profile(.244),-.068,.048,brick,false,brown);
    for(const s of two){
      const x=c+s*1.087;
      f.box(x-.151,-.11,2.669,x+.151,.023,2.934,limestone);
    }
  }
  for(const s of two)holes.push(lancet(f,c+s*.328,4.651,5.717,.225,0,0,limestone,ivory,night,.055));
  holes.push(lancet(f,c,7.607,9.349,.322,0,0,trim,ivory,paleGlass,.044));
  holes.push(lancet(f,c,11.028,12.689,.29,0,0,trim,ivory,night,.051));
  cut(f,rectangle(0,w,-.079,15.386),0,brick,holes);
  for(const s of two){
    for(const [offset,a,d] of [[.282,.254,.134],[.694,.155,.077],[1.019,.142,.04]]){
      const x=s<0?offset:w-offset;
      f.box(x-a,-d,base,x+a,.016,15.258,brick);
    }
    for(let k=0;k<2;k++){
      const x=c+s*(.339+.668*k),z=14.468;
      cut(f,roundHead(x,13.93,z,.24),-.009,brown);
      band(f,arc(x,z,.237,13),arc(x,z,.342,13),-.085,.028,brick);
      for(const i of two)f.box(x+.288*i-.053,-.084,13.866,x+.288*i+.053,.009,z+.011,brick);
    }
  }
  for(const [z,t,d,m] of [[4.118,4.32,.162,limestone],[4.284,4.369,.182,trim],
      [6.881,6.982,.102,limestone],[15.019,15.174,.15,brick],[15.17,15.348,.211,trim],[15.346,15.454,.243,pewter]])
    f.rail(-.047,w+.047,-d,.07,z,t,m);
}
function aisle(f,brick,count,baseRoof,rear=false) {
  const holes=[];
  const interval=f.width/count;
  for(let i=0;i<count;i++){
    const x=interval*(i+.5);
    if(rear&&i===0){
      holes.push(doors(f,x,base,2.357,.694,brick,.165));
    }else{
      holes.push(lancet(f,x,1.936,3.032,.452,0,0,limestone,ivory,paleGlass,.102));
    }
    if(baseRoof>7.47){
      const r=rear?.614:.818;
      holes.push(lancet(f,x,baseRoof>12?6.183:5.203,baseRoof>12?10.489:baseRoof-1.563,r,0,0,limestone,ivory,night,.138));
    }
    if(i>0)f.box(x-interval*.5-.174,-.126,.731,x-interval*.5+.174,.048,baseRoof-.431,brick);
  }
  cut(f,rectangle(0,f.width,-.041,baseRoof),0,brick,holes);
  f.rail(-.024,f.width+.024,-.092,.042,.207,.776,limestone);
  f.rail(-.031,f.width+.031,-.112,.038,baseRoof-.291,baseRoof-.139,trim);
  f.rail(-.049,f.width+.049,-.159,.216,baseRoof-.102,baseRoof+.106,pewter);
}
const p1=[605.302,-594.112],p2=[605.394,-599.263],p3=[605.244,-607.973],p4=[605.335,-613.128],
  p5=[610.484,-613.036],p6=[630.784,-612.673],p7=[629.197,-593.686],p8=[610.451,-594.02];
const eastWing=[[630.812,-614.279],[638.237,-614.146],[637.96,-598.576],[637.862,-591.83],[629.166,-591.987],p7,p6],
  lowWing=[[637.96,-598.576],[643.007,-598.486],[642.887,-591.742],[637.862,-591.83]];
export function henry() {
  const brick=tile('terracotta',3.36,0xcf998b);
  const f=frame(...henryDoor);
  portal(f,brick);
  const light=bigLight(f);
  cut(f,[[0,5.231],[run,5.231],[run,13.654],[centre+.634,15.349],[centre+.634,15.747],
         [centre-.634,15.747],[centre-.634,15.349],[0,13.654]],0,brick,[light]);
  crest(f,brick);
  // The raised nave roof begins behind the lower gable, not at the doors.
  const q1=[610.394,-607.881],q2=[610.543,-599.172];
  const faceBack=frame(q2,q1);
  faceBack.wall(0,faceBack.width,0,13.385,drip,brick);
  const vestibule=[henryDoor[0],henryDoor[1],q1,q2];
  plate([vestibule],13.454,slate);
  for(const [a,b] of [[p1,p2],[p3,p4],[p4,p5],[p8,p1]])tower(frame(a,b),brick,a===p1||a===p3);
  for(const [a,b] of [[p2,q2],[q1,p3]]){
    const g=frame(a,b);
    g.wall(0,g.width,0,-.061,15.373,brick);
    g.rail(0,g.width,-.206,.021,15.179,15.449,pewter);
  }
  plate([[p1,p2,q2,p8]],15.442,pewter);
  plate([[p3,p4,p5,q1]],15.442,pewter);
  for(const [a,b] of [[p5,q1],[q2,p8]]){
    const g=frame(a,b);
    g.wall(0,g.width,0,15.271,drip,brick);
  }
  belfry(607.934,-596.63,brick);
  belfry(607.86,-610.53,brick);
  aisle(frame(p5,p6),brick,6,drip);
  aisle(frame(p7,p8),brick,6,drip);
  const rear=frame(p6,p7);
  rear.wall(0,rear.width,0,8.864,drip,brick);
  plate([[p5,p6,p7,p8,q2,q1]],drip,new M(0xc6c0b3,.32));
  capOfDome(v(621.941,-603.322,drip),5,4,slate,pewter,72,22,3);
  const upper=8.933,lower=4.434;
  for(let i=0;i<eastWing.length-1;i++){
    const g=frame(eastWing[i],eastWing[i+1]);
    if(i===2)g.wall(0,g.width,0,lower,upper,brick);
    else if(i===4)g.wall(0,g.width,0,-.062,upper,brick);
    else if(i!==5)aisle(g,brick,i===1?5:2,upper,true);
  }
  const a=frame(p6,eastWing[0]);a.wall(0,a.width,0,-.039,upper,brick);
  for(let i=0;i<3;i++)aisle(frame(lowWing[i],lowWing[i+1]),brick,2,lower,true);
  plate([eastWing],upper,new M(0xc5c1b3,.31));plate([lowWing],lower,slate);
  for(const [x,y,r] of [[631.65,-595.793,.172],[631.379,-612.286,.136],[637.351,-609.497,.113],[617.813,-610.84,.129]]){
    const h=x>630?upper:drip;
    pole(x,y,h,h+.58,r,zinc,12);pole(x,y,h+.58,h+.66,r+.045,pewter,12);
  }
}
