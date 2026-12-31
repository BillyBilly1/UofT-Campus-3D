// Use the store's trade for the layout, not a window-wide row of props.
// 74–76 is one shop with cutting and retail bays. Merchandise, case design
// and the spacing of menu lettering are illustrative; no invented prices.
import {B,v,pipe,rod,tri,quad,under,panel,line,ellipse,arc,glass,satin,brass,
  iron,lead,ash,paint,wall,maple,cream,fir,lit} from './detail.js';
const milk=paint.ivory;
function wheel(x,y,z,r,h,m,rind,start=0,end=2*Math.PI) {
  const p=(k,t,s=1)=>v(x+Math.cos(k)*r*s,y+Math.sin(k)*r*s,z+t);
  const n=Math.ceil((end-start)*2.511),c=v(x,y,z+h);
  for(let i=0;i<n;i++){
    const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n;
    quad(p(a,0),p(b,0),p(b,h),p(a,h),rind);
    tri(c,p(a,h),p(b,h),m);
    quad(p(a,h),p(b,h),p(b,h+.003,.929),p(a,h+.003,.929),rind);
  }
  if(end-start<6.28)for(const a of [start,end]){
    const pts=[v(x,y,z),p(a,0),p(a,h),c];
    if(a===end)pts.reverse();
    quad(...pts,m);
    for(const [q,b] of [[.232,.682],[.536,.296],[.763,.612]]){
      const s=p(a,b*h,q);
      const d=v(-Math.sin(a),Math.cos(a),0).scale(.004*(a===start?-1:1));
      rod(s,s.add(d),.013,wall.honey,6);
    }
  }
}
function tag(x,z,m){
  B(x-.073,.294,z,x+.074,.318,z+.109,m);
  panel(x-.057,x+.043,.291,z+.064,z+.082,iron);
  panel(x-.053,x+.021,.291,z+.032,z+.052,paint.wine);
}
function casework(l,r,z,b,t){
  B(l+.037,.309,z,r-.047,1.26,b,fir);
  B(l+.021,.284,b-.02,r-.028,1.268,b+.03,satin);
  quad(v(l+.067,.318,b),v(r-.072,.318,b),v(r-.072,.48,t),v(l+.067,.48,t),glass);
  under(l+.067,r-.072,.48,1.281,t,glass);
  for(const x of [l+.067,(l+r)/2,r-.072]){
    rod(v(x,.318,b),v(x,.48,t),.019,satin,5);
    rod(v(x,.48,t),v(x,1.251,t),.019,satin,5);
  }
  B(l+.031,.463,t-.017,r-.032,.503,t+.025,iron);
  B(l+.064,.532,t-.031,r-.056,.577,t-.011,lit.white);
}
export function cheeseCase(l,r,z,cut){
  const w=r-l;
  if(w<.828)return;
  const b=z+(cut?.279:.212),c=(l+r)/2;
  if(cut){
    // The 74 light is the cutting side of Global Cheese. A wire bow,
    // butcher block and wrapping station take the place of retail wheels.
    B(l+.082,.748,z,r-.063,1.561,1.022,paint.bottle);
    B(l+.031,.663,1.021,r-.04,1.625,1.094,maple);
    for(const p of [l+.168,c-.19,r-.627]){
      B(p,.733,.658,p+.386,.747,.976,wall.brown);
      B(p+.089,.706,.898,p+.281,.733,.931,brass);
    }
    const u=l+.664;
    B(l+.094,.739,1.094,c+.127,1.449,1.167,cream);
    wheel(u,1.142,1.169,.226,.129,paint.ivory,paint.wine,-.424,3.514);
    wheel(u-.129,.954,1.169,.152,.104,paint.gold,wall.honey,3.831,5.716);
    for(const y of [.786,1.413]){
      rod(v(u+.326,y,1.163),v(u+.101,y,1.517),.02,satin,6);
      B(u+.284,y-.034,1.164,u+.385,y+.033,1.227,iron);
    }
    rod(v(u+.101,.786,1.517),v(u+.101,1.413,1.517),.009,iron,5);
    rod(v(u+.101,.587,1.517),v(u+.101,.786,1.517),.027,wall.brown,6);
    for(const dx of [.323,.78]){
      B(c+dx-.024,1.285,1.094,c+dx+.024,1.376,1.382,iron);
      for(let j=0;j<3;j++){
        const v=c+dx-.106+j*.021;
        B(v,.813,1.094+j*.071,v+.196,1.09,1.164+j*.071,j===1?paint.ivory:milk);
      }
    }
    rod(v(c+.317,1.33,1.297),v(c+.787,1.33,1.297),.104,milk,10);
    // Rear serving hatch, two open shelves and a warm under-shelf lamp.
    B(l+.081,2.465,.764,r-.051,2.579,2.394,paint.bottle);
    panel(l+.218,r-.198,2.454,1.215,2.216,iron);
    for(const h of [1.189,1.694]){
      B(l+.162,2.142,h,r-.173,2.476,h+.057,fir);
      for(let i=0;i<4;i++){
        const p=l+.422+i*.399;
        const m=(i+(h>1.4?1:0))%3;
        pipe(p,2.249,h+.058,h+.221+m*.048,.088,m===1?wall.honey:cream,8);
        pipe(p,2.249,h+.217+m*.048,h+.249+m*.048,.089,paint.wine,8);
      }
    }
    B(l+.167,2.142,2.207,r-.178,2.472,2.263,maple);
    B(l+.196,2.158,2.184,r-.204,2.233,2.206,lit.gold);
    for(const x of [l+.357,r-.37]){
      pipe(x,.94,2.066,2.804,.012,iron,5);
      rod(v(x,.94,1.922),v(x,.94,2.106),.177,paint.wine,8,.051);
      pipe(x,.94,1.898,1.923,.136,lit.gold,8);
    }
  }else{
    casework(l,r,z,b,b+.546);
    // Independent boards, three rind sizes and different facing cuts.
    for(const [dx,d,h,radius,start,end,bare,rind]of [
      [.382,.819,.128,.238,-.57,3.94,cream,paint.red],
      [.966,.756,.231,.171,-1.161,3.363,milk,paint.bronze],
      [1.562,.811,.162,.257,-.187,3.933,paint.yellow,paint.wine],
      [2.081,.931,.099,.163,-.671,3.073,cream,paint.bottle]]){
      const x=l+dx;
      B(x-radius-.032,d-radius-.023,b+.031,x+radius+.032,d+radius+.037,b+.062,paint.ivory);
      wheel(x,d,b+.062,radius,h,bare,rind,start,end);
      wheel(x-.033,d-.057,b+.062,radius*.83,h*.83,bare,rind,4.228,5.214);
    }
    for(const [u,k]of [[.176,0],[1.202,1],[1.822,0]]){
      if(k)B(l+u-.016,.312,b+.029,l+u+.016,.343,b+.146,satin);
      tag(l+u,b+.031+k*.102,k?cream:paint.yellow);
    }
    B(l+.044,1.719,z,r-.051,2.489,.984,maple);
    for(const [i,dx] of [.281,.693,1.779,2.13].entries()){
      const x=l+dx,rad=.128+.013*i;
      for(let j=0;j<[2,4,3,1][i];j++){
        const d=.137+.014*(i%3);
        wheel(x,2.011+.142*(i%2),.984+j*d,rad-.008*j,d,i===1?paint.yellow:cream,
          [paint.red,paint.wine,wall.honey,paint.bottle][i]);
      }
    }
    // Scale with pedestal, tray, dial ticks and a real needle.
    B(c-.226,1.833,.984,c+.238,2.293,1.078,iron);
    pipe(c,2.223,1.067,1.839,.033,satin);
    B(c-.205,1.842,1.081,c+.202,2.151,1.126,satin);
    wheel(c,2.001,1.126,.118,.097,cream,paint.wine,.418,3.431);
    rod(v(c,2.056,1.823),v(c,2.236,1.823),.25,paint.wine,15);
    ellipse(c,2.051,1.823,.422,.422,cream,16);
    for(let k=0;k<9;k++){
      const a=k*.467-.288,at=r=>v(c+r*Math.cos(a),2.043,1.823+r*Math.sin(a));
      rod(at(.15),at(.185),.007,iron,4);
    }
    rod(v(c,2.034,1.823),v(c+.098,2.034,1.928),.013,paint.red);
    B(l+.217,1.681,2.477,r-.211,1.794,2.528,lit.white);
    for(const p of [l+.283,r-.269])pipe(p,1.731,2.517,2.826,.013,satin,6);
  }
}
export function tacos(l,r,z){
  if(r-l<.824)return;
  const c=(l+r)/2;
  B(l+.102,.813,z,r-.076,1.751,1.041,paint.bronze);
  for(let x=l+.136;x<r-.188;x+=.156)B(x,.773,z,x+.126,.828,1.063,wall.honey);
  B(l+.054,.734,1.037,r-.037,1.797,1.139,maple);
  // Independent till with a tilted keypad behind the front light.
  B(l+.085,.811,1.139,l+.446,1.318,1.242,iron);
  B(l+.087,.803,1.236,l+.443,.878,1.541,iron);
  B(l+.151,.879,1.233,l+.366,.978,1.363,satin);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const p=l+.13+i*.071,q=1.015+j*.067;
    B(p,q,1.242,p+.059,q+.054,1.262,j===2&&i===3?paint.leaf:cream);
  }
  panel(l+.092,l+.434,.801,1.238,1.539,paint.charcoal);
  panel(l+.13,l+.392,.798,1.317,1.471,lit.mint);
  // The heat lamps and glazed guard stand on the wood counter. Keep
  // the centre open so the food line and shelves remain visible.
  for(const x of [l+.534,r-.161]){
    pipe(x,.856,1.139,1.669,.022,satin,8);
    pipe(x,.856,1.139,1.174,.057,iron,8);
    rod(v(x,.856,1.659),v(x,1.354,1.722),.021,iron,7);
  }
  panel(l+.534,r-.161,.855,1.182,1.648,glass);
  B(l+.523,.839,1.635,r-.151,.878,1.675,satin);
  B(l+.526,1.31,1.692,r-.153,1.39,1.738,iron);
  for(const x of [c+.639,c+.907]){
    pipe(x,1.329,1.605,1.718,.021,satin,7);
    rod(v(x,1.328,1.61),v(x,1.088,1.538),.019,satin,7);
    rod(v(x,1.088,1.421),v(x,1.088,1.554),.126,paint.bronze,10,.049);
    pipe(x,1.088,1.409,1.431,.104,lit.gold,10);
  }
  for(const [i,m]of [paint.red,paint.leaf,cream,paint.mango].entries()){
    const x=c-.329+i*.224;
    pipe(x,1.266,1.132,1.248,.101,satin,9);
    pipe(x,1.266,1.248,1.259,.092,m,9);
    rod(v(x,1.269,1.243),v(x+.058,1.344,1.339),.01,iron,5);
  }
  for(const x of [c+.639,c+.907]){
    pipe(x,1.035,1.139,1.167,.127,milk,10);
    rod(v(x,.96,1.19),v(x,1.116,1.19),.06,wall.honey,7);
    for(const s of [-1,1])rod(v(x+.037*s,.953,1.199),v(x+.037*s,1.113,1.199),.039,paint.gold,6);
  }
  // Individual fillings, lime and a paper liner on each plate.
  for(const [x,m]of [[c+.639,wall.rust],[c+.907,paint.leaf]]){
    for(let j=0;j<5;j++){
      const y=.967+.031*j;
      rod(v(x-.011,y,1.23),v(x+.017,y+.013,1.26+(j%2)*.017),.023,j===1?cream:m,7,.018);
    }
    rod(v(x-.087,1.081,1.174),v(x-.088,1.136,1.181),.025,paint.leaf,7,.018);
  }
  // Kitchen pass and the slotted side of the warmer are visible beyond
  // the slatted order counter. Leave the opening under the menu board.
  B(l+.082,2.042,z,r-.092,2.594,1.043,paint.charcoal);
  B(l+.071,2.026,1.039,r-.081,2.61,1.116,satin);
  for(const p of [l+.239,c-.409,c+.131]){
    B(p,2.084,1.116,p+.439,2.491,1.271,satin);
    B(p+.029,2.104,1.267,p+.403,2.477,1.278,p<c?paint.bottle:wall.rust);
    rod(v(p+.191,2.277,1.268),v(p+.287,2.407,1.411),.016,iron,5);
  }
  B(l+.094,2.57,1.115,r-.09,2.609,1.616,paint.charcoal);
  for(const p of [l+.126,r-.155])B(p-.023,1.949,1.1,p+.023,2.395,1.663,satin);
  B(l+.104,1.913,1.572,r-.129,2.488,1.659,iron);
  B(l+.128,1.907,1.549,r-.152,1.949,1.582,lit.gold);
  for(let i=0;i<4;i++){
    const h=1.16+i*.065;
    B(r-.423,1.891,h,r-.192,2.292,h+.022,satin);
  }
  B(l+.173,2.541,1.612,r-.146,2.679,2.477,wall.brown);
  panel(l+.177,r-.148,2.539,1.613,2.473,paint.ink);
  B(l+.12,2.23,2.479,r-.116,2.672,2.614,satin);
  for(let p=l+.148;p<r-.175;p+=.087)B(p,2.218,2.492,p+.031,2.252,2.597,iron);
  B(c-.421,2.413,2.609,c+.426,2.657,2.827,paint.charcoal);
  for(const [s,h] of [['CARNITAS',2.214],['TACOS',1.88]])line(s,c,2.516,h,1.427,.171,cream,2);
  for(const x of [l+.419,r-.406]){
    pipe(x,1.629,2.386,2.827,.013,iron);
    rod(v(x,1.629,2.271),v(x,1.629,2.484),.175,paint.red,9,.041);
    pipe(x,1.629,2.23,2.278,.071,lit.gold);
  }
}
export function bulkFood(l,r,z){
  if(r-l<.72)return;
  const a=l+.102,b=r-.1;
  B(a,.576,z,b,1.455,z+.31,maple);
  for(const [u,w,m]of [[0,.22,wall.honey],[.22,.43,wall.brown],[.43,.72,paint.gold],[.72,1,wall.cream]]){
    const x=a+u*(b-a),t=a+w*(b-a);
    B(x,.594,z+.291,x+.026,1.43,z+.848,iron);
    panel(x,t,.596,z+.315,z+.714,glass);
    quad(v(x+.034,.653,z+.473),v(t-.016,.653,z+.473),v(t-.016,1.382,z+.802),v(x+.034,1.382,z+.802),m);
    for(let j=1;j<=4;j++)for(let k=0;k<3;k++){
      const p=x+(t-x)*j/5,y=.672+.221*k;
      pipe(p,y,z+.462+k*.102,z+.539+k*.102,.049,j===k?wall.rust:m,6);
    }
    B(x+.032,.569,z+.49,t-.011,.594,z+.608,milk);
    panel(x+.081,t-.075,.563,z+.535,z+.554,paint.green);
  }
  // An open aisle divides the bin run from the back fixture.
  B(a+.028,2.539,z,b-.036,2.631,2.513,wall.sand);
  for(const x of [a+.041,a+.728,b-.862,b-.109])B(x,1.914,z,x+.064,2.543,2.518,fir);
  for(const [i,h] of [.863,1.347,1.812,2.17].entries()){
    B(a+.029,1.923,h,b-.031,2.555,h+.048,maple);
    B(a+.082,1.93,h-.024,b-.096,1.971,h,lit.gold);
    const stock=[wall.honey,milk,paint.bottle,paint.red,wall.brown,paint.indigo];
    for(const [j,u] of [.211,.476,.918,1.217,1.449,1.694,1.931,2.484,2.727].entries()){
      const x=a+u,d=2.172+.076*Math.sin(i*3+j),m=stock[(i*5+j)%stock.length];
      const k=h+.21+.039*((i+j)%3);
      if(x+.139>b)continue;
      if((i+2*j)%3){
        B(x-.096,d-.105,h+.048,x+.096,d+.11,k,m);
        B(x-.082,d-.118,h+.103,x+.073,d-.102,h+.153,milk);
        B(x-.089,d-.067,k,x+.092,d+.066,k+.024,paint.bronze);
      }else{
        pipe(x,d,h+.049,k,.092,m,8);
        pipe(x,d,k,k+.024,.094,brass,8);
      }
    }
  }
  // Bulk scoops and a dial scale at the narrow end.
  const sx=a+.373;
  B(sx-.231,.287,z,sx+.238,.544,z+.442,iron);
  B(sx-.208,.26,z+.421,sx+.204,.564,z+.832,milk);
  ellipse(sx,.241,z+.621,.321,.321,paint.ink,14);
  rod(v(sx,.239,z+.62),v(sx+.071,.237,z+.733),.008,paint.red,5);
  rod(v(sx,.415,z+.828),v(sx,.415,z+.949),.131,satin,10,.212);
  for(const x of [1.007,2.26]){
    rod(v(a+x,.897,z+.641),v(a+x+.154,1.073,z+.926),.023,satin,6);
    rod(v(a+x,.897,z+.642),v(a+x-.038,.796,z+.55),.059,satin,6,.089);
  }
  B(a,.989,2.417,b,1.09,2.461,lit.white);
}
export function variety(l,r,z){
  if(r-l<.847)return;
  const c=(l+r)/2;
  B(l+.031,1.204,z,c+.128,2.282,2.288,paint.scarlet);
  panel(l+.118,c+.058,1.196,z+.218,2.122,iron);
  for(let j=0;j<4;j++){
    const h=z+.241+j*.341;
    B(l+.137,1.121,h,c+.034,1.238,h+.036,satin);
    const stock=[[.157,.236,.131],[.191,.181,.175,.207],[.243,.244],[.217,.233,.251,.242,.21]][j];
    stock.forEach((height,i)=>{
      const x=l+.245+i*(c-l-.338)/(stock.length-1);
      const m=[paint.rose,paint.yellow,paint.sky,paint.red,paint.bottle][(i+2*j)%5];
      if(j===2){
        B(x-.099,1.098,h+.036,x+.099,1.197,h+height,m);
        panel(x-.069,x+.071,1.091,h+.083,h+.204,cream);
      }else{
        pipe(x,1.161,h+.035,h+height,.069,m,7);
        pipe(x,1.161,h+height,h+height+.023,.054,satin,7);
      }
    });
  }
  B(l+.099,1.173,2.156,c+.066,1.199,2.227,lit.white);
  B(c+.218,2.041,z,r-.045,2.481,2.226,maple);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const u=c+.376+.24*i,k=1.338+j*.272;
    pipe(u,1.963,k+.203,k+.256,.011,brass,5);
    rod(v(u,1.961,k+.25),v(u,2.084,k+.25),.011,brass,5);
    if(i===j){
      pipe(u,1.965,k+.034,k+.187,.064,paint.sky,8);
      pipe(u,1.965,k+.185,k+.219,.024,brass,7);
      continue;
    }
    B(u-.089,1.944,k,u+.087,2.045,k+.208,[paint.green,paint.orange,paint.rose][(i+j)%3]);
    ellipse(u,1.94,k+.106,.119,.057,cream,6);
  }
  B(c+.168,.68,z,r-.059,1.803,1.032,paint.blue);
  B(c+.162,.639,1.016,r-.034,1.769,1.093,cream);
  B(c+.204,.816,1.085,r-.118,1.146,1.284,iron);
  panel(c+.334,r-.133,.812,1.128,1.241,lit.mint);
  for(const [u,h,m]of [[l+.11,.411,paint.green],[l+.442,.287,paint.orange],[l+.781,.593,paint.rose]]){
    B(u,.318,z,u+.292,.586,z+h,m);
    ellipse(u+.146,.311,z+h*.5,.166,.119,cream,7);
    for(const s of [z+.04,z+h-.065])panel(u+.036,u+.252,.31,s,s+.016,paint.yellow);
    if(h<.4){
      for(const offset of [.087,.223]){
        pipe(u+offset,.452,z+h,z+h+.192,.061,paint.bottle,7);
        pipe(u+offset,.452,z+h+.19,z+h+.248,.037,cream,6);
      }
    }else if(h>.5){
      for(let j=0;j<3;j++)B(u+.018+j*.077,.367,z+h,u+.088+j*.077,.536,z+h+.124+.034*j,paint.cream);
    }
  }
}

