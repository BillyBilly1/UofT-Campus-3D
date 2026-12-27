import {annexLane} from './annex-lane.js';
// Forecourts are in survey coordinates, outside the three parcel rings.
// Tree origins come from bloor-survey.js. Thresholds at the head of the
// paths are kept clear. Grass, species and the pattern of joints are inferred.
import {B,v,rod,M,tri,stone,ash,lead,iron} from '../charles/parts.js';
import {block} from '../../../../engine/geometry/context.js';
const greens=[0x506536,0x435a32,0x52633c,0x697d42,0x596b37,0x354f29].map(c=>new M(c,.0212));
const turf=new M(0x778c4d,.0214),soil=new M(0x514033,.0214),red=new M(0xa57963,.0214),
  joint=new M(0x7b685b,.0213),limestone=new M(0xc9b9a2,.0216),pink=new M(0xac557e,.0212);
const f=i=>Math.abs(Math.sin(i*12.715+21.877)*964.55)%1;
function grass(a,y,b,t){
  B(a,y,.059,b,t,.165,turf);
  const n=(b-a)*(t-y)*3.91;
  for(let j=0;j<n;j++){
    const x=a+(b-a)*f(a+j),u=y+(t-y)*f(y-j);
    for(let i=0;i<3;i++){
      const dx=.043*(i-1),d=.027*(j%3-1);
      const p=v(x+dx,u+d,.161),q=v(x+dx+.013,u+d+.015,.161);
      const tip=v(x+dx*1.4,u+d*1.7,.18+.034*f(i+j));
      const m=greens[(i+j)%5];
      tri(p,q,tip,m);tri(q,p,tip,m);
    }
  }
}
function bush(x,y,z,r,h,i,flowers=false){
  const m=greens[i%6];
  rod(v(x,y,z),v(x,y,z+h*.78),r*.86,m,7,r);
  rod(v(x,y,z+h*.772),v(x,y,z+h),r,m,7,r*.58);
  for(let j=0;j<10;j++){
    const a=j*2.399+i*.376,d=r*(j%3?.806:.42);
    const c=x+d*Math.cos(a),t=y+d*Math.sin(a),top=z+h*(.796+.212*f(i-j));
    rod(v(c,t,top-h*.427),v(c,t,top),r*.391,greens[(i+j)%6],5,r*.278);
    if(flowers&&j%2===0)rod(v(c,t,top),v(c,t,top+.052),.031,pink,5,.049);
  }
}
function hedge(x,y,t){
  B(x-.351,y,.156,x+.352,t,.228,soil);
  for(let j=0;j<Math.floor((t-y)/.415);j++){
    const u=y+.179+j*.423;
    bush(x,u,.233,.381,.584+.046*f(j),j);
  }
  block(x-.349,y,x+.349,t);
}
function stoopPath(a,y,b,t){
  B(a,y,.108,b,t,.171,joint);
  const n=Math.ceil((t-y)/.178);
  for(let j=0;j<n;j++){
    const u=y+j*(t-y)/n;
    for(let x=a-(j%2)*.16;x<b;x+=.346)
      B(Math.max(a,x)+.003,u+.003,.169,Math.min(x+.341,b),u+(t-y)/n-.005,.176,j%3?red:stone);
  }
}
function albany(){
  const x=-387.378;
  grass(x,672.517,-381.253,678.272);grass(x,679.969,-381.372,686.441);
  stoopPath(x-.249,678.272,-382.719,679.969);
  hedge(x+.398,672.7,678.163);hedge(x+.398,680.061,686.382);
  for(const y of [675.128,684.393]){
    const u=-383.044;
    rod(v(u,y,.158),v(u,y,.213),.772,soil,13);
    bush(u,y,.201,.642,1.081,11);
    block(u-.44,y-.488,u+.44,y+.488);
  }
  for(const y of [672.734,686.218]){
    B(x,y-.065,.153,-381.552,y+.065,.249,stone);
    bush(-382.471,y,.216,.243,1.132,9);
  }
}
function walmer(){
  // Driveway between 6 and 8 separated from the front lawn by a low wall.
  grass(-41.895,675.556,-29.484,676.135);
  grass(-41.779,678.042,-29.483,682.418);
  grass(-42.152,686.775,-29.571,688.181);
  grass(-42.151,689.436,-29.571,690.623);
  for(const [a,y,b,t]of [[-40.236,676.128,-29.283,678.047],[-42.156,688.174,-29.375,689.437]]){
    B(a,y,.107,b,t,.173,stone);
    for(let u=a+.119;u<b;u+=1.27)B(u,y,.172,u+.023,t,.177,ash);
  }
  B(-42.181,682.514,.101,-29.301,686.745,.167,ash);
  for(const y of [683.561,685.643])B(-42.169,y,.164,-29.337,y+.092,.171,joint);
  for(let j=0;j<11;j++){
    const x=-41.913+j*1.128,h=.569-.023*j;
    B(x,682.258,.134,x+1.119,682.569,h,stone);
    B(x-.01,682.233,h-.031,x+1.122,682.593,h+.033,limestone);
  }
  for(const x of [-41.297,-31.968]){
    B(x-.169,682.215,.161,x+.168,682.619,.706,stone);
    B(x-.19,682.196,.683,x+.189,682.635,.784,limestone);
    rod(v(x,682.403,.775),v(x,682.403,.888),.142,stone,8,.094);
  }
  block(-41.916,682.246,-29.469,682.577);
  for(const y of [675.869,678.599,681.236,687.416]){
    B(-41.929,y-.297,.149,-40.381,y+.266,.187,soil);
    for(let j=0;j<3;j++)bush(-41.524+j*.436,y,.176,.261,.404+j*.062,j+1);
  }
  for(const y of [682.821,686.481]){
    B(-35.389,y-.016,.166,-35.377,y+.024,.179,lead);
    B(-42.162,y-.043,.159,-29.333,y+.046,.226,stone);
  }
}
function brunswick(){
  // The tree north of the entry shares one raised bed with underplanting.
  // Leave the drop curb in front of the four aluminium leaves clear.
  const x=-190.941,y=565.421;
  B(x-1.843,y-2.224,.131,x+1.634,y+1.758,.386,soil);
  for(const [l,r]of [[x-1.948,x-1.822],[x+1.596,x+1.737]]){
    for(let i=0;i<4;i++){
      const t=y-2.337+i*1.044;
      B(l,t,.151,r,t+1.036,.463,stone);
      B(l-.018,t,.439,r+.021,t+1.034,.498,limestone);
    }
  }
  for(const t of [y-2.327,y+1.738]){
    B(x-1.824,t,.143,x+1.598,t+.124,.466,stone);
    B(x-1.842,t-.03,.428,x+1.612,t+.142,.501,limestone);
  }
  for(let i=0;i<19;i++){
    const u=x-1.523+f(i)*2.788,t=y-1.934+f(3*i+6)*3.228;
    if(Math.hypot(x-u,y-t)>.546)bush(u,t,.379,.262,.289+.316*f(i+9),i,true);
  }
  block(x-1.907,y-2.281,x+1.703,y+1.808);
  for(const s of [-1,1]){
    const t=558.989+s*2.431;
    rod(v(-190.958,t,.161),v(-190.958,t,.497),.161,lead,8);
    rod(v(-190.958,t,.498),v(-190.958,t,.537),.172,iron,9);
  }
  for(let x=-192.671;x<-186.813;x+=1.36)B(x,556.751,.144,x+.019,560.989,.172,ash);
}
export function forecourt(id){
  if(id===357604)albany();
  if(id===357854)walmer();
  if(id===137826){brunswick();annexLane();}
}
