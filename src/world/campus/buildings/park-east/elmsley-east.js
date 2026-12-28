// Toronto Preservation Board, attachments 3B–D, 5–7 (2010).
// The separately roofed sun porches at nos. 1 and 3 were both
// included in the two-storey extrusions of the massing survey.
import { M, v, rod, quad, tri, segment, shift, place, letters, metal, pale } from './common.js';
import { hip, dormer, archBand, chimney, arcade, eaves } from './heritage.js';
import { elmsley } from '../../../../simulation/campus/elmsley-stairs.js';
import { ivory, mortar, plum, red, clay, lead, slate, ridge, bronzeWood,
  stoneBand, frieze, course, windowAt, arched, oval, projecting, doorAt, approach, column, mouldings } from './elmsley-joinery.js';

const crimson=new M(0x74302b,.0215);
const terracotta=new M(0x94513c,.0216);
// Dimensional verge boards and individual modillions. Ocular panes
// in the pediments have their own reveals instead of a painted circle.
function verge(f,x,width,z,h,d,mat,returnOffset=0,roof=slate){
  const half=width/2;
  for(const s of [-1,1]){
    const p=f.at(x+s*half,z,.523),q=f.at(x,h,.523);
    const a=f.at(x+s*half+returnOffset,z,-d),b=f.at(x+returnOffset,h,-d);
    const top=s<0?[q,p,a,b]:[p,q,b,a];
    const u=v(0,0,.132);
    quad(...top,lead);
    quad(...top.reverse().map(p=>p.add(u)),roof);
    quad(p,q,q.add(u),p.add(u),mat);
    quad(q,p,p.add(u),q.add(u),mat);
    for(const [j,k,r] of [[.541,.072,.099],[.431,-.045,.074],[.201,-.089,.053]])
      rod(f.at(x+s*half,z+k,j),f.at(x,h+k,j),r,mat,6);
    const n=Math.max(5,Math.round(half/.316));
    for(let i=1;i<=n;i++){
      const t=(i-.5)/n,a=x+s*half*t,b=h+(z-h)*t;
      f.ledge(a-.052,a+.053,b-.253,b-.053,-.016,.386,mat);
    }
  }
  rod(f.at(x,h+.128,.549),f.at(x+returnOffset,h+.128,-d),.091,ridge,7);
}
// Open central wedge flanked by true triangular shoulders.
function pediment(f,x,w,z,h,a,wall,panels){
  const l=x-w/2,r=x+w/2;
  const height=h-(h-z)*(a/(w/2));
  tri(f.at(x-a,z),f.at(l,z),f.at(x-a,height),wall);
  tri(f.at(r,z),f.at(x+a,z),f.at(x+a,height),wall);
  f.wedge(x-a,x+a,height,h,0,wall);
  const middle=shift(f,0,x-a,x+a);
  course(middle,z,height,wall,panels(middle,a));
}
function hippedLight(f,x,z,d){
  const k=shift(f,-.538,x-1.052,x+1.052);
  course(k,z,z+1.431,bronzeWood,[windowAt(k,1.052,1.361,z+.183,z+1.223,2)]);
  for(const a of [0,2.104])k.ledge(a-.066,a+.065,z,z+1.45,-d,.013,bronzeWood);
  place(k.at(1.052,0,-d/2),k.u.scale(-1),()=>hip(0,0,2.462,d+.495,z+1.418,z+2.211,.821,slate));
}
function sunroom(f,h,glass,frame){
  const w=f.width;
  if(w<1.971)return f.panel(0,w,-.079,h,0,plum);
  const n=Math.max(1,Math.round((w-.298)/2.932));
  const bays=[];
  for(let i=0;i<n;i++){
    const x=w*(i+.5)/n;
    bays.push(windowAt(f,x,w/n-.522,1.456,h-.692,glass===3?3:2,true,frame));
  }
  course(f,-.094,h,plum,bays);
  stoneBand(f,1.258);
  frieze(f,0,w,h-.152,.313,frame);
}
function side(f,z,h,wall,grid=false){
  const w=f.width;
  if(w<1.641)return f.panel(0,w,z,h,0,wall);
  const count=Math.max(1,Math.round(w/3.936));
  const bays=(lo,hi,n)=>Array.from({length:count},(_,j)=>windowAt(f,(j+.5)*w/count,
    Math.min(w/count*.514,n===1?1.149:1.619),lo,hi,n,grid));
  const split=grid?3.739:4.715;
  course(f,z,split,wall,bays(grid?1.329:1.744,split-.451,grid?2:1));
  course(f,split,h,wall,bays(split+.667,h-.526,grid?2:1));
  stoneBand(f,grid?.833:1.128,wall);
  stoneBand(f,split,wall);
  eaves(f,h,grid?ivory:bronzeWood,.382);
}
function rossFront(f,z,h){
  const m=elmsley.ross,x=m.station,w=f.width;
  course(f,z,4.872,plum,[
    arched(f,2.704,3.526,1.559,2.628,3),
    doorAt(f,m,2.412),
    arched(f,13.236,3.369,1.563,2.653,3),
  ]);
  course(f,4.872,h,plum,[
    windowAt(f,2.441,1.373,5.637,7.858),
    windowAt(f,4.716,.681,5.968,6.74),
    windowAt(f,x,1.337,5.35,7.542),
    windowAt(f,11.165,.711,5.967,6.768),
    windowAt(f,13.542,1.383,5.463,7.863)
  ]);
  // The black and white front view shows two shallow brick pilasters
  // either side of the chimney, and interrupted eaves at the oriel.
  for(const u of [9.336,9.706,10.022]){
    f.ledge(u-.101,u+.108,5.031,h+.103,-.092,.089,crimson);
    for(const a of [5.131,5.298,7.996])f.ledge(u-.163,u+.158,a,a+.091,-.05,.161,clay);
  }
  for(const u of [4.709,11.158]){
    f.ledge(u-.435,u+.438,5.742,5.863,-.028,.093,mortar);
    f.ledge(u-.495,u+.491,6.76,6.906,-.022,.098,clay);
  }
  stoneBand(shift(f,0,0,x-1.261),1.278);
  stoneBand(shift(f,0,x+1.264,w),1.278);
  stoneBand(f,4.858);
  for(const [a,b] of [[0,4.133],[11.876,w]])frieze(f,a,b,h,.377,bronzeWood);
  for(const [a,b] of [[4.124,5.368],[10.665,11.919]])frieze(f,a,b,h,.528,ivory,5);
  const ped=shift(f,.064);
  pediment(ped,x,8.631,h-.125,13.717,1.348,plum,(g,u)=>[
    projecting(g,u,2.386,h-.029,11.572,.689,ivory,bronzeWood)]);
  verge(ped,x,8.917,h-.208,13.732,5.877,bronzeWood);
  for(const s of [-1,1])for(let i=0;i<5;i++){
    const a=x+s*(1.547+i*.412);
    f.ledge(a-.122,a+.125,h+.118,h+1.98-i*.394,.031,.097,crimson);
  }
  const t=m.top;
  approach(f,m);
  archBand(f,x,t+1.873,1.204,.199,.126,clay);
  mouldings(f,x,5.371,4.091,m.depth+.146,bronzeWood);
  // Canopy slopes back to the façade, independent of the roof above.
  for(const [d,e] of [[.121,1.139],[1.139,2.284]]){
    const a=f.at(x-2.763,4.923-d*.212,d),b=f.at(x+2.763,4.923-d*.212,d);
    const c=f.at(x+2.763,4.923-e*.212,e),r=f.at(x-2.763,4.923-e*.212,e);
    quad(a,b,c,r,slate);quad(r,c,b,a,slate);
  }
  for(const s of [-1,1]){
    const u=x+s*1.957;
    f.ledge(u-.628,u+.623,-.076,t+.57,-.024,m.depth,plum);
    f.ledge(u-.647,u+.651,t+.542,t+.683,-.026,m.depth+.031,mortar);
    for(const k of [-.31,.31])column(f,u+k,m.depth-.117,t+.681,4.091,ivory,.112);
  }
  letters(f,'1',x,4.191,.165,.167,m.depth+.167,pale);
}
export function founders(f,z,h){
  const w=f.width;
  if(f.n.y<-.91)return sunroom(f,5.011,3,ivory);
  // The facade survey merged two nearly collinear parts of each long
  // side. Reinstate the break at y=173.33 before placing the porch.
  if(f.n.x<-.9&&w>20){
    sunroom(segment([1207.85,167.88],[1207.68,173.33]),5.011,2,ivory);
    return founders(segment([1207.68,173.33],[1207.43,189.38]),z,h);
  }
  if(f.n.x>.9&&w>20){
    sunroom(segment([1217.56,173.641],[1217.57,168.07]),5.011,2,ivory);
    return side(segment([1217.48,191.84],[1217.56,173.641]),z,9.133,plum);
  }
  if(f.n.x<-.9&&w>10){
    rossFront(f,z,9.133);
    for(const u of [2.259,w-2.192])hippedLight(f,u,9.193,2.513);
  }else if(f.n.y>.91&&w>5){
    side(f,z,9.133,plum);
    pediment(f,w/2,w,9.076,13.394,.837,plum,(g,x)=>[windowAt(g,x,1.167,9.714,11.568)]);
    verge(f,w/2,w+.351,9.069,13.419,4.123,ivory);
  }else side(f,z,9.133,plum);
}
export function foundersRoof(){
  hip(1212.526,182.532,10.825,18.892,9.113,13.576,4.41,slate);
  hip(1212.606,170.642,10.056,5.918,4.985,5.394,1.514,new M(0xa19c95,.392));
  chimney(1212.344,178.533,9.122,14.036,plum,3,true,'low');
  // The south wall above the low glazed extension was not present as
  // a separate survey segment.
  const f=segment([1217.56,173.641],[1207.68,173.33]);
  course(f,4.922,9.136,plum,[windowAt(f,2.573,1.041,5.968,7.738),windowAt(f,6.394,1.063,5.572,7.859)]);
  eaves(f,9.133,bronzeWood);
}
function chalcraftFront(f,z,h){
  const p=elmsley.chalcraft,x=p.station,w=f.width;
  course(f,z,4.604,red,[
    windowAt(f,1.724,1.024,1.849,3.019),
    arched(f,3.536,1.525,1.834,3.143,1),
    windowAt(f,5.381,1.058,1.847,3.019),
    doorAt(f,p,1.483,bronzeWood)
  ]);
  course(f,4.604,h,red,[
    oval(f,1.303,.414,6.26,1.091,bronzeWood),
    projecting(f,3.597,2.302,4.727,7.779,.678,ivory,bronzeWood),
    windowAt(f,7.725,1.188,5.163,7.252)
  ]);
  for(const a of [1.064,5.371]){
    f.ledge(a-.481,a+.537,3.066,3.213,-.034,.173,plum);
  }
  for(const u of [3.384,3.783])rod(f.at(u,4.191,.086),f.at(u,4.721,.587),.093,bronzeWood,7);
  for(const [a,b] of [[0,2.521],[4.711,w]])frieze(f,a,b,h,.378,ivory);
  stoneBand(shift(f,0,0,x-1.154),1.423,plum);stoneBand(f,4.517,plum);
  f.ledge(.118,6.277,1.381,1.574,-.092,.158,plum);
  for(let i=0;i<21;i++)f.ledge(.251+.274*i,.365+.274*i,1.238,1.441,.028,.119,crimson);
  f.ledge(3.039,4.071,.381,.926,-.025,.051,lead);
  for(let j=0;j<7;j++)f.ledge(3.078+.142*j,3.121+.142*j,.379,.935,.033,.091,metal);
  // The pediment is brick on its lower storey, white shingles above.
  const centre=w/2,ridgeHeight=12.791;
  const half=2.142,baseTop=10.446;
  const k=shift(f,0,centre-half,centre+half);
  course(k,h,baseTop,red,[windowAt(k,.855,1.064,h+.251,baseTop-.142),windowAt(k,3.335,1.062,h+.251,baseTop-.14)]);
  for(const s of [-1,1]){
    const inboard=centre+s*half,outboard=centre+s*(w*.5+.081);
    const a=f.at(inboard,h),b=f.at(outboard,h),c=f.at(inboard,baseTop);
    if(s===1)tri(b,a,c,red);else tri(a,b,c,red);
  }
  pediment(f,centre,4.571,baseTop-.026,ridgeHeight,.513,ivory,(q,u)=>[oval(q,u,.494,11.237,.517,bronzeWood)]);
  frieze(f,centre-2.296,centre+2.303,baseTop,.173,ivory);
  verge(f,centre,w+.416,h-.095,ridgeHeight,18.115,ivory,.613);
  approach(f,p);
  const a=x-1.144,b=x+1.097;
  const front=shift(f,p.depth);
  arcade(front,a,b,-.046,2.336,3.647,plum,red,.274);
  for(const u of [a,b])f.ledge(u-.071,u+.104,.031,3.722,.005,p.depth,plum);
  mouldings(f,x,2.527,3.645,p.depth+.25,bronzeWood);
  for(let i=0;i<7;i++)f.ledge(x-1.176+.367*i,x-1.041+.367*i,3.502,3.685,p.depth-.074,p.depth+.249,ivory);
  letters(f,'3',x,3.671,.147,.167,p.depth+.263,ivory);
}
export function phelan(f,z,h){
  const w=f.width;
  if(f.o.y<208.071||f.at(w,0).y<208.071){
    sunroom(f,4.453,2,ivory);
    return;
  }
  if(f.n.x<-.88&&w>7)chalcraftFront(f,z,7.936);
  else if(f.n.x>.88&&w>7){
    side(f,z,7.936,red);
    pediment(f,w*.5,w+.133,7.891,12.792,1.797,red,(q,u)=>[
      windowAt(q,.891,1.045,8.481,10.196),windowAt(q,2.645,1.027,8.473,10.195)]);
  }else side(f,z,7.936,red);
}
export function phelanRoof(){
  const f=segment([1220.2,208.24],[1208.011,208.14]);
  // Verandah beyond the brick sun porch. Narrow remaining segment
  // of the south return, with three open bays and a shallow metal cap.
  const deck=segment([1224.68,208.16],[1220.2,208.24]);
  deck.ledge(0,deck.width,.062,.437,-.074,1.451,plum);
  deck.ledge(-.027,deck.width+.028,.427,.493,-.103,1.498,mortar);
  for(const x of [.13,1.521,2.934,4.34])column(deck,x,1.274,.493,3.358,bronzeWood,.083);
  mouldings(deck,deck.width/2,deck.width,3.346,1.512,bronzeWood);
  for(const z of [.583,1.319])deck.ledge(.053,4.442,z,z+.058,1.231,1.317,bronzeWood);
  for(let i=0;i<32;i++){
    const x=.176+i*.135;
    deck.ledge(x,x+.031,.612,1.341,1.253,1.295,bronzeWood);
  }
  course(f,4.236,7.939,red,[windowAt(f,2.925,1.208,5.163,7.117),windowAt(f,8.574,1.233,5.019,7.217)]);
  eaves(f,7.947,ivory);
  dormer(shift(f,-.594),7.471,8.219,2.313,1.746,3.24,plum,slate);
  dormer(segment([1207.24,216.722],[1224.735,216.567]),8.498,8.171,2.446,1.841,3.226,red,slate);
  hip(1214.091,205.914,12.847,5.163,4.422,4.907,1.032,revealRoof);
  chimney(1211.511,213.428,8.817,12.922,red,2,false,'low');
  chimney(1220.428,213.377,8.821,12.975,red,2,false,'low');
}
const revealRoof=new M(0x8a6358,.0219);
function dewartFront(f,z,h){
  const w=f.width,p=elmsley.dewart,x=p.station;
  course(f,z,3.823,red,[
    projecting(f,2.189,3.582,.076,3.689,.913,ivory,plum,true,true),
    windowAt(f,5.235,.864,1.418,3.275,1,true),
    windowAt(f,6.423,.867,1.418,3.275,1,true),
    doorAt(f,p,2.055,ivory),
    windowAt(f,12.881,1.734,1.392,3.267,2,true),
    windowAt(f,16.202,1.758,1.38,3.283,2,true)
  ]);
  course(f,3.823,h,red,[
    windowAt(f,2.125,1.673,4.329,6.487,2,true),
    windowAt(f,5.232,.877,4.341,6.472,1,true),
    windowAt(f,6.428,.872,4.341,6.472,1,true),
    projecting(f,9.129,2.934,3.941,6.752,.612,ivory,ivory,false,true),
    windowAt(f,12.879,1.703,4.328,6.481,2,true),
    windowAt(f,16.21,1.795,4.323,6.484,2,true)
  ]);
  for(const u of [1.063,3.162,4.683,6.878,11.722,14.021,15.031,17.361])
    f.ledge(u-.181,u+.191,4.373,6.483,-.022,.078,ivory);
  eaves(f,h,ivory,.492);
  approach(f,p,terracotta);
  // The verandah stops at the short projecting vestibule. The
  // entrance is just west of the centre of the long front.
  const t=p.top,a=x-1.502;
  mouldings(f,x,3.117,3.932,p.depth+.27,ivory);
  mouldings(f,(x+1.507+w)/2,w-x-1.501,3.808,p.depth-.066,ivory);
  f.ledge(x+1.12,w-.043,-.081,t-.081,.028,p.depth-.151,plum);
  f.ledge(x+1.151,w-.042,t-.118,t,-.011,p.depth-.114,mortar);
  for(const u of [a+.103,x+1.339,x+1.818,x+5.054,w-.324])column(f,u,p.depth-.281,t,3.912,ivory,.107);
  f.ledge(a-.18,a+.293,.021,t,-.045,p.depth,red);
  f.ledge(a-.221,a+.343,t-.123,t+.022,-.051,p.depth+.064,mortar);
  for(let j=0;j<7;j++){
    const angle=Math.PI*(j+1)/8;
    rod(f.at(x,t+2.192,-.03),f.at(x+.756*Math.cos(angle),t+2.206+.448*Math.sin(angle),-.036),.014,ivory,5);
  }
  letters(f,'5',x,3.966,.184,.172,p.depth+.292,bronzeWood);
}
export function windle(f,z,h,pts){
  const w=f.width;
  if(f.n.y<-.73&&w>14)dewartFront(f,z,7.1);
  else if(f.n.x<-.8&&w>7){
    course(f,z,3.798,red,[projecting(f,w*.59,3.771,.091,3.61,.99,ivory,red,false,true)]);
    course(f,3.798,7.1,red,[windowAt(f,w*.59,2.014,4.368,6.453,2,true)]);
    eaves(f,7.1,ivory);
    const g=shift(f,-.444,w*.5-1.313,w*.5+1.313);
    course(g,7.054,8.272,red,[windowAt(g,1.313,1.585,7.281,8.112,2,true)]);
    g.wedge(-.099,2.725,8.243,9.062,0,red);
  }else if(w>2.047)side(f,z,7.1,red,true);
  else f.panel(0,w,z,7.106,0,red);
}
export function windleRoof(){
  place(v(1213.861,239.681),v(.84898,-.52787).unit(),()=>{
    hip(0,0,19.226,10.298,7.078,9.882,4.259,slate);
    chimney(-8.317,-.618,7.013,10.139,red,2,true,'low');
    chimney(1.059,.065,7.34,10.491,red,4,true,'low');
  });
  place(v(1224.391,237.632),v(.998,-.065).unit(),()=>{
    hip(0,0,10.811,10.461,7.091,9.603,4.617,slate);
    chimney(4.241,.612,7.013,9.561,red,2,true,'low');
  });
  // Five hips of the projecting stair tower meet independently above
  // the northern return. The old square lantern crossed the east wing.
  const q=[[1214.919,244.342],[1215.419,245.534],[1217.629,246.641],[1219.962,244.887],[1220.73,242.605],[1217.44,241.498]];
  const tip=v(1217.6,244.156,9.716);
  for(let i=0;i<q.length;i++){
    const a=v(...q[i],7.073),b=v(...q[(i+1)%q.length],7.073);
    tri(b,a,tip,slate);rod(a,tip,.058,ridge,6);rod(a,b,.085,ivory,6);
  }
}
