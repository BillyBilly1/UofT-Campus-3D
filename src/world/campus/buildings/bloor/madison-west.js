// 12 Madison and the Madison Avenue Pub complex, TOBuilt 5651/5326/5327.
// Each building has its own local frame. X points north and Y west.
import {M,v,X,Y,B,span,pair,panel,glazing,place,quad,rod,tri,plate,perimeter,
  zinc,ash,lead,stone,lamp,brass} from '../charles/parts.js';
import {typeLine as label} from '../bloor-annex/shop-type.js';
import {frame,disc,loop} from '../bloor-annex/shop-millwork.js';

const brick=new M(0xa8543c,.0215),rust=new M(0x8b422f,.0215),red=new M(0xa54c35,.0215),
  deep=new M(0x763c30,.0215),clay=new M(0xb75a42,.0215),pink=new M(0xa58071,.0216),
  rubble=new M(0x84665f,.0216),brown=new M(0x624638,.0218),carved=new M(0xc7ad83,.0218),
  warm=new M(0xe2cda2,.0218),white=new M(0xe9e2cd,.0218),timber=new M(0x75452b,.0218),
  shadow=new M(0x322929,.37912),room=new M(0x564a44,.3794),linen=new M(0xd3c7ae,.0219),
  chalk=new M(0xe5d9c1,.0216),ochre=new M(0xc69470,.0216),felt=new M(0x4a4c53,.0213),
  slate=new M(0x424552,.0213),tile=new M(0x4b5260,.0213),shingles=new M(0x36404f,.0213),
  cast=new M(0x272a2b,.399),green=new M(0x136341,.0218),pine=new M(0x153f39,.383),
  sea=new M(0x143f46,.0219),wine=new M(0x71252a,.0218),vermilion=new M(0xaa5438,.0218),
  leaf=new M(0x496238,.0212),soil=new M(0x534535,.0214),path=new M(0xa99085,.0214),
  glass=glazing(-6),upper=glazing(-7);
