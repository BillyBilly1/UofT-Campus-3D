// HCD p.117 calls out four wall dormers, four brick stacks, the
// hipped corner and the dentil cornice. Each dormer cuts the pitched
// roof back to a short, straight cheek on both sides.
import { gableFace,pitchedSkin,hipSkin } from './pitched-skin.js';
import { B,M,v,X,Y,Z,plate,quad,tri,rod,panel,face,span,group,zinc,lead,iron,cream } from '../../axis-north/fabric.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { elevation,exhaust } from './assembly.js';
import { chimney,roofMembrane } from './st-luke-craft.js';
import { thaiSouth,thaiEast,thaiRoof,southPoint,eastPoint } from './thai-site.js';
import { dormerPair,brownBrick,stoneCream,stoneEdge,stoneOld } from './thai-glass.js';
const slate=new M(0x394965,roofSlate),tile=new M(0x45566d,roofSlate),cap=new M(0x856f58,.0216);
const mortar=new M(0xb6aea0,.0216),white=new M(0xd3cab7,.0216),oldStone=new M(0x7b7162,.0216);
const brick=new M(0x817f70,.0231),yellow=new M(0x948778,.0231),scar=new M(0x95523d,.0231);
const dry=new M(0x564d47,.0219),slab=new M(0x433332,.0216),flashing=new M(0x515764,.419);
const rim=new M(0x554240,.0216),sliver=new M(0x8b8372,.0216),field=12.087;
function tooth(fine){
  B(-.046,-.073,-.091,.047,.079,.036,stoneCream);
  if(fine)B(-.039,-.041,-.129,.042,.053,-.043,stoneEdge);
}
function darkTooth(fine){
  B(-.049,-.061,-.079,.052,.068,.022,slab);
  if(fine)B(-.036,-.039,-.132,.037,.046,-.029,rim);
}
function dentils(fit,a,b,y,z,sombre=false){
  const n=Math.round((b-a)/.15);
  for(let j=0;j<n;j++)fit(sombre?darkTooth:tooth,a+(b-a)*(j+.5)/n,y,z,1,1,49);
}
function raking(x,r,y,z,rise,h,d,m){
  const a=v(x-r,y,z),b=v(x,y,z+rise),c=v(x+r,y,z),up=Z.scale(h),inset=Y.scale(d);
  for(const [l,r]of [[a,b],[b,c]]){
    quad(l,r,r.add(up),l.add(up),m);
    quad(l.add(up),r.add(up),r.add(up).add(inset),l.add(up).add(inset),m);
    quad(l,l.add(inset),r.add(inset),r,m);
  }
  quad(a,a.add(up),a.add(up).add(inset),a.add(inset),m);
  quad(c,c.add(inset),c.add(inset).add(up),c.add(up),m);
}
export function pediment(x,r,z,y,h,primary,trim,inside){
  tri(v(x-r,y,z),v(x+r,y,z),v(x,y,z+h),inside);
  tri(v(x-r+.23,y-.018,z+.041),v(x+r-.23,y-.018,z+.041),v(x,y-.018,z+h-.098),trim);
  tri(v(x-r+.32,y-.029,z+.069),v(x+r-.32,y-.029,z+.069),v(x,y-.029,z+h-.177),inside);
  B(x-r-.041,y-.097,z-.13,x+r+.038,y+.211,z+.016,primary);
  B(x-r-.096,y-.176,z-.061,x+r+.099,y+.234,z+.031,trim);
  raking(x,r+.052,y-.144,z+.009,h+.028,.122,.261,primary);
  raking(x,r+.082,y-.186,z+.087,h+.036,.059,.301,trim);
  raking(x,r+.122,y-.201,z+.139,h+.048,.047,.334,primary);
}
function shoulder(x,y,z,s){
  const a=x+s*.194;
  B(x-.273,y-.048,z-.074,x+.278,y+.291,z+.184,mortar);
  B(x-.293,y-.071,z+.149,x+.297,y+.321,z+.244,stoneCream);
  B(a-.134,y-.012,z+.184,a+.133,y+.221,z+.351,stoneOld);
  B(a-.167,y-.063,z+.306,a+.157,y+.23,z+.413,stoneCream);
  B(a-.209,y-.119,z+.391,a+.217,y+.263,z+.463,stoneEdge);
  for(const i of [-1,0,1])B(a+i*.104-.032,y-.114,z+.233,a+i*.104+.026,y-.002,z+.387,white);
}
function pier(x,ink,tint,edge){
  B(x-.166,-.241,9.314,x+.157,.224,11.648,ink);
  B(x-.189,-.261,9.342,x+.183,.258,9.652,tint);
  B(x-.212,-.302,9.581,x+.209,.214,9.683,edge);
  B(x-.127,-.277,9.711,x+.131,-.213,11.168,tint);
  B(x-.16,-.284,11.132,x+.163,.219,11.328,tint);
  B(x-.199,-.338,11.247,x+.201,.242,11.382,edge);
  B(x-.223,-.389,11.317,x+.217,.277,11.443,tint);
  B(x-.163,-.296,11.424,x+.167,.187,11.668,ink);
  for(const a of [x-.088,x+.022,x+.115])B(a-.018,-.317,11.449,a+.024,-.256,11.639,edge);
}
function dormer(x,fit){
  dormerPair(fit,x,-.056,11.687,.956,brick);
  for(const s of [-1,1]){
    const u=x+s*1.068;
    pier(u,yellow,mortar,stoneCream);
    shoulder(x+s*1.491,-.176,9.439,s);
    const edge=x+s*1.221;
    gableFace(s,v(edge,.018,9.434),v(edge,1.378,11.936),v(edge,1.378,12.058),v(edge,-.183,12.058),slate);
    B(x+s*1.211-.019,-.161,9.438,x+s*1.211+.021,.103,11.688,stoneOld);
    rod(v(x+s*1.218,-.187,12.084),v(x+s*1.228,1.478,12.092),.045,lead,5);
  }
  B(x-.911,-.127,11.364,x+.91,.089,11.518,mortar);
  B(x-1.196,-.269,11.531,x+1.211,.117,11.684,stoneEdge);
  dentils(fit,x-1.132,x+1.129,-.302,11.755);
  B(x-1.253,-.316,11.739,x+1.248,.217,11.816,stoneCream);
  B(x-1.277,-.379,11.802,x+1.274,.271,11.928,white);
  B(x-1.287,-.361,11.917,x+1.286,1.436,12.071,stoneOld);
  pediment(x,1.315,12.011,-.306,.608,stoneCream,white,oldStone);
  // Two pitched cheek roofs meet the setback parapet. This is visible
  // from a drone behind the carved gable, above the party wall.
  for(const s of [-1,1]){
    const x0=x+s*1.354;
    pitchedSkin(v(x0,-.125,12.146),v(x,-.125,12.747),v(x,.989,12.673),v(x0,.989,12.094),slate,flashing);
  }
  tri(v(x+1.343,.989,12.07),v(x-1.367,.989,12.075),v(x,.989,12.696),brick);
}
function hipFront(a,b,fit){
  const x=(a+b)*.5;
  dormerPair(fit,x,.017,11.617,1.056,brick);
  for(const u of [a+.167,b-.169]){
    pier(u,brownBrick,slab,rim);
    for(const h of [11.608,11.689])B(u-.232,-.343,h,u+.201,.239,h+.106,rim);
  }
  B(a-.057,-.113,11.483,b+.067,.257,11.679,stoneEdge);
  B(a-.134,-.277,11.629,b+.129,.278,11.802,slab);
  dentils(fit,a-.118,b+.11,-.328,11.847,true);
  B(a-.161,-.349,11.828,b+.153,.218,11.973,rim);
  B(a-.179,-.419,11.943,b+.181,.384,12.048,slab);
  B(a-.223,-.511,12.023,b+.228,.981,12.154,rim);
  B(a-.224,-.487,12.143,b+.241,1.466,12.244,slab);
  B(a-.237,-.54,12.206,b+.257,.417,12.287,flashing);
}
function lowerPitch(a,b,fit,ribs){
  const p=(x,t)=>v(x,.173+1.234*t,9.419+2.456*t);
  quad(p(a,0),p(b,0),p(b,1),p(a,1),slate);
  B(a,-.109,9.413,b,.296,9.663,brick);
  B(a,-.166,9.634,b,.397,9.766,stoneEdge);
  B(a,-.221,9.723,b,.413,9.827,stoneCream);
  B(a,.966,11.368,b,1.51,11.569,mortar);
  B(a,.918,11.527,b,1.624,11.631,stoneOld);
  dentils(fit,a,b,.876,11.731);
  B(a,.866,11.719,b,1.612,11.804,stoneEdge);
  B(a,.793,11.797,b,1.574,11.931,stoneCream);
  B(a,.715,11.887,b,1.548,field+.011,mortar);
  B(a,.689,field-.049,b,1.562,field+.061,lead);
  for(const x of ribs){
    rod(p(x,.083),p(x,.884),.059,flashing,6);
    rod(p(x,.051),p(x,.227),.086,zinc,6);
    rod(p(x,.812),v(x,.753,11.866),.046,lead,6);
  }
}
function crown(w,fit,south){
  const x=south?4.457:4.539,u=south?10.546:8.528,r=1.214;
  if(south){
    B(-.019,-.076,9.329,1.027,1.478,12.364,brick);
    B(-.063,-.154,12.168,1.114,1.487,12.407,yellow);
    B(-.091,-.174,12.359,1.148,1.592,12.471,stoneEdge);
    for(const a of [.239,.579])B(a-.053,-.151,10.319,a+.057,.067,12.091,yellow);
    lowerPitch(1.01,x-r,fit,[1.948]);
    lowerPitch(x+r,u-r,fit,[7.544]);
    lowerPitch(u+r,w-2.694,fit,[13.735]);
    hipFront(w-2.718,w,fit);
  }else{
    hipFront(0,2.691,fit);
    lowerPitch(2.688,x-r,fit,[]);
    lowerPitch(x+r,u-r,fit,[6.637]);
    if(u+r<w)lowerPitch(u+r,w,fit,[10.122]);
    B(w-.318,-.068,9.346,w+.039,1.539,12.087,brick);
  }
  for(const k of [x,u])dormer(k,fit);
}
function roof(){
  const [a,b,c,d]=thaiRoof;
  const hip=[southPoint(15.579,-.433),southPoint(18.772,-.428),eastPoint(2.976,-.423),southPoint(15.558,2.961)];
  const centre=v(1553.736,-199.961,12.892);
  for(let j=0;j<4;j++){
    const a=v(...hip[j],12.264),b=v(...hip[(j+1)%4],12.264);
    hipSkin(a,b,centre,slate);
    rod(a,centre,.044,flashing,5);
  }
  const l=southPoint(0,1.147),m=southPoint(15.764,1.202),n=eastPoint(2.669,1.169),q=eastPoint(10.953,1.146);
  roofMembrane([l,m,n,q,d],field,dry,zinc);
  const edge=southPoint(0,1.207);
  span(edge,d,w=>{
    panel(0,w,.018,11.253,field+.085,brick);
    B(-.031,-.087,field-.178,w+.06,.141,field+.237,brick);
    B(-.049,-.115,field+.196,w+.088,.182,field+.311,lead);
  });
  span(q,d,w=>{
    panel(0,w,.01,10.452,field+.047,brick);
    B(-.029,-.036,field-.042,w+.027,.222,field+.169,yellow);
    B(-.066,-.113,field+.137,w+.048,.284,field+.234,lead);
  });
  // Four different stack widths and cap courses. The corner one is
  // square in plan. The paired one against the north party has two flues.
  chimney(1537.017,-191.043,field,.733,.692,.764,brick,1);
  chimney(1544.441,-190.837,field,1.148,.534,1.04,yellow,2);
  chimney(1551.792,-190.911,field,1.284,.639,1.19,brick,2);
  chimney(1551.656,-194.927,field,1.603,.672,.956,brick,3);
  // Hatch and light plenum in the middle, three narrow vents in the
  // southern half. The roof does not have large air handling units here.
  B(1541.318,-195.923,field,1542.531,-194.954,field+.169,lead);
  B(1541.377,-195.889,field+.143,1542.437,-195.052,field+.269,sliver);
  B(1543.643,-196.236,field,1546.072,-195.088,field+.211,zinc);
  B(1543.727,-196.151,field+.191,1545.999,-195.197,field+.339,mortar);
  B(1543.861,-196.051,field+.311,1545.911,-195.272,field+.358,flashing);
  for(const x of [1544.612,1545.181])B(x,-196.192,field+.316,x+.071,-195.129,field+.405,stoneCream);
  for(const [x,y]of [[1543.924,-197.727],[1543.495,-199.12],[1549.341,-199.6],[1540.367,-193.259]])
    exhaust(x,y,field,.107,.297);
}
export function thaiCrown(){
  group('格罗夫纳街口坡屋顶与四座老虎窗 · 496 Yonge slate mansard and corner hip');
  elevation(...thaiSouth,(w,fit)=>crown(w,fit,true));
  elevation(...thaiEast,(w,fit)=>crown(w,fit,false));
  roof();
}
