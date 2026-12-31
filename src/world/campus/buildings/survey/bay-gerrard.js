// Contains information licensed under the Open Government Licence – Toronto.
// 2025 Toronto 3D Massing 141814–141831. Toronto colour 8cm ortho, 2024
// and 2025, centre (1300,-544) in Campus. Compare the 2015 NRCan and
// 2023 TRCA-GTA HRDEM surface and terrain tiles at the three setbacks.
// Bay Street references
// https://strata.ca/toronto/750-bay-st-the-penrose
// https://shared-s3.property.ca/public/images/listings/optimized/c5542846/mls/c5542846_1.jpg?v=2
// https://www.baycloverhill.com/public-art-installations.html
// https://strata.ca/toronto/736-bay-st-conservatory-tower
// https://shared-s3.property.ca/public/images/archive_listings/c4121091/c4121091_2-640x480.jpg?v=1
// City roof polygons have been joined into horizontal sections. Side
// glazing, the inner balcony depths, tenancies, plant and the division
// of floors between measured shoulders are interpretations. The large
// window fields use solid tinted spandrel glass. At grade, the walk-in
// recesses and display bays are open under the soffit with glass and
// physical rooms behind them.
import {ShapeUtils,Vector2} from 'three';
import {M,v,B,tri,quad,group,rod,faces,segment,plate,letters} from '../park-east/common.js';

const limestone=new M(0xd4ccba,.0216), luting=new M(0xbaa88e,.0216),
  shell=new M(0xb5a297,.0216), cocoa=new M(0x897469,.0216),
  granite=new M(0x7c6964,.433), rose=new M(0x965f59,.37935),
  sky=new M(0x567581,.37915), sea=new M(0x708b90,.37915),
  smoke=new M(0x4f5159,.37915), steel=new M(0x656666,.4),
  shade=new M(0x30333b,.37915), frost=new M(0x99a8ab,-7),
  clear=new M(0xa9c1bf,-6), alloy=new M(0xbebfbe,.49),
  coping=new M(0xdcd7cb,.0214), gravel=new M(0x958d81,.0214),
  paving=new M(0xaaa394,.0216), dark=new M(0x2b2929,.0214),
  red=new M(0x873527,.41), gold=new M(0xd3b778,.45);

// Only the open annulus between consecutive sections receives a roof.
// A cut in the floor and a cut in the upper wall use the same vertices.
function terrace(out,cut,z,m=gravel){
  if(!cut){plate(out,z,m);return;}
  const points=out.concat(cut).map(([x,y])=>v(x,y,z));
  const loop=p=>p.map(([x,y])=>new Vector2(x,y));
  const shell=loop(out),opening=loop(cut);
  const area=Math.abs(ShapeUtils.area(shell))-Math.abs(ShapeUtils.area(opening));
  let total=0;
  for(const [i,j,k] of ShapeUtils.triangulateShape(shell,[opening])){
    const a=points[i],b=points[j],c=points[k];
    total+=b.sub(a).cross(c.sub(a)).z/2;
    tri(a,b,c,m);
  }
  if(Math.abs(total-area)>.03)throw Error('Bay setback at '+z+' lost '+(area-total)+' square metres');
}

function head(f,a,b,back,out,z,m,down=false){
  const x=down?b:a,y=down?a:b;
  quad(f.at(x,z,back),f.at(y,z,back),f.at(y,z,out),f.at(x,z,out),m);
}

function jamb(f,x,z,h,d,m,right=false){
  const a=right?-d:0,b=right?0:-d;
  quad(f.at(x,z,a),f.at(x,h,a),f.at(x,h,b),f.at(x,z,b),m);
}

function opening(f,a,b,z,h,d,m){
  jamb(f,a,z,h,d,m);
  jamb(f,b,z,h,d,m,true);
  head(f,a,b,-d,0,z,m);
  head(f,a,b,-d,0,h,m,true);
}

// Vertical stacks, with continuous mullions passing behind the slab
// noses. Model the end jambs once along the stack's full height.
function ribbon(f,a,b,z,h,count,lights,mat,trim,spandrel=.72,d=.133){
  // The narrower metal windows are flush with their spandrels.
  const flush=b-a<3.85||count<4;
  if(flush)d=0;
  else opening(f,a,b,z,h,d,trim);
  const step=(h-z)/count;
  for(let i=0;i<count;i++){
    const lo=z+step*i,hi=lo+step;
    f.panel(a,b,lo,lo+spandrel,0,trim);
    f.panel(a,b,lo+spandrel,hi,-d,mat);
    if(!flush)head(f,a,b,-d,0,lo+spandrel,trim);
    if(!flush&&i!==0)head(f,a,b,-d,0,lo,trim,true);
  }
  for(let i=1;i<lights;i++){
    const x=a+(b-a)*i/lights,w=i%3===0?.066:.034;
    f.panel(x-w,x+w,z,h,.022,steel);
    if(!flush&&i%3===0){
      jamb(f,x-w,z,h,d,steel,true);
      jamb(f,x+w,z,h,d,steel);
    }
  }
}

