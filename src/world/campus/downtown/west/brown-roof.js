// The roof above the row is largely membrane, behind four cross gables.
// Each cap reaches the shared high point with the front pitch along its
// own raking valley line. Do not put a flat block through the attic.
import {M,X,Y,Z,B,v,div,tau,pi,rod,rodZ,beam,quad,tri,panel,frame,place,group,mix,span} from './craft.js';
import {wall,pane,stone,ochre,buff,gun,chalk,linen,auburn,teak,lead,iron,
  rain,pitch,sky,glass,clear,bone,brick,rose,dark,fire,coal,green,grey,
  red,wood,plum,ink,dusk,warm,honey,neutral,light,steel,slate,aluminum} from './brown-joinery.js';
import {brownOrigin,brownAxis,gableU,endU,oriels,rearT} from './brown-plan.js';

const rubber=new M(0x565052,.0213),membrane=new M(0x72696a,.0213),
  greyRoof=new M(0x726d6b,.0213),silver=new M(0xb8b4ac,.421),
  tar=new M(0x3c3c41,.0213),tin=new M(0x827878,.416),
  teal=new M(0x406350,.0218),leaf=new M(0x4a715d,.0218),
  russet=new M(0x74342d,.0218),wine=new M(0x843f32,.0218),
  navy=new M(0x333a4d,.0218),blue=new M(0x424a5d,.0218),
  honeyWood=new M(0x9f5c36,.0218),walnut=new M(0x613a28,.0218),
  pine=new M(0x825339,.0218),cream=new M(0xdfcfb4,.0218),
  raised=new M(0x99908a,.0213),brown=new M(0x704133,.0215),
  kiln=new M(0x884933,.0215),pewter=new M(0x74736e,.468),
  lime=new M(0x9a907e,.0212),screen=new M(0x4c5454,-7.41);
