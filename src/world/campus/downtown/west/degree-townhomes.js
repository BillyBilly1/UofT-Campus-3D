// Six townhome doors, but five projecting windows. The northern one
// straddles two leaves. The south projection has no lower lantern.
import {M,B,X,Y,Z,v,span,panel,quad,frame,div,rod,rodZ,beam,alloy,pi,slab,rect} from './craft.js';
import {pierLimits,patioBounds,timberDoors,westBay,litReturns} from './degree-plan.js';
import * as c from './degree-kit.js';
const grille=new M(0x4c4d4c,.42), sky=new M(0x45556a,.481), steel=new M(0x403f44,.58);
function forecourts(){
  for(const [i,[l,r]] of patioBounds.entries()){
    const z=[1.032,1.072,1.093][i];
    c.shaleWall(l,r,.135,.332,.211,z-.057,i*11,7);
    B(l-.023,.106,z-.062,r+.021,.502,z,c.capStone);
    for(let x=l+.87;x<r-.08;x+=.874)B(x-.002,.104,z-.059,x+.003,.504,z+.0018,c.fill);
    if(i){
      // One perpendicular low party wall between the two forecourts.
      const m=i===1?13.044:24.244;
      B(m-.093,.467,.184,m+.092,1.223,z-.038,c.fill);
      B(m-.109,.497,z-.044,m+.109,1.217,z-.007,c.capStone);
      for(const d of [-1,1]){
        const x=m+d*.093;
        span([x,d===1?.467:1.197],[x,d===1?1.197:.467],w=>c.shale(0,w,0,.223,z-.057,i+1));
      }
    }else{
      // Recessed ventilation grate immediately outside the northern wall.
      B(l+.183,-.443,.191,r-.119,.092,.222,c.boot);
      frameGrate(l+.184,r-.12,-.441,.091);
    }
  }
}
function frameGrate(l,r,t,h){
  for(let i=0;i<=10;i++)B(l,div(i,10,t,h)-.007,.221,r,div(i,10,t,h)+.008,.239,grille);
  for(let i=0;i<=6;i++)B(div(i,6,l,r)-.012,t,.224,div(i,6,l,r)+.011,h,.242,c.bevel);
}
function wallLight(x,y,z){
  B(x-.044,y-.031,z-.102,x+.044,y+.012,z+.099,c.shadow);
  rodZ(x,y-.057,z-.103,z+.107,.043,c.graphite);
  rodZ(x,y-.057,z-.109,z-.101,.036,c.dimmer);
  rodZ(x,y-.057,z+.105,z+.111,.036,c.dimmer);
}
function woodDoor(i){
  const [l,r]=timberDoors[i],sg=i%2?-1:1,x=sg===1?l+.116:r-.116;
  frame(l-.018,r+.018,1.302,.217,2.445,.046,.181,c.jamb);
  c.planks(l+.031,r-.031,1.368,.248,2.409,7,2*i);
  B(l+.052,1.354,.25,r-.052,1.379,.302,alloy);
  B(l-.009,1.261,.207,r+.01,1.496,.252,c.bevel);
  for(const z of [1.003,1.261]) rod(v(x,1.364,z),v(x,1.285,z),.013,alloy);
  rodZ(x,1.285,.927,1.339,.015,c.white);
  rod(v(x,1.365,1.445),v(x,1.339,1.445),.024,alloy,12);
  B(x-.041,1.348,1.021,x+.042,1.368,1.304,c.graphite);
  if(i%2===0){
    const u=r+.104;
    B(u-.031,1.225,1.289,u+.036,1.327,1.448,c.oxide);
    rod(v(u,1.23,1.359),v(u,1.212,1.359),.014,alloy,10);
  }
}
function opaquePiers(){
  // The roof terrace partitions rise a full storey above the oriel caps.
  for(const [i,[l,r]]of pierLimits.entries()){
    const h=[11.802,11.868,11.803][i];
    c.shaleWall(l,r,.012,1.486,.184,8.78,6*i+1);
    c.shaleWall(l,r,.012,2.556,8.78,h-.052,4*i+2);
    B(l-.017,-.013,h-.057,r+.018,2.578,h,c.oxide);
    for(const z of [2.925,5.946,8.848])B(l-.004,-.019,z,r+.003,.024,z+.008,c.fill);
  }
  c.shaleWall(.009,1.62,1.207,.352,.136,10.011,1,2);
  for(const x of [.56,1.006])wallLight(x,1.19,2.214);
  for(const [l,r,j]of litReturns){
    c.shaleWall(l,r,1.204,.326,.18,9.021,j);
    for(const x of [l+.351,r-.351])wallLight(x,1.188,1.938);
  }
  for(const [l,r,seed]of [[.009,7.044,7],[7.843,18.244,5],[19.046,29.444,1]]){
    c.shaleWall(l,r,1.196,.291,8.68,10.043,seed,4);
    B(l,1.163,10.038,r,1.523,10.091,c.oxide);
    B(l,1.187,8.633,r,1.578,8.687,c.boot);
  }
}
function groundGlass(l,r,divisions,door,blind=0){
  const z=.227,h=2.793,cut=2.424;
  B(l,1.345,z-.057,r,3.903,z+.044,c.plinth);
  panel(l,r,3.833,z+.03,h+.03,door%4===0?c.roomLit:c.room);
  B(l,1.384,h-.032,r,3.91,h+.009,c.grey);
  const [dl,dr]=timberDoors[door];
  for(let i=1;i<divisions.length;i++){
    const a=divisions[i-1],b=divisions[i];
    if(Math.abs(a-dl)<.02){
      woodDoor(door);
    }else{
      panel(a,b,1.351,z+.054,cut,c.glass[(door+4*i)%7]);
      if(blind)c.blind(a,b,1.351,cut,Math.min(2.084,blind+(.22*i)%1),c.tint);
      if(b-a>.794&&i===1){
        B(a+.053,2.649,z+.05,b-.062,3.294,z+.681,c.oxide);
        B(a+.024,2.591,z+.671,b-.03,3.322,z+.717,c.white);
      }
    }
    panel(a,b,1.351,cut,h,c.transom);
    if(i>1)c.mullion(a,1.322,z,h,.025);
  }
  for(const x of (door===1?[r]:[l,r]))c.mullion(x,1.322,z,h,.035);
  c.crossBar(l,r,1.316,cut);
  B(l,1.301,z,r,1.396,z+.069,c.graphite);
  // Continuous solid demising surface behind the paired storm jamb.
  const wall=door%2===0?r:l;
  if(door!==1)B(wall-.038,1.392,z+.011,wall+.039,3.943,h-.004,c.room);
}
function vestibules(){
  groundGlass(1.62,3.886,[1.62,2.304,2.743,3.683,3.886],0,.593);
  groundGlass(3.886,7.044,[3.886,4.105,5.045,5.918,7.044],1,1.571);
  groundGlass(7.843,12.445,[7.843,8.959,10.233,11.455,12.395,12.445],2);
  groundGlass(13.645,18.244,[13.645,13.713,14.653,15.918,17.041,18.244],3,1.147);
  groundGlass(19.046,23.644,[19.046,20.188,21.409,22.657,23.597,23.644],4);
  groundGlass(24.845,29.444,[24.845,24.898,25.838,26.957,28.119,29.444],5,.231);
}
function lantern(x){
  const [l,r]=westBay[x],pair=x===0,startsHigh=x===4;
  const cuts=pair?[l+.123,2.632,3.683,4.058,5.097,r-.146]:
    startsHigh?[l+.137,27.137,28.274,r-.101]:[l+.133,(l+r)*.5,r-.139];
  const low=startsHigh?5.734:2.728,peak=x===0?8.79:8.68;
  
  // End faces are opaque returns wrapping the recessed glaze.
  for(const [i,u]of [l+.048,r-.054].entries()){
    B(u-.056,.015,low,u+.057,1.402,peak,c.graphite);
    B(u-.07,.001,low+.01,u+.07,.175,peak,c.jamb);
    if(i===1)B(u+.054,.06,6.143,u+.058,1.348,6.151,c.shadow);
  }
  B(l,.002,low,r,1.452,low+.182,c.graphite);
  B(l,.008,peak-.173,r,1.503,peak,c.graphite);
  for(const y of [.3,.812,1.289]) B(l+.091,y,low-.008,r-.091,y+.009,low+.018,c.boot);
  for(const xx of cuts)c.mullion(xx,.04,low+.168,peak-.162,pair&&xx===3.683?.071:.028);
  for(const [z,h,j] of [[2.915,5.747,0],[5.938,peak-.173,1]]){
    if(startsHigh&&j===0)continue;
    for(let k=0;k<cuts.length-1;k++){
      const a=cuts[k],b=cuts[k+1],vent=(pair&&[1,2].includes(k))||(!pair&&k===x%2&&j===0)||startsHigh&&k===2;
      if(pair&&k===2) {
        panel(a,b,.046,z,h,c.graphite);
        B(a+.032,.05,z,b-.032,3.38,h,c.room);
        continue;
      }
      panel(a,b,.078,z,h,c.glass[(x*2+k+j)%7]);
      if(vent)c.crossBar(a,b,.024,j===1?6.921:3.919);
      if(!j||x%2===1)c.crossBar(a,b,.027,h-.221);
      const drawn=[[.131,1.326,1.971,.821,1.507],[.033,.461,.038,.111,.493],[.094,1.179,1.763,1.497,.204]][(k+j)%3][x];
      c.blind(a,b,.046,h-.032,drawn,j?c.white:c.tint);
    }
    if(!j){
      B(l+.107,.044,h-.023,r-.111,1.621,5.951,c.graphite);
      c.crossBar(l+.11,r-.112,.031,h);
      c.crossBar(l+.11,r-.112,.031,5.937);
    }
    c.crossBar(l+.123,r-.125,.031,z+.026);
    B(l+.111,.08,z-.121,r-.111,3.71,z+.014,c.plinth);
    const u=cuts[x%2+1]-.24;
    B(u-.12,.989,z+.016,u+.492,1.844,z+.457,c.oxide);
    B(u-.142,.976,z+.428,u+.514,1.861,z+.515,j===1?c.tint:c.grey);
    if(x===0&&j===1){
      for(const y of [.81,1.34]){
        rodZ(4.638,y,z+.016,z+.831,.024,alloy);
        rodZ(4.638,y,z+.782,z+1.116,.153,c.white,14,.118);
      }
    }
  }
  const a=v(l,.016,peak),b=v(r,.016,peak),d=v(l,1.367,9.131),e=v(r,1.367,9.131);
  quad(a,b,e,d,sky);
  for(const [u,n]of [[l,-1],[r,1]]){
    const tip=v(u,1.367,peak);
    const aa=v(u,.016,peak),bb=v(u,1.367,9.131);
    if(n===1)quad(aa,tip,bb,bb,c.graphite);else quad(aa,bb,tip,tip,c.graphite);
  }
  const strips=[8,5,5,5,8][x];
  for(let k=0;k<=strips;k++){
    const u=div(k,strips,l+.01,r-.01);
    beam(v(u,.012,peak+.014),v(u,1.357,9.144),.025,.032,steel,X);
  }
}
function recess(l,r,id,skipTop=false){
  const split=r-l>1.59?Math.round((r-l)/1.101):1;
  for(const [z,h,j]of [[2.798,5.769,0],[5.942,8.695,1]]){
    if(skipTop&&j===1)continue;
    for(let i=0;i<split;i++){
      const a=div(i,split,l,r),b=div(i+1,split,l,r);
      panel(a,b,1.351,z,h,c.glass[(i+j+id)%7]);
      if(i!==0||!skipTop)c.mullion(a,1.315,z,h);
      c.crossBar(a,b,1.297,z+1.034);
      c.crossBar(a,b,1.301,h-.191);
      if((id+j+i)%3!==1)c.blind(a,b,1.357,h-.037,(id+i)%2?.863:1.461,c.tint);
    }
    c.mullion(r,1.315,z,h);
    if(!j)B(l,1.298,h,r,1.45,5.949,c.graphite);
  }
}
function townUpper(){
  for(const [l,r,i]of [[1.62,7.044,0],[7.844,12.445,1],[13.645,18.244,2],[19.046,23.644,3],[24.845,29.444,4]]){
    const [a,b]=westBay[i];
    if(a-l>.02)recess(l,a,i);
    if(r-b>.02)recess(b,r,i+2);
    if(i===4)recess(a,b,1,true);
    for(const z of [2.81,5.892]){
      panel(l,r,4.247,z,Math.min(z+3.074,8.953),[0,1,3].includes(i)?c.room:c.roomLit);
      B(l-.025,1.306,z,r+.027,4.335,z+.109,c.plinth);
      B(l-.017,1.38,z,l+.024,4.36,z+2.943,c.room);
      B(r-.023,1.38,z,r+.02,4.36,z+2.943,c.room);
    }
    lantern(i);
  }
}
export function townhomes(){
  c.degreeGroup('three masonry divisions and six entrances',()=>{
    opaquePiers();
    forecourts();
    vestibules();
  });
  c.degreeGroup('lantern at two levels, paired bays and southern overhang',townUpper);
}
