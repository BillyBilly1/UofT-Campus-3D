import { severedLink } from './rom-link.js';
import { yard } from "./planetarium-yard.js";
import { plant90 } from "./planetarium-plant.js";
// McLaughlin Planetarium, May 17, 2026. The east opening is substantially
// wider in the walk at 187 s than in the May 12 aerial photograph. The
// original south, north and west supports still carry part of the shell.
import { M,B,v,tri,quad,rod,group,plate,faces,rectangle,segment } from '../../park-east/common.js';
import { zinc,lead,iron,sides } from './joinery.js';
import { fit } from './fittings.js';
import { boxSection } from './sport.js';

const cx=881.138,cy=440.959,R=14.171,seat=14.934,rise=11.412,pi=Math.PI;
const cladding=new M(0xdddcd6,.0214),chalking=new M(0xd7d5cd,.023),
  scorched=new M(0x70675f,.023),form=new M(0xa79c8e,.0229),edge=new M(0x92857a,.023),
  rib=new M(0x756960,.0214),panel=new M(0xa49786,.0214),dust=new M(0x97897a,.023),
  fracture=new M(0x887b6d,.0227),scar=new M(0x655e55,.023),ceiling=new M(0x534f49,.0229),
  crown=new M(0x565351,.34),rodIron=new M(0x5b4737,.37),tin=new M(0x837b71,.45),
  felt=new M(0x534f48,.0213),chalk=new M(0xcac4b8,.0214),shadow=new M(0x383735,.16),
  block=new M(0x9b8c7a,.0229),silver=new M(0xc1b8aa,.46),oxide=new M(0x805441,.36),
  membrane=new M(0x594942,.23),tar=new M(0x463e37,.0213),burnt=new M(0x803f2b,.0231);
const unit=(t,r,z)=>v(cx+r*Math.cos(t),cy+r*Math.sin(t),z);
const mix=(a,b,f)=>a.add(b.sub(a).scale(f));
const cut=[.055,.193,-.078,.032,.218,.108,.041,-.044,-.106,.144,.082,-.06,.029,.107,-.05,.011,.101];
const rag=k=>cut[(k%cut.length+cut.length)%cut.length];
// Angles of the two broken margins relative to due east in site axes,
// traced at the foot, the screen bearings, the high bite and the crown.
// The fractured fascia, liner, aggregate and exposed steel each reach
// the same edge. Nothing is drawn behind the opening to fake a shadow.
const north=[.299,.313,.394,.421,.466,.522,.565,.611,.62,.672,.697,.738,.765,.831,.899,.952,
  1.033,1.126,1.194,1.241,1.289,1.311,1.437,1.55,1.588,1.481,1.366,1.337,1.338,1.448,1.498,1.55,1.595];
const south=[.954,.947,.969,.969,.979,1.011,1.023,1.086,1.125,1.202,1.237,1.305,1.333,1.36,1.372,
  1.379,1.426,1.448,1.464,1.459,1.443,1.486,1.528,1.507,1.568,1.526,1.567,1.574,1.551,1.582,1.627,1.571,1.604];
