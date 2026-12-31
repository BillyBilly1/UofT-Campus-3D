// The 50 McCaul loading bay and public garage enter at grade. The
// descending part of the ramp in the city plans lies behind the door.
import {M,B,v,X,Y,Z,tau,quad,rod,rodZ,panel,place,group,frame,div,emitter,text} from './craft.js';
import * as c from './form-materials.js';
import {formOrigin,formAxis,servicePins,formCars} from './form-plan.js';
import {southParked} from '../../buildings/assets.js';

const wall=new M(0x292e38,.0214),blue=new M(0x222b38,.0219),
  bond=new M(0x3c404a,.0214),door=new M(0x252e37,.371),
  iron=new M(0x1a202b,.391),shadow=new M(0x13151b,.0219),
  tar=new M(0x3f454d,.0213),white=new M(0xdbdee0,.0219),
  black=new M(0x20252f,.407),red=new M(0xc1332c,.0219),
  pipe=new M(0x454952,.447),green=new M(0x507372,.393),
  stripe=new M(0xd7d3c1,.0212),frost=new M(0xc4cecd,.327),
  lined=new M(0x313841,-7.48),light=new M(0xffefc9,1.668);
function post(x,y,z,h,m){
  rodZ(x,y,z,h,.078,m,9);
  rodZ(x,y,h-.073,h-.025,.081,c.bright,9);
  rodZ(x,y,h-.016,h+.018,.08,m,9,.069);
  rodZ(x,y,z-.021,z+.084,.091,c.charcoal,9);
}
function camera(x,y,z){
  rod(v(x,y+.029,z),v(x,y-.227,z),.037,c.graphite,7);
  B(x-.071,y-.311,z-.035,x+.078,y-.116,z+.049,c.base);
  rodZ(x,y-.229,z-.096,z-.02,.069,c.black,8,.087);
  rodZ(x,y-.229,z-.132,z-.091,.034,c.smoke,8,.066);
}
function caution(x,y,z){
  B(x-.149,y-.02,z,x+.15,y+.021,z+.418,c.paper);
  B(x-.141,y-.024,z+.302,x+.138,y+.003,z+.386,red);
  for(let i=0;i<5;i++)B(x-.108,y-.029,z+.061+i*.044,x+.108-(i%3)*.034,y-.016,z+.071+i*.044,black);
}
function louvre(x,w,z,h){
  const l=x-w*.5,r=x+w*.5;
  B(l-.02,-.047,z-.015,r+.022,.009,h+.015,iron);
  const n=Math.ceil((h-z)/.119);
  for(let j=0;j<n;j++){
    const v=div(j,n,z,h);
    B(l,-.072,v,r,-.036,v+.052,bond);
  }
}
function personnel(x,w){
  frame(x,x+w,-.042,.178,2.401,.069,.096,iron);
  B(x+.05,-.018,.191,x+w-.051,.041,2.354,door);
  B(x+.057,-.026,.226,x+w-.053,-.009,.443,blue);
  for(let z of [.532,1.147,2.054])rodZ(x+w-.062,-.041,z,z+.116,.013,pipe,6);
  B(x+.103,-.064,1.085,x+.198,-.021,1.349,c.base);
  rod(v(x+.152,-.039,1.214),v(x+.152,-.104,1.214),.018,c.bead,7);
  rod(v(x+.149,-.105,1.214),v(x+.297,-.105,1.214),.019,c.bead,7);
  B(x+.257,-.035,1.721,x+w-.243,-.012,1.933,black);
  for(let k=0;k<3;k++)B(x+.322,-.04,1.771+k*.043,x+w-.289,-.024,1.781+k*.043,c.cap);
  B(x-.022,-.167,2.417,x+w+.019,.019,2.502,iron);
  B(x+.226,-.128,2.411,x+w-.229,-.063,2.437,light);
}
function sheet(w,z,stop){
  B(.021,.051,.161,w-.021,.421,z,shadow);
  B(.009,.021,.174,w-.009,.065,.369,c.black);
  for(let i=0;i<stop;i++){
    const a=div(i,stop,0,w),b=div(i+1,stop,0,w);
    B(a+.004,.003,.242,b-.004,.077,z-.077,wall);
    for(let h of [.433,z-.323])rod(v(a+.062,.018,h),v(a+.062,-.004,h),.011,pipe,5);
  }
  B(0,-.027,z-.124,w,.114,z,c.charcoal);
  B(.013,-.039,z-.089,w-.01,.039,z-.048,c.grille);
}
function back(){
  place(v(-3.165,46.251),v(0,-1),()=>{
    sheet(20.308,3.117,17);
    personnel(.188,1.03); personnel(18.344,1.09);
    louvre(4.177,1.381,1.533,2.227);
    caution(10.041,-.016,1.426);
    caution(19.728,-.014,1.451);
    for(let x of [1.496,2.92,6.005,9.083,12.173,15.24,18.281]){
      B(x-.096,-.142,2.492,x+.094,.037,2.653,iron);
      B(x-.068,-.109,2.48,x+.067,-.009,2.522,c.lamp);
    }
    for(let x of [2.067,5.48,12.028])camera(x,-.042,2.785);
    B(17.692,-.034,1.583,18.105,.029,1.872,shadow);
    B(17.735,-.038,1.622,18.059,-.015,1.819,door);
    rodZ(1.957,-.103,2.033,2.532,.017,pipe,6);
    rod(v(1.964,-.103,2.047),v(2.319,-.103,2.047),.016,pipe,6);
    B(2.19,-.188,1.886,2.358,.016,2.133,door);
  });
  B(-4.043,46.248,.174,-3.025,46.387,3.086,wall);
  place(v(-4.057,57.689),v(0,-1),()=>{
    sheet(11.438,3.125,10);
    for(let [x,w]of [[.612,3.763],[4.846,1.448],[6.376,2.707]]){
      frame(x,x+w,-.049,1.201,2.077,.084,.109,door);
      B(x+.077,-.021,1.267,x+w-.082,.013,2.013,shadow);
      panel(x+.091,x+w-.085,-.032,1.297,1.97,lined);
      if(w>2.5)B(x+w*.5-.034,-.059,1.237,x+w*.5+.032,.034,2.027,bond);
    }
    louvre(10.051,.816,1.546,2.183);caution(10.792,-.013,1.163);
    for(let x of [1.416,4.72,7.973,10.764]){
      B(x-.104,-.142,2.441,x+.1,.023,2.617,iron);
      B(x-.068,-.127,2.433,x+.084,-.027,2.454,c.lamp);
    }
  });
  B(-4.054,57.461,.148,.122,57.689,3.095,wall);
  B(-3.123,26.661,.139,8.971,46.201,3.079,wall);
  B(-3.659,46.305,.137,8.997,54.441,3.061,bond);
  B(4.243,15.788,.162,14.167,26.39,3.08,c.concrete);
  B(1.585,12.294,.154,14.112,15.784,3.07,c.concrete);
  B(8.253,26.118,.153,13.645,51.128,3.097,wall);
}
function grilleGate(l,r,y,h,n){
  B(l,y+.062,.132,r,y+.419,h+.163,shadow);
  for(let x of [l,r]){
    B(x-.097,y-.068,.144,x+.083,y+.209,h+.157,iron);
    B(x-.042,y-.071,.187,x+.029,y+.131,h+.136,c.base);
  }
  B(l+.004,y-.004,.182,r-.019,y+.112,.318,tar);
  for(let k=0;k<n;k++){
    const z=div(k,n,.301,h);
    B(l+.074,y+.001,z,r-.086,y+.081,z+.048,c.base);
    B(l+.069,y-.012,z+.032,r-.083,y+.012,z+.049,c.grille);
  }
  B(l-.014,y-.083,h-.061,r+.028,y+.138,h+.197,door);
}
function garage(){
  place(v(-3.165,25.943),X,()=>{
    // The gate is recessed into a metal portal below the west terrace.
    B(0,.007,.157,.539,.591,3.108,wall);
    B(6.557,.003,.173,7.292,.697,3.087,wall);
    B(.381,.028,2.773,6.702,.596,3.069,iron);
    B(.415,.043,.205,6.639,.673,.224,c.slate);
    grilleGate(.591,6.492,.317,2.736,26);
    B(.418,.084,2.71,6.625,.74,2.807,iron);
    for(let x of [.543,6.507])B(x-.046,.101,.189,x+.052,.738,2.774,black);
    B(.556,-.241,2.572,6.457,-.103,2.756,blue);
    B(.613,-.247,2.597,3.466,-.186,2.731,c.paper);
    text('NO ENTRY',2.045,-.253,2.661,1.179,.094,black);
    text('PARKING',5.091,-.251,2.671,1.487,.092,c.paper);
    for(let x of [.789,3.227]){
      rod(v(x,-.246,2.661),v(x,-.265,2.661),.067,red,14);
      B(x-.048,-.269,2.646,x+.048,-.26,2.675,c.paper);
    }
    for(let x of [.817,5.873]){
      rodZ(x,-.181,2.406,2.986,.009,c.bead,6);
      rod(v(x,-.173,2.968),v(x,.046,2.968),.028,pipe,6);
    }
    rod(v(.586,-.184,2.406),v(6.328,-.184,2.406),.037,c.bead,7);
    for(let x of [1.268,3.519,5.636]){
      B(x-.384,-.239,2.377,x+.389,-.153,2.436,c.cap);
      for(let j=0;j<8;j++)B(x-.349+j*.094,-.244,2.38,x-.306+j*.094,-.231,2.432,c.amber);
    }
    caution(.208,-.019,1.613);
    B(.067,-.052,1.05,.374,.019,1.508,c.edge);
    B(.082,-.061,1.121,.353,-.014,1.464,tar);
    for(let i=0;i<9;i++)B(.137,-.069,1.198+.023*i,.303,-.055,1.213+.023*i,c.steel);
    camera(6.892,-.037,2.717);
    emitter(v(4.735,-.453,2.614),2.715,.523,0xffebcc);
  });
  // Service bay opens west. The angled SETBACK above it is a real
  // soffit. Projected paving stays at exactly the outside level.
  B(.013,12.172,3.023,4.251,26.034,3.114,c.soffit);
  B(-.012,12.11,2.946,.096,25.946,3.089,c.grille);
  for(let i=0;i<11;i++)B(.07,12.251+1.24*i,3.011,4.143,12.267+1.24*i,3.035,c.edge);
  place(v(4.129,25.943),v(0,-1),()=>{
    B(.001,.009,.139,10.267,.338,3.114,wall);
    grilleGate(1.817,6.511,-.083,2.841,24);
    personnel(7.328,1.237);
    caution(.941,-.026,1.291); camera(9.79,-.018,2.738);
    louvre(9.199,.817,.772,1.839);
  });
  B(1.438,15.542,.12,4.217,15.673,3.114,wall);
  place(v(1.441,15.676),v(0,-1),()=>{
    sheet(3.564,3.129,4);
    personnel(.678,1.299);
    louvre(2.745,1.014,1.163,2.387);
  });
  for(let x of [1.137,3.589])for(let y of [16.486,19.224,22.119,25.014]){
    B(x-.067,y-.382,2.978,x+.081,y+.392,3.057,c.graphite);
    B(x-.053,y-.348,2.974,x+.063,y+.347,2.998,c.led);
  }
  for(let [i,[x,t]]of servicePins.entries())post(x,t,.185,i<2?1.108:1.21,i<2?c.graphite:c.metal);
}
function north(){
  // White opaque lights alternate with clusters of dark glazing.
  // Ground line and break at the two end piers use the city returns.
  place(v(19.453,57.557),v(-1,0),()=>{
    const w=19.453;
    B(-.018,.017,.162,w,.227,.333,black);
    B(.001,.015,2.878,w+.011,.233,3.127,c.graphite);
    B(.023,.106,.182,w-.031,3.295,.234,c.sill);
    B(.062,3.149,.197,w-.011,3.325,3.097,c.dark);
    B(w-.142,-.023,.211,w+.003,3.173,3.098,c.charcoal);
    const n=16;
    for(let j=0;j<=n;j++){
      const x=div(j,n,0,w);
      B(x-.023,-.043,.236,x+.027,.126,3.073,c.black);
      if(j===n)break;
      const b=div(j+1,n,0,w);
      const opaque=[0,1,3,4,6,14].includes(j);
      if(opaque)B(x+.018,.023,.299,b-.022,.112,2.908,frost);
      else{
        panel(x+.018,b-.019,.017,.296,2.903,lined);
        if(j>7){
          B(x+.073,.813,.261,b-.084,1.127,1.172,c.cedar);
          B(x+.019,.758,1.113,b-.023,1.185,1.217,c.panel);
        }
      }
      if([2,6,11,15].includes(j)){
        B(x-.368,-.147,.202,x+.358,.639,3.072,c.charcoal);
        B(x-.354,-.163,.215,x+.344,-.117,3.043,c.base);
      }
    }
    for(let i=0;i<8;i++){
      const x=1.119+2.333*i;
      B(x-.311,-.417,3.012,x+.314,-.348,3.077,c.grille);
      B(x-.253,-.409,3.007,x+.248,-.359,3.026,c.lamp);
    }
  });
}
function serviceLane(){
  // Occupancy in the aerial, with the separation rail on the western
  // side of the drive and the arm kept clear at y=-1248.
  for(let y of [-1273.628,-1267.044,-1263.021,-1257.098,-1251.284])
    B(655.006,y,.204,663.019,y+.077,.219,stripe);
  B(655.029,-1267.148,.189,655.116,-1250.422,.217,stripe);
  B(663.187,-1273.677,.201,663.265,-1251.199,.221,stripe);
  B(663.365,-1273.416,.189,663.653,-1250.916,.353,c.sill);
  for(let j=0;j<=12;j++){
    const y=div(j,12,-1273.219,-1251.028);
    B(663.438,y-.033,.32,663.512,y+.039,.869,green);
    B(663.387,y-.093,.349,663.554,y+.108,.379,c.base);
  }
  B(663.422,-1273.273,.804,663.562,-1250.997,.896,green);
  B(663.451,-1273.266,.741,663.538,-1250.992,.821,c.graphite);
  for(let [x,y,t,m]of formCars)southParked(v(x,y,.211),t,m,44);
}
export function formService(){
  group('FORM · west drive and lockable service doors');
  place(v(...formOrigin),v(...formAxis),()=>{back();garage();});
  group('FORM · north courtyard at Grange Park');
  place(v(...formOrigin),v(...formAxis),north);
  group('St George and FORM · shared loading lane');
  serviceLane();
}

