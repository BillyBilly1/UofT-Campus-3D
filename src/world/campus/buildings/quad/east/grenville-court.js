// The low projection at the NW corner, high recess beside 470, and
// position of the west cook line are surveyed. The service doors, meters
// and louvers under the trees are inferred. Keep the delivery path clear.
import { B,M,v,rod,quad,span,grille,group,lead,ash,zinc,cream,iron,bronze } from '../../axis-north/fabric.js';
import { steelDoor,services,rainPipe } from './st-luke-craft.js';
import { seam,arm,rear,utility,dockHeight } from './grenville-site.js';
const buff=new M(0x996e57,.0231),back=new M(0x765c4c,.0231),cast=new M(0x837965,.0214);
const block=new M(0x8c8376,.0214),hood=new M(0x645851,.417),linen=new M(0xb2aa93,.414);
const kitchen=new M(0x7b675f,.431),red=new M(0x8c4433,.433),sill=new M(0x615851,.0216);
function serviceWall(l,r,h,m,cap=ash){
  B(l,.001,-.117,r,.234,h-.326,m);
  B(l,-.036,.083,r,.057,.437,sill);
  B(l,-.034,h-.431,r,.227,h-.066,m);
  B(l,-.091,h-.098,r,.291,h,cap);
}
function lightwell(l,r,z,t){
  B(l-.081,-.076,z-.092,r+.088,.033,t+.131,cast);
  B(l,-.108,z,r,.037,t,lead);
  grille(l+.057,r-.056,-.124,z+.055,t-.044,zinc);
  B(l-.095,-.193,z-.081,r+.098,.041,z+.013,sill);
}
function airLine(x,r,z,start){
  rod(v(x,-.18,start),v(x,-.18,z),.036,bronze,6);
  rod(v(x,-.18,z),v(r,-.18,z),.039,bronze,6);
  rod(v(r,-.18,z),v(r,.053,z),.044,ash,7);
  for(const u of [x+.161,r-.162])B(u-.032,-.212,z-.071,u+.031,.026,z+.063,lead);
}
function coveredExit(x,w,z){
  B(x-w*.66,-.729,z,x+w*.66,.046,z+.104,hood);
  B(x-w*.67,-.743,z+.058,x+w*.67,-.69,z+.147,ash);
  for(const u of [x-w*.576,x+w*.576]){
    rod(v(u,-.651,z+.095),v(u,-.023,z+.547),.019,ash,6);
    B(u-.054,-.053,z+.454,u+.052,.051,z+.621,iron);
  }
}
function delivery(){
  for(let j=1;j<seam.length;j++)
    span(seam[j-1],seam[j],w=>serviceWall(0,w,j===seam.length-1?3.564:5.037,back));
  span(arm[0],arm[1],w=>{
    serviceWall(0,w,3.564,block);
    // Small delivery shutter below the lower membrane.
    B(.293,-.086,.179,3.201,.046,2.966,lead);
    for(let j=0;j<24;j++){
      const z=.197+j*.104;
      B(.378,-.123,z,3.117,-.076,z+.098,linen);
    }
    B(.261,-.271,2.728,3.247,.052,3.076,ash);
    for(const x of [.345,3.153]){
      B(x-.051,-.159,.161,x+.051,.041,2.787,zinc);
      B(x-.075,-.222,.271,x+.069,-.144,.883,iron);
    }
    steelDoor(4.118,1.034,2.399,.224,hood,true);
    rainPipe(4.945,.266,3.479);
  });
  span(arm[1],arm[2],w=>{
    serviceWall(0,4.342,3.564,block);
    serviceWall(4.342,w,5.037,buff);
    lightwell(.829,2.984,1.875,2.679);
    services(3.529,1.617);
    B(4.211,-.091,.141,4.495,.141,3.512,cast);
    steelDoor(5.738,1.172,2.466,.209,kitchen);
    coveredExit(5.738,1.268,2.913);
    lightwell(6.958,7.972,2.267,2.875);
    airLine(4.746,7.291,3.642,.206);
  });
}
function yards(){
  span(rear[0],rear[1],w=>{
    serviceWall(0,6.619,4.846,buff);
    serviceWall(6.619,13.275,4.846,back);
    serviceWall(13.275,w,4.846,buff);
    // The three rear walls share masonry piers and have separate hoods.
    for(const x of [6.619,13.275,w-.155]){
      B(x-.173,-.096,.172,x+.159,.034,4.781,cast);
      B(x-.181,-.147,.631,x+.171,.038,.746,sill);
      B(x-.18,-.187,4.514,x+.175,.148,4.644,sill);
    }
    steelDoor(1.54,1.114,2.426,.214,red);
    lightwell(2.832,3.907,1.956,2.926);
    B(2.743,-.28,2.983,3.984,.044,3.388,hood);
    B(2.925,-.239,3.379,3.728,.026,4.554,ash);
    for(const z of [3.669,4.259])B(2.914,-.26,z,3.742,.05,z+.057,zinc);
    B(2.931,-.238,4.502,3.734,.657,4.716,zinc);
    services(4.614,1.362);
    airLine(5.944,5.315,3.216,.198);
    rainPipe(6.301,.219,4.532);
    coveredExit(8.615,1.439,2.951);
    steelDoor(8.615,1.173,2.436,.232,hood,true);
    services(9.752,1.58,.381);
    B(10.482,-.061,1.881,12.644,.089,3.287,cast);
    for(const x of [10.619,11.648])lightwell(x,x+.85,2.125,2.996);
    airLine(10.231,12.992,3.602,.213);
    rainPipe(13.626,.197,4.538);
    lightwell(14.047,15.192,1.638,2.831);
    services(15.783,1.422,.446);
    steelDoor(17.428,1.212,2.558,.21,ash);
    coveredExit(17.428,1.394,3.015);
    B(13.828,-.11,3.719,16.171,.053,3.802,sill);
    B(14.117,-.093,3.813,15.861,.071,4.347,hood);
    grille(14.205,15.769,-.129,3.89,4.266,ash);
  });
}
function corner(){
  span(rear[1],rear[2],w=>{
    serviceWall(0,w,5.059,kitchen);
    lightwell(.246,1.538,1.644,2.427);
  });
  span(rear[2],rear[3],w=>{
    serviceWall(0,w,5.068,back,hood);
    B(.033,-.062,.192,w-.035,.019,.834,block);
    B(0,-.079,3.571,w,.071,4.879,kitchen);
    for(let j=0;j<9;j++){
      const x=.473+1.125*j;
      B(x,-.098,3.646,x+.033,-.066,4.811,hood);
    }
    // Two-leaf service entrance underneath the south bank of fans.
    steelDoor(2.411,1.04,2.541,.223,hood);
    steelDoor(3.542,1.067,2.541,.223,hood,true);
    coveredExit(2.975,2.188,2.906);
    rainPipe(.395,.245,4.995,-.149,.009,hood);
    airLine(4.577,6.544,3.391,.231);
    services(5.133,1.436,.496);
    lightwell(6.137,8.311,1.543,2.736);
    B(6.041,-.313,2.836,8.427,.015,3.139,ash);
    services(8.896,1.764);
    rainPipe(w-.288,.266,4.964,-.133,.009,hood);
  });
  for(let j=1;j<utility.length;j++)span(utility[j-1],utility[j],w=>{
    serviceWall(0,w,5.061,back,hood);
    B(0,-.032,3.122,w,.131,5.009,kitchen);
    if(j===1)services(.538,1.408,.469);
    else lightwell(.273,w-.323,2.002,2.797);
  });
}
function dock(){
  const asphalt=new M(0x655e59,.0219),sawcut=new M(0x524b47,.0219);
  const patch=(x,y,u,t,h,m)=>{
    const p=(a,b)=>v(a,b,dockHeight(a)+h);
    quad(p(x,y),p(u,y),p(u,t),p(x,t),m);
  };
  patch(1519.7,-293.737,1525.633,-274.607,.005,asphalt);
  patch(1524.139,-293.731,1525.594,-274.653,.012,block);
  patch(1519.7,-276.199,1524.128,-274.627,.01,block);
  patch(1523.849,-293.658,1524.143,-276.197,.009,sawcut);
  for(const y of [-291.501,-288.355,-285.111,-281.792,-278.461,-276.222])
    patch(1524.148,y-.021,1525.531,y+.023,.017,sawcut);
  patch(1522.934,-279.743,1523.676,-279.107,.018,sill);
  for(let i=0;i<9;i++){
    const x=1523.001+.071*i;
    patch(x,-279.684,x+.046,-279.172,.027,iron);
  }
}
export function grenvilleCourt(){
  group('格伦维尔街西卸货场 · Grenville kitchen court');
  delivery();
  yards();
  corner();
  dock();
}
