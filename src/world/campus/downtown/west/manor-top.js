// The south roof garden occupies the third floor roof. It ends at the
// sloped clerestory, below the red brick of the five-storey wing.
// The service roofs and return flues use separate measured heights.
import {M,B,X,Y,Z,v,pi,tau,div,group,place,span,edges,quad,tri,beam,rod,rodZ,slab,rim,
  tube,frame,panel,rect,airUnit,flasher,snow,zinc,lead,ivory,iron,ash,alloy,oak,walnut} from './craft.js';
import {manorOrigin,manorAxis} from './manor-plan.js';
import {duct168,elevator168} from './manor-survey.js';
import {leaflet} from './shrubs.js';
import {sash,glazing,tin,pale,silver,step,red,chestnut,cool} from './manor-homes.js';

const rough=new M(0x928b80,.0213),asphalt=new M(0x716e6a,.0213),aggregate=new M(0x877d6e,.0213),
  soil=new M(0x4a3f2c,.0213),terra=new M(0xa05532,.0216),matte=new M(0x555457,.393),
  bronze=new M(0x826341,.453),screen=new M(0x927e68,.0218),slate=new M(0x606365,.448),
  bright=new M(0xc8cfcd,.421),body=new M(0xaaa497,.0214),
  yellow=new M(0xb89b59,.0218),strip=new M(0xbab294,.0212),deck=new M(0xd9cbb1,.0212),
  fern=new M(0x537336,.231),sprout=new M(0x819341,.262),dry=new M(0x78864a,.218),
  leaf=new M(0x486842,.211),tray=new M(0x716854,.0214),aloe=new M(0x436b42,.211);
