// FORM · 50 McCaul. Stainless jambs, glazing in two planes and the
// projecting polished numeral. The planter arrangement varies seasonally.
import {M,B,X,Y,Z,v,tau,div,panel,quad,tri,frame,rod,rodZ,emitter,place,group,text,beam} from './craft.js';
import {formOrigin,formAxis,formPlinth,formPots} from './form-plan.js';
import {leaflet} from './shrubs.js';
import * as c from './form-materials.js';

const mirror=new M(0xebeff3,.517),light=new M(0xf6f7f9,.349),
  silver=new M(0xc7cccb,.601),chrome=new M(0x829da4,.729),
  fold=[0xe9ecf4,0xe9edf3,0xf7f5f3,0xe5ecf5,0xf8f5f3].map(k=>new M(k,.386)),
  wall=new M(0xcec5b4,.0213),stone=new M(0x9f9079,.0212),
  warm=new M(0xd0b389,.0218),mark=new M(0xe0e2dc,.321),
  wood=new M(0x8c6b49,.0218),screen=new M(0x495758,-8.365),
  pot=new M(0x3e4143,.396),leaf=new M(0x6a8833,.237),
  fresh=new M(0x9bb644,.183),vine=new M(0x345333,.253),flower=new M(0xb62c3b,.213);