// Balcony floor, curved outer edges and rail. The back glazing is set
// into an opening in the facade rather than stuck to its outer face.
function loggia(f,a,b,z,h,n,m,d=1.34,bow=.21){
  const step=(h-z)/n;
  opening(f,a,b,z,h,d,m);
  f.panel(a,b,z,h,-d,shade);
  const mid=(a+b)*.5;
  f.panel(mid-.048,mid+.048,z,h,-d+.041,alloy);
  for(let j=0;j<n;j++){
    const base=z+j*step,t=base+.228;
    if(bow<.4){
      head(f,a,b,-d,0,t,m);
      if(j>0)head(f,a,b,-d,0,base,cocoa,true);
      f.panel(a,b,base,t,0,m);
      f.panel(a,b,t,t+.837,-.039,frost);
      f.panel(a,b,t+.837,t+.921,-.031,alloy);
      continue;
    }
    const r=.6;
    const lip=[[a,0],[a+r,bow],[b-r,bow],[b,0]];
    head(f,a,b,-d,0,t,m);
    if(j>0)head(f,a,b,-d,0,base,cocoa,true);
    for(let k=1;k<lip.length;k++){
      const [x,u]=lip[k-1],[y,w]=lip[k];
      const at=(z)=>f.at(x,z,u),bt=(z)=>f.at(y,z,w);
      quad(bt(base),at(base),at(t),bt(t),m);
      quad(bt(t),at(t),at(t+.848),bt(t+.848),frost);
      quad(bt(t+.848),at(t+.848),at(t+.924),bt(t+.924),alloy);
    }
    for(const [x,y,depth] of [[a,a+r,0],[b-r,b,1]]){
      const c=depth?x:y;
      tri(f.at(x,t),f.at(y,t),f.at(c,t,bow),m);
      tri(f.at(y,base),f.at(x,base),f.at(c,base,bow),cocoa);
    }
    head(f,a+r,b-r,0,bow,t,m);
    head(f,a+r,b-r,0,bow,base,cocoa,true);
  }
}

// Continuous two-depth storefronts. The front doors are reached
// across a stone threshold. Adjacent display windows sit further out.
function shop(f,a,b,h,n,entry=false){
  const d=entry?1.28:.31,lo=.115,back=d+2.26;
  opening(f,a,b,lo,h,back,granite);
  f.panel(a,b,lo,h,-back,dark);
  f.panel(a,b,lo,h,-d,clear);
  f.panel(a,b,h-.77,h-.69,.017-d,steel);
  for(let k=1;k<n;k++){
    const x=a+(b-a)*k/n;
    f.ledge(x-.04,x+.04,lo,h,-d-.021,-d+.097,alloy);
  }
  if(entry){
    for(const x of [(a+b)*.5-.161,(a+b)*.5+.161])f.ledge(x-.027,x+.027,.826,1.526,-d-.035,-d+.154,gold);
    f.ledge(a,b,.018,lo,-d-.133,.197,coping);
  }else{
    f.ledge(a+.14,b-.14,.381,.516,-back,-d-.261,limestone);
    f.panel(a,b,.066,.361,.038,steel);
  }
}

