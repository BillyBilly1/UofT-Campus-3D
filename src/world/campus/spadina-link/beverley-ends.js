// The neighbouring buildings are recorded by OID and projected outline.
// The positions of windows, masonry and cornices are interpretations.
import {edgeHouses} from './beverley-ends-plan.js';
import {B,group,perimeter,roofPlate,pipe,paint,wall,cream,iron,brass,
  zinc,limestone,lead,tar,panel,ledge,line,glass,under,side,ash,maple,fir,glow} from './detail.js';
import {sash,gable} from './market-joinery.js';
const mass={
  141030:[wall.ox,cream,3.488,6.656],
  140964:[wall.brown,limestone,4.015,7.737],
  140877:[wall.cream,iron,3.723,7.511],
  141091:[wall.rust,cream,3.988],
  141284:[wall.honey,paint.spruce,3.662,6.638],
  141288:[wall.sand,paint.wine,3.23,6.178],
};
function entry(l,r,t,no,frame,colour){
  const c=(l+r)*.5;
  panel(l,r,0,0,.162,limestone);
  panel(l,r,0,.162,1.34,colour);
  panel(l+.116,r-.116,.013,1.327,2.316,glass);
  for(const s of [l,r-.111])B(s,-.047,.142,s+.111,.086,2.463,frame);
  for(const z of [.261,1.238,2.287])B(l+.083,-.038,z,r-.082,.013,z+.082,frame);
  B(c-.02,-.017,1.298,c+.021,.067,2.331,frame);
  under(l,r,0,1.421,.14,limestone);
  for(const s of [l,r])side(s,0,1.421,.14,2.451,cream,s===r);
  panel(l,r,1.401,.144,2.465,wall.brown);
  panel(l,r,0,2.324,t,frame);
  pipe(r-.172,-.101,.958,1.274,.017,brass);
  B(l-.088,-.136,2.417,r+.083,.022,2.744,colour);
  line(no,c,-.147,2.578,.451,.132,cream,2);
}
// The stepped return of OID 140877 faces down the drive alongside 42.
// Keep the service recess and all grilles inside the property. No extra
// street door is implied by the setback. Equipment and rooms inferred.
function serviceEnd(w,h,skin,z,t){
  const l=.531,r=w-.599;
  panel(0,l,0,0,h,skin);
  panel(r,w,0,0,h,skin);
  panel(l,r,0,0,.564,skin);
  panel(l,r,0,2.764,h,skin);
  panel(l,r,.578,.564,2.764,iron);
  side(l,0,.578,.564,2.764,limestone);
  side(r,0,.578,.564,2.764,limestone,true);
  under(l,r,0,.578,.564,lead);
  under(l,r,0,.578,2.764,lead,true);
  for(const [a,b]of [[l+.053,l+1.182],[l+1.267,r-.064]]){
    for(const x of [a,b-.063])B(x,.018,.576,x+.063,.298,2.754,lead);
    for(let j=0;j<14;j++){
      const u=.611+j*.151;
      B(a+.062,.062,u,b-.059,.258,u+.052,zinc);
      B(a+.062,.051,u,b-.059,.081,u+.084,ash);
    }
  }
  for(const y of [.313,z,t,h-.132]){
    B(0,-.038,y-.101,w,.026,y-.027,limestone);
    B(0,-.042,y-.029,w,.035,y+.022,lead);
  }
  for(const x of [.257,w-.26]){
    for(let j=0;j<4;j++){
      const a=.191+j*(h-.192)*.25;
      pipe(x,.002,a,a+(h-.192)*.25,.044,zinc);
      B(x-.063,-.044,a+.086,x+.063,.033,a+.143,iron);
    }
  }
  for(let i=0;i<3;i++){
    const x=1.028+i*1.721;
    B(x-.673,-.031,z+1.069,x+.672,.019,z+2.318,limestone);
    panel(x-.602,x+.599,-.034,z+1.112,z+2.276,wall.pale);
  }
}
function laneRoom(a,b,i,j,z){
  // Glazing setback and room dimensions follow the wide lights in sash.
  const c=(a+b)*.5,r=Math.min((b-a)*.446,2.43);
  const l=c-r+.094,t=c+r-.094,s=z*.14;
  if(i===0&&j===1){
    B(l,.48,s,t,1.251,s+.573,iron);
    for(let k=0;k<4;k++){
      const u=l+.083+k*.323;
      B(u,.581,s+.572,u+.278,1.122,s+.976,k%2?wall.red:wall.honey);
    }
    return;
  }
  if(i===3&&(j===2||j===4)){
    for(const y of [.083,.522,.878,1.431]){
      B(l,.427,s+y,t,1.192,s+y+.045,maple);
      for(let k=0;k<(j===2?5:3);k++){
        const x=l+.098+k*.313;
        B(x,.507,s+y+.046,x+.279,.939,s+y+.276+(k%2)*.07,
          [paint.bottle,cream,wall.red,lead][(j+k)%4]);
        panel(x+.052,x+.218,.503,s+y+.159,s+y+.212,ash);
      }
    }
    for(const x of [l,t-.072])B(x,.473,s,x+.072,1.157,s+1.933,fir);
  }else{
    const x=j%2?l+.363:t-.411;
    B(l,.654,s,t,1.238,s+.664,lead);
    B(l-.019,.586,s+.652,t+.016,1.302,s+.748,limestone);
    B(x-.186,.693,s+.748,x+.196,.979,s+1.037,iron);
    B(x-.15,.731,s+1.031,x+.154,.966,s+1.117,ash);
    for(const q of [l+.114,t-.113])pipe(q,.784,s+.756,s+1.162,.037,zinc);
  }
  B(l,.76,z-.848,t,.927,z-.79,glow);
  for(const x of [l+.066,t-.071])pipe(x,.836,z-.797,z-.356,.012,iron,6);
}
function bays(id,i,w,h){
  const [brick,frame,start,end]=mass[id];
  let bays,door;
  if(id===141030){
    if(i===1){bays=[0,2.636,w];door=[2.636,w,'185A']}
    if(i===5){bays=[0,1.46,w];door=[0,1.46,'185']}
    if(i===8)bays=[0,2.471,6.641,w];
  }
  if(id===140964){
    if(i===1){bays=[0,3.102,w];door=[3.102,w,'189']}
    if(i===3){bays=[0,1.597,3.486,w];door=[0,1.597,'187']}
    if(i===8)bays=[0,4.519,w];
  }
  if(id===140877){
    if(i===7){bays=[0,3.106,5.059,7.617,w];door=[3.106,5.059,'36']}
    if(i===8)bays=[0,2.275,5.914,8.388,11.521,w];
    if(i===0)bays=[0,3.995,6.426,9.466,w];
    if(i===3)bays=[0,3.787,6.542,10.718,13.313,17.038,w];
  }
  if(id===141091){
    if(i===0){bays=[0,2.648,4.907,w];door=[4.907,w,'33']}
    if(i===1)bays=[0,3.311,w];
  }
  if(id===141284){
    if(i===14)bays=[0,w];
    if(i===3){bays=[0,w];door=[0,w,'31']}
  }
  if(id===141288){
    if(i===1){bays=[0,1.433,w];door=[0,1.433,'139']}
    if(i===4){bays=[0,4.183,w];door=[4.183,w,'137']}
    if(i===17)bays=[0,2.579,5.691,8.461,w];
  }
  if(id===140877&&i===1)return serviceEnd(w,h,brick,start,end);
  if(id===140877 && [4,5,6].includes(i)){
    // Three short stepped faces connect the school glazing to the
    // side drive. Keep the wall solid and return each horizontal band.
    panel(0,w,0,-.012,h,brick);
    B(.003,-.063,.11,w-.004,.036,.412,limestone);
    for(const z of [start,end,h]){
      B(0,-.085,z-.157,w,.042,z-.036,limestone);
      B(0,-.113,z-.036,w,.037,z+.007,lead);
    }
    if(i===6)pipe(.229,-.068,.154,h,.044,zinc);
    return;
  }
  if(!bays){
    panel(0,w,0,-.012,h,brick);
    if(w>3.27)ledge(0,w,.045,.282,.127,limestone);
    return;
  }
  for(let j=1;j<bays.length;j++){
    const a=bays[j-1],b=bays[j],wide=b-a>2.567;
    if(door&&door[0]===a)entry(a,b,start,door[2],frame,id===141030?paint.bottle:wall.brown);
    else sash(a,b,0,start,brick,id===140877?'g':wide?'t':'w',frame,limestone);
    if(id===140877&&(i===0||i===3)&&b-a>2.34)laneRoom(a,b,i,j,start);
    sash(a,b,start,end??h,brick,id===141091?'a':wide?'t':'w',frame,limestone);
    if(end)sash(a,b,end,h,brick,id===140877?'g':'w',frame,cream);
  }
  ledge(0,w,.074,start-.116,.145,frame);
  ledge(0,w,.124,h-.159,.178,lead);
  if(door){
    pipe(.094,-.076,.14,h,.048,zinc);
    if(id===141030||id===141091)gable(.11,w-.132,h,id===141030?1.289:1.97,brick,frame,'loft',3.769);
  }
}
export function endHouses(){
  for(const [id,h,name,ring] of edgeHouses){
    group('比弗利街邻地 · '+name+' / '+id);
    roofPlate(ring,h,tar);
    perimeter(ring,(w,i)=>bays(id,i,w,h));
  }
}

// The neighbouring returns are emitted after the Beverley street pass.
// They do not have an independent shop key in spadinaLink(selection).
export function previewSelection(name){
  if (!edgeHouses.some(([id])=>name.endsWith(' / '+id))) throw Error('Unknown Beverley return '+name);
  endHouses();
}