const z=9.441,top=20.25;
function boxBed(a,b,r,t,key){
  const m=key%3===2?walnut:tray;
  B(a,b,z,r,t,10.139,m);
  B(a+.07,b+.073,10.125,r-.061,t-.067,10.217,soil);
  for(let p of [a-.014,r-.072])B(p,b-.008,10.106,p+.086,t+.008,10.256,silver);
  for(let y of [b-.013,t-.069])B(a+.067,y,10.111,r-.067,y+.082,10.257,silver);
  const n=Math.max(1,Math.round((r-a)/1.362)),q=Math.max(1,Math.round((t-b)/1.276));
  for(let j=0;j<=n;j++){
    const x=div(j,n,a+.056,r-.052);
    B(x-.025,b-.029,z+.023,x+.027,t+.024,10.274,silver);
    if(j%3===1)B(x-.023,b+.031,10.207,x+.023,t-.035,11.461,tin);
  }
  for(let j=0;j<=q;j++){
    const y=div(j,q,b+.045,t-.051);
    B(a-.018,y-.029,z+.027,r+.017,y+.019,10.238,tin);
    if(j%3===2)B(a+.024,y-.037,10.196,r-.025,y+.03,11.409,silver);
  }
  for(let j=0;j<n;j++)for(let k=0;k<q;k++){
    if((key+j*3+k*19)%9===1)continue;
    for(let u=0;u<9;u++){
      const x=div(j+(u+.5)/9,n,a+.17,r-.159);
      const y=div(k+.51+.366*Math.sin(key+u*2.98+j*6),q,b+.16,t-.179);
      const p=v(x,y,10.216);
      for(let g=0;g<5;g++){
        const angle=1.67*g+u*.73,d=v(Math.cos(angle),Math.sin(angle)),s=Z.cross(d);
        const h=.147+.122*Math.sin(k+j+g*.967+key+.286*u);
        const m=[sprout,fern,aloe,dry,leaf][(u+g+key)%5];
        const r0=.148+.049*Math.sin(key+u*4.73+g*34.283);
        const end=p.add(d.scale(r0)).add(Z.scale(h+.029));
        const knee=p.add(d.scale(r0*.379)).add(Z.scale(h*.86+.053));
        const mid=p.add(d.scale(r0*.743)).add(Z.scale(h+.063));
        const span=.043+.019*Math.sin(g*1.421+k*34.817-u);
        const flank=(a,b,k)=>a.add(s.scale(b)).add(Z.scale(-k*Math.abs(b)));
        for(let e of [-1,1]){
          const c=flank(knee,e*span,.315),q=flank(mid,e*span*.774,.451);
          if(e===1){
            tri(p,knee,c,m);quad(knee,mid,q,c,m);tri(mid,end,q,m);
          }else{
            tri(p,c,knee,m);quad(knee,c,q,mid,m);tri(mid,q,end,m);
          }
        }
        if(g%3===0)leaflet(knee,mid.add(s.scale(.058)).add(Z.scale(.057)),s.scale(.025),Z.scale(.011),fern,sprout);
      }
    }
  }
}
function table(x,y,n,seed){
  rodZ(x,y,z,z+.721,.083,iron,9);
  rodZ(x,y,z+.691,z+.789,.698,terra,16);
  rodZ(x,y,z+.776,z+.801,.673,screen,16);
  for(let i=0;i<n;i++){
    const a=i*tau/n+.39*seed,u=v(Math.cos(a),Math.sin(a));
    place(v(x,y,z).add(u.scale(.972)),Z.cross(u),()=>{
      for(let k of [-1,1])for(let t of [-.163,.162])rodZ(k*.169,t,0,.466,.019,slate,6);
      B(-.206,-.215,.407,.205,.208,.475,oak);
      B(-.198,-.223,.463,.206,-.192,.812,terra);
    });
  }
}
function garden(){
  B(.857,-.612,z-.01,31.446,9.919,z+.013,deck);
  for(let j=0;j<32;j++){
    const x=.953+j*.974;
    B(x,-.69,z+.008,x+.014,9.917,z+.019,strip);
  }
  for(let t=.124;t<9.86;t+=.986)B(.936,t,z+.009,31.405,t+.014,z+.018,strip);
  for(let x of [.805,31.366]){
    B(x,-.793,9.197,x+.141,9.978,10.501,cool);
    B(x-.026,-.866,10.484,x+.173,9.998,10.574,silver);
    for(let t=-.716;t<9.91;t+=.208)B(x-.012,t,9.301,x+.159,t+.013,10.486,tin);
  }
  for(let [i,b]of [
    [3.82,1.124,7.707,5.94],[3.83,5.961,7.731,7.307],[7.751,5.962,13.188,7.316],
    [14.77,1.086,18.493,3.773],[14.741,3.786,17.209,7.218],[20.222,1.052,24.747,3.421],
    [24.76,1.048,27.769,6.816],[24.738,6.836,29.79,8.302],
  ].entries())boxBed(...b,i);
  table(8.936,3.298,5,4);table(21.541,5.865,4,3);
  for(let y of [2.081,5.082]) {
    B(1.09,y,z+.013,1.993,y+2.764,9.793,matte);
    for(let j=0;j<8;j++){
      const t=y+.047+.338*j;
      B(1.14,t,9.771,1.959,t+.298,10.166,silver);
      B(1.19,t+.038,10.158,1.916,t+.253,10.196,slate);
    }
  }
  for(let i=0;i<=27;i++){
    const x=div(i,27,1.013,31.197);
    rod(v(x,-.083,z+.006),v(x,-.643,10.649),.018,greySteel,6);
    rodZ(x,-.623,10.514,10.761,.016,tin,6);
  }
  for(let x of [3.796,15.254,21.027,28.573]){
    const a=v(x,-.624,10.518);
    rod(a,a.add(v(.063,-1.173,-1.478)),.018,slate,7);
    rod(a.add(v(.063,-1.173,-1.478)),a.add(v(.063,-1.183,-1.667)),.056,greySteel,8);
  }
  for(let [x,h]of [[5.438,11.147],[10.309,10.993],[27.431,11.358]]){
    rodZ(x,3.593,z,h,.019,silver,6);
    B(x-.019,3.211,h-.063,x+.019,3.987,h,silver);
  }
  // Weather enclosure at the north edge and the sloping transition
  // near x=18. The two adjoining roof faces have separate slopes.
  const x=3.685,r=16.312,l=20.169,b=8.187,t=9.961;
  B(x,b,9.401,r,t,11.913,slate);
  B(x-.054,b-.079,11.902,r+.013,t+.089,11.986,silver);
  for(let i=0;i<10;i++){
    const a=div(i,10,x+.083,r-.027),u=div(i+1,10,x+.083,r-.027);
    frame(a,u,-.058+b,9.725,11.827,.071,.114,tin);
    panel(a+.061,u-.06,b-.017,9.787,11.758,glazing);
  }
  B(6.874,b-.123,z,7.739,b-.069,11.667,greySteel);
  B(6.941,b-.141,10.469,7.664,b-.112,11.586,slate);
  rodZ(7.624,b-.178,10.157,10.746,.016,ivory,8);
  const p=(u,d)=>v(u,d,11.984+.66*(u-r));
  quad(p(r,b),p(l,b),p(l,t),p(r,t),bright);
  quad(v(r,b,z),v(l,b,z),p(l,b),p(r,b),slate);
  quad(v(l,b,z),v(l,t,z),p(l,t),p(l,b),tin);
  for(let j=0;j<=6;j++){
    const u=div(j,6,r,l);
    beam(p(u,b-.022),p(u,t+.029),.043,.074,sash,X);
  }
}
const greySteel=new M(0x797e7d,.482);
function upperPlant(){
  const h=25.93;
  slab(elevator168,top-.051,h,body,rough);
  rim(elevator168,h-.041,h+.067,.15,silver);
  slab(duct168,top-.019,22.695,aggregate,rough);
  rim(duct168,22.665,22.771,.14,tin);
  edges(elevator168,(a,b,i)=>span(a,b,w=>{
    for(let j=.031;j<w-.025;j+=1.317)B(j,-.029,top+.014,j+.034,.069,h-.057,tin);
    B(.019,-.044,top+.041,w-.027,.034,top+.236,step);
    if(i===1||i===3){
      B(1.131,-.091,top,2.107,.054,top+2.146,slate);
      B(1.208,-.12,top+.12,2.041,-.069,top+2.063,greySteel);
      B(1.798,-.183,top+1.026,1.974,-.109,top+1.069,lead);
      B(3.303,-.027,22.883,w-1.115,.041,24.064,matte);
      for(let z=22.921;z<24;z+=.118){
        B(3.257,-.104,z,w-1.06,-.024,z+.048,silver);
      }
    }
  }));
  for(let [x,y]of [[17.721,30.289],[17.793,33.41]]){
    rodZ(x,y,h-.018,h+.21,.388,asphalt,12);
    rodZ(x,y,h+.162,h+.271,.333,tin,12);
    rodZ(x,y,h+.257,h+.32,.211,greySteel,12);
  }
  // The orthophoto shows two long conduits and a shorter branch to the
  // west wing. The white enclosures have flat caps, no exposed fans.
  for(let [x,y,r,t,a]of [[-3.207,42.788,-1.109,46.619,21.557],[11.122,31.661,14.344,33.461,21.533]]){
    B(x,y,top,r,t,a-.027,slate);
    B(x-.058,y-.043,a-.061,r+.049,t+.076,a,bright);
    for(let j=x+.117;j<r;j+=.393)B(j,y-.043,top,j+.036,t+.031,a-.054,silver);
    for(let j=y+.132;j<t;j+=.763)B(x-.019,j,a-.012,r+.026,j+.029,a+.039,silver);
    if(x<0){
      B(-2.84,t,20.333,-1.111,t+1.882,21.213,bright);
      B(-2.759,t+1.868,top,-1.434,t+2.618,21.167,tin);
      B(-3.242,t+.112,20.336,-2.831,t+2.447,20.993,slate);
    }
  }
  for(let s of [-.184,.192]){
    const path=[v(-1.002,47.117+s,20.367),v(.498,46.969+s,20.367),
      v(.611,42.327+s,20.367),v(12.737,30.22+s,20.367),v(15.257,30.187+s,20.367)];
    tube(path,.071,bright,7);
    for(let i=1;i<=8;i++){
      const x=div(i,9,.61,12.74),t=42.94-x+s;
      B(x-.083,t-.087,20.239,x+.084,t+.099,20.328,slate);
    }
  }
  tube([v(-1.653,42.886,20.368),v(-11.11,49.992,20.362),v(-11.11,49.992,20.847)],.057,bright,6);
  for(let [x,y]of [[-11.129,50.011],[-24.98,34.113],[-3.712,48.771],[-4.117,43.383],[.934,47.756]]){
    B(x-.331,y-.339,top-.027,x+.31,y+.316,20.714,greySteel);
    B(x-.369,y-.37,20.709,x+.356,y+.379,20.777,bright);
  }
  for(let x of [-25.781,-23.68])for(let y of [32.365,34.317,36.259,37.423]){
    if(x> -24&&y>35.4)continue;
    flasher(x,y,top,20.763,.144,tin);
  }
  for(let [x,y,z]of [[-12.773,55.246,top],[-22.179,49.226,top],[7.277,43.984,top],
    [20.809,40.561,top],[27.72,43.814,top],[30.334,46.67,top],[27.056,32.121,top],
    [20.556,18.926,14.659],[14.345,19.117,14.659],[28.554,12.591,14.659]]){
    rodZ(x,y,z-.018,z+.041,.148,asphalt,9);
    rodZ(x,y,z+.037,z+.066,.097,slate,8);
  }
}
export function topJohn(){
  group('Beverley Manor · raised vegetable beds and roof access');
  place(v(...manorOrigin),v(...manorAxis),garden);
  group('168 John · roof enclosures and service runs');
  place(v(...manorOrigin),v(...manorAxis),upperPlant);
}
