// Outer returns on the westward sight lines. City MASSING 2025, OAR and
// Kensington Market HCD vol 2, pp 59–72, 156–158, 179–185. Eaves, party
// widths, finishes, dormer depth and rear elevations are reconstructed.
import {outerBlocks} from './bellevue-survey.js';
import {B,group,v,quad,side,pipe,rod,roofPlate,perimeter,panel,ledge,door,sash,wall,
  paint,cream,ash,iron,limestone,tar,lead,zinc,maple,brass,gable,stack} from './market-joinery.js';
import {shop,porch,rail} from './augusta-corners.js';
const dark=paint.charcoal;
const blocks={
  140440:['68 Oxford',wall.rose,6.102],
  140183:['70–76 Oxford',wall.ox,5.981],
  140300:['77–79 Oxford',wall.red,6.612],
  140164:['81–87 Oxford',wall.brick,6.232],
  140492:['89 Oxford',wall.brown,7.384],
  140493:['91 Oxford',wall.pale,13.08],
  140135:['87 Bellevue',wall.rust,7.564],
  140342:['68–70 Nassau',wall.ox,7.916],
  140328:['72–74 Nassau',wall.rose,5.042],
  140563:['69 Nassau',wall.warm,4.86],
  140559:['71–75 Nassau',wall.clay,4.989],
  140304:['78–80 Nassau',wall.red,5.27],
  140249:['82–84 Nassau',wall.gold,6.165],
  140337:['86–88 Nassau · 61A Bellevue',wall.rust,6.294],
  140121:['49–61 Bellevue · 83 Nassau',wall.brick,5.693],
};
function entry(a,b,t,m,frame,no){
  const x=(a+b)/2,u=Math.min(.57,(b-a)*.416);
  panel(a,x-u,0,0,t,m);panel(x+u,b,0,0,t,m);
  door({a:x-u,b:x+u,d:.29,no:String(no)},t,frame);
  B(x-u-.08,-.185,t-.07,x+u+.08,.043,t+.063,limestone);
}
function attic(a,b,h,top,m,frame,n=1){
  const d=.793,run=3.681;
  const slope=(l,r)=>quad(v(l,-.113,h),v(r,-.113,h),v(r,d,top),v(l,d,top),m);
  let start=a;
  quad(v(a,d,top),v(b,d,top),v(b,run,top),v(a,run,top),tar);
  panel(a,b,run,h,top,lead);
  for(const [x,s] of [[a,1],[b,-1]]){
    const u=x+.014*s;
    quad(v(x,-.113,h),v(u,d,top),v(u,run,top),v(x,run,h),m);
  }
  for(let j=0;j<n;j++){
    const x=a+(j+.5)*(b-a)/n;
    slope(start,x-.729);
    start=x+.729;
    side(x-.729,0,1.011,h,top-.141,lead,true);
    side(x+.729,0,1.011,h,top-.141,lead);
    sash(x-.729,x+.729,h,top-.121,m,'t',frame);
    B(x-.812,-.221,top-.156,x+.812,1.177,top+.012,frame);
  }
  slope(start,b);
  ledge(a,b,.219,h-.148,.18,frame);
}
function house(a,b,h,m,frame,no,reverse,form='t'){
  const z=h*.513,l=reverse?b-1.582:a,u=reverse?b:a+1.582;
  entry(l,u,z,m,frame,no);
  sash(reverse?a:u,reverse?l:b,0,z,m,form,frame);
  sash(a,(a+b)/2,z,h,m,'a',frame);
  sash((a+b)/2,b,z,h,m,'w',frame);
  ledge(a,b,.149,z-.079,.108,limestone);
  ledge(a,b,.183,h-.148,.173,frame);
}
function works(i,w,h,m){
  const n=i===5?7:3;
  for(let j=0;j<n;j++){
    const a=j*w/n,b=(j+1)*w/n,c=(a+b)/2;
    if(i===5&&j===3){
      entry(a,b,4.708,m,dark,91);
      for(const x of [c-1.023,c+1.023]){
        B(x-.163,-.273,.127,x+.163,.027,4.263,limestone);
        for(let k=0;k<8;k++)B(x-.186,-.29,.209+k*.483,x+.186,-.221,.29+k*.483,cream);
      }
      for(let k=0;k<16;k++){
        const at=t=>v(c+Math.cos(t)*1.035,-.166,4.237+Math.sin(t)*.736);
        rod(at(k*Math.PI/16),at((k+1)*Math.PI/16),.145,limestone,5);
      }
    }else{
      sash(a,b,0,1.713,limestone,'t',dark);
      sash(a,c,1.713,4.708,m,'w',dark);sash(c,b,1.713,4.708,m,'w',dark);
    }
    for(const [p,q]of [[a,c],[c,b]]){
      sash(p,q,4.708,8.684,m,'t',dark);
      sash(p,q,8.684,h,m,'r',dark);
    }
    const x=a+.111;
    B(a,-.106,1.65,a+.222,.03,h-.634,wall.cream);
    B(a,-.19,h-.813,x+.176,.034,h-.392,limestone);
  }
  for(const z of [.367,1.604,4.612,8.577,12.381,12.792])ledge(0,w,.231,z,.162,limestone);
  for(let x=.161;x<w-.13;x+=.318)B(x,-.273,12.444,x+.111,-.128,12.782,cream);
}
function oxford(id,i,w,h,m,top){
  if(id===140493&&(i===0||i===5)){works(i,w,h,m);return true}
  if(id===140183&&(i===0||i===13)){
    for(let j=0;j<2;j++){
      const a=j*w/2,b=a+w/2,x=(a+b)/2,no=(i===0?72:76)-2*j;
      house(a,b,h,m,cream,no,j===0,'r');
      const l=j?a+1.335:a,r=j?b:b-1.335;
      gable(l,r,h,top-h,wall.red,cream,'loft',6.8);
      const p=j?a+.719:b-.719;
      pipe(p,.642,h,h+.841,.591,wall.rose,8);
      rod(v(p,.642,h+.784),v(p,.642,top),.783,lead,8,.059);
      pipe(p,.642,top-.072,top+.206,.029,brass,6);
      B(x-.075,-.121,h-.524,x+.075,.008,h-.072,limestone);
    }
    return true;
  }
  if(id===140440&&i===0||id===140492&&i===3||id===140135&&(i===3||i===10)){
    if(id===140135&&i===3){
      for(const a of [0,w/2]){
        sash(a,a+w/2,0,3.741,m,'t',cream);sash(a,a+w/2,3.741,h,m,'a',cream);
      }
    }else house(0,w,h,m,cream,id===140440?68:id===140492?89:87,id===140492,'r');
    porch(.082,w-.089,h*.513,m,id===140440?1.346:1.119,id===140492?dark:cream);
    if(id===140135){
      attic(.048,w-.048,h,top,lead,cream,2);
      rail(.13,w-1.918,-2.463,.121,cream);
    }else gable(.065,w-1.63,h,top-h,m,cream,id===140492?'round':'loft',6.187);
    return true;
  }
  if(!(id===140300||id===140164))return false;
  const no=id===140300?77:i===26?85:81;
  if(id===140300?i===13:i===22||i===26){
    for(const [a,b,num] of [[0,w/2,no],[w/2,w,no+2]])entry(a,b,3.116,m,no===85?maple:cream,num);
    sash(0,w,3.116,h,m,'a',cream);
    return true;
  }
  if(!(id===140300?[11,15]:[1,20,24]).includes(i))return false;
  const n=i===24?2:1;
  for(let j=0;j<n;j++){
    const a=j*w/n,b=(j+1)*w/n,west=i===1||j===1,trim=west?dark:cream;
    sash(a,b,0,3.116,m,'t',trim);sash(a,b,3.116,h,m,'r',trim);
    ledge(a,b,.162,3.048,.162,trim);
    if(id===140164)porch(a+.038,b-.039,2.903,m,1.18,west?maple:cream);
    gable(a+.013,b-.013,h,top-h,id===140300?wall.scarlet:m,trim,west?'round':'loft',7.421);
    for(let k=0;k<5;k++)B(a+.26+k*.177,-.123,h-.301,a+.336+k*.177,.031,h-.068,trim);
  }
  return true;
}
function nassau(id,i,w,h,m,top){
  if(id===140342&&i===1){
    // The city's point order for this pair runs eastward.
    for(let k=0;k<2;k++){
      const a=k*w/2,b=a+w/2;
      house(a,b,h,m,cream,68+2*k,k===0,'r');
      gable(a+.024,b-.024,h,top-h,wall.brown,cream,'loft',7.298);
      for(const x of [a+.117,b-.117]){
        B(x-.078,-.145,.143,x+.078,.026,h-.327,wall.scarlet);
        for(const z of [.533,3.651,7.243])B(x-.111,-.191,z,x+.111,.035,z+.157,wall.cream);
      }
    }
    return true;
  }
  if(id===140328&&(i===2||i===4)){
    const trim=i===2?dark:cream;
    house(0,w,h,i===2?m:wall.grey,trim,i===2?74:72,i===2);
    gable(.014,w-.014,h,top-h,m,trim,'plain',5.407);return true;
  }
  if(id===140563&&i===7){
    shop(0,4.581,2.674,dark,69,-1);
    shop(4.581,w,2.674,paint.bottle,0);
    for(const a of [0,w/3,2*w/3])sash(a,a+w/3,2.674,h,m,'t',cream);
    ledge(0,w,.285,2.575,.325,cream);ledge(0,w,.207,h-.142,.156,dark);return true;
  }
  if(id===140563&&i===3){
    entry(0,2.812,2.503,m,dark,'69R');sash(2.812,w,0,2.503,m,'g',lead);
    sash(0,w/2,2.503,h,m,'w',cream);sash(w/2,w,2.503,h,m,'t',cream);return true;
  }
  // The eastern 4.85 m of 140559 is hidden under the return of 140563.
  // Leave their shared edge opaque on just one side, without a false door.
  if(id===140559&&(i===1||i===2)){
    panel(0,w,0,4.86,h,m);if(i===2)attic(.043,w-.043,h,top,lead,cream);
    return true;
  }
  if(id===140563&&(i===1||i===2)){panel(0,w,0,0,h,m);return true}
  if(id===140559&&i===4){
    house(0,5.454,h,m,cream,73,true);
    shop(5.454,w,2.521,dark,75);sash(5.454,w,2.521,h,wall.cream,'t',dark);
    attic(0,w,h,top,lead,cream,2);return true;
  }
  if(id===140304&&i===3||id===140249&&i===5){
    const old=id===140304;
    for(let j=0;j<2;j++){
      const a=j*w/2,b=a+w/2,c=j?m:old?paint.blue:wall.brown,trim=old?cream:j?dark:maple;
      house(a,b,h,c,trim,(old?80:84)-j*2,j===0,j?'r':'t');
      porch(a+.036,b-.037,h*.49,c,old?1.041:1.428,trim);
      if(!old)gable(a+.028,b-.027,h,top-h,c,trim,j?'loft':'round',8.425);
    }
    return true;
  }
  if(id===140337&&i===1){
    for(const [a,b,no,frame]of [[0,7.131,null,paint.bottle],[7.131,13.368,86,paint.wine],[13.368,16.474,'86A',dark],[16.474,w,88,paint.red]]){
      shop(a,b,2.941,frame,no);
      sash(a,b,2.941,h,m,'t',cream);
      ledge(a,b,.361,2.823,.441,frame);
      if(no){
        quad(v(a,-.823,2.683),v(b,-.823,2.683),v(b,-.17,3.052),v(a,-.17,3.052),paint.red);
        panel(a,b,-.821,2.486,2.683,paint.wine);
      }
    }
    attic(.013,w-.013,h,top,paint.spruce,cream,5);return true;
  }
  if(id===140337&&i===0){
    shop(0,w,2.817,paint.bottle,'61A');sash(0,w,2.817,h,m,'a',cream);
    ledge(0,w,.253,2.796,.391,paint.red);return true;
  }
  if(id===140121&&i===5){
    for(const [a,b,c,no]of [[0,5.769,wall.rose,0],[5.769,11.942,m,61],[11.942,19.841,wall.cream,0],[19.841,w,m,0]]){
      if(no)house(a,b,h,c,dark,no,false);
      else{
        sash(a,b,0,2.846,c,'r',cream);
        sash(a,b,2.846,h,c,'t',dark);
      }
      attic(a+.021,b-.021,h,top,lead,cream,b-a>6.76?2:1);
    }
    return true;
  }
  if(id===140121&&(i===6||i===8)){
    if(i===6){house(0,w,h,m,cream,59,true);return true}
    let a=0;
    for(const [b,no,c,trim]of [[5.997,57,wall.ox,cream],[10.162,83,m,dark],[15.942,55,wall.cream,cream],[21.718,53,wall.pale,cream],[26.909,51,wall.cream,cream],[w,49,m,maple]]){
      house(a,b,h,c,trim,no,no===55||no===53||no===49);
      if(no===57||no===83)attic(a+.02,b-.02,h,top,lead,cream);
      else gable(a+.364,b-.365,h,top-h,c,trim,no===55?'round':'loft',6.28);
      if(no!==83)porch(a+.023,b-.023,2.657,c,1.228,trim);
      a=b;
    }
    return true;
  }
  return false;
}
export function bellevue(only){
  for(const [id,top,r]of outerBlocks){
    if(only&&id!==only)continue;
    const [name,m,h]=blocks[id];
    group('Bellevue · '+name+' / '+id);
    roofPlate(r,h,tar);
    perimeter(r,(w,i)=>{
      if(oxford(id,i,w,h,m,top)||nassau(id,i,w,h,m,top))return;
      if(w<3.891){panel(0,w,0,0,h,m);return}
      const n=Math.ceil(w/5.994),tiers=Math.max(2,Math.round(h/3.318));
      for(let j=0;j<n;j++){
        const a=j*w/n,b=(j+1)*w/n;
        for(let k=0;k<tiers;k++){
          const form=(j+2*k+i)%4===1?'i':(i+k*2+j)%3===1?'a':'w';
          sash(a,b,h*k/tiers,h*(k+1)/tiers,m,form,k%2===0?lead:cream);
        }
      }
      ledge(0,w,.136,h-.167,.161,lead);
      pipe(.137,-.043,.111,h-.14,.051,zinc,6);
    });
    if(id===140183)stack(-157.132,-505.45,h,2.267);
    if(id===140164)stack(-154.753,-547.531,h,2.138);
    if(id===140493){
      B(-206.493,-546.241,h,-203.674,-543.826,h+.894,zinc);
      for(let k=0;k<6;k++)B(-206.372,-546.299,h+.117+.116*k,-203.779,-546.226,h+.161+.116*k,lead);
    }
  }
}
