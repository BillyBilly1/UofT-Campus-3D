// The west gable belongs to the post-fire reconstruction. Under the
// five small attic arches are four individual rectangular openings, a
// band of crossed stone ribbons, and two pairs in relieving arches.
// The narrower east attic retains a row of three transom windows.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,rod,pole,quad } from '../../core/geometry.js';
import { sides,stone,cut,brown,shadow,trim,bronze,iron,lead,panel,mould,
  row,bay,shaft,cornice,rough,gable } from './stone.js';

const flute=new M(0x925f4b,.0212),edge=new M(0xc18e72,.0212);
function jamb(x,y,z,h,r,n){
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*r*2.145;
    shaft(u,y,z,h,r);
    pole(u,y,z+.183,z+.281,r*1.284,shadow,8);
    pole(u,y,h-.337,h-.316,r*1.179,trim,8);
    for(const t of sides){
      const p=new V(u+t*r*.281,y-r*.951,h-.319);
      rod(p,new V(u+t*r*.679,y-r*1.237,h-.136),r*.184,edge,5,r*.356);
    }
  }
}
function chiselled(x,y,z,r,width){
  // Radial lines are cut into the voussoirs, alternating laid headers
  // with narrow vertical incisions in the intermediate stones.
  mould(x,y,z,r,width,.244,false,17,[trim,cut,stone]);
  const at=(u,t,d)=>new V(x+t*Math.cos(u),y-d,z+t*Math.sin(u));
  for(let j=0;j<17;j++){
    const t=(j+.505)*Math.PI/17;
    const p=at(t,r+.045,.26),q=at(t,r+width-.04,.26);
    rod(p,q,.026,flute,4);
    if(j%2===0){
      rod(at(t-.021,r+.067,.264),at(t-.019,r+width-.073,.264),.018,cut,4);
      rod(at(t+.021,r+.067,.264),at(t+.019,r+width-.073,.264),.018,cut,4);
    }
  }
}
function westMiddle(){
  const w=4.12;
  for(const s of sides){
    const x=s*1.892,a=x-1.892,b=x+1.892;
    for(const t of sides){
      const p=x+t*.766;
      bay(p-.766,p+.766,0,8.298,13.382,1.158,8.891,12.531,false,stone);
      bay(p-.766,p+.766,0,13.382,19.245,1.158,13.891,17.262,true,stone);
      B(p-.62,.141,11.817,p+.62,.289,11.973,bronze);
      panel(p-.546,p+.546,.269,16.028,16.088,iron);
      for(let i=-2;i<=2;i++){
        const u=p+i*.207;
        panel(u-.011,u+.011,.246,11.926,12.477,iron);
      }
      for(let j=1;j<=3;j++){
        const a=Math.PI*j/4;
        rod(new V(p,.231,16.666),new V(p+.552*Math.cos(a),.231,16.666+.552*Math.sin(a)),.014,iron,4);
      }
    }
    for(const z of [12.473,13.63])B(x-1.408,-.185,z,x+1.419,.051,z+.129,cut);
    B(x-1.489,-.141,12.606,x+1.499,.041,13.681,brown);
    B(x-.097,-.136,8.361,x+.085,.141,12.614,trim);
    B(a,-.021,8.311,x-1.507,.038,19.245,brown);
    B(x+1.509,-.021,8.311,b,.038,19.245,brown);
    jamb(x,-.125,13.827,16.608,.131,1);
    for(const u of [.141,3.594]){
      jamb(u*s,-.124,8.454,16.624,.135,1);
    }
    mould(x,0,16.64,1.391,.113,.257,false,19,[cut]);
    chiselled(x,0,16.64,1.507,.39);
    B(3.789*s-.289,-.045,8.286,3.789*s+.292,.067,19.305,stone);
  }
  cornice(-w,w,0,19.154,.315);
  row(-w,w,0,19.239,22.127,4,1.343,19.514,21.731);
  for(const x of [-3.793,-1.899,0,1.899,3.793])jamb(x,-.107,19.348,21.789,.141,2);
  B(-w,-.102,21.807,w,.061,23.221,trim);
  for(const j of [-4,-3,-2,-1,0,1,2,3,4]){
    B(j*.845-.392,-.164,21.914,j*.845+.399,-.071,22.035,cut);
    B(j*.845-.401,-.143,22.894,j*.845+.395,-.077,23.032,cut);
  }
  for(let i=-2;i<=2;i++){
    const x=i*1.648,r=i===0?.599:.52,h=i===0?26.118:25.992;
    bay(x-.824,x+.824,0,23.06,27.875,2*r,23.584,h,true);
    chiselled(x,0,h-r,r+.037,.231);
  }
  for(const i of sides){
    for(const x of [.819,2.467])jamb(x*i,-.115,23.397,25.438,.112,2);
    jamb(i*3.888,-.116,23.275,25.569,.107,3);
  }
  cornice(-w,w,0,23.231,.286);
  rough(-w,w,0,26.446,27.705);
}
function eastMiddle(){
  const w=4.12;
  for(const s of sides){
    const x=s*1.892,a=s<0?-w:0,b=s<0?0:w;
    panel(a,x-1.583,0,8.3,18.447);
    panel(x+1.583,b,0,8.3,18.447);
    bay(x-1.583,x+1.583,0,8.298,13.414,2.164,8.994,12.581,false,stone,2);
    bay(x-1.583,x+1.583,0,13.413,18.446,2.199,13.915,17.871,true,stone,2);
    mould(x,0,16.772,1.189,.214,.177,false,15,[cut,stone]);
    for(const t of sides)jamb(x+t*1.318,-.09,8.566,16.914,.114,1);
    B(x-1.06,-.077,12.773,x+1.071,.049,13.612,trim);
    for(let j=-1;j<=1;j++){
      const p=x+j*.639;
      B(p-.257,-.121,12.887,p+.257,.027,13.516,stone);
      B(p-.191,-.127,12.937,p+.181,-.111,13.481,flute);
    }
  }
  for(const i of [-1,0,1]){
    const x=i*2.747;
    bay(x-1.3735,x+1.3735,0,18.446,26.625,1.936,18.963,25.971,true,brown);
    mould(x,-.011,24.996,1.077,.219,.18,false,14,[cut,trim]);
    B(x-1.017,.021,24.792,x+1.012,.282,24.967,trim);
    B(x-.949,.156,21.917,x+.95,.302,22.094,bronze);
    for(const s of sides){
      const k=x+s*.877;
      B(k-.054,.142,19.094,k+.059,.294,24.893,brown);
    }
  }
  for(const x of [-3.921,-1.373,1.373,3.921])jamb(x,-.118,18.593,25.041,.133,2);
}
export function southEnd(west,h){
  if(west)westMiddle();
  else eastMiddle();
  const w=4.12;
  for(const z of [2.277,8.275,west?19.184:18.443,h-.136])cornice(-w,w,0,z,.289);
  gable(0,0,h,w+.184,h+6.89,6.417);
  for(const z of [h+2.284,h+3.354,h+4.339]){
    const extent=w*(1-(z-h)/6.89);
    B(-extent,-.136,z,extent,.056,z+.164,trim);
    const n=Math.floor(extent/.186);
    for(let j=-n+1;j<n;j++){
      const x=j*.184;
      rod(new V(x-.043,-.146,z+.137),new V(x+.063,-.149,z+.041),.016,flute,4);
    }
  }
  for(const s of sides){
    const x=s*w;
    for(const z of [8.413,19.214,23.202,h-.133]){
      pole(x,-.078,z-.215,z+.093,.482,trim,12);
      pole(x,-.078,z-.108,z+.042,.497,shadow,12);
    }
    pole(x,-.092,h+1.93,h+2.502,.463,trim,10);
    rod(new V(x,-.096,h+2.501),new V(x,-.092,h+3.176),.412,stone,10,.323);
    rod(new V(x,-.096,h+3.161),new V(x,-.092,h+3.379),.323,trim,10,.145);
    for(let j=0;j<7;j++){
      const u=s*(3.431-.467*j),z=h+1.007+j*.757;
      B(u-.163,-.207,z,u+.166,.169,z+.245,cut);
    }
    const a=new V(x,-.218,h-.061),b=new V(0,-.223,h+6.865);
    const off=new V(0,0,.117);
    quad(a,b,b.add(off),a.add(off),lead);
  }
  pole(0,0,h+6.852,h+7.402,.171,trim,8);
  mould(0,-.197,h+7.053,.154,.097,.126,true,13,[cut]);
}
