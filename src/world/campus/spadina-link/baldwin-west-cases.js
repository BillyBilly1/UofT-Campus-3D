// Covered frontage west of 187. Vida lists fresh produce, bakery and dairy
// at 193. Neighbouring tenants, casework and shelf contents are inferred.
import {B,pipe,panel,under,cream,paint,wall,iron,satin,brass,maple,fir,lit} from './detail.js';
import {bag,bun,jar,lamps,scale,turned} from './baldwin-stock.js';

export function service(l,r,z){
  const x=l+.479;
  B(l+.131,.542,z,r-.127,1.131,1.196,fir);
  B(l+.076,.497,1.182,r-.067,1.199,1.242,maple);
  // Urn, legs, tap, drip tray and a stack of cups at the pass.
  for(const dx of [-.113,.113])pipe(x+dx,.823,1.242,1.381,.024,iron,6);
  turned(x,.823,1.349,.194,.194,[[0,.8],[.07,1],[.439,1,paint.bottle],[.471,1],[.516,.32]],satin,12);
  pipe(x,.823,1.865,1.903,.037,iron,7);
  B(x-.024,.551,1.406,x+.024,.666,1.447,iron);
  B(x-.011,.567,1.444,x+.011,.603,1.524,paint.red);
  B(x-.117,.519,1.242,x+.117,.727,1.257,satin);
  for(const [i,h] of [5,3,1].entries()){
    const a=x+.329+i*.148;
    turned(a,.656,1.242,.057,.057,[[0,.68],[.123,1],[.124+h*.021,1]],cream,8);
    for(let j=0;j<h;j++)pipe(a,.656,1.356+.021*j,1.364+.021*j,.059,paint.bottle,8);
  }
  bag(r-.241,.821,1.242,.19,.284,wall.gold,paint.red);
  for(const d of [1.281,1.758,2.154]){
    B(l+.064,2.434,d-.059,r-.093,2.909,d,maple);
    for(const [i,m] of [wall.ox,paint.bottle,paint.mango,wall.honey].entries()){
      if(i===1&&d>2)continue;
      const a=l+.291+.318*i;
      if(i===2||d===1.281)jar(a,2.578,d,.087,.232,m);
      else bag(a,2.62,d,.213,.291,m,paint.ivory);
    }
  }
  lamps([r-.428],.692,2.889,2.069,brass);
}

function crate(x,y,z,m,f){
  B(x-.289,y-.202,z,x+.289,y+.207,z+.042,fir);
  for(const a of [x-.311,x+.286])B(a,y-.219,z,a+.026,y+.213,z+.168,maple);
  for(const h of [.018,.091])B(x-.309,y-.226,z+h,x+.309,y-.202,z+h+.052,wall.sand);
  B(x-.281,y+.19,z,x+.284,y+.211,z+.156,maple);
  for(let j=0;j<2;j++){
    for(let i=0;i<(f?3:4);i++){
      const a=x+(i-(f?1:1.5))*(f?.171:.131);
      const b=y-.094+.187*j+(i%2)*.019;
      bun(a,b,z+.042,f?.081:.065,.076,f?.161:.122,m);
      if(f)pipe(a,b,z+.189,z+.228,.008,paint.spruce,4);
    }
  }
  if(!f)for(const d of [-.129,.014,.149])bun(x+d,y,z+.132,.063,.064,.119,m);
}

