// West-facing broadcast booth, brick lift overrun and accessible platform.
import { M, B, v, X, Y, Z, pair, rod, quad, place, inscription, emitter } from './bloor/detail.js';
import { press as x, pressSouth as a, pressNorth as b, accessNorth as c, shortRows, tier, rows } from '../../../simulation/campus/grandstand.js';
import { beam, rail, brick, clay, concrete, edgeCast, soffit, paving, white, paint, navy, zinc,
  silver, stainless, alloy, bronze, guard, liner, night, black, glass, window, tube, stripLamp, varsityMark } from './varsity-materials.js';
const rear=709.988, lift=538.986, floor=9.942, sill=10.702, head=12.937, roof=14.261;

export function mediaBox(){
  const base=tier(shortRows);
  B(x,a,base-.143,rear,c,base+.277,soffit);
  B(x,a,base+.209,x+.221,c,floor,edgeCast);
  B(x,a,floor,x+.248,lift,sill,brick);
  B(x,lift,base,rear,b,16.107,brick);
  B(x+.127,a,floor-.222,rear,b,floor,paving);
  booth();
  liftBay();
  roofDeck();
}

function lightBank(l,r,n,withVent=false){
  // The three horizontal rows share the main mullions. The narrower
  // ventilation lights use a separate frame and a shallow projecting sill.
  const step=(r-l)/n;
  B(x-.051,l,sill-.071,x+.373,r,sill+.039,alloy);
  for(let i=0;i<=n;i++){
    const y=l+step*i;
    B(x-.065,y-.052,sill,x+.138,y+.052,head,white);
    B(x-.076,y-.021,sill,x-.062,y+.021,head,silver);
    if(i===n)continue;
    const open=withVent&&i===1;
    for(const [z,t] of [[sill+.033,11.411],[11.42,12.165],[12.173,head]]){
      const p=v(x+.032,y+step-.046,z),q=v(x+.032,y+.046,z);
      const shift=v(open&&t===head?-.092:0,0,t-z);
      quad(p,q,q.add(shift),p.add(shift),window);
      B(x-.042,y,t-.031,x+.144,y+step,t+.037,white);
      B(x-.073,y,t-.036,x-.034,y+step,t-.014,zinc);
    }
    for(const k of pair)B(x-.013,(k<0?y+.051:y+step-.069),sill,x+.119,(k<0?y+.068:y+step-.051),head,guard);
    if(open){
      B(x-.066,y+.058,12.179,x+.013,y+.091,head-.018,alloy);
      B(x-.066,y+step-.094,12.179,x+.013,y+step-.057,head-.018,alloy);
    }
  }
}
function booth(){
  B(x+.081,a,baseZ(),rear,a+.159,roof,liner);
  // Seamed return panels and the projecting cluster of field horns
  // at the south corner, visible above the 17th row.
  for(let i=0;i<4;i++){
    const u=x+.144+i*1.09;
    for(let j=0;j<4;j++){
      const z=sill+.01+j*.835;
      B(u,a-.036,z,u+1.074,a+.014,z+.823,liner);
    }
  }
  B(x+3.761,a-.089,floor+.124,x+3.928,a-.038,roof-.14,zinc);
  for(let i=0;i<4;i++){
    const z=11.164+i*.721,p=v(x+.074,a-.393,z);
    B(x-.031,a-.428,z-.061,x+.162,a+.038,z+.061,guard);
    beam(p,p.add(v(-.211,.019,.43)),.294,.461,bronze);
    beam(p.add(v(-.125,0,-.052)),p.add(v(-.34,0,.371)),.064,.423,black);
    for(let k=0;k<6;k++){
      const q=p.add(v(-.17-k*.033,0,-.041+k*.069));
      rod(q.add(v(0,-.192,0)),q.add(v(0,.192,0)),.008,alloy,4);
    }
  }
  B(x+.091,lift-.109,floor,rear,lift,roof,liner);
  B(rear-.277,a,floor,rear,lift,roof,zinc);
  B(x,a,head,x+.267,lift,roof,bronze);
  B(x,a,roof-.123,rear,lift+.07,roof,liner);
  B(x-.047,a-.076,roof-.159,rear+.069,lift,roof-.025,silver);
  B(x-.032,a,head-.138,x+.163,lift,head+.042,alloy);
  B(x-.062,a-.094,sill-.144,rear+.019,a+.111,sill-.031,alloy);
  B(x-.053,a-.11,floor-.116,x+.237,lift,floor+.069,concrete);
  B(x,a,baseZ()+.157,x+.247,a+.17,head,liner);
  // Eleven groups from the long west view. Wider commentary rooms have
  // triplets of panes and the two outer service booths have two lights.
  const widths=[2.077,2.756,2.426,2.429,2.418,2.286,2.331,2.424,2.432,2.389,1.686];
  const scale=(lift-a-.341)/widths.reduce((q,r)=>q+r,0);
  let start=a+.176;
  for(let j=0;j<widths.length;j++){
    const end=start+widths[j]*scale;
    lightBank(start+.024,end-.021,[0,5,10].includes(j)?2:3,[1,4,9].includes(j));
    const panels=j===0||j===10?1:2;
    for(let i=0;i<panels;i++){
      const y=start+i*(end-start)/panels;
      for(let k=0;k<2;k++){
        const z=head+.023+k*.608;
        B(x-.094,y+.009,z,x+.048,y+(end-start)/panels-.009,z+.587,white);
      }
    }
    B(x-.032,end-.031,floor+.083,x+.103,end+.036,sill-.143,clay);
    workstation(start,end,j);
    if([1,4,6,9].includes(j)){
      B(x+.143,end-.045,floor,rear-.209,end+.045,sill+.234,liner);
      B(rear-1.044,end-.043,sill+.156,rear-.223,end+.043,roof-.128,liner);
      quad(v(x+.148,end,sill+.18),v(rear-1.038,end,sill+.18),v(rear-1.038,end,head+.614),v(x+.148,end,head+.614),glass);
      for(const z of [sill+.202,head+.598])B(x+.098,end-.066,z,rear-1.003,end+.061,z+.069,alloy);
    }
    start=end;
  }
  for(const y of [a+.108,lift-.098])B(x-.074,y-.107,sill-.046,x+.127,y+.108,roof,white);
  // Rear edge is squeezed between the broadcast booth and the rink.
  for(let i=0;i<19;i++){
    const y=a+i*(lift-a)/19;
    B(rear-.011,y+.011,floor+.17,rear+.036,y+(lift-a)/19-.01,roof-.207,alloy);
    B(rear-.289,y+.047,floor+.08,rear-.252,y+(lift-a)/19-.019,head+.907,liner);
  }
  for(const y of [a+.93,a+15.762,lift-1.238]){
    B(rear+.033,y-.471,11.232,rear+.065,y+.471,12.073,guard);
    for(let j=0;j<9;j++)B(rear+.052,y-.436,11.27+j*.084,rear+.133,y+.432,11.313+j*.084,silver);
  }
  B(x,a,baseZ()-.046,x+.288,lift,baseZ()+.143,alloy);
  for(let i=1;i<=15;i++){
    const y=a+(lift-a)*i/16;
    B(x-.011,y-.011,baseZ()+.147,x+.003,y+.011,floor-.131,soffit);
  }
}
const baseZ=()=>tier(shortRows)+.24;
function workstation(l,r,j){
  const m=(l+r)/2;
  B(x+.211,l+.021,10.606,x+.872,r-.021,10.684,paving);
  B(x+.216,l+.018,10.667,x+.839,r-.019,10.716,white);
  B(x+.764,m-.084,floor,x+.813,m+.084,10.652,bronze);
  if(j!==0&&j!==10){
    const y=m-.328;
    B(x+.31,y-.241,10.818,x+.366,y+.241,11.167,black);
    B(x+.366,y-.225,10.833,x+.369,y+.227,11.155,night);
    B(x+.29,y-.141,10.713,x+.481,y+.147,10.739,guard);
    B(x+.331,y-.04,10.732,x+.387,y+.04,10.973,bronze);
    B(x+.574,y-.201,10.713,x+.761,y+.201,10.736,night);
    for(let i=0;i<4;i++)B(x+.591+i*.039,y-.182,10.735,x+.62+i*.039,y+.18,10.744,guard);
    if([2,3,5,8].includes(j)){
      rod(v(x+.637,m+.411,10.716),v(x+.751,m+.328,11.065),.011,black,7);
      rod(v(x+.742,m+.336,11.054),v(x+.802,m+.287,11.092),.033,night,8);
      B(x+.491,m+.282,10.716,x+.712,m+.563,10.759,guard);
    }
    for(const s of pair)for(const d of pair)rod(v(x+1.381,m,10.147),v(x+1.381+d*.222,m+s*.218,floor+.036),.019,zinc,5);
    rod(v(x+1.381,m,10.127),v(x+1.381,m,10.421),.043,bronze,7);
    B(x+1.101,m-.228,10.381,x+1.602,m+.228,10.477,navy);
    beam(v(x+1.559,m,10.462),v(x+1.647,m,10.994),.087,.439,paint);
  }
  stripLamp(x+1.791,m,roof-.321);
  if(j%3===1)emitter(v(x+1.741,m,roof-.41),5.71,14.72,0xffe8ba,3);
}
function liftBay(){
  // A brick tower projects ahead of the sheet-metal head. The platform
  // continues north behind a glass balustrade with an open return.
  B(x-.158,lift,baseZ()+.14,x+.091,b,16.133,brick);
  B(x-.206,lift-.059,16.011,rear+.077,b+.039,16.156,zinc);
  B(x-.263,lift-.137,16.099,rear+.102,b+.093,16.198,silver);
  varsityMark(v(x-.237,(lift+b)*.5,10.616),Y.scale(-1),2.938,true);
  B(x,a,baseZ(),rear,a+.116,floor,concrete);
  B(rear-.212,a,baseZ(),rear,b,floor-.111,soffit);
  B(x,b,baseZ(),rear,c,floor,concrete);
  for(let j=0;j<4;j++){
    const y=b+(c-b)*j/4;
    B(x-.044,y+.014,baseZ()+.131,x+.041,y+(c-b)/4-.015,floor-.14,liner);
  }
  rail(v(x,b,floor),v(x,c,floor),4,true,1.146);
  rail(v(x,c,floor),v(rear,c,floor),4,true,1.146);
  rail(v(rear,c,floor),v(rear,b,floor),4,true,1.146);
  B(x+.021,b+.019,floor+.006,rear,c-.023,floor+.03,paving);
  for(let i=1;i<=3;i++){
    const y=b+i*(c-b)/4;
    B(x+.066,y-.009,floor+.023,rear-.124,y+.006,floor+.031,zinc);
  }
  place(v(rear-.468,b+.019,floor),X.scale(-1),()=>{
    B(.159,-.097,0,3.439,.018,2.803,bronze);
    B(.251,-.126,.033,3.35,-.085,2.69,night);
    for(const s of pair){
      const m=1.807+s*.722;
      B(m-.707,-.116,.039,m+.707,-.092,2.375,alloy);
      B(m-.618,-.133,.201,m+.618,-.109,2.276,zinc);
      B(m-.586,-.146,1.28,m+.581,-.132,2.239,night);
      B(m-.593,-.149,.157,m+.594,-.137,.289,silver);
    }
    for(const m of [.194,3.396])B(m-.039,-.186,0,m+.039,-.062,2.576,stainless);
    B(.104,-.418,2.572,3.51,.014,2.913,liner);
    B(1.551,-.431,2.602,2.011,-.416,2.88,navy);
    inscription('LIFT',1.578,-.437,2.66,.413,.157,white);
    B(3.613,-.079,.992,3.756,.011,1.306,silver);
    for(const z of [1.063,1.219])rod(v(3.683,-.073,z),v(3.683,-.112,z),.034,black,8);
  });
  for (const d of [.39,1.749]){
    const y=b-.216;
    rod(v(x+d,y,16.173),v(x+d,y,17.461+d*.208),.026,zinc,7);
    rod(v(x+d,y,17.433+d*.208),v(x+d,y,17.832+d*.208),.052,white,9);
    B(x+d-.121,y-.11,16.144,x+d+.119,y+.103,16.231,guard);
    beam(v(x+d,y-.029,16.721),v(x+d,y-.401,16.176),.031,.041,alloy);
  }
  B(x+.33,lift+.428,16.191,rear-.291,b-.58,16.235,paving);
  rail(v(x+.239,lift+.437,16.218),v(x+.239,b-.187,16.218),4,false,.469);
  rail(v(x+.239,b-.187,16.218),v(rear-.174,b-.187,16.218),4,false,.469);
  for(const y of [lift+.783,b-.702]){
    B(rear-.029,y-.061,9.941,rear+.099,y+.069,15.991,bronze);
    for(let k=0;k<4;k++)B(rear-.02,y-.084,10.287+k*1.716,rear+.129,y+.087,10.367+k*1.716,silver);
  }
}
function roofDeck(){
  rail(v(x+.121,a+.106,roof),v(x+.121,lift-.081,roof),22);
  rail(v(rear-.147,a+.106,roof),v(rear-.147,lift-.081,roof),22);
  rail(v(x+.121,a+.106,roof),v(rear-.147,a+.106,roof),4);
  for(const u of [x+.42,rear-.641]){
    B(u,a+.207,roof-.006,u+.117,lift-.191,roof+.112,zinc);
    B(u-.025,a+.199,roof+.094,u+.142,lift-.172,roof+.144,silver);
  }
  for(let j=0;j<22;j++){
    const y=a+1.433+j*1.046;
    beam(v(x+1.114,y,roof+.011),v(x+3.553,y+1.102,roof+.011),.013,.121,white);
  }
  B(x+3.713,a+.339,roof-.091,x+4.153,lift-.731,roof+.245,alloy);
  for(let i=0;i<12;i++){
    const y=a+i*2.019+.492;
    B(x+3.688,y,roof+.134,x+4.172,y+.044,roof+.284,zinc);
  }
  B(x+.389,lift-2.372,roof+.01,x+2.41,lift-.316,roof+.442,alloy);
  B(x+.498,lift-2.291,roof+.438,x+2.304,lift-.394,roof+.469,bronze);
  for(let i=0;i<9;i++){
    const y=lift-2.247+i*.202;
    B(x+.537,y,roof+.467,x+2.253,y+.17,roof+.504,silver);
  }
  for(const y of [515.227,524.165]) {
    for(const s of pair) {
      const start=v(x+.391,y+s*.763,roof+.108);
      const top=v(x-.084,y+s*.763,15.214);
      beam(start,top,.081,.076,zinc);
      beam(top,v(x+1.274,y+s*.763,roof+.085),.078,.087,silver);
      // Pitched rectangular housings on the two projecting roof racks.
      const q=v(x-.231,y+s*.659,15.089);
      beam(q,q.add(v(-.172,0,.469)),.253,.923,guard);
      beam(q.add(v(-.129,0,-.047)),q.add(v(-.284,0,.381)),.046,.845,tube);
      for(let j=0;j<8;j++){
        const p=q.add(v(.13,-.401+j*.112,.007));
        beam(p,p.add(v(-.162,0,.461)),.089,.036,alloy);
      }
    }
    B(x+.247,y-1.091,roof+.077,x+1.875,y+1.072,roof+.206,guard);
    B(x+1.143,y-.78,roof+.183,x+1.818,y+.845,roof+.677,zinc);
    B(x+1.167,y-.81,roof+.642,x+1.854,y+.889,roof+.763,alloy);
  }
  for(let i=0;i<11;i++){
    const z=floor+.382+i*.382;
    rod(v(rear+.182,a+.633,z),v(rear+.182,a+1.081,z),.019,stainless,6);
  }
  for(const y of [a+.624,a+1.099]){
    B(rear+.15,y-.029,floor+.203,rear+.212,y+.031,roof+.952,guard);
    for(let i=0;i<4;i++)B(rear-.028,y-.021,floor+.318+i*1.263,rear+.188,y+.022,floor+.377+i*1.263,alloy);
  }
}