const arcAt=(k,j)=>k===32?0:north[k]+(2*pi-north[k]-south[k])*j/84;
function skin(k,j,delta=0){
  const t=k*pi/64,theta=arcAt(k,j);
  const back=(j===0||j===84)&&k>0&&k<32?rag(k+(j?8:0))*.171:0;
  return unit(theta+back,(R+delta)*Math.cos(t),seat+(rise+delta)*Math.sin(t));
}
function arcEdge(k,j){
  const a=skin(k,j),b=skin(k+1,j),c=skin(k+1,j,-.446),d=skin(k,j,-.446);
  const sign=j?1:-1;
  const dir=v(-Math.sin(arcAt(k,j)),Math.cos(arcAt(k,j)),0).scale(sign);
  const p=mix(a,d,.521).add(dir.scale(rag(k)*1.271));
  const q=mix(b,c,.521).add(dir.scale(rag(k+1)*1.271));
  const face=(a,b,c,d,m)=>j?quad(a,b,c,d,m):quad(d,c,b,a,m);
  face(a,b,q,p,scar);face(p,q,c,d,fracture);
  for(let h=0;h<4;h++){
    const m=(h+.453)/4,r=rag(k*4+h);
    const G=mix(p,q,m);
    const H=G.add(dir.scale(.163+r)).add(v(r*.36,-r*.38,r*.64));
    const U=mix(a,b,m),V=mix(d,c,m);
    const W=mix(p,q,h/4),X=mix(p,q,(h+1)/4);
    tri(U,H,W,edge);tri(X,H,U,scorched);tri(V,W,H,fracture);tri(X,V,H,scar);
    const S=mix(G,U,.211),T=H.add(dir.scale(.221+r*.622)).add(v(r,-.041,-.11));
    rod(S,T,.012,rodIron,5);
    const end=T.add(v(.062-r,-.003,-.144-r));
    rod(T,end,.011,tin,5);
    if(h%2)rod(T,mix(p,q,m-.136).add(dir.scale(.359)),.009,rodIron,5);
  }
}
function shell(){
  for(let k=0;k<32;k++){
    for(let j=0;j<84;j++){
      const a=skin(k,j),b=skin(k,j+1),c=skin(k+1,j+1),d=skin(k+1,j);
      const A=skin(k,j,-.446),B0=skin(k,j+1,-.446),C=skin(k+1,j+1,-.446),D=skin(k+1,j,-.446);
      if(k===31){
        tri(a,b,c,cladding);tri(B0,A,C,ceiling);
      }else{
        quad(a,b,c,d,k<2||j===0||j===83?chalking:cladding);
        quad(A,D,C,B0,k<6?scorched:ceiling);
      }
      if(k===0)quad(a,A,B0,b,crown);
      if([0,4,8,13,18,24].includes(k)){
        const p=skin(k,j,-.506),q=skin(k,j+1,-.506);
        boxSection(p,q,.143,k<4?.222:.099,rib);
      }
      if(k>0&&k<30&&j%7===1)boxSection(A,D,.073,.092,edge);
      // Weathering is concentrated above the drip, at the narrow
      // vertical roof seams and at the freshly broken ends of the lid.
      if(k<5||k<22&&j%5===0){
        const A=skin(k,j,.011),B0=skin(k,j+1,.011);
        const t=k<5?.123:.031;
        quad(A,mix(A,B0,t),mix(skin(k+1,j,.011),skin(k+1,j+1,.011),t*.73),skin(k+1,j,.011),chalking);
      }
    }
    for(const j of [0,84])arcEdge(k,j);
  }
  // Open lattice from the abandoned inner screen. The demolition cut
  // shows only suspended ribs, dark liner and an interrupted circular sill.
  for(let j=0;j<31;j++){
    const a=1.019+4.177*j/31,b=a+4.177/31;
    const p=(t,u,d)=>unit(t,(12.782+d)*Math.cos(u),14.397+(10.761+d)*Math.sin(u));
    for(let i=0;i<8;i++){
      const u=.11+i*.116,h=u+.116;
      if(i>=6&&(j<4||j>=29))continue;
      if(i>=5&&j>8&&j<22)quad(p(a,u,0),p(a,h,0),p(b,h,0),p(b,u,0),scar);
      if(i%2===0)rod(p(a,u,0),p(b,u,0),.031,iron,6);
      if(j%3===0)boxSection(p(a,u,0),p(a,h,0),.052,.044,iron);
    }
  }
}
function baseRing(){
  for(let i=0;i<75;i++){
    const t=.264+i*(2*pi-.264-.906)/75,q=.264+(i+1)*(2*pi-.264-.906)/75;
    const R=13.949;
    const at=(u,z,r=R)=>unit(u,r,z);
    for(const [a,b,d,m] of [[12.971,13.343,.019,lead],[13.346,14.762,0,crown],[14.764,15.041,.073,lead]]){
      quad(at(t,a,R+d),at(q,a,R+d),at(q,b,R+d),at(t,b,R+d),m);
      quad(at(q,a,13.59),at(t,a,13.59),at(t,b,13.59),at(q,b,13.59),membrane);
    }
    boxSection(at(t,14.946,14.026),at(q,14.946,14.026),.074,.212,iron);
    boxSection(at(t,13.225,13.727),at(q,13.225,13.727),.286,.533,edge);
    if(i%2===0)boxSection(at(t,13.266,13.948),at(t,14.966,13.948),.037,.033,iron);
    if(i===0||i===74){
      const u=i? q:t;
      boxSection(at(u,13.217,13.778),at(u,14.944,13.778),.29,.249,scar);
      for(let j=0;j<7;j++){
        const z=13.316+j*.228;
        rod(at(u,z,13.79),at(u+(i?.033:-.033),z+rag(j),13.782),.015,oxide,5);
      }
    }
  }
}
function concretePlate(x,y,u,t,z,w,m){
  B(x,y,z-w,u,t,z,m);
  B(x+.022,y+.023,z-w-.024,u-.023,t-.021,z-w,ceiling);
}
// Survey and aerials give a square upper structure with inset load
// points. The north and south shoulders do not break off at the same
// column bay. Each exposed floor has its own broken edge and cantilever.
function slab(z,w,contour){
  const edgeAt=(k,top)=>{
    const i=Math.min(contour.length-2,Math.floor(k/6));
    const f=k/6-i;
    const [x,y]=contour[i],[u,t]=contour[i+1];
    return v(x+f*(u-x)+rag(k)*1.188,y+f*(t-y),z+(top?-.048+rag(k+1)*.562:-w+rag(k+4)*.761));
  };
  const n=(contour.length-1)*6;
  for(let k=0;k<n;k++){
    const a=edgeAt(k,true),b=edgeAt(k+1,true),c=edgeAt(k+1,false),d=edgeAt(k,false);
    const e=v(887.413,a.y,z),f=v(887.413,b.y,z);
    quad(e,a,b,f,dust);
    quad(v(887.413,a.y,z-w),v(887.413,b.y,z-w),c,d,ceiling);
    const p=mix(d,a,.486).add(v(rag(k)*.866,0,0)),q=mix(c,b,.486).add(v(rag(k+1)*.866,0,0));
    quad(a,p,q,b,edge);quad(p,d,c,q,scar);
    for(let j=0;j<3;j++){
      const r=rag(k*3+j),u=(j+.311)/3;
      const P=mix(a,b,u),Q=mix(p,q,u);
      const M=Q.add(v(.186+r,-r,.095+r));
      tri(P,Q,M,fracture);tri(mix(p,q,u+.117),P,M,dust);
      rod(Q,M,.015,rodIron,5);
      const T=M.add(v(.266+r,.054,-.266+r));
      rod(M,T,.013,oxide,5);rod(T,T.add(v(-.061,r,-.184)),.012,rodIron,5);
    }
  }
}
function upper(){
  const plan=[[866.947,426.989],[866.947,454.916],[895.285,454.916],[895.285,426.989]];
  for(const z of [4.586,8.842,13.123]){
    concretePlate(866.957,426.988,887.419,454.923,z,.413,dust);
    const profile=z===4.586?[895.286,894.82,893.71,893.361,893.63,894.46,894.913,895.286]:
      z===8.842?[895.281,894.98,892.242,890.655,890.945,892.978,895.039,895.286]:
      [895.281,894.042,891.803,890.491,889.731,892.449,894.811,895.286];
    slab(z,.414,profile.map((x,i)=>[x,[426.991,429.463,432.18,435.197,439.319,444.294,447.13,454.921][i]]));
    for(const x of [870.796,877.498,884.773,891.492]){
      for(const y of [430.346,437.574,444.648,451.755]){
        if(x>891&&y===437.574&&z>4.6)continue;
        if(x>891&&y===444.648&&z===8.842)continue;
        const low=z===4.586?.159:z===8.842?4.584:8.835;
        rod(v(x,y,low),v(x,y,z-.082),.315,form,14);
        rod(v(x,y,z-.722),v(x,y,z-.373),.315,block,14,.631);
        B(x-.717,y-.726,z-.527,x+.719,y+.717,z-.328,scorched);
      }
    }
    for(const y of [430.34,437.574,444.647,451.753]){
      B(868.96,y-.21,z-.851,y===437.574?890.203:891.827,y+.217,z-.33,rib);
    }
    for(const x of [870.84,877.498,884.773]){
      B(x-.269,427.31,z-.847,x+.258,454.627,z-.369,edge);
    }
  }
  // The west service stack is visible between Music and the planetarium.
  B(868.451,428.351,.147,883.449,453.179,12.784,panel);
  B(866.954,438.733,.176,870.647,445.192,13.109,burnt);
  for(const z of [4.756,8.954]){
    B(884.893,430.72,z-.173,885.088,441.947,z+3.679,shadow);
    B(884.895,443.034,z-.177,885.189,451.282,z+3.462,block);
    for(const y of [431.641,434.273,445.773,448.116]){
      B(885.126,y,z-.114,885.227,y+1.963,z+2.347,tar);
      B(885.144,y-.045,z+2.347,885.267,y+1.971,z+2.436,scorched);
    }
  }
  faces(plan,(f,i)=>{
    if(i===2)return;
    const w=f.width;
    // Two levels of open parking in the south and north sides. The
    // concrete deck is scalloped by a series of projecting beam ends.
    f.ledge(0,w,4.172,4.607,-.147,.041,form);
    f.ledge(0,w,8.391,8.873,-.193,.039,form);
    f.ledge(0,w,12.702,13.157,-.209,.044,edge);
    if(i===0)f.ledge(0,w,4.606,12.715,-.289,.009,panel);
    else for(let j=0;j<4;j++){
      const u=(j+.5)*w/4;
      f.ledge(u-.157,u+.157,4.494,12.914,-.679,-.154,rib);
      f.ledge(u-.207,u+.207,8.133,8.806,-.737,.097,edge);
      for(const z of [5.189,9.453])f.ledge(j*w/4,(j+1)*w/4,z,z+.073,-.191,-.139,iron);
    }
    for(let j=0;j<16;j++){
      const a=j*w/16+.018;
      f.ledge(a,a+w/16-.032,13.104,13.317,-.174,.029,form);
      f.ledge(a-.007,a+w/16-.022,13.296,13.359,-.213,.067,iron);
    }
  });
}
function brokenWall(){
  // At 187 s the upper north cheek is intact right up to the corner.
  // Its lower edge is sharply undercut, the exposed board marks vertical.
  const F=segment([895.326,454.933],[895.326,426.995]);
  const cutEnd=[9.86,9.88,10.025,9.817,9.734,9.709,9.805,9.924,9.836,9.965,10.12,10.151,10.582,10.137,10.043,9.656,9.443];
  const start=[24.929,24.916,24.499,24.771,24.783,24.635,24.711,24.715,24.706,24.878,24.624,24.891,25.147,25.127,25.266,25.332,25.241];
  for(const [s,coords] of [[0,cutEnd],[1,start]]){
    const end=s?F.width:0;
    for(let j=0;j<16;j++){
      const z=4.354+j*.549,h=z+.55,a=coords[j],b=coords[j+1];
      const q=F.at(a,z),p=F.at(b,h),r=F.at(end,z),t=F.at(end,h);
      const A=F.at(a,z,-.311),B0=F.at(b,h,-.311);
      const c=F.at(a+(s?-1:1)*rag(j),z,-.144),d=F.at(b+(s?-1:1)*rag(j+1),h,-.144);
      if(s){
        quad(r,q,p,t,form);quad(A,F.at(end,z,-.311),F.at(end,h,-.311),B0,rib);
        quad(q,c,d,p,scar);quad(c,A,B0,d,edge);
      }else{
        quad(q,r,t,p,form);quad(F.at(end,z,-.311),A,B0,F.at(end,h,-.311),rib);
        quad(q,p,d,c,scar);quad(c,d,B0,A,fracture);
      }
      for(const t of [.219,.67]){
        const a=mix(c,d,t),b=a.add(v(.049,(s?1:-1)*(.257+rag(j*3)),.116*rag(j*5)));
        rod(a,b,.012,oxide,5);
        rod(b,b.add(v(-.031,.05,-.124)),.012,rodIron,5);
      }
    }
    const a=s?25.37:.013,b=s?F.width-.019:9.298;
    F.ledge(a,b,4.26,4.374,-.419,.019,scar);
    F.ledge(a,b,13.094,13.189,-.422,.012,dust);
    for(let x=a+.411;x<b-.03;x+=.877)F.ledge(x-.006,x+.006,4.433,13.082,-.021,.006,edge);
    for(let x=a+.083;x<b-.041;x+=.313){
      const lo=12.331-(x%1.17)*1.111;
      F.panel(x-.024,x+.027,lo,13.06,.008,dust);
    }
    for(const z of [6.289,9.817,12.517])F.ledge(a,b,z-.009,z+.016,-.018,.007,edge);
  }
  // A central column has already been stripped down to the cage.
  rod(v(891.46,437.633,4.371),v(891.439,437.646,5.048),.306,fracture,10,.196);
  for(let j=0;j<11;j++){
    const a=2*pi*j/11,p=v(891.471+.169*Math.cos(a),437.644+.173*Math.sin(a),4.81);
    rod(p,p.add(v(.263*rag(j),rag(3*j),.549+rag(j-2))),.016,oxide,6);
  }
  // Temporary storage remaining on the open second level.
  B(890.136,431.551,4.533,892.439,434.548,7.725,chalk);
  B(890.136,431.522,7.597,892.488,434.559,7.783,tin);
  for(let j=0;j<5;j++){
    const y=431.63+j*.516;
    B(892.419,y,4.626,892.446,y+.014,7.621,rib);
  }
}
function service(){
  // Upper corner landings, vents and the severed support of the old
  // connection to the ROM. The long bridge was removed before this shot.
  for(const x of [868.225,894.097])for(const y of [428.301,453.685]){
    if(x>890&&y<430)continue;
    B(x-.522,y-.526,13.108,x+.522,y+.523,13.307,tar);
    rod(v(x,y,13.296),v(x,y,13.649),.273,tin,10);
    rod(v(x,y,13.643),v(x,y,13.824),.321,zinc,10,.395);
    rod(v(x,y,13.809),v(x,y,13.92),.393,lead,10);
    for(let j=0;j<6;j++)B(x-.303,y-.254+j*.095,13.923,x+.301,y-.236+j*.095,13.948,tin);
  }
  B(874.669,453.873,4.229,887.589,455.211,4.587,edge);
  for(const x of [875.831,880.924,886.123]){
    B(x-.245,454.671,.151,x+.244,455.121,8.568,form);
    B(x-.256,454.443,4.314,x+.323,455.31,4.644,dust);
    for(let j=0;j<5;j++){
      const a=v(x-.239+j*.103,455.11,4.431);
      rod(a,a.add(v(.033,.314+rag(j),.104)),.018,oxide,6);
    }
  }
  const side=segment([866.934,426.991],[866.934,454.917]);
  side.ledge(.078,27.808,.221,1.044,-1.14,.024,edge);
  side.ledge(3.421,23.211,.184,4.317,-1.158,-.371,form);
  for(const [a,b] of [[2.228,4.175],[10.153,12.091],[19.365,21.794],[23.156,25.184]]){
    side.ledge(a-.084,b+.092,.226,3.553,-.388,.06,scorched);
    side.ledge(a,b,.273,3.433,.047,.119,lead);
    for(let j=0;j<23;j++)side.ledge(a+.033,b-.032,.398+.121*j,.445+.121*j,.115,.145,zinc);
    side.ledge(a-.177,b+.183,3.454,3.619,-.072,.436,tin);
  }
  for(const y of [428.427,438.843,444.029,452.641]){
    rod(v(866.794,y,.181),v(866.794,y,13.186),.098,iron,9);
    for(let z=.781;z<12.913;z+=1.661)rod(v(866.794,y,z),v(866.794,y,z+.07),.124,tin,8);
  }
  for(const x of [871.342,878.869,886.38]){
    B(x-.226,428.042,.139,x+.236,428.526,4.177,edge);
    B(x-.221,428.056,.328,x+.252,428.562,.58,ochre);
  }
}
const ochre=new M(0xc19654,.21);
// Broken cladding and folded ends of slab reinforcement are independent
// LOD objects. The rubble berm itself stays in the structural mesh.
function piece(fine){
  const foot=[v(-.465,-.186,0),v(-.034,-.313,.04),v(.399,-.171,.017),v(.483,.129,.042),
    v(.221,.286,.019),v(-.296,.296,.041),v(-.544,.128,.068)];
  const crown=foot.map((p,j)=>v(.75*p.x+.079,p.y*.858-.046,.37+rag(j+3)));
  for(let j=0;j<foot.length;j++){
    const t=(j+1)%foot.length;
    quad(foot[j],foot[t],crown[t],crown[j],j%2?fracture:scar);
    tri(v(.051,-.031,.406),crown[j],crown[t],j%3?edge:dust);
  }
  if(fine){
    for(const k of [-.146,.121]){
      const a=v(.199,k,.177),b=v(.561,k+.048,.306);
      rod(a,b,.014,rodIron,5);
      rod(b,b.add(v(.162,-.071,.106)),.014,oxide,5);
    }
  }
}
function spoil(){
  for(const [x,y,L,w,h,a] of [[893.88,441.67,13.73,4.68,1.34,1.318],[896.419,444.393,7.588,2.017,.815,-.344],
    [891.796,432.297,6.921,4.691,2.076,.002],[888.863,436.842,9.193,2.834,.88,-1.404],
    [899.714,430.103,6.277,2.293,.637,-.324],[908.215,428.271,4.611,1.632,.443,-.139]]){
    const u=v(Math.cos(a),Math.sin(a)),n=v(-u.y,u.x);
    const P=(l,d,h)=>v(x+u.x*l+n.x*d,y+u.y*l+n.y*d,.237+h);
    const middle=P(0,0,h);
    for(let i=0;i<15;i++){
      const A=j=>P(.522*L*Math.cos(j*2*pi/15),.528*w*Math.sin(j*2*pi/15),-.049);
      tri(middle,A(i),A(i+1),i%3?dust:scar);
    }
    for(let k=0;k<18;k++){
      const t=k*2.397,u=.11+.867*Math.sqrt(k/18);
      const p=P(.498*L*Math.cos(t)*u,.487*w*Math.sin(t)*u,h*(1-u)-.071);
      fit(piece,p,t,.692+rag(k*4)+.395*h,.612+h*.218,37);
    }
  }
}
export function planetarium(){
  group('麦克劳克林天文馆拆除现场 · McLaughlin Planetarium fractured dome and ribs');
  shell();baseRing();
  group('天文馆残存楼板与服务层 · Projection hall, exposed landings and west service');
  upper();brokenWall();service();spoil();plant90();yard();severedLink();
}