// 750 Bay. Garage apron (141825), two short flanking wings (141827),
// rounded corner flats and the stepped pilot-house at the head of the
// centre bay. Positive Y is at the right of the Bay Street photograph.
const garage=[[1277.7,-499.7],[1307.7,-498.9],[1308.7,-535.8],[1278.7,-536.6]];
const penrose=[
  [1281.9,-501.2],[1306.2,-500.8],[1306.6,-506.6],[1305.9,-506.5],
  [1306.4,-511.3],[1305.3,-511.4],[1305.5,-514.1],[1306,-514.2],
  [1306.3,-522.2],[1305.6,-522.2],[1305.8,-525.9],[1306.6,-525.8],
  [1306.88,-535.66],[1282.6,-536.32],[1282.5,-528.7],[1281.8,-528.7],
  [1281.5,-522.1],[1280.1,-522.1],[1280.1,-515.9],[1281.5,-515.9],
  [1281.7,-511.2],[1281.5,-508],[1282.2,-507.9],
];
const shoulder=[
  [1283.3,-505.9],[1283.4,-505.1],[1283.9,-504.4],[1284.7,-504.1],[1285.2,-504],
  [1300.3,-503.8],[1301.3,-504.2],[1302,-504.9],[1302.3,-505.6],
  [1302.3,-506.7],[1301,-507],[1301.1,-510.9],[1304.7,-510.9],
  [1305.1,-525.2],[1302.9,-525.1],[1302.9,-531.3],[1302.7,-532],
  [1302.2,-532.5],[1301.4,-532.6],[1285.2,-533.1],[1283.9,-532.7],
  [1283.9,-529.2],[1282.7,-529.4],[1282.6,-525.9],[1282,-525.9],
  [1281.8,-522],[1280.45,-521.93],[1280.45,-516.12],[1281.75,-516.08],
  [1281.95,-511.2],[1282.4,-511.2],[1282.3,-507.7],[1283.4,-507.6],
];
const penTop=[
  [1283.7,-508.5],[1284.8,-508.6],[1284.9,-507.5],[1290.4,-507.5],
  [1290.5,-507],[1292.8,-507],[1292.7,-505.8],[1300.1,-505.6],[1300.5,-506],
  [1300.8,-506.4],[1300.94,-506.9],[1301,-511.04],[1302.6,-511.1],
  [1302.6,-514.2],[1304.63,-514.24],[1304.92,-521.9],[1302.6,-521.7],
  [1302.72,-524.94],[1302.1,-525.2],[1301.6,-530.4],[1291,-530.7],
  [1291,-529.1],[1284.4,-529],[1284.4,-525.6],[1283.3,-525.6],[1283.3,-522.9],
  [1282.7,-523],[1282.5,-515.4],[1283.3,-515.3],[1283.2,-512.6],[1283.8,-512.6],
];
const penHouse=[
  [1283.51,-512.85],[1287.9,-512.65],[1288.1,-515.5],[1290.3,-515.5],
  [1290.3,-514.4],[1298.1,-514.2],[1298.2,-522],[1301.9,-522.08],
  [1301.98,-524.6],[1301.3,-524.9],[1301.4,-527.8],[1294.5,-527.8],
  [1294.5,-525.2],[1290.5,-525.2],[1290.4,-522.5],[1288,-522.5],
  [1288.1,-525.5],[1283.42,-525.5],[1283.42,-522.78],[1282.81,-522.84],
  [1282.66,-515.59],[1283.46,-515.52],
];
const lift=[[1290.64,-522.74],[1298.2,-522.4],[1301.79,-522.29],[1301.84,-524.55],
  [1301.17,-524.81],[1301.23,-527.61],[1294.73,-527.61],[1294.73,-525],[1290.64,-525]];

function barrel(f,a,b){
  const at=(x,j)=>f.at(x,3.33+1.604*Math.sin(Math.PI*j/12),1.814*Math.cos(Math.PI*j/12));
  for(let j=0;j<6;j++){
    quad(at(b,j),at(a,j),at(a,j+1),at(b,j+1),frost);
    for(const x of [a,b,(a+b)/2])quad(at(x+.029,j),at(x-.029,j),at(x-.029,j+1),at(x+.029,j+1),alloy);
  }
  f.ledge(a,b,3.21,3.333,-.13,1.87,alloy);
}

function ventCourt(){
  // Concrete drums and abstract stainless ventilation wraps at Liquid
  // Echo, the forecourt installation by Catherine Widgery. Circular
  // centres read from the orthophoto, with the middle drum set forward.
  B(1307.72,-535.33,-.24,1325.22,-499.03,.123,paving);
  for(const [x,y,height] of [[1315.3,-514.8,6.6],[1318.82,-518.22,7.29],[1315.25,-521.68,6.69]]){
    rod(v(x,y,.118),v(x,y,.338),1.54,granite,12);
    rod(v(x,y,.331),v(x,y,height-.269),.79,steel,10);
    for(let i=0;i<10;i++){
      const start=i*Math.PI/5;
      const point=(k,t)=>{
        const a=start+.34*Math.sin(k*1.283+i*.61)+t,r=1.02+.092*Math.cos(i*1.257+k);
        return v(x+r*Math.cos(a),y+r*Math.sin(a),.32+(height-.32)*k/6);
      };
      for(let k=0;k<6;k++)quad(point(k,0),point(k,.334),point(k+1,.334),point(k+1,0),alloy);
    }
  }
  for(const y of [-509.93,-526.95]){
    B(1311.35,y-.405,.121,1315.33,y+.405,.544,granite);
    B(1311.24,y-.461,.544,1315.45,y+.461,.638,limestone);
  }
}

