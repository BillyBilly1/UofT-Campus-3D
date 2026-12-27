// Read the change of roof covering and the positions of possible roof
// openings from the orthophoto. The mechanical designs are inferred.
import {B,X,Y,Z,v,rod,quad,face,place,zinc,ash,lead,cream,pair,glazing} from '../bloor/detail.js';
import {ink,mat} from './counter.js';
import {rooftop} from './roof-points.js';
const tin=mat(0x9e9f96,.44),tar=mat(0x383639,.0214),clay=mat(0x986041,.0215);
export function fan(x,y,z,r){
  rod(v(x,y,z),v(x,y,z+.043),r,ink,14);
  rod(v(x,y,z+.036),v(x,y,z+.091),r*.22,zinc,8);
  for(let j=0;j<8;j++){
    const a=Math.PI*j/4;
    const p=(ang,d,h)=>v(x+Math.cos(ang)*r*d,y+Math.sin(ang)*r*d,z+h);
    quad(p(a,.21,.051),p(a+.19,.89,.051),p(a+.63,.79,.088),p(a+.43,.21,.081),lead);
  }
  for(let j=-3;j<=3;j++){
    const a=x+r*j*.25,b=r*Math.sqrt(1-j*j/16);
    B(a-.008,y-b,z+.092,a+.008,y+b,z+.11,tin);
  }
}
function handler(x,y,h,size,vent){
  place(v(x,y,h),X,()=>{
    const r=size,d=size*1.164,t=size*1.35;
    for(const s of pair)B(s*r*.8-.066,-d-.09,0,s*r*.8+.066,d+.09,.139,lead);
    B(-r,-d,.13,r,d,t,tin);
    B(-r-.035,-d-.03,t,r+.035,d+.03,t+.046,zinc);
    for(let j=0;j<6;j++)B(-r+.06,-d-.049,.176+j*(t-.188)/6,r*.39,-d+.005,.21+j*(t-.188)/6,lead);
    B(r*.486,-d-.07,.179,r*.906,-d,t-.079,zinc);
    B(r*.563,-d-.083,.28,r*.836,-d-.042,.373,ink);
    fan(0,-d*.34,t+.046,r*.502);
    if(vent){
      B(-r*.48,d-.04,t*.44,r*.48,d+.418,t*.89,zinc);
      B(-r*.46,d+.164,.07,r*.46,d+.445,t*.889,tin);
      for(const y of [d+.07,d+.33])B(-r*.51,y-.018,t*.416,r*.51,y+.019,t*.911,lead);
    }else fan(0,d*.49,t+.046,r*.337);
  });
}
function skylight(x,y,h){
  B(x-.663,y-.74,h,x+.663,y+.74,h+.164,ink);
  for(const s of pair){
    const a=v(x-.682,y+s*.718,h+.149),b=v(x-.682,y,h+.44),dir=X.scale(1.364);
    quad(a,b,b.add(dir),a.add(dir),glazing(-7));
    for(let j=0;j<=4;j++)rod(a.add(dir.scale(j/4)),b.add(dir.scale(j/4)),.023,zinc,4);
  }
  rod(v(x-.695,y,h+.453),v(x+.695,y,h+.453),.035,cream,5);
}
export function rooftopFittings(w,d,h,no){
  const [, ...pts]=rooftop[no];
  for(const [i,[x,y]] of pts.entries()){
    if(y<2.27&&no===572||no===362&&x<5.9&&y<3.44)continue;
    if(y<3.37||x<1.14||w-x<1.14||d-y<1.48){
      B(x-.246,y-.244,h,x+.246,y+.244,h+.127,lead);
      rod(v(x,y,h+.12),v(x,y,h+.593),.115,zinc,8);
      rod(v(x,y,h+.542),v(x,y,h+.705),.249,tin,10,.149);
    }else if(i>0&&y<d*.47&&w<12)skylight(x,y,h);
    else handler(x,y,h,w>13?.817:.603,i%2===0);
  }
}
const flueLeft=new Set([334,366,372,380,394,400,410,416,424,430,440,450,460,468,474,486,490,520,524,526,574,417,469,481,483,491,497,501,513,519,525,533,537,549,553,561]);
const flueRight=new Set([370,376,378,386,390,398,402,404,408,412,422,432,454,476,480,482,488,492,522,568,580,415,461,467,475,481,487,495,499,509,515,517,527,535,539,551,555,559,563,565]);
export function roofwork(w,d,h,m,no){
  const [level,...vents]=rooftop[no];
  const deck=mat([0,0,0x393a3b,0x46484a,0x515356,0x696b6c,0x888583,0xa2a3a0,0xb6b6b3,0xc3bfb6,0xccccbe][level]||0x646262,.0214);
  B(0,.011,h-.124,w,d,h,deck);
  for(const x of [.009,w-.147]){
    B(x,.143,h-.06,x+.138,d,h+.153,m);
    B(x-.009,.145,h+.152,x+.147,d,h+.193,zinc);
  }
  B(0,d-.193,h,w,d,h+.114,lead);
  const line=level<5?tar:ash;
  if(w>11){
    for(let x=1.22;x<w-.24;x+=1.16)face(v(x,.136,h+.007),X.scale(.02),Y.scale(d-.34),line);
  }else for(let y=1.39;y<d-.51;y+=1.23)face(v(.16,y,h+.007),X.scale(w-.32),Y.scale(.018),line);
  rooftopFittings(w,d,h,no);
  for(const s of pair){
    if(!(s===-1?flueLeft:flueRight).has(no))continue;
    const x=s<0?.436:w-.436,y=d*(vents.length?.757:.551);
    if(vents.some(([u,t])=>Math.hypot(u-x,t-y)<1.402))continue;
    B(x-.234,y-.51,h,x+.234,y+.51,h+.891,m);
    B(x-.269,y-.564,h+.819,x+.269,y+.564,h+.896,clay);
    B(x-.306,y-.536,h+.894,x+.306,y+.536,h+.991,cream);
    for(const a of [-.248,.248]){
      rod(v(x,y+a,h+.99),v(x,y+a,h+1.22),.129,clay,8);
      rod(v(x,y+a,h+1.217),v(x,y+a,h+1.263),.159,lead,8);
    }
  }
  if(!vents.length||[394,425,512,539].includes(no)){
    const x=w*.61,y=d*.79;
    B(x-.378,y-.544,h,x+.374,y+.549,h+.104,tar);
    for(const u of [-.247,.247]){
      rod(v(x,y+u,h+.08),v(x,y+u,h+.614),.138,zinc,9);
      rod(v(x,y+u,h+.575),v(x,y+u,h+.779),.174,lead,9,.263);
      rod(v(x,y+u,h+.793),v(x,y+u,h+.833),.288,tin,9);
    }
  }
}
