// Service elevations of 84 Queen's Park. The flat dining room, listed
// kitchen wing and entrance on the west lane are separate building phases.
import { M, B, v, Z, quad, tri, rod, shift, plate, letters, emitter, segment } from '../park-east/common.js';
import { cutWall, tympanum, sides, zinc, lead, iron, roofFace, windowUnit } from '../quad/core/joinery.js';
import { boxSection } from '../quad/core/sport.js';
import { old, damson, rubbed, red, glaze, shale, cut, sand, pale, buff, wood, oak, ebony, plaster, milk, sash,
  grille, pane, lamp, patina, copper, slate, clear, room, shadow, bond, block, course, edge, leader,
  copperReturn, wall84, window84 } from './wymilwood-stone.js';

const curb=new M(0x9c9181,.0214),ochre=new M(0xd7a147,.24),garage=new M(0xddd5c7,.25),
  roof=new M(0x726758,.0213),galv=new M(0x94948c,.49), vent=new M(0x524f4a,.37);
function wash(f,l,r,z,d,m){
  for(let j=0;j<3;j++)f.ledge(l-.012*j,r+.012*j,z+j*.057,z+.057*(j+1),-.014,d+j*.033,j===2?m:damson);
}
function loadingDoor(f,l,r,z,h,north){
  const c=(l+r)*.5;
  for(const x of [l,r]){
    block(f,x-.106,x+.103,z,h+.033,.104,sand,-.304);
    f.ledge(x-.054,x+.052,z,h,-.247,-.057,garage);
  }
  block(f,l-.16,r+.154,h,h+.171,.12,cut,-.277);
  f.ledge(l,r,z-.052,z+.036,-.35,.138,curb);
  f.ledge(l+.02,r-.02,z+.015,h-.689,-.19,-.131,garage);
  f.ledge(l+.024,r-.026,z+.016,z+.19,-.164,-.119,galv);
  for(const s of sides){
    const x=c+s*.174;
    block(f,x-.134,x+.133,z+.286,h-.78,-.11,milk,-.175);
  }
  f.panel(l+.043,r-.042,h-.689,h-.046,-.187,pane);
  f.panel(l,r,h-.731,h,-1.473,room);
  for(const t of [h-.679,h-.041])f.ledge(l+.067,r-.071,t,t+.049,-.227,-.099,garage);
  for(const x of [c-.162,c+.162])f.ledge(x-.016,x+.016,h-.717,h,-.207,-.126,sash);
  f.ledge(l+.133,l+.193,z+.82,z+1.054,-.128,-.091,zinc);
  rod(f.at(l+.158,z+.974,-.111),f.at(l+.158,z+.974,.008),.023,iron,7);
  rod(f.at(l+.149,z+.974,.005),f.at(l+.278,z+.974,.005),.018,lead,7);
  if(north){
    const a=f.at(c,h+.356,.196);
    rod(a,a.add(Z.scale(.139)),.141,lead,11,.063);
    rod(a.sub(Z.scale(.056)),a,.097,lamp,9);
    emitter(a,3.816,7.123,0xffddaa,2);
    f.ledge(l-.403,r+.39,z-.15,z,-.038,.731,curb);
    f.ledge(l-.424,r+.411,z-.154,z-.107,-.028,1.045,curb);
  } else {
    const p=f.at(c,h+1.196,1.212),q=f.at(c,h+1.196,-.031);
    tri(f.at(c-.919,h+.211,.973),f.at(c+.919,h+.211,.973),f.at(c,h+1.183,.973),plaster);
    for(const s of sides){
      const x=c+s*.951,a=f.at(x,h+.176,1.22),b=f.at(x,h+.176,-.019);
      roofFace(a,b,q,p,slate,.234);
      boxSection(a,p,.12,.111,wood);boxSection(a,b,.152,.137,ebony);
      boxSection(f.at(x-.165*s,h-.349,.049),f.at(x-.165*s,h+.177,.884),.097,.096,oak);
      f.ledge(x-.165*s-.063,x-.165*s+.063,h+.094,h+.193,-.066,1.015,wood);
    }
  }
}
function kitchen(){
  // South to north along the west lane. The gable sits above the door
  // to the west of the original billiard room, and meets a recessed wall.
  const f=edge([876.63,401.227],[876.642,409.223]);
  const w=f.width,t=5.246;
  const lites=[[.371,1.768,5.51,7.48,2,'plain',.689,1.517],
    [3.338,6.646,1.647,4.133,3,'leaded'],[3.445,6.416,.212,1.092,3,'cellar',.66,1.397]];
  cutWall(f,0,w,-.135,t,[[.601,1.701,.188,2.438],...lites.slice(1)],old);
  cutWall(f,0,2.131,t,8.843,[lites[0]],old);
  for(const q of lites)window84(f,q);
  loadingDoor(f,.601,1.701,.188,2.438,false);
  f.ledge(.481,1.797,.067,.182,-.016,1.781,curb);
  f.ledge(.041,.483,.754,1.318,-.024,.081,cut);
  f.ledge(1.791,2.209,.743,1.311,-.03,.068,cut);
  f.ledge(2.158,w,1.183,1.409,-.028,.056,damson);
  bond(f,2.152,w,4.326,4.522,.034,damson,.119);
  f.ledge(2.093,w+.074,4.932,5.212,-.054,.138,wood);
  const g=shift(f,.099,2.139,w),r=g.width,window=[1.421,4.336,5.708,7.626,4,'drape',.566,1.63];
  wall84(g,5.192,8.26,[window],plaster,false);
  const peak=11.159;
  tympanum(g,0,r,8.251,peak,[],plaster);
  for(const x of [.071,.634,1.286,2.012,2.612,3.257,3.909,4.492,5.073,r-.073]){
    const high=8.214+(peak-8.25)*(1-Math.abs(x-r/2)/(r/2));
    for(const [z,t] of [[5.151,Math.min(high,5.765)],[x>1.307&&x<4.414?7.591:5.726,high]])
      g.ledge(x-.067,x+.074,z,t,-.061,.142,wood);
  }
  for(const z of [5.178,8.119])g.ledge(-.051,r+.046,z,z+.162,-.031,.163,wood);
  g.ledge(1.259,4.473,5.555,5.721,-.048,.142,wood);
  g.ledge(1.269,4.473,7.59,7.761,-.061,.146,wood);
  windowUnit(g,2.36,5.815,.631,.461,.401);
  for(const s of sides){
    const a=g.at(r*(s>0?1:0)+s*.209,8.179,.335),b=g.at(r*.5,11.296,.335);
    boxSection(a,b,.224,.23,wood);
    boxSection(a.add(Z.scale(.128)),b.add(Z.scale(.128)),.069,.287,lead);
    const d=g.n.scale(-6.357);
    roofFace(a,b,b.add(d),a.add(d),slate,.242);
    boxSection(a,a.add(d),.229,.178,oak);
  }
  // Parked cast-iron boot and two dry standpipe caps by the kitchen.
  leader(f,2.198,.469,8.394,.224);
  for(const x of [2.456,2.705]){
    rod(f.at(x,.164,.183),f.at(x,.881,.183),.081,iron,8);
    rod(f.at(x,.8,.178),f.at(x,.896,.376),.078,lead,8);
    rod(f.at(x,.887,.347),f.at(x,.911,.391),.089,glaze,8);
  }
  for(const z of [.472,.929])rod(f.at(2.238,z,.777),f.at(8.071,z,.783),.023,grille,7);
  for(let j=0;j<5;j++)rod(f.at(2.269+j*1.439,.168,.779),f.at(2.269+j*1.439,.955,.779),.024,iron,7);
}
function flatWing(){
  // Two-pair return, recessed foundation grilles and side sash of the
  // twentieth-century addition. Its roof is a full storey below the main eave.
  const directions=[
    [[876.642,409.223],[874.409,409.37],[[.371,1.856,1.698,4.424,2,'leaded']]],
    [[874.409,409.37],[874.49,419.739],[[.578,2.28,.217,1.086,2,'cellar'],[3.173,4.925,.213,1.092,2,'cellar'],
      [.559,2.312,1.689,4.481,2,'leaded'],[3.126,4.941,1.694,4.479,2,'leaded'],
      [5.567,7.546,1.769,4.417,2,'dining'],[7.798,9.718,1.768,4.418,2,'dining']]],
    [[874.49,419.739],[881.312,419.69],[[.443,3.117,1.532,4.263,3,'dining'],[3.626,6.39,1.541,4.268,3,'dining']]],
    [[881.312,419.69],[881.401,423.448],[[.448,3.207,1.375,4.313,3,'leaded']]],
    [[881.401,423.448],[890.386,423.67],[[.479,2.985,1.354,4.394,3,'dining'],
      [3.261,5.719,1.352,4.395,3,'dining'],[5.984,8.478,1.356,4.397,3,'dining']]],
  ];
  for(const [j,[a,b,holes]] of directions.entries()){
    const f=edge(a,b),w=f.width,t=j<2?5.928:5.746;
    wall84(f,-.128,t,holes,damson);
    wash(f,0,w,4.806,.068,cut);
    bond(f,0,w,4.993,5.223,.04,rubbed,.102);
    f.ledge(-.032,w+.034,t-.25,t-.081,-.061,.077,old);
    course(f,-.03,w+.031,t,.105);
    if(j===1||j===4) {
      for(const u of [2.681,w-.294])leader(f,u,.394,t-.051,.196);
    }
  }
  const p=[[874.409,409.37],[874.49,419.739],[881.312,419.69],[881.401,423.448],[890.389,423.67],
    [890.274,416.962],[882.054,416.874],[882.041,409.349],[876.642,409.223]];
  plate(p,5.569,roof);
  for(let j=0;j<p.length;j++){
    const a=p[j],b=p[(j+1)%p.length],f=edge(a,b),h=j<2?5.928:5.746;
    f.ledge(0,f.width,5.481,h,-.239,0,damson);
    f.ledge(-.028,f.width+.035,h-.029,h+.051,-.317,.039,lead);
  }
  for(let j=0;j<7;j++){
    const x=874.69+j*1.047;
    B(x,409.591,5.566,x+.026,419.526,5.588,vent);
  }
  for(let j=0;j<8;j++){
    const x=881.687+j*1.053;
    B(x,417.074,5.565,x+.024,423.317,5.59,vent);
  }
  // Exhausts in the shallow well are visible in both leaf-off orthos.
  B(881.96,417.663,5.564,884.613,421.79,5.764,lead);
  B(882.117,417.795,5.754,884.527,421.627,6.371,galv);
  for(let i=0;i<9;i++)B(882.234+i*.249,417.982,6.366,882.334+i*.249,419.096,6.395,lead);
  for(const y of [419.822,420.978]){
    const x=883.264;
    rod(v(x,y,6.34),v(x,y,6.489),.51,vent,13);
    rod(v(x,y,6.488),v(x,y,6.55),.177,galv,10);
    for(let k=0;k<6;k++){
      const a=k*Math.PI/6;
      boxSection(v(x-.458*Math.cos(a),y-.458*Math.sin(a),6.532),v(x+.458*Math.cos(a),y+.458*Math.sin(a),6.532),.014,.018,zinc);
    }
  }
  B(884.381,420.075,5.638,889.798,420.987,6.138,galv);
  B(888.904,418.607,5.724,889.839,420.71,6.12,galv);
  for(let j=0;j<6;j++)B(884.626+j*.865,420.047,5.629,884.664+j*.865,421.035,6.179,zinc);
  for(const [x,y] of [[878.49,415.744],[885.36,418.254],[888.861,422.48]]){
    B(x-.261,y-.264,5.531,x+.262,y+.268,5.643,lead);
    rod(v(x,y,5.619),v(x,y,5.958),.199,zinc,9);
    rod(v(x,y,5.954),v(x,y,6.131),.288,galv,11,.194);
  }
}
function northDoor(){
  const f=edge([890.386,423.67],[904.185,423.86]);
  const openings=[[.826,1.867,1.334,3.123,1,'plain'],[4.125,5.137,1.354,3.153,1,'plain'],
    [6.223,7.262,1.396,3.204,1,'drape'],[6.616,9.077,4.992,7.964,3,'leaded',.63,1.4],
    [10.044,10.95,.384,1.173,1,'cellar']];
  cutWall(f,0,f.width,-.141,8.783,[...openings,[8.012,9.106,.459,2.788]],old);
  f.ledge(0,7.786,.053,.665,-.077,.078,sand);
  f.ledge(9.205,f.width,.074,.346,-.064,.076,cut);
  for(const hole of openings)window84(f,hole);
  loadingDoor(f,8.012,9.106,.459,2.788,true);
  const returnBay=shift(f,.338,6.489,9.192);
  for(const u of [6.379,9.232]){
    f.ledge(u-.11,u+.103,4.254,8.255,-.107,.414,damson);
    block(f,u-.171,u+.161,4.118,4.322,.488,sand);
  }
  block(f,5.849,9.701,3.919,4.205,.396,sand);
  for(const z of [4.19,4.344,4.527,4.694])block(returnBay,-.143,2.866,z,z+.166,.148,buff,-.362);
  f.ledge(6.237,9.311,8.054,8.247,-.062,.562,wood);
  copperReturn(f,6.174,9.372,8.313,.733);
  for(const u of [2.076,5.768,11.247])leader(f,u,.437,8.666);
  for(const u of [2.824,9.657]){
    f.ledge(u-.091,u+.105,.277,3.933,-.023,.124,damson);
    block(f,u-.187,u+.19,.258,.679,.226,sand);
    block(f,u-.142,u+.159,3.711,3.981,.181,buff);
  }
  wash(f,0,6.192,7.959,.048,sand);
  copperReturn(f,0,f.width,8.787,.343);
  // Conduit, meter and an outdoor condensing unit next to the real vent.
  windowUnit(f,10.547,.21,.716,.43,.461);
  for(const u of [10.227,10.256])rod(f.at(u,.647,.153),f.at(u,2.937,.156),.012,iron,5);
  f.ledge(9.452,9.73,.959,1.422,.052,.208,zinc);
  f.ledge(9.486,9.703,.987,1.398,.206,.226,lead);
}
function southReturn(){
  const a=edge([890.337,397.694],[886.281,397.86]);
  wall84(a,-.132,8.609,[[.612,3.511,1.419,3.822,3,'desk'],[.811,3.256,5.406,7.514,2,'upper']]);
  leader(a,.239,.373,8.586);
  wall84(edge([886.281,397.86],[886.27,396.81]),-.132,8.748);
  const f=edge([886.27,396.81],[882.33,396.97]);
  wall84(f,-.138,8.876,[[.465,3.451,1.397,3.895,3,'drape'],[.71,3.127,5.472,7.639,2,'upper']]);
  course(f,0,f.width,4.627,.118);
  copperReturn(f,0,f.width,8.88,.209);
}
export function service(){
  kitchen();flatWing();northDoor();southReturn();
}
