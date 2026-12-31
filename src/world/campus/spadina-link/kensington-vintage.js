// Shop fittings estimated from trade, placed behind the fixed lights. The
// hanger and shoulders are continuous; the rail ends inside the reveals.
import {B,v,tri,quad,rod,pipe,line,ellipse,panel,cream,paint,maple,iron,
  zinc,shadow,lit,wall,brass,ash} from './detail.js';
function hanger(x,y,h,m,length,contrast,angle){
  const u=v(Math.cos(angle),Math.sin(angle),0),n=v(u.y,-u.x,0);
  const p=(s,d,k)=>v(x+u.x*s+n.x*d,y+u.y*s+n.y*d,h+k);
  for(const side of [-1,1]) {
    rod(p(.018*side,0,-.043),p(.213*side,0,-.133),.013,maple,5);
    const s=.153*side,t=.228*side;
    quad(p(s,.046,-.105),p(t,.041,-.133),p(t*1.28,.019,-.399),p(s*1.12,.022,-.42),m);
    tri(p(.018*side,.044,-.065),p(s,.046,-.105),p(.026*side,.042,-.266),contrast);
    quad(p(s,.046,-.105),p(s,-.053,-.105),p(s*.992,-.043,-length),p(s*1.062,.055,-length),m);
    quad(p(0,.042,-.085),p(s,.046,-.105),p(s*1.062,.055,-length),p(0,.061,-length+.029),m);
    rod(p(0,.052,-.088),p(s,.054,-.104),.008,contrast,4);
  }
  rod(p(0,0,.021),p(0,0,-.075),.009,zinc,5);
  rod(p(0,.057,-.156),p(0,.065,-length+.041),.01,contrast,5);
  quad(p(-.149,-.039,-.101),p(.151,-.039,-.101),p(.153,-.044,-length),p(-.153,-.044,-length),m);
  quad(p(.113,.059,-.217),p(.154,.059,-.207),p(.163,.067,-.298),p(.119,.067,-.31),cream);
}
function rack(l,r,d,h,stock,tilt,base=.185){
  for(const u of [l,r]){
    pipe(u,d,base+.012,h+.04,.021,iron,6);
    B(u-.036,d-.183,base,u+.037,d+.193,base+.069,zinc);
  }
  rod(v(l-.046,d,h),v(r+.046,d,h),.024,zinc,7);
  const w=(r-l)/stock.length;
  stock.forEach(([m,k,p],j)=>hanger(l+w*(j+.5),d,h,m,k,p,tilt));
}
function folded(u,d,z,w,m){
  B(u-w,d,z,u+w,d+.406,z+.092,m);
  B(u-w*.329,d-.013,z+.014,u+w*.733,d+.261,z+.08,m);
  B(u+w*.561,d-.02,z+.021,u+w*.816,d+.056,z+.066,cream);
}
export function lost(l,r,z){
  const mid=(l+r)*.5;
  if(r-l<1.405){panel(l+.051,r-.049,.273,z+.17,z+.941,paint.wine);return}
  // The display floor is at sill level. Separate the street-facing rail
  // from the denim shelving in the broader, northern light.
  if(r-l>1.545){
    B(l+.049,2.419,z,r-.058,2.578,2.425,wall.brown);
    for(const x of [l+.081,mid-.039,r-.108])B(x,1.958,z,x+.055,2.439,2.404,maple);
    for(const [j,h]of [.714,1.119,1.667,2.109].entries()){
      B(l+.062,1.907,h,r-.046,2.485,h+.045,maple);
      for(const [i,u]of [l+.445,r-.421].entries()){
        if(i===0&&j===2){
          pipe(u,2.122,h+.045,h+.081,.211,paint.wine,12);
          pipe(u,2.122,h+.081,h+.237,.13,wall.ox,10);
          pipe(u,2.122,h+.133,h+.166,.134,paint.black,10);
        }else{
          for(let n=0;n<1+(2*j+i)%3;n++){
            folded(u-.013*n,1.923+.02*n,h+.045+.092*n,.24-.006*n,
              [paint.sky,paint.black,paint.indigo,paint.wine,cream,paint.charcoal][(n+j+2*i)%6]);
          }
        }
      }
    }
    const q=l+.487,w=r-.423;
    for(const x of [q,w]){
      pipe(x,.894,2.288,2.776,.012,brass);
      rod(v(x-.183,.894,2.291),v(x+.178,.894,2.291),.016,brass,6);
    }
    coat(q,.894,2.291,.358,1.153,paint.black,wall.honey,.066);
    railGoods(w,.894,2.291,-.27,paint.indigo,paint.sky,'denim');
    B(l+.069,.266,z,r-.091,1.194,z+.14,wall.brown);
    const k=z+.14;
    B(q-.212,.392,k,q+.203,.63,k+.255,wall.honey);
    B(q-.21,.373,k+.133,q+.201,.415,k+.237,wall.brown);
    for(const side of [-1,1]){
      const p=q+.114*side;
      B(p-.019,.36,k+.082,p+.019,.401,k+.243,paint.bronze);
      B(p-.024,.352,k+.123,p+.024,.374,k+.157,brass);
      rod(v(p,.524,k+.237),v(q+side*.071,.517,k+.343),.019,wall.brown,6);
    }
    rod(v(q-.072,.517,k+.343),v(q+.072,.517,k+.343),.02,wall.brown,6);
    folded(w-.029,.368,k,.234,paint.black);
    folded(w,.392,k+.092,.209,paint.sky);
    B(l+.15,.638,2.709,r-.229,.726,2.776,iron);
    B(l+.212,.651,2.673,r-.283,.719,2.713,lit.gold);
    return;
  }
  rack(l+.101,r-.117,1.706,2.198,[
    [wall.clay,.807,cream],[paint.sky,.693,zinc],[paint.black,.879,paint.red],
    [paint.bronze,.933,paint.ivory],[paint.green,.712,paint.gold],[ash,.91,paint.bottle],
    [paint.red,.738,cream],[paint.white,.768,iron],[paint.violet,.717,paint.sky]
  ],1.017,z);
  rack(mid-.603,mid+.534,.786,2.026,[[paint.wine,.771,paint.white],[paint.indigo,.865,cream]],-.215,z+.151);
  B(l+.067,.392,z,r-.132,1.287,z+.151,maple);
  folded(l+.469,.541,z+.151,.258,paint.indigo);
  folded(l+.47,.559,z+.243,.238,paint.sky);
  folded(r-.537,.508,z+.151,.262,paint.charcoal);
  B(l+.029,.747,2.463,r-.031,.832,2.512,lit.white);
  for(const x of [l+.107,r-.107])pipe(x,.789,2.506,2.776,.011,zinc);
}
export function lolaRoom(l,r,z){
  const c=(l+r)*.5;
  if(r-l<.93){panel(l+.042,r-.031,.31,z+.123,z+.914,wall.ox);return}
  B(l+.053,1.336,z,r-.074,1.807,.994,wall.brown);
  B(l+.031,1.244,.979,r-.049,1.878,1.061,maple);
  // The street grate remains closed. A shorter back bar and the return
  // now leave a real gap behind the front till and the coffee machine.
  const side=r-.632;
  B(side,1.908,z,r-.061,2.601,2.309,wall.brown);
  for(const [i,m] of [wall.honey,cream,paint.maroon].entries()){
    const h=1.238+i*.294;
    B(side-.027,1.831,h,r-.052,2.301,h+.043,maple);
    for(const x of [side+.115,side+.339]){
      pipe(x,1.883,h+.043,h+.211,.077,m,8);
      pipe(x,1.883,h+.211,h+.232,.081,brass,8);
    }
  }
  B(l+.065,2.511,z,side,2.617,2.425,paint.bottle);
  for(const [i,h] of [1.067,1.546,2.055].entries()){
    B(l+.076,2.131,h,side,2.538,h+.055,maple);
    B(l+.109,2.141,h-.017,side-.047,2.186,h,lit.gold);
    for(const [j,x] of [.212,.439,.643,1.047,1.264].entries()){
      const u=l+x,d=j%2?2.293:2.39,b=h+.055,k=(i+j)%3;
      if(i===2&&j>1)continue;
      const m=[paint.bottle,paint.bronze,paint.wine][k],end=b+.183+.042*k;
      pipe(u,d,b,end,.063,m,7);
      rod(v(u,d,end),v(u,d,end+.062),.062,m,7,.024);
      pipe(u,d,end+.061,end+.126,.024,m,6);
      panel(u-.041,u+.041,d-.063,b+.041,b+.139,cream);
    }
  }
  B(l+.102,1.251,1.061,l+.668,1.735,1.486,iron);
  B(l+.135,1.228,1.219,l+.65,1.25,1.381,zinc);
  B(l+.118,1.083,1.061,l+.569,1.312,1.071,zinc);
  for(const x of [l+.221,l+.458]){
    pipe(x,1.176,1.071,1.184,.065,cream);
    pipe(x,1.176,1.184,1.186,.052,wall.brown);
    for(const h of [1.093,1.166])rod(v(x+.057,1.176,h),v(x+.09,1.176,1.13),.012,cream,6);
    B(x-.033,1.158,1.222,x+.035,1.274,1.297,brass);
  }
  for(const [i,n]of [4,2,1].entries()){
    const u=c+.047+i*.196;
    for(let k=0;k<n;k++){
      const h=1.061+.028*k;
      rod(v(u,1.448,h),v(u,1.448,h+.158),.052,paint.cream,9,.079);
      pipe(u,1.448,h+.145,h+.161,.081,wall.honey,9);
    }
  }
  B(r-.351,1.355,1.058,r-.114,1.629,1.142,iron);
  B(r-.335,1.347,1.139,r-.132,1.403,1.358,paint.charcoal);
  panel(r-.298,r-.156,1.338,1.211,1.319,lit.mint);
  for(const u of [c-.47,c+.44]){
    pipe(u,.732,z,1.02,.039,brass);
    pipe(u,.732,.916,1.022,.21,wall.ox);
    rod(v(u,1.184,2.305),v(u,1.184,2.787),.012,iron);
    rod(v(u,1.184,2.191),v(u,1.184,2.329),.214,paint.wine,9,.064);
    pipe(u,1.184,2.157,2.204,.074,lit.gold);
  }
}
export function butterflyStock(l,r,z){
  const c=(l+r)/2;
  if(r-l<1.06){
    const a=l+.065,b=r-.065,h=z+.122;
    B(a,.301,z,b,1.022,h,paint.bronze);
    folded(c,.445,h,(r-l)*.33,paint.sky);
    folded(c-.026,.477,h+.092,(r-l)*.278,paint.rose);
    B(a,1.816,z,b,2.452,2.427,paint.violet);
    for(const [j,u]of [1.014,1.764,2.393].entries()){
      B(a,1.524,u,b,1.849,u+.044,maple);
      if(j<2){
        const k=u+.044;
        pipe(c,1.663,k,k+.035,.139,brass,10);
        pipe(c,1.663,k+.028,k+.284,.023,brass);
        rod(v(c,1.663,k+.127),v(c,1.663,k+.361),.084,cream,10,.148);
        pipe(c,1.663,k+.344,k+.493,.077,cream,9);
        for(const d of [-1,1])rod(v(c+d*.084,1.612,k+.401),v(c,1.53,k+.219),.009,brass,6);
        rod(v(c,1.531,k+.231),v(c,1.509,k+.181),.032,j?paint.indigo:paint.wine,7,.008);
      }
    }
    pipe(c,.999,2.017,2.852,.016,brass);
    rod(v(c-.234,.999,2.041),v(c+.236,.999,2.041),.017,iron,6);
    railGoods(c,.999,2.041,.212,paint.mango,paint.gold,'pleat');
    return;
  }
  B(l+.074,.919,z,r-.082,1.493,z+.532,maple);
  for(const u of [l+.264,r-.233]){
    pipe(u,1.106,z+.528,z+.921,.073,paint.bronze,9);
    rod(v(u,1.106,z+.894),v(u,1.106,z+1.06),.069,brass,8,.151);
    pipe(u,1.106,z+1.053,z+1.178,.079,paint.bronze);
    for(const s of [-1,1])rod(v(u+s*.087,1.061,z+1.092),v(u,.962,z+.919),.012,brass,6);
    rod(v(u,.962,z+.929),v(u,.951,z+.871),.029,u<c?paint.rose:paint.aqua,7,.013);
  }
  pipe(c,1.202,z+.532,z+.564,.228,paint.wine,12);
  pipe(c,1.202,z+.564,z+.714,.135,paint.rose,11);
  pipe(c,1.202,z+.596,z+.636,.14,paint.wine,11);
  rack(l+.131,r-.142,1.906,2.276,[[paint.rose,1.143,cream],[paint.aqua,.989,paint.gold],[paint.mango,.984,cream],[paint.violet,1.144,paint.sky]],-.83,z);
  B(l+.168,.857,2.238,r-.173,.987,2.293,lit.gold);
  for(const x of [l+.224,r-.224])pipe(x,.927,2.278,2.852,.012,brass);
}
export function vintageStock(l,r,z){
  if(r-l<1.043)return;
  rack(l+.103,r-.079,.871,2.581,[[paint.indigo,.782,paint.white],[paint.red,.924,paint.gold],
    [paint.bottle,.845,paint.lime],[wall.rose,.763,paint.ivory],[paint.black,.921,paint.sky]],.522,z);
  for(const h of [1.434,2.012]){
    B(l+.101,1.909,h,r-.097,2.492,h+.083,maple);
    for(let u=l+.348;u<r-.224;u+=.523)folded(u,1.923,h+.084,.208,h>2?paint.red:paint.blue);
  }
}
// The closed rings face outward in the local X, depth, drop frame.
// The clips, folded returns, seams and swept hems are separate solids.
function railGoods(x,y,h,angle,cloth,trim,kind){
  const c=Math.cos(angle),s=Math.sin(angle);
  const p=(u,d,k)=>v(x+u*c+d*s,y+u*s-d*c,h-k);
  rod(p(0,0,-.023),p(0,0,.085),.011,zinc,6);
  function sewn(rings,m,pleat=0){
    const edge=(k,j)=>{
      const [a,w,d,k0]=rings[k],q=j*Math.PI/8,fold=j%2?1-pleat:1;
      return p(a+w*Math.cos(q)*fold,d*Math.sin(q)*fold,k0+.009*Math.sin(3*q));
    };
    for(let j=0;j<16;j++){
      for(let k=1;k<rings.length;k++)
        quad(edge(k-1,j),edge(k-1,j+1),edge(k,j+1),edge(k,j),m);
      const last=rings.length-1;
      tri(edge(last,j),edge(last,j+1),p(rings[last][0],0,rings[last][3]-.013),trim);
      tri(edge(0,j+1),edge(0,j),p(rings[0][0],0,rings[0][3]+.007),m);
    }
  }
  if(kind==='denim'||kind==='pleat'){
    rod(p(-.19,0,.072),p(.19,0,.072),.012,maple,6);
    for(const u of [-.118,.118])rod(p(u,0,.054),p(u,0,.16),.017,zinc,5);
    sewn([[0,.159,.037,.127],[0,.164,.043,.178]],trim);
    if(kind==='pleat'){
      sewn([[0,.163,.044,.167],[0,.178,.072,.349],[.009,.26,.122,.887],[.018,.279,.127,.938]],cloth,.204);
    }else{
      sewn([[0,.158,.042,.169],[0,.164,.061,.307],[0,.151,.053,.381]],cloth);
      for(const d of [-1,1]){
        const v=d*.089;
        sewn([[v*.858,.081,.051,.353],[v,.073,.043,.654],[v*1.21,.087,.052,1.029]],cloth);
        sewn([[v*1.2,.089,.054,1.002],[v*1.213,.088,.053,1.048]],trim);
        rod(p(d*.035,.043,.188),p(d*.147,.029,.248),.007,trim,5);
      }
    }
    return;
  }
  // Knit camisole or open tunic with dropped shoulders.
  for(const d of [-1,1]){
    rod(p(0,0,.078),p(.168*d,0,.153),.013,maple,6);
    rod(p(.111*d,0,.116),p(.136*d,.017,.308),.019,trim,6);
  }
  sewn([[0,.147,.041,.269],[.006,.122,.064,.479],
    [-.018,kind==='top'?.163:.224,.084,kind==='top'?.656:1.122]],cloth,.064);
  for(const d of [-1,1])rod(p(.112*d,.021,.279),p(0,.047,.34),.012,trim,5);
  if(kind!=='top')sewn([[.005,.131,.068,.463],[.005,.134,.069,.508]],trim);
}
export function noSpot(l,r,z){
  if(r-l<.81)return;
  const a=l+.066,b=r-.072;
  for(const u of [a,b]){
    pipe(u,1.191,z,2.211,.019,zinc,6);
    B(u-.034,1.034,z,u+.036,1.327,z+.041,iron);
  }
  rod(v(a,1.191,2.164),v(b,1.191,2.164),.021,brass,7);
  const pos=f=>a+f*(b-a);
  if(b-a>1.2){
    coat(pos(.149),1.191,2.164,1.222,.878,paint.violet,paint.rose,.016);
    railGoods(pos(.357),1.191,2.164,.92,paint.sky,paint.indigo,'denim');
    railGoods(pos(.616),1.191,2.164,.647,cream,paint.red,'tunic');
    hanger(pos(.814),1.191,2.164,paint.black,.757,paint.gold,1.186);
    railGoods(pos(.932),1.191,2.164,1.344,paint.green,paint.sky,'top');
  }else{
    railGoods(pos(.303),1.191,2.164,1.106,paint.rose,paint.wine,'pleat');
    railGoods(pos(.711),1.191,2.164,.422,paint.sky,cream,'top');
  }
  // Rear changing booth with an angled opening and folded curtain.
  B(l+.036,1.679,z,l+.109,2.636,2.382,maple);
  B(l+.873,1.713,z,l+.939,2.617,2.372,maple);
  rod(v(l+.074,1.742,2.267),v(l+.912,1.742,2.267),.022,brass,7);
  for(let i=0;i<7;i++)B(l+.089+i*.072,1.703+(i%2)*.038,z+.108,l+.166+i*.072,1.779,2.252,i%2?paint.indigo:paint.violet);
  B(r-.411,1.612,z,r-.338,2.628,2.211,paint.violet);
  pipe(r-.595,.725,2.251,2.827,.012,brass);
  rod(v(r-.595,.725,2.133),v(r-.595,.725,2.295),.126,lit.gold,9,.071);
  B(l+.191,.418,z,r-.081,.807,z+.377,paint.ink);
  folded(r-.491,.397,z+.38,.236,paint.charcoal);
  folded(r-.516,.409,z+.477,.209,paint.aqua);
  pipe(l+.437,.602,z+.375,z+.413,.185,paint.rose,10);
  pipe(l+.437,.602,z+.413,z+.589,.115,paint.rose,10);
  pipe(l+.437,.602,z+.431,z+.484,.118,iron,10);
  // Clutch with a triangular flap and a brass frame.
  const u=l+.814;
  B(u-.144,.536,z+.377,u+.144,.678,z+.563,paint.indigo);
  B(u-.149,.523,z+.557,u+.149,.686,z+.579,brass);
  tri(v(u-.133,.531,z+.555),v(u,.51,z+.449),v(u+.133,.531,z+.555),paint.sky);
  ellipse(u,.506,z+.456,.018,.021,brass,8);
  for(const u of [l+.38,r-.461]){
    rod(v(u,.505,2.645),v(u,.932,2.453),.081,iron,8);
    pipe(u,.932,2.417,2.449,.069,lit.gold,9);
  }
}
export function depot(l,r,z){
  if(r-l<.829)return;
  rack(l+.047,r-.091,1.923,2.24,[[paint.wine,1.196,paint.red],[wall.honey,.993,paint.gold],
    [paint.indigo,1.135,paint.sky],[paint.bronze,.979,iron],[paint.leaf,.811,cream],[cream,.987,paint.rose]],1.07,z);
  rack(l+.231,r-.251,.731,2.061,[[paint.sky,.798,paint.blue],[paint.blue,.892,paint.white]],.039,z);
  const c=(l+r)*.5;
  B(l+.107,.326,z,r-.136,1.136,z+.388,maple);
  for(const [i,m] of [paint.blue,paint.indigo,ash].entries())
    folded(c-.513+.017*(i%2),.437+.015*i,z+.388+i*.092,.216-i*.009,m);
  // Suede satchel with doubled handle between the two denim piles.
  const a=c+.065;
  B(a-.193,.461,z+.388,a+.191,.706,z+.639,wall.brown);
  B(a-.182,.427,z+.521,a+.182,.474,z+.629,wall.honey);
  for(const s of [-1,1]){
    B(a+s*.115-.011,.413,z+.457,a+s*.115+.012,.471,z+.648,paint.ink);
    rod(v(a+s*.108,.571,z+.626),v(a+s*.062,.561,z+.717),.013,wall.brown,6);
  }
  rod(v(a-.062,.561,z+.717),v(a+.062,.561,z+.717),.013,wall.brown,6);
  folded(c+.537,.482,z+.388,.201,paint.rose);
  folded(c+.557,.451,z+.48,.184,cream);
  B(l+.066,.961,2.334,r-.078,1.054,2.389,lit.white);
  B(l+.051,2.462,z,r-.06,2.671,2.322,wall.honey);
  for(let j=0;j<5;j++){
    const x=l+.226+j*(r-l-.46)/4;
    B(x-.141,2.119,1.984,x+.141,2.53,2.063,maple);
    folded(x,2.073,2.063,.123,j%2?paint.sky:paint.rose);
    folded(x,2.083,2.157,.114,j===1?cream:paint.wine);
  }
  for(const x of [l+.253,r-.223])pipe(x,.951,z,2.324,.017,brass);
  rod(v(l+.226,.951,2.309),v(r-.195,.951,2.309),.016,brass,6);
  coat(l+.379,.96,2.309,.936,1.182,paint.bottle,paint.gold,.041);
  coat(r-.339,.96,2.309,-1.071,1.278,cream,paint.wine,.023);
}
export function exileRack(l,r,z){
  if(r-l<.711)return;
  const t=(r-l)>1.43;
  rack(l+.107,r-.118,.937,2.133,t?
    [[paint.mango,.92,paint.white],[paint.scarlet,.818,paint.yellow],[paint.rose,1.155,paint.wine],[cream,1.328,paint.black]]:
    [[paint.blue,.763,paint.yellow],[paint.black,.904,paint.ivory]],t?.891:.28,z);
  B(l+.088,.455,z,r-.118,.799,z+.446,paint.scarlet);
  for(let i=0;i<(t?4:2);i++){
    const x=l+(r-l)*(i+.5)/(t?4:2);
    folded(x,.412,z+.458,.175,i%2?paint.indigo:paint.yellow);
  }
  B(l+.039,.966,2.594,r-.055,1.097,2.623,lit.white);
}