function gallery(f,i){
  const w=f.width;
  if(i===1){
    const lines=[0,7.49,14.76,22.08,29.44,w];
    for(let k=0;k<5;k++){
      const l=lines[k],r=lines[k+1],a=l+.41,b=r-.41;
      f.panel(l,a,-.13,6.78,0,limestone);
      f.panel(b,r,-.13,6.78,0,limestone);
      f.panel(a,b,4.95,6.78,0,limestone);
      f.panel(a,b,-.13,.115,0,granite);
      shop(f,a,b,4.95,4,k===3);
      if(k>0&&k<4)barrel(f,a,b);
      if(k===3)letters(f,'750',(a+b)/2,3.934,1.08,.412,-1.153,coping);
      if(k===0){
        f.ledge(a,b,3.845,4.8,-.45,.083,steel);
        letters(f,'SILVER STAR',(a+b)/2,4.068,4.931,.462,.123,coping);
      }
      if(k>0){
        const q=f.at(l,0,.392);
        rod(q.add(v(0,0,.077)),q.add(v(0,0,18.19)),.526,alloy,10);
        for(const z of [6.51,12.28,17.86])rod(q.add(v(0,0,z)),q.add(v(0,0,z+.129)),.542,steel,10);
      }
    }
  }else{
    const n=i===3?6:5;
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n;
      f.panel(a,a+.564,-.12,6.78,0,limestone);
      f.panel(a+.564,b,4.766,6.78,0,luting);
      f.panel(a+.564,b,-.12,.115,0,granite);
      if(i===3){
        f.panel(a+.564,b,.115,4.766,0,j===4?shade:luting);
        if(j===4)for(let k=1;k<11;k++)f.panel(a+.564,b,.382+.37*k,.435+.37*k,.038,steel);
      }else shop(f,a+.564,b,4.766,3,j===1);
    }
  }
  for(const z of [6.78,12.485]){
    f.ledge(0,w,z,z+2.407,-.062,.289,limestone);
    ribbon(f,0,w,z+2.407,z+5.705,1,14,smoke,luting,.199,.369);
  }
  f.ledge(0,w,18.108,18.19,-.174,.296,coping);
}

function penBay(f,z,h,n,wing){
  const w=f.width;
  if(wing){
    const r=w*.54;
    if(wing===1){
      loggia(f,.035,r,z,h,n,limestone,1.508,.212);
      ribbon(f,r,w,z,h,n,4,sea,limestone,.706);
      f.panel(0,.035,z,h,0,limestone);
    }else{
      loggia(f,0,r*.55,z,h,n,limestone,1.27,.39);
      ribbon(f,r*.55,r,z,h,n,4,sky,limestone,.706);
      loggia(f,r,w,z,h,n,limestone,1.44,.215);
    }
    return;
  }
  const l=w*.184,r=w-l;
  f.panel(0,l,z,h,0,limestone);
  f.panel(r,w,z,h,0,limestone);
  ribbon(f,l,r,z,h,n,6,sky,luting,.831);
  f.ledge(w/2-.319,w/2+.319,z,h,-.173,.131,limestone);
}
function endWall(f,z,h,n){
  const w=f.width;
  f.panel(0,w*.36,z,h,0,limestone);
  ribbon(f,w*.36,w*.76,z,h,n,6,sea,luting,.816);
  f.panel(w*.76,w-.391,z,h,0,limestone);
  f.ledge(w-.391,w,z,h,-.029,.109,coping);
}

