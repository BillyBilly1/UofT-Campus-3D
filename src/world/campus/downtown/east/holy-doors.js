// The west porch, south memorial entrance and eastern cafe porch are
// three different elevations. See the annotated 1847 / 2026 site views.
import {
  M,v,quad,tri,B,span,slab,rod,tube,pole,strip,TAU,type,brass,bronze,
  nickel,steel,concrete,group,white,aluminium,led,warm,guard,
} from './construction.js';
import {
  archPoint,archOrder,ribbon,recess,panel,skin,sill,rubble,end,bed,cutStone,
  buff,weather,stone,rock,cream,chalk,ivory,green,teak,timber,trim,iron,lead,
  dark,flash,teal,flags,feldspar,crimson,paper,ochre,enamel,
} from './holy-work.js';
import { fieldGuide,stairs,vestibules,plaza,westParts,westRail } from './holy-plan.js';

const slate=new M(0x434c51,.429),wood=new M(0x535c58,.0218),
  darkGreen=new M(0x374442,.0218),wet=new M(0x524c44,.0216),
  edge=new M(0x9e9992,.0212),post=new M(0xc59b39,.375);
function fleur(x,z,d,s,m){
  const p=(u,t,h=0)=>v(x+u*s,d+h,z+t*s);
  for(const t of [-1,1]){
    const a=p(0,-.42),b=p(.43*t,-.145),c=p(.36*t,.19),q=p(.107*t,.053,-.024);
    tri(a,b,q,m);tri(b,c,q,m);tri(c,p(.154*t,.139),q,m);
    tube(q,p(.06*t,.083,-.011),.014,m,5);
  }
  const a=p(0,.529),o=p(0,.108,-.043);
  for(const t of [-1,1]){
    const b=p(t*.164,.259);
    tri(a,b,o,m);tri(b,p(0,-.432),o,m);
  }
}
export function historicPlate(x,y,z,w=.751,h=.456) {
  B(x-w*.5-.026,y,z-h*.5-.024,x+w*.5+.026,y+.041,z+h*.5+.031,brass);
  B(x-w*.5,y-.009,z-h*.5,x+w*.5,y+.002,z+h*.5,enamel);
  rod(v(x,y-.023,z+h*.5),v(x,y-.04,z+h*.5),.142,brass,20);
  rod(v(x,y-.041,z+h*.5),v(x,y-.046,z+h*.5),.129,enamel,20);
  fleur(x,z+h*.5,y-.05,.137,ochre);
  for(let i=0;i<14;i++){
    const Z=z+h*.421-h*.061*i,a=x-w*(.461-(i%5)*.012);
    panel(a,x+w*.44,y-.013,Z,Z+h*(i?.011:.022),i===0?ochre:bronze);
  }
}
function strap(x,z,y,s,direction) {
  const u=direction;
  B(Math.min(x,x+s*u),y-.027,z-.029,Math.max(x,x+s*u),y+.003,z+.029,iron);
  for(const side of [-1,1]) {
    const p=t=>v(x+u*s*(.876+.081*Math.sin(t*4.137)),y-.029,z+side*.137*(1-Math.cos(t*4.137))*.486);
    for(let j=0;j<7;j++)tube(p(j/7),p((j+1)/7),.013,iron,5);
  }
  for(const f of [.058,.507,.877])rod(v(x+s*u*f,y-.03,z),v(x+s*u*f,y-.042,z),.018,bronze,6);
}
function doorLeaf(x,y,z,s,r,rise,red){
  const centre=x;
  const high=u=>{
    const H=Math.max(rise,r*1.39),c=(H*H-r*r)/(2*r);
    return s+rise/H*Math.sqrt(Math.max(0,(c+r)**2-(Math.abs(u-x)+c)**2));
  };
  const c=y+.306;
  panel(x-r,x+r,c+.009,z,s,teak);
  const p=t=>{const [u,h]=archPoint(r,rise,t);return v(x+u,c+.008,s+h)};
  for(let j=0;j<20;j++)tri(p(j/20),v(x,c+.009,s-.026),p((j+1)/20),iron);
  const n=16;
  for(let i=0;i<n;i++){
    const a=x+r*(2*i/n-1)+.003,b=x+r*(2*(i+1)/n-1)-.003;
    const m=red?(i%3===1?green:wood):(i%3===1?darkGreen:green);
    quad(v(a,c,z),v(b,c,z),v(b,c,high(b)),v(a,c,high(a)),m);
    end(a,c+.012,c,z,high(a),iron);
  }
  for(const sign of [-1,1]) {
    const a=x+sign*r*.833,b=x+sign*.094;
    for(const q of [a,b]) {
      const H=high(q+sign*.067)-.026;
      B(q-.046,c-.027,z,q+.046,c+.003,H,red?darkGreen:green);
      for(let j=0;j<=14;j++){
        const h=z+.101+(H-z-.191)*j/14;
        rod(v(q,c-.025,h),v(q,c-.043,h),red?.023:.022,iron,7);
      }
    }
    const edge=sign===1?x+r-.036:x-r+.036;
    for(const h of [z+.27,s-.125])strap(edge,h,c-.041,r*.714,-sign);
    let a0;
    for(let j=0;j<=10;j++) {
      const t=.005+.867*j/10,U=x+sign*r*t,P=v(U,c-.026,high(U)-.111);
      if(a0)tube(a0,P,.022,iron,5);
      rod(P,v(U,c-.055,P.z),.017,iron,6);
      a0=P;
    }
    const X=centre+sign*(red?.219:.237);
    rod(v(X,c-.056,z+1.183),v(X,c-.021,z+1.183),.077,iron,12);
    for(let j=0;j<12;j++) {
      const p=t=>v(X+.057*Math.cos(t*TAU/12),c-.094,z+1.153+.071*Math.sin(t*TAU/12));
      tube(p(j),p(j+1),.011,bronze,5);
    }
    if(red){
      rod(v(X,c-.09,z+1.133),v(X,c-.146,z+1.133),.045,iron,9,.033);
      tube(v(X,c-.136,z+1.126),v(X,c-.145,z+1.044),.029,iron,6);
    }
    if(!red||sign<0){
      const u=red?x-.096:X;
      for(const t of [.886,1.119])tube(v(u,c-.027,z+t),v(u,c-.136,z+t),.02,bronze,6);
      tube(v(u,c-.124,z+.885),v(u,c-.124,z+1.118),.021,brass,8);
    }
  }
  B(x-.022,c-.041,z,x+.022,c,s+rise-.037,iron);
  if(!red){
    const X=x+.199,t=z+1.082,bg=new M(0x1d4c83,.343);
    B(X-.126,c-.143,t-.181,X+.127,c-.024,t+.151,bg);
    rod(v(X-.043,c-.147,t+.11),v(X-.043,c-.169,t+.11),.022,white,10);
    for(const [a,b]of [[[-.042,.077],[-.016,-.023]],[[-.032,.046],[.039,.047]],
      [[-.022,-.019],[.048,-.017]],[[.039,-.011],[.079,-.084]],[[.073,-.082],[.099,-.079]]]){
      tube(v(X+a[0],c-.153,t+a[1]),v(X+b[0],c-.153,t+b[1]),.009,white,5);
    }
    for(let i=0;i<14;i++) {
      const p=n=>v(X-.025+.062*Math.cos(.414+n*.343),c-.154,t-.059+.061*Math.sin(.414+n*.343));
      tube(p(i),p(i+1),.009,white,4);
    }
    panel(X-.079,X+.083,c-.155,t-.151,t-.139,white);
  }
  const u=x+r*(red?.51:.312),h=z+(red?1.446:1.471);
  if(red){
    B(u-.176,c-.054,h-.426,u+.177,c-.002,h+.153,iron);
    B(u-.157,c-.059,h-.411,u+.156,c-.041,h-.167,trim);
  }
  B(u-.145,c-.061,h-.134,u+.145,c-.023,h+.126,red?paper:cream);
  for(let j=0;j<4;j++)panel(u-.112,u+.091,c-.065,h+.087-j*.024,h+.094-j*.024,red?iron:steel);
  if(red)B(u-.115,c-.061,h-.398,u+.117,c-.046,h-.337,post);
}
function spandrel(x,y,z,s,sign) {
  const c=x+sign*s*.747;
  const a=v(x,y,z),b=v(x+sign*s,y,z),d=v(x+sign*s,y,z-s*.512);
  if(sign===1)tri(a,d,b,stone);else tri(a,b,d,stone);
  for(const [A,B]of [[a,b],[b,d],[d,a]])tube(A,B,.021,cream,6);
  for(let i=0;i<3;i++){
    const v1=c+sign*s*(i===0?-.213:i===1?.036:.131);
    const z1=z-s*(i===0?.074:i===1?.113:.238);
    fleur(v1,z1,y-.01,.173,feldspar);
  }
}
export function mainDoor(x,z,s,r,H,y,south=false) {
  const q=south?.622:.876;
  doorLeaf(x,y,z,s,r,H,south);
  for(const [i,offset]of [.021,.104,.251,.367].entries()){
    const u=q*offset,t=Math.max(.031,q*[.053,.103,.064,.112][i]),d=[.161,.243,.301,.347][i];
    const m=[feldspar,chalk,cream,chalk][i];
    ribbon(x,s,r+u,H+u,y+.342-d,r+u+t,H+u+t,y+.342-d,m,28);
    ribbon(x,s,r+u,H+u,y+.408-d,r+u,H+u,y+.342-d,feldspar,28);
    for(const sign of [-1,1]) {
      const X=x+sign*(r+u+t*.5);
      B(X-t*.52,y+.342-d,z,X+t*.52,y+.435-d,s,m);
      B(X-t*.563,y+.319-d,z,X+t*.563,y+.435-d,z+.193,stone);
    }
    if(i===1||i===3) {
      let prev;
      for(let j=0;j<=22;j++){
        const [a,b]=archPoint(r+u+t,H+u+t,j/22);
        const p=v(x+a,y+.33-d,s+b);
        if(prev)tube(prev,p,.019,cream,6);prev=p;
      }
    }
  }
  const rx=r+.495*q,top=s+H+.491*q;
  // Pale stone blocks and recessed leaves above the two jambs.
  for(let i=0;i<28;i++){
    const a=archPoint(rx,H+.48*q,i/28),b=archPoint(rx,H+.48*q,(i+1)/28);
    quad(v(x+a[0],y+.036,s+a[1]),v(x+b[0],y+.036,s+b[1]),
      v(x+b[0],y+.036,top+.038),v(x+a[0],y+.036,top+.038),cream);
  }
  for(const sign of [-1,1]){
    const X=x+sign*(rx+.069);
    B(X-.082,y-.084,z,X+.082,y+.104,top+.148,cream);
    B(X-.096,y-.133,z,X+.098,y+.118,z+.275,feldspar);
    spandrel(x+sign*.19,y-.019,top-.049,rx-.246,sign);
  }
  B(x-rx-.16,y-.071,top-.003,x+rx+.16,y+.101,top+.152,chalk);
  B(x-rx-.217,y-.126,top+.137,x+rx+.226,y+.095,top+.198,flash);
  B(x-.067,y-.117,top-.166,x+.066,y+.042,top+.172,iron);
  B(x-.013,y-.298,z-.051,x+rx+.257,y+.394,z+.031,flags);
  B(x-rx-.257,y-.298,z-.051,x-.013,y+.394,z+.031,flags);
}
function bookBoard(x,y,z) {
  span([x,y+.567],[x,y-.567],w=>{
    for(const u of [.096,w-.096])B(u-.048,-.055,z,u+.048,.071,z+1.326,trim);
    B(0,-.111,z+.439,w,.139,z+1.362,trim);
    for(let j=0;j<3;j++)panel(.037+j*.354,.341+j*.354,-.118,z+.501,z+1.053,[paper,ivory,cream][j]);
    B(.016,-.157,z+1.091,w-.016,-.102,z+1.335,iron);
    type('The Church of the Holy Trinity',w/2,-.159,z+1.223,w-.079,.101,ochre,1,.016,bronze);
    panel(.031,w-.036,-.134,z+.465,z+1.08,guard);
    for(const t of [0,1]){
      const a=v(t?w:0,-.182,z+1.361),b=v(w*.5,-.182,z+1.606);
      const f=v(0,.396,0);
      if(t)quad(b,a,a.add(f),b.add(f),slate);else quad(a,b,b.add(f),a.add(f),slate);
      tube(a,b,.032,iron,6);
    }
    tri(v(0,-.174,z+1.359),v(w,-.174,z+1.359),v(w*.5,-.174,z+1.586),slate);
  });
}
export function outsideDetails(){
  group('Holy Trinity • west steps, memorial entrance and east porch');
  for(const [i,[a,b,w,n,z,h]]of stairs.entries()){
    if(i===0) {
      for(const [j,shape] of westParts.entries()){
        const Z=z+(h-z)*j/n,T=z+(h-z)*(j+1)/n;
        slab(shape,Z-.003,T,edge,flags,null);
        for(const k of [0,1,2,4,5]){
          const l=shape[k],r=shape[(k+1)%shape.length];
          strip([l,r],.046,-.014,T-.032,T+.004,flags,wet,wet);
        }
        for(const y of [-1.467,-.048,1.586])B(shape[0][0]+.035,y-.003,T-.012,
          j===n-1?b[0]:westParts[j+1][0][0],y+.004,T+.006,wet);
      }
      for(const line of westRail) {
        const heights=[.873,1.696,1.696];
        for(let j=0;j<2;j++)tube(v(...line[j],heights[j]),v(...line[j+1],heights[j+1]),.025,nickel,8);
        for(const [j,p] of line.entries()){
          const t=heights[j];
          tube(v(...p,j===2?h:z),v(...p,t),.02,nickel,8);
          if(j<2)pole(p[0],p[1],z-.013,z+.036,.072,steel,9);
        }
      }
    }
    else span(a,b,L=>{
      for(let j=0;j<n;j++){
        const u=j*L/n,r=(j+1)*L/n,t=z+(h-z)*(j+1)/n;
        B(u,-w*.5,z-.043,r,w*.5,t,edge);
        B(u-.014,-w*.5-.014,t-.047,r-.006,w*.5+.014,t+.006,flags);
        for(const k of [1,2,3]){
          const T=w*(k/4-.5);
          B(u-.005,T-.004,t-.012,r-.005,T+.004,t+.01,wet);
        }
      }
      if(i===2){
        const q=-w*.5+.071;
        const a=v(.643,q,z+.958),b=v(.774,q,z+.964),
          c=v(.911,q,h+.869),p=v(L+.348,q,h+.869);
        for(const [from,to]of [[a,b],[b,c],[c,p]])tube(from,to,.021,nickel,8);
        // Fold each end back to the actual northeast brick pier. The
        // lowest tip also has a narrow diagonal bracket to the wall.
        const anchor=v(.861,-.873,z+.932),root=v(1.161,-.924,h+.849);
        const lip=a.add(v(.077,-.147,-.011));
        tube(lip,anchor,.016,steel,7);
        tube(lip,a,.021,nickel,7);
        tube(p,p.add(v(.029,-.189,0)),.022,nickel,8);
        tube(p.add(v(.029,-.189,0)),root,.021,nickel,8);
        for(const f of [anchor,root])rod(f,f.add(v(-.029,0,0)),.047,bronze,8);
      }
    });
    const [l,d,r,t]=vestibules[i];
    B(l,d,plaza-.038,r,t,h,flags);
    if(i!==2)for(let j=1;j<4;j++){
      const U=l+(r-l)*j/4;
      B(U-.006,d,h-.005,U+.006,t,h+.006,stone);
    }
  }
  bookBoard(fieldGuide[0][0],fieldGuide[0][1],plaza);
  const [x,y]=fieldGuide[2];
  B(x-.193,y-.164,plaza,x+.189,y+.169,plaza+.672,post);
  rod(v(x-.191,y,plaza+.696),v(x+.191,y,plaza+.696),.177,post,12);
  for(const [a,H]of [[-.139,.238],[.11,.49]])B(x+a-.023,y-.184,plaza+H,x+a+.009,y-.157,plaza+H+.116,brass);
  B(x-.094,y-.181,plaza+.629,x+.095,y-.173,plaza+.673,iron);
  const [u,t]=fieldGuide[1];
  for(const p of [u-.264,u+.26])B(p-.035,t-.023,plaza,p+.034,t+.027,1.47,trim);
  B(u-.311,t-.129,.54,u+.301,t+.189,1.45,iron);
  rod(v(u-.309,t+.053,1.441),v(u+.3,t+.053,1.441),.162,trim,10);
  B(u-.213,t-.152,1.219,u+.201,t-.108,1.304,dark);
}