// 49 and 55 have very different display depths. Merchandising is an
// interpretation, separate from the surveyed lot and historic shop fascia.
function coat(x,y,z,a,length,cloth,lining,flare){
  const p=(u,d,h)=>v(x+u*Math.cos(a)+d*Math.sin(a),y+u*Math.sin(a)-d*Math.cos(a),z-h);
  rod(p(0,0,-.027),p(0,0,.108),.012,zinc,6);
  // A closed, folded shell with a pinched waist and a dropped back hem.
  const rings=[[.079,.082,.043],[.173,.213,.052],[.34,.184,.075],
    [length*.646,.157,.055],[length,.166+flare,.088]];
  const rim=(k,j)=>{
    const [h,r,b]=rings[k],t=j*Math.PI/6;
    const f=(j%2?.86:1);
    return p(r*Math.cos(t)*f,b*Math.sin(t)*f+.025*k/4,h-.022*Math.sin(t)+.009*Math.cos(t*4));
  };
  for(let j=0;j<12;j++){
    for(let k=1;k<rings.length;k++)
      quad(rim(k-1,j),rim(k-1,j+1),rim(k,j+1),rim(k,j),cloth);
    tri(rim(4,j),rim(4,j+1),p(0,.018,length-.021),lining);
  }
  for(const s of [-1,1]){
    rod(p(0,0,.062),p(s*.204,0,.161),.014,maple,5);
    rod(p(s*.173,.004,.168),p(s*.246,.013,length*.514),.068,cloth,7,.061);
    rod(p(s*.246,.013,length*.514),p(s*.235,.062,length*.782),.061,cloth,7,.048);
    rod(p(s*.235,.062,length*.782),p(s*.234,.064,length*.842),.051,lining,7);
    tri(p(s*.085,.032,.064),p(s*.125,.064,.146),p(.012*s,.094,.384),lining);
    rod(p(s*.074,.092,length*.634),p(s*.172,.052,length*.559),.013,lining,5);
  }
  for(const t of [.413,.533,.653])rod(p(0,.097,length*t),p(0,.11,length*t),.013,brass,7);
}
export function usato(l,r,z){
  if(r-l<1.55)return;
  const c=(l+r)/2;
  rack(l+.152,r-.159,1.978,2.284,[[paint.gold,.782,iron],[paint.bottle,.684,cream],
    [paint.red,.997,paint.white],[paint.charcoal,.87,paint.sky],[wall.rose,.721,cream],
    [paint.orange,.921,paint.bronze]],.786,z);
  for(const [u,d,h,a,m,trim,f] of [[c-.654,.891,2.129,.378,wall.plum,paint.rose,.169],
     [c+.103,.594,1.824,-.122,wall.honey,cream,.106],
     [c+.823,1.054,2.285,-.428,paint.indigo,paint.sky,.067]]){
    pipe(u,d,h,2.884,.016,brass,6);
    coat(u,d,h,a,h-1.015,m,trim,f);
  }
  B(l+.125,.283,z,r-.091,.984,z+.212,maple);
  for(const [x,m]of [[c-.82,paint.sky],[c+.118,paint.indigo],[c+.802,paint.wine]]){
    folded(x,.318,z+.213,.236,m);
    folded(x+.019,.344,z+.306,.212,paint.ivory);
  }
}
export function lostGen(l,r,z){
  const c=.5*(l+r);
  if(r-l<1.676)return;
  const deck=z+.206;
  B(l+.124,.166,z,r-.108,1.195,deck,paint.ink);
  for(const [u,h] of [[l+.253,2.027],[r-.214,2.321]]){
    pipe(u,.867,deck,h+.024,.023,zinc,7);
    pipe(u,.867,deck,deck+.046,.168,paint.black,9);
  }
  rod(v(l+.253,.867,2.027),v(r-.214,.867,2.321),.021,zinc,7);
  for(const [u,a,d,m,t,f]of [[c-.765,.22,1.212,paint.indigo,paint.ivory,.138],
    [c-.026,-.336,.886,paint.red,paint.gold,.072],[c+.729,-.036,1.382,paint.charcoal,paint.sky,.084]])
    coat(u,.867,2.027+.294*(u-l-.253)/(r-l-.467),a,d,m,t,f);
  // The free-standing rail almost perpendicular to the window is
  // visible in the gap beside the red jacket. Keep the back wall in
  // view here instead of a continuous stack of folded garments.
  const u=l+.723;
  for(const y of [1.479,2.339]){
    pipe(u,y,z+.046,2.237,.029,brass,7);
    B(u-.324,y-.032,z,u+.327,y+.042,z+.07,iron);
  }
  rod(v(u,1.474,2.217),v(u,2.358,2.217),.021,brass,7);
  for(const [d,m,n,k] of [[1.513,paint.mango,paint.white,.717],[1.679,paint.blue,cream,.816],
    [1.844,paint.bottle,paint.gold,1.19],[2.004,paint.ivory,paint.wine,1.071],
    [2.161,paint.red,paint.cream,.841],[2.321,paint.black,paint.sky,.971]])
    hanger(u,d,2.206,m,k,n,.117);
  B(c-.136,2.391,z,r-.151,2.561,2.313,maple);
  for(const x of [c-.164,r-.186])B(x,1.902,z,x+.062,2.583,2.356,paint.bronze);
  for(const [j,k] of [.412,.904,1.347,1.788,2.287].entries()){
    B(c-.143,1.887,k,r-.101,2.573,k+.052,cream);
    if(j===4)break;
    const x=c+.169;
    folded(x,1.934,k+.053,.242,[paint.bottle,paint.gold,paint.charcoal,paint.sky][j]);
    folded(x+.018,1.947,k+.144,.225,j%2?paint.wine:cream);
    if(j===2)folded(x+.014,1.953,k+.234,.217,paint.indigo);
    const q=r-.518;
    if(j<2){
      B(q-.22,1.998,k+.054,q+.22,2.213,k+.243,paint.bronze);
      B(q-.237,1.984,k+.229,q+.239,2.226,k+.272,paint.ivory);
    }else{
      pipe(q,2.217,k+.053,k+.091,.221,j===3?paint.wine:paint.charcoal,12);
      pipe(q,2.217,k+.09,k+.218,.139,j===3?paint.rose:paint.bronze,12);
      pipe(q,2.217,k+.103,k+.141,.145,paint.gold,12);
    }
    B(q-.091,1.876,k+.002,q+.078,1.894,k+.047,paint.black);
  }
  // Low plinths inside the glass. One hat and two uneven denim piles.
  B(l+.277,.182,z,l+.97,.649,deck+.177,paint.gray);
  pipe(l+.603,.433,deck+.178,deck+.212,.216,paint.cream,14);
  pipe(l+.603,.433,deck+.21,deck+.369,.147,paint.gold,12);
  pipe(l+.603,.433,deck+.212,deck+.256,.151,paint.wine,12);
  for(const [x,n,m] of [[c+.086,3,paint.sky],[r-.649,2,paint.indigo]]){
    for(let j=0;j<n;j++)folded(x+.015*j,.182+j*.026,deck+.091*j,.248-j*.011,j===1?cream:m);
  }
  B(l+.194,1.443,2.504,r-.177,1.597,2.547,lit.gold);
  B(l+.195,.298,2.467,r-.137,.421,2.529,lit.white);
}