export function buildPenrose(){
  group('750 Bay / The Penrose, stepped wings and ventilation court');
  ventCourt();
  faces(garage,gallery);
  terrace(garage,penrose,18.19);
  const z=18.19,h=56.62,k=76.36;
  faces(penrose,(f,i)=>{
    const w=f.width;
    if(i===1||i===11)penBay(f,z,h,14,i===1?1:2);
    else if(i===3)loggia(f,0,w,z,h,14,limestone,1.563,.466);
    else if(i===7)penBay(f,z,h,14,0);
    else if(i===0||i===12)endWall(f,z,h,14);
    else if(i===15||i===19)loggia(f,0,w,z,h,14,limestone,1.181,.169);
    else if([5,9,13,17,20,22].includes(i))ribbon(f,0,w,z,h,14,Math.ceil(w/1.38),i===5||i===9?sky:sea,limestone,.761);
    else f.panel(0,w,z,h,0,limestone);
    f.ledge(0,w,h-.509,h,-.183,.158,coping);
  });
  terrace(penrose,shoulder,h);
  faces(shoulder,(f,i)=>{
    const w=f.width;
    if(i===4||i===18)endWall(f,h,k,7);
    else if(i===10||i===14)loggia(f,0,w,h,k,7,limestone,1.21,.336);
    else if(i===12)penBay(f,h,k,7,0);
    else if(i===11||i===13||i===26||i===31||i===20||i===28||i===24)ribbon(f,0,w,h,k,7,Math.ceil(w/1.14),sky,luting,.702);
    else if(i<=8||i===15||i===16||i===17){
      f.panel(0,w,h,k,0,sea);
      for(let j=0;j<7;j++)f.panel(0,w,h+j*(k-h)/7,h+j*(k-h)/7+.491,.052,limestone);
    }else f.panel(0,w,h,k,0,limestone);
  });
  terrace(shoulder,penTop,k);
  faces(penTop,(f,i)=>{
    const w=f.width;
    if(i===14)penBay(f,k,85.89,3,0);
    else if(w>2.5)ribbon(f,0,w,k,85.89,3,Math.ceil(w/1.614),i===18?smoke:sky,limestone,.813);
    else f.panel(0,w,k,85.89,0,limestone);
  });
  terrace(penTop,penHouse,85.89);
  // Lower rear air handler and duct at the 141826 return.
  B(1284.62,-528.77,85.89,1290.79,-525.81,88.67,limestone);
  B(1284.48,-528.89,88.67,1290.87,-525.71,88.9,coping);
  B(1290.67,-528.27,86.027,1295.64,-527.25,87.324,alloy);
  for(let j=0;j<6;j++)B(1285.13,-528.84,86.242+j*.316,1290.28,-528.73,86.372+j*.316,steel);
  faces(penHouse,(f,i)=>{
    f.panel(0,f.width,85.89,89.69,0,limestone);
    if(i===4||i===9||i===18){
      for(let j=0;j<9;j++)f.panel(.274,f.width-.268,86.44+.269*j,86.615+.269*j,.046,steel);
    }
  });
  terrace(penHouse,lift,89.69);
  faces(lift,f=>f.panel(0,f.width,89.69,90.56,0,limestone));
  plate(lift,90.56,coping);
  // 141824 and 141829 are narrow returns beside the centre glazing.
  // The upper of the two is open at the top around the steel grill.
  B(1302.86,-521.53,85.89,1304.61,-518.66,90.72,limestone);
  B(1302.78,-521.63,90.72,1304.76,-518.58,91,coping);
  for(let j=0;j<7;j++)B(1304.58,-521.16,86.2+j*.537,1304.774,-518.99,86.37+j*.537,steel);
  const crest=segment([1304.63,-514.24],[1304.92,-521.9]);
  for(const a of [.037,crest.width-.579])crest.ledge(a,a+.542,85.866,89.45,-.71,.059,limestone);
  crest.ledge(0,crest.width,89.45,90.031,-.721,.074,limestone);
  // The bronze disc and its swept arch are held by the two outer piers.
  const c=crest.width/2;
  rod(crest.at(c,86.631,.196),crest.at(c,86.631,.368),.838,steel,16);
  for(let j=0;j<12;j++){
    const arch=i=>crest.at(c+3.11*Math.cos(i*Math.PI/12),86.232+1.894*Math.sin(i*Math.PI/12),.309);
    rod(arch(j),arch(j+1),.094,gold,5);
  }
  for(const x of [c-3.11,c+3.11])crest.ledge(x-.104,x+.104,85.85,86.286,-.113,.361,alloy);
  crest.ledge(c-.082,c+.082,85.88,88.111,-.142,.379,gold);
  for(let j=0;j<=9;j++)crest.ledge(1.063+j*.609,1.161+j*.609,85.89,89.45,-.184,.021,alloy);
}

