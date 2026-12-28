// Roof intersections measured separately on the 2015 and 2024 city
// orthos. Flat lantern deck above the stair hall, north transverse pitch,
// long west cross-ridge and twin southern ranges. Heights use 2023 DSM.
import { M, B, v, Z, tri, plate, quad, rod, segment, shift, place } from '../park-east/common.js';
import { zinc, lead, iron, sides, windowUnit, roofFace, tympanum } from '../quad/core/joinery.js';
import { boxSection } from '../quad/core/sport.js';
import { flue, headers, flashing } from '../flues.js';
import { old, red, damson, rubbed, glaze, joint, cut, sand, buff, shadow, wood, oak, copper,
  patina, slate, lining, pane, plaster, sash, room, block, edge, wall84, window84, bond, copperReturn } from './wymilwood-stone.js';

const ridge=new M(0x666368,.46), cap=new M(0x8b8581,.48), cream=new M(0xc2a993,.0212),
  dark=new M(0x484347,.0228), deck=new M(0x91887e,.0213), duct=new M(0x828482,.48);
function line(a,b,r=.073,m=ridge){
  rod(v(...a),v(...b),r,m,8);
}
function seam(a,b,d=.191,m=lead){
  boxSection(v(...a),v(...b),.047,d,m);
}
function ss(a,b,c,d=c,m=slate){
  roofFace(v(...a),v(...b),v(...c),v(...d),m,.273);
}
function capline(f,z,t,l,r,h,at){
  const a=f.at(l,z,.092),b=f.at(r,t,.092);
  boxSection(a,b,.101,.316,sand);
  boxSection(a.add(Z.scale(.077)),b.add(Z.scale(.077)),.048,.339,buff);
  const n=Math.max(1,Math.round(a.sub(b).len()/.709));
  for(let j=0;j<n;j++){
    const p=a.add(b.sub(a).scale((j+.01)/n)),q=a.add(b.sub(a).scale((j+.99)/n));
    boxSection(p.add(Z.scale(h)),q.add(Z.scale(h)),.084,.371,at);
  }
}
// The two stepped brick gables are shoulders on the street elevation.
// Their coping is higher than the slate behind, and the lead-lined valley
// below the smaller gable discharges to its own downpipe.
export function coped(f,z,t,w,l,r,lo,hi,n,d){
  const a=f.width/2-w/2,b=a+w,c=(a+b)/2,w0=lo-.173;

  const hole=[l,r,lo,hi,n,'attic',.648,.793];
  wall84(f,z,w0,[],old,false);
  block(f,-.054,a+.058,w0-.126,w0+.047,.121,sand,-.17);
  block(f,b-.058,f.width+.059,w0-.126,w0+.047,.121,sand,-.17);
  tympanum(f,a,b,w0,t,[hole],old);
  window84(f,hole);
  for(const s of sides){
    const x=s<0?a:b,y=s<0?0:f.width;
    capline(f,w0,t,x,c,.134,cut);
    capline(f,w0,w0,y,x,.125,cut);
    block(f,y-.096,y+.094,z-.437,z+.314,.136,cut,-.232);
    block(f,y-.141,y+.139,z+.156,z+.328,.178,buff,-.173);
    const p=f.at(y,z-.044,0),q=f.at(x,w0,-.184),r=f.at(c,t-.197,-.183);
    const u=f.at(y,z-.039,-d),end=f.at(c,t-.202,-d);
    // Only the shoulder strip of brick sits above the slate at the edge.
    quad(p,u,f.at(y,w0,-d),f.at(y,w0,0),damson);
    quad(f.at(y,w0,0),f.at(y,w0,-d),f.at(x,w0,-d),q,old);
    roofFace(q,f.at(x,w0,-d),end,r,slate,.26);
    rod(q,f.at(x,w0,-d),.059,lead,8);
  }
  const back=shift(f,-d);
  const p=back.at(c,t-.194),e=back.at(a,w0),u=back.at(b,w0);
  tri(p,e,u,old);
  back.panel(0,f.width,z-.34,w0,0,old);
  tri(p,u,e,damson);
  quad(back.at(0,z-.342),back.at(f.width,z-.342),back.at(f.width,w0),back.at(0,w0),old);
  rod(f.at(c,t-.147,-.039),f.at(c,t-.146,-d),.083,ridge,9);
}
function chimney(x,y,l,w,b,t,n,dir=false,m=old){
  const u=dir?w:l,r=dir?l:w;
  const rect=(z,k,d,c)=>B(x-u/2-d,y-r/2-d,z,x+u/2+d,y+r/2+d,k,c);
  rect(b,t,0,m);
  flashing(x,y,b+.061,u*.5,r*.5);
  for(const [d,z,h,a] of [[.051,t-.769,.081,damson],[.092,t-.691,.063,red],[.131,t-.633,.064,rubbed],
    [.072,t-.576,.247,m],[.12,t-.336,.106,damson],[.153,t-.231,.082,old],[.111,t-.139,.101,rubbed],
    [.142,t-.048,.062,lead]])rect(z,z+h,d,a);
  headers(x,y,t-.359,u*.5,r*.5,m,.111);
  for(let j=0;j<n;j++){
    const o=l*((j+.5)/n-.5);
    const a=x+(dir?0:o),b0=y+(dir?o:0);
    B(a-.173,b0-.179,t+.006,a+.174,b0+.178,t+.079,shadow);
    // Faceted clay chimney pots have visible upper and lower bore.
    flue(a,b0,t+.068,.573,.151,{sides:8,material:new M(0xb57c53,.0212),rim:new M(0xd69c65,.0212)});
    for(const s of sides){
      const q=dir?s*(u/2+.039):o,k=dir?o:s*(r/2+.042);
      B(x+q-.047,y+k-.05,t-.73,x+q+.049,y+k+.053,t-.189,glaze);
    }
  }
}
function sideStack(x,y,d,t,north){
  // Outside cheeks rise to a shoulder below the fired-clay pots.
  const g=edge([x-.816,y],[x+.816,y]);
  const f=north?g:edge([x+.816,y],[x-.816,y]);
  const c=f.width*.5;
  for(const s of sides){
    const u=c+s*.488;
    block(f,u-.176,u+.18,.166,.483,.367,sand,-.797);
    f.ledge(u-.146,u+.141,.477,8.243,-.561,.369,old);
    block(f,u-.144,u+.144,8.243,8.581,.418,cut,-.616);
    f.ledge(u-.111,u+.116,8.579,9.913,-.559,.313,red);
    for(let j=0;j<4;j++)f.ledge(u-.104,u+.11,9.881+.24*j,10.133+j*.24,-.45,.29-j*.054,damson);
  }
  f.ledge(.218,1.471,.136,9.271,-.624,.261,old);
  f.ledge(.438,1.159,.136,.438,-.419,.318,sand);
  chimney(x,y+(north?-.038:.047),d,.741,8.43,t,2,false,damson);
  for(const x of [.48,1.158])f.ledge(x-.094,x+.094,8.214,t-.642,-.497,.411,red);
  for(const u of [.369,1.261]){
    block(f,u-.103,u+.102,8.922,9.211,.383,cut);
    block(f,u-.121,u+.126,9.157,9.283,.409,buff);
  }
}
function dormer(f,z,t,angle=false){
  const w=f.width,reach=2.879;
  if(angle){
    const h=(t+z)*.5+.164;
    const hole=[.213,w-.202,z+.198,h-.156,2,'attic',.43,.592];
    wall84(f,z,h,[hole],plaster,false);
    tympanum(f,0,w,h,t,[],plaster);
    for(const s of sides){
      const x=s<0?0:w;
      const a=f.at(x,h,-.028),b=f.at(x,h,-reach),c=f.at(w/2,t,-reach),d=f.at(w/2,t,.143);
      tri(a,f.at(x,z,.002),b,wood);
      roofFace(a,b,c,d,dark,.242);
      boxSection(f.at(x+s*.076,h,.138),d,.112,.174,oak);
      f.ledge(x-.061,x+.063,z,h,-.181,.105,wood);
    }
    f.ledge(.012,w-.011,h-.118,h+.031,-.073,.101,wood);
    return;
  }
  wall84(f,z,t,[[.272,w-.267,z+.199,t-.227,4,'leaded',.68,.522]],wood,false);
  for(const x of [0,w]){
    f.ledge(x-.06,x+.06,z,t,-.071,.099,oak);
    tri(f.at(x,z,-.013),f.at(x,t,-.013),f.at(x,t,-reach),wood);
    for(let j=0;j<9;j++) {
      const u=z+(t-z)*j/9;
      rod(f.at(x,u,-.048),f.at(x,u,-.082-reach*j/9),.017,ebonyTrim,6);
    }
  }
  f.ledge(-.092,w+.092,z-.026,z+.099,-.065,.189,lead);
  f.ledge(-.097,w+.097,t-.103,t+.112,-.15,.197,wood);
  roofFace(f.at(-.192,t+.109,.257),f.at(w+.19,t+.109,.257),f.at(w+.19,t+.383,-reach),f.at(-.192,t+.383,-reach),patina,.398);
  for(let k=0;k<=6;k++){
    const x=-.126+(w+.252)*k/6;
    rod(f.at(x,t+.12,.25),f.at(x,t+.395,-reach),.019,copper,6);
  }
  copperReturn(f,-.186,w+.184,t+.129,.275);
  for(const x of [.643,w-.621])windowUnit(f,x,t-.792,.514,.452,.303);
}
const ebonyTrim=new M(0x372c26,.0218);
function skyFrame(x,y,z,l,w,n){
  // White upstand surrounds each pane. The box under the clear glass is
  // dark, allowing the sloping inner cheeks to reflect light in the stair.
  B(x-l/2,y-w/2,z-.217,x+l/2,y+w/2,z+.128,lead);
  B(x-l/2+.062,y-w/2+.067,z+.121,x+l/2-.06,y+w/2-.066,z+.153,lining);
  for(const s of sides){
    B(x+s*l/2-.041,y-w/2,z+.099,x+s*l/2+.041,y+w/2,z+.479,cap);
    B(x-l/2,y+s*w/2-.041,z+.108,x+l/2,y+s*w/2+.041,z+.468,cap);
  }
  for(let k=0;k<=n;k++){
    const a=x-l/2+l*k/n;
    B(a-.027,y-w/2,z+.351,a+.028,y+w/2,z+.485,lead);
  }
  quad(v(x-l/2,y-w/2,z+.394),v(x+l/2,y-w/2,z+.394),v(x+l/2,y+w/2,z+.438),v(x-l/2,y+w/2,z+.438),pane);
  B(x-l/2-.012,y-.036,z+.386,x+l/2+.012,y+.035,z+.469,zinc);
}
function northRoof(){
  // North pitch stops at the line of the tower. The flat middle deck and
  // skylight remain clear, unlike the pair of intersecting hip solids.
  const west=890.243,east=901.452,s=411.168,y0=419.912,y1=424.161;
  const a=[west,y1,8.843],b=[east,y1,8.843],c=[east,y0,11.437],d=[west,y0,11.437];
  ss(a,b,c,d);line(c,d);line(a,b,.057,lead);
  const u=[893.799,415.395,11.25],k=[893.799,y0,11.437];
  ss([west,415.395,8.804],[west,y0,11.437],k,u,dark);
  const f=edge([890.261,415.288],[890.386,423.67]);
  wall84(f,5.45,8.721,[[5.948,7.478,6.334,7.779,2,'attic',.5,1.178]],damson,false);
  // Brick gable closes the north end facing the dining roof.
  const westEnd=edge([890.261,415.288],[890.386,423.67]);
  tympanum(westEnd,0,8.388,8.706,11.425,[],old);
  for(const p of [[west,415.395,8.804],a])line(p,d,.062,lead);
  B(893.775,s-.029,11.098,east+.034,y0+.024,11.397,deck);
  B(898.097,410.778,11.067,901.613,411.627,11.388,deck);
  B(898.08,409.23,11.082,901.538,411.175,11.228,lead);
  for(const x of [893.755,901.421])B(x-.057,s,11.372,x+.092,y0,11.468,lead);
  for(let j=0;j<8;j++){
    const y=s+.372+1.074*j;
    B(893.833,y,11.391,901.353,y+.026,11.407,cap);
  }
  skyFrame(897.518,418.127,11.417,1.814,1.361,3);
  skyFrame(893.416,410.212,11.472,1.252,1.609,2);
  // Queen's Park slope beneath the hipped dormer.
  ss([904.512,416.83,8.745],[904.483,423.952,8.747],[901.45,423.978,11.429],[901.45,416.826,11.432]);
  ss([905.842,409.013,8.784],[905.814,416.966,8.786],[901.45,416.968,11.438],[901.45,409.022,11.443]);
  const g=edge([904.306,422.311],[904.272,418.41]);
  dormer(g,9.059,10.939);
  for(const y of [417.058,423.898]){
    const s=y<420?-1:1;
    const f=s<0?edge([904.215,y],[901.434,y]):edge([901.434,y],[904.215,y]);
    tri(f.at(0,8.72),f.at(f.width,8.72),f.at(s>0?0:f.width,11.409),damson);
  }
  for(const y of [413.867,417.033]){
    B(904.076,y-.047,7.604,905.19,y+.043,8.831,old);
  }
}
function westRoof(){
  // Kitchen and library ridge. Each courtyard-facing cheek is closed
  // below its edge so the west elevations also work at roof height.
  const h=11.742,t=8.84;
  ss([874.414,409.203,t],[890.358,409.038,t],[890.362,412.781,h],[874.398,412.781,h],dark);
  ss([874.403,416.861,t],[890.387,416.813,t],[890.371,412.781,h],[874.402,412.781,h]);
  line([874.367,412.781,h],[890.404,412.781,h]);
  const n=edge([874.493,416.713],[890.382,416.717]);
  wall84(n,5.529,t,[[4.552,6.347,6.201,7.723,2,'attic',.65,.977],
    [9.221,11.17,6.234,7.755,2,'upper',.658,1.137]],old,false);
  copperReturn(n,0,n.width,t,.153);
  const w=edge([874.405,409.253],[874.49,416.752]);
  wall84(w,5.535,t,[],old,false);
  const hole=[2.994,4.566,9.211,10.42,2,'attic'];
  tympanum(w,0,w.width,t,11.813,[hole],old);window84(w,hole);
  for(const u of [0,w.width]){
    boxSection(w.at(u,t,.083),w.at(3.761,11.846,.083),.135,.221,sand);
  }
  wall84(edge([876.656,409.214],[874.405,409.253]),5.686,t,[],damson,false);
  wall84(edge([890.337,409.164],[887.239,409.208]),5.591,8.86,[],old,false);
  // South-west billiard room rolls through the lower half-timbered
  // gable, the west oriel cap and a low dormer on the adjoining slope.
  for(const [x,u,r,h0,h1] of [[876.41,883.974,879.991,8.839,12.212],[883.974,890.362,887.057,8.824,11.901]]){
    const y=x<880?396.906:396.682;
    ss([x,y,h0],[x,409.681,h0],[r,412.645,h1],[r,y,h1]);
    ss([u,y,h0],[u,409.619,h0],[r,412.645,h1],[r,y,h1],dark);
    line([r,y,h1],[r,412.685,h1]);
    const f=edge([u,y+.072],[x,y+.061]);
    f.panel(0,f.width,8.102,h0,0,damson);
    const c=u-r,q=[c-.735,c+.711,9.193,10.472,2,'attic',.59,.756];
    tympanum(f,0,f.width,h0,h1,[q],old);window84(f,q);
    for(const a of [0,f.width])boxSection(f.at(a,h0,.113),f.at(c,h1+.056,.11),.104,.218,cut);
    if(x>880){
      f.ledge(0,3.276,7.956,8.839,-.104,.026,old);
      B(886.132,396.961,8.674,890.299,398.264,8.882,lining);
    }
  }
  dormer(edge([876.481,399.022],[876.493,400.966]),8.634,10.663,true);
  dormer(edge([884.033,402.588],[884.041,404.738]),9.124,11.738,true);
  dormer(edge([884.555,416.472],[887.892,416.49]),9.067,11.738,true);
  line([883.986,397.151,8.933],[883.993,409.301,8.969],.097,lead);
  // Hipped return between the transverse eaves and the north lantern.
  ss([890.308,409.064,8.876],[893.802,411.168,11.39],[893.804,415.501,11.362],[890.328,416.862,8.856],dark);

  ss([890.331,409.072,8.849],[890.367,412.774,11.739],[890.364,416.817,8.838]);
  line([890.356,409.101,8.951],[893.807,411.148,11.491],.047,lead);
}
function southRoof(){
  const x=890.301,u=898.14,p=894.726;
  ss([x,398.81,8.903],[x,409.086,8.903],[p,409.059,11.442],[p,401.561,11.473]);
  ss([u,398.887,8.886],[u,409.142,8.884],[p,409.058,11.442],[p,401.559,11.473]);
  ss([x,398.81,8.903],[u,398.887,8.886],[p,401.561,11.473]);
  line([p,401.573,11.487],[p,409.021,11.467]);
  for(const a of [[x,398.81,8.903],[u,398.887,8.886]])line(a,[p,401.56,11.487]);
  ss([898.122,398.862,8.924],[901.429,398.919,8.918],[901.433,405.543,11.421],[898.123,405.537,11.418],dark);
  ss([898.131,405.529,11.422],[901.435,405.534,11.421],[901.424,411.212,11.412],[898.133,411.197,11.447]);
  ss([890.336,409.035,8.838],[898.143,409.04,8.84],[898.134,411.193,11.442],[893.789,411.173,11.401]);
  ss([898.118,401.363,8.891],[906.943,401.603,8.905],[906.969,405.454,12.128],[898.108,405.461,12.124]);
  ss([898.114,409.346,8.886],[906.961,409.339,8.884],[906.96,405.456,12.128],[898.115,405.467,12.124]);
  line([898.124,405.466,12.161],[906.747,405.456,12.165]);
  dormer(edge([904.088,401.464],[901.784,401.442]),8.992,11.136,true);
  // Short closures at changes in height over the glass conservatory.
  B(898.108,398.877,8.774,901.358,401.441,8.913,lining);
  B(890.239,397.636,8.699,893.798,398.981,8.873,lead);
  B(893.456,397.507,7.794,898.61,399.159,8.01,wood);
  B(890.287,398.778,8.704,898.216,398.934,8.91,lead);
  // The short valley between the lantern and the Palm Room has a lead
  // kerb. Close both ends of the half-timbered roof above the upper bow.
  B(893.599,397.433,5.081,898.568,397.893,5.244,patina);
  B(898.399,398.721,5.114,901.389,399.018,5.201,patina);
  const h=edge([898.144,409.064],[898.144,401.446]);
  tympanum(h,0,h.width,8.901,12.123,[],damson);
}
export function roof(){
  northRoof();westRoof();southRoof();
  // Stacks read from the 2015 leaf-off roof. Two wide party-wall stacks
  // are corbelled outwards. The library stack has the little blind recess
  // on its west face just below the pots.
  sideStack(902.962,423.797,1.014,14.937,true);
  sideStack(900.937,401.43,.959,15.164,false);
  chimney(901.437,416.411,1.916,.778,10.893,14.897,5,true);
  chimney(891.745,399.109,1.117,.731,8.629,13.451,3,true);
  chimney(885.799,408.161,1.259,.754,10.198,14.237,3);
  chimney(879.124,408.017,1.361,.853,10.148,14.114,3);
  chimney(877.221,415.124,1.226,.812,9.583,13.319,3,true);
  const w=edge([876.806,414.602],[876.806,415.629]);
  w.ledge(.192,.847,12.078,12.846,-.053,.108,cut);
  w.panel(.28,.752,12.17,12.794,.113,joint);
  for(const t of [.371,.647])w.ledge(t-.042,t+.042,12.172,12.813,.11,.157,buff);
}
