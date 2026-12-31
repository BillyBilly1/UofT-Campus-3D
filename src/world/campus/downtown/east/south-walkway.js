// Ground floor, James to Queen. #184 24:45 to 25:37. Solid floor
// banding, metal receptacles, oak seats and two flower islands.
import {
 B,M,v,tri,quad,strip,span,bay,pole,tube,type,TAU,elm,teak,white,steel,
 aluminium,brass,nickel,gasket,led,emitter,z,roof,warm,ivory,linen,chalk,
 whiteLight,lamp,wall,shell,clear,film,red,paper,plum,sky,blue,sapphire,
 dark,coal,stone,brassDark,gold,silver,oak,walnut,taupe,peach,olive,
 violet,face,pane,word,track,cube,stack,hanging,railRack,litShelf,
} from './display.js';
import {group,slab,ccw,plate,disk,Dice} from './construction.js';
import {eastLine,westLine,bins,benches,islands} from './rotunda-plan.js';
const black=new M(0x2e2f31,.342),granite=new M(0xc7c4bb,.0213),shadow=new M(0x454344,.35),
  birch=new M(0xaa8b70,.0218),heart=new M(0x866549,.0218),edge=new M(0x917d69,.0218),
  brush=new M(0x9a9892,.438),grey=new M(0x6e6c6e,.371),blackline=new M(0x29272a,.315),
  chalky=new M(0xe3e3da,.388),chrome=new M(0xb8b6ad,.461),accent=new M(0x76d7ed,.989),
  cold=new M(0xd0edf4,.791),offWhite=new M(0xdedcd5,.372),
  topsoil=new M(0x594533,.0216),bayleaf=new M(0x466636,.347),palm=new M(0x334f29,.336),
  mint=new M(0x69974e,.353),sage=new M(0x243924,.352),olivine=new M(0x879e40,.326),
  tomato=new M(0xbe2a30,.361),berry=new M(0x862825,.338),rose=new M(0xcf3d38,.357);