const width=33.831-28.602;
function stroke(pairs,phase=0){
  // Variable-width metal ribbons form the five and the slashed zero.
  // An edge changes normal at each visible folded plate.
  const pt=([x,z],y)=>v(x,y,z);
  // The five and the slash were traced clockwise, the oval runs the
  // other way. Wind each front towards -Y in the entry's frame.
  const closed=phase===3;
  const path=pairs;
  const run=path.map(([x,z,u,h],i)=>{
    // The lower right of the oval folds into the diagonal. Its left
    // edge, the top of the zero and the large lower arc of the five
    // read as continuous white surfaces even in the entrance photo.
    const flat=phase===1?i<=1||i>=5&&i<=15:phase===3?i<=18||i>=24:true;
    const offset=flat?0:.005*Math.sin(i*1.836+phase);
    const y=(phase===4?-.104:-.087)+offset;
    return [pt([x,z],y),pt([u,h],y+(flat?0:.0041*Math.cos(i*1.1))),
      pt([x,z],.11),pt([u,h],.11)];
  });
  if(closed)run[run.length-1]=run[0];
  for(let i=1;i<run.length;i++){
    const [a,b,c,d]=run[i-1],[e,f,g,h]=run[i];
    const folded=phase===1?i>1&&i<=5||i>15:phase===3?i>18&&i<=24:false;
    const m=!folded||i%3?light:fold[(i+phase)%5],k=folded?fold[(i*3+phase)%5]:light;
    if(closed){
      tri(a,e,f,m);tri(a,f,b,k);
      quad(c,d,h,g,chrome);quad(a,c,g,e,mirror);quad(b,f,h,d,silver);
    }else{
      tri(a,f,e,m);tri(a,b,f,k);
      tri(c,g,h,chrome);tri(c,h,d,chrome);quad(a,e,g,c,mirror);quad(b,d,h,f,silver);
    }
  }
  if(closed)return;
  const [a,b,c,d]=run[0],[p,q,r,t]=run.at(-1);
  quad(a,c,d,b,silver);quad(p,q,t,r,mirror);
}
function emblem(){
  const [u,t,a,b]=formPlinth,w=b-t,d=a-u;
  B(0,-d,.209,w,0,.393,c.graphite);
  B(.002,-d+.013,.388,w-.008,-.009,.405,c.black);
  for(let y of [-.468,-.171]){
    B(.146,y-.032,.404,w-.136,y+.032,.412,c.steel);
    B(.154,y-.017,.411,w-.162,y+.019,.419,c.led);
  }
  place(v(.156,-.352,.406),X,()=>{
    stroke([
      [.621,.832,.621,.967],[.378,.832,.357,.967],[.268,.824,.186,.965],
      [.223,.691,.131,.805],[.194,.62,.069,.621],[.207,.601,.044,.464],
      [.302,.689,.216,.555],[.407,.703,.339,.567],[.529,.67,.428,.545],
      [.636,.592,.496,.486],[.697,.479,.54,.397],[.704,.346,.542,.309],
      [.671,.223,.51,.221],[.587,.105,.436,.152],[.475,.035,.36,.127],
      [.352,.001,.285,.133],[.222,.017,.211,.155],[.093,.084,.153,.197],
      [.015,.164,.134,.249],
    ],1);
    // Rounded oblong with the diagonal extending to the inside arris.
    const pts=[];
    const cx=1.117,z=.476;
    for(let i=0;i<=24;i++){
      const a=tau*i/24,sign=t=>Math.sign(t)*Math.abs(t)**.788;
      pts.push([cx+.334*sign(Math.cos(a)),z+.473*sign(Math.sin(a)),
        cx+.189*sign(Math.cos(a)),z+.341*sign(Math.sin(a))]);
    }
    stroke(pts,3);
    stroke([[.862,.191,.981,.113],[.966,.391,1.078,.31],
      [1.139,.679,1.241,.607],[1.247,.852,1.353,.791]],4);
  });
  emitter(v(w*.51,-.543,.631),1.28,.62,0xffffef);
}
function flowering(x,t,k){
  const up=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let i=0;i<4;i++){
    const at=(j,r,z)=>v(x+r*up[j%4][0],t+r*up[j%4][1],z);
    quad(at(i,.238,.207),at(i+1,.238,.207),at(i+1,.318,.649),at(i,.318,.649),pot);
  }
  B(x-.325,t-.323,.612,x+.324,t+.324,.663,c.graphite);
  B(x-.309,t-.309,.653,x+.309,t+.309,.674,c.loam);
  // The central cane supports the compact blossom crown. The lower
  // vines run across the rim and the white clusters trail off the side.
  rodZ(x,t,.657,1.819,.023,vine,7,.012);
  const edge=new M(0xdbe0bc,.23),yellow=new M(0xa2bc4f,.217),
    centre=new M(0xd2b872,.25),dark=new M(0x315136,.25);
  function bloom(p,r,turn,colour){
    for(let i=0;i<5;i++){
      const a=tau*i/5+turn,d=v(Math.cos(a),Math.sin(a),.069);
      const b=p.add(d.scale(r)).add(Z.scale(r*.474));
      leaflet(p,b,Z.cross(d).scale(r*.425),Z.scale(r*.197),colour,colour===flower?flower:edge);
    }
    rodZ(p.x,p.y,p.z-.004,p.z+r*.29,r*.191,centre,5);
  }
  for(let j=0;j<10;j++){
    const a=tau*j/10+.937*k;
    const d=v(Math.cos(a),Math.sin(a)),up=Z.scale(.174);
    const p=v(x,t,1.123+.351*Math.cos(j*.827)**2);
    const q=v(x,t).add(d.scale(.136+.053*Math.sin(j))).add(Z.scale(1.718+.142*Math.sin(j*2.217)));
    rod(p,q,.014,vine,6,.008);
    for(let m=0;m<12;m++){
      const dir=tau*m/12+j*.645;
      const u=v(Math.cos(dir),Math.sin(dir));
      const mid=q.add(u.scale(.054)).sub(up.scale(.592+.529*Math.cos(m*4.771)));
      const tip=mid.add(u.scale(.106)).add(Z.scale(.078*Math.cos(m*3.47)));
      leaflet(mid,tip,Z.cross(u).scale(.053),Z.scale(.018),m%2?dark:vine,leaf);
      if(m%4===1){
        const centre=tip.add(Z.scale(.021));
        rod(mid,centre,.006,vine,4);
        bloom(centre,.059,dir,c.paper);
        if((j+m)%2)bloom(centre.add(u.scale(-.041)).add(Z.scale(.047)),.05,dir+.74,c.paper);
      }
    }
  }
  for(let i=0;i<156;i++){
    const theta=tau*(.61803399*i+.012*k);
    const d=v(Math.cos(theta),Math.sin(theta)),s=Z.cross(d);
    const crown=i>121;
    const p=crown?v(x,t,1.224+.643*Math.sin(i*1.87)**2):v(x,t,.775+.192*Math.sin(i*.617)**2);
    const u=crown?.169:.233+.141*Math.sin(i*1.423)**2;
    const a=p.add(d.scale(u*.379)),b=p.add(d.scale(u));
    const tip=b.add(d.scale(crown?.038:.144)).add(Z.scale((crown?.061:-.037)+.119*Math.sin(i*2.375)));
    const mat=crown?i%2?dark:vine:i%5===0?leaf:i%3?fresh:yellow;
    if(i%3===1)rod(p,b,.008,vine,4);
    leaflet(a,tip,s.scale(crown?.057:.101),Z.scale(.048),mat,mat===dark?vine:leaf);
    if(!crown&&i%8===0)bloom(b.add(Z.scale(.059)),.077,theta,k?c.paper:flower);
  }
  for(let i=0;i<9;i++){
    const q=i*2.398+k,a=v(Math.cos(q),Math.sin(q)),s=Z.cross(a);
    const p=v(x,t,.759).add(a.scale(.158)),end=p.add(a.scale(.271));
    rod(p,end,.008,vine,4);
    let q0=end;
    const n=i%4+3;
    for(let j=1;j<=n;j++){
      const z=.087+.014*Math.sin(j+i);
      const q1=q0.add(s.scale(.033*Math.cos(j))).sub(Z.scale(z));
      rod(q0,q1,.006,vine,4);
      leaflet(q0,q1.add(a.scale(.045)).add(s.scale(.094*(j%2?1:-1))),
        a.scale(.057),s.scale(.024),j%3?fresh:yellow,leaf);
      if(j%2===1&&i%3!==0)bloom(q1.add(a.scale(.028)),.049,j*1.71,c.paper);
      q0=q1;
    }
  }
}
function glazing(l,r,t,z,h,fixed){
  panel(l+.01,r-.008,t+.011,z+.086,h-.047,screen);
  for(let x of [l,r])B(x-.016,t-.017,z+.081,x+.016,t+.014,h-.033,c.bead);
  B(l-.012,t-.032,z-.003,r+.009,t+.034,z+.113,c.pearl);
  B(l-.013,t-.041,h-.081,r+.003,t+.047,h+.009,c.metal);
  if(!fixed&&t>1){
    const right=l>width*.5,u=right?l+.113:r-.113;
    rodZ(u,t-.093,.94,1.791,.021,chrome,9);
    for(let h of [1.012,1.724])rod(v(u,t-.113,h),v(u,t+.016,h),.019,c.bright,7);
    B(l+.168,t-.024,z+.953,r-.146,t-.003,z+1.002,c.cap);
    for(let i=0;i<7;i++)B(l+.178+i*.063,t-.026,z+.971,l+.206+i*.063,t-.021,z+.984,mark);
  }
  // A low continuous band of the cut diagonal logo runs across the
  // outer panes. Its distinction from the four sliding warning labels
  // and the pair of ring signs on the left is visible through the door.
  if(t>1)return;
  for(let i=0,n=Math.max(1,Math.round((r-l)/.081));i<n;i++){
    const x=div(i+.5,n,l,r);
    const p=v(x-.025,t-.019,1.481),q=p.add(v(.034,0,.061));
    beam(p,q,.009,.007,mark,Y);
    beam(q,q.add(v(.018,0,-.008)),.008,.006,mark,Y);
    beam(p,p.add(v(.018,0,-.007)),.009,.006,mark,Y);
  }
}
function threshold(){
  const w=width;
  for(let [x,r]of [[-.292,.015],[w-.014,w+.293]]){
    B(x,-.277,.195,r,.158,3.049,c.metal);
    B(x+.007,-.303,.219,r-.009,-.27,3.022,silver);
    B(x+.007,-.308,.571,r-.009,-.294,.593,chrome);
    B(x+.01,-.312,2.941,r-.015,-.3,2.994,chrome);
    B(x+.012,-.314,.638,x+.053,-.299,2.931,c.pearl);
  }
  B(-.133,-.567,2.997,w+.043,.277,3.035,c.soffit);
  B(-.116,-.296,2.943,w+.049,.277,2.999,c.soffit);
  B(-.039,-.245,.203,w+.047,.539,.238,c.pavement);
  B(.696,-.087,.238,w-.641,.392,.254,c.bead);
  frame(-.019,.793,.014,.222,2.968,.049,.098,c.pearl);
  frame(w-.745,w+.033,.023,.224,2.967,.051,.097,c.pearl);
  for(let [l,r]of [[.031,.748],[w-.704,w-.017]])glazing(l,r,.057,.229,2.941,true);
  for(let i=0;i<4;i++){
    const a=div(i,4,.787,w-.744),b=div(i+1,4,.787,w-.744);
    glazing(a,b,i===0||i===3?.067:.155,.249,2.674,i===0||i===3);
  }
  for(let i=0;i<4;i++){
    const x=div(i+.5,4,.787,w-.744),front=i===0||i===3?.067:.155;
    const rear=front-.018,k=i===0||i===3;
    const m=k?new M(0xe9c447,.27):new M(0xe0eaed,.241),ink=new M(0x252e36,.255);
    B(x-.197,rear-.012,1.173,x+.198,rear,1.222,m);
    B(x-.183,rear-.014,1.182,x+.185,rear-.009,1.212,k?m:c.slate);
    text(k?'CAUTION':'AUTOMATIC DOOR',x,rear-.018,1.198,.325,.023,k?ink:c.paper);
  }
  const ring=1.267;
  for(let i=0;i<2;i++){
    const x=ring+i*.169,t=.043;
    const p=j=>v(x+.071*Math.cos(j*tau/18),t,1.743+.071*Math.sin(j*tau/18));
    for(let j=0;j<18;j++)beam(p(j),p(j+1),.005,.006,c.paper,Y);
    beam(v(x-.061,t,1.742),v(x+.06,t,1.742),.006,.007,c.paper,Y);
    beam(v(x-(i?.025:.04),t-.001,1.781),v(x+(i?.026:.033),t-.001,1.778),.007,.008,c.paper,Y);
    beam(v(x-.038,t-.002,1.718),v(x+.023,t-.002,1.714),.006,.008,c.paper,Y);
  }
  for(let x of [.779,w-.748]){
    B(x-.059,-.094,.229,x+.054,.161,2.976,c.steel);
    B(x-.049,-.107,.244,x+.036,-.072,2.958,silver);
    B(x-.041,-.113,.311,x-.019,-.09,2.902,mirror);
    B(x-.018,-.111,.337,x+.029,-.091,2.914,c.bright);
  }
  for(let i=0;i<3;i++){
    const d=v(0,0,.041*i),p=v(w-.572,.032,.926).add(d),
      q=v(w-.399,.031,.956).add(d);
    beam(p,q,.009,.034,[c.sea,c.paper,c.amber][i],Y);
  }
  B(w-.56,.026,.871,w-.429,.048,.912,c.paper);
  text('50',w-.49,.017,.892,.086,.022,c.black);
  B(.774,-.052,2.669,w-.743,.349,2.997,c.metal);
  B(.782,-.079,2.863,w-.749,-.029,2.897,c.steel);
  B(2.432,-.112,2.784,2.604,-.054,2.842,c.black);
  B(2.448,-.117,2.793,2.464,-.101,2.812,c.red);
  // Reader, camera, wheelchair switch and mail panel.
  const x=w+.118;
  B(x-.094,-.337,1.163,x+.103,-.292,1.492,c.graphite);
  B(x-.085,-.349,1.176,x+.096,-.327,1.478,c.bead);
  B(x-.061,-.355,1.307,x+.064,-.338,1.424,c.black);
  B(x-.038,-.361,1.251,x+.045,-.347,1.279,c.graphite);
  for(let i=0;i<3;i++)B(x-.066,-.359,1.203+i*.012,x+.074,-.349,1.21+i*.012,c.edge);
  const u=w-.253;
  B(u-.098,.133,1.374,u+.098,.171,1.849,c.metal);
  B(u-.091,.124,1.398,u+.081,.141,1.824,c.cream);
  B(u-.077,.118,1.651,u+.068,.135,1.788,c.slate);
  for(let j=0;j<7;j++)B(u-.072,.119,1.438+.026*j,u+.043,.136,1.446+.026*j,c.grille);
  rod(v(u,.121,.978),v(u,.103,.978),.095,c.bead,11);
  rod(v(u,.104,.978),v(u,.091,.978),.065,c.sea,11);
  // Two layers of lobby glazing with actual floor depth between.
  B(.012,.181,.211,w-.02,6.231,.245,stone);
  B(.107,.163,2.946,w-.016,6.483,3.096,new M(0xffe7bc,.37929));
  for(let i=0;i<7;i++){
    const x=.316+i*.751;
    B(x,.264,.239,x+.016,6.157,.25,c.walk);
  }
  for(let i=0;i<8;i++){
    const d=.371+i*.817;
    B(.121,d,.242,w-.031,d+.013,.249,c.sill);
  }
  B(.97,.659,.243,4.243,2.661,.258,c.paver);
  B(.016,3.082,2.648,w-.019,3.216,2.961,c.sill);
  for(let i=0;i<4;i++)glazing(.091+i*1.231,1.309+i*1.231,3.095,.241,2.64,false);
  B(.007,6.123,.241,w+.054,6.401,3.044,new M(0xb9a585,.37923));
  for(let x of [0,w]){
    B(x-.085,.154,.242,x+.062,6.197,3.002,wall);
    B(x-.104,.259,.878,x+.086,2.978,.908,wood);
  }
  B(4.432,4.277,.227,4.987,5.655,2.665,wood);
  B(4.403,4.198,1.989,4.986,4.241,2.343,c.graphite);
  B(4.418,4.197,.741,4.979,4.241,1.011,c.cap);
  B(.117,4.453,.235,1.825,5.016,1.129,warm);
  B(.118,4.386,1.071,1.954,5.147,1.157,c.sill);
  B(1.067,4.719,1.149,1.104,4.796,1.456,c.metal);
  B(.807,4.703,1.247,1.396,4.764,1.625,c.graphite);
  B(1.351,6.096,1.088,3.442,6.139,2.463,stone);
  for(let i=0;i<16;i++){
    const x=1.391+.124*i,z=1.323+.114*Math.sin(i*1.36);
    B(x,6.082,z,x+.088,6.113,z+.659,fold[i%5]);
  }
  for(let x of [.462,1.763,3.15,4.422])for(let y of [.764,3.884]){
    B(x-.051,y-.216,2.921,x+.047,y+1.514,2.951,c.steel);
    B(x-.046,y-.167,2.916,x+.044,y+1.49,2.931,c.lamp);
  }
  // Ceiling strips run through the vestibule. Their luminous face is
  // below the ceiling, visible in the oblique photo of both sliders.
  for(let x of [.55,1.873,3.286,4.827]){
    B(x-.036,.417,2.889,x+.047,5.866,2.949,c.bead);
    B(x-.03,.432,2.885,x+.042,5.841,2.894,c.lamp);
  }
  for(let t of [.596,1.687]){
    B(.027,t-.047,.952,.149,t+.047,1.876,c.bright);
    for(let j=0;j<7;j++){
      const z=1.05+j*.103;
      B(.14,t-.036,z,.158,t+.037,z+.079,c.graphite);
    }
  }
  // Warm recessed side-wall coves read from McCaul after sunset.
  for(let x of [.077,5.072]){
    B(x,.411,.398,x+.074,5.822,2.787,wood);
    B(x-.014,.397,2.639,x+.092,5.903,2.684,c.lamp);
    for(let i=0;i<9;i++){
      const t=.462+i*.58;
      B(x-.018,t,.416,x+.088,t+.562,2.604,new M(0xcda877,.37925));
    }
  }
  // Warm glass-backed luminaires at the second threshold are visible
  // at eye level, under the head of the automatic operator.
  for(let [x,t]of [[.214,.64],[1.135,3.097],[2.517,3.224],[4.752,.639]]){
    B(x-.041,t,2.712,x+.068,t+1.306,2.833,c.steel);
    B(x-.034,t-.012,2.693,x+.064,t+1.273,2.741,c.lamp);
    B(x-.017,t+.113,2.802,x+.043,t+.138,2.966,c.bead);
  }
  for(let x of [.594,4.58])emitter(v(x,1.438,2.604),3.846,1.517,0xffdaa4);
  emitter(v(2.432,1.401,2.644),3.448,1.041,0xffe1a8);
  emitter(v(3.361,4.324,2.427),3.343,.938,0xffdaa2);
  for(let i=0;i<5;i++){
    const x=.476+1.05*i;
    rodZ(x,-.463,2.977,3.016,.087,c.metal,10);
    rodZ(x,-.465,2.97,2.982,.059,c.lamp,10);
    if(i===1||i===3)emitter(v(x,-.514,2.934),2.847,.87,0xffdfbd);
  }
}
export function entrance50(){
  group('FORM · 50 McCaul / sliding vestibule and metal sculpture');
  place(v(...formOrigin),v(...formAxis),()=>{
    place(v(20.548,28.602),Y,threshold);
    place(v(formPlinth[0],formPlinth[1]),Y,emblem);
    for(let [i,[x,t]]of formPots.entries())flowering(x,t,i);
  });
}
