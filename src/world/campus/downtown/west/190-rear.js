// Garden-facing wing and two recessed balconies. The city floor outline
// at grade extends to u=18.4. Returns on the upper wall put two bays at
// u=20.317 instead. Keep both recesses clear all the way to the soffits.
import {M,B,Z,v,div,quad,panel,span,frame,rod,rodZ,alloy,slab,plate,rect} from './craft.js';
import {aptFloor,aptHead,aptSill,eastWing,northYardEdge,aptYardSurface as garden} from './190-plan.js';
import * as c from './190-kit.js';

const door=new M(0x55736c,.421),shade=new M(0x857266,.37921),warm=new M(0xa39780,.37923),
  head=new M(0xbbaa95,.0213),threshold=new M(0x898278,.38),shadow=new M(0x4f4339,.37924);
const top=k=>k===3?11.889:aptFloor[k+1];
// The span between two corners is shown from outside. Positive y is
// inside. Door and sash holes are kept through the full brick thickness.
function throughDoor(a,b,z,h,y,light,front=true){
  frame(a,b,y,z,h,.053,.138,c.low);
  B(a+.063,y+.037,z+.062,b-.059,y+.128,z+.287,door);
  B(a+.05,y+.018,z+.053,b-.045,y+.137,z+.163,threshold);
  B(a+.059,y+.022,z+.252,b-.053,y+.14,z+.309,c.low);
  panel(a+.047,b-.049,y+.097,z+.277,h-.036,light?c.lobby:c.net);
  for(const [x,d]of [[a+.071,1],[b-.074,-1]]){
    B(x-.014,y+.026,z+.052,x+.017,y+.131,h-.079,c.metal);
    if(d===1)continue;
    const bar=x-.094;
    B(x-.145,y+.003,z+.697,x+.009,y+.094,z+1.242,c.low);
    B(x-.129,y-.006,z+.731,x-.015,y+.009,z+1.218,c.metal);
    rodZ(bar,y-.079,z+.762,z+1.196,.023,c.bright,10);
    for(const t of [.809,1.152])rod(v(bar,y-.08,z+t),v(bar,y+.014,z+t),.016,alloy,8);
    rod(v(x-.041,y-.022,z+.933),v(x-.041,y+.017,z+.933),.023,alloy,10);
    B(x-.044,y-.025,z+.925,x-.037,y-.021,z+.943,c.black);
  }
  for(const t of [z+.217,(z+h)/2,h-.253])rodZ(a+.048,y-.011,t,t+.103,.014,alloy,8);
  B(a+.081,y-.022,h-.164,a+.393,y+.061,h-.073,c.dark);
  B(a+.124,y-.069,h-.142,a+.182,y+.026,h-.091,c.metal);
  rod(v(a+.148,y-.062,h-.126),v(a+.487,y-.071,h-.074),.012,c.high,7);
  rod(v(a+.487,y-.071,h-.074),v(a+.405,y+.041,h-.021),.012,alloy,7);
  B(a-.039,y+.037,h-.013,b+.037,y+.227,h+.054,head);
  B(a-.124,y+1.113,z+.053,b+.163,y+1.158,h+.02,light?warm:shadow);
  B(a-.124,y+.155,z+.037,a+.015,y+1.175,h+.02,shade);
  B(b-.019,y+.155,z+.032,b+.124,y+1.176,h+.026,shade);
  if(front){
    B(a+.169,y+.739,h-.411,b-.159,y+1.142,h-.355,c.wood);
    B(a+.241,y+1.053,z+.686,b-.183,y+1.091,z+1.009,c.oldWood);
  }
}
function cutDoor(a,b,z,h,k){
  const sill=z+.016,topZ=Math.min(h-.017,sill+(k===0?1.93:2.177));
  throughDoor(a,b,sill,topZ,.089,k%2===0);
  c.pier(a,b,topZ,h);
  B(a-.014,.013,z-.051,b+.017,.267,sill+.008,c.dull);
  if(h-topZ>.179)c.soldiers(a-.091,b+.094,topZ+.033,topZ+.174,-.008);
}
function cutLight(a,b,z,h,k,id,n,off=0){
  const y=aptSill[k]+off;
  c.pier(a,b,z,y-.016);
  c.pier(a,b,aptHead[k]+off+.023,h);
  c.ribbon(a,b,k,new Array(n).fill(1/n),id,.089,n===4?.145:0,off);
}
function eastCourt(){
  // The stair head is an independent projection from the long return.
  span([18.4,15.599],[5.982,15.599],w=>{
    const z=1.152;
    c.pier(0,w,.068,z,c.tower);
    const runs=[[.53,2.449,2],[3.017,5.16,2],[5.738,6.926,0],[7.603,9.32,2],[10.02,11.747,2]];
    let last=0;
    for(const [j,[a,b,n]]of runs.entries()){
      c.pier(last,a,z,3.211);
      if(n)cutLight(a,b,z,3.204,0,j+15,n,.213);
      else cutDoor(a,b,garden(18.4-a,15.599),3.193,0);
      last=b;
    }
    c.pier(last,w,z,3.215);
    B(.067,-.054,3.061,w-.029,.117,3.156,c.trim);
  });
  span([5.984,15.601],[5.984,12.566],w=>{
    B(0,.003,.095,w,.261,3.209,c.row);
    B(.011,-.006,.142,w-.013,.018,1.252,c.tower);
    B(.47,-.048,1.847,2.716,.069,2.755,c.dark);
    for(let i=0;i<13;i++){
      const z=1.877+i*.063;
      B(.49,-.073,z,2.692,-.032,z+.032,c.low);
    }
    for(const x of [.475,1.595,2.685])B(x-.029,-.093,1.847,x+.027,-.033,2.772,c.metal);
  });
  span([20.317,15.615],[7.783,15.615],w=>{
    for(let k=1;k<4;k++){
      const z=aptFloor[k],h=top(k);
      const windows=[[.362,2.524,2],[3.199,5.019,2],[5.861,8.299,2],[9.234,10.757,1]];
      let l=0;
      for(const [j,[a,b,n]]of windows.entries()){
        c.pier(l,a,z,h);cutLight(a,b,z,h,k,j+20,n);
        l=b;
      }
      c.pier(l,w,z,h);
      B(.02,-.016,z-.032,w-.022,.088,z+.014,c.cut);
    }
    // The upper return does not line up with a lower brick pier.
    // Route the leader around the head instead of crossing the glazing.
    const x=w-.313,q=20.317-8.732,g=garden(8.732,15.749);
    rodZ(x,-.084,3.332,12.271,.053,c.low,10);
    rod(v(x,-.084,12.269),v(x,.271,12.269),.054,c.low,10);
    rod(v(x,-.084,3.347),v(q,-.093,3.051),.053,c.low,10);
    rodZ(q,-.093,g+.164,3.071,.054,c.low,10);
    rod(v(q,-.093,g+.179),v(q,-.201,g+.081),.055,c.low,10);
    rodZ(q,-.201,g-.015,g+.093,.087,c.low,10);
    for(const [a,y]of [[x,3.398],[x,4.921],[x,7.691],[x,10.467],[x,11.812],[q,g+.433],[q,2.829]])
      B(a-.063,-.153,y,a+.063,.016,y+.039,c.dark);
  });
  span([7.783,15.615],[7.783,12.616],w=>{
    c.pier(0,w,3.131,12.04,c.row);
    for(const z of aptFloor.slice(1,4))panel(.007,w-.008,-.006,z-.01,z+.011,c.joint);
  });
  span([7.783,12.616],[0,12.616],w=>{
    c.pier(0,w,.091,3.223,c.brick);
    for(let k=1;k<4;k++){
      const z=aptFloor[k],h=top(k);
      c.pier(0,1.234,z,h);cutLight(1.234,3.771,z,h,k,25,2);
      c.pier(3.771,4.478,z,h);cutLight(4.478,6.953,z,h,k,26,3);
      c.pier(6.953,w,z,h);
    }
  });
}
function northCourt(){
  // Alternating recessed access balconies and the fixed central return.
  span([18.4,30.897],[18.4,15.599],w=>{
    const z=1.09;
    c.pier(0,w,.046,z,c.tower);
    let x=0;
    for(const [i,[a,b,n]]of [[.483,2.991,2],[3.578,4.828,0],[5.421,8.096,3],
      [8.942,11.046,2],[11.771,12.909,0],[13.411,14.884,1]].entries()){
      c.pier(x,a,z,3.216);
      if(n)cutLight(a,b,z,3.212,0,i+7,n,.186);
      else cutDoor(a,b,garden(18.4,30.897-a),3.173,0);
      x=b;
    }
    c.pier(x,w,z,3.214);
  });
  for(let j=1;j<northYardEdge.length;j++){
    const p=northYardEdge[j-1],q=northYardEdge[j];
    span(p,q,w=>{
      for(let k=1;k<4;k++){
        const z=aptFloor[k],h=top(k);
        if(j%2===0){
          c.pier(0,w,z,h);
          panel(0,w,-.006,z+.033,z+.056,c.joint);
          if(j===4){
            B(.244,-.05,z+1.19,.308,.023,z+1.617,c.low);
            B(.263,-.074,z+1.204,.289,-.021,z+1.599,c.high);
          }
        }else if(j===3){
          c.pier(0,.429,z,h);cutLight(.429,2.781,z,h,k,37,2);
          c.pier(2.781,3.461,z,h);cutLight(3.461,5.767,z,h,k,38,2);
          c.pier(5.767,w,z,h);
        }else {
          const l=j===1?.473:.343,b=l+1.037,r=j===1?1.929:1.769;
          c.pier(0,l,z,h);cutDoor(l,b,z,h,k);
          c.pier(b,r,z,h);
          cutLight(r,w-.278,z,h,k,j===1?42:43,j===1?4:1);
          c.pier(w-.278,w,z,h);
        }
      }
    });
  }
}
function balconies(){
  for(const [a,b]of [[15.615,18.747],[24.895,30.897]]){
    for(let j=1;j<=3;j++){
      const z=aptFloor[j],l=18.403,r=20.317;
      B(l,a,z-.179,r,b,z,c.dull);
      B(l-.012,a-.006,z-.16,l+.017,b+.008,z-.041,head);
      c.rail([18.493,a+.053],[18.493,b-.047],z,1.105,0,c.low);
      if(a<20)c.rail([18.492,a+.058],[r-.041,a+.058],z,1.106,2,c.low);
      if(j<3)c.lamp(19.174,a+.951,aptFloor[j+1]-.174);
      if(b>25){
        for(const t of [a+.119,b-.114]){
          B(l+.066,t-.053,z-.019,l+.146,t+.05,z+1.133,c.metal);
          B(l+.052,t-.072,z+1.115,l+.161,t+.074,z+1.152,c.high);
        }
      }
    }
  }
}
function plates(){
  // Slab edges terminate at the back of the brick piers. This gives the
  // coloured sealant joints a clean line while avoiding exposed Z ties.
  const outline=[[.039,.054],[29.022,.054],[30.371,1.371],[30.371,30.817],
    [20.351,30.817],[20.351,24.851],[18.426,24.851],[18.426,18.802],[20.351,18.802],
    [20.351,15.582],[7.817,15.582],[7.817,12.584],[.039,12.584]];
  for(const z of aptFloor.slice(1,4))slab(outline,z-.124,z,c.ceil,head,c.ceil);
  B(6.002,12.568,3.081,7.861,15.577,3.172,c.ceil);
}
export function rear190(){
  c.aptGroup('garden doors and recessed balconies',()=>{
    plates();eastCourt();northCourt();balconies();
  });
}