const pi=Math.PI;
function strip(a,b,y,z,w,h,m){
  B(a,y-w,z,b,y+.093,z+h,m);
}
function dentils(a,b,z,y,m,d=.26){
  const n=Math.ceil((b-a)/d);
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*(b-a)/n;
    B(x-.047,y-.176,z-.148,x+.047,y+.083,z+.027,m);
    B(x-.051,y-.211,z-.062,x+.056,y+.074,z+.008,m);
  }
}
function course(a,b,y,z,m){
  strip(a,b,y,z-.142,.141,.146,m);
  strip(a-.028,b+.024,y,z-.063,.199,.115,m===warm?carved:m);
  strip(a-.046,b+.048,y,z+.027,.228,.063,m);
}
function chimney(x,y,t){
  B(x-.24,y-.422,t-3.6,x+.24,y+.423,t,red);
  for(let j=0;j<3;j++){
    const w=.258+j*.028;
    B(x-w,y-w-.167,t-.406+.129*j,x+w,y+w+.167,t-.285+.129*j,j===2?pink:rust);
  }
  for(const s of pair){
    rod(v(x,y+s*.214,t),v(x,y+s*.214,t+.176),.134,clay,8);
    rod(v(x,y+s*.214,t+.159),v(x,y+s*.214,t+.229),.163,chalk,8);
  }
}
// Light against an actual reveal, with either a sash division or the
// wider mullions on the three-storey window bays. A room closes the rear.
function light(a,b,z,t,n,m,split,small=false){
  const w=b-a,back=small?.414:1.032,d=.146;
  const x=(a+b)*.5;
  panel(a,b,back,z,t,t<7?room:shadow);
  for(const u of [a,b])B(u-.018,.008,z,u+.017,back,t,m);
  for(const u of [z,t])B(a,.002,u-.016,b,back,u+.017,m);
  panel(a,b,d,z,t,z>4?upper:glass);
  frame(a,b,.012,z,t,.077,m,.157);
  frame(a+.062,b-.062,.052,z+.064,t-.067,.036,m,.079);
  for(let j=1;j<n;j++){
    const u=a+w*j/n;
    B(u-.037,.021,z+.032,u+.037,.161,t-.023,m);
    B(u-.013,.013,z+.044,u+.013,.077,t-.068,carved);
  }
  if(split){
    const h=z+(t-z)*split;
    B(a+.02,.039,h-.031,b-.024,.178,h+.027,m);
    B(a+.048,.027,h-.057,b-.038,.078,h-.034,carved);
  }
  B(a-.093,-.133,z-.112,b+.083,.21,z+.006,m===cast?pink:chalk);
  B(a-.078,-.095,z-.172,b+.061,.072,z-.111,stone);
  if(small||w<.69)return;
  const l=Math.min(.69,(t-z)*.42);
  if(x>4||t>8){
    B(a+.084,.284,t-l,b-.083,.346,t-.047,linen);
    for(let j=0;j<7;j++)panel(a+.09,b-.087,.277,t-l+.053*j,t-l+.053*j+.012,white);
  }else{
    for(const s of pair)for(let j=0;j<4;j++){
      const u=x+s*(w*.5-.078-j*.041);
      B(u-.024,.291+.024*(j%2),z+.084,u+.024,.383,t-.01,linen);
    }
  }
  if(z<4){
    B(a+.047,.201,z+.022,b-.055,.842,z+.102,timber);
    for(let j=0;j<5;j++)B(a+.31+j*.083,.328,z+.106,a+.379+j*.083,.574,z+.281+.068*(j%3),[wine,green,timber][j%3]);
    rod(v(b-.324,.526,z+.106),v(b-.324,.526,z+.372),.112,clay,8,.174);
    for(const s of pair)rod(v(b-.323,.526,z+.37),v(b-.323+s*.124,.512,z+.527),.123,leaf,7,.067);
  }
}
function leafDoor(x,y,z,m,h=2.388){
  const a=x-.561,b=x+.561;
  B(a-.11,y,z,b+.111,y+.164,z+h+.064,m);
  frame(a-.037,b+.037,y-.061,z,z+h,.086,m===timber?brown:rust,.094);
  for(const s of pair)for(let j=0;j<3;j++){
    const u=x+s*.224,t=z+.116+j*.33;
    B(u-.188,y-.036,t,u+.188,y+.026,t+.278,brown);
    B(u-.149,y-.047,t+.031,u+.149,y-.018,t+.237,m);
  }
  panel(a+.084,b-.086,y-.052,z+1.145,z+h-.137,glass);
  frame(a+.079,b-.075,y-.087,z+1.072,z+h-.131,.072,m,.069);
  rod(v(a+.156,y-.118,z+.861),v(a+.156,y-.118,z+1.19),.017,brass,7);
  for(const u of [.882,1.166])rod(v(a+.157,y-.129,z+u),v(a+.157,y+.008,z+u),.021,brass,7);
}
// Cut an elliptical light all the way through its enclosing panel. Brick
// and stone extrados have independent joints, colours and protrusion.
function vault(a,b,z,s,r,top,m,door=false,n=1,rough=false,trim=white,mat=null){
  const x=(a+b)/2,w=(b-a)/2,d=door?.947:.146,N=22;
  const p=(i,k=0,y=0)=>v(x+(w+k)*Math.cos(pi*i/N),y,s+(r+k)*Math.sin(pi*i/N));
  B(a-.04,-.006,z,a+.012,d+.033,s,m);
  B(b-.011,-.006,z,b+.04,d+.033,s,m);
  for(let j=0;j<N;j++){
    const a0=p(j),b0=p(j+1);
    quad(b0,a0,v(a0.x,0,top),v(b0.x,0,top),m);
    quad(a0,b0,p(j+1,0,d),p(j,0,d),rust);
    tri(v(x,d,s),p(j,0,d),p(j+1,0,d),door?shadow:z>4?upper:glass);
    const u=j+.951,k=rough?.267+.051*(j%3):.182,y=rough?-.148-.021*(j%3):-.104;
    const mat=rough?[rubble,pink,stone,rubble][j%4]:j%3?brick:clay;
    quad(p(j,0,y),p(j,k,y),p(u,k,y),p(u,0,y),mat);
    quad(p(j,0,y),p(u,0,y),p(u),p(j),deep);
    quad(p(j,k,y),p(j,k),p(u,k),p(u,k,y),mat);
    quad(p(j,0,y),p(j),p(j,k),p(j,k,y),rust);
    if(!rough)quad(p(j,.182,-.062),p(j,.231,-.062),p(j+1,.231,-.062),p(j+1,.182,-.062),deep);
    if(!door)quad(p(j,-.078,.076),p(j,.016,.076),p(j+1,.016,.076),p(j+1,-.078,.076),trim);
  }
  for(const u of [a,b])B(u-.203,-.122,s-.087,u+.206,.094,s+.044,rough?pink:rust);
  if(door){
    B(a,d,z,b,d+.15,s+.016,shadow);
    leafDoor(x,d-.091,z,timber,Math.min(2.522,s-z-.037));
    // The pub mat and the top stair meet at the face of the arch.
    // Leave the exposed stone return beside and behind the mat.
    if(mat){
      B(mat.step,-.021,z-.156,b,0,z,stone);
      B(a,0,z-.156,mat.edge,mat.back,z-.012,stone);
      B(mat.edge,0,z-.156,b,mat.back,z,stone);
      B(a,mat.back,z-.156,b,d+.074,z,stone);
    }else B(a,-.021,z-.156,b,d+.074,z,stone);
    rod(v(x-.612,.269,s-.085),v(x-.612,.269,s-.258),.081,lamp,7,.117);
  }else{
    light(a,b,z,s,n,trim,0);
    panel(a,b,1.028,s,s+r+.017,room);
  }
}
function lattice(a,b,z,h){
  for(let j=0;j<h;j++){
    for(let i=0;i<(b-a-.32)/.34;i++){
      const x=a+i*.34+(j%2)*.145,t=z+j*.208;
      B(x,-.094,t,x+.266,.012,t+.101,j%2?rust:clay);
      B(x+.009,-.058,t+.105,x+.119,.024,t+.195,red);
    }
  }
}
function steps(a,b,y,z,n,d,m,rail,base=.16){
  const rise=(z-base)/n;
  for(let j=0;j<n;j++){
    const h=base+(j+1)*rise,u=y+j*d;
    B(a,u,.131,b,u+d+.004,h-.037,m);
    B(a-.007,u-.013,h-.038,b+.008,u+d,h,m);
  }
  for(const x of [a+.067,b-.067]){
    for(let j=0;j<=n;j+=2){
      const u=y+.071+j*d,t=base+rise*j;
      B(x-.046,u-.046,t,x+.046,u+.046,t+1.018,rail);
      B(x-.061,u-.061,t+.979,x+.061,u+.061,t+1.056,rail);
    }
    for(const h of [.29,1.012])rod(v(x,y+.072,base+h),v(x,y+n*d+.071,z+h),.054,rail,4);
  }
}
function roofRake(x,a,b,y,z,t,depth,m,wood){
  const tip=v(x,y,t),back=Y.scale(depth);
  for(const side of pair){
    const foot=v(side>0?b:a,y,z),dir=tip.sub(foot),up=v(-dir.z,0,dir.x).unit().scale(-side*.169);
    if(side===1)quad(foot,foot.add(back),tip.add(back),tip,m);
    else quad(tip,tip.add(back),foot.add(back),foot,m);
    const q=foot.add(up),r=tip.add(up);
    quad(foot,q,r,tip,wood);quad(tip,r,q,foot,wood);
    rod(foot,tip,.062,wood,5);
    rod(q,r,.044,carved,5);
    for(let j=1;j<16;j++){
      const u=foot.add(dir.scale(j/16)).add(up.scale(.57));
      disc(u.x,y-.009,u.z,.017,lead,6);
    }
    rod(foot,foot.add(back),.084,wood,5);
  }
  rod(tip,tip.add(back),.087,lead,6);
}
function peak(x,a,b,y,z,t,m){
  tri(v(a,y,z),v(b,y,z),v(x,y,t),m);
}
function crest(x,y,z,w){
  B(x-w*.5,y,z,x+w*.5,y+.089,z+.091,carved);
  peak(x,x-w*.481,x+w*.481,y-.022,z+.072,z+.63,warm);
  for(const s of pair){
    const a=x+.339*s;
    loop(a,y-.081,z+.232,.137,.028,carved,12);
    disc(a,y-.088,z+.23,.054,warm,9);
    rod(v(x+s*.497,y-.073,z+.245),v(x+w*.479*s,y-.073,z+.063),.036,carved,5);
  }
  disc(x,y-.068,z+.362,.122,carved,11);
  disc(x,y-.096,z+.367,.074,warm,9);
}
function slateFace(x,w,z,t,y,d,skip){
  for(let j=0;j<(t-z-.021)/.181;j++){
    const s=z+j*.181,r=w*(1-j*.181/(t-z))*.5-.081;
    for(let a=x-r+.102+(j%2)*.097;a<x+r-.076;a+=.215){
      if(skip(a,s))continue;
      const l=v(a-.106,y,s+.169),b=v(a+.106,y,s+.169),tip=v(a,y-.025,s-.019);
      const m=(j+Math.floor(17*a))%4?d:red;
      quad(v(a-.105,y-.023,s+.052),v(a+.105,y-.023,s+.052),b,l,m);
      tri(v(a-.105,y-.023,s+.052),tip,v(a+.105,y-.023,s+.052),m);
    }
  }
}
// 14 Madison. The entrance canopy is a quarter ellipsoid with a round
// skirt. Its green steps and lower hatch sit under the pair of arches.
function badge(x,y,z,s,small=false){
  const l=x-s*.5,r=x+s*.5;
  B(l,y,z-s*.291,r,y+.093,z+s*.332,pine);
  frame(l+.031,r-.031,y-.023,z-s*.261,z+s*.312,.024,carved,.064);
  B(l+.052,y-.02,z+s*.116,r-.052,y+.031,z+s*.264,wine);
  label('MADISON',x,y-.043,z+s*.19,s*.777,s*.104,warm,1,.021);
  if(!small){
    disc(x,y-.027,z-.043,s*.105,carved,14);
    loop(x,y-.049,z-.043,s*.083,.009,brass,13);
    label('AVE PUB',x,y-.054,z-s*.157,s*.655,s*.088,carved,1,.013);
  }
}
function awning(x){
  const top=3.604,d=1.493,r=1.311;
  const point=(i,j)=>v(x+r*Math.cos(j*pi/16)*Math.cos(i*pi/20),-.049-d*Math.cos(j*pi/16)*Math.sin(i*pi/20),top+1.178*Math.sin(j*pi/16));
  for(let i=0;i<20;i++){
    const a=point(i,0),b=point(i+1,0),u=v(0,0,-.219);
    quad(b.add(u),a.add(u),a,b,sea);
    rod(a,b,.029,brass,5);
    for(let j=0;j<7;j++)quad(point(i+1,j),point(i,j),point(i,j+1),point(i+1,j+1),j%2?green:pine);
    tri(point(i+1,7),point(i,7),v(x,-.049,top+1.178),green);
    if(i%4===0){
      for(let j=0;j<8;j++)rod(point(i,j),point(i,j+1),.013,sea,5);
    }
    if(i===4||i===16)rod(a,a.add(u),.024,brass,5);
  }
  B(x-.852,-1.566,3.596,x+.854,-1.198,4.041,pine);
  label('MADISON',x,-1.588,3.928,1.341,.171,white,1,.042);
  label('PUB',x,-1.587,3.712,.633,.156,warm,1,.042);
  const a=1.226,b=3.364;
  for(const x1 of [a,b])B(x1-.047,-1.31,.167,x1+.047,-.082,1.212,rust);
  const p=i=>v(a,-.147-1.219*Math.cos(i*pi/16),1.142+.667*Math.sin(i*pi/16));
  for(let i=0;i<8;i++){
    const a=p(i),b=p(i+1),e=X.scale(2.14);
    quad(a,a.add(e),b.add(e),b,pine);
    rod(a,b,.029,green,5);rod(a.add(e),b.add(e),.029,green,5);
  }
  B(a,-1.361,.193,b,-.152,1.15,pine);
  B(a+.049,-1.402,.261,b-.048,-1.326,.973,green);
  B(a-.062,-.841,1.492,b+.062,-.135,2.109,green);
  badge(2.289,-.864,1.805,1.674,true);
  B(6.946,-.165,1.84,7.469,.023,3.04,cast);
  frame(6.944,7.472,-.204,1.854,3.043,.031,green,.056);
  label('MENU',7.211,-.219,2.931,.392,.081,white,1,.022);
  for(let j=0;j<11;j++)panel(7.035,7.396-j%3*.061,-.19,2.118+j*.068,2.131+j*.068,linen);
  B(3.675,-.118,2.811,4.241,.03,3.171,cast);
  frame(3.677,4.239,-.143,2.817,3.17,.019,carved,.063);
  label('14',3.969,-.156,3.017,.291,.176,white,1,.027);
  B(3.69,-.003,1.217,6.569,.982,1.478,lead);
  B(3.79,0,1.472,pubMat.edge,pubMat.back,1.48,green);
  steps(3.8,6.49,-2.38,1.48,8,.2975,green,vermilion);
  for(const u of [.084,7.436]){
    B(u-.062,-.818,4.39,u+.073,.031,4.444,cast);
    place(v(u,-.677,4.097),Y,()=>{
      rod(v(0,-.046,0),v(0,.047,0),.404,cast,18);
      for(const s of pair){
        disc(0,.051*s,0,.359,pine,18);
        loop(0,.058*s,0,.298,.018,warm,15);
      }
      label('PUB',0,-.071,0,.431,.134,white,1,.019);
    });
  }
}
function atticPair(w,z,h,pub){
  const x=w/2,half=pub?1.754:1.594,k=h-half*(h-z)/x;
  const a=x-half,b=x+half,s=z+.531,t=z+1.948;
  // Continue the gable cheeks past the window head; three infill pieces
  // meet the rake exactly. The horizontal cap carries the scrollwork.
  tri(v(0,0,z),v(a,0,z),v(a,0,k),red);
  tri(v(b,0,z),v(w,0,z),v(b,0,k),red);
  panel(a,b,0,z,s,red);
  panel(a,b,0,t,k,red);
  peak(x,a,b,0,k,h,red);
  light(a,b,s,t,pub?5:4,warm,pub?.251:0);
  const u=(h-z)*.5+z;
  const d=(h-z)/(x+.165);
  // The outer two upper corners are clipped to the roof slopes.
  slateFace(x,w,z+.015,h,-.027,brick,(a,u)=>u>s-.177&&u<t+.027&&Math.abs(a-x)<half+.115);
  crest(x,-.125,t+.023,half*1.969);
  roofRake(x,-.162,w+.163,-.254,z-.023,h,11.328,slate,white);
  tri(v(x,11.066,h),v(w,11.066,z),v(0,11.066,z),red);
  for(let j=0;j<3;j++){
    const y=4.63+j*2.497;
    for(const s of pair){
      const r=x+(x+.162)*s*.462;
      const p=v(r,y,u+.235),q=v(r+s*.641,y,u+.235-.641*d);
      const a=p.add(Y.scale(.814)),b=q.add(Y.scale(.814));
      if(j===1&&pub||!pub&&s<0){
        quad(p,q,b,a,lead);quad(a,b,q,p,lead);
        for(const [c,e]of [[p,q],[q,b],[b,a],[a,p]])rod(c,e,.047,zinc,4);
      }
    }
  }
  course(-.063,w+.069,-.028,z-.063,warm);
  dentils(.136,w-.136,z-.186,-.02,carved,.309);
}
const pubMat={edge:6.51,back:.953,step:6.49+.008};
function southHouses(pub){
  const w=pub?7.54:7.62,cut=pub?.572:.885,z=pub?8.228:8.021,h=z+(pub?4.617:4.899),m=pub?rust:brick;
  const s=pub?1.935:1.926,split=pub?5.156:4.948;
  const a=pub?1.279:1.356,b=pub?3.336:3.804,c=pub?4.331:4.472,d=pub?6.88:6.711;
  for(const [u,t]of [[cut,a],[b,c],[d,w]])panel(u,t,0,.144,split,m);
  panel(a,b,0,.141,s,m);
  vault(a,b,s,3.633,(b-a)*.5,split,m);
  panel(c,d,0,.14,1.48,m);
  vault(c,d,1.48,3.422,(d-c)*.49,split,m,true,1,false,white,pub?pubMat:null);
  // Tall side light inset left of the actual door and the recessed return.
  const sidelight=pub?4.47:4.556;
  panel(sidelight,sidelight+.431,.923,1.838,3.272,glass);
  frame(sidelight,sidelight+.431,.864,1.838,3.272,.054,white,.061);
  B(c+.007,.028,1.481,c+.051,.941,3.397,rust);
  if(pub){
    awning(5.553);
  }else steps(4.346,6.793,-2.181,1.478,8,.273,stone,cast);
  const l=pub?1.272:1.241,r=pub?3.222:3.795;
  const x=pub?4.968:5.134,y=pub?5.997:6.134;
  for(const [a,b]of [[cut,l],[r,x],[y,w]])panel(a,b,0,split,z,m);
  for(const [a,b,t,n]of [[l,r,7.337,pub?1:2],[x,y,pub?6.849:6.683,1]]){
    const s=n===2?5.212:a===x?5.642:5.343;
    panel(a,b,0,split,s,m);panel(a,b,0,t,z,m);
    light(a,b,s,t,n,pub?brown:white,pub?.277:.738);
  }
  // South-facing chamfer with a small slit at each level.
  span([0,cut],[cut,0],width=>{
    const a=.182,b=width-.174;
    for(const [s,t,z,h]of [[.146,split,1.932,3.513],[split,8.053,5.442,7.071]]){
      panel(0,a,0,s,t,m);panel(b,width,0,s,t,m);
      panel(a,b,0,s,z,m);panel(a,b,0,h,t,m);
      light(a,b,z,h,1,pub?brown:white,0,true);
    }
  });
  B(cut,-.082,.148,w,.017,1.20,pub?deep:rubble);
  for(const [a,b]of [[cut,4.347],[6.834,w]])course(a,b,-.012,1.245,deep);
  strip(cut,w,0,5.031,.103,.068,deep);
  lattice(cut+.169,w-.152,4.814,1);
  for(const [a,b]of [[cut+.041,1.369],[3.481,4.224],[6.894,w-.071]])lattice(a,b,4.248,3);
  for(const x of [cut+.053,w-.078]){
    B(x-.064,-.148,7.422,x+.064,.041,z,carved);
    rod(v(x,.012,7.413),v(x,-.381,z-.145),.063,warm,6);
  }
  atticPair(w,z,h,pub);
  chimney(pub?.584:w-.639,7.752,h-.517);
  // Only the second building projects west as a low service wing.
  B(.002,10.894,z-.331,w-.01,19.066,z-.248,lead);
  for(const u of [11.582,13.536,16.51])B(.037,u,z-.257,w-.04,u+.081,z-.222,ash);
}
// The angled bay at 16 and the octagonal tower at 18 are glazed through
// separate planes. The lower belt of terracotta scales turns each corner.
function scales(w,z,t,y,m){
  const n=Math.ceil(w/.216),step=w/n;
  for(let i=0;z+i*.17<t-.101;i++){
    const b=z+i*.17;
    for(let j=0;j<n;j++){
      const x=(j+.5)*step;
      const a=v(x-step*.493,y-.023,b+.037),l=v(x-step*.491,y,b+.174);
      const r=v(x+step*.499,y-.023,b+.037),k=v(x+step*.499,y,b+.174);
      const s=(i+j*7)%5?m:m===red?clay:slate;
      quad(a,r,k,l,s);tri(a,v(x,y-.025,b-.018),r,s);
    }
  }
}
function tower(){
  const x=11.897,y=.152,step=pi/4,a0=-pi*.625,r=1.622;
  const p=(i,d,z)=>v(x+d*Math.cos(a0+i*step),y+d*Math.sin(a0+i*step),z);
  const ring=(d,z)=>Array.from({length:8},(_,i)=>{
    const u=p(i,d,z);return [u.x,u.y];
  });
  for(let i=0;i<6;i++){
    const w=.237+i*.277,h=4.362+i*.16;
    const t=ring(w,h);
    plate(t,h,warm,true);
    perimeter(t,b=>B(-.029,-.022,h,b+.027,.183,h+.169,i%2?warm:carved));
  }
  for(let i=0;i<8;i++){
    const a=p(i,r,0),b=p(i+1,r,0);
    span([a.x,a.y],[b.x,b.y],w=>{
      if(i>=2&&i<=5)panel(0,w,0,5.217,10.401,red);
      else{
        const l=.173,u=w-.171;
        panel(0,l,0,5.217,10.409,red);panel(u,w,0,5.217,10.41,red);
        panel(l,u,0,5.214,5.418,red);panel(l,u,0,7.371,8.139,red);panel(l,u,0,10.112,10.413,red);
        light(l,u,5.414,7.371,1,warm,.684,true);
        light(l,u,8.139,10.112,1,warm,.564,true);
        for(const j of [1,2]){
          const c=l+(u-l)*j/3;
          B(c-.013,.024,9.246,c+.013,.146,10.064,white);
          B(l+.067,.018,9.25+j*.265,u-.067,.133,9.271+j*.265,white);
        }
        scales(w,7.422,8.118,-.016,red);
        for(const l of [.002,w-.166])place(v(l,0),X,()=>scales(.164,5.322,10.279,-.012,red));
      }
      course(-.053,w+.053,0,10.378,warm);
      B(-.069,-.163,8.039,w+.079,.082,8.129,carved);
    });
    const apex=v(x,y,14.136);
    const base=1.83;
    tri(p(i,base,10.426),p(i+1,base,10.426),apex,shingles);
    rod(p(i,base,10.426),apex,.033,lead,5);
    for(let j=0;j<16;j++){
      const d=base+.012-j*.109,z=10.434+j*.222,n=Math.ceil(d*3.61);
      const u=p(i,d,z),s=p(i+1,d,z).sub(u),q=p(i,d-.111,z+.222),t=p(i+1,d-.111,z+.222).sub(q);
      for(let k=0;k<n;k++){
        const a=u.add(s.scale(k/n)),b=u.add(s.scale((k+1)/n));
        const l=q.add(t.scale(k/n)),r=q.add(t.scale((k+1)/n));
        quad(a,b,r,l,(j+k)%4?tile:felt);
        tri(a,u.add(s.scale((k+.5)/n)).add(v(0,0,-.053)),b,tile);
      }
    }
  }
  rod(v(x,y,13.909),v(x,y,14.834),.042,brass,7,.028);
  rod(v(x,y,14.29),v(x,y,14.433),.109,brass,7,.069);
  // Small round louvre, in the face of the slate spire.
  const u=x-.025,t=11.112,d=-1.387;
  B(u-.434,d,t-.394,u+.433,d+.668,t+.427,warm);
  peak(u,u-.469,u+.471,d-.019,t+.401,t+.844,warm);
  for(const s of pair)rod(v(u,d-.042,t+.849),v(u+s*.528,d-.042,t+.352),.053,carved,4);
  disc(u,d-.032,t,.271,cast,16);loop(u,d-.046,t,.303,.046,white,17);
  for(let j=-2;j<3;j++)B(u-.177,d-.066,t+j*.077,u+.177,d-.023,t+j*.077+.017,lead);
}
function angledBay(){
  const p=[[2.825,0],[3.452,-.577],[4.744,-.577],[5.425,0]];
  for(let j=0;j<3;j++)span(p[j],p[j+1],w=>{
    panel(0,w,0,5.079,5.481,red);
    scales(w,5.096,5.474,-.025,clay);
    panel(0,.087,0,5.461,7.473,warm);panel(w-.082,w,0,5.462,7.471,warm);
    light(.087,w-.082,5.446,7.469,1,warm,.704,true);
    course(0,w,0,7.541,warm);
    B(-.028,-.131,5.039,w+.012,.019,5.148,carved);
  });
  plate(p,5.083,carved,true);
  panel(2.808,5.458,.816,4.938,7.722,room);
  for(const x of [2.704,5.531]){
    B(x-.099,-.056,4.973,x+.099,.083,7.577,rust);
    B(x-.134,-.098,7.366,x+.123,.088,7.593,clay);
  }
}
function entry16(){
  const l=.123,r=2.36,d=-1.242,h=4.257;
  steps(.198,2.363,-3.213,1.568,8,.263,stone,cast);
  B(.113,-1.122,1.341,2.425,1.044,1.569,rubble);
  leafDoor(1.297,.453,1.57,brown,2.448);
  B(-.017,.491,1.569,2.421,.698,4.378,shadow);
  for(const x of [.263,2.211]){
    B(x-.271,d-.274,.159,x+.267,d+.274,3.177,rust);
    course(x-.265,x+.268,d-.181,3.177,warm);
    // Turned porch shafts. Splayed beads and fluting remain separate
    // from the square masonry plinth below.
    rod(v(x,d,3.212),v(x,d,h-.061),.129,white,14,.095);
    for(let k=0;k<12;k++){
      const a=pi*k/6,pt=(r,z)=>v(x+r*Math.cos(a),d+r*Math.sin(a),z);
      rod(pt(.122,3.42),pt(.101,4.035),.012,warm,5);
    }
    for(const [t,r,q]of [[3.187,.217,.213],[3.252,.211,.164],[3.394,.164,.131],[4.039,.121,.172],[4.124,.179,.221]])
      rod(v(x,d,t),v(x,d,t+.053),r,white,12,q);
    for(let row=0;row<15;row++){
      const t=.341+row*.185;
      B(x-.269,d-.28,t,x+.266,d-.269,t+.012,deep);
      B(x+(row%2?.066:-.091),d-.279,t,x+(row%2?.078:-.079),d-.268,t+.172,deep);
    }
    for(const z of [3.307,4.075])rod(v(x,d,z),v(x,d,z+.091),.213,carved,10);
    B(x-.231,d-.241,4.162,x+.231,d+.234,h+.06,warm);
    B(x-.196,d-.187,h-.026,x+.196,.443,h+.112,warm);
  }
  const c=1.252,y=-1.648;
  for(let j=-8;j<9;j++){
    const u=c+j*.139;
    B(u-.044,y+.024,h,u+.044,y+.121,h+1.311-Math.abs(j)*.142,warm);
  }
  B(l-.189,y-.031,h-.06,r+.19,y+.091,h+.103,carved);
  peak(c,l-.056,r+.078,y+.136,h+.02,h+1.271,timber);
  for(let j=-12;j<13;j++){
    const u=c+j*.086;
    B(u-.021,y-.039,h-.104,u+.021,y+.148,h-.043,white);
  }
  for(const x of [.263,2.211]){
    B(x-.031,d-.028,3.869,x+.036,d+.093,4.119,carved);
    rod(v(x,d+.031,3.778),v(x,d+.462,4.234),.043,warm,6);
  }
  roofRake(c,l-.35,r+.391,y-.056,h,h+1.447,2.343,tile,warm);
  rod(v(.179,-1.449,4.158),v(2.29,-1.449,4.158),.076,warm,5);
}
function balcony(){
  const l=6.303,r=9.369;
  B(l,.056,4.941,r,1.306,5.181,stone);
  B(l,.037,7.878,r,1.39,8.047,timber);
  B(l,.993,5.151,r,1.214,7.938,rust);
  leafDoor(7.876,.791,5.154,timber,2.38);
  for(const x of [l,r]){
    B(x-.099,-.088,4.462,x+.092,1.094,7.931,red);
    B(x-.122,-.126,4.448,x+.122,.077,5.019,rust);
    rod(v(x,-.051,7.143),v(x,-.474,7.883),.082,warm,5);
    B(x-.099,-.142,7.113,x+.095,.038,7.24,carved);
  }
  for(let j=0;j<8;j++){
    const a=l+.071+j*.372;
    B(a,-.014,5.143,a+.166,.172,5.614,brick);
    B(a-.037,-.034,5.556,a+.195,.173,5.663,red);
  }
  B(l,-.046,5.673,r,.193,5.764,deep);
  B(l,-.031,5.769,r,.022,5.79,lead);
  // Small dormer has an open balustrade and turned posts.
  const c=7.886,d=.603;
  B(c-.685,d,8.577,c+.687,2.377,8.699,warm);
  panel(c-.694,c+.695,1.619,8.681,9.812,brown);
  peak(c,c-.69,c+.689,1.619,9.811,10.543,timber);
  for(const s of pair){
    const x=c+s*.596;
    rod(v(x,d,8.674),v(x,d,9.798),.031,warm,7);
    for(const z of [8.731,9.225,9.568])rod(v(x,d,z),v(x,d,z+.062),.061,carved,7);
    B(x-.042,d+.017,8.659,x+.042,1.804,9.682,warm);
  }
  for(let j=0;j<8;j++)B(c-.517+j*.141,d-.013,8.687,c-.481+j*.141,d+.059,9.121,warm);
  B(c-.615,d-.038,9.089,c+.619,d+.117,9.161,carved);
  // Return the pitched roof over the recess. The back of a single
  // exterior roof face disappears when viewed from the footway.
  for(const sign of pair){
    const a=v(c+sign*.812,.341,9.695),b=v(c,.341,10.472),offset=Y.scale(1.482);
    if(sign>0)quad(a,b,b.add(offset),a.add(offset),timber);
    else quad(b,a,a.add(offset),b.add(offset),timber);
    const u=c+sign*.665;
    B(u-.038,.569,8.68,u+.038,1.646,9.743,rust);
    B(u-.063,.541,9.694,u+.071,1.687,9.762,warm);
    rod(v(u,.554,9.418),v(u-sign*.238,.488,9.827),.039,carved,6);
  }
  B(c-.676,1.564,8.727,c+.681,1.655,9.787,shadow);
  peak(c,c-.721,c+.721,1.575,9.765,10.46,shadow);
  roofRake(c,c-.842,c+.841,.342,9.709,10.511,2.596,slate,warm);
}
function attic16(){
  const z=7.609,l=2.074,r=6.101,x=4.085,h=11.558,a=2.632,b=5.561;
  place(v(0,-.513),X,()=>{
    panel(l,a,0,z,9.58,red);panel(b,r,0,z,9.58,red);
    panel(a,b,0,z,7.991,red);
    vault(a,b,7.991,8.87,1.352,10.441,red,false,1,false,warm);
    for(const k of [l,r])B(k-.061,0,z,k+.068,3.336,9.499,brick);
    const centre=(a+b)/2,half=(b-a)/2;
    // Flat head rail over the smaller lights and individual upper
    // panes cut back to the inside of the elliptical brick arch.
    for(let k=-4;k<=4;k++){
      const dx=k*.284,u=centre+dx;
      const top=8.87+1.283*Math.sqrt(1-(dx/(half-.069))**2);
      B(u-.011,.042,8.804,u+.011,.108,top,white);
    }
    for(const t of [8.848,9.462]){
      const r=(half-.068)*Math.sqrt(1-((t-8.87)/1.283)**2);
      B(centre-r,.037,t-.017,centre+r,.129,t+.017,warm);
    }
    for(const t of [7.982,8.718])B(a-.019,-.054,t,b+.018,.131,t+.061,white);
    for(let i=0;i<10;i++){
      const y=a+.101+i*.302;
      B(y-.019,.029,8.022,y+.019,.171,8.622,warm);
    }
    for(const t of [8.228,8.563])B(a,.056,t,b,.172,t+.041,warm);
    for(const s of pair){
      const u=x+s*2.006,r=x+s*1.427;
      tri(v(u,0,9.563),v(r,0,9.563),v(r,0,10.359),red);
      tri(v(r,0,9.563),v(u,0,9.563),v(r,0,10.359),red);
    }
    peak(x,a,b,0,10.408,h,red);
    // White return at the side of the former sleeping porch.
    for(const s of pair){
      const u=s>0?r:l;
      B(u-.083,.121,8.666,u+.083,4.951,9.588,red);
      B(u-.103,.217,9.221,u+.102,.967,9.591,carved);
      B(u-.117,.282,9.249,u+.127,.901,9.531,shadow);
    }
    course(l,r,-.051,7.653,warm);
    roofRake(x,l-.218,r+.233,-.217,9.467,h,6.743,tile,warm);
    for(const u of [l+.074,r-.073])B(u-.052,-.061,7.702,u+.053,.137,9.582,carved);
  });
}
function twinHouse(){
  const w=13.481,z=8.096;
  const l=2.389,r=5.999;
  panel(0,l,0,.137,1.487,brick);
  panel(0,l,.469,4.026,z+.065,red);
  panel(0,l,.476,1.483,4.057,rust);
  B(0,.004,1.264,.063,.484,5.005,deep);
  B(l-.063,.004,1.184,l,.492,5.001,deep);
  B(0,.009,4.008,l,.522,4.063,brown);
  panel(0,.702,0,3.846,z,rust);
  panel(1.789,l,0,3.866,z,red);
  light(.711,1.791,5.251,7.046,1,warm,.625);
  entry16();
  panel(l,r,0,.125,2.038,rubble);
  panel(l,3.101,0,2.03,5.097,rubble);
  panel(5.061,r,0,2.034,5.097,rubble);
  vault(3.102,5.061,2.031,3.484,.979,5.094,rubble,false,1,true,warm);
  for(let j=0;j<16;j++){
    const z=1.452+j*.214;
    for(let i=0;i<6;i++){
      const a=l+i*.574+(j%2)*.121;
      if(z>1.803&&a<5.247&&a+.547>2.893)continue;
      B(a,-.039-.009*(i%3),z,a+.552,.038,z+.199,[rubble,pink,stone][(i*5+j)%3]);
    }
  }
  course(l,r,0,5.009,warm);
  for(const [a,b]of [[l,2.817],[5.411,r]])panel(a,b,0,5.071,7.689,red);
  for(const x of [5.928,9.512]){
    B(x-.035,-.494,5.884,x+.033,.017,5.947,cast);
    place(v(x,-.407,5.526),Y,()=>{
      rod(v(0,-.048,0),v(0,.048,0),.331,wine,16);
      for(const s of pair)loop(0,s*.053,0,.294,.019,cast,16);
      label('PUB',0,-.062,0,.429,.128,white,1,.015);
    });
  }
  angledBay();
  attic16();
  // Rusticated portal underneath the recessed upper veranda.
  panel(r,6.734,0,.142,z,red);panel(8.806,9.671,0,.137,z,red);
  panel(6.734,8.806,0,.138,1.417,rubble);
  vault(6.734,8.806,1.417,3.892,.855,5.12,red,true,1,true);
  steps(6.731,8.809,-2.089,1.417,8,.262,green,cast);
  balcony();
  for(const [a,b]of [[9.65,10.576],[12.915,w]])panel(a,b,0,.14,5.496,red);
  panel(10.576,12.915,0,.151,1.834,brick);
  vault(10.576,12.915,1.834,3.678,.494,5.537,red,false,3,true,warm);
  panel(9.676,w,1.507,4.978,z,red);
  panel(9.631,10.527,0,4.812,z,red);
  // Splayed corner and exposed north flank below the octagon.
  span([13.476,.006],[13.073,3.433],u=>{
    panel(0,u,0,.153,5.113,red);
    B(0,-.067,.153,u,.022,1.052,rubble);
    strip(0,u,.003,1.037,.119,.096,stone);
    disc(1.145,-.048,2.899,.356,upper,23,1.932);
    loop(1.145,-.067,2.899,.421,.047,warm,23,1.762);
    rod(v(.167,-.112,1.216),v(u,-.112,1.216),.027,brass,6);
  });
  tower();
  // Long hipped roof, central cross ridge, second gable behind dormer.
  const a=v(-.257,-.146,z),b=v(w+.177,-.146,z),c=v(w+.178,20.524,z),d=v(-.253,20.523,z);
  const l1=v(3.456,6.195,11.706),r1=v(9.75,6.195,11.706);
  quad(a,b,r1,l1,slate);tri(a,l1,d,slate);tri(b,c,r1,slate);quad(l1,r1,c,d,felt);
  rod(l1,r1,.099,lead,6);rod(a,l1,.058,lead,5);rod(b,r1,.059,lead,5);
  for(const [x,y]of [[-.196,.038],[w-.094,.046]]){
    B(x,y,z-.256,x+.213,20.49,z+.023,carved);
    for(let j=0;j<53;j++){
      const u=y+j*.381;
      B(x-.072,u,z-.342,x+.279,u+.089,z-.201,warm);
    }
  }
  course(5.953,10.036,-.083,z-.074,warm);
  dentils(6.033,10.053,z-.229,-.114,warm,.441);
  const mid=7.327,y=4.286;
  peak(mid,5.738,8.913,y,10.415,12.205,red);
  roofRake(mid,5.611,9.056,y-.077,10.446,12.266,6.968,slate,warm);
  chimney(mid,5.211,12.302);chimney(w-.484,7.54,12.047);
  chimney(.679,13.593,10.684);
}
// Street address 12 has the diagonal panels on the sliding vehicle gate.
// 14 is the break in the fence with a green stair to the active pub door.
function fence(a,b,gate=false){
  B(a,-.027,.297,b,.036,.358,cast);
  B(a,-.033,1.524,b,.041,1.584,cast);
  const n=Math.ceil((b-a)/.132);
  for(let j=0;j<=n;j++){
    const u=a+j*(b-a)/n;
    B(u-.014,-.023,.211,u+.014,.018,1.659,cast);
    if(j%2===0)rod(v(u,.001,1.639),v(u,.001,1.773),.036,cast,4,.004);
  }
  const count=Math.ceil((b-a)/(gate?2.58:2.261));
  for(let i=0;i<=count;i++){
    const x=a+i*(b-a)/count;
    B(x-.042,-.049,.103,x+.043,.036,1.782,cast);
    B(x-.065,-.065,1.764,x+.067,.053,1.816,cast);
    if(gate&&i<count)rod(v(x,-.056,1.481),v(x+(b-a)/count,-.057,.339),.034,cast,4);
  }
}
function shrubs(x,y,r,h,c){
  const mats=[leaf,new M(0x385932,.0212),new M(0x556335,.0212),new M(0x638245,.0212),new M(0x884050,.0212)];
  for(let j=0;j<14;j++){
    const a=j*2.401+c,d=r*.204*(j%4),u=x+Math.cos(a)*d,t=y+Math.sin(a)*d,z=.187+h*(1.1-.7*d/r+.069*Math.sin(a));
    const m=mats[c===4?4:j%4];
    rod(v(u,t,.188),v(u,t,z),r*.176,m,6,r*.328);
    rod(v(u,t,z-.016),v(u,t,z+.148),r*.334,m,6,r*.166);
    if(j%2===0)rod(v(u,t,z+.071),v(u+.131,t+.043,z+.19),.069,mats[(j+c)%5],5,.044);
  }
}
function garden(){
  B(203.27,729.849,.084,211.662,764.083,.152,path);
  for(const [a,b] of [[730.35,742.43],[747.53,763.81]])
    place(v(209.4,a),Y,()=>fence(0,b-a,a<735));
  for(const y of [730.36,763.79])place(v(204.327,y),X,()=>fence(0,5.066));
  B(204.693,742.492,.142,211.631,747.52,.16,path);
  for(let i=0;i<26;i++)B(204.686+i*.262,742.491,.152,204.694+i*.262,747.519,.161,brown);
  for(const [a,b,x] of [[731.146,734.471,205.119],[742.48,744.161,206.267],[752.963,756.879,204.926],[759.827,763.764,204.684]]){
    B(x,a,.154,209.244,b,.184,soil);
    for(const y of [a,b])B(x-.038,y-.049,.137,209.269,y+.039,.283,chalk);
    B(209.217,a,.132,209.301,b,.286,chalk);
    for(let i=0;i<4;i++)shrubs(x+.424+(i%2)*1.171,a+.431+Math.floor(i/2)*(b-a)*.452,.42+.108*(i%3),.444+.167*(i%2),i);
  }
  shrubs(207.394,760.352,.882,1.87,4);
  for(const [a,b]of [[734.673,737.54],[750.38,752.882],[756.999,759.538]]){
    B(204.744,a,.151,209.378,b,.174,ash);
    for(let j=0;j<7;j++)B(204.817+j*.651,a,.163,205.446+j*.651,b,.183,stone);
  }
  place(v(209.192,741.407),Y,()=>{
    B(-.064,.114,.172,.068,.243,2.746,pine);
    badge(0,-.056,1.974,1.758);
    rod(v(0,.173,2.623),v(0,-.264,2.709),.024,pine,6);
    rod(v(0,-.261,2.575),v(0,-.261,2.716),.122,pine,10,.045);
  });
}
function side(w,h,n,m,windows){
  for(const [s,t,z,b]of [[.13,4.38,1.858,3.631],[4.38,h,5.161,7.122]]){
    if(!windows)panel(0,w,0,s,t,m);
    else{
      let a=0;
      for(let i=0;i<n;i++){
        const x=w*(i+.5)/n;
        panel(a,x-.526,0,s,t,m);
        panel(x-.526,x+.526,0,s,z,m);panel(x-.526,x+.526,0,b,t,m);
        light(x-.526,x+.526,z,b,1,m===rust?brown:white,.631,true);
        a=x+.526;
      }
      panel(a,w,0,s,t,m);
    }
  }
  B(.003,-.042,.128,w-.003,.171,1.033,rubble);
  B(.003,-.11,1.013,w-.003,.114,1.129,stone);
  B(.003,-.087,h-.186,w-.003,.139,h+.019,lead);
  if(w>3.311){
    const x=w-.298;
    rod(v(x,-.111,.139),v(x,-.112,h-.119),.057,lead,8);
    for(let j=0;j<4;j++)B(x-.069,-.187,.553+j*1.758,x+.066,.037,.593+j*1.758,zinc);
  }
}
function returns(ring){
  perimeter(ring,(w,i)=>{
    if(i===0||i===8||i===12||i>=16&&i<26)return;
    if(i===26){
      // The shallow north wall branches into the service extension.
      side(17.314,8.124,4,red,true);
      place(v(17.314,0),X,()=>side(w-17.314,7.264,3,rust,true));
      return;
    }
    const eave=i<=7?8.021:i<=14?8.228:8.096;
    if(i===7||i===11){
      const cut=i===7?.885:.572;
      side(w-cut+.041,eave,2,brick,true);
    }else side(w,eave,Math.max(1,Math.floor(w/3.527)),i===13?rust:red,w>3.39);
  });
  plate(ring,7.237,lead);
  // Three gabled volumes in plan. The two narrow houses have a cross
  // ridge behind the steep street gable.
  for(const [x,y,r,s]of [[185.613,729.072,10.623,8.971],[185.526,738.343,10.021,9.763]]){
    const z=7.973;
    const a=v(x,y,z),b=v(x+r,y,z),c=v(x+r,y+s,z),d=v(x,y+s,z);
    const p=v(x+r*.496,y+2.041,z+2.721),q=v(x+r*.496,y+s-2.082,z+2.721);
    tri(a,b,p,slate);quad(b,c,q,p,tile);tri(c,d,q,slate);quad(d,a,p,q,tile);
    rod(p,q,.085,lead,6);
    for(const [a,b]of [[v(x,y,z),p],[v(x,y+s,z),q],[v(x+r,y,z),p],[v(x+r,y+s,z),q]])rod(a,b,.052,lead,5);
  }
  B(181.251,750.377,7.126,185.129,763.393,8.099,red);
  B(171.104,738.493,7.136,184.304,763.472,7.316,felt);
  B(184.001,738.467,7.208,185.843,750.457,8.016,rust);
  for(let j=0;j<13;j++)B(171.136+j,738.504,7.302,171.174+j,763.427,7.336,lead);
}
// Rear view of the raised deck and parking-level fascia. The rail uses
// glass inserts. The old roadside photograph shows a hipped canopy here.
function pubRear(w){
  B(.009,-.018,.114,w-.054,1.187,3.662,brown);
  B(.012,-.317,3.514,w-.02,2.061,3.788,deep);
  B(.014,2.603,3.744,w-.053,2.912,7.258,red);
  for(const x of [0,w-.103])B(x,.042,3.72,x+.097,2.63,7.259,deep);
  for(let j=0;j<19;j++){
    const x=j*w/19;
    B(x,-.146,.171,x+.114,.095,4.97,wine);
    panel(x+.059,x+w/19,-.079,3.806,4.904,glass);
    B(x,-.158,3.748,x+w/19,.062,4.166,deep);
    B(x,-.158,4.877,x+w/19,.061,4.994,wine);
    B(x-.042,-.426,3.071,x+.047,.139,3.45,timber);
    if(j%2===0){
      panel(x+.093,x+1.245,2.581,4.318,6.713,glass);
      frame(x+.091,x+1.247,2.527,4.317,6.714,.076,wine,.093);
    }
    for(let i=0;i<6;i++)B(x+.122+i*.178,-.047,.233,x+.239+i*.178,.036,3.406,rust);
  }
  for(const x of [2.166,13.713])B(x,-.242,3.591,x+.133,.021,7.286,rust);
  B(1.113,-.273,5.361,14.889,.041,7.248,white);
  for(const x of [2.348,13.679])disc(x,-.287,6.391,.536,wine,16);
  label('MADISON PUB',8,-.306,6.407,9.45,.931,wine,1,.044);
  label('MADISON AVENUE',8,-.317,5.636,5.06,.246,rust,1,.032);
  const a=v(14.91,-.197,5.993),b=v(w-.124,-.197,5.993),e=Y.scale(5.914),g=v(17.446,2.822,7.456),k=v(22.124,2.822,7.456);
  quad(a,b,k,g,wine);tri(b,b.add(e),k,deep);
  quad(b.add(e),a.add(e),g,k,wine);tri(a.add(e),a,g,deep);
  rod(g,k,.104,clay,6);
  for(let j=0;j<11;j++){
    const x=15.146+j*.872;
    B(x,-.031,4.13,x+.087,.095,5.993,rust);
    panel(x+.087,x+.875,.017,4.929,5.968,upper);
  }
}
export function madisonWest(id,h,ring){
  if(id!==-307222160)return false;
  returns(ring);
  place(v(204.82,730.39),Y,()=>southHouses(false));
  place(v(204.79,740.42),Y,()=>southHouses(true));
  place(v(204.47,750.34),Y,twinHouse);
  span(ring[0],ring[1],pubRear);
  garden();
  return true;
}
