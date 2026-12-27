// 378 Yonge, former Dominion Bank. City heritage photographs, 2024,
// backgroundfile-244785 p.12. Window proportions, the central red doors,
// frieze and medallions follow the two views. Shop fittings are inferred.
import { B, M, v, rod, panel, glazing, label, door, oak, ash, pewter,
  iron, brass, cream, stone, ink, lead, charcoal, pair } from '../axis-north/fabric.js';

const lime = new M(0xc9bdae, .0215);
const sand = new M(0xb2a490, .0216);
const gold = new M(0xa28d66, .37);
const sash = new M(0x41504a, .34);
const oxide = new M(0x882922, .3);

function medallion(x,z,r,y=-.044) {
  const disc=(f,p,m,n=16)=>rod(v(x,y-p,z),v(x,y-p-.029,z),r*f,m,n);
  disc(1,.007,sand,24);
  disc(.91,.036,cream,24);
  disc(.76,.067,stone,20);
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6;
    const q=f=>v(x+r*f*Math.cos(a),y-.102,z+r*f*Math.sin(a));
    rod(q(.15),q(.72),r*.118,cream,5,r*.057);
  }
  disc(.264,.123,sand,10);
  disc(.175,.154,lime,10);
}

function strip(l,r,z,t,m=lime) {
  if(r-l < .001 || t-z < .001)return;
  B(l,0,z,r,.409,t,m);
  for(let k=0;k<13;k++){
    const h=.911+k*.58;
    if(h>z+.025&&h<t-.025)panel(l,r,-.006,h,h+.012,stone);
  }
}

function light(x,w,z,t,n,m=3) {
  const a=x-w/2,b=x+w/2;
  panel(a,b,.211,z,t,glazing());
  for(let i=0;i<=n;i++){
    const u=a+i*w/n;
    B(u-.023,.132,z,u+.023,.248,t,sash);
  }
  for(let i=0;i<=m;i++){
    const h=z+i*(t-z)/m;
    B(a,.108,h-.026,b,.24,h+.026,i%2?gold:sash);
  }
  B(a-.072,-.053,z-.091,b+.072,.214,z,stone);
  for(const u of [a,b])B(u-.05,.019,z-.09,u+.05,.277,t+.061,iron);
}

function pilaster(x,z,t,r) {
  B(x-r,-.124,z,x+r,.048,t,sand);
  B(x-r-.063,-.178,z,x+r+.063,.036,z+.236,lime);
  for(let j=-2;j<=2;j++){
    const u=x+r*j*.387;
    B(u-r*.134,-.159,z+.238,u+r*.134,-.103,t-.724,lime);
    B(u-r*.061,-.179,t-.68,u+r*.061,-.094,t-.095,cream);
  }
  B(x-r-.051,-.208,t-.723,x+r+.051,-.114,t-.663,stone);
  B(x-r-.073,-.231,t-.111,x+r+.073,.051,t,cream);
  medallion(x,t-.39,r*.853,-.159);
}

function frieze(w){
  for(const [z,d,h,m] of [
    [7.255,.058,.099,sand],[7.354,.136,.076,stone],[7.43,.111,.255,lime],
    [7.681,.218,.095,cream],[7.776,.298,.086,lime],[7.861,.099,.089,stone],
    [10.222,.055,.046,sand],[10.276,.041,.194,stone],[10.476,.062,.058,cream],
    [10.861,.117,.102,sand],[11.049,.174,.127,lime],[11.176,.231,.047,lead]
  ])B(-.03,-d,z,w+.034,.064,z+h,m);
  const n=Math.round(w/.344);
  for(let i=0;i<n;i++){
    const x=w*(i+.5)/n;
    B(x-.051,-.189,7.499,x+.047,-.095,7.704,stone);
    B(x-.099,-.157,7.549,x+.098,-.091,7.617,cream);
    for(const d of pair)
      rod(v(x,-.075,10.44),v(x+d*w/(2*n),-.075,10.283),.023,lime,4);
  }
}

// A single interior serves both glass walls. The old shop has empty display
// ledges and bare rails, with no sign, merchandise or operating tenant.
function hall(w){
  B(.113,.053,.141,w-.109,30.34,.207,stone);
  B(.107,.051,7.316,w-.114,30.38,7.534,ash);
  B(.112,.051,10.126,w-.114,30.38,10.394,lead);
  B(.217,1.206,.21,.293,30.21,10.126,lead);
  for(const y of [6.08,10.36,14.76,19.12,23.49,27.86]){
    B(.28,y-.234,6.841,w-.36,y+.234,7.348,sand);
    B(.28,y-.051,6.786,w-.36,y+.05,6.842,pewter);
    for(const x of [1.341,w-1.337]){
      B(x-.17,y-.171,.202,x+.17,y+.17,6.976,stone);
      B(x-.281,y-.272,6.55,x+.281,y+.278,6.882,lime);
      B(x-.241,y-.239,.203,x+.241,y+.235,.642,ash);
    }
  }
  for(const x of [1.194,w-1.22]){
    B(x-.411,1.161,.213,x+.386,4.651,.738,oak);
    B(x-.461,1.112,.737,x+.448,4.703,.814,stone);
    for(const d of pair)for(const y of [1.178,4.529])
      B(x+d*.327-.018,y,.809,x+d*.327+.019,y+.041,1.877,brass);
    B(x-.371,1.133,1.864,x+.379,4.573,1.914,lead);
  }
  B(.248,8.831,.208,w-1.789,9.061,3.311,ash);
  B(.284,9.152,3.289,w-1.702,13.238,3.512,stone);
  for(let i=0;i<19;i++){
    const y=4.081+i*.262;
    B(2.992,y,.207,4.762,y+.266,.38+i*.171,ash);
    B(2.961,y-.016,.351+i*.171,4.796,y+.055,.389+i*.171,pewter);
  }
  for(const x of [2.991,4.746]){
    rod(v(x,4.091,1.269),v(x,9.061,4.52),.033,brass,6);
    for(let j=0;j<7;j++){
      const y=4.142+j*.785,z=.379+j*.513;
      B(x-.025,y,z,x+.025,y+.052,z+.919,iron);
    }
  }
  for(let i=0;i<4;i++){
    const x=.594+i*1.604;
    B(x,12.592,3.421,x+1.57,12.764,7.388,lead);
  }
  for(const y of [2.509,7.62,17.33,25.12]){
    for(const x of [1.868,w-1.864]){
      rod(v(x,y,5.152),v(x,y,7.279),.016,iron,5);
      rod(v(x,y,5.021),v(x,y,5.223),.169,cream,10,.091);
    }
  }
}

