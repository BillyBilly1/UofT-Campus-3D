// William R. Wadsworth House, Frederick Herbert, 1896.
// C13829856 photos 1–2, ACO Toronto ID 4007 and West Annex HCD p.92.
// Keep the City's roof skeleton and its two separate chimney flues.
// The six-foot-wide inset entrance is a second plane behind the front bay.
import {
  B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,
  cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass,band,chalk,chimney,
  concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,timber,moss,bark,ochre,
  opening,shrub,species,border,porch,light,block,porcelain,mahogany,honey,soot,bedrock,
  slate,pier,flax,courses,casement,stacks,handle,stairs,doorWing,
} from '../dupont/park-detail.js';
import { pitched } from './roofs.js';
import { block as fixed } from '../../../engine/geometry/context.js';
const rust = new M(0x853927,.0215), salmon = new M(0xbc714e,.0216),
  sandstone = new M(0xb7654a,.0216), roof = new M(0x353439,.345),
  pitch = new M(0x5f4232,.0218), pale = new M(0xf3d5a1,.247);
function arch(l,r,x) {
  const q=.72,a=x-q,b=x+q,d=.143,k=5.633,t=6.071;
  opening(l,r,4.029,6.102,a,b,4.697,t,rust,pitch,1,stone,1.916,timber);
  B(a+.048,.047,k-.021,b-.047,.12,k+.041,timber);
  panel(a+.08,b-.079,.373,k+.058,t,pale);
  panel(l,r,0,6.102,7.134,rust);
  // An arched fanlight sits in its own masonry recess above the lower sash.
  const p=(i,u,y)=>v(x+(q+u)*Math.cos(i*Math.PI/14),y,t+(q+u)*Math.sin(i*Math.PI/14));
  for(let i=0;i<14;i++){
    const b=p(i,0,-.126),a=p(i+1,0,-.126);
    quad(a,b,p(i,.193,-.126),p(i+1,.193,-.126),sandstone);
    quad(b,a,p(i+1,0,.133),p(i,0,.133),pitch);
    tri(v(x,-.032,t),p(i,0,-.032),p(i+1,0,-.032),glazing(-7));
    quad(p(i,.193,-.126),p(i,.193,.02),p(i+1,.193,.02),p(i+1,.193,-.126),rust);
    if(i>0)rod(p(i,0,-.135),p(i,.194,-.135),.009,bark,4);
  }
  for(const i of [3,7,11])rod(v(x,-.058,t),p(i,0,-.064),.015,brass,5);
  B(a-.123,-.158,t-.051,b+.141,.08,t+.019,pitch);
  for(const [u,s]of [[l,.197],[b+.176,.162]])panel(u,u+s,-.024,t+.116,t+.227,ochre);
}
function sunroom(w){
  // The angular three-light projection uses the actual side returns;
  // all three sides are glazed, including both sloped cheeks.
  const pts=[[.072,.005],[1.348,-.619],[4.406,-.593],[5.78,-.007]];
  panel(0,w,0,.021,4.031,mahogany);
  plate(pts,3.911,lead);
  for(const [i,a]of pts.slice(0,3).entries())span(a,pts[i+1],d=>{
    const width=i===1?1.597:.795;
    panel(0,d,0,.024,1.076,bedrock);
    for(const [z,t] of [[.123,.361],[.386,.608],[.634,.836],[.872,1.022]]){
      B(0,-.036,z,d,.002,t,band);
      panel(d*.362,d*.371,-.042,z,t,soot);
    }
    casement(0,d,1.066,3.885,d/2,width,1.243,3.359,rust,pitch,1,.71,.231,1.655);
    B(-.014,-.117,1.021,d+.012,.071,1.12,sandstone);
    B(-.034,-.116,3.346,d+.038,.066,3.649,sandstone);
    B(-.034,-.148,3.877,d+.038,.101,3.963,mahogany);
    B(.034,-.079,3.97,d-.036,.071,4.159,rust);
    if(i===1){
      B(.583,-.122,4.081,d-.583,.059,4.325,sandstone);
      for(let j=0;j<9;j++)B(.658+j*.196,-.149,4.149,.771+j*.196,-.073,4.268,rust);
    }
  });
}
function gabledFront(w){
  const mid=w*.467;
  sunroom(w);
  arch(0,mid,mid-.925);arch(mid,w,mid+.925);
  B(0,-.113,3.891,w,.047,4.033,pitch);
  B(0,-.092,4.027,w,.014,4.164,rust);
  for(const x of [.061,w-.309]){
    B(x,-.117,4.03,x+.247,.006,7.181,rust);
    for(const k of [4.156,6.929])B(x-.047,-.177,k,x+.297,.043,k+.163,sandstone);
  }
  B(-.084,-.26,6.987,w+.086,.019,7.212,honey);
  for(let x=.178;x<w-.128;x+=.504){
    B(x,-.336,6.899,x+.151,.053,7.184,chalk);
    B(x-.042,-.381,7.126,x+.191,.053,7.214,pitch);
  }
  const z=7.176,rise=2.509,d=.226,centre=w/2;
  gable(centre,-.116,z,w+.284,rise,4.549,salmon,roof,cream,false);
  // The diamond terra-cotta shingles are a defining feature in the
  // heritage inventory. Lay courses under the attic and trim to each rake.
  for(let j=0;j<10;j++){
    const z1=z+d*(j+1);
    const half=(w*.5+.081)*(1-(z1-z)/rise);
    for(let x=centre+j%2*d-2*d*7;x<centre+half;x+=2*d){
      if(Math.abs(x-centre)>half-.019||Math.abs(x-centre)<1.248&&j<6)continue;
      quad(v(x-d,-.147,z1),v(x,-.147,z1-d),v(x+d,-.147,z1),v(x,-.147,z1+d),sandstone);
      for(const q of [-1,1])rod(v(x,-.149,z1-d),v(x+d*q,-.149,z1),.011,pitch,4);
    }
  }
  for(const q of [-1,1]){
    rod(v(centre,-.269,z+rise),v(centre+q*(w*.5+.115),-.269,z),.119,cream,5);
    rod(v(centre,-.237,z+rise-.164),v(centre+q*(w*.5+.115),-.237,z-.164),.047,pitch,5);
  }
  const l=centre-1.168,r=centre+1.168;
  B(l,-.36,7.207,r,-.106,8.583,pitch);
  panel(l+.093,r-.091,-.365,7.298,8.49,glass);
  for(const x of [l,l+.517,r-.574,r-.071])B(x,-.397,7.22,x+.079,-.355,8.539,mahogany);
  B(l-.103,-.499,8.438,r+.097,-.227,8.574,roof);
  B(centre-.713,-.534,8.546,centre+.705,-.194,8.621,mahogany);
  gable(centre,-.341,8.621,1.296,.274,.671,pitch,slate,timber,false);
}
function sideLight(w,h){
  const x=w-2.393;
  stacks(w,h,rust,pitch,[2.293,5.84,10.769,15.26,18.669,x],[[1.284,3.209],[4.514,6.522]],1.197);
  for(const c of [4.356,12.163,w-5.446]){
    B(c,-.278,.087,c+.629,.034,8.632,rust);
    B(c-.061,-.327,8.486,c+.685,.136,8.632,pitch);
  }
  const y=-.038;
  rod(v(x,y,4.199),v(x,y,4.496),.325,honey,11,.842);
  for(const z of [4.496,6.587])pipe(x,y,z,z+.154,.899,cream,12);
  for(let i=0;i<6;i++){
    const p=j=>[x-.823*Math.cos(j*Math.PI/6),y-.823*Math.sin(j*Math.PI/6)];
    span(p(i),p(i+1),w=>{
      panel(0,w,0,4.618,6.647,glass);
      B(-.024,-.027,4.601,.031,.046,6.61,cream);
      B(-.015,-.034,5.911,w+.015,.039,5.976,cream);
      panel(.011,w-.016,.179,5.986,6.642,flax);
    });
  }
  rod(v(x,y,6.735),v(x,y,7.082),.908,lead,11,.47);
}
function sideEntrance(r,w){
  const x=w*.5;
  doorWing(0,w,3.68,x,1.438,1.124,3.447,rust,mahogany,ink,brass);
  panel(0,w,0,3.68,7.154,rust);
  stairs(357110,r,6,x,1.598,6,1.124,1.194,bark,[]);
  for(const i of [0,1]){
    const u=i?w-.206:.211;
    B(u-.173,-1.154,.172,u+.173,.044,3.469,rust);
    for(let k=0;k<6;k++){
      const z=.149+k*.239;
      B(u-.195,-1.188,z,u+.191,-.974,z+.223,k===2?band:bedrock);
    }
    for(const z of [1.554,1.671,2.21,2.747,3.239])
      B(u-.176,-1.192,z,u+.177,-.904,z+.163,sandstone);
  }
  B(-.067,-1.277,3.387,w+.066,.103,3.579,pitch);
  B(-.069,-1.308,3.549,w+.068,.172,3.648,lead);
  B(w-.356,-1.214,2.106,w-.065,-1.133,2.229,stone);
  line('145',w-.211,-1.226,2.168,.249,.097,ink,2);
  light(.183,-1.264,2.683,.092);
}
export function wadsworth(row){
  const [id,,, ,r]=row,h=7.124;
  for(const [i,a]of r.entries())span(a,r[(i+1)%r.length],w=>{
    if(i===4)return gabledFront(w);
    if(i===6)return sideEntrance(r,w);
    if(i===1)return sideLight(w,h);
    if(i===7)return stacks(w,h,rust,pitch,[2.64,7.135,10.49,13.81],[[1.334,3.183],[4.557,6.52]],1.332);
    if(w>2.4)return stacks(w,h,rust,pitch,[w*.54],[[1.382,3.118],[4.392,6.416]],1.131);
    panel(0,w,0,.023,h,rust);
    B(0,-.041,.131,w,.011,.965,bedrock);
  });
  pitched(id,r,h,2.768,roof,rust,pitch);
  border([235.991,1297.592],[236.092,1301.783],species.Spirea,.977,1.14,.86);
  border([233.551,1297.248],[233.634,1301.571],species.Box,.881,.978,.814);
  fixed(236.932,1296.527,237.536,1302.332);
}