// 736 Bay. 141815 is the north shop return missing from the skyline
// extract. Its footprint continues around the pink-glass commercial
// base. The thin Ls 141816 and 141822 combine terrace edges with
// different elevations. The south lip near y=-574 reads 11–14 m on
// both surface rasters and has three storeys in the street views.
// Respect the arcade below the high part instead of raising the whole
// granite frontage to the maximum recorded on the adjoining shoulder.
const arcade=[
  [1279.2,-544.6],[1291.5,-544.4],[1291.5,-547],[1297,-546.99],
  [1312.62,-546.77],[1312.53,-540.82],[1324.67,-540.64],
  [1325.1,-574.7],[1315.5,-574.8],[1279.6,-575.3],
];
// The Bay Street bay window is flanked by a broad rounded terrace
// on both sides for four levels. Above the terrace, its continuation
// steps back twice and is narrower. The first step is interpreted
// from the elevation. The second takes the 141820/141821 joint.
const verandas=[
  [1279.51,-544.91],[1291.27,-544.69],[1291.33,-547.29],
  [1296.86,-547.29],[1297.3,-551.3],[1305.6,-551.1],[1306.28,-551.85],
  [1306.6,-555.6],[1309.3,-555.6],[1314,-555.7],[1322.8,-555.8],
  [1322.9,-561.15],[1323.8,-561.15],[1324.2,-567.05],[1323.4,-567.05],
  [1323.5,-572.72],[1322,-572.95],[1322.1,-573.3],
  [1315.5,-573.3],[1315.4,-571.8],[1312.2,-571.9],[1312,-570],
  [1308.8,-570.1],[1306.4,-569.7],[1305.6,-571.1],[1300.7,-571.3],
  [1299.6,-569.8],[1292.9,-570.4],[1292.3,-572.1],[1289.9,-572.2],
  [1289.9,-572.7],[1282.7,-572.9],[1281.7,-572.2],[1281.5,-569.2],
  [1282.4,-568.6],[1283,-568.5],[1282.9,-565.6],[1282.4,-565.8],
  [1282,-559.7],[1282.8,-558.5],[1284.3,-558.3],[1284.2,-556.2],
  [1282.6,-554.7],[1282.2,-547.1],[1279.51,-547.1],
];
const middle=[
  [1282.56,-547.45],[1296.66,-547.45],[1297.23,-551.48],
  [1305.47,-551.27],[1306.03,-552.13],[1306.47,-555.77],
  [1309.19,-555.77],[1309.25,-556.01],[1318.02,-556.13],
  [1318.02,-559.12],[1318.57,-559.12],[1318.93,-565.46],
  [1318.32,-565.54],[1318.48,-571.41],[1312.39,-571.62],
  [1312.21,-569.79],[1308.99,-569.96],[1308.94,-569.42],
  [1306.16,-569.52],[1305.51,-570.93],[1300.89,-571.09],
  [1299.73,-569.61],[1292.7,-570.22],[1292.19,-571.91],
  [1289.7,-572.03],[1289.7,-572.49],[1282.74,-572.68],
  [1281.95,-572.05],[1281.81,-569.43],[1282.53,-568.83],
  [1283.19,-568.67],[1283.09,-565.39],[1282.6,-565.53],
  [1282.22,-559.86],[1282.9,-558.73],[1284.53,-558.52],
  [1284.39,-556.09],[1282.83,-554.47],
];
const conservatory=[
  [1284.61,-552.03],[1285.22,-550.7],[1288.43,-550.61],
  [1288.51,-553.09],[1291.78,-553.01],[1291.87,-547.68],
  [1296.47,-547.71],[1297.1,-551.67],[1305.41,-551.49],
  [1305.82,-552.18],[1306.32,-555.98],[1309.01,-555.97],
  [1309.08,-556.19],[1314.71,-556.35],[1315.44,-556.78],
  [1315.72,-559.34],[1316.8,-559.41],[1317.1,-565.31],
  [1316.1,-565.2],[1316.2,-568.4],[1315.6,-569.7],
  [1314.9,-569.9],[1312.5,-569.86],[1312,-569.51],
  [1309.2,-569.62],[1309.07,-569.23],[1305.95,-569.31],
  [1305.3,-570.75],[1301.05,-570.87],[1299.88,-569.41],
  [1292.51,-570.05],[1292.04,-571.72],[1289.5,-571.8],
  [1289.5,-572.29],[1282.82,-572.49],[1282.14,-571.92],[1282.04,-569.55],
  [1282.56,-569.03],[1283.39,-568.85],[1283.27,-565.17],[1282.8,-565.29],
  [1282.43,-559.94],[1283.03,-558.92],[1284.72,-558.72],
  [1284.58,-555.93],[1284.2,-555.61],[1284.07,-552.02],
];
// 141814 includes a low bump at the north-west end of the flats.
// The rooftop at 39.565 remains accessible from the higher north stack.
const bump=[[1283.9,-547.45],[1283.9,-545.07],[1291.04,-544.95],[1291.04,-547.45]];
const withBump=[middle[0],...bump,...middle.slice(1)];
const attic=[
  [1284.94,-552.17],[1285.47,-550.92],[1288.16,-550.87],[1288.25,-553.28],
  [1292.01,-553.21],[1292.12,-547.87],[1296.28,-547.95],[1296.92,-551.9],
  [1305.26,-551.68],[1305.61,-552.32],[1306.09,-556.19],[1309.94,-556.55],
  [1310.2,-568.5],[1309.6,-569.03],[1305.8,-569.12],[1305.17,-570.57],
  [1301.16,-570.68],[1300.01,-569.21],[1292.31,-569.84],
  [1291.88,-571.47],[1289.31,-571.63],[1289.31,-572.09],
  [1282.93,-572.29],[1282.33,-571.79],[1282.26,-569.7],
  [1282.69,-569.26],[1283.57,-569.03],[1283.46,-564.92],
  [1283.01,-565.04],[1282.64,-560.01],[1283.14,-559.15],
  [1284.92,-558.9],[1284.8,-555.84],[1284.4,-555.37],[1284.31,-552.25],
];
const machine=[[1289.4,-554.1],[1305.5,-553.9],[1305.6,-562.5],[1305.7,-566.5],[1300.1,-566.7],[1289.9,-567]];

