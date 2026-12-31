// Bronze and pale travertine lobby in the owner's 33rd floor leasing
// brochure and manual. The stair at 20 Queen splits around the planted
// central pier. Only the two moving runs have stainless tread grooves.
import {
 v,M,B,tri,quad,span,group,pole,tube,plate,slab,strip,bay,brass,steel,concrete,
 aluminium,bronze,led,gasket,white,warm,nickel,type,between,near,TAU,emitter,
 teak,elm,rod,disk,sides,curtain,inset,ccw,stations,
} from './construction.js';
import {ring} from './navigation.js';
import {clip,shapePlate} from './south-decks.js';
import {escalator} from './eaton-floors.js';
import {
  perimeter,base,ca,sa,queenLocal as q,queenUV,cityStreet as z,landing as upper,
  opening as gate,rotorRadius,rotorCentres,approach,landingLine as stop,
  bands,stairPaths,headroom,officeFloor,lowSide,landingOutline,lobbyOuter,
  galleryStart,wingFloor,perimeterLow,lobbyColumns,
} from './cadillac-plan.js';
import {survey} from './south-survey.js';
const champagne=new M(0xc7b7a5,.429),marble=new M(0xc9b498,.0216),pale=new M(0xd9ccaf,.0216),
  jasper=new M(0xcdbaa0,.0214),oak=new M(0x996f4e,.0218),ash=new M(0xae8458,.0218),
  shadow=new M(0x494443,.373),rubber=new M(0x312f33,.393),steelLight=new M(0xb7b5b0,.497),
  paint=new M(0xedeadf,.354),slate=new M(0x635a57,.0214),frit=new M(0xc6d5d6,-7.913),
  guard=new M(0xbed2d2,-8.448),blue=new M(0x70919e,-8.183),
  belt=new M(0x8a8987,.458),lid=new M(0x9c9c95,.462),wood=new M(0xa47f60,.0218),
  trim=new M(0x6b706f,.481),edge=new M(0x433f3c,.357),rub=new M(0x262629,.334),
  grey=new M(0x817b78,.0215),grain=new M(0x8b7f75,.0214),terra=new M(0xe0d1b7,.0214),
  vein=new M(0x947d66,.0214),ice=new M(0x8cabb7,-7.858),silver=new M(0x9b9a9e,.493),
  blossom=new M(0xdca391,.352),green=new M(0x537043,.354),pine=new M(0x324e2f,.368),
  olive=new M(0x89a35a,.378),grass=new M(0x6f8849,.393),lamp=new M(0xffe5bd,1.554),
  copper=new M(0x885e39,.459),red=new M(0x9e2540,.371),charcoal=new M(0x282c2e,.491);