// 46 Fong On. Low refrigerated trays remain below the printed menu
// sheets visible in the municipal photograph (HCD vol.2 p.120).
export function tofu(l,r,z,t){
  const c=(l+r)/2;
  B(l+.042,.452,z,r-.049,1.206,.947,satin);
  B(l+.022,.419,.921,r-.032,1.236,1.001,paint.ivory);
  for(const [j,m] of [cream,paint.ivory,wall.honey].entries()){
    const a=l+.106+j*.516,b=a+.461,f=.549+.1*(j%2);
    B(a,f,1.002,b,f+.45,1.069,satin);
    for(const x of [a,b-.021])B(x,f,1.069,x+.021,f+.45,1.105,iron);
    for(const y of [f,f+.423])B(a+.021,y,1.068,b-.021,y+.027,1.105,iron);
    if(j===2){
      pipe(a+.237,f+.236,1.069,1.213,.172,m,10);
      pipe(a+.237,f+.236,1.21,1.248,.184,cream,10);
    }else for(let k=0;k<5-j;k++){
      const x=a+.041+(k%2)*.195,y=f+.047+(k>>1)*.122;
      B(x,y,1.072,x+.162,y+.104,1.149+.023*(k%3),m);
    }
  }
  for(const x of [l+.099,r-.121]){
    B(x-.016,.406,1,x+.016,.463,1.423,satin);
    rod(v(x,.427,1.419),v(x,1.064,1.419),.019,satin,6);
  }
  panel(l+.086,r-.105,.405,1.012,1.398,glass);
  B(l+.086,.391,1.398,r-.105,.469,1.443,iron);
  B(l+.055,1.942,z,r-.072,2.524,1.139,paint.bronze);
  B(l+.037,1.921,1.137,r-.053,2.544,1.202,satin);
  for(const [x,rad,h] of [[c-.425,.236,.281],[c+.214,.175,.195]]){
    pipe(x,2.158,1.203,1.203+h,rad,satin,11);
    pipe(x,2.158,1.198+h,1.223+h,rad+.019,iron,11);
    pipe(x,2.158,1.222+h,1.257+h,.047,wall.brown,6);
  }
  for(let j=0;j<4;j++)rod(v(r-.263,2.11,1.202+j*.041),v(r-.263,2.11,1.302+j*.041),.061,cream,9,.126);
  for(const x of [c-.414,c+.394]){
    B(x-.339,2.341,1.606,x+.338,2.488,2.281,paint.bronze);
    panel(x-.306,x+.306,2.338,1.638,2.244,milk);
    for(let j=0;j<3;j++){
      const h=1.757+.172*j;
      ellipse(x-.179,2.331,h,.169,.098,[wall.honey,paint.green,paint.gold][j],9);
      panel(x-.041,x+.209-.041*(j%2),2.328,h-.017,h+.014,paint.ink);
    }
  }
  B(l+.164,2.156,2.294,r-.146,2.564,2.392,paint.charcoal);
  B(l+.183,2.158,2.266,r-.161,2.262,2.294,lit.white);
}
