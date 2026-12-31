// Soho Centre at Queen / Beverley. OID141402, 2026 MP2953. Distinct
// floor plates retain both the loading portal and 11 Beverley's grade.
import {M,B,X,Y,Z,v,div,quad,rod,rodZ,span,place,group,frame,panel,slab,rim,beam,
  text,emitter,zinc,ash,snow,alloy,ivory,cream,iron,lead,walnut} from './craft.js';
import {queen260Walk} from './queen-walk.js';
import {pharmacyOrigin,pharmacyAxis,front260,party260,partyBase,pharmacyMeter} from './queen-260-plan.js';
import {silver,lightAlloy,redFace,bright} from './queen-260-signs.js';
import {walls260,curtain,slate,black,hall,view} from './queen-260-walls.js';
import {pharmacyShop} from './queen-260-shop.js';
import {garage260,vehicles260} from './queen-260-garage.js';
import {offices260} from './queen-260-office.js';
import {plant260} from './queen-260-plant.js';
import {shopLight,smoked,paleLight} from './queen-joinery.js';
const grim=new M(0x5e6062,.0214),cement=new M(0xb0a69c,.0214),
  masonry=new M(0x6c6262,.0215),paver=new M(0xbeb4a6,.0212),
  corrugation=new M(0x737479,.434),scrim=new M(0x364649,.431),
  tile=new M(0x978978,.0212),lightWall=new M(0x94897c,.0214),
  screen=new M(0x645e55,.37923),cove=new M(0xc8c1b7,.0214);
const tray=[[.379,6.697],[6.52,.46],[7.134,.215],[35.714,.215],...party260.slice(1),[.345,31.13]];
const office=[[.527,6.837],[6.717,.316],[7.315,.227],[35.654,.199],[35.586,1.093],
  ...party260.slice(2,6),[35.672,26.454],[12.606,26.447],[12.613,31.143],[.437,31.125]];
