import {lowerRiser} from './detail.js';
// The upper display spans the cafe entrance. Nothing crosses the public
// flight below head height. On both sides, expose the basement retaining
// wall and bolt the iron fence to a curb over the well edge.
import {coffee} from '../../../simulation/kensington-well.js';
import {B,v,under,panel,side,line,rod,pipe,ellipse,glass,iron,wall,paint,
  zinc,cream,ash,lit,maple,shadow,brass} from './detail.js';
export function lowerEntry(){
  const {l,r,nose,run,rise,count,depth:d,low}=coffee;
  const c=(l+r)/2,top=1.317;
  for(let j=0;j<count;j++){
    const y=nose+j*run,z=.137-(j+1)*rise;
    lowerRiser(l,r,y,z,z+rise,wall.grey);
    under(l,r,y,y+run,z,ash);
    under(l+.012,r-.012,y+run-.031,y+run,z+.002,zinc);
    if(j===0||j===count-1)under(l+.156,r-.156,y+run-.092,y+run-.057,z+.002,paint.gold);
  }
  under(l,r,nose+run*count,d+.11,low,wall.grey);
  for(const x of [l,r]){
    const s=x===l?1:-1;
    side(x,nose,d+.11,low,.137,wall.pale,x===r);
    side(x,-.02,d+.11,.137,top,wall.grey,x===r);
    B(x-.061,nose,.128,x+.061,.012,.214,wall.grey);
    for(const z of [.292,.794,1.211])B(x-.03,nose,z,x+.03,.072,z+.051,iron);
    for(let i=0;i<15;i++){
      const y=nose+.04+i*(-nose-.08)/14;
      pipe(x,y,.204,1.219,i%7?.014:.031,iron,6);
      if(i%7===0)B(x-.047,y-.053,.202,x+.047,y+.053,.293,iron);
    }
    for(let j=0;j<=count;j++){
      const y=nose+run*j,z=.137-j*rise;
      if(j%3===0)B(x-.027,y-.026,z,x+.026,y+.037,z+.897,zinc);
    }
    rod(v(x+.028*s,nose,1.024),v(x+.028*s,nose+count*run,low+.887),.028,brass);
  }
  // Offset pull on the left-hand leaf. The sidelight is fixed glass.
  for(const x of [l,c-.209,c+.817,r]){
    B(x-.038,d-.091,low,x+.038,d+.086,top,iron);
  }
  for(const z of [low,low+.226,low+2.064,top-.093])
    B(l,d-.081,z,r,d+.089,z+.093,iron);
  panel(l,r,d,low+.31,top,glass);
  panel(l,r,d-.012,low+.112,low+.228,maple);
  B(c-.598,d-.151,low+.886,c-.527,d-.118,low+1.28,brass);
  for(const t of [low+.902,low+1.253])B(c-.581,d-.134,t,c-.556,d-.008,t+.022,brass);
  under(l,r,d+.11,coffee.back,low,maple);
  under(l,r,-.235,d+2.909,top,iron,true);
  panel(l,r,d+2.882,low,top,shadow);
  for(const x of [l,r])side(x,d+.11,d+2.91,low,top,wall.pale,x===r);
  B(l+.061,d+1.435,low,r-.082,d+2.267,low+.893,maple);
  B(l+.059,d+1.346,low+.889,r-.041,d+2.366,low+.971,cream);
  B(l+.149,d+1.589,low+.97,l+.801,d+2.152,low+1.437,zinc);
  for(const x of [l+.289,l+.581]){
    pipe(x,d+1.697,low+1.437,low+1.504,.081,paint.black);
    rod(v(x,d+1.697,low+1.507),v(x,d+1.697,low+1.708),.079,wall.honey,8,.129);
  }
  for(const u of [r-.833,r-.626,r-.423])
    for(let j=0;j<3;j++)pipe(u,d+1.567,low+.972+.073*j,low+1.051+.073*j,.064,cream,7);
  // The coffee bar is an interpretation. Leave the view through the
  // entrance clear, with a grinder, pour-over rack and deep rear shelf.
  const y=d+1.623,deck=low+.972;
  B(c-.35,y-.133,deck,c-.012,y+.151,deck+.063,iron);
  B(c-.322,y-.013,deck+.052,c-.236,y+.121,deck+.411,iron);
  B(c-.339,y-.134,deck+.391,c-.041,y+.134,deck+.475,zinc);
  rod(v(c-.166,y,deck+.475),v(c-.166,y,deck+.744),.065,paint.bottle,9,.119);
  pipe(c-.166,y,deck+.744,deck+.777,.12,brass,8);
  pipe(c-.125,y,deck+.069,deck+.236,.072,cream,8);
  for(const u of [c+.053,c+.508])pipe(u,y,deck,deck+.34,.013,brass,6);
  B(c+.033,y-.084,deck+.327,c+.526,y+.075,deck+.349,maple);
  for(const u of [c+.156,c+.382]){
    rod(v(u,y,deck+.35),v(u,y,deck+.486),.029,cream,8,.084);
    rod(v(u,y,deck),v(u,y,deck+.177),.067,paint.bottle,8,.043);
    pipe(u,y,deck+.173,deck+.208,.049,brass,8);
  }
  for(const q of [1.251,1.686]){
    B(l+.115,d+2.51,low+q,r-.171,d+2.88,low+q+.052,maple);
    for(const [i,u] of [.233,.462,.705,1.43,1.667,2.021].entries()){
      const h=low+q+.053,x=l+u,t=h+.203+(i%3)*.062;
      B(x-.086,d+2.568,h,x+.089,d+2.779,t,[wall.honey,paint.bottle,paint.black][i%3]);
      B(x-.058,d+2.561,h+.057,x+.054,d+2.568,h+.128,cream);
      B(x-.089,d+2.652,t,x+.092,d+2.707,t+.032,brass);
    }
  }
  B(l+.173,d+1.659,top-.137,r-.136,d+1.843,top-.083,lit.gold);
  ellipse(c-.814,d-.017,low+1.396,.47,.47,paint.bottle,18);
  line('WU WEI',c-.814,d-.029,low+1.396,.368,.079,cream);
}
