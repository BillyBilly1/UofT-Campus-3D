// 93 Grenville, The Sound Post. The brick return and double columns are
// visible at 1049–1057 s in the May 17 walk. The community association's
// earlier straight-on portrait supplies the wood door and attic dormer.
import {
  B, M, v, Z, group, faces, segment, shift, rectangle, plate, reveal,
  place, tri, quad, rod, letters, lamp, metal, brass, bronze, charcoal, ash,
} from '../../park-east/common.js';
import { typeLine } from '../../bloor-annex/shop-type.js';
import { parkStairs, stair, stairFrame } from './entries.js';
import { chimney } from '../../park-east/heritage.js';
import { block } from '../../../../../engine/geometry/context.js';
const brick = new M(0x904736,.0215), course = new M(0x653325,.0215),
  beryl = new M(0x4e5943,.0218), pale = new M(0x99b293,.0218),
  edge = new M(0x758169,.0218), jamb = new M(0x342923,.0218),
  lumber = new M(0x524339,.0218), cellar = new M(0x653b31,.0215),
  zinc = new M(0x6f6b61,.45), eaves = new M(0x4a4b43,.0218),
  tile = new M(0x4c4b48,.0219), cream = new M(0xe3d2a5,.0216),
  pane = new M(0x819797,-7), glaze = new M(0xc3d8ce,-6),
  gold = new M(0xe6b75e,.43), sienna = new M(0x72402d,.0218);