function offices(f,i){
  const w=f.width,n=({0:3,3:4,5:4,6:11,7:3,8:10,9:7})[i];
  if(!n){f.panel(0,w,-.155,12.55,0,granite);return;}
  const shopfront=i===6||i===7||i===8;
  for(let j=0;j<n;j++){
    const a=w*j/n,b=w*(j+1)/n,l=a+.293,r=b-.293;
    const door=i===6&&j===3;
    f.panel(a,l,-.147,12.55,0,granite);
    f.panel(r,b,-.147,12.55,0,granite);
    f.panel(l,r,-.147,.115,0,granite);
    if(shopfront){
      if(door){
        shop(f,l,r,3.934,2,true);
        f.ledge(a,b,3.934,4.52,-.063,.114,dark);
        letters(f,'736',(a+b)/2,4.019,.975,.343,.139,gold);
      }else{
        opening(f,l,r,.115,3.934,.627,granite);
        f.panel(l,r,.115,3.934,-.627,smoke);
        f.panel(l,r,3.221,3.292,-.601,alloy);
        f.panel((l+r)*.5-.052,(l+r)*.5+.052,.115,3.934,-.587,alloy);
        f.ledge(l,r,3.934,4.52,-.132,.074,i===6&&j===8?red:steel);
      }
    }else{
      f.panel(l,r,.115,4.52,0,granite);
      if(i===9&&j===3){
        f.panel(l,r,.147,3.64,.057,steel);
        for(let q=0;q<11;q++)f.panel(l,r,.207+q*.291,.283+q*.291,.103,alloy);
      }
    }
    if(i===6){
      if(j===0)letters(f,'SPA',(a+b)/2,4.047,1.132,.312,.097,gold);
      f.ledge(a+.071,l,.04,11.619,-.024,.115,granite);
    }
    if(shopfront||i===5){
      ribbon(f,l,r,4.52,11.52,2,2,rose,granite,.906);
      for(const h of [6.633,10.023])f.panel(l,r,h,h+.082,.034,granite);
      f.panel(l,r,11.52,12.55,0,granite);
    }else f.panel(l,r,4.52,12.55,0,cocoa);
  }
  f.ledge(0,w,12.268,12.55,-.058,.189,granite);
}

function bands(f,z,h,n,m=shell){
  f.panel(0,f.width,z,h,0,sea);
  f.panel(0,.083,z,h,.042,steel);
  for(let j=0;j<n;j++){
    const lo=z+(h-z)*j/n;
    f.panel(0,f.width,lo,lo+.429,.044,m);
  }
}

function flank(f,z,h,n){
  const w=f.width;
  const l=w*.41,r=w*.592;
  loggia(f,0,l,z,h,n,shell,1.452,.286);
  f.panel(l,r,z,h,0,shell);
  loggia(f,r,w,z,h,n,shell,1.452,.236);
}

