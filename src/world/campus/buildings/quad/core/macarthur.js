// Alexander McArthur House, 117 St George. The design drawing (Toronto
// Heritage Planning report, p.36) shows a round light at the south bay.
// Use the canted sash and balcony that survived into the p.45 photographs.
import { B, M, group, v, quad, tri, rod, segment, shift, plate, letters, reveal, emitter } from '../../park-east/common.js';
import { housesPlace, Hosta, Striped, Box, Ivy } from '../../../landscape/house-flora.js';
import { mac } from '../../../../../simulation/campus/quad-core.js';
import { cut, warm, joint, shadow, brick, walnut, teak, slate, lead, iron, ivory, zinc, brass, base, hearth, sides,
  rock, cutWall, doubleHung, sill, lintel, string, pipe, rake, rail, stack, compass, roofFace, runs, tympanum } from './joinery.js';
const clap = new M(0x914831,.0218), dark = new M(0x603425,.0218), shingle = new M(0xaa5c40,.0218),
  sash = new M(0x986f4e,.0218), sage = new M(0xb4b490,.0218), brassLeaf = new M(0xb4a375,.39);
const sillHeight=mac.grade + mac.step*mac.count, cx=mac.centre-490.85;
function capital(f,x,z,d,r){
  const stone=(lo,hi,w,a,b=warm)=>rod(f.at(x,z+lo,d),f.at(x,z+hi,d),r*w,b,16,r*a);
  stone(-.62,-.56,1.15,1.15);stone(-.56,-.50,1.05,1.32);stone(-.50,-.18,1.22,1.76);
  stone(-.18,-.128,1.76,1.76,cut);
  f.ledge(x-r*1.78,x+r*1.78,z-.14,z-.05,d-r*1.81,d+r*1.81,warm);
  f.ledge(x-r*1.94,x+r*1.94,z-.05,z,d-r*1.94,d+r*1.94,cut);
  // Paired carved leaves turn around the bell, below the square abacus.
  for(let i=0;i<14;i++){
    const pt=(k,w,h)=>f.at(x+Math.sin(k*Math.PI/7)*r*w,z+h,d+Math.cos(k*Math.PI/7)*r*w);
    const p=pt(i,1.31,-.485),q=pt(i-.43,1.7,-.29),u=pt(i+.43,1.7,-.29),
      e=pt(i,1.99,-.205),n=pt(i,1.91,-.31);
    tri(p,q,n,cut);tri(n,q,e,warm);tri(p,n,u,warm);tri(n,e,u,cut);
  }
}
function pillar(f,x,d,b,t,r) {
  f.ledge(x-r*1.61,x+r*1.61,b,b+.29,d-r*1.6,d+r*1.6,warm);
  for(const [z,h,s,e] of [[b+.29,b+.38,1.42,1.42],[b+.38,b+.454,1.27,1.08],[b+.454,t-.59,1.09,1],[t-.69,t-.645,1.06,1.06]]) {
    rod(f.at(x,z,d),f.at(x,h,d),s*r,cut,18,e*r);
  }
  capital(f,x,t,d,r);
}
function door(f) {
  const a=cx-1.04,b=cx+1.04,t=sillHeight;
  reveal(f,a,b,t,4.39,{plane:-.5,depth:2.37,frame:walnut,divisions:2,transom:.812,blind:false,sill:false,tint:0x382c23});
  for(const s of sides){
    const c=cx+.51*s;
    f.ledge(c-.504,c+.504,t,t+1.059,-.51,-.415,walnut);
    for(const j of sides){
      const p=c+j*.206;
      f.ledge(p-.168,p+.168,t+.136,t+.96,-.426,-.387,teak);
      f.ledge(p-.135,p+.135,t+.18,t+.916,-.391,-.35,walnut);
      f.ledge(c+j*.435-.079,c+j*.435+.079,t,t+2.44,-.53,-.357,walnut);
    }
    for(const h of [t+1.035,t+2.286])f.ledge(c-.46,c+.46,h,h+.123,-.512,-.349,walnut);
    const x=c-s*.389;
    f.ledge(x-.036,x+.036,t+.84,t+1.24,-.38,-.319,brass);
    rail(f,x,t+.89,x,t+1.18,-.268,.026,brass,8);
    for(const h of [.89,1.18])rod(f.at(x,t+h,-.33),f.at(x,t+h,-.268),.026,brass,7);
    f.ledge(cx+s*1.11-.105,cx+s*1.11+.105,t,4.46,-.52,.081,walnut);
  }
  f.ledge(a-.195,b+.195,4.32,4.47,-.49,.11,teak);
  f.ledge(cx-.194,cx+.194,4.692,4.814,.536,.934,new M(0xffd892,1.34));
  emitter(f.at(cx,4.577,.754),5.4,48,0xffd492);
  for (const x of [cx-.533,cx+.533]){
    f.ledge(x-.27,x+.271,2.232,2.286,-1.14,-.716,teak);
    f.ledge(x-.196,x+.197,3.979,4.034,-1.614,-1.081,new M(0xfad7ac,1.22));
  }
  // Square landing and seven independent nosings. The central handrail
  // leaves a usable path on both sides. Collision reads the same section.
  for(let j=0;j<mac.count;j++){
    const x=mac.start+j*mac.run,h=mac.grade+(j+1)*mac.step;
    B(x,mac.centre-mac.half,.081,x+mac.run+.016,mac.centre+mac.half,h-.038,warm);
    B(x-.021,mac.centre-mac.half,h-.038,x+mac.run+.012,mac.centre+mac.half,h,cut);
  }
  const end=mac.start+mac.count*mac.run;
  B(end,mac.centre-1.81,.074,mac.back,mac.centre+1.81,t,cut);
  for(const s of sides){
    const a=mac.centre+s*1.27,b=mac.centre+s*1.874;
    B(mac.start-.12,a,.063,480.94,b,t-.01,joint);
    const p=segment([mac.start-.12,Math.min(a,b)],[mac.start-.12,Math.max(a,b)]);
    rock(p,0,p.width,.12,t,[],.28);
    const side=segment(s>0?[mac.start-.12,b]:[479.66,b],s>0?[479.66,b]:[mac.start-.12,b]);
    rock(side,0,side.width,.113,t-.04);
    B(mac.start-.22,a-.046,t-.065,480.16,b+.046,t+.062,cut);
    pillar(f,cx+1.478*s,1.31,t,4.82,.234);
  }
  for(const j of [.14,3.28,6.84]) {
    const u=mac.start+j*mac.run;
    rod(v(u,mac.centre,mac.grade+Math.floor(j)*mac.step),v(u,mac.centre,mac.grade+.974+j*mac.step),.022,iron,8);
  }
  rod(v(mac.start-.158,mac.centre,mac.grade+.897),v(end,mac.centre,t+.976),.035,iron,9);
  rod(v(end,mac.centre,t+.976),v(end+.26,mac.centre,t+.976),.035,iron,9);
  // Dressed plinth and brass Woodsworth plate on the southern cheek.
  B(477.25,497.37,.075,478.31,499.292,1.273,joint);
  const sign=segment([477.25,497.37],[477.25,499.292]);
  rock(sign,0,sign.width,.118,1.25);
  B(477.128,497.33,1.248,478.36,499.29,1.334,cut);
  sign.ledge(.225,1.579,.623,1.177,.076,.157,brassLeaf);
  letters(sign,'WOODSWORTH',.902,1.003,1.151,.098,.165,iron);
  letters(sign,'COLLEGE',1.057,.846,.835,.104,.165,iron);
  letters(sign,'UNIVERSITY OF TORONTO',.902,.68,1.129,.051,.165,iron);
  for(let x=471.3;x<477.309;x+=1.16){
    for(const s of sides)B(x,mac.centre+s*1.32,.09,Math.min(x+1.146,477.319),mac.centre+s*.006,mac.grade,new M(0xb7b0a4,.0214));
  }
}
function balcony(f) {
  const l=cx-1.988,r=cx+1.988;
  f.ledge(l,r,4.819,5.152,-.036,1.792,warm);
  for(let j=-2;j<=2;j++) {
    const x=cx+j*.832;
    for(const [z,u,p,w] of [[4.704,4.824,1.78,.247],[4.584,4.71,1.689,.201],[4.487,4.592,1.595,.154]]) {
      f.ledge(x-w,x+w,z,u,1.173,p,cut);
    }
  }
  f.ledge(l-.091,r+.091,5.152,5.237,-.039,1.91,cut);
  f.ledge(l,r,5.237,5.371,-.034,1.836,warm);
  // Perforated stone parapet. Return both tiers of square openings.
  const face=shift(f,1.837,l,r);
  for(const w of [face,segment([481.13,490.85+l],[479.295,490.85+l]),segment([479.295,490.85+r],[481.13,490.85+r])]){
    const n=w===face?14:6;
    for(const h of [5.36,5.638,5.916]) w.ledge(0,w.width,h,h+.104,-.245,0,cut);
    for(let j=0;j<=n;j++){
      const x=w.width*j/n;
      w.ledge(Math.max(0,x-.064),Math.min(w.width,x+.064),5.445,5.924,-.245,0,warm);
    }
  }
  f.ledge(l-.08,r+.08,6.018,6.135,1.471,1.931,cut);
  const r0=1.498;
  reveal(f,cx-r0,cx+r0,5.41,7.997,{frame:walnut,plane:-.355,depth:1.616,divisions:4,transom:.64,blind:false});
  for(const s of sides) {
    const x=cx+s*.694;
    f.ledge(x-.054,x+.054,5.39,7.227,-.352,-.109,teak);
    f.ledge(cx+1.63*s-.176,cx+1.63*s+.176,5.328,6.774,-.047,.127,warm);
  }
  // Cut back to the arched fanlight, including the soffit.
  for(let i=0;i<26;i++){
    const p=(j,d)=>f.at(cx+r0*Math.cos(Math.PI*j/26),6.747+1.252*Math.sin(Math.PI*j/26),d);
    const t=(j)=>f.at(cx+r0*Math.cos(Math.PI*j/26),8.111);
    quad(p(i,0),p(i+1,0),t(i+1),t(i),warm);
    quad(p(i+1,0),p(i,0),p(i,-.339),p(i+1,-.339),shadow);
  }
  compass(f,cx,6.745,r0,1.252,.262,.155);
  for(const s of sides) {
    const x=cx+1.677*s;
    for(const i of [-1,0,1])rail(f,x+i*.097,6.077,x+i*.097,8.76,1.649,.029,iron,8);
    for(const z of [6.19,6.265,7.944,8.174,8.542])f.ledge(x-.156,x+.156,z,z+.058,1.555,1.736,zinc);
    const hook=(theta,r)=>f.at(x-s*(.404+r*Math.cos(theta)),8.265+r*Math.sin(theta),1.665);
    for(let i=0;i<28;i++)rod(hook(i*.33,.051+i*.0131),hook((i+1)*.33,.051+(i+1)*.0131),.018,zinc,5);
    rail(f,x,7.879,x-s*.859,8.741,1.657,.023,iron);
  }
  for(const [z,d,w,m] of [[8.746,1.859,.163,lead],[8.907,2.022,.091,zinc],[8.995,2.073,.074,lead]]) {
    f.ledge(l-.178,r+.178,z,z+w,-.037,d,m);
  }
  roofFace(f.at(l-.212,9.065,2.08),f.at(r+.212,9.065,2.08),f.at(r+.212,9.421,-.153),f.at(l-.212,9.421,-.153),lead,.44);
}
// Square-cut courses above the fascia change to overlapping clipped butts
// around the dormer. Trim the individual shakes into the rake and windows.
function fishscale(f,l,r,start,shoulder,peak,holes) {
  const mid=(l+r)/2, run=(r-l)/2;
  cutWall(f,l,r,start,shoulder,holes,dark);
  tympanum(f,l,r,shoulder,peak,holes,dark);
  for(let j=0;start+.166*j<peak-.075;j++){
    const z=start+.166*j,t=Math.min(z+.156,peak-.026);
    const w=run*Math.min(1,(peak-t)/(peak-shoulder));
    runs(mid-w,mid+w,z,t,holes,(a,b)=>{
      for(let i=Math.floor((a-l)/.244);i<Math.ceil((b-l)/.244)+2;i++){
        const x=Math.max(a,l+.244*i-(j%2)*.122),u=Math.min(b,l+.244*(i+1)-(j%2)*.122-.006);
        if(u-x<.029) continue;
        const k=Math.min(.047,(u-x)/4),d=.056;
        const left=f.at(x,z+.032,d),right=f.at(u,z+.032,d),m=(i+3*j)%5===0?shingle:clap;
        quad(right,left,f.at(x,t,.024),f.at(u,t,.024),m);
        quad(f.at(u-k,z-.028,d+.008),f.at(x+k,z-.028,d+.008),left,right,m);
      }
    });
  }
}
function gable(f,c,w,shoulder,peak,z,h,run,n=3) {
  const l=c-w*.5,r=c+w*.5,span=n*.993;
  const a=c-span/2,b=c+span/2,holes=[[a,b,z,h]];
  fishscale(f,l,r,9.234,shoulder,peak,holes);
  doubleHung(f,holes[0],ivory,n,.457);
  sill(f,a,b,z,teak,.227);lintel(f,a,b,h,teak,.186);
  for(const x of [a-.058,b+.058])f.ledge(x-.076,x+.076,z-.113,h+.206,-.079,.121,teak);
  f.ledge(a-.261,b+.261,h+.111,h+.183,-.035,.248,lead);
  for(let j=0;j<16;j++) {
    const x=a-.146+(b-a+.29)*j/15;
    f.ledge(x-.049,x+.049,h+.018,h+.116,.123,.218,walnut);
  }
  if(n===3){
    f.wedge(c-.757,c+.757,h+.151,h+.746,.197,teak);
    rake(f,c-.776,c+.776,h+.241,h+.756,.374,.032,lead,lead);
    f.wedge(c-.51,c+.51,h+.208,h+.54,.211,lead);
  }
  rake(f,l-.212,r+.212,shoulder-.095,peak+.102,.283,run,slate,zinc);
  f.ledge(l-.093,r+.093,9.192,9.321,-.854,.144,walnut);
  f.ledge(l-.112,r+.112,9.255,9.312,-.853,.179,lead);
  // Return the cheeks all the way into the slate pitch.
  for(const s of sides) {
    const x=c+s*w/2,u=f.at(x,9.294),t=f.at(x,shoulder);
    const k=f.at(x,shoulder,-run),q=f.at(x,9.294,-run);
    if(s<0)quad(u,t,k,q,clap);else quad(t,u,q,k,clap);
    for(let z=9.421;z<shoulder;z+=.168)rod(f.at(x,z,.026),f.at(x,z,-run),.017,dark,4);
  }
}
function oriel(f){
  // Three angled faces and their own sill and lead hood.
  const u=490.85,p=[[481.13,u+2.991],[480.477,u+3.479],[480.477,u+5.025],[481.13,u+5.51]];
  for(let j=0;j<3;j++){
    const g=segment(p[j],p[j+1]),w=g.width;
    g.panel(0,w,.115,1.915,0,sage);
    g.ledge(.094,w-.094,.36,1.759,.004,.052,ivory);
    g.panel(.149,w-.149,.414,1.705,.063,sage);
    doubleHung(g,[0,w,1.914,4.804],sage,1,.685);
    for(const h of [.292,1.656,1.835,4.776,4.914])g.ledge(-.04,w+.04,h,h+.089,-.037,.126,sage);
    for(const x of [.061,w-.061]){
      rail(g,x,1.929,x,4.748,.074,.043,ivory,8);
      for(const z of [1.914,3.834,4.716])g.ledge(x-.075,x+.075,z,z+.081,.033,.144,teak);
    }
    for(const s of sides)rail(g,.11,4.331,w-.11,4.331+s*.269,-.124,.013,brassLeaf,4);
    g.ledge(-.061,w+.061,5.004,5.07,-.084,.19,lead);
    quad(g.at(0,5.07,.198),g.at(w,5.07,.198),f.at(5.73,5.27),f.at(2.83,5.27),lead);
  }
  plate(p,1.912,walnut);plate(p,4.846,ivory,true);
  // Carved reliefs between the two orders. Leaves are bevelled around a
  // central boss, with their own rectangular border and recessed field.
  for(const x of [3.419,5.092]){
    f.ledge(x-.693,x+.693,8.197,9.423,.001,.16,warm);
    f.ledge(x-.574,x+.574,8.307,9.313,.139,.177,shadow);
    for(let i=0;i<10;i++){
      const p=(a,w,h,d)=>f.at(x+w*Math.cos(a*Math.PI/5),8.817+h*Math.sin(a*Math.PI/5),d);
      const l=p(i-.53,.308,.27,.225),r=p(i+.53,.308,.27,.225);
      const k=p(i,.541,.482,.262),c=p(i,.33,.285,.331),s=p(i,.147,.128,.252);
      tri(l,c,k,warm);tri(c,r,k,cut);tri(l,s,c,cut);tri(s,r,c,warm);
    }
    rod(f.at(x,8.817,.189),f.at(x,8.817,.324),.172,cut,10,.129);
  }
  for(const x of [2.558,4.26,5.949]){
    pillar(f,x,.183,5.842,8.37,.154);
    f.ledge(x-.122,x+.122,8.256,9.812,-.06,.335,cut);
    for(const h of [8.32,9.326,9.64]) f.ledge(x-.169,x+.169,h,h+.128,-.06,.392,warm);
    rail(f,x,8.437,x,9.283,.351,.046,warm,8);
  }
  const w=shift(f,.197);
  const upper=[[2.84,4.054,9.787,11.408],[4.476,5.69,9.787,11.408]];
  rock(w,2.339,6.197,9.291,11.981,upper,.237);
  for(const q of upper)doubleHung(w,q,sash,1,.477);
  for(const x of [2.557,4.258,5.948])pillar(w,x,.123,9.54,11.937,.137);
  sill(w,2.559,5.964,9.79);lintel(w,2.561,5.969,11.425);
  w.wedge(2.339,6.197,11.976,13.865,0,warm);
  for(let i=0;i<9;i++){
    const a=1.882*(9-i)/9;
    w.ledge(4.26-a,4.26+a,11.919+i*.212,12.116+i*.212,-.015,.104,cut);
  }
  for(const x of [2.45,6.078]){
    rod(w.at(x,11.738,.211),w.at(x,12.409,.211),.189,warm,8,.065);
    rod(w.at(x,12.385,.211),w.at(x,12.517,.211),.091,cut,8,.011);
  }
  w.wedge(2.616,5.895,11.995,13.488,.157,warm);
  compass(w,4.269,12.175,.4,.372,.105,.255);
  rake(w,2.077,6.447,11.817,13.966,.312,7.42,slate,cut);
  for(const x of [2.339,6.197]){
    const p=w.at(x,9.301),q=w.at(x,11.99),s=w.at(x,11.99,-5.87),t=w.at(x,9.301,-5.87);
    if(x<4)quad(p,q,s,t,brick);else quad(q,p,t,s,brick);
  }
}
function westWall(){
  const f=segment([481.13,490.85],[481.13,508.426]), w=f.width;
  const pairs=[[2.889,4.061,5.934,8.126],[4.454,5.609,5.934,8.126],
    [12.703,14.151,2.043,4.874],[14.543,15.999,2.043,4.874],
    [12.986,14.196,6.064,8.682],[14.54,15.744,6.064,8.682]];
  const vents=[[3.657,4.869,.361,.976],[13.419,15.276,.33,1.132]];
  rock(f,0,w,.103,9.331,[...pairs,...vents,[2.991,5.51,.11,4.828],[cx-1.04,cx+1.04,sillHeight,4.39],[cx-1.498,cx+1.498,5.41,8.104]]);
  for(const q of pairs)doubleHung(f,q,sash,1,.522,2.24,q===pairs[4]);
  for(const q of vents)doubleHung(f,q,walnut,2,.713,.863);
  for(const [a,b,z,t] of [[12.64,16.059,2.043,4.874],[12.926,15.816,6.064,8.682],[2.76,5.725,5.93,8.128]]){
    sill(f,a,b,z);lintel(f,a,b,t);
    for(const x of [a-.059,b+.059])f.ledge(x-.069,x+.069,z,t,-.029,.136,warm);
  }
  for(const [x,z,t] of [[14.342,1.935,4.925],[14.361,6.03,8.769]])pillar(f,x,.139,z,t,.174);
  for(const [a,b] of [[-.089,2.56],[5.93,7.832],[11.586,w+.107]]){
    string(f,a,b,5.533,warm);string(f,a,b,5.86,cut);string(f,a,b,1.514,warm);
  }
  for(const x of [1.154,6.837]){
    pipe(f,x,.458,9.018,.194);
    f.ledge(x-.285,x+.285,9.128,9.292,-.029,.426,lead);
  }
  for(const x of [1.618,14.355]){
    f.ledge(x-.168,x+.168,4.973,5.238,.122,.369,iron);
    f.ledge(x-.149,x+.149,4.954,4.991,.229,.351,new M(0xffe5be,1.22));
  }
  door(f);balcony(f);oriel(f);
  gable(shift(f,.641),14.362,6.366,11.994,14.982,9.817,11.787,8.402);
}
function northWall(){
  const f=segment([481.13,508.426],[496.165,508.426]);
  const lower=[4.895,7.59,10.276],upper=[7.59,10.276,12.985];
  const glass=[...lower.map(x=>[x-.565,x+.565,1.97,4.823]),...upper.map(x=>[x-.543,x+.543,6.011,8.54])];
  const cellars=lower.map(x=>[x-.473,x+.473,.366,1.105]);
  rock(f,0,f.width,.091,9.284,[...glass,...cellars,[12.144,13.911,.168,3.672],[12.486,13.46,3.96,5.398]]);
  for(const q of [...glass,...cellars,[12.486,13.46,3.96,5.398]]){
    doubleHung(f,q,q[0]<5?ivory:sash,1,.513,q[3]<1.4?.45:1.925);
    sill(f,q[0],q[1],q[2],warm,.171);
    lintel(f,q[0],q[1],q[3],warm);
  }
  reveal(f,12.144,13.911,.168,3.672,{depth:2.11,plane:-.245,divisions:2,frame:walnut,transom:.721,blind:false});
  f.ledge(12.144,13.911,.168,1.112,-.273,-.153,walnut);
  string(f,0,11.964,1.492);string(f,0,15.144,5.84);
  for(const x of [1.573,11.71])pipe(f,x,.495,8.998,.204);
  f.ledge(-.083,15.174,9.032,9.187,-.03,.291,walnut);
  for(let x=.19;x<15;x+=.349)f.ledge(x-.073,x+.073,8.841,9.092,.044,.268,teak);
  const g=shift(f,.278);
  gable(g,5.838,6.271,11.93,14.852,9.694,11.338,8.031);
  // Stone chimney embedded in the north gable and its weathered cap.
  const breast=shift(f,.426,1.611,3.093);
  for(const cheek of [breast,segment([482.741,508.426],[482.741,508.852]),segment([484.223,508.852],[484.223,508.426])]){
    rock(cheek,0,cheek.width,.124,13.379);
    string(cheek,-.065,cheek.width+.065,5.841);
  }
  stack(483.472,508.045,1.483,1.563,9.3,14.944,warm,3);
  // Oculus in the upper shingles.
  for(let i=0;i<20;i++){
    const p=(j,r,d)=>g.at(5.84+Math.cos(j*Math.PI/10)*r,12.711+Math.sin(j*Math.PI/10)*r,d);
    tri(p(i,.273,.107),g.at(5.84,12.711,.107),p(i+1,.273,.107),hearth);
    quad(p(i,.261,.16),p(i+1,.261,.16),p(i+1,.393,.173),p(i,.393,.173),ivory);
    rod(p(i,.405,.147),p(i+1,.405,.147),.037,teak,5);
  }
}
function eastWall(){
  const f=segment([496.165,508.426],[496.165,490.85]);
  const openings=[[1.729,2.684,6.021,8.592],[3.943,4.941,6.021,8.592],[7.803,9.008,6.133,8.658],[10.645,11.973,6.133,8.658]];
  cutWall(f,0,f.width,.15,9.349,openings,brick);
  for(const q of openings){doubleHung(f,q,sash);sill(f,q[0],q[1],q[2]);lintel(f,q[0],q[1],q[3]);}
  f.ledge(0,f.width,9.03,9.361,-.317,.322,walnut);
  for(const [x,w,n,z,h,peak] of [[3.288,5.807,2,9.693,11.457,13.459],[8.269,1.927,1,10.088,11.621,12.818],[13.943,4.023,2,9.976,11.656,13.444]]){
    gable(shift(f,x===3.288?.317:-1.025),x,w,11.885,peak,z,h,6.519,n);
  }
  stack(494.017,494.853,.773,1.28,10.388,15.263,brick,2);
  stack(491.315,499.803,.65,.894,12.213,15.411,brick,2);
}
function southWall(){
  const f=segment([496.165,490.85],[481.13,490.85]);
  const openings=[[1.845,2.977,6.812,8.669],[3.366,4.38,6.812,8.669],[12.715,13.991,6.812,8.669],[5.953,8.529,6.153,8.996]];
  cutWall(f,0,f.width,.121,9.339,openings,brick);
  for(const q of openings){doubleHung(f,q,teak,q[0]===5.953?3:1);sill(f,q[0],q[1],q[2]);}
  compass(f,7.241,7.936,1.286,1.037,.241,.217);
  string(f,0,f.width,9.186,warm);
  const g=shift(f,.103);
  gable(g,7.591,14.748,9.794,15.075,9.798,11.731,7.401,4);
  for(const x of [3.813,11.264])pipe(f,x,6.453,8.936);
  stack(484.327,491.856,.761,1.36,9.3,15.416,brick,2);
}
// East service rooms extend past the north gable and step two metres into
// the court. A pitched return terminates at the flat link to the hall.
function service(){
  const p=[[496.165,499.938],[496.165,508.426],[503.03,508.517],[503.03,507.68],[505.77,507.7],[505.809,502.08],[504.85,502.07],[504.93,499.938]];
  plate(p,5.837,base);
  for(let j=1;j<p.length;j++){
    const f=segment(p[j],p[(j+1)%p.length]);
    const openings=j===1?[[2.318,3.591,1.964,4.597],[4.209,5.468,1.964,4.597]]:
      j===3?[[.659,2.102,.22,3.301]]:j===4?[[.762,2.22,1.255,4.198],[3.221,4.555,1.255,4.198]]:
      j===6?[[.62,1.711,1.184,3.845]]:[];
    cutWall(f,0,f.width,.096,5.938,openings,brick);
    for(const q of openings){doubleHung(f,q,walnut,j===3?2:1);sill(f,q[0],q[1],q[2]);lintel(f,q[0],q[1],q[3]);}
    f.ledge(-.03,f.width+.03,5.649,5.949,-.218,.163,warm);
    f.ledge(-.061,f.width+.061,5.949,6.01,-.26,.182,lead);
    if(j===1||j===4)pipe(f,.321,.46,5.61);
  }
  const f=segment([503.036,508.517],[503.036,502.137]);
  const q=[[1.232,2.3,6.019,8.006],[3.56,4.632,6.019,8.006]];
  cutWall(f,0,6.38,5.749,8.353,q,brick);
  for(const w of q){doubleHung(f,w,walnut);lintel(f,w[0],w[1],w[3]);sill(f,w[0],w[1],w[2]);}
  f.wedge(0,6.38,8.353,11.47,0,brick);
  for(const x of [2.399,3.948]){
    f.ledge(x-.221,x+.221,8.874,9.869,-.018,.054,walnut);
    for(let j=0;j<10;j++) f.ledge(x-.193,x+.193,8.908+.089*j,8.944+.089*j,.043,.097,lead);
  }
  rake(f,-.255,6.628,8.239,11.616,.354,10.798);
  for(const g of [segment(p[1],p[2]),segment([503.036,502.137],[496.165,502.137])]){
    const q=[[2.379,3.723,6.023,7.917]];
    cutWall(g,0,g.width,5.879,8.597,q,brick);doubleHung(g,q[0],sash);
    g.ledge(0,g.width,8.184,8.359,-.136,.216,teak);
  }
}
export function macarthur(){
  group('Woodsworth College / Alexander McArthur House and stone loggia');
  westWall();northWall();eastWall();southWall();service();
  // The two spreading beds stop at the cheeks of the stair, not in its
  // route. The perennials share the district's near and far plant meshes.
  for(const [x,y,w,h] of [[478.61,495.68,2.09,1.93],[478.73,497.13,1.76,1.7],[479.6,503.91,1.89,2.71],[478.46,504.16,2.74,2.21],[478.72,505.94,1.95,1.73]]){
    housesPlace(Box,v(x,y,.14),0,w,h);
  }
  for(const y of [493.54,494.15,494.81,495.47,496.16,496.87,497.58,503.06,503.76,504.43,505.09,505.76,506.42,507.05,507.68]){
    housesPlace(Hosta,v(476.96,y,.16),.64,1.07,1.13);
  }
  for(const y of [493.38,494.43,495.41,502.87,503.96,506.49,507.57]){
    housesPlace(Striped,v(477.63,y,.161),-.43,1.27,1.56);
  }
  for(const z of [.16,1.47,2.89,4.34]){
    housesPlace(Ivy,v(481.012,507.789,z),-Math.PI*.5,.909,1.06);
  }
  // Opposed gables over intersecting returns. Material below each roof
  // remains present above the enclosed rooms when seen from the lane.
  const a=v(480.854,490.671,9.327),b=v(480.854,508.661,9.327);
  const l=v(488.626,490.671,15.184),r=v(488.626,508.661,15.184);
  roofFace(a,b,r,l);roofFace(v(496.446,508.661,9.324),v(496.446,490.671,9.324),l,r);
  rod(l,r,.094,lead,9);
  for(const [x,n] of [[490.85,-1],[508.426,1]]){
    const f=segment(n<0?[496.165,x]:[481.13,x],n<0?[481.13,x]:[496.165,x]);
    f.wedge(0,15.035,9.298,15.171,-.025,brick);
    for(const s of [0,15.035])rail(f,s,9.31,7.518,15.112,.272,.096,lead);
  }
  for(const y of [490.874,508.28])rod(v(488.605,y,15.171),v(488.605,y,15.476),.089,iron,9,.012);
}