export function vida(l,r,z){
  // Slatted produce table steps up to the hanging price rail.
  B(l+.143,.424,z,l+2.691,1.489,.933,paint.bottle);
  for(let j=0;j<13;j++){
    const x=l+.177+j*.193;
    B(x,.402,z+.063,x+.146,.427,.927,fir);
  }
  for(const [i,row]of [[paint.red,paint.lime,paint.orange,paint.spruce],
    [paint.gold,paint.green,paint.wine,paint.mango]].entries()){
    const h=.969+.265*i,y=.621+.528*i;
    B(l+.103,y-.266,.927,l+2.734,y+.231,h,maple);
    for(const [k,m]of row.entries())crate(l+.438+k*.654,y,h,m,(i+k)%2);
  }
  for(const x of [l+.346,l+2.512])pipe(x,1.527,z,2.889,.019,iron,6);
  B(l+.282,1.511,1.967,l+2.577,1.552,2.019,iron);
  for(const [x,m]of [[l+.721,paint.red],[l+1.347,paint.green],[l+2.213,paint.orange]]){
    B(x-.141,1.483,1.818,x+.141,1.517,1.985,cream);
    panel(x-.132,x+.131,1.481,1.933,1.978,m);
    panel(x-.073,x+.069,1.481,1.864,1.888,iron);
  }
  // Free space beside the scale and a separate rear wall of chilled stock.
  B(r-1.448,.686,z,r-.167,1.487,1.069,wall.gold);
  B(r-1.497,.602,1.038,r-.105,1.516,1.124,satin);
  scale(r-1.104,.939,1.124);
  for(const [i,m]of [wall.cream,wall.honey,wall.cream].entries())
    bag(r-.751+i*.229,1.122,1.124,.184,.266+i*.04,m,paint.bottle);
  B(l+.194,2.741,z,r-.193,2.897,2.478,paint.spruce);
  for(const d of [1.178,1.559,1.988,2.406]){
    B(l+.186,2.242,d-.039,r-.185,2.765,d,satin);
    under(l+.304,r-.29,2.258,2.357,d-.041,lit.white,true);
    if(d===2.406)continue;
    for(let j=0;j<16;j++){
      if((j+(d===1.559?1:0))%7===4)continue;
      const x=l+.371+.269*j,h=d+.214+(j%3)*.046;
      const m=[paint.sky,paint.scarlet,paint.bottle,wall.gold][Math.floor(j/4)];
      B(x-.085,2.337,d,x+.084,2.542,h,cream);
      B(x-.089,2.323,h-.056,x+.087,2.55,h+.007,m);
      panel(x-.052,x+.053,2.335,d+.048,d+.122,m);
    }
  }
  lamps([l+.581,l+2.092,r-.769],.698,2.889,2.163,paint.bottle);
}

export function parcels(l,r,z){
  const x=l+.71;
  // Tall pigeonholes to the left, folded and tied parcels to the right.
  for(const a of [l+.087,x,l+1.307])B(a,1.614,z,a+.043,2.426,2.291,fir);
  for(const [i,d]of [1.037,1.414,1.828,2.291].entries()){
    B(l+.054,1.586,d-.052,l+1.371,2.461,d,maple);
    under(l+.099,l+1.292,1.616,1.674,d-.054,lit.gold,true);
    if(i===3)continue;
    for(const a of [l+.21,x+.142]){
      const m=a<x?wall.rose:paint.indigo;
      if(i===1&&a>x)continue;
      for(let k=0;k<(i?2:3);k++)
        bag(a+k*(i?.197:.161),1.767,d,i?.177:.147,.24+.058*i,k===1?wall.sand:m,cream);
    }
  }
  B(l+.309,.512,z,r-.119,1.074,1.043,paint.indigo);
  B(l+.255,.437,1.038,r-.07,1.139,1.104,maple);
  for(const [a,b,w,n]of [[l+.624,.677,.441,2],[l+1.212,.889,.387,4],[r-.463,.797,.48,3]]){
    for(let i=0;i<n;i++){
      const h=1.104+.098*i;
      B(a-w*.5,b-.179,h,a+w*.5,b+.182,h+.097,i%2?wall.gold:wall.cream);
      B(a-.018,b-.185,h,a+.018,b+.186,h+.098,paint.wine);
    }
  }
  for(const a of [r-.342,r-.629])pipe(a,2.591,z,2.658,.027,brass,6);
  B(r-.735,2.389,2.578,r-.243,2.787,2.889,paint.indigo);
  under(r-.719,r-.266,2.437,2.739,2.576,lit.white,true);
  lamps([r-.561],.716,2.889,1.987,paint.wine);
}

