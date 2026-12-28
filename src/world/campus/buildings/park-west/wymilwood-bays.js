// The south Palm Room, the original Queen's Park oriel, and the two
// west-facing rooms of the 1908 addition have different sections. All
// dimensions are measured from the Toronto survey rather than a bay seed.
import { B, M, v, Z, rod, tri, quad, plate, faces, segment, rectangle, shift, group } from '../park-east/common.js';
import { iron, lead, zinc, sides, cutWall, roofFace, windowUnit, tympanum } from '../quad/core/joinery.js';
import { boxSection } from '../quad/core/sport.js';
import { course, wall84, old, damson, red, glaze, joint, shale, cut, buff, pale, shadow,
  wood, oak, ebony, sash, copper, patina, slate, plaster, grille, pane, room, floor, block,
  edge, window84, drip, bond, leader, copperReturn } from './wymilwood-stone.js';

// Open space behind the projecting angles. Keep the rear wall outside
// the splay. Oak panelling, radiator and desk are visible at walking height.
function readingRoom(f,z,t,l,r,d){
  f.ledge(l-.219,r+.219,z-.123,z,-d,-.057,floor);
  f.ledge(l-.201,r+.209,t,t+.081,-d,-.121,plaster);
  f.panel(l-.197,r+.2,z,t,-d,room);
  for(const x of [l-.153,r+.14])f.ledge(x-.107,x+.093,z,t,-d,-.149,old);
  f.ledge(l+.037,r-.038,z,z+.958,-d,-d+.134,wood);
  f.ledge(l+.008,r-.008,z+.909,z+1.029,-d,-d+.173,oak);
  const c=(l+r)*.5;
  f.ledge(c-.888,c+.874,z+.718,z+.804,-1.823,-.933,oak);
  for(const s of sides){
    const x=c+s*.733;
    for(const u of [-1.758,-1.009])f.ledge(x-.039,x+.038,z,z+.754,u,u+.08,wood);
  }
  f.ledge(c-.223,c+.178,z+.227,z+1.044,-1.94,-1.861,wood);
  for(let j=0;j<11;j++){
    const x=l+.283+j*.082;
    f.ledge(x-.023,x+.025,z+.123,z+.676,-.593,-.41,buff);
  }
}
function apron(p,z,t,m){
  for(let j=1;j<p.length;j++)edge(p[j-1],p[j]).panel(0,Math.hypot(...p[j].map((v,k)=>v-p[j-1][k])),z,t,0,m);
  plate(p,t,m);plate(p,z,room,true);
}
function padStone(f,z,u,d){
  block(f,u-.104,u+.107,z-.306,z-.173,d-.028,sandStone,.001);
  block(f,u-.127,u+.129,z-.201,z-.088,d+.012,buff,.007);
  block(f,u-.186,u+.183,z-.101,z-.039,d+.049,cut,.012);
}
const sandStone=new M(0xa29179,.0212);
function bayWall(p,config) {
  const {base,head,cap,lights,shallow,upper,flat,cornice}=config;
  apron(p,config.z??-.128,base,old);
  for(let i=1;i<p.length;i++){
    const f=edge(p[i-1],p[i]),w=f.width;
    window84(f,[.061,w-.064,base,head,lights[i-1],'bay',.738,shallow?.36:.594]);
    if(i===1||i===p.length-1)f.ledge(0,.042,base-.064,head+.063,-.135,.059,cut);
    f.ledge(w-.092,w+.092,base-.107,head+.112,-.163,.081,buff);
    f.ledge(w-.042,w+.042,base-.009,head+.071,.041,.117,pale);
    f.ledge(.014,w-.017,base-.111,base+.049,-.177,.064,cut);
    if(config.z===undefined){
      f.ledge(-.039,w+.043,.084,.42,-.073,.056,shale);
      f.ledge(-.024,w+.027,.421,.482,-.083,.093,sandStone);
    }
    drip(f,-.011,w+.01,base,.109);
    f.ledge(-.03,w+.03,head-.011,head+.117,-.153,.092,cut);
    copperReturn(f,0,w,head+.151,.144);
    if(upper){
      f.panel(0,w,head+.131,upper[0],0,damson);
      window84(f,[.061,w-.064,upper[0],upper[1],lights[i-1],'bay',.654,.516]);
      drip(f,0,w,upper[0],.111);
      f.ledge(w-.093,w+.091,upper[0]-.071,upper[1]+.104,-.128,.084,cut);
      f.panel(0,w,upper[1],cap,0,old);
      f.ledge(-.044,w+.043,upper[1]-.036,upper[1]+.102,-.061,.111,cut);
    }else f.panel(0,w,head+.112,cap,0,old);
    if(!flat){
      const h=upper?upper[1]:head;
      bond(f,0,w,h+.181,h+.34,.029,damson,.105);
      if(cap-h>.589&&cornice?.includes(i))padStone(f,cap-.026,w-.039,.158);
      f.ledge(-.023,w+.026,cap-.187,cap-.072,-.054,.062,damson);
    }
    copperReturn(f,-.028,w+.027,cap,.178);
  }
  for(const t of [head+.123,...(upper?[upper[1]+.109]:[])])plate(p,t,plaster,true);
  plate(p,cap-.031,patina);
  const centre=v(p.reduce((x,a)=>x+a[0],0)/p.length,p.reduce((y,a)=>y+a[1],0)/p.length,cap+.10);
  for(let i=1;i<p.length;i++){
    const u=v(...p[i-1],cap+.014),w=v(...p[i],cap+.014);
    tri(u,w,centre,patina);rod(u,centre,.018,copper,6);
  }
  tri(v(...p.at(-1),cap+.014),v(...p[0],cap+.014),centre,patina);
}
// Left-hand bay under the broad stepped coping. The original survey
// contains five distinct facets rather than a single polygonal glass strip.
export function oriel(){
  const p=[[906.959,408.207],[908.03,407.46],[908.474,406.614],[908.528,405.657],
    [907.912,404.391],[906.8,403.75]];
  bayWall(p,{base:1.077,head:3.652,cap:4.744,lights:[2,1,1,2,2],cornice:[1,3,4]});
  readingRoom(edge(p[0],p.at(-1)),.719,3.636,0,4.452,2.94);
}
// A separate shallow three-sided oriel is visible to the right of the
// doorway in the 1974 photograph. The City outline omits its projection.
export function northOriel(){
  const p=[[904.183,422.694],[905.123,421.424],[905.104,419.071],[904.144,417.958]];
  bayWall(p,{base:1.236,head:3.572,cap:4.394,lights:[2,3,2],shallow:true,cornice:[1,2]});
  readingRoom(edge(p[0],p.at(-1)),.707,3.553,0,4.7,2.914);
  windowUnit(edge(p[1],p[2]),.373,2.921,.637,.428,.326);
}
function kitchenFan(f,z){
  const x=f.width*.5;
  for(const s of sides){
    const u=x+s*.25;
    for(const h of [z-.109,z+.076])f.ledge(u-.084,u+.086,h,h+.027,.034,.207,iron);
  }
  windowUnit(f,x,z-.021,.717,.458,.477);
}
export function billiard(){
  // Two-storey Billiard Room bay with a companion southern bow. The
  // return onto the lane is mitred, and the iron areaway is below the sill.
  const west=[[876.618,397.873],[875.577,398.677],[875.58,400.347],[876.63,401.227]];
  bayWall(west,{base:1.73,head:3.839,cap:8.185,upper:[5.374,7.449],lights:[1,2,1],cornice:[1,2]});
  const wall=edge([876.614,397.864],[876.627,401.232]);
  readingRoom(wall,1.019,3.923,0,3.347,2.323);
  readingRoom(wall,4.886,7.577,0,3.347,2.323);
  wall.panel(0,wall.width,3.949,5.363,0,old);
  wall.panel(0,wall.width,7.576,8.816,0,old);
  const ref=edge(west[1],west[2]);kitchenFan(ref,5.489);
  const south=[[882.33,396.97],[881.96,396.07],[880.829,395.17],[879.386,395.094],
    [878.516,395.51],[877.874,396.24],[877.602,397.011]];
  bayWall(south,{base:1.214,head:3.723,cap:8.277,upper:[5.377,7.654],lights:[1,1,2,1,1,1],cornice:[2,4]});
  const side=edge(south[0],south.at(-1));
  readingRoom(side,.716,3.911,0,4.719,2.037);readingRoom(side,4.603,7.679,0,4.719,2.037);
  side.panel(0,side.width,3.777,5.35,0,old);
  side.panel(0,side.width,7.718,8.987,0,damson);
  wall84(edge([877.602,397.011],[876.56,397.147]),-.14,8.954);
  wall84(edge([876.56,397.147],west[0]),-.14,8.963);
}
function halfRound(){
  // Upper curved bay of the original Palm Room. A broad brick spandrel
  // separates the upper and lower limestone mullions. The apron has a
  // curved bearing. The little gable above is straight, with exposed struts.
  const c=896.079,r=2.771,cy=400.662,t0=-.87,t1=.87,n=22;
  const at=(a,z,d=0)=>v(c-(r+d)*Math.sin(a),cy-(r+d)*Math.cos(a),z);
  const p=(i,z,d=0)=>at(t0+(t1-t0)*i/n,z,d);
  for(let j=0;j<n;j++){
    for(const [z,h,d,m] of [[.141,1.137,0,red],[3.741,4.923,.021,red],[4.924,5.088,.082,cut],[7.519,8.011,0,damson]]){
      quad(p(j+1,z,d),p(j,z,d),p(j,h,d),p(j+1,h,d),m);
    }
    for(const [z,d,m] of [[3.68,.059,lead],[3.756,.08,cut],[5.065,.11,buff],[7.546,.094,cut],[7.619,.108,sandStone]]){
      rod(p(j,z,d),p(j+1,z,d),.043,m,7);
    }
    const q=[v(c,cy,7.991),p(j,7.996),p(j+1,7.996)];
    tri(...q,wood);
    for(const [z,h] of [[1.116,3.681],[5.032,7.564]])
      quad(p(j+1,z,-.076),p(j,z,-.076),p(j,h,-.076),p(j+1,h,-.076),pane);
  }
  for(const a of [t0,-.322,.316,t1]){
    for(const [z,h] of [[1.021,3.743],[5.079,7.611]]){
      rod(at(a,z,.021),at(a,h,.021),.109,buff,9,.089);
      rod(at(a,z+.04,.084),at(a,h-.114,.084),.049,cut,8);
      rod(at(a,z,.037),at(a,z+.175,.037),.158,cut,8,.112);
      rod(at(a,h-.164,.021),at(a,h,.021),.097,buff,9,.141);
    }
  }
  for(const z of [3.02,6.966])for(let j=0;j<n;j++)rod(p(j,z,.031),p(j+1,z,.031),.029,cut,6);
  const wall=edge([898.196,398.911],[893.962,398.911]);
  readingRoom(wall,1.073,3.762,0,4.216,3.417);
  readingRoom(wall,4.893,7.809,0,4.216,3.417);
  const f=edge([898.421,397.742],[893.731,397.742]);
  for(const x of [0,f.width-.113]){
    const plane=edge(x==0?[898.421,398.893]:[893.731,397.742],x==0?[898.421,397.742]:[893.731,398.893]);
    plane.panel(0,plane.width,7.955,8.526,0,plaster);
  }
  f.ledge(-.143,4.82,7.748,7.991,-1.379,.093,wood);
  f.panel(0,f.width,7.993,8.525,0,plaster);
  const lo=8.516,t=10.973,hole=[1.906,2.818,8.717,9.821,1,'attic',.66,.596];
  tympanum(f,0,f.width,lo,t,[hole],plaster);
  window84(f,hole);
  for(const s of sides){
    const u=2.352+s*2.394;
    boxSection(f.at(u,8.42,.117),f.at(2.353,t+.083,.117),.158,.147,oak);
    boxSection(f.at(u,8.512,.088),f.at(2.353,t+.123,.088),.081,.182,wood);
    const a=f.at(u,8.48,.151),b=f.at(u,8.48,-4.101);
    roofFace(a,b,f.at(2.352,t+.134,-4.117),f.at(2.352,t+.134,.147),slate,.244);
    boxSection(f.at(2.351+s*.649,8.537,.069),f.at(2.351+s*1.389,9.383,.069),.114,.126,oak);
    for(const d of [.579,1.173,1.735,2.285]){
      const x=2.347+s*d;
      f.ledge(x-.066,x+.066,7.935,t-(t-lo)*d/2.348,-.197,.116,wood);
    }
  }
  for(const z of [7.929,8.45])f.ledge(-.036,4.73,z,z+.108,-.154,.137,wood);
}
// One-storey solarium wraps around the original bow. The copper roof
// steps clear of the central timbered gable instead of swallowing it.
export function palmRoom(){
  const p=[[901.27,401.43],[901.39,399.59],[902.019,398.559],[902.292,397.382],[902.159,396.17],
    [901.62,394.993],[901.47,393.29],[898.189,393.307],[897.13,392.799],[895.97,392.68],
    [894.119,393.339],[891.098,393.231],[891.112,394.94],[890.525,396.04],[890.339,397.694]];
  const lights=[2,1,1,1,1,2,3,1,1,2,3,2,1,2];
  for(let j=0;j<lights.length;j++){
    const f=edge(p[j],p[j+1]),w=f.width;
    f.panel(0,w,-.14,.951,0,old);
    f.ledge(-.013,w+.011,.107,.397,-.124,.044,shale);
    f.ledge(-.012,w+.013,.654,.837,-.111,.072,damson);
    window84(f,[.071,w-.073,.916,3.974,lights[j],'bay',.794,.355]);
    f.panel(0,w,3.981,5.213,.001,old);
    block(f,-.071,.092,.803,4.072,.174,cut,-.231);
    block(f,w-.073,w+.091,.813,4.073,.168,cut,-.226);
    course(f,-.027,w+.027,4.085,.133);
    bond(f,0,w,4.824,5.044,.025,damson);
    copperReturn(f,-.046,w+.043,5.217,.21);
  }
  plate(p,.76,floor);
  plate(p,4.421,plaster,true);
  const upper=[[901.27,401.43],...p.slice(1,-1),[890.337,397.697],[893.756,397.857],
    [893.754,397.469],[898.439,397.472],[898.448,398.833],[901.27,398.863]];
  plate(upper,5.177,patina);
  for(const [x,a,b] of [[891.443,393.331,397.497],[892.542,393.36,397.551],[893.737,393.335,397.657],
    [894.85,393.113,397.467],[895.963,392.793,397.473],[897.123,392.917,397.474],
    [898.231,393.331,397.464],[899.441,393.34,398.829],[900.58,393.333,398.836],[901.364,393.464,399.337]])
    rod(v(x,a,5.214),v(x,b,5.214),.021,copper,5);
  halfRound();
  for(const [x,u] of [[901.267,898.194],[893.955,890.339]]){
    const f=edge([x,398.915],[u,398.915]);
    wall84(f,.144,8.871,[[.537,f.width-.489,5.683,7.511,2,'upper',.64,1.561]],red,false);
    leader(f,.268,5.29,8.839);
    f.ledge(-.016,f.width+.032,8.75,8.89,-.022,.156,wood);
  }
  wall84(edge([901.27,401.43],[901.27,398.915]),5.147,8.856,[],old,false);
  wall84(edge([890.336,398.915],[890.337,397.694]),-.14,8.961);
  for(const x of [892.837,899.318]){
    B(x-.273,394.749,.747,x+.287,396.298,.858,wood);
    for(let j=0;j<3;j++)B(x-.279,394.795+j*.447,.862,x+.272,395.197+j*.447,.889,oak);
    for(const y of [394.847,396.228])B(x-.197,y,.856,x+.192,y+.071,1.31,wood);
  }
}
