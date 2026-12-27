// Central YMCA. The horizontal survey sections do not follow the five
// functional volumes of the 1984 building. Toronto Society of Architects,
// drawing 7 locates the double gym, rotunda, and barrel-vaulted pool.
import { faceBrick, stripStone } from '../../../../../engine/materials/masonry.js';
import {
  M,B,X,Y,Z,v,rod,face,quad,tri,panel,place,span,plate,group,rect,glazing,door,grille,emitter,
  iron,cream,ash,lead,lamp,charcoal,brass,zinc,oak,stone,
} from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { terraceGarden } from '../../yonge-returns/institutes.js';
import { elevation,elevations,roomLight,levels,sash,coping,housing,cooler,exhaust,study,silver } from './assembly.js';
import { studio } from './suites.js';
import { communityEntrance } from './ymca-gate.js';
import { ymcaApron } from '../../../../../simulation/campus/quad-east.js';

const brick=new M(0xb5623e,faceBrick),apricot=new M(0xd49769,stripStone),lintel=new M(0xd8a677,.0216);
const darker=new M(0x924a2f,faceBrick),mortar=new M(0xe2b586,.0216),warm=new M(0xc47750,faceBrick);
const apron=new M(0xafa18c,.0216),school=new M(0x347877,.389),shade=new M(0x546e69,.37948);
const teal=new M(0x8ab9ad,-7),aluminium=new M(0x9da6a9,.404),film=new M(0xbcc9ce,-8);
const membrane=new M(0xaea297,.0214),louvres=new M(0x686d6b,.398),ice=new M(0xc0dad5,-8.365);
const square={frame:sash([],zinc),back:shade,glass:teal,trim:darker,set:.181,depth:1.771};
const gym={...square,frame:sash([.25,.5,.75],iron,[.407,.653]),back:study,set:.224,depth:2.467};
const halls={...square,frame:sash([.5],school,[.661],[0,.022,.661]),contents:studio,set:.193};
const {x:cx,y:front}=ymcaApron;
const west=1420.179,east=1463.983,south=-201.546,north=-154.33;
// Continuous narrow and broad limestone bands, also wrapped around the
// cylindrical stair. The upper coping and the window heads are separate.
function bands(w,h=15.38,start=0,y=0,bays=[]){
  if(start<=.18)B(-.012,y-.049,-.386,w+.013,y+.266,.587,apron);
  for (const z of [1.17,2.368,3.565,5.691,6.891,8.09,10.421,11.626,12.821]) {
    if(z<start||z>h-.163)continue;
    let l=-.009;
    for(const [a,b,list] of bays) {
      if(!list.some(([bottom,top])=>z+.048>bottom&&z<top))continue;
      panel(l,a,y-.006,z,z+.048,mortar);
      l=b;
    }
    panel(l,w+.009,y-.006,z,z+.048,mortar);
  }
  for (const z of [4.39,8.929,13.448]){
    if(z<start||z>h-.234)continue;
    B(-.011,y-.039,z,w+.016,y+.056,Math.min(z+.48,h),apricot);
    panel(-.014,w+.012,y-.043,z+.228,z+.254,mortar);
    panel(-.011,w+.011,y-.042,z+.466,z+.489,mortar);
  }
  B(-.038,y-.052,h-.113,w+.036,y+.143,h+.016,aluminium);
}
function openingField(fit,w,h,bays,lo=.571,m=brick){
  // Group openings by horizontal extent to keep lintels and interior glass
  // in separate surfaces and preserve the deep reveals around the openings.
  let l=0;
  for(const [a,b,list]of bays) {
    panel(l,a,0,lo,h,m);
    let z=lo;
    for(const [bot,top,spec]of list) {
      panel(a,b,0,z,bot,m);
      roomLight(fit,a,b,bot,top,spec);
      B(a-.046,-.057,bot-.076,b+.043,.177,bot,lintel);
      B(a-.031,-.041,top,b+.032,.211,top+.063,aluminium);
      z=top;
    }
    panel(a,b,0,z,h,m);
    l=b;
  }
  panel(l,w,0,lo,h,m);
  bands(w,h,lo>.61?lo:0,0,bays);
}
const recessed=[ [1.867,3.447,square],[6.194,7.879,square],[10.675,12.319,square] ];
function southWing(){
  // Three rows of square blue-green inset panes continue behind the station.
  const a=cx+4.395,b=1493.105;
  elevation([a,front],[b,front],(w,fit)=>{
    openingField(fit,w,15.38,[[5.67,7.26,recessed],[8.834,10.394,recessed]]);
    B(.182,-.126,1.753,.823,.011,1.919,zinc);
    for(const z of [1.798,1.839])panel(.224,.738,-.137,z,z+.017,cream);
    B(.091,-.174,3.306,.935,.039,3.411,iron);
    B(.173,-.201,3.275,.841,-.017,3.362,lamp);
  });
  elevation([b,front],[1493.087,-183.734],(w,fit)=>openingField(fit,w,15.38,[[1.798,3.417,recessed]]));
  span([1463.87,-186.691],[1468.72,-186.691],w=>{
    panel(0,w,0,.142,15.387,brick);
    bands(w,15.381);
  });
  span([1468.898,front],[cx-4.228,front],w=>{
    panel(0,w,0,4.391,15.387,brick);
    panel(0,1.958,0,.171,4.43,brick);
    bands(w,15.381,4.387);
  });
  B(1463.819,front,.031,1464.069,-186.65,15.389,brick);
  // Close the narrow returns between the curtain wall and the main volume.
  B(cx-4.449,front+.011,4.098,cx-3.92,front+.274,15.369,brick);
  B(cx+3.91,front+.011,4.093,cx+4.397,front+.274,15.369,brick);
  B(cx-4.432,front-.028,14.431,cx+4.385,front+.417,15.384,apricot);
  B(cx-4.449,front-.086,15.301,cx+4.471,front+.448,15.398,aluminium);
  B(cx-7.26,front+.005,4.333,cx+4.412,front+.287,4.622,brick);
  // The circular stair turret is south west of the larger central drum.
  const x=1468.072,y=-185.474,h=17.601,r=4.724;
  const ring=Array.from({length:56},(_,i)=>{
    const t=i*Math.PI/28;
    return [x+r*Math.cos(t),y+r*Math.sin(t)];
  });
  elevations(ring,(w,i)=>{
    const low=i>=26?-.113:15.187;
    panel(0,w,0,low,h,brick);
    bands(w,h,low);
    B(-.011,-.056,16.817,w+.008,.055,17.561,apricot);
    for(const z of [17.136,17.412])panel(-.012,w+.011,-.062,z,z+.028,mortar);
  });
  coping(ring,h,apricot,membrane,.127);
  for(const d of [-.226,.229]){
    const a=v(x-2.698+d,y-3.024,h+.036),b=v(x+2.694+d,y+3.027,h+.036);
    rod(a,b,.089,zinc,6);
    rod(a.add(Z.scale(.256)),b.add(Z.scale(.257)),.034,aluminium,5);
    for(let k=0;k<=5;k++){
      const p=a.add(b.sub(a).scale(k/5));
      rod(p,p.add(Z.scale(.277)),.028,iron,5);
    }
  }
  communityEntrance();
}
function linkRoof(a,b,x0,x1,h,spanCount){
  // Long glazed roofs follow the broad stairs. The ridge projects above
  // the roof and the open light-well has its own rails and framing below.
  const d=x1-x0,mid=(x0+x1)/2;
  span(a,b,w=>{
    const pitch=Math.min(.871,d*.217),centre=v(0,mid,h+pitch);
    B(0,x0,h-.189,w,x1,h-.041,louvres);
    for(const t of [x0,x1]){
      B(0,t-.096,h-.092,w,t+.097,h+.132,apricot);
      face(v(0,t,h+.143),X.scale(w),v(0,mid-t,pitch-.143),film);
      B(0,t-.05,h+.125,w,t+.055,h+.197,silver);
      for(let j=0;j<=spanCount;j++){
        const u=w*j/spanCount;
        rod(v(u,t,h+.146),v(u,mid,h+pitch),.056,silver,5);
      }
    }
    rod(centre,centre.add(X.scale(w)),.084,aluminium,7);
    for(const x of [0,w])tri(v(x,x0,h+.136),v(x,x1,h+.136),v(x,mid,h+pitch),ice);
  });
}
function westGym(){
  const z=15.38;
  elevation([west,south],[east,south],(w,fit)=>{
    const bays=[];
    for(let j=0;j<4;j++){
      const l=2.42+j*8.791;
      bays.push([l,l+1.469,[[2.541,3.84,square],[6.116,7.817,square],[10.521,12.014,square]]]);
      bays.push([l+2.531,l+6.767,[[10.527,12.017,gym]]]);
    }
    openingField(fit,w,z,bays);
    B(36.784,-.116,.548,43.041,.264,3.389,darker);
    for(const x of [37.113,39.923])grille(x,x+2.471,-.211,.763,3.149,iron);
    B(36.847,-.306,3.346,43.087,.214,3.472,lintel);
    label('YMCA',40.246,-.068,6.277,3.281,1.286,cream);
    rod(v(41.063,-.123,.383),v(41.063,-.123,3.019),.102,zinc,7);
  });
  elevation([east,south],[east,front],(w,fit)=>{
    openingField(fit,w,z,[[1.187,2.766,[[2.203,3.737,square]]],[3.617,5.226,[[2.203,3.737,square]]]]);
    // Powder-coated rail mounts for the large variable exhibition banner.
    const outside=1.763,inside=9.758;
    for(const h of [5.972,14.767])B(outside,-.147,h,inside,.012,h+.062,silver);
    for(const x of [outside,inside])B(x-.037,-.138,5.977,x+.041,.016,14.794,ink);
    panel(outside,inside,-.132,6.019,14.76,new M(0x804d42,.328));
    for(const j of [0,1,2,3]){
      const a=outside+.467+1.669*j;
      quad(v(a,-.143,6.418),v(a+.982,-.143,6.418),v(a+2.104,-.143,14.382),v(a+1.347,-.143,14.382),[warm,darker,brick,warm][j]);
    }
    label('BELONG',5.627,-.159,9.436,6.338,1.069,white,.148);
  });
  // City park gallery 2164/2 looks west along the path with the narrow
  // rustication running uninterrupted over the gymnasium's lower wall.
  const rearBays=[];
  for(let j=0;j<6;j++){
    const u=4.193+j*6.032;
    rearBays.push([u,u+1.217,[[11.623,12.198,square]]]);
    rearBays.push([u+1.763,u+5.469,[[11.623,12.198,gym]]]);
  }
  elevation([east,north],[west,north],(w,fit)=>{
    openingField(fit,w,z,rearBays);
    for(const x of [5.767,17.764]){
      B(x-.089,-.137,.311,x+.116,.078,3.117,darker);
      B(x-.071,-.237,2.607,x+.073,-.099,2.876,lamp);
    }
    for(const [a,b]of [[.649,3.443]]){
      B(a,-.083,.186,b,.02,2.696,louvres);
      for(const t of [.064,.517])B(a+(b-a)*t,-.101,.277,a+(b-a)*(t+.417),-.014,2.55,school);
      B(a-.217,-.673,2.726,b+.231,.082,2.846,aluminium);
      B(a+.817,-.153,1.227,b-.791,-.097,1.358,silver);
    }
  });
  elevation([west,north],[west,south],(w,fit)=>{
    const bays=[];
    for(let j=0;j<7;j++){
      const l=1.973+j*4.897;
      bays.push([l,l+1.467,[[1.461,3.672,square],[6.017,7.997,square],[11.842,12.387,square]]]);
      bays.push([l+1.934,l+3.712,[[11.842,12.387,halls]]]);
    }
    openingField(fit,w,z,bays);
    grille(w-7.121,w-.792,-.221,1.478,3.793,louvres);
    for(const x of [1.059,w-7.766,w-.351]){
      rod(v(x,-.12,.137),v(x,-.121,z),.068,zinc,8);
      for(const y of [1.064,4.931,9.566,13.997])B(x-.144,-.194,y,x+.147,.026,y+.088,iron);
    }
  });
  const roof=rect(west,south,east,north);
  coping(roof,z,apricot,membrane,.35);
  // Modelled garden retained at its full resolution. It is on the west
  // gym roof, long axis E/W, not on T139483 over the pool. The raised wood
  // deck is to the east on the 2025 orthophoto.
  place(v(1460.932,-180.55,z),Y,terraceGarden);
  linkRoof([1420.914,-185.033],[1463.581,-185.033],0,3.984,z,29);
  // Southwest mechanical deck. Duct branches meet the wide intake and all
  // three units are independent of the garden parapet.
  B(1424.51,-194.41,z,1432.443,-185.019,z+.46,apron);
  housing(rect(1425.382,-188.347,1430.694,-185.421),z+.447,z+2.081,aluminium,[0,1]);
  cooler(1429.456,-192.138,z+.471,2.397,2.618,1.644,1);
  B(1426.322,-192.839,z+.474,1427.538,-187.891,z+1.381,silver);
  B(1426.421,-193.277,z+.471,1430.652,-192.263,z+1.374,silver);
  B(1435.163,-193.819,z,1456.739,-184.719,z+.124,lead);
  housing(rect(1436.142,-193.532,1439.332,-185.11),z+.117,z+2.028,silver,[0,1,2]);
  B(1440.141,-193.563,z+.126,1448.883,-185.066,z+.496,louvres);
  for(const [a,b]of [[1440.31,1448.627],[1452.543,1455.892]]){
    for(const y of [-193.379,-185.142])B(a,y-.071,z+.33,b,y+.066,z+1.144,zinc);
    for(let x=a;x<b+.01;x+=1.397)B(x-.048,-193.421,z+.466,x+.051,-185.099,z+.548,aluminium);
  }
  cooler(1450.089,-188.452,z+.16,1.826,3.949,1.643,3);
  B(1450.219,-194.969,z+.041,1451.943,-188.233,z+1.282,silver);
  for(const y of [-194.473,-193.397,-192.217,-190.964,-189.737])B(1450.141,y,z+1.269,1452.034,y+.095,z+1.345,zinc);
  exhaust(1448.61,-195.612,z,.591,1.716);
  exhaust(1446.42,-195.584,z,.492,1.419);
}
const ink=new M(0x3b393a,.331),white=new M(0xefede5,.21);
function drum(){
  // T139497. The cooling enclosure sits down in the rectangular slot at
  // roof centre. Four glazed stair links meet the drum at the quadrants.
  const x=1478.114,y=-168.938,r=11.414,h=18.572;
  const p=Array.from({length:72},(_,j)=>{
    const a=j*Math.PI/36;
    return [x+Math.cos(a)*r,y+Math.sin(a)*r];
  });
  elevations(p,(w,j)=>{
    panel(0,w,0,9.366,h,apricot);
    for(const z of [10.699,13.492,16.779])B(-.009,-.031,z,w+.011,.042,z+.074,lintel);
    B(-.016,-.087,h-.115,w+.016,.167,h+.046,silver);
  });
  coping(p,h,apron,membrane,.19);
  const recess=rect(x-3.065,y-6.687,x+3.139,y+6.673);
  elevations(recess,w=>{
    B(-.073,-.13,h,w+.063,.161,h+1.369,apron);
    B(-.092,-.163,h+1.324,w+.113,.185,h+1.423,aluminium);
    grille(.237,w-.248,-.161,h+.276,h+1.109,louvres);
  });
  B(x-2.886,y-6.393,h+.008,x+2.941,y+6.421,h+.061,lead);
  cooler(x-2.159,y-2.708,h+.073,4.315,5.162,1.984,1);
  for(const t of [-5.769,3.017]) {
    B(x-1.696,y+t,h+.079,x+1.194,y+t+2.454,h+.968,zinc);
    B(x-1.771,y+t-.056,h+.934,x+1.263,y+t+2.513,h+1.094,aluminium);
  }
  for(const u of [x+4.239,x+8.941]){
    for(const t of [y-2.339,y+.141,y+2.617])exhaust(u,t,h+.009,.349,.553,silver);
  }
  B(x+3.955,y-4.028,h+.021,x+4.422,y+4.491,h+.226,silver);
  for(const q of [-3.596,1.464]){
    B(x+4.112,y+q,h+.056,x+4.876,y+q+.602,h+.522,aluminium);
    B(x+4.183,y+q-.048,h+.124,x+4.801,y+q+.016,h+.364,iron);
  }
  linkRoof([1463.966,-165.094],[1463.966,-172.91],0,4.178,15.391,6);
  linkRoof([1488.793,-165.107],[1488.793,-172.898],0,4.178,13.199,6);
  linkRoof([1474.225,-184.191],[1482.054,-184.191],0,4.957,15.393,6);
  linkRoof([1474.32,-158.331],[1482.141,-158.331],0,4.637,10.172,6);
}
function southLinks(){
  // Distinct stair towers occupy the corner voids around the auditorium.
  // They stop below its crown rather than producing another ring of towers.
  plate(rect(1463.974,front,1493.058,-179.126),15.369,membrane);
  const shapes=[
    [15.46,[[1482.01,-183.731],[1493.105,-183.731],[1493.062,-172.635],[1482.059,-172.728]]],
    [13.179,rect(1488.861,-172.738,1493.113,-165.078)],
    [12.643,rect(1481.941,-165.098,1493.238,-154.039)],
    [13.37,rect(1463.488,-160.874,1474.354,-154.251)],
    [16.631,rect(1463.539,-165.114,1470.432,-160.839)],
    [15.378,rect(1463.531,-177.077,1471.077,-165.089)],
    [15.371,rect(1463.573,-183.72,1474.367,-176.934)],
    [10.17,rect(1474.327,-158.349,1482.148,-154.201)],
  ];
  for(const [id,[h,p]] of shapes.entries()){
    elevations(p,(w,i,fit)=>{
      const door=id===2&&i===2;
      const lo=(id===2&&i===1)?-.119:i===2?9.419:id===0&&i===1?4.009:9.229;
      if(door) {
        openingField(fit,w,h,[[2.029,3.421,[[10.093,11.949,halls]]],[7.779,9.178,[[10.093,11.949,halls]]]],9.266);
      }else if((id===2||id===0)&&i===1&&w>5.31) {
        const row=lo<1?recessed.slice(0,2):recessed.slice(1);
        openingField(fit,w,h,[[1.213,2.734,row],[w-3.893,w-2.401,row]],Math.max(.57,lo));
      }else{
        panel(0,w,0,lo,h,brick);
        bands(w,h,lo);
      }
      if((id===2&&i===2)||(id===1&&i===1)){
        panel(0,w,.017,-.21,9.552,brick);
        bands(w,9.433);
      }
    });
    coping(p,h,warm,membrane,.173);
  }
  // The infill to the east runs down to the fire-house yard. The higher
  // roof lights meet the rotunda here and should never open into the yard.
  B(1488.147,-172.778,.09,1492.997,-165.012,9.242,darker);
  for(const [a,b]of [[[1481.993,-154.147],[1474.317,-154.197]],[[1493.242,-154.039],[1491.591,-154.067]],[[1465.311,-154.23],[1463.485,-154.252]]])
    span(a,b,w=>panel(0,w,.01,-.394,9.635,darker));
}
const aqua=new M(0x539096,.454),skyPatch=new M(0xd4e3df,.37938),poolTile=new M(0xb9cdc3,.0216);
function roundLight(x,y,z,r){
  // Each porthole is a real opening. A square-to-circle reveal passes
  // through the masonry to a ring and pane on its inner plane.
  const point=(j,s,d,box=false)=>{
    const a=Math.PI*j/8;
    const k=box?s/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))):s;
    return v(x+k*Math.cos(a),y+d,z+k*Math.sin(a));
  };
  for(let i=0;i<16;i++){
    const a=point(i,r+.036,0),b=point(i+1,r+.036,0);
    quad(a,point(i,r+.063,0,true),point(i+1,r+.063,0,true),b,brick);
    quad(a,b,point(i+1,r,.203),point(i,r,.203),school);
    rod(a,b,.043,aluminium,6);
    tri(v(x,y+.203,z),point(i,r,.203),point(i+1,r,.203),ice);
  }
}
function aquaticCentre(){
  const x=1478.042,r=8.99,a=x-r,b=x+r,t=-120.824,s=-153.176,h=8.711;
  const p=rect(a,s,b,t);
  const w=b-a,d=t-s,n=8;
  const z=.242;
  B(a,s,-.264,b,t,z,poolTile);
  B(a+2.278,s+2.611,z,b-2.326,t-2.472,z+.083,aqua);
  for(let k=0;k<=6;k++){
    const u=a+2.311+k*(w-4.642)/6;
    B(u-.045,s+2.652,z+.087,u+.045,t-2.538,z+.126,school);
    for(const y of [s+2.627,t-3.902])B(u-.068,y,z+.127,u+.067,y+1.302,z+.147,white);
  }
  for(const [j,i]of [[p[0],p[1]],[p[2],p[3]]])span(j,i,w=>{
    panel(0,w,0,z,h-.351,brick);
    const pivot=v(w/2,.003,h-.373);
    for(let q=0;q<16;q++){
      const edge=i=>v(w*i/16,.003,h-.351+2.087*(1-((i-8)/8)**2));
      tri(pivot,edge(q),edge(q+1),apricot);
    }
  });
  for (const [u,v0]of [[p[3],p[0]],[p[1],p[2]]]){
    elevation(u,v0,(length,fit)=>{
      for(let k=0;k<n;k++){
        const m=length*k/n,e=length*(k+1)/n,x=(m+e)/2;
        panel(m,x-.993,0,-.134,h,brick);
        panel(x+.993,e,0,-.134,h,brick);
        panel(x-.993,x+.993,0,-.141,1.011,brick);
        roomLight(fit,x-.993,x+.993,1.011,4.279,{...halls,back:skyPatch,contents:null,depth:.937});
        B(x-1.109,-.084,.929,x+1.109,.064,1.037,apron);
        panel(x-.993,x+.993,0,4.279,5.871,brick);
        for(const left of [x-.993,x+.535])panel(left,left+.458,0,5.869,6.941,brick);
        roundLight(x,0,6.405,.473);
        panel(x-.993,x+.993,0,6.941,h,brick);
        B(m-.113,.11,z,m+.118,.412,h+.091,apricot);
        B(m-.103,-.071,.397,m+.096,.202,4.821,darker);
      }
      B(0,-.062,4.639,length,.221,4.913,apricot);
      B(0,-.073,8.391,length,.271,8.627,apricot);
    });
  }
  // The cladding wraps a ribbed shallow vault. Inside, four triangular
  // planes span each of the folded acoustic ceiling panels in the pool photo.
  const vault=(u,y)=>v(x+u*r,y,h-.221+2.099*(1-u*u));
  const off=Z.scale(-.27);
  for(let i=0;i<18;i++){
    const l=i/9-1,u=(i+1)/9-1;
    quad(vault(l,s),vault(u,s),vault(u,t),vault(l,t),silver);
    rod(vault(l,s),vault(l,t),.041,aluminium,5);
    for(const row of [s,t])rod(vault(l,row),vault(u,row),.11,apron,6);
  }
  for(let j=0;j<n;j++){
    const y=s+d*j/n,f=y+d/n;
    for(let i=0;i<4;i++){
      const l=i/2-1,u=l+.5;
      const p=[vault(l,y),vault(u,y),vault(u,f),vault(l,f)].map(q=>q.add(off));
      const high=vault(l+.25,(y+f)/2).add(Z.scale(-.733));
      for(let k=0;k<4;k++)tri(p[k],high,p[(k+1)%4],k===2?poolTile:cream);
      rod(high,high.sub(Z.scale(.059)),.117,lamp,8);
    }
    for(let i=0;i<18;i++)rod(vault(i/9-1,y),vault((i+1)/9-1,y),.056,zinc,6);
  }
  // Lower west link toward the park, terminated by a bank of roof lights.
  const westLink=[[1465.309,-154.242],[a,-154.237],[a,t],[1465.094,t]];
  elevations(westLink,(width,i,fit)=>{
    if(i!==3){panel(0,width,0,-.243,9.427,brick);return;}
    const pitch=width/8;
    for(let j=0;j<8;j++){
      const left=pitch*j,right=pitch*(j+1);
      B(left,-.009,-.279,left+.343,.173,9.512,warm);
      B(left+.342,.016,-.239,right,.273,.933,apron);
      roomLight(fit,left+.343,right,.933,4.243,{...halls,contents:null,depth:2.91,back:skyPatch});
      panel(left+.343,right,0,4.242,5.179,brick);
      roomLight(fit,left+.343,right,5.179,7.713,{...gym,back:skyPatch});
      panel(left+.343,right,0,7.713,9.451,brick);
    }
    for(const z of [4.374,8.283])B(0,-.059,z,width,.262,z+.277,apricot);
  });
  coping(westLink,9.499,apricot,membrane,.163);
  linkRoof([1465.644,-121.357],[1465.644,-153.627],0,2.849,9.505,13);
  const eastLink=rect(b,-154.29,1491.475,-136.001);
  elevations(eastLink,(w,i,fit)=>{
    if(i===1){
      openingField(fit,w,9.468,[[2.251,3.847,recessed.slice(0,2)],[7.021,8.641,recessed.slice(0,2)],[13.181,14.738,recessed.slice(0,2)]]);
    }else panel(0,w,0,-.19,9.489,brick);
  });
  coping(eastLink,9.485,apricot,membrane,.11);
  B(a,-154.293,.106,b,s,9.491,brick);
}
function breadalbane(){
  // Fifteen Breadalbane has its own gate, recessed porch, and a covered
  // south-facing court. The taller eastern wing stops behind the entrance.
  const gate=[1509.732,-117.341],entrance=[1491.152,-117.495],pool=[1469.031,-117.689];
  const cap=[gate,entrance,[1491.159,-124.374],[1509.786,-124.236]];
  elevation(gate,entrance,(w,fit)=>{
    const l=7.832,r=12.484;
    const left=[[1.068,3.583,halls],[5.47,7.693,halls]];
    const top=[[.267,3.83,{...square,contents:null,depth:3.941,set:3.749}],[5.47,7.693,halls]];
    openingField(fit,w,10.434,[
      [1.037,3.467,left],[4.411,6.807,left],[l,r,top],[13.498,15.342,left],[16.174,17.892,left],
    ]);
    // Face-set accessible doors below the wide upper window.
    B(l-.192,-.618,.114,r+.178,3.811,.218,apron);
    B(l-.195,-.621,3.675,r+.178,3.831,3.989,darker);
    B(l-.132,-.771,.229,l+.128,3.986,3.845,apricot);
    B(r-.142,-.771,.229,r+.131,3.948,3.847,apricot);
    B(l+.125,-.662,3.386,r-.131,-.523,3.895,brick);
    B(l+.254,1.218,3.562,r-.287,1.414,3.641,lamp);
    B(l+.441,1.639,.253,l+1.114,3.19,.729,oak);
    B(l+.483,1.641,.663,l+1.182,3.214,.797,cream);
    B(r-.924,1.971,.211,r-.284,3.336,1.451,school);
    B(r-.992,1.896,1.43,r-.249,3.334,1.483,cream);
    B(l+.54,.048,.217,r-.531,1.679,.256,iron);
    B(l-.259,-.949,3.918,r+.239,.061,4.177,lintel);
    const x=(l+r)/2;
    for(const u of [l,r])B(u-.196,-.923,.16,u+.181,.035,4.008,brick);
    door(x,-.762,.221,1.981,2.391,school);
    for(const [a,b] of [[l+.157,x-.983],[x+.996,r-.159]]) {
      panel(a,b,-.758,.319,2.688,teal);
      B(a,-.823,.263,b,-.677,.517,school);
      B(a,-.817,2.198,b,-.672,2.256,aluminium);
      B(a,-.824,1.105,b,-.711,1.162,silver);
    }
    B(l,-.827,2.637,r,-.611,2.738,school);
    B(l,-.871,2.794,r,-.562,3.437,apron);
    label('YMCA',x-.628,-.907,2.975,1.083,.289,ink);
    label('15',x+1.102,-.923,2.969,.432,.287,ink);
    B(x-.66,-.933,3.682,x+.616,-.622,3.764,lamp);
    emitter(v(x,-1.083,2.817),3.662,.833,0xffe8c3);
    B(l-.42,-1.387,.144,r+.408,-.125,.214,stone);
  });
  elevation(entrance,pool,(w,fit)=>{
    const low=[[1.377,3.802,halls],[6.217,7.786,square]];
    openingField(fit,w,9.511,[[2.136,4.701,low],[6.849,9.111,low],[12.36,14.688,low],[17.062,19.467,low]]);
    B(10.361,-.514,.214,11.625,.018,2.692,school);
    B(10.452,-.556,.423,11.532,-.50,2.434,louvres);
    B(11.158,-.626,1.312,11.486,-.537,1.362,aluminium);
    B(10.107,-.71,2.681,11.893,.197,2.789,lintel);
  });
  span(pool,[1469.05,-120.855],w=>{
    panel(0,w,0,-.319,9.523,brick);
    bands(w,9.523);
  });
  span([1469.05,-120.855],[1465.069,-120.851],w=>{
    panel(0,w,0,-.184,9.524,brick); bands(w,9.525);
  });
  elevation([1509.786,-124.236],gate,(w,fit)=>openingField(fit,w,10.434,[
    [1.053,2.443,recessed.slice(0,2)],[4.054,5.456,recessed.slice(0,2)],
  ]));
  coping(cap,10.437,apricot,membrane,.193);
  coping([entrance,pool,[1469.036,-120.827],[1491.151,-120.827]],9.491,warm,membrane,.181);
  B(1487.043,-124.374,-.131,1491.152,-120.662,9.494,brick);
  const northEast=[[1491.154,-124.378],[1487.062,-124.391],[1487.114,-136.044],[1491.398,-136.081],[1491.431,-139.675],[1509.931,-139.648],[1509.867,-133.208],[1509.786,-124.236]];
  elevations(northEast,(w,i,fit)=>{
    const roof=i===6||i===7?17.148:16.536;
    if(i===6||i===5){
      const col=[[1.426,3.277,halls],[5.908,7.815,square],[10.671,12.418,square]];
      openingField(fit,w,roof,i===6?[[1.391,3.201,col],[5.701,7.516,col]]:[[1.183,2.821,col],[4.219,5.697,col]]);
    }else if(i===4){
      const fields=[];
      for(let j=0;j<4;j++){
        const u=1.383+4.119*j;
        fields.push([u,u+2.652,[[2.022,3.799,halls],[6.027,7.744,halls],[10.551,12.281,halls]]]);
      }
      openingField(fit,w,roof,fields);
    }else if(i===7){
      openingField(fit,w,roof,[[2.109,5.916,[[11.071,12.587,gym]]],[7.693,10.876,[[11.071,12.587,gym]]],[12.854,16.718,[[11.071,12.587,gym]]]],10.43);
    }else{
      panel(0,w,0,9.077,roof,brick); bands(w,roof,9.321);
      if(i===1)grille(2.417,w-2.292,-.111,11.711,13.127,louvres);
    }
  });
  coping(northEast,16.531,brick,membrane,.221);
  const upper=[[1491.155,-124.371],[1491.412,-133.167],[1509.873,-133.204],[1509.793,-124.239]];
  elevations(upper,w=>panel(0,w,.023,16.48,17.152,apricot));
  coping(upper,17.151,apricot,membrane,.177);
  exhaust(1505.291,-136.281,16.557,.466,.684);
  for (const u of [1496.643,1498.264])exhaust(u,-135.013,16.57,.157,.497);
  // The small tilted glass-roofed link in the back court (T139483).
  const patio=[[1493.782,-142.743],[1502.536,-144.748],[1503.563,-139.714],[1494.249,-139.84]];
  elevations(patio,(w,i,fit)=>{
    if(i===2)return;
    const n=Math.max(1,Math.round(w/2.427));
    for(let j=0;j<n;j++){
      const l=w*j/n,r=w*(j+1)/n;
      B(l-.091,-.044,.083,l+.093,.171,9.43,silver);
      B(l,.018,-.217,r,.217,.916,apron);
      for(const [a,b] of [[.918,4.193],[4.51,8.712]]){
        panel(l+.063,r-.081,.073,a,b,teal);
        const u=(l+r)/2;
        B(u-.046,-.027,a,u+.04,.136,b,school);
        B(l,-.033,b-.791,r,.131,b-.711,school);
      }
      B(l,-.073,4.188,r,.199,4.523,aluminium);
      B(l,-.112,8.683,r,.143,9.445,apron);
    }
  });
  plate(patio,9.379,ice);
  plate(patio,4.443,apron);
  plate(patio,.919,cream);
  for (const z of [1.01,4.531]) {
    B(1498.076,-141.775,z,1501.608,-141.271,z+.467,oak);
    B(1498.006,-141.829,z+.453,1501.648,-141.226,z+.537,cream);
    B(1497.136,-141.359,z+2.927,1501.177,-141.194,z+3.012,lamp);
  }
  for(let j=0;j<=8;j++){
    const [l,r,s,t]=patio;
    const point=(a,b,k)=>v(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,9.413);
    rod(point(l,r,j/8),point(t,s,j/8),.061,silver,5);
    if(j<=4)rod(point(l,t,j/4),point(r,s,j/4),.056,aluminium,5);
  }
}
export function centralYMCA(){
  group('格罗夫纳街二十号玻璃前厅与回旋梯 · Toronto Central YMCA south entrance and stair turret');
  southWing();
  group('中央青年会西馆跑道和屋顶花园 · YMCA west gymnasium, track and roof garden');
  westGym();
  group('中央青年会圆厅及四向天窗 · YMCA rotunda and four roof lights');
  drum();
  southLinks();
  group('中央青年会拱顶游泳馆 · YMCA natatorium');
  aquaticCentre();
  group('布雷达尔班街十五号家庭发展中心 · Toronto YMCA Family Development Centre');
  breadalbane();
}