const finish=[
  [[honeyWood,pine], [honeyWood,pine]],
  [[teal,leaf],[russet,wine]],
  [[navy,blue],[ink,coal]],
  [[ink,lead],[ink,lead]],
];
const eave=8.378,ridge=11.639,next=2.671,edge=.258;
const roofs=[
  [.381,2.701,5.013,-.214,.038],
  [7.014,10.926,14.839,-.821,-.411],
  [17.104,21.046,24.944,-.787,-.39],
  [27.157,29.288,31.184,-.221,.021],
];
// The central two attic openings straddle the party line. Window
// backs stop before the upper portion of the sloping roof.
const attic=[
  [[1.903,3.393,8.499,9.741,walnut,[0,.501,1],.014]],
  [[9.491,10.872,8.792,10.089,green,[0,.479,1],.021],[10.949,12.389,8.788,10.075,red,[0,.838,1],.536]],
  [[19.537,20.998,8.786,10.088,cream,[0,.504,1],.529],[21.114,22.56,8.79,10.102,ink,[0,1],.549]],
  [[28.546,29.967,8.538,9.735,ink,[0,1],.021]],
];
function shingle(a,r,y,z,h,m){
  const d=(r-a)*.172;
  quad(v(a,y,z+d),v(r,y,z+d),v(r,y,h),v(a,y,h),m);
  quad(v(a,y,z+d),v(a+d,y-.006,z),v(r-d,y-.005,z),v(r,y,z+d),m);
  quad(v(a+d,y-.006,z),v(a+d,y+.02,z),v(r-d,y+.02,z),v(r-d,y-.005,z),m);
}
function atticWindow(a,r,d,z,h,m,bars,sash,k){
  const glassMat=k===3?sky:k===1?glass:screen;
  B(a-.021,d+.533,z-.082,r+.021,d+.626,h+.108,k===0?honey:dusk);
  for(let x of [a,r-.031])B(x,d-.021,z,x+.031,d+.584,h,m);
  B(a-.021,d+.012,h-.031,r+.014,d+.584,h+.056,m);
  B(a-.036,d+.014,z-.046,r+.037,d+.589,z+.044,m);
  frame(a-.009,r+.009,d-.018,z,h,.083,.157,m);
  for(let j=0;j<bars.length-1;j++){
    const l=div(bars[j],1,a+.044,r-.03),u=div(bars[j+1],1,a+.02,r-.04);
    frame(l,u,d+.069,z+.061,h-.046,.033,.091,m);
    panel(l+.022,u-.021,d+.11,z+.072,h-.071,glassMat);
    if(sash>.15){
      const at=div(sash,1,z,h);
      B(l+.019,d+.024,at-.026,u-.016,d+.115,at+.031,m);
    }
    if(k!==1||j){
      const end=k===2?z+.582:z+.12;
      B(l+.057,d+.272,end,u-.052,d+.346,h-.043,k===2?linen:grey);
      for(let i=0;i<8;i++){
        const at=div(i,8,end,h-.045);
        B(l+.051,d+.241,at,u-.04,d+.279,at+.022,stone);
      }
    }
  }
  B(a-.072,d-.136,z-.082,r+.078,d+.056,z+.018,m);
  B(a-.069,d-.156,z-.039,r+.08,d-.119,z+.013,k===2?chalk:rain);
  B(a-.118,d-.186,h-.011,r+.12,d+.079,h+.054,m);
  B(a-.141,d-.21,h+.04,r+.139,d+.049,h+.106,lead);
}
function bracket(x,y,z,w,m){
  B(x-w*.42,y+.046,z-.389,x+w*.42,y+.128,z+.036,m);
  B(x-w*.5,y-.329,z-.093,x+w*.5,y+.101,z+.016,m);
  for(let j=0;j<6;j++){
    const a=div(j,6),b=div(j+1,6);
    const d=.284*(1-Math.sqrt(Math.max(0,1-a*a)));
    B(x-w*.358,y-.293+d,z-.106-.258*b,x+w*.358,y+.074,z-.103-.258*a,m);
  }
}
function tympanum(i){
  const [l,m,r,f,d]=roofs[i],pair=i===1||i===2;
  const [L,M,R,t]=oriels[i],base=pair?8.342:8.279;
  const windows=attic[i];
  // Fill a trapezoid in horizontal bands on each side of the light.
  // Keeping openings out of the wall prevents shingle bleed-through.
  const upper=ridge-.113,H=upper-base;
  const limits=z=>[div((z-base)/H,1,L,m),div((z-base)/H,1,R,m)];
  const cols=finish[i],tone=(x,k)=>cols[x<m?0:1][k%2];
  const woodAt=x=>tone(x,0);
  for(let sign of [0,1]){
    let [a,b]=sign?[m,R]:[L,m];
    B(a,d+.02,8.117,b,t+.15,base+.033,woodAt((a+b)*.5));
  }
  const z0=windows[0][2],z1=windows[0][3];
  const cuts=[base,z0,z1,upper];
  for(let j=0;j<3;j++){
    const a=cuts[j],b=cuts[j+1],[L0,R0]=limits(a),[L1,R1]=limits(b);
    const low=windows[0][0],high=windows.at(-1)[1];
    if(j===1){
      quad(v(L0,d,a),v(low,d,a),v(low,d,b),v(L1,d,b),woodAt(L0));
      quad(v(high,d,a),v(R0,d,a),v(R1,d,b),v(high,d,b),woodAt(R1));
      if(pair)B(windows[0][1]-.006,d-.017,a-.022,windows[1][0]+.007,d+.236,b+.071,woodAt(m));
    }else for(let k of [0,1]){
      const x=k?R0:L0,u=k?R1:L1,w=woodAt(x);
      const A=v(k?m:x,d,a),B=v(k?x:m,d,a),C=v(k?u:m,d,b),D=v(k?m:u,d,b);
      if(j===0)quad(A,B,C,D,w);else tri(A,B,D,w);
    }
  }
  // Fish-scale shingles remain prominent at 37 and 35. A broad dark
  // strip under the newer 29 dormer is retained as vertical boarding.
  for(let j=0;j<23;j++){
    const z=div(j,23,base,upper),h=div(j+1,23,base,upper);
    const [left,right]=limits(h);
    const step=.171;
    for(let n=-24;n<=24;n++){
      const a=m+(n-(j%2)*.5)*step,b=a+step;
      const x=Math.max(a,left+.013),r=Math.min(b,right-.013);
      if(r-x<.049)continue;
      if(h>z0-.044&&z<z1+.104&&x<windows.at(-1)[1]+.025&&r>windows[0][0]-.025)continue;
      shingle(x+.002,r-.002,d-.044+(j%2)*.009,z+.003,h-.002,tone((x+r)*.5,Math.abs(n%3+j)));
    }
  }
  for(let [a,b,z,h,col,bars,sash]of windows)atticWindow(a,b,d,z,h,col,bars,sash,i);
  if(pair){
    for(let [x,u,paint]of [[L,M,cols[0][0]],[M,R,cols[1][0]]]){
      B(x,t-.352,8.013,u,t+.044,8.22,paint);
      B(x-.029,d-.082,8.197,u+.018,t+.063,8.348,paint);
      B(x-.048,d-.123,8.311,u+.057,d+.083,8.379,paint);
      B(x-.013,d-.063,8.394,u+.022,d+.043,8.45,paint);
      for(let j=0;j<4;j++)bracket(div(j+.5,4,x,u),t-.165,8.068,.155,i===2&&x<M?cream:paint);
    }
    if(i===2)for(let j=0;j<3;j++){
      const x=21.411+j*.362;
      B(x,d-.108,8.933,x+.013,d-.089,9.287,iron);
    }
    if(i===2)B(21.27,d-.116,9.267,22.49,d-.068,9.301,iron);
  }else{
    B(L+.033,d-.112,8.263,R-.046,t+.063,8.349,woodAt(m));
  }
}
function roofJoin(x,v0,v1,mat){
  const p=x=>v(x,v0,eave),q=x=>v(x,v1,ridge);
  const [l,r]=x;
  if(r-l<.014)return;
  quad(p(l),p(r),q(r),q(l),mat);
  quad(p(r),p(l),p(l).sub(Z.scale(.167)),p(r).sub(Z.scale(.167)),rain);
  B(l,v0-.041,eave-.192,r,v0+.073,eave-.093,lead);
  B(l,v0+.011,eave-.166,r,.886,eave-.103,slate);
  for(let i=1;i<15;i++){
    const a=mix(p(l),q(l),i/15),b=mix(p(r),q(r),i/15);
    beam(a,b,.014,.013,i%4?tar:lead,Z);
  }
}
function gable(i){
  const [l,m,r,t,d]=roofs[i];
  const A=v(l,t,eave),P=v(m,t,ridge),B0=v(r,t,eave),
    C=v(m,next,ridge),L=v(l,edge,eave),R=v(r,edge,eave),
    left=v(l,next,ridge),right=v(r,next,ridge);
  const roof=i===3?tar:pitch;
  quad(A,P,C,L,roof);quad(P,B0,R,C,roof);
  tri(L,C,left,pitch);tri(C,R,right,pitch);
  for(let [p,q,m0]of [[A,P,finish[i][0][0]],[P,B0,finish[i][1][0]]]){
    const y=Y.scale(.017);
    beam(p,q,.166,.14,m0,Y);
    beam(p.sub(y),q.sub(y),.199,.067,i===0?pine:lead,Y);
    const down=Z.scale(.078),h=Y.scale(d-t+.033);
    quad(p.add(h).sub(down),q.add(h).sub(down),q.sub(down),p.sub(down),m0);
  }
  for(let v0 of [L,R])beam(v0,C,.114,.051,tin,Z);
  for(let b of [A,B0])beam(b,v(b.x,edge,b.z),.106,.129,lead,X);
  beam(P.add(Z.scale(.019)),C.add(Z.scale(.021)),.184,.103,tar,X);
  // Flashing joints run to the valley. They never project into the
  // north-facing return, even for the narrow corner gables.
  for(let k=1;k<18;k++){
    const t=k/18;
    for(let [a,b]of [[A,L],[B0,R]]){
      const p=mix(a,P,t),q=mix(b,C,t);
      beam(p,q,.014,.018,k%3?slate:tar,Z);
    }
  }
}
function northHip(){
  const x=.547,r=2.896,u=8.882,s=5.819,t=11.918,back=rearT[0];
  const h=8.784,z=11.627;
  const p=(x,t,z)=>v(x,t,z);
  for(let [a,b]of [[next,s],[t,back]])quad(p(x,a,h),p(r,a,z),p(r,b,z),p(x,b,h),slate);
  const A=p(x,s,h),B0=p(x,t,h),C=p(x,u,z),D=p(r,u,z);
  tri(A,p(r,s,z),D,tar);tri(A,D,C,pitch);
  tri(C,D,B0,pitch);tri(D,p(r,t,z),B0,tar);
  // End gable has two real dormer openings above the side wall.
  place(v(gableU,u),v(0,-1),()=>{
    const cap=10.475,w=2.026;
    wall(-w/2,w/2,.055,8.752,cap,rose,[
      pane(-.456,.654,9.063,10.12,.083,red,{glass:sky,sash:.467,seed:22}),
      pane(.449,.665,9.051,10.116,.089,red,{glass:clear,sash:.494,seed:21}),
    ]);
    tri(v(-w*.5,.055,cap),v(w*.5,.055,cap),v(0,.055,z),brick);
    for(let j of [-1,1]){
      const a=v(j*w/2,.055,8.748),b=v(j*w/2,.055,cap+.071),d=v(j*2.989,.055,8.754);
      if(j>0)tri(a,d,b,brick);else tri(a,b,d,brick);
    }
  });
  for(let [a,b]of [[A,C],[C,B0],[C,D]])beam(a,b,.126,.124,rain);
  for(let [a,b]of [[next,s],[t,back]])B(x-.023,a,8.618,x+.189,b,8.817,gun);
  // Hip return beside the tall front and above the rear balcony.
  const fr=v(r,next,z);
  const up=(u,t,z)=>v(u,t,z);
  // Under the sloping hip, the gable wall reaches up to the eaves.
  quad(up(gableU,next,8.356),up(gableU,next,8.809),
      up(gableU,back,8.809),up(gableU,back,8.356),rose);
  // Close the underside of the hip and the complete outer rake. These
  // surfaces face north; the original valley sheets face the sky.
  const root=v(.381,edge,eave),crest=v(.381,next,ridge),low=p(x,next,h);
  tri(root,crest,low,tar);
  tri(crest,fr,low,slate);
  const a0=v(.546,s,h),b0=v(.546,t,h),c0=v(.546,u,z);
  const l0=v(.546,u-1.013,10.474),r0=v(.546,u+1.013,10.474);
  for(let [left,right]of [[a0,l0],[r0,b0]]){
    const d=v(.546,left===a0?u-1.013:u+1.013,h);
    tri(left,right,d,brick);
  }
  tri(a0,c0,l0,brick);tri(c0,b0,r0,brick);
  tri(l0,c0,r0,brick);
  for(let y of [u-1.013,u+1.013]){
    const lhs=y>u?.698:.546,rhs=y>u?.546:.698;
    quad(v(lhs,y,h),v(rhs,y,h),v(rhs,y,10.486),v(lhs,y,10.486),brick);
  }
  quad(v(.546,u+1.013,10.456),v(.546,u-1.013,10.456),
       v(.712,u-1.013,10.456),v(.712,u+1.013,10.456),brick);
  tri(v(.381,next,ridge),p(x,next,h),fr,slate);
  tri(v(.381,edge,eave),p(x,next,h),v(.381,next,ridge),tar);
  tri(v(gableU,edge,eave),p(x,next,h),v(gableU,next,h),brick);
  tri(p(x,back,h),p(r,back,z),p(r,back,h),brown);
}