export function dominionFront(w){
  const c=w/2,a=c-1.071,b=c+1.071;
  hall(w);
  for(const d of pair){
    const x=c+d*2.919;
    strip(x-.308,x+.308,.147,1.268,sand);
    light(x,.616,1.268,3.323,2);
    strip(x-.308,x+.308,3.323,7.36);
    for(let i=0;i<4;i++)B(x-.319+.16*i,-.056,3.33,x-.183+.16*i,.042,3.581,lime);
    const l=d<0?0:b,r=d<0?a:w;
    strip(l,x-.308,.147,7.36);
    strip(x+.308,r,.147,7.36);
    B(l,-.122,.148,r,.103,.894,sand);
    B(l,-.161,.885,r,.121,.997,stone);
    pilaster(c+d*1.42,.949,6.599,.319);
    rod(v(c+d*2.266,-.137,1.073),v(c+d*2.266,-.192,1.073),.104,gold,8);
  }
  for(const d of pair){
    const x=c+d*.849;
    B(x-.192,.008,.187,x+.191,.424,3.413,charcoal);
    B(x-.11,-.044,.233,x+.112,.075,3.147,ink);
  }
  door(c,.251,.21,1.436,2.027,oxide);
  panel(a,b,.252,2.233,3.013,glazing());
  B(a,.114,2.224,b,.321,2.45,ink);
  B(a,.041,2.998,b,.301,3.417,charcoal);
  B(a-.064,-.065,3.337,b+.062,.256,3.471,ink);
  label('378',c,.016,3.072,.761,.211,cream);
  light(c,2.142,3.463,6.114,6,6);
  strip(a,b,6.113,7.37);
  B(a,-.111,6.127,b,.019,6.61,stone);
  B(0,0,7.355,w,.42,7.974,lime);
  strip(0,w,7.974,8.061);
  strip(0,c-1.439,8.061,9.83);
  strip(c+1.439,w,8.061,9.83);
  light(c,1.362,8.061,9.83,1,2);
  for(const d of pair){
    light(c+d*1.084,.71,8.061,9.83,1,2);
    for(const v of [.718,1.491]){
      const u=c+d*v;
      B(u-.094,-.079,8.014,u+.094,.199,9.881,stone);
      for(let j=-1;j<=1;j++)B(u-.013+j*.059,-.107,8.058,u+.012+j*.059,-.072,9.775,lime);
    }
    medallion(c+d*2.651,9.011,.548);
  }
  strip(0,w,9.83,11.202);
  frieze(w);
}

export function dominionReturn(w){
  const bays=[1.63,5.681,10.12,14.463,18.77,23.089,27.191,w-1.044];
  let cursor=0;
  for(const [j,x] of bays.entries()){
    const tall=j>0&&j<6,entry=j===7,r=tall?1.042:entry?.782:.577;
    strip(cursor,x-r,.149,7.37);
    const bottom=tall?1.184:1.105,top=tall?5.897:3.438;
    if(entry){
      door(x,.194,.209,1.524,2.477,iron);
      B(x-r,.101,2.681,x+r,.347,top,lead);
      label('380',x,.074,2.873,.748,.219,cream);
    }else{
      strip(x-r,x+r,.147,bottom,sand);
      light(x,r*2,bottom,top,tall?3:2,tall?5:3);
    }
    strip(x-r,x+r,top,7.367);
    if(tall){
      for(const d of pair)pilaster(x+d*1.394,.982,6.484,.192);
      B(x-1.161,-.084,top,x+1.161,.033,top+.197,sand);
    }else if(!entry)medallion(x,4.821,.759);
    cursor=x+r;
  }
  strip(cursor,w,.151,7.37);
  B(0,-.074,7.352,w,.42,8.031,lime);
  cursor=0;
  for(const [j,x] of bays.entries()){
    if(j===0||j===6)continue;
    const r=j===7?.424:.815;
    strip(cursor,x-r,8.019,9.811);
    light(x,2*r,8.024,9.811,1,2);
    if(j<6)medallion(x-2.004,8.911,.274);
    cursor=x+r;
  }
  strip(cursor,w,8.019,9.811);
  strip(0,w,9.81,11.187);
  frieze(w);
}