function paving(){
  const n=102,step=68.307/n,a=-1310.386;
  for(let i=0;i<n;i++){
    const y=a-i*step,t=y-step;
    const l=westLine(y),x=westLine(t);
    for(let j=0;j<15;j++){
      const h=z+.012,u=l+j*.608,d=x+j*.608;
      quad(v(d,t,h),v(d+.009,t,h),v(u+.009,y,h),v(u,y,h),grey);
    }
    B(x,t,z+.009,l+8.576,t+.009,z+.014,grey);
  }
  const L=[[-1310.464,-1337.28],[-1342.571,-1370.273]];
  for(const [t,b]of L){
    const f=bay([westLine(b),b],[westLine(t),t]);
    for(const d of [-6.441,-2.143])f.box(0,d-.123,z+.013,f.n,d+.114,z+.023,black);
    for(const x of [0,f.n-.219])f.box(x,-6.503,z+.018,x+.219,-2.104,z+.024,black);
  }
  for(const y of [-1318.181,-1323.119,-1331.904,-1341.789,-1350.291,-1362.034,-1371.035]){
    const x=westLine(y)+4.271;
    pole(x,y,z+.013,z+.021,.109,coal,18);
    pole(x,y,z+.019,z+.027,.093,silver,18);
    for(const k of [-1,1])pole(x,y+.052*k,z+.023,z+.029,.008,dark,5);
  }
}
function receptacle(x,y){
  const l=x-.343,r=x+.343,b=y-.386,t=y+.389;
  B(l+.036,b+.041,z+.012,r-.042,t-.041,z+.087,black);
  B(l,b,z+.063,r,t,z+.941,brush);
  for(const u of [l,r-.026]){
    for(const v of [b,t-.029])B(u-.014,v-.011,z+.019,u+.023,v+.029,z+.985,chrome);
    for(let j=0;j<3;j++){
      const a=z+.174+j*.221;
      B(u-.017,b+.17,a,u+.045,b+.58,a+.016,grey);
    }
  }
  for(const u of [b-.006,t-.004]){
    B(l+.037,u-.015,z+.096,r-.039,u+.024,z+.909,nickel);
    B(l+.053,u-.023,z+.113,r-.051,u+.029,z+.892,brush);
    for(let j=0;j<6;j++){
      const p=l+.091+.091*j;
      B(p,u-.027,z+.115,p+.017,u+.027,z+.887,j%2?nickel:brush);
    }
  }
  B(l-.012,b-.013,z+.937,r+.012,t+.018,z+.989,silver);
  for(const v of [b+.068,y+.018]){
    B(l+.047,v,z+.979,r-.047,v+.306,z+1.004,chrome);
    B(l+.126,v+.047,z+1.003,r-.119,v+.177,z+1.015,black);
    B(l+.154,v+.209,z+1.005,r-.153,v+.247,z+1.017,blue);
  }
}
function slatSeat(x,y,length){
  const start=y-length*.5;
  const n=Math.ceil(length/.084),pitch=length/n;
  const sway=s=>.183*Math.cos(TAU*(s+.118));
  for(let i=0;i<n;i++){
    const k=(i+.5)/n,Y=start+pitch*(i+.5),c=x+sway(k),w=.463+.056*Math.sin(TAU*k);
    const P=(u,h,s)=>v(c+u,Y+s*pitch*.419,z+h);
    const a=[[w,.142],[w+.007,.264],[w-.012,.361],[w-.046,.42],[w-.114,.465],
      [w-.198,.476],[0,.448],[-w+.194,.482],[-w+.122,.481],[-w+.058,.447],
      [-w+.013,.392],[-w,.317],[-w,.157]];
    for(let k=0;k<a.length-1;k++){
      const p=a[k],q=a[k+1];
      const t=i%5===0?heart:i%3===0?edge:birch;
      const shift=pos=>[pos[0]*.944,pos[1]-.031];
      const U=shift(p),V=shift(q);
      quad(P(...p,-1),P(...p,1),P(...q,1),P(...q,-1),t);
      quad(P(...U,1),P(...U,-1),P(...V,-1),P(...V,1),heart);
      for(const s of [-1,1]){
        const g=P(...p,s),h=P(...q,s),l=P(...V,s),r=P(...U,s);
        if(s===-1)quad(g,h,l,r,heart);else quad(g,r,l,h,heart);
      }
    }
  }
  for(const t of [.093,.336,.622,.894]){
    const l=x+sway(t),u=start+length*t;
    B(l-.237,u-.089,z+.012,l+.229,u+.092,z+.359,blackline);
    B(l-.368,u-.063,z+.328,l+.349,u+.072,z+.433,shadow);
  }
  for(let k=0;k<24;k++){
    const p=j=>v(x+sway(j/24),start+j*length/24,z+.36);
    tube(p(k),p(k+1),.061,black,6);
  }
}
function planting(x,y,r,key){
  const n=48,at=(i,d,h)=>v(x+d*Math.cos(i*TAU/n),y+d*Math.sin(i*TAU/n),z+h);
  const profile=[[r*.86,.012,steel],[r*.868,.191,nickel],[r-.048,.203,steel],
    [r-.027,.219,white],[r,.251,white],[r,.777,ivory],[r-.009,.81,chalky],
    [r-.036,.834,ivory],[r-.101,.833,chalk],[r-.117,.809,silver],[r-.117,.686,grey]];
  for(let i=0;i<n;i++){
    for(let j=1;j<profile.length;j++){
      const [d,h]=profile[j-1],[t,u,m]=profile[j];
      quad(at(i,d,h),at(i+1,d,h),at(i+1,t,u),at(i,t,u),m);
    }
    tri(at(i,0,.722),at(i,r-.113,.722),at(i+1,r-.113,.722),topsoil);
  }
  // Add the low, densely planted base before the taller blooms.
  for(let i=0;i<37;i++){
    const a=i*TAU/37,c=Math.cos(a),s=Math.sin(a);
    const X=x+c*(r-.207),Y=y+s*(r-.207),h=.914+.057*Math.sin(a*4);
    for(let j=0;j<4;j++){
      const m=TAU*j/4+a*.7,u=Math.cos(m),t=Math.sin(m);
      const p=(l,d,H)=>v(X+l*u-d*t,Y+l*t+d*u,z+H);
      const A=p(0,0,.73),B=p(.099,-.078,h),C=p(.218,0,h-.113),D=p(.119,.073,h+.016);
      tri(A,B,C,bayleaf);tri(A,C,D,palm);tri(A,C,B,olive);tri(A,D,C,mint);
    }
  }
  // Distinct leaf planes, midrib and trailing tips. Retain the red
  // flower clusters above the dark low leaves seen in 184:1519.
  const mat=[palm,sage,bayleaf,mint,olivine],golden=2.399963229728653;
  for(let i=0;i<84;i++){
    const a=i*golden+key*.883,d=(r-.157)*Math.sqrt(i/84);
    const X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d,h=.884+.301*(1-d/r)+.052*Math.sin(i*13);
    const stem=v(X,Y,z+h);
    tube(v(X-.013,Y+.021,z+.708),stem,.009,palm,4);
    for(let k=0;k<7;k++){
      const t=a+k*.898,c=Math.cos(t),s=Math.sin(t),C=.062+.029*Math.cos(i+t),D=.083+.047*Math.sin(k+3*t);
      const p=(u,v0,h0)=>v(X+c*u-s*v0,Y+s*u+c*v0,z+h+h0);
      const A=p(.002,0,-.046),E=p(.13+D,0,-.112+C),m=p(.071+D*.32,0,.062),P=p(.087+D*.19,C,.014),Q=p(.109+D*.21,-C,.022);
      const tint=mat[(i+k*3)%5];
      tri(A,m,P,tint);tri(m,E,P,tint);tri(A,Q,m,mat[(i+2*k)%4]);tri(m,Q,E,tint);
      tri(A,P,m,palm);tri(m,P,E,palm);tri(A,m,Q,sage);tri(m,E,Q,sage);
      if(i<29&&i%2!==0){
        const C=h+.124+.04*Math.sin(k*3);
        const top=p(.087,0,C-h),u=p(.056,.037,C-h-.016),w=p(.051,-.039,C-h-.009),f=p(.041,0,C-h+.031);
        tri(stem,w,u,berry);tri(top,u,w,rose);tri(top,f,u,tomato);tri(w,f,top,berry);tri(stem,u,f,tomato);
      }
    }
  }
}
function connector(b,t,i){
  const x=westLine(t),r=eastLine(t),n=Math.ceil((t-b)/.186);
  const h=roof-.126;
  B(x-.138,b,h+.063,r+.15,t-.012,roof+.059,chalky);
  for(let j=0;j<n;j++){
    const u=b+j*(t-b)/n;
    B(x-.017,u+.012,h-.024,r+.015,u+.094,h+.086,chalk);
    if(j%5===1){
      for(let k=0;k<5;k++)pole(x+.929+1.661*k,u+.047,h-.052,h+.002,.062,led,9);
    }
  }
  for(const u of [b+.241,(b+t)/2,t-.248])B(x-.102,u-.018,h-.03,r+.1,u+.03,h+.057,chrome);
  if(i!==1){
    const L=x+.761,R=r-.754;
    span([R,t-1.887],[L,t-1.887],w=>{
      B(0,-.086,3.592,w,.108,4.112,black);
      for(const a of [.387,w-.351]){
        B(a-.013,-.016,4.078,a+.011,.019,h+.08,steel);
        B(a-.066,-.044,4.062,a+.068,.044,4.137,silver);
      }
      if(i===0){
        type('QUEEN',w*.273,-.116,3.841,.489,.069,ivory,0,.023);
        type('S',w*.323,-.116,3.841,.069,.069,ivory,0,.023);
        tube(v(w*.313,-.124,3.853),v(w*.314,-.124,3.879),.006,ivory,5);
        type('CROSS',w*.399,-.116,3.841,.431,.069,ivory,0,.023);
        for(const s of [-1,1])tube(v(w*.341-.123,-.126,3.842+s*.127),v(w*.341+.123,-.126,3.842-s*.127),.012,ivory,6);
      }else type('Queen St',w*.586,-.11,3.842,1.234,.182,ivory,0,.023);
      const shift=i===0?w*.497:0;
      span([shift,0],[shift+1,0],()=>{
      type('TTC',w*.162,-.109,3.837,.563,.163,chalk,2,.022);
      for(const u of [w*.266,w*.336]){
        B(u-.14,-.101,3.711,u+.141,-.079,3.973,paper);
        B(u-.098,-.108,3.812,u+.092,-.091,3.933,shadow);
        for(const a of [-.069,.069])B(u+a-.018,-.11,3.751,u+a+.016,-.095,3.785,coal);
      }
      B(w*.383,-.108,3.706,w*.427,-.082,3.985,blue);
      for(const d of [-1,1])tube(v(w*.456,-.113,3.939),v(w*.456+.079*d,-.113,3.857),.012,ivory,6);
      B(w*.456-.013,-.121,3.793,w*.456+.013,-.111,3.938,ivory);
      });
    });
    span([L,t-1.963],[R,t-1.963],w=>{
      type('James Street',w*.302,-.056,3.836,1.541,.164,ivory,0,.032);
      type('Yonge Street',w*.664,-.056,3.836,1.501,.164,ivory,0,.032);
    });
    emitter(v((x+r)/2,(b+t)/2,h-.182),6.291,4.65,0xfff1dc,4);
  }
  if(i===2){
    const f=bay([r,t+.039],[x,t+.039]);
    f.box(.089,.015,5.114,f.n-.076,.067,6.341,cold);
    for(let k=0;k<4;k++){
      const u=.862+1.967*k;
      f.box(u-.481,-.021,5.302,u+.461,.071,6.251,coal);
      for(let j=0;j<4;j++){
        const p=5.831-j*.092;
        f.box(u-.256,-.034,p,u+.242-.087*(j%2),.006,p+.018,accent);
      }
    }
  }
}
export function walkway(){
  group('CF • patterned ground floor and curved wooden benches');
  paving();
  for(const [x,y]of bins)receptacle(x,y);
  for(const [x,y,w]of benches)slatSeat(x,y,w);
  for(const [i,[x,y,r]]of islands.entries())planting(x,y,r,i);
  group('CF • L2 ceiling coffers under three crossovers');
  connector(-1315.362,-1310.117,0);
  connector(-1341.159,-1336.485,1);
  connector(-1373.482,-1368.171,2);
}

