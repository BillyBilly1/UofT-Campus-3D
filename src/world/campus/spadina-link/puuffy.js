// 439 shop and 441 upper landing. The CBRE lease sheet gives the retained
// doorway, flank glazing, on-axis sink, ceiling pendants and rear partition.
// Puuffy's present photos show the blossom bench, chairs, cups, pastry case,
// marble and cone graphic. Sign colour, depth and concealed fittings inferred.
import {B,M,v,rod,pipe,cream,iron,satin,brass,ink,stone,glass,glow,lit,paint,
  line,ellipse,casing,panel,side,rail,stile,pull,under} from './detail.js';
import {darkDoor} from './spadina-433.js';

const mint=new M(0x11998d,.29), seat=new M(0xe79386,.52), blush=new M(0xffbec4,.48);
const tile=new M(0xd4beaa,.0214), cherry=new M(0xbe5060,.42), twig=new M(0x653831,.24);
const marble=new M(0xf4ece2,.28), wafer=new M(0xd19649,.42), teal=new M(0x017975,.31);

function blossom(x,y){
  pipe(x,y,.176,1.96,.036,twig);
  for(const [dx,dy,z] of [[-.381,.271,1.94],[-.105,-.432,2.059],[-.003,.05,2.283],[-.412,-.217,2.15]]){
    const p=v(x+dx,y+dy,z);
    rod(v(x,y,1.562),p,.019,twig,5);
    for(const [u,t,h,col] of [[0,0,.053,seat],[-.148,.021,.097,blush],[.113,-.01,.074,blush],[.07,.098,-.062,cherry],[-.086,.052,-.093,seat]]){
      const q=v(p.x+u,p.y+t,z+h);
      rod(q.add(v(.028,.049,-.09)),q.add(v(-.028,-.042,.078)),.112,col,6);
    }
  }
}
function booth(b,y,t){
  // Three horizontal cushions and a brass bound round-backed chair.
  const x=b-.956;
  B(b-.689,y,.179,b-.071,t,.55,seat);
  for(const z of [.639,.851,1.057])rod(v(b-.151,y,z),v(b-.151,t,z),.123,seat,9);
  const p=(t+y)*.5;
  for(const a of [p-.254,p+.254]){
    pipe(x,a,.159,.903,.032,iron,6);
    B(x-.212,a-.19,.183,x+.214,a+.191,.211,iron);
    B(x-.341,a-.247,.891,x+.349,a+.246,.937,marble);
  }
  const c=x-.552;
  pipe(c,p,.577,.663,.235,cream,12);
  for(const s of [-1,1]){
    for(const f of [-1,1])pipe(c+f*.139,p+s*.147,.173,.59,.015,brass,5);
    pipe(c-.105,p+s*.165,.641,.972,.014,brass);
  }
  for(let i=-3;i<3;i++){
    const pt=n=>v(c-.221*Math.cos(n*.39),p+.221*Math.sin(n*.39),.976);
    rod(pt(i),pt(i+1),.071,cream,7);
    rod(pt(i).add(v(0,0,-.063)),pt(i+1).add(v(0,0,-.063)),.012,brass,6);
  }
}
function pastries(l,r){
  const y=2.887;
  B(l,y,.15,r,5.13,.813,marble);
  for(const z of [.814,1.039,1.273]){
    B(l,y,z,r,4.331,z+.026,satin);
    if(z>1.2)break;
    for(const [i,col] of [cherry,wafer,seat,teal].entries()){
      const x=l+.157+i*(r-l-.294)/3;
      pipe(x,y+.208,z+.03,z+.047,.108,brass);
      pipe(x,y+.208,z+.047,z+.121,.086,col,9);
      pipe(x,y+.208,z+.118,z+.152,.044,cream);
    }
  }
  for(const p of [l,r]){
    B(p-.019,y,.807,p+.021,4.34,.845,brass);
    B(p-.019,y,.808,p+.021,y+.042,1.29,brass);
    side(p,y,4.318,.837,1.273,glass,p===l);
  }
  panel(l,r,y+.021,.833,1.257,glass);
  for(let j=0;j<4;j++){
    const x=l+.118+.128*j;
    for(let n=0;n<4;n++)rod(v(x,4.154,1.298+n*.043),v(x,4.154,1.426+n*.043),.047,j===3?wafer:cream,7,.061);
    pipe(x,4.154,1.432,1.468,.062,mint);
  }
}
function room(a,b,h){
  const end=9.349;
  under(a,b,.044,end,.173,tile);
  for(let x=a+.187;x<b;x+=.187)under(x,x+.006,.052,end,.176,stone);
  under(a,b,.026,end,h,cream,true);
  panel(a,b,end,.168,h,mint);
  panel(a+.103,a+1.204,end-.053,.178,2.412,iron);
  casing(a+.143,a+1.155,end-.061,.221,2.349,satin,.024);
  side(a,.677,end,.164,h,marble);
  side(b,.017,end,.158,h,mint,true);
  side(b-.013,4.081,end,1.271,h,marble,true);
  B(b-.071,.079,.157,b,end,.246,brass);
  B(b-.036,.087,1.234,b,end,1.262,brass);
  for(const y of [1.628,3.306,5.045])blossom(b-.242,y);
  booth(b,1.721,3.146);
  booth(b,3.493,4.91);
  pastries(a+.083,a+1.211);
  B(a+.111,4.32,.154,a+1.188,6.236,1.201,marble);
  for(const x of [a+.46,b-.55]){
    B(x-.014,.88,h-.091,x+.014,7.143,h-.071,brass);
    for(const y of [1.736,3.339,5.109,6.702]){
      pipe(x,y,h-.572,h,.011,brass);
      pipe(x,y,h-.614,h-.487,.023,brass);
      pipe(x,y,h-.777,h-.58,.114,glow,11);
    }
  }
}
function sign(a,b,h,t){
  const x=(a+b)/2,w=b-a;
  B(a,-.129,h,b,.128,t,iron);
  rail(a,-.186,t-.071,b,.107,t+.016,ink);
  rail(a,-.173,h,b,.071,h+.064,satin);
  B(a+.291,-.216,h+.151,b-.253,-.091,t-.171,teal);
  casing(a+.302,b-.264,-.226,h+.153,t-.176,brass,.017);
  line('PUUFFY',x+.204,-.233,h+(t-h)*.581,w*.436,.297,cream,1,.016);
  line('BAKERY & ICE CREAM',x+.214,-.235,h+(t-h)*.323,w*.539,.118,marble);
  const p=a+.795,u=h+(t-h)*.511;
  for(let i=0;i<6;i++)panel(p-.023-i*.016,p+.023+i*.016,-.243,u-.239+i*.036,u-.201+i*.036,wafer);
  for(const [i,m] of [[-1,lit.rose],[1,cream],[0,blush]])
    ellipse(p+i*.077,-.249,u+(i?.067:.146),.138,.14,m,12);
  for(const px of [a+.321,b-.293])for(const z of [h+.19,t-.218])ellipse(px,-.237,z,.021,.021,satin,6);
}
export function bakery(q,high){
  const {start:a,end:b,cells:[stair,shop,window,lite]}=q;
  const h=3.096,d=shop.depth,l=shop.a,r=shop.b;
  room(l,b-.106,h);
  B(a,-.056,.111,stair.a,d+.069,h,iron);
  B(b-.115,-.064,.111,b,.327,h,iron);
  for(const p of [a,b-.109])rail(p,-.081,.154,p+.101,.117,.373,ink);
  // One continuous recess. The corner display turns perpendicular to
  // the shop door. The dark 441 leaf has its own stair behind it.
  B(stair.a,-.048,.109,r,d+.056,.174,stone);
  under(stair.a,r,.018,d+.079,h-.032,ink,true);
  pipe(l,.331,h-.062,h,.062,glow,9);
  darkDoor(stair,h,441);
  B(l-.043,d-.051,.143,l+.028,1.798,h,iron);
  B(l+.023,.016,.183,l+.052,d,h,iron);
  for(const x of [l+.044,r-.041])stile(x-.029,d-.037,.177,x+.027,d+.06,h,iron);
  for(const z of [.178,2.398,h-.069])rail(l,d-.051,z,r,d+.067,z+.068,iron);
  panel(l+.043,r-.041,d,.222,2.411,glass);
  panel(l+.043,r-.041,d,2.443,h-.043,glass);
  pull(l+.12,d-.037,.957,satin,.583);
  line('439',(l+r)/2,d-.064,2.431,.176,.041,cream);
  for(const c of [window,lite]){
    const z=c===window?.305:.704;
    B(c.a,-.03,.111,c.b,.132,z,iron);
    panel(c.a,c.b,.043,z,2.273,glass);
    panel(c.a,c.b,.043,2.286,h,glass);
    for(const p of [c.a,c.b])stile(p-.019,-.047,z,p+.019,.107,h,ink);
    for(const t of [z-.014,2.242,h-.046])rail(c.a,-.038,t,c.b,.098,t+.049,ink);
  }
  B(r,.038,.142,r+.097,d,.312,ink);
  side(r,.036,d,.307,h,glass,true);
  for(const z of [.281,2.241,h-.049])B(r-.021,.022,z,r+.041,d,z+.053,iron);
  // Meter and two fire service connections are outside the clear recess.
  const u=r+.471;
  for(const p of [u,u+.18])pipe(p,-.151,.132,.578,.027,satin);
  rod(v(u,-.151,.563),v(u+.184,-.151,.563),.033,iron);
  ellipse(u,-.191,.481,.168,.177,satin,11);
  for(const p of [lite.a+.161,lite.b-.159]){
    rod(v(p,-.024,.522),v(p,-.183,.522),.089,iron,10);
    ellipse(p,-.188,.522,.139,.14,p===lite.a?paint.red:ink,12);
  }
  sign(a,b,h,high);
}