function party(){
  for(let i=0;i<party260.length-1;i++){
    const a=party260[i],b=party260[i+1];
    span(partyBase[i],partyBase[i+1],w=>B(-.006,.004,.097,w+.006,.264,3.796,masonry));
    span(a,b,w=>{
      const n=Math.max(1,Math.ceil(w/1.16));
      B(-.009,-.009,3.786,w+.007,.264,8.501,masonry);
      B(-.004,.003,8.498,w+.006,.229,9.691,grim);
      const l=i===5?w-4.75:w;
      B(-.015,.001,9.588,l+.027,.367,12.442,corrugation);
      for(let j=0;j<n;j++){
        const x=div(j,n,0,l),r=div(j+1,n,0,l);
        B(x+.014,-.019,9.622,r-.011,.079,12.389,j%4?corrugation:slate);
      }
      B(-.019,-.039,12.393,l+.019,.316,12.502,tin);
    });
  }
  const [a,b]=[[35.717,26.456],[35.594,31.196]];
  span(a,b,w=>{
    B(.005,.001,9.524,w+.046,.417,9.771,slate);
    B(.01,-.034,9.757,w+.018,.443,9.819,silver);
  });
  // A shallow sign return and the exposed gap between the two buildings.
  span(partyBase[6],[.286,31.13],w=>{
    B(-.014,-.011,.083,w+.017,.243,8.494,masonry);
    for(let x of [.067,4.733,11.46,16.289,22.887,29.813]){
      B(x,-.071,.163,x+.233,.227,8.692,grim);
      B(x-.029,-.082,4.321,x+.269,.198,4.561,cement);
    }
    B(.014,-.006,8.437,w-.075,.271,8.721,slate);
    B(22.968,.007,8.659,w+.023,.326,12.428,corrugation);
    B(22.938,-.034,12.373,w+.034,.427,12.481,alloy);
    for(let i=0;i<24;i++){
      const x=div(i,24,22.982,w);
      B(x-.016,-.041,8.707,x+.018,.05,12.367,tin);
    }
    for(let z of [.279,4.281,8.47])B(0,-.047,z,22.913,.324,z+.077,cement);
    for(let x of [6.059,16.816]){
      rodZ(x,-.169,.348,8.618,.064,zinc,8);
      for(let j=0;j<4;j++)B(x-.049,-.213,.613+j*2.247,x+.056,.072,.651+j*2.247,lead);
    }
  });
}
const tin=new M(0xa9a6a7,.407);
function levels(){
  slab(tray,3.751,4.586,lightWall,tile,cement);
  slab(tray,7.673,8.617,cove,paver,lightWall);
  slab(office,12.134,12.316,slate,paver,cove);
  B(.353,19.443,3.578,35.182,30.986,4.171,hall);
  B(.451,9.453,4.485,6.221,30.981,7.809,hall);
  B(5.352,5.921,4.534,32.349,30.676,7.799,screen);
  B(31.873,4.011,4.527,34.956,18.741,7.768,hall);
  B(34.291,9.93,.146,35.42,26.394,3.777,hall);
  B(30.423,6.702,.153,34.879,17.274,3.785,hall);
  for(let x of [7.31,14.455,22.442,30.37,35.084]){
    B(x-.139,.416,4.396,x+.139,4.195,7.809,lightWall);
    B(x-.114,.419,8.499,x+.114,1.617,9.396,lightWall);
  }
  for(let y of [7.004,14.473,23.016,30.848]){
    B(.48,y-.172,4.423,4.077,y+.173,7.786,lightWall);
    B(.576,y-.153,8.581,.997,y+.154,9.419,lightWall);
  }
  for(let j=0;j<18;j++){
    const x=7.526+j*1.495;
    const z=5.771+.409*Math.cos(j*.776);
    B(x,3.014,4.549,x+1.178,3.526,z,j%4?lightWall:hall);
    for(let k=0;k<4;k++){
      const h=z-.153-k*.266;
      B(x+.037,2.957,h,x+1.15,3.031,h+.037,j%3?lead:ivory);
    }
    if(j%2){
      B(x-.081,4.11,4.329,x+1.291,4.461,6.871,screen);
      B(x-.047,4.068,5.415,x+1.262,4.143,6.844,j%3?scrim:walnut);
    }
  }
  span(...front260,w=>{
    for(let x of [1.459,3.773,6.614]){
      B(x-.053,1.314,7.444,x+.042,4.468,7.593,iron);
      for(let j=0;j<4;j++){
        const y=1.493+.77*j;
        rodZ(x,y,7.219,7.482,.084,slate,8);
        rodZ(x,y,7.212,7.226,.067,paleLight,8);
      }
    }
    B(1.347,3.364,4.577,w-1.49,4.125,5.493,cove);
    for(let i=0;i<7;i++){
      const x=1.904+.713*i;
      B(x,3.419,5.44,x+.115,3.627,5.763,i%3?lead:ivory);
    }
    emitter(v(w/2,1.446,6.918),4.384,.48,0xffedcf);
  });
  // Perimeter infill stops at the inside of the facade, so no block
  // intersects the curtain wall or obscures the garage throat.
  B(11.613,12.768,8.553,35.321,19.672,12.229,hall);
  B(11.509,20.274,8.478,12.329,26.372,12.221,hall);
  for(let x of [4.538,11.302,19.242,27.699,31.996]){
    const y=x<6?5.612:1.928;
    emitter(v(x,y,10.928),4.079,.298,0xffe9bd);
  }
  emitter(v(23.146,25.574,11.131),4.481,.438,0xffd691);
}
function section(name,f){
  group('260 Queen W · Soho Centre / '+name);
  place(v(...pharmacyOrigin),v(...pharmacyAxis),f);
}
export function queen260(){
  section('slab edges and stepped east party line',()=>{levels();party()});
  section('canted display, third-floor lights and limestone',walls260);
  section('Shoppers Drug Mart, receiving and office entrance',pharmacyShop);
  section('11 Beverley · public parkade',garage260);
  vehicles260();
  section('third-floor lounge, workrooms and north terrace',offices260);
  section('fourth floor, mechanical terraces and plant',plant260);
  queen260Walk(pharmacyMeter);
}