const zAt=(x,t)=>ridge-(t-next)*(x<=10.985?.0092:x<=20.955?.042:.037);
function membraneSheet(l,r,t,n,at,m,skin=true){
  const p=(x,y)=>v(x,y,at(x,y)),A=p(l,t),B=p(r,t),C=p(r,n),D=p(l,n);
  quad(A,B,C,D,m);
  const cut=q=>v(q.x,q.y,q.z-.216);
  for(let [a,b]of [[A,B],[B,C],[C,D],[D,A]])quad(cut(a),cut(b),b,a,skin?m:tar);
  for(let i=1;i<(r-l)/.953;i++){
    const x=l+i*.953;
    if(x>r-.16)break;
    beam(p(x,t+.024),p(x,n-.028),.014,.021,m===greyRoof?membrane:rubber);
  }
}
function membraneDeck(){
  // Staggered slope at the two blind courts is visible in the point
  // returns. Each crosswall terminates at its own cornice, not at a
  // line joining the two outer rear corners.
  const east=[[2.896,10.022,rearT[0]],[10.022,12.095,10.021],[12.095,20.184,rearT[1]],
    [20.184,22.091,10.239],[22.091,endU,rearT[2]]];
  for(let [i,[l,r,n]]of east.entries()){
    const k=[.0092,.023,.042,.041,.037][i],F=(x,t)=>ridge-k*(t-next);
    // Leave a slip joint below the shared standing seam at a party wall.
    membraneSheet(l+.003,r-.002,next,n,F,[membrane,greyRoof,greyRoof,rubber,membrane][i]);
    for(let x of [l+.017,r-.017])beam(v(x,next,ridge+.014),v(x,n,F(x,n)+.029),.061,.082,lead,X);
    const z=F(l,n);
    B(l-.017,n-.204,z-.112,r+.015,n+.038,z+.019,lead);
    B(l-.015,n-.082,z-.026,r+.028,n+.071,z+.036,pewter);
  }
  // A lighter patch between the fourth and fifth stacks, with a square
  // skylight and two offset fan housings.
  const surf=(x,t)=>zAt(x,t)+.019;
  quad(v(16.085,2.99,surf(16.085,2.99)),v(20.083,2.99,surf(20.083,2.99)),
       v(20.083,8.146,surf(20.083,8.146)),v(16.085,8.146,surf(16.085,8.146)),raised);
  for(let [u,t,w,d]of [[5.384,6.732,.854,1.321],[12.122,8.597,1.18,.681],[17.052,7.46,1.09,1.118],
    [28.741,7.837,1.774,1.069]]){
    const z=zAt(u,t)-.177;
    B(u-w*.54,t-d*.538,z,u+w*.54,t+d*.538,z+.241,tar);
    B(u-w*.5,t-d*.5,z+.134,u+w*.5,t+d*.5,z+.408,silver);
    B(u-w*.419,t-d*.428,z+.387,u+w*.419,t+d*.428,z+.423,lead);
    const a=v(u-w*.396,t-d*.405,z+.424),b=v(u+w*.396,t-d*.405,z+.424),
      c=v(u+w*.396,t+d*.405,z+.424),e=v(u-w*.396,t+d*.405,z+.424);
    const crown=v(u,t,z+.519);
    for(let [x,y]of [[a,b],[b,c],[c,e],[e,a]])tri(x,y,crown,screen);
    beam(mix(a,b,.5),crown,.028,.026,silver);
    beam(crown,mix(c,e,.5),.026,.026,silver);
  }
  for(let [x,t,k]of [[5.463,5.341,0],[11.991,5.461,1],[12.835,5.318,0],[19.538,5.21,0],[15.974,14.802,1]]){
    const z=zAt(x,t)+.028;
    B(x-.353,t-.431,z-.166,x+.384,t+.452,z+.049,tar);
    B(x-.302,t-.379,z+.041,x+.322,t+.396,z+.516,k?tin:raised);
    rodZ(x,t,z+.485,z+.542,.239,lead,12);
    rodZ(x,t,z+.527,z+.558,.212,tar,12);
    for(let j=0;j<9;j++){
      const r=tau*j/9,d=v(Math.cos(r),Math.sin(r)),u=Z.cross(d);
      const p=v(x,t,z+.561);
      tri(p,p.add(d.scale(.199)),p.add(d.scale(.147)).add(u.scale(.087)),aluminum);
    }
    rodZ(x,t,z+.491,z+.584,.046,silver,9);
    for(let j=0;j<7;j++)B(x-.234,t-.388,z+.099+.051*j,x+.256,t-.352,z+.119+.051*j,lead);
    if(!k)rodZ(x+.433,t+.051,z-.058,z+.469,.077,tin,8);
  }
  for(let [x,t]of [[6.117,9.87],[10.538,9.968],[6.024,5.391],[13.503,5.339],[14.223,5.337],[27.853,11.078]]){
    const h=zAt(x,t)+.056;
    rodZ(x,t,h-.127,h+.228,.058,lead,7);
    rodZ(x,t,h+.163,h+.249,.083,tin,8);
    rodZ(x,t,h+.246,h+.26,.056,tar,8);
  }
}
export function chimney(x,t,d,w,z,h,m,count=2){
  const a=x-w/2,b=x+w/2,l=t-d/2,r=t+d/2;
  B(a-.079,l-.044,z,b+.081,r+.063,z+.389,lead);
  B(a,l,z+.257,b,r,h-.192,m);
  B(a-.034,l-.028,h-.284,b+.039,r+.033,h-.168,m);
  B(a-.057,l-.048,h-.183,b+.059,r+.042,h-.071,brick);
  B(a-.077,l-.069,h-.079,b+.079,r+.061,h+.013,lime);
  for(let j=0;j<count;j++){
    const y=div(j+.5,count,l,r);
    rodZ(x,y,h-.006,h+.143,Math.min(d/count*.373,w*.41),stone,10);
    rodZ(x,y,h+.116,h+.178,Math.min(d/count*.388,w*.436),ochre,10);
    rodZ(x,y,h+.166,h+.185,Math.min(d/count*.273,w*.314),tar,10);
  }
}
export function brownRoof(){
  group('Beverley · four Gothic cross gables and northern dormer');
  place(v(...brownOrigin),v(...brownAxis),()=>{
    for(let i=0;i<4;i++){
      gable(i);tympanum(i);
      if(i<3)roofJoin([roofs[i][2],roofs[i+1][0]],edge,next,pitch);
    }
    northHip();
    const P=v(.382,edge,eave),Q=v(.382,next,ridge),R=v(31.18,edge,eave),S=v(31.18,next,ridge);
    beam(P,Q,.124,.138,lead,X);beam(R,S,.136,.124,gun,X);
    tri(v(endU,edge,8.286),v(endU,next,8.286),v(endU,next,ridge),rose);
  });
  group('Beverley · recessed roof courts, three tall stacks and rear plant');
  place(v(...brownOrigin),v(...brownAxis),()=>{
    membraneDeck();
    chimney(10.986,3.337,1.231,.584,11.345,12.656,kiln);
    chimney(21.082,3.394,1.288,.624,11.331,12.426,brown);
    chimney(30.927,3.161,1.033,.511,11.271,12.074,rose);
    rodZ(11.021,2.997,12.68,13.573,.122,silver,11);
    rodZ(11.021,2.997,13.432,13.581,.151,tin,9,.169);
    rodZ(11.021,2.997,13.554,13.59,.134,tar,9);
    B(10.669,3.934,11.384,11.334,4.122,11.683,raised);
  });
}