const x0=1162.10,x1=1169.77,y0=-341.4,y1=-330.626;
function fascia(f){
  const a=.662,b=4.706,d=.202;
  f.ledge(a,b,4.084,4.883,.021,d,sienna);
  for(const x of [a,b])f.ledge(x-.031,x+.031,4.071,4.894,d,d+.043,gold);
  for(const z of [4.083,4.852])f.ledge(a,b,z,z+.034,d,d+.048,gold);
  place(f.at(3.114,4.529,d+.039),f.u.scale(-1),()=>
    typeLine('the sound post',0,0,0,2.751,.314,cream,4,.019,sienna,.091));
  letters(f,'VIOLIN DEALERS RESTORERS MAKERS',3.14,4.185,2.671,.074,d+.042,gold);
  // Violin silhouette, in local coordinates on the right of the sign.
  const edge=[[0,.163],[.071,.226],[.158,.228],[.23,.172],[.285,.149],
    [.341,.168],[.414,.203],[.471,.194],[.54,.144],[.561,.065]];
  for(const s of [-1,1]){
    const pt=(x,z)=>f.at(.818+x,4.488+s*z,d+.047);
    for(let i=1;i<edge.length;i++){
      const [a,l]=edge[i-1],[b,h]=edge[i];
      if(s>0)quad(pt(b,0),pt(a,0),pt(a,l),pt(b,h),gold);
      else quad(pt(a,0),pt(b,0),pt(b,h),pt(a,l),gold);
    }
  }
  f.panel(1.326,1.761,4.465,4.511,d+.049,gold);
  f.panel(1.679,1.749,4.415,4.554,d+.054,gold);
}
function turned(t,z,top){
  const heights=[0,.089,.127,.197,.224,top-z-.269,top-z-.214,top-z-.137,top-z-.097,top-z-.053,top-z];
  const radii=[.144,.144,.116,.121,.092,.081,.109,.121,.106,.141,.144];
  for(let k=1;k<heights.length;k++)
    rod(t.add(Z.scale(z+heights[k-1])),t.add(Z.scale(z+heights[k])),radii[k-1],pale,10,radii[k]);
}
function porch(){
  const p=parkStairs.sound,f=stairFrame(p),z=p.base+p.count*p.rise;
  stair(p,lumber,beryl);
  const runner=new M(0x967858,.0218);
  f.ledge(p.half-.562,p.half+.562,z+.003,z+.016,-.064,p.depth+.029,runner);
  for(let i=0;i<p.count;i++) {
    const d=p.depth+i*p.tread,top=z-p.rise*i;
    f.ledge(p.half-.562,p.half+.562,top-p.rise,top+.015,d-.016,d+.036,runner);
    if(i>0)f.ledge(p.half-.562,p.half+.562,top+.003,top+.016,d-p.tread,d+.038,runner);
  }
  const x=p.half,r=x+.298;
  // Two fluted pairs to either side of the steps. The capitals under
  // the door surround meet the same architrave as the outer front row.
  for(const s of [-1,1]) {
    const at=x+s*(p.half-.098), sep=s*.324;
    const a=at+sep*.5;
    f.ledge(a-.322,a+.322,.153,z-.04,.04,p.depth-.021,beryl);
    f.ledge(a-.351,a+.351,z-.093,z+.014,.008,p.depth+.013,edge);
    for(const q of [at,at+sep]) turned(f.at(q,0,p.depth-.152),z,4.082);
    f.ledge(a-.147,a+.145,z,4.086,-.113,.132,beryl);
    // Side balusters line the porch, then follow the pitch of the flight.
    for(let j=0;j<8;j++) {
      const d=.163+j*.151;
      f.ledge(a-.026,a+.026,z,z+.788,d,d+.043,beryl);
    }
    f.ledge(a-.057,a+.057,z+.758,z+.853,.119,p.depth-.241,beryl);
    for(let i=0;i<p.count;i++) {
      const d=p.depth+i*p.tread,low=z-p.rise*i;
      const w=(i===0||i===p.count-1)?.068:.036;
      f.ledge(at-w,at+w,low-.05,low+.916,d-.105,d+w,beryl);
      if(i===p.count-1) {
        f.ledge(at-.086,at+.086,low+.901,low+1.047,d-.109,d+.081,edge);
        rod(f.at(at,low+1.04,d),f.at(at,low+1.132,d),.081,beryl,5,.037);
      }
    }
    rod(f.at(at,z+.918,p.depth-.099),f.at(at,p.base+p.rise+.922,p.depth+(p.count-1)*p.tread),
      .059,beryl,6);
  }
  const g=shift(f,p.depth+.082);
  g.ledge(x-r,x+r,4.066,4.579,-p.depth-.227,.051,eaves);
  g.ledge(x-r-.112,x+r+.112,4.571,4.683,-p.depth-.321,.148,beryl);
  g.ledge(x-r-.03,x+r+.03,4.082,4.201,-p.depth-.143,.117,beryl);
  for(let j=0;j<22;j++) {
    const c=x-r+.076+(2*r-.12)*j/21;
    g.ledge(c-.028,c+.029,4.494,4.577,.063,.132,edge);
  }
  const ledge=(t,z,offset)=>g.at(x+t,z,offset);
  tri(ledge(r,4.664,.071),ledge(-r,4.664,.071),ledge(0,5.233,.071),beryl);
  tri(ledge(r-.232,4.726,.087),ledge(-r+.232,4.726,.087),ledge(0,5.147,.087),edge);
  for(const s of [-1,1]) {
    const peak=ledge(0,5.269,.176),foot=ledge(s*(r+.14),4.67,.176);
    rod(peak,foot,.072,beryl,5);
    rod(ledge(0,5.186,.151),ledge(s*(r+.064),4.627,.151),.028,pale,5);
    const behind=-p.depth-.297;
    const a=ledge(0,5.269,behind),b=ledge(s*(r+.14),4.67,behind);
    if(s===1)quad(peak,a,b,foot,tile);
    else quad(peak,foot,b,a,tile);
  }
  g.ledge(x-.307,x+.307,4.029,4.066,-1.268,-.981,lamp);
  // Recess the actual timber door. Central glazing has a deep rear hall.
  f.ledge(x-.817,x+.817,z,1.646,-.22,.07,beryl);
  for(const s of [-1,1]) {
    const c=x+s*.691;
    f.ledge(c-.139,c+.139,z,4.107,-.253,.05,jamb);
    f.ledge(c-.071,c+.071,z+.023,4.06,-.074,.119,lumber);
  }
  f.ledge(x-.587,x+.587,1.64,2.538,-.16,-.047,jamb);
  for(let i=0;i<3;i++) {
    const t=1.723+i*.263;
    f.ledge(x-.465,x+.465,t,t+.204,-.061,-.004,lumber);
    f.ledge(x-.393,x+.393,t+.038,t+.169,-.009,.017,jamb);
  }
  reveal(f,x-.561,x+.561,2.527,3.601,{frame:jamb,glass:glaze,blind:false,plane:-.11,depth:1.764,tint:0x463c30});
  f.ledge(x-.582,x+.582,3.601,4.064,-.174,-.041,jamb);
  f.ledge(x-.443,x+.443,3.676,3.939,-.07,.004,lumber);
  f.panel(x-.247,x+.247,2.735,3.331,-.043,cream);
  f.ledge(x-.181,x+.186,2.306,2.414,.019,.041,brass);
  f.panel(x-.13,x+.13,2.349,2.381,.056,jamb);
  f.ledge(x-.551,x-.463,2.044,2.485,-.02,.039,bronze);
  f.ledge(x+.588,x+.717,2.596,2.823,.119,.161,zinc);
  letters(f,'93',x,3.736,.224,.13,.044,gold);
  rod(f.at(x-.464,2.364,.019),f.at(x-.464,2.364,.115),.045,brass,8,.071);
}
function store(f){
  const a=1.613,b=4.462;
  f.panel(0,a,-.127,4.941,0,brick);
  f.panel(b,5.227,-.127,4.941,0,brick);
  f.panel(6.857,f.width,-.127,4.941,0,brick);
  f.panel(5.227,6.857,-.127,1.442,0,cellar);
  f.panel(5.227,6.857,4.029,4.941,0,brick);
  f.panel(a,b,-.12,.104,0,cellar);
  reveal(f,a,b,.104,.889,{glass:glaze,frame:beryl,depth:1.618,divisions:3,blind:false,
    sill:false,tint:0x70634c});
  f.panel(a,b,.889,1.62,0,cellar);
  for(const x of [1.82,2.884,3.896])f.panel(x-.193,x+.193,.238,.702,-.496,cream);
  for(let j=0;j<12;j++) {
    const x=a+(b-a)*j/12,u=a+(b-a)*(j+1)/12;
    const z=.754+.132*Math.sin(j*Math.PI/12),t=.754+.132*Math.sin((j+1)*Math.PI/12);
    quad(f.at(u,t,.013),f.at(x,z,.013),f.at(x,.89,.013),f.at(u,.89,.013),cellar);
    rod(f.at(x,z,.075),f.at(u,t,.075),.044,beryl,6);
  }
  f.panel(a,b,3.834,4.941,0,brick);
  reveal(f,a,b,1.62,3.834,{glass:glaze,frame:beryl,divisions:2,transom:.763,
    depth:2.807,plane:-.169,blind:false,tint:0x885e44});
  f.ledge(a-.129,b+.127,1.501,1.645,-.233,.124,ash);
  f.ledge(a-.138,b+.144,3.829,4.061,-.227,.039,course);
  for(let j=0;j<12;j++){
    const x=a+(b-a)*j/12,u=a+(b-a)*(j+1)/12;
    const z=3.698+.127*Math.sin(j*Math.PI/12),t=3.698+.127*Math.sin((j+1)*Math.PI/12);
    quad(f.at(u,t,-.046),f.at(x,z,-.046),f.at(x,3.844,-.046),f.at(u,3.844,-.046),course);
    rod(f.at(x,z,.017),f.at(u,t,.017),.039,beryl,6);
  }
  f.panel(a+.132,b-.115,2.313,3.269,-.451,new M(0x9d9e83,.0218));
  f.panel(a+.132,b-.115,2.299,2.353,-.41,beryl);
  for(let j=0;j<3;j++) {
    const z=1.679+j*.591;
    f.ledge(a+.025,b-.031,z,z+.07,-2.65,-1.913,lumber);
    for(let i=0;i<14;i++) {
      const l=a+.102+i*.188;
      f.ledge(l,l+.158,z+.071,z+.394,-2.451,-2.127,[cream,sienna,edge][Math.floor(i/5)]);
    }
  }
  f.ledge(1.871,4.179,.936,1.381,.026,.103,sienna);
  for (const h of [.946,1.346])f.ledge(1.871,4.179,h,h+.028,.097,.127,gold);
  place(f.at(3.026,1.172,.141),f.u.scale(-1),()=>
    typeLine('STRING MUSIC & BOOKS',0,0,0,2.072,.138,gold,3,0));
  rod(f.at(1.091,1.281,.049),f.at(1.091,1.459,.184),.066,charcoal,6);
  rod(f.at(1.091,1.192,.185),f.at(1.091,1.329,.175),.097,lamp,8,.071);
  fascia(f);
  porch();
}
function sash(f,x,r,z,t,key=false,blind=false) {
  reveal(f,x-r,x+r,z,t,{glass:pane,frame:jamb,plane:-.169,depth:1.736,
    divisions:1,transom:.487,sill:false,blind:false,tint:0x544537});
  for(const u of [x-r,x+r]) f.ledge(u-.038,u+.038,z-.046,t+.051,-.216,-.043,jamb);
  f.ledge(x-r-.086,x+r+.094,z-.117,z+.028,-.215,.107,lumber);
  f.ledge(x-r-.057,x+r+.051,t-.041,t+.081,-.203,.024,jamb);
  f.ledge(x-r,x+r,(z+t)*.5-.063,(z+t)*.5+.019,-.199,-.066,jamb);
  f.ledge(x-r-.094,x+r+.091,t+.081,t+.287,-.046,.047,course);
  if(key) {
    const at=(u,h)=>f.at(x+u,t+h,.079);
    quad(at(.119,.063),at(-.119,.063),at(-.169,.527),at(.169,.527),cream);
  }
  if(blind)f.panel(x-r+.069,x+r-.071,z+.865,t-.058,-.334,new M(0xb7b391,.0218));
}
function run(f,z,t,lo,hi,pts) {
  let a=0;
  for(const [x,r,key,blind] of pts) {
    const l=x-r,b=x+r;
    f.panel(a,l,z,t,0,brick);
    f.panel(l,b,z,lo,0,brick);
    f.panel(l,b,hi,t,0,brick);
    sash(f,x,r,lo,hi,key,blind);
    a=b;
  }
  f.panel(a,f.width,z,t,0,brick);
}
function eave(f,z,n) {
  f.ledge(-.172,f.width+.177,z-.197,z+.028,-.12,.267,eaves);
  f.ledge(-.332,f.width+.328,z+.026,z+.153,-.09,.374,zinc);
  for(let i=0;i<n;i++) {
    const x=f.width*(i+.5)/n;
    f.ledge(x-.078,x+.078,z-.318,z-.176,-.011,.263,jamb);
    f.ledge(x-.053,x+.053,z-.429,z-.293,-.014,.141,lumber);
  }
}
function upperRoof(){
  const x=(x0+x1)/2, top=11.85,z=8.197;
  const a=v(x0-.333,y0-.341,z),b=v(x1+.334,y0-.34,z),
    c=v(x1+.344,y1+.354,z),d=v(x0-.341,y1+.35,z),
    p=v(x,y0+2.228,top),q=v(x,y1-3.523,top);
  tri(a,b,p,tile);
  quad(b,c,q,p,tile);
  quad(d,a,p,q,tile);
  tri(c,d,q,tile);
  for(const [m,n] of [[a,p],[b,p],[p,q],[c,q],[d,q]])rod(m,n,.049,eaves,6);
  const g=segment([x-1.748,y1-.102],[x+1.748,y1-.102]);
  for(const [u,w] of [[0,.262],[.919,1.113],[2.377,2.571],[3.234,3.496]])
    g.ledge(u,w,z,10.093,-.143,.026,beryl);
  for(const [u,w] of [[.262,.919],[1.113,2.377],[2.571,3.234]]) {
    g.panel(u,w,z,8.388,0,beryl);
    reveal(g,u,w,8.388,9.983,{glass:pane,frame:beryl,depth:.864,plane:-.101,
      transom:.624,sill:false,blind:false,tint:0x50453a});
    g.ledge(u,w,9.982,10.096,-.178,.052,beryl);
  }
  for(const x of [.149,1.019,2.449,3.362]) {
    g.ledge(x-.041,x+.041,8.234,10.111,-.084,.114,edge);
    for(const h of [8.206,8.348,9.876,10.004])
      g.ledge(x-.069,x+.069,h,h+.089,.015,.157,pale);
  }
  g.ledge(-.127,g.width+.124,10.084,10.281,-.207,.189,eaves);
  const L=g.at(-.187,10.292,.173),R=g.at(g.width+.187,10.292,.173),
    D=g.at(g.width/2,11.497,-1.439),U=g.at(g.width/2,11.497,-2.981),
    E=g.at(-.187,10.292,-2.934),F=g.at(g.width+.187,10.292,-2.934);
  tri(R,L,D,tile);
  quad(E,U,D,L,tile);
  quad(F,R,D,U,tile);
  for(const s of [-1,1]) {
    const c=s<0?0:g.width;
    const p=(z,d)=>g.at(c,z,d);
    const verts=[p(8.197,0),p(10.409,0),p(10.409,-2.881),p(8.197,-2.881)];
    quad(...(s>0?verts:verts.reverse()),eaves);
    for(let j=0;j<9;j++) {
      const y=y1-.238-j*.301;
      const u=x+s*1.749;
      B(u-.015,y-.037,8.421,u+.018,y+.028,10.186,beryl);
    }
  }
  for(const [m,n] of [[L,D],[R,D],[D,U],[L,E],[R,F]])rod(m,n,.037,eaves,6);
  chimney(1162.889,-336.094,.761,10.434,brick,2,true);
  // Small skylight on the eastern slope above the repair shop.
  const at=(dx,dy,d=.016)=>v(x+dx,-336.018+dy,top-(top-z)*dx/(x1+.344-x)+d);
  quad(at(.93,-.477),at(1.887,-.477),at(1.887,.477),at(.93,.477),pane);
  for(const u of [.91,1.41,1.913]) rod(at(u,-.49,.04),at(u,.49,.04),.046,zinc,5);
  for(const t of [-.484,.488]) rod(at(.881,t,.041),at(1.948,t,.041),.048,zinc,5);
}
function rear(){
  const p=[[1162.62,-341.4],[1169.46,-341.4],[1169.44,-348.34],[1164.36,-348.33],
    [1164.38,-342.79],[1162.62,-342.79]];
  faces(p,(f,i)=>{
    if(i===0)return;
    const w=f.width;
    f.panel(0,w,-.088,.624,0,cellar);
    if(i===2){
      f.panel(0,.316,.617,3.541,0,brick);
      f.panel(.316,1.538,.141,2.597,.036,jamb);
      f.ledge(.423,1.434,.217,2.504,.036,.128,lumber);
      f.panel(.56,1.301,1.269,2.291,.137,pane);
      f.ledge(.491,.641,.932,1.023,.134,.241,brass);
      f.ledge(.21,1.682,2.597,2.729,-.035,.378,ash);
      f.panel(.316,1.538,2.597,3.542,0,brick);
      f.panel(1.538,2.661,.621,3.542,0,brick);
      f.panel(3.902,w,.621,3.542,0,brick);
      f.panel(2.661,3.902,.622,1.192,0,brick);
      f.panel(2.661,3.902,2.791,3.542,0,brick);
      sash(f,3.2815,.6205,1.192,2.791);
      run(f,3.541,6.867,4.268,5.982,[[.984,.491],[3.25,.541]]);
    } else if(i===1||i===3) {
      run(f,.624,3.541,1.206,2.903,[[1.125,.484],[3.706,.491]]);
      run(f,3.541,6.867,4.168,6.025,[[1.125,.484,false,true],[3.706,.491]]);
    } else f.panel(0,w,.624,6.867,0,brick);
    f.ledge(-.074,w+.071,6.797,6.921,-.149,.111,zinc);
  });
  plate(p,6.813,ash);
  const drain=segment(p[2],p[3]);
  rod(drain.at(4.771,.207,.088),drain.at(4.771,6.786,.088),.059,zinc,7);
  for(const h of [.43,3.041,6.412]) drain.ledge(4.654,4.898,h,h+.072,.017,.153,lumber);
  drain.ledge(.186,1.786,2.801,2.986,-.052,.572,eaves);
  drain.ledge(.664,1.292,2.756,2.798,.097,.377,lamp);
  drain.ledge(2.194,2.533,.793,1.453,-.034,.184,zinc);
  drain.ledge(2.211,2.518,.857,1.36,.181,.223,metal);
  B(1165.086,-345.63,6.807,1166.475,-344.217,7.031,zinc);
  B(1165.169,-345.56,7.027,1166.382,-344.296,7.089,lumber);
  rod(v(1167.773,-344.612,6.803),v(1167.773,-344.612,7.436),.162,zinc,10);
  rod(v(1167.773,-344.612,7.433),v(1167.773,-344.612,7.544),.241,metal,10,.148);
  for(let j=0;j<5;j++)B(1164.56,-348.119+j*1.299,6.812,1169.274,-348.09+j*1.299,6.827,eaves);
}
function areaway(){
  const dark=new M(0x332c28,.0214),pots=new M(0x574433,.0218),leaves=new M(0x4c7137,.0217);
  // The open stairwell is protected on three sides. It has no entering
  // trigger, so a player meets the rail and the closed basement landing.
  B(1162.368,-330.62,.014,1166.817,-328.473,.179,dark);
  block(1162.337,-330.62,1166.899,-328.464);
  for(const [a,b,n] of [
    [[1162.29,-330.41],[1162.29,-328.403],7],
    [[1162.29,-328.403],[1166.826,-328.403],18],
    [[1166.826,-328.403],[1166.826,-330.41],7],
  ]){
    const f=segment(a,b);
    for(let i=0;i<=n;i++) {
      const x=f.width*i/n,k=i===0||i===n?.067:.024;
      f.ledge(x-k,x+k,.162,1.099,-k,k,beryl);
    }
    f.ledge(-.034,f.width+.036,1.047,1.128,-.046,.051,beryl);
    f.ledge(-.023,f.width+.035,.274,.336,-.049,.056,beryl);
  }
  for(const x of [1162.67,1166.103]) {
    B(x-.394,-328.66,.786,x+.397,-328.291,1.058,pots);
    B(x-.433,-328.703,1.05,x+.431,-328.263,1.126,lumber);
    B(x-.364,-328.652,1.114,x+.361,-328.306,1.216,leaves);
  }
}
export function soundpost(){
  group('93 Grenville / The Sound Post porch, attic and repair shop');
  faces(rectangle(x0,y0,x1,y1),(f,i)=>{
    const w=f.width;
    if(i===1){
      store(f);
      run(f,4.941,8.052,5.084,7.147,[[1.371,.566,true],[3.676,.584,true],[6.119,.581,true]]);
    } else if(i===3) {
      f.panel(0,w,.112,6.842,0,brick);
      f.panel(0,w,6.842,8.052,0,course);
    } else {
      f.panel(0,w,-.114,1.151,0,cellar);
      run(f,1.151,4.743,1.784,3.632,i===2?[[7.968,.504]]:[[2.167,.467],[4.313,.467]]);
      run(f,4.743,8.052,5.42,7.047,i===2?[[7.981,.477,false,true]]:[[2.167,.467],[4.313,.467]]);
      f.ledge(0,w,1.075,1.192,-.045,.074,course);
      const x=i===2?2.73:w-.191;
      rod(f.at(x,.227,.096),f.at(x,7.881,.096),.054,zinc,7);
      for(const z of [1.63,3.418,6.978]) f.ledge(x-.097,x+.091,z,z+.077,-.03,.168,jamb);
    }
    eave(f,8.045,i%2?10:12);
  });
  upperRoof();
  rear();
  areaway();
}
