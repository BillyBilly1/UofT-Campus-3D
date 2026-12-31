import {v,B,Z,Y,X,quad,plate,span,div,beam,rod,rodZ,frame,panel,ivory,zinc,brass,ash} from './craft.js';
import * as k from './mc22-kit.js';
import {masonry} from './square-kit.js';
import {eastUpper,eastLower,highReturn,northReturn,towerReturn,tallRoof,wingRoof} from './mc22-plan.js';
const floor=k.far,step=k.storey;
// From the southern wall northwards: short brick return, flared 4.8m
// bay, seven-metre run and another bay. The bay breaks do not coincide
// with the support columns below and cannot be laid out on a grid.
const topLayout=[
 [[1.251,3.132]],'r',[[.128,2.31],[2.441,4.702]],'r',
 [[.119,2.137],[4.979,7.138]],'r',[[.097,1.925],[2.075,3.94]],'r',
 [[.14,2.067],[4.832,6.797]],'r',[[.12,2.006],[2.16,3.936]],'r',
 [[.089,1.83],[1.946,3.661]],'r',[[.074,1.691],[1.824,3.453]],'r',[[.11,2.021]]
];
const midLayout=[
 [[1.119,3.463]],'r',[[.105,1.926],[2.061,3.953]],'r',
 [[.112,1.815],[1.954,3.655]],'r',[[.127,1.738],[1.866,3.528]],'r',
 [[.186,2.139],[3.887,5.889],[7.31,9.431]],'r',[[.12,2.543]]
];
function stack(a,b,rows,start,count,seed,accent=false){
  span(a,b,w=>{
    const end=floor+step*(start+count);
    if(rows==='r'){
      B(0,.009,floor+start*step,w,.243,end,k.sand);
      for(let j=start;j<start+count;j++){
        const z=floor+j*step;
        B(.016,-.008,z+.024,w-.005,.061,z+.081,k.biscuit);
      }
      return;
    }
    const left=rows.map(([l,r])=>[Math.max(l,.063),Math.min(w-.061,r)]);
    const base=accent?k.ochre:k.skins[seed%7];
    const holes=[];
    for(let j=start;j<start+count;j++){
      const z=floor+j*step;
      for(const [l,r]of left)holes.push([l,r,z+k.sill,z+k.head]);
    }
    masonry(0,w,.004,.231,floor+start*step,end,base,holes);
    for(let j=start;j<start+count;j++){
      const z=floor+j*step,lite=accent?k.course:k.biscuit;
      B(0,-.012,z+.011,w,.062,z+.081,lite);
      if(j===start)B(0,-.033,z-.012,w,.172,z+.129,k.stone);
      if(j===start+count-1)B(0,-.041,z+step-.056,w,.157,z+step+.081,k.buff);
      for(const [i,[l,r]]of left.entries()){
        const id=seed*193+7*i+11*j;
        k.pair(l,r,.003,z+k.sill,z+k.head,id,true,.72,w<2.64);
      }
      if(w>6){
        const x=w*.5;
        B(x-.022,-.013,z-.002,x+.028,.053,z+step-.042,k.sand);
      }
      if(seed===0){
        k.vent(.512,-.008,z+1.844,.259,.184,true);
      }
    }
  });
}
function east(){
  for(let j=0;j<topLayout.length;j++){
    const cut=j>8,split=j===8;
    if(split){
      const seam=[25.862,-.103],a=eastUpper[j],b=eastUpper[j+1];
      stack(a,seam,[[.14,2.067]],0,5,j);
      stack(a,b,topLayout[j],5,4,j);
      continue;
    }
    stack(eastUpper[j],eastUpper[j+1],topLayout[j],cut?5:0,cut?4:9,j);
  }
  for(let j=0;j<midLayout.length;j++)stack(eastLower[j],eastLower[j+1],midLayout[j],0,5,25+j,j===0);
  stack(eastLower[0],[25.862,-.103],'r',0,5,44);
}
function north(){
  // The north wall returns across Stephanie. Its two diagonal shoulders
  // and the two shallow fins are separate from the stair core.
  const layout=['r',[[.126,1.976]],'r',[[.352,2.252],[3.124,5.024],[5.878,7.817]],
    'r',[[.21,2.098],[2.229,4.194]],'r',[[.166,2.061],[4.253,6.131]],'r',[[.113,2.074]],'r',
    [[.244,2.077],[3.258,5.31]],[[.681,2.433],[3.019,4.949],[7.617,9.364],[11.414,13.329]],
    [[.36,2.327],[3.731,5.528],[6.779,8.667]],[[.332,2.138],[3.216,4.962]]];
  let last=eastLower.at(-1);
  for(const [i,p]of northReturn.entries()){
    if(i>=layout.length)break;
    stack(last,p,layout[i],0,5,i+46,i===8);
    last=p;
  }
  for(const j of [1,2,4]){
    const p=northReturn[j],u=p[0],t=p[1];
    B(u-.173,t-.064,floor,u+.022,t+.071,k.topWing,k.sand);
  }
}
function southFace(){
  // The wide blind screen is visible even from Queen. Fins and
  // horizontal strips sit in front of a solid wall. There are no
  // regular window bays punched through this part of the gable.
  // Nest the flanges in the end cap, clear of the measured north lip
  // of 14 McCaul (the nearest return across the slot below).
  span([-.362,highReturn.at(-1)[1]],[-.362,eastUpper[0][1]],w=>{
    const l=2.933,r=w-1.483;
    B(0,.021,floor,w,.248,k.topTall,k.wheatLight);
    for(let i=0;i<9;i++){
      const z=floor+i*step;
      B(0,-.014,z+.017,w,.1,z+.077,k.ochre);
      B(l,-.054,z+.011,r,.036,z+step-.04,k.white);
      B(l,-.089,z+step-.07,r,.046,z+step+.079,k.post);
      for(let j=0;j<6;j++){
        const a=div(j,6,l,r),b=div(j+1,6,l,r);
        panel(a+.043,b-.038,-.059,z+.116,z+step-.241,j%2?k.white:k.pale);
        if(i>4&&i<8)k.vent(a+.47,-.064,z+.158,.499,.177,false);
      }
    }
    for(let j=0;j<=6;j++){
      const u=div(j,6,l,r);
      B(u-.076,-.147,floor,u+.069,-.024,k.topTall+.09,k.pale);
      B(u-.042,-.154,floor,u+.041,-.116,k.topTall+.091,k.post);
    }
    B(.186,-.043,floor,.426,.091,k.topTall,k.sand);
  });
}
function returns(){
  stack(eastUpper.at(-1),highReturn[0],[[.632,2.622],[3.594,5.571],[6.354,8.384]],5,4,62);
  stack(highReturn[2],highReturn[3],[[.386,2.378],[2.792,4.641]],0,9,71);
  stack(highReturn[3],highReturn[4],'r',0,9,72);
  stack(highReturn[4],highReturn[5],[[.249,2.263],[4.449,6.356]],0,9,73);
  stack(highReturn[5],highReturn[6],'r',0,9,74);
  const a=highReturn[6],b=highReturn[7];
  stack(a,b,[[.506,2.522],[3.012,5.082],[7.01,9.017],[10.382,12.492],[13.291,15.28],[16.879,18.951]],0,9,75);
  stack(b,highReturn[8],[[.654,2.686],[3.174,4.971],[5.665,7.631]],0,9,76);
  stack(highReturn[8],highReturn[9],[[.328,2.187],[2.826,4.643]],0,9,77);
}
function core(){
  // Full height service block at the junction of the two roofs.
  const base=floor;
  for(let i=0;i<towerReturn.length;i++){
    const a=towerReturn[i],b=towerReturn[(i+1)%towerReturn.length];
    span(a,b,w=>{
      const h=i===1?k.topWing:base;
      B(0,.013,h,w,.197,36.309,i===4?k.sand:k.biscuit);
      B(0,-.047,36.243,w,.213,36.434,k.cap);
      for(let j=0;j<9;j++){
        const z=base+j*step;
        if(z<h)continue;
        B(0,-.013,z+.013,w,.044,z+.078,k.stone);
      }
      if(w>3){
        for(const x of [.814,w-1.014]){
          B(x-.471,-.052,32.779,x+.465,.174,35.267,k.stone);
          panel(x-.421,x+.41,-.068,32.825,35.212,k.dark);
          for(let j=0;j<19;j++){
            const z=32.915+.121*j;
            B(x-.42,-.096,z,x+.423,-.059,z+.043,k.mid);
          }
        }
      }
    });
  }
}
export function mc22Upper(){
  k.section('stepped east bays and the copper-coloured end',east);
  k.section('north return over the Stephanie frontage',north);
  k.section('ribbed screen and the park elevation',()=>{southFace();returns();core()});
}