const P=(x,d,h)=>v(...q(x,d),h);
const frame=bay(q(0,0),q(1,0));
const at=(x,d,z,r,u,h,m)=>frame.box(x,d,z,r,u,h,m);
const patch=(x,b,r,t,h,m)=>frame.bed(x,r,b,t,h,m);
const insetLite=(x,d,a,b,m)=>pole(...q(x,d),a,b,.058,m,9);
function marked(a,b,z,h,key,facing){
  const f=bay(a,b),n=Math.max(1,Math.round(f.n/1.183));
  const color=facing?ice:blue;
  for(let j=0;j<n;j++){
    const x=f.n*j/n,u=f.n*(j+1)/n;
    f.front(x,u,.024,z,h,color);f.front(u,x,.036,z,h,frit);
    f.box(x-.034,-.058,z,x+.037,.181,h,steelLight);
    f.box(x-.024,-.063,z,x+.017,-.036,h,trim);
    f.box(x,.111,z,x+.059,.279,h,trim);
    for(const k of key){
      if(k<z||k>=h-.02)continue;
      f.box(x,-.054,k,u,.123,k+.064,belt);
      f.box(x,-.074,k+.044,u,-.04,k+.076,steelLight);
    }
  }
  f.box(f.n-.032,-.059,z,f.n+.028,.181,h,steelLight);
}
function slabMarble(x,y,a,b,r,foot=0){
  const p=q(x,y);
  pole(...p,a,b,r,pale,22);
  pole(...p,a,a+.109,r+.013,slate,22);
  if(foot>0){
    pole(...p,a+.105,a+foot,r+.017,silver,22);
    pole(...p,a+foot,a+foot+.041,r+.021,trim,22);
  }
  const n=Math.max(1,Math.round((b-a)/1.226));
  for(let j=1;j<n;j++){
    const z=a+(b-a)*j/n;
    if(z>a+foot)pole(...p,z,z+.014,r+.006,grain,22);
  }
  for(const a0 of [0,.5*Math.PI,Math.PI,1.5*Math.PI]){
    const t=(d,h)=>v(p[0]+Math.cos(a0+d)*(r+.004),p[1]+Math.sin(a0+d)*(r+.004),h);
    tube(t(0,a+foot),t(0,b),.008,vein,5);
    for(let k=0;k<6;k++){
      const h=a+foot+.268+k*.914;
      if(h>b-.37)break;
      tube(t(.573,h),t(.318,h+.343),.006,vein,4);
      tube(t(.318,h+.343),t(.191,h+.384),.005,vein,4);
    }
  }
}
function leaves(x,y,b,r,h,j){
  for(let k=0;k<21;k++){
    const t=j*.318+k*2.39996,u=(k+1)/22;
    const point=(a,d,H)=>P(x+r*(a*Math.cos(t)-d*Math.sin(t)),y+r*(a*Math.sin(t)+d*Math.cos(t)),b+h*H);
    const A=point(.064,-.034,0),C=point(.062,.041,0);
    const a=.342+.229*Math.sin(2.643*k);
    const left=point(.128+.407*u,-.113,.732-.27*u),right=point(.133+.423*u,.118,.747-.267*u);
    const tip=point(.294+.836*u,.132*Math.cos(k),.961-.502*u+a*.316);
    const rib=point(.103+.422*u,0,.831-.239*u);
    const paint=k%4===0?olive:k%3?grass:green;
    quad(A,C,right,left,pine);quad(C,A,left,right,paint);
    tri(left,rib,tip,paint);tri(rib,right,tip,pine);
    tri(tip,rib,left,pine);tri(tip,right,rib,green);
    tri(left,right,rib,green);tri(left,rib,right,paint);
  }
}
function publicGrade(){
  group('20 Queen W • James and Queen ground junction');
  // Queen sidewalk beyond Y -1427 is retained by the street team.
  // The inside portal mat spans that seam at .215 above their .139.
  const p=[[1472.15,-1427],[1513.041,-1427],[1513.041,-1423.985],[1508.82,-1423.985],
    [1508.82,-1382.997],[1472.15,-1382.997]];
  slab(p,-.053,z,marble,grey,grey);
  const south=clip(lobbyOuter,([,y])=>-1427-y);
  slab(south,.085,z,marble,slate,grey);
  // Join the two narrow sidelights of the projecting vestibule.
  const a=q(-gate,-1.618),b=q(gate,-1.618);
  const ramp=[a,b,q(gate,.022),q(-gate,.022)];
  shapePlate(ramp,[],k=>{
    const [u,d]=queenUV(...k);return v(...k,(k[1]>-1427?z:Math.max(.141,z+.0469*d))+.006);
  },steelLight);
  for(let i=0;i<24;i++){
    const y=-1426.435+i*1.813;
    B(1472.158,y,z+.001,1475.529,y+.014,z+.005,grain);
    if(i<6)B(1475.53,y,z+.001,1479.527,y+.015,z+.005,grain);
  }
  for(let j=0;j<2;j++)B(1473.057+j*1.331,-1426.993,z+.001,1473.075+j*1.331,-1383.003,z+.006,grain);
  // The entrance mat flares around the landing of the two escalators.
  const p1=[q(-3.593,.008),q(3.57,.008),q(4.673,2.94),q(4.679,3.872),q(-4.687,3.872),q(-4.682,2.993)];
  plate(p1,z+.013,shadow);
  for(let i=0;i<8;i++)patch(-3.441,.177+.468*i,3.445,.191+.468*i,z+.014,rubber);
  for(const sign of [-1,1]){
    for(let i=0;i<6;i++){
      const y=3.966+1.212*i;
      patch(sign===1?4.623:-7.99,y,sign===1?7.993:-4.623,y+.017,z+.011,grain);
    }
  }
}
function rotor(x,y){
  const [a,b]=q(x,y),r=rotorRadius;
  pole(a,b,z+.006,z+.039,r+.033,trim,42);
  pole(a,b,z+.039,z+.043,r-.049,slate,40);
  pole(a,b,z+.019,2.277,.061,silver,10);
  pole(a,b,2.259,2.387,r+.019,steelLight,42);
  pole(a,b,2.235,2.276,r-.019,edge,42);
  for(let i=0;i<3;i++){
    const angle=i*TAU/3+.297;
    const pt=(d,t,h)=>P(x+d*Math.cos(angle)-t*Math.sin(angle),y+d*Math.sin(angle)+t*Math.cos(angle),h);
    const e=pt(1.041,0,.31),h=pt(.065,0,.31);
    const f=bay([e.x,e.y],[h.x,h.y]);
    f.front(0,f.n,0,z+.11,2.206,guard);
    f.front(f.n,0,.012,z+.11,2.206,glass);
    f.box(-.017,-.029,z+.057,.024,.042,2.232,nickel);
    f.box(0,-.038,z+.061,f.n,.041,z+.159,steelLight);
    f.box(0,-.041,2.151,f.n,.038,2.24,steelLight);
    f.box(.109,-.104,z+.899,f.n-.116,-.051,z+.942,nickel);
  }
  for(const s of [0,Math.PI]){
    let a;
    for(let i=0;i<=11;i++){
      const t=s-.812+1.624*i/11,b=q(x+r*Math.cos(t),y+r*Math.sin(t));
      if(a){
        curtain(a,b,z+.041,2.297,frit);curtain(b,a,z+.041,2.297,guard);
        tube(v(...a,z+.179),v(...b,z+.179),.017,nickel,5);
        tube(v(...a,2.219),v(...b,2.219),.023,steelLight,6);
      }
      if(i%11===0)pole(...b,z+.021,2.267,.039,steelLight,8);
      a=b;
    }
  }
}
const glass=new M(0x9bb5b8,-8.327);
function front(){
  group('20 Queen W • two revolving drums, side doors and perforated clerestory');
  for(const p of rotorCentres)rotor(...p);
  pole(...q(0,-.223),z,1.962,.172,steelLight,15);
  pole(...q(0,-.221),1.955,2.058,.166,champagne,15);
  // Fixed side panels are opened against the outer jambs so the
  // accessible route stays clear beside both revolving drums.
  for(const d of [-1,1]){
    const t=d*3.656;
    at(t-.083,-.107,z-.047,t+.084,.207,8.397,trim);
    const f=bay(q(t,.038),q(t-d*.051,1.184));
    f.front(.003,f.n,.012,z+.178,2.571,frit);f.front(f.n,0,.019,z+.18,2.572,guard);
    f.box(-.002,-.047,z+.028,.063,.051,2.661,nickel);
    f.box(f.n-.069,-.05,z+.024,f.n,.057,2.645,silver);
    f.box(0,-.041,z+.027,f.n,.049,z+.17,nickel);
    f.box(0,-.041,2.534,f.n,.038,2.648,silver);
    f.box(.132,-.08,z+.913,f.n-.091,.101,z+.963,silver);
    at(d*2.533-.068,-.139,z,d*2.533+.071,.148,2.814,silver);
    at(d*2.533-.051,-.153,.83,d*2.533+.054,-.128,1.162,steel);
  }
  at(-gate,-.129,2.645,gate,.22,3.716,lid);
  at(-gate,-.106,3.668,gate,.283,3.774,steelLight);
  frame.front(-gate,gate,.023,3.685,headroom,glass);
  frame.front(gate,-gate,.044,3.685,headroom,ice);
  for(let i=0;i<19;i++){
    const x=-gate+.123+i*(2*gate-.246)/18;
    at(x-.048,-.122,3.691,x+.051,.162,headroom,steelLight);
    at(x-.02,-.129,3.716,x+.019,.216,headroom-.018,paint);
    if(i%3===1){
      for(let j=0;j<30;j++){
        const y=3.873+j*.143;
        at(x-.216,.178,y,x+.203,.212,y+.021,silver);
      }
    }
  }
  const cover=survey[142448].slice(0,4);
  slab(cover,8.157,headroom,panel,trim,paint);
  // Measured offset of the two bronze goalposts under the thin roof.
  for(const d of [-1,1])at(d*3.844-.115,-.547,z-.099,d*3.844+.104,.181,8.191,steel);
  marked(lowSide[0],lowSide[1],.536,8.247,[1.416,3.297,5.251,7.184],false);
  marked(lowSide[4],lowSide[5],.528,8.297,[1.38,3.292,5.225,7.194],true);
  for(const [a,b]of [[0,1],[1,2],[3,4],[4,5]]){
    strip([lowSide[a],lowSide[b]],.121,-.13,.043,.628,slate);
    strip([lowSide[a],lowSide[b]],.163,-.037,8.134,8.443,steelLight);
    if(b!==1&&a!==4)marked(lowSide[a],lowSide[b],.619,8.203,[3.07,6.854],true);
  }
}
const panel=new M(0xccc9c2,.0217);
function stair(){
  group('20 Queen W • split marble stair and flanking escalators');
  const flight=i=>{
    const [l,r,n,style]=bands[i];
    const [a,b,w]=stairPaths[i];
    if(style!=='flight'){
      escalator(a,b,w,n,z,upper);
      for(const x of [l,r]){
        const turn=(i,R)=>P(x,approach-.181-R*Math.sin(i*TAU/36),z+.638+R*Math.cos(i*TAU/36));
        for(let j=0;j<18;j++){
          const p=turn(j,.366),t=turn(j+1,.366),A=turn(j,.308),C=turn(j+1,.308);
          tube(p,t,.044,rubber,8);
          tube(A,C,.026,steelLight,7);
          quad(A,C,t,p,nickel);quad(A,p,t,C,nickel);
        }
        at(x-.051,approach-.278,z+.094,x+.047,approach+.003,z+.283,trim);
      }
      return;
    }
    const run=(stop-approach)/n,rise=(upper-z)/n;
    for(let k=1;k<=n;k++){
      const h=z+k*rise,d=approach+(k-1)*run;
      at(l,d,h-rise-.039,r,d+run+(k===n?.007:0),h,k%5===2?marble:jasper);
      patch(l+.021,d+.042,r-.025,d+run-.012,h+.003,k%3===0?marble:terra);
      at(l,d-.013,h-.031,r,d+.036,h+.005,champagne);
      const x=l+.42+(k%3)*.221;
      patch(x,d+.042,x+.009,d+run-.007,h+.006,grain);
      if(k%3===1)tube(P(x+.181,d+.086,h+.005),P(x+.304,d+run-.053,h+.005),.005,vein,4);
    }
    for(const x of [l+.033,r-.032]){
      for(let k=0;k<7;k++){
        const d=approach+(stop-approach)*k/6;
        const h=z+(upper-z)*k/6;
        pole(...q(x,d),h-.094,h+.968,.026,nickel,8);
        pole(...q(x,d),h-.061,h+.088,.073,silver,11);
      }
      const pts=[[approach-.325,z+.955],[approach,z+.954],[stop,upper+.958],[stop+.332,upper+.961]];
      for(let k=1;k<pts.length;k++)tube(P(x,...pts[k-1]),P(x,...pts[k]),.032,silver,9);
      for(const d of [approach-.325,stop+.332]){
        const h=d<approach?z:upper;
        tube(P(x,d,h+.956),P(x,d,h+.664),.033,nickel,8);
      }
    }
    strip([a,b],w*.5,-w*.5,[z-.387,upper-.387],[z-.116,upper-.116],pale,slate,shadow);
  };
  for(let i=0;i<4;i++)flight(i);
  for(const sign of [-1,1]){
    const x=sign*1.661;
    const f=bay(q(x,approach),q(x,stop));
    for(let j=0;j<21;j++){
      const d=j*f.n/21,h=z+(upper-z)*j/21;
      f.box(d,.747,h-.071,d+f.n/21,.872,h+.21,marble);
    }
  }
  const a=q(0,approach+.143),b=q(0,stop);
  strip([a,b],.818,-.818,z-.079,[z+.743,upper+1.057],slate,slate,edge);
  strip([a,b],.849,-.849,[z+.717,upper+1.046],[z+.789,upper+1.112],grey,grey,edge);
  strip([a,b],.723,-.723,[z+.779,upper+1.102],[z+.814,upper+1.133],rubber,edge,edge);
  for(const s of [-1,1]){
    for(let i=0;i<37;i++){
      const d=approach+.242+(stop-approach-.486)*i/36;
      const h=z+.788+(upper-z+.332)*(d-approach)/(stop-approach);
      if(Math.abs(d-8.243)>.744){
        leaves((.326+.064*Math.sin(i))*s,d,h,.384,.477+.138*Math.sin(i),i*3+s);
        leaves((.133+.021*Math.sin(i))*s,d+.075,h-.027,.276,.361+.117*Math.cos(i*11.1),i*7+s);
        if(i%3===0)leaves(.512*s,d-.03,h-.043,.224,.587+.136*Math.sin(i*4.5),i*11+s);
      }
      if(i%4===0){
        const x=.824*s;
        tube(P(x,d,z+.143),P(x,d,h-.067),.008,grain,5);
      }
    }
  }
  for(const [x,y,r]of lobbyColumns){
    const shaft=1.931+(y-8)*.317;
    slabMarble(x,y,z-.051,9.584,r,shaft);
    // Brushed metal sleeve starts at planter height on the central pier.
    const b=x===0?z+2.049:z+.684;
    pole(...q(x,y),b,b+1.108,r+.026,steelLight,26);
    pole(...q(x,y),b-.022,b+.019,r+.033,trim,26);
    pole(...q(x,y),b+1.083,b+1.147,r+.041,belt,26);
    for(let j=0;j<8;j++){
      const a=TAU*j/8;
      const P0=t=>P(x+Math.cos(a)*(r+.025),y+Math.sin(a)*(r+.025),t);
      tube(P0(b),P0(b+1.102),.005,trim,5);
    }
  }
  for(const d of [-1,1]){
    strip([q(d*4.594,approach+.227),q(d*4.594,stop)],.103,-.103,z-.03,[z+.187,upper+.047],marble,marble,edge);
  }
}
function controlGarden(){
  // The long polished stone edge, dark soil, raised stainless rail
  // and two layers of planting are visible together in cf3310-50.
  const granite=new M(0x3e3d41,.429),rice=new M(0x878687,.399);
  const l=2.724,r=8.372,t=18.255,b=17.873;
  at(l,b,upper,r,t,upper+.642,granite);
  at(l-.027,b-.019,upper+.607,r+.019,t,upper+.663,edge);
  at(l+.041,b+.019,upper+.655,r-.038,t-.012,upper+.685,rubber);
  const railAt=upper+.778;
  tube(P(l,b+.021,railAt),P(r,b+.021,railAt),.023,steelLight,10);
  for(let i=0;i<5;i++){
    const x=l+(r-l)*i/4;
    at(x-.006,b-.012,upper+.011,x+.003,b+.151,upper+.643,rice);
    tube(P(x,b+.021,upper+.649),P(x,b+.021,railAt),.012,nickel,6);
  }
  for(let i=0;i<47;i++){
    const x=l+.107+(r-l-.22)*i/46,y=b+.191+.036*Math.sin(i*2.39);
    const base=upper+.678,h=.173+.133*Math.cos(i*.62)**2;
    leaves(x,y,base,.166,h+.023,i);
    if(i<18)leaves(x,y,base,.275,h*1.894,63+i);
    if(i%6===1){
      const p=P(x,y,base+h+.089);
      tube(P(x+.026,y+.025,base),p,.008,green,4);
      for(let k=0;k<7;k++){
        const f=t=>P(x+.067*Math.cos(t*TAU/7),y+.053*Math.sin(t*TAU/7),base+h+.121);
        tri(p,f(k),f(k+1),paint);tri(p,f(k+1),f(k),white);
      }
      tube(p,P(x+.016,y,base+h+.137),.011,pale,6);
    }
  }
  for(const [x,y,h,r]of [[3.377,18.043,2.407,.61],[3.638,18.109,1.989,.377]]){
    tube(P(x+.116,y,upper+.665),P(x,y,upper+h),.027,teak,8);
    for(let i=0;i<39;i++){
      const a=i*2.399963,c=Math.cos(a),s=Math.sin(a);
      const t=(i+.5)/39;
      const p=(u,d,v)=>P(x+c*u*r-s*d,y+s*u*.163+c*d,upper+h+v);
      const A=p(0,0,-.343*t),B=p(.48,.022,.315-.407*t),C=p(.48,-.021,.315-.407*t),D=p(.935*t+.125,0,.714-1.68*t);
      tri(A,B,C,green);tri(A,C,B,pine);tri(B,D,C,i%4===1?pine:olive);tri(B,C,D,grass);
    }
  }
}
function landingCurve(){
  // Side of the upper gallery over the east planter. Terminate the
  // projecting trim clear of the right-hand escalator.
  const r=1.464,c=7.312,d=13.391,pts=[q(4.647,d-r)];
  for(let i=0;i<=16;i++){
    const a=(i/16-1)*Math.PI/2;
    pts.push(q(c+r*Math.cos(a),d+r*Math.sin(a)));
  }
  strip(pts,.236,-.087,upper-.443,upper+.048,marble,pale,wall);
  strip(pts,.122,-.098,upper+.041,upper+.11,steelLight);
  strip(pts,.053,-.034,upper+.11,upper+1.1,guard);
  strip(pts,.042,-.052,upper+1.097,upper+1.148,silver);
  for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i];
    if(i===0||i%4===1){
      pole(x,y,upper+.088,upper+1.117,.021,nickel,7);
      pole(x,y,upper-.438,upper-.347,.051,lamp,8);
    }
  }
  for(let j=0;j<17;j++){
    const u=4.934+j*.189;
    leaves(u,12.447,upper+.511,.194,.494+.351*Math.sin(j)**2,j+27);
  }
}
function top(){
  group('Cadillac Fairview Tower • eastward level three pedestrian link');
  // Split at the first north/south movement joint before grading east.
  const west=clip(landingOutline,p=>galleryStart-p[0]);
  const east=clip(landingOutline,p=>p[0]-galleryStart);
  const h=([x,y],d=0)=>v(x,y,wingFloor(x)+d);
  for(const floor of [west,east]){
    shapePlate(floor,[],p=>h(p),pale);
    shapePlate(floor,[],p=>h(p,-.368),paint,true);
  }
  sides(ccw(landingOutline),(a,b)=>quad(h(a,-.368),h(b,-.368),h(b),h(a),wall));
  for(const [i,j]of [[1,2],[2,3],[3,4],[5,6],[6,7],[8,0]]){
    const a=landingOutline[i],b=landingOutline[j],n=Math.ceil(near(a,b)/1.327);
    for(let k=0;k<n;k++){
      const p=between(a,b,k/n),r=between(a,b,(k+1)/n);
      const l=h(p,.067),u=h(r,.067),q=h(r,1.104),t=h(p,1.104);
      quad(l,u,q,t,guard);quad(t,q,u,l,frit);
      tube(t,q,.032,steelLight,8);
      tube(l,t,.021,nickel,6);tube(h(p),h(r),.049,silver,7);
      tube(h(p,.144),h(r,.144),.011,silver,6);
    }
  }
  for(let j=1;j<13;j++){
    const x=galleryStart+j*1.014;
    B(x,-1424.093,wingFloor(x)+.001,x+.011,-1418.652,wingFloor(x)+.006,grain);
  }
  for(let i=0;i<11;i++){
    const x=galleryStart+i*1.197;
    B(x,-1425.557,9.297,x+.051,-1417.83,9.517,edge);
    B(x+.051,-1425.037,9.351,x+1.191,-1417.963,9.58,i%3?ash:wood);
    B(x+.011,-1422.593,9.267,x+.049,-1420.277,9.324,lamp);
  }
  // Continue the slat ceiling and reveal wall to the mall access,
  // sealing the service chase seen beside the glass balustrade.
  for(let i=0;i<9;i++){
    const x=1499.624+i*1.017;
    B(x,-1424.261,wingFloor(x)-.143,x+.036,-1424.092,9.312,lid);
    if(i===8)continue;
    const z=wingFloor(x);
    B(x+.036,-1424.291,z-.162,x+1.019,-1424.249,9.323,i%4===1?marble:terra);
    B(x+.068,-1424.226,z+.195,x+.991,-1424.168,z+.236,silver);
    B(x+.068,-1424.226,z+2.988,x+.993,-1424.157,z+3.064,nickel);
    B(x+.19,-1424.196,z+2.959,x+.899,-1424.131,z+2.989,lamp);
  }
  // Glazed access control bank. The doors and planter face the bridge,
  // without routing visitors through the private office core.
  for(const [l,r] of [[-6.16,-2.49],[-2.49,4.417],[4.417,8.408]]){
    at(l,18.388,z-.23,r,18.566,9.517,marble);
    if(l===-2.49){
      for(let j=0;j<4;j++){
        const a=l+.163+j*1.631,b=a+1.583;
        frame.front(a,b,18.272,upper,upper+3.378,blue);
        at(a,18.197,upper,a+.061,18.313,upper+3.38,silver);
        at(a+.057,18.218,upper+.034,b,18.318,upper+.201,steel);
        at(a+.049,18.212,upper+2.284,b,18.308,upper+2.658,silver);
        at(a+.796,18.198,upper+.093,a+.862,18.309,upper+2.279,silver);
        at(a+.684,18.113,upper+.781,a+.731,18.256,upper+1.343,nickel);
      }
    }else{
      // cf3310-50. Single honed panels on either side of the bank;
      // only shallow horizontal reveals cross this side of the hall.
      const cream=new M(0xdbc4a0,.379),grain=new M(0xb89e7c,.374),chalk=new M(0xe5d1b2,.358);
      at(l,18.299,upper,r,18.401,9.487,cream);
      for(const t of [upper+1.534,upper+3.366]){
        at(l,18.289,t,r,18.314,t+.011,grain);
        at(l,18.287,t+.012,r,18.319,t+.017,chalk);
      }
      for(let i=0;i<78;i++){
        const x=l+.131+(i*23%73)/73*(r-l-.257);
        const h=upper+.278+4.721*(i*11%79)/79;
        const m=i%3===0?grain:chalk;
        const a=P(x,18.296,h),b=P(x+.017,18.296,h+.023),c=P(x+.027,18.296,h+.023),d=P(x+.057,18.296,h+.061);
        tube(a,b,.003,m,4);tube(b,c,.004,m,4);tube(c,d,.0025,m,4);
      }
    }
  }
  span(q(4.42,18.239),q(8.371,18.239),w=>{
    type('CADILLAC FAIRVIEW TOWER',w*.513,-.02,upper+2.668,3.323,.169,bronze,0,.037);
    type('A CF PROPERTY',w*.832,-.017,upper+2.466,.83,.077,rub,1,.034);
    type('HOME OF TEAM CANADA',w*.723,-.017,upper+2.246,1.667,.095,bronze,1,.036);
    const c=w*.451,h=upper+2.249;
    const crest=(i,k,d)=>v(c+k*.152*Math.cos(TAU*i/20),d,h+k*.203*Math.sin(TAU*i/20));
    for(let i=0;i<20;i++){
      quad(crest(i,1,-.023),crest(i+1,1,-.023),crest(i+1,.928,-.023),crest(i,.928,-.023),red);
      tri(v(c,-.023,h),crest(i,.928,-.023),crest(i+1,.928,-.023),white);
    }
    const leaf=[[0,.145],[.027,.112],[.044,.123],[.038,.067],[.081,.096],[.084,.066],[.109,.058],[.073,.025],[.091,.008],[.011,.018],[.012,-.033]];
    for(const s of [-1,1])for(let i=1;i<leaf.length;i++){
      const f=j=>v(c+s*leaf[j][0],-.034,h+leaf[j][1]);
      tri(v(c,-.034,h+.045),f(s>0?i:i-1),f(s>0?i-1:i),red);
    }
    for(let j=0;j<5;j++){
      const f=u=>v(c+.038*(j-2)+.033*Math.cos(TAU*u/10),-.036,h-.067-(j%2)*.033+.033*Math.sin(TAU*u/10));
      for(let u=0;u<10;u++)tube(f(u),f(u+1),.0032,steel,4);
    }
  });
  controlGarden();landingCurve();
  at(-6.393,15.512,upper,-5.283,18.131,upper+.721,slate);
  for(let k=0;k<5;k++)leaves(-5.836,15.807+.461*k,upper+.719,.437,.641,k+23);
  at(4.79,10.954,z,8.52,12.522,upper+.529,slate);
  for(let j=0;j<8;j++)leaves(4.943+j*.481,11.931,upper+.508,.518,1.177+.441*Math.sin(j),j+3);
  at(-4.921,11.852,8.884,9.049,18.574,9.668,oak);
  for(let x=-4.437;x<8.79;x+=1.114){
    at(x,11.901,8.849,x+.019,18.49,8.913,edge);
    for(const y of [13.098,15.147,17.619])at(x-.077,y-.172,8.819,x+.037,y+.176,8.891,lamp);
  }
  for(const [x,d]of [[0,3.47],[2.31,9.113],[-1.661,16.337],[6.628,16.139]])
    emitter(P(x,d,8.243),8.671,6.65,0xffe9ce,4);
}
const wall=new M(0xd3cbc2,.382);
function cover(){
  // West and south glass project beyond the splayed shaft above the office.
  const e=ccw(lobbyOuter);
  const holes=[];
  slab(e,8.229,8.448,grey,panel,wood);
  sides(e,(a,b)=>{
    const [x,y]=queenUV(...a),[m,n]=queenUV(...b);
    if(y<.012&&n<.012&&Math.abs(x)<=gate+.1&&Math.abs(m)<=gate+.1)return;
    const d=near(a,b);
    if(d<.155)return;
    const f=bay(a,b),count=Math.max(1,Math.round(d/1.251));
    for(let j=0;j<count;j++){
      const l=d*j/count,u=d*(j+1)/count;
      f.box(l+.015,-.027,7.971,u,.357,8.462,steelLight);
      f.box(l,-.041,7.97,l+.024,.092,8.468,trim);
      if(j%2===1){
        const p=f.p((l+u)/2,.435,8.122);
        pole(p.x,p.y,8.047,8.246,.068,lamp,9);
      }
    }
  });
  // The ceiling floats below the beam zone. Leave the upper crossing
  // open where the stairs crest, with staggered timber boards.
  for(let i=-11;i<12;i++){
    const x=i*.692;
    const low=Math.max(.226,Math.abs(x)-3.151);
    if(low>=11.777)continue;
    at(x-.334,low,8.159,x+.331,11.791,8.25,i%4===1?ash:wood);
    if(i%3)continue;
    for(let j=0;j<6;j++){
      const d=low+.263+(11.36-low)*j/6;
      at(x-.052,d,8.124,x+.056,d+.235,8.174,lamp);
    }
  }
}
export function cadillacLobby(){
  publicGrade();front();cover();stair();top();
}