function conservatoryLower(){
  const z=12.55,h=25.97;
  faces(verandas,(f,i)=>{
    const w=f.width;
    if(i===12)ribbon(f,0,w,z,h,4,5,sea,cocoa,.516);
    else if(i===10||i===14)loggia(f,0,w,z,h,4,shell,1.512,.952);
    else if(i===9||i===17)loggia(f,0,w,z,h,4,shell,1.061,.218);
    else if(i===31||i===32)bands(f,z,h,4);
    else if(i===24||i===26||i===30)loggia(f,0,w,z,h,4,shell,1.218,.288);
    else if(w>3.031)ribbon(f,0,w,z,h,4,Math.ceil(w/1.54),i===0?smoke:sea,cocoa,.707);
    else f.panel(0,w,z,h,0,shell);
    f.panel(0,w,h-.592,h,.042,shell);
  });
  terrace(verandas,withBump,h);
}

function conservatoryCore(){
  const z=25.97,h=55.83;
  faces(middle,(f,i)=>{
    const w=f.width;
    if(i===8||i===12)loggia(f,0,w,z,h,10,shell,1.413,.315);
    else if(i===10||i===32||i===19||i===25)ribbon(f,0,w,z,h,10,Math.ceil(w/1.192),sea,cocoa,.441);
    else if(i===0){
      const back=39.565;
      flank(f,back,h,5);
      f.panel(0,1.34,z,back,0,shell);
      ribbon(f,8.48,w,z,back,5,4,sea,cocoa,.63);
      for(let j=0;j<3;j++){
        const g=segment(bump[j],bump[j+1]);
        if(j===1)ribbon(g,0,g.width,z,back,5,5,smoke,cocoa,.566);
        else g.panel(0,g.width,z,back,0,shell);
      }
      plate(bump,back,gravel);
    }
    else if(i===2||i===21||i===13||i===7)loggia(f,0,w,z,h,10,shell,1.33,.258);
    else if(i===1||i===37||i===30||i===4)ribbon(f,0,w,z,h,10,Math.ceil(w/1.424),smoke,shell,.637);
    else if(i===27||i===29||i===26||i===28)bands(f,z,h,10);
    else f.panel(0,w,z,h,0,shell);
  });
  terrace(middle,conservatory,h);
}

function conservatoryUpper(){
  const z=55.83,h=77.6;
  faces(conservatory,(f,i)=>{
    const w=f.width;
    if(i===16)ribbon(f,0,w,z,h,7,5,sea,cocoa,.463);
    else if(i===14||i===18)loggia(f,0,w,z,h,7,shell,1.287,.711);
    else if(i===5||i===7||i===29||i===33)loggia(f,0,w,z,h,7,shell,1.255,.213);
    else if(i===1||i===13||i===19||i===34||i===35||i===36)bands(f,z,h,7);
    else if(w>2.612)ribbon(f,0,w,z,h,7,Math.ceil(w/1.451),i===40?smoke:sea,cocoa,.563);
    else f.panel(0,w,z,h,0,shell);
  });
  terrace(conservatory,attic,h);
  faces(attic,(f,i)=>{
    const w=f.width;
    if(i===11)ribbon(f,0,w,h,86.67,3,8,sea,cocoa,.408);
    else if(w>2.8)ribbon(f,0,w,h,86.67,3,Math.ceil(w/1.461),sea,cocoa,.551);
    else f.panel(0,w,h,86.67,0,shell);
    f.panel(0,w,86.253,86.67,.073,shell);
  });
  terrace(attic,machine,86.67);
}

function conservatoryPlant(){
  faces(machine,(f,i)=>{
    const w=f.width;
    f.panel(0,w,86.67,95.11,0,shell);
    f.ledge(0,w,94.755,95.11,-.021,.119,coping);
    if(i===2||i===3)return;
    const a=i===0?.58:w*.149,b=i===0?5.67:w*.829;
    f.panel(a,b,88.076,93.639,.064,shade);
    for(let j=0;j<14;j++)f.panel(a,b,88.182+j*.386,88.338+j*.386,.099,steel);
  });
  plate(machine,95.11,coping);
  // The aerial shows four extract caps on the open western strip.
  for(const x of [1291.283,1293.484])for(const y of [-557.24,-561.814]){
    rod(v(x,y,95.11),v(x,y,95.724),.741,steel,9);
    rod(v(x,y,95.724),v(x,y,95.9),.819,coping,9);
  }
}

export function buildConservatory(){
  group('736 Bay / Conservatory Tower and granite shopping arcade');
  faces(arcade,offices);
  terrace(arcade,verandas,12.55);
  conservatoryLower();
  conservatoryCore();
  conservatoryUpper();
  conservatoryPlant();
}

export function bayGerrard(){
  buildPenrose();
  buildConservatory();
}