// Historic photograph of the outdoor rail under the awning. Split it
// at the doors to leave their full clear opening, even under the sleeves.
export function outsideTops(b,r){
  for(const [s,t,depth,base,stock]of [
    [.121,1.047,-.674,.527,[
      [.24,paint.black,paint.rose,'tunic',1.083],
      [.724,paint.yellow,paint.black,'denim',.429]
    ]],
    [b+.39,r-.206,-.628,.493,[
      [.121,paint.sky,paint.blue,'denim',1.017],
      [.321,paint.green,paint.rose,'top',.646],
      [.55,paint.wine,paint.gold,'pleat',1.096],
      [.794,cream,paint.indigo,'coat',1.067],
      [.938,paint.blue,cream,'top',1.34]
    ]]
  ]){
    for(const x of [s,t])pipe(x,depth,base-.011,2.289,.018,iron);
    rod(v(s,depth,2.264),v(t,depth,2.264),.021,zinc,6);
    for(const [i,[fraction,cloth,trim,kind,angle]]of stock.entries()){
      const x=s+(t-s)*fraction;
      if(kind==='coat')coat(x,depth,2.264,angle,.794,cloth,trim,.025);
      else railGoods(x,depth,2.264,angle,cloth,trim,kind);
      if(i===1){
        pipe(x,depth,base,base+.031,.137,trim,11);
        rod(v(x,depth,base+.031),v(x,depth,base+.183),.108,cloth,9,.086);
        pipe(x,depth,base+.039,base+.081,.11,trim,10);
      }else{
        folded(x,depth-.188,base,i===4?.094:.131,cloth);
        if(i!==3)folded(x-.013,depth-.193,base+.092,i===4?.092:.119,trim);
      }
    }
  }
}

// Courage My Love. The HCD, vol. 2 p. 107, shows the blue sill, boots,
// necklaces and the narrow right-hand light. Keep the shoe stand inside
// the glass and off the public approach. Rail depth and stock are inferred.
export function courage(l,r,z,t){
  const narrow=r-l<1.1,c=(l+r)/2;
  if(narrow){
    B(l+.063,.421,z,r-.065,1.847,z+.161,maple);
    for(let i=0;i<4;i++)folded(c,.969,z+.161+i*.092,.276,[paint.blue,paint.rose,cream,paint.indigo][i]);
    for(let i=0;i<3;i++){
      const y=.674+i*.481;
      hanger(c,y,2.162,[wall.ox,paint.sky,paint.bottle][i],.959-.114*i,cream,.27);
    }
    rod(v(c,.476,2.162),v(c,2.192,2.162),.021,brass);
    for(const y of [.476,2.192])pipe(c,y,2.17,t,.017,zinc);
    return;
  }
  const a=l+.219,b=r-.242;
  const at=f=>v(a+(b-a)*f,1.986-f*.637,2.197);
  rod(at(0),at(1),.024,zinc);
  for(const f of [0,1]){const p=at(f);pipe(p.x,p.y,2.196,t,.019,brass);}
  for(const [j,m] of [paint.violet,paint.rose,paint.spruce,paint.mango,paint.indigo].entries()){
    const p=at(.061+j*.218);
    hanger(p.x,p.y,p.z,m,[.694,.916,.881,1.105,.753][j],j%2?paint.cream:brass,.791-j*.134);
  }
  // Two levels of footwear, with separate stacked heels and contrasting soles.
  for(let j=0;j<2;j++){
    const h=z+.078+j*.268,y=.273+.39*j;
    B(l+.071,y,h-.078,r-.066,y+.429,h,wall.brown);
    if(j)B(l+.088,y+.184,z,r-.08,y+.389,h-.076,maple);
    for(let k=0;k<6;k++){
      if(j===0&&k===4)continue;
      const x=l+.277+k*.397,m=[wall.brown,paint.bronze,paint.wine,wall.honey,paint.black,paint.blue][(j*2+k)%6];
      if((j===0&&k===2)||(j===1&&k===3)||k===5){
        // Low laced shoe on a curved toe and a separate heel block.
        rod(v(x,y+.088,h+.037),v(x+.023,y+.341,h+.034),.034,iron,8);
        B(x-.057,y+.257,h,x+.091,y+.37,h+.054,iron);
        rod(v(x,y+.097,h+.079),v(x+.018,y+.295,h+.119),.065,m,9,.087);
        rod(v(x+.018,y+.287,h+.081),v(x+.021,y+.304,h+.207),.082,m,9,.074);
        for(let j=0;j<3;j++)rod(v(x-.039,y+.169+.027*j,h+.151+j*.01),
          v(x+.055,y+.164+.027*j,h+.153+j*.01),.009,cream,5);
        continue;
      }
      const top=h+.221+((j+2*k)%4)*.077;
      B(x-.081,y+.05,h,x+.078,y+.223,h+.026,iron);
      B(x-.057,y+.298,h,x+.06,y+.359,h+.056,iron);
      rod(v(x,y+.098,h+.089),v(x,y+.287,h+.116),.074,m,7,.093);
      rod(v(x,y+.291,h+.054),v(x-.026,y+.316,top),.078,m,7,.095);
      pipe(x-.026,y+.315,top-.031,top+.007,.099,k%2?brass:paint.charcoal,7);
    }
  }
  for(const y of [1.537,2.097]){
    B(l+.016,y,z,l+.261,y+.478,1.488,wall.brown);
    for(const h of [.681,1.007,1.333])B(l+.257,y+.028,h,l+.316,y+.45,h+.032,brass);
  }
  B(a,1.473,t-.102,b,1.552,t-.058,lit.gold);
}
