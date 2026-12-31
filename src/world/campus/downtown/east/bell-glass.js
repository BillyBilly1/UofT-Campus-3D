import {
  B,M,v,group,bay,plate,strip,sides,ccw,quad,span,type,rod,ring,pole,
  TAU,X,Y,Z,emitter,led,warm,brass,steel,aluminium,white,bronze,soffit,
  guard,gasket,vision,nickel,near,between,concrete,tube,
} from './construction.js';
import {
  width,depth,frontWest,frontEast,rearWest,rearEast,shell,lobby,podium,roof,
  point,doorLines,mainAxis,gardenAxis,jamesAxis,
} from './bell-plan.js';
import { quartz,mullion,bronzeTrim,blue,bronzeGlass,mosaic,teal,marble } from './bell-walls.js';

const crystal=new M(0xcad7d5,-8),dark=new M(0x27252a,.39),transom=new M(0x393c42,.445),
  inner=new M(0x9a9d94,.417),silver=new M(0xace7fc,1.694),claret=new M(0x692f33,.379),
  umber=new M(0x645c4c,.395),walnut=new M(0x685447,.0218),mirrored=new M(0x506068,-7.62),polished=new M(0x636c71,.838),
  faceGlass=new M(0x6f8590,-7.58),clearPane=new M(0xabbdc1,-8.365),illuminated=new M(0xffdc97,1.866),honey=new M(0xdec28e,1.316),slats=new M(0x383b3c,.399),
  porcelain=new M(0xf3eee4,.221),smoked=new M(0x393c3f,.636);
function double(frame,l,r,d,z,h,m) {
  frame.front(l,r,d,z,h,m);
  frame.front(r,l,d+.012,z,h,m);
}
// A fixed open leaf provides an unobstructed public line next to a detailed
// revolving door. No moving door or interaction is simulated.
function drum(x,r=1.018) {
  const u=1.068,z=lobby+.012,h=lobby+2.413;
  pole(x,u,z-.013,z+.013,r+.08,nickel,32);
  pole(x,u,h,h+.135,r+.062,mosaic,32);
  pole(x,u,h-.024,h+.01,r+.088,bronzeTrim,32);
  pole(x,u,z,h,.052,mullion,10);
  for(const a of [0,Math.PI]) {
    const xy=t=>[x+Math.cos(a+t)*r,u+Math.sin(a+t)*r];
    for(let j=0;j<9;j++) {
      const p=xy((j/9-.5)*1.49),q=xy(((j+1)/9-.5)*1.49);
      const f=bay(p,q);
      double(f,0,f.n,0,z+.081,h,crystal);
      f.box(0,-.02,z,f.n,.023,z+.083,bronzeTrim);
      if(!j||j===8)pole(...(j?q:p),z,h,.039,mullion,6);
    }
  }
  for(let k=0;k<3;k++) {
    const a=k*TAU/3-.334;
    const f=bay([x,u],[x+Math.cos(a)*(r-.046),u+Math.sin(a)*(r-.046)]);
    const n=f.n;
    double(f,.046,n,0,z+.073,h-.076,guard);
    f.box(.041,-.02,z,n,.021,z+.091,bronzeTrim);
    f.box(.041,-.021,h-.091,n,.02,h,bronzeTrim);
    f.box(n-.023,-.03,z,n,.03,h,mullion);
    f.box(.049,-.043,z+.974,n,.042,z+1.006,bronzeTrim);
  }
}
function sideLeaf(a,b) {
  const f=bay(a,b),h=lobby+2.427;
  double(f,.008,f.n-.009,0,lobby+.133,h-.034,crystal);
  f.box(.008,-.023,lobby+.016,f.n-.007,.025,lobby+.146,bronzeTrim);
  f.box(.009,-.02,h-.031,f.n-.01,.022,h,bronzeTrim);
  for(const x of [.032,f.n-.032])f.box(x-.017,-.024,lobby+.018,x+.017,.021,h,bronzeTrim);
  for(const d of [-1,1]){
    const y=d*.081;
    f.box(f.n-.246,y-.017,lobby+.978,f.n-.075,y+.018,lobby+1.349,bronzeTrim);
    for(const z of [lobby+1.033,lobby+1.28])tube(f.p(f.n-.16,0,z),f.p(f.n-.16,y,z),.021,mosaic,5);
  }
}
function glazing(l,r,z,h,d=0) {
  if(r-l<.068)return;
  const f=bay([l,d],[r,d]),count=Math.max(1,Math.round((r-l)/1.369));
  double(f,0,f.n,0,z,h,crystal);
  for(let i=0;i<=count;i++) {
    const x=f.n*i/count;
    f.box(x-.027,-.03,z,x+.026,.096,h,transom);
    if(i===count)continue;
    if(z<.7)for(let k=0;k<4;k++)f.front(x+(k+.059)*f.n/count*.25,x+(k+.897)*f.n/count*.25,-.004,lobby+1.428,lobby+1.448,white);
  }
  f.box(0,-.038,z-.006,f.n,.102,z+.116,bronzeTrim);
  f.box(0,-.042,h-.038,f.n,.098,h,bronzeTrim);
}
// Local x points right as seen from the public approach. This frame also
// sets the clear width in the collision code.
function entry(L,R,x,h=podium,reversed=false) {
  const left=x-2.938,right=x+2.873,top=lobby+2.439;
  glazing(L,left,lobby,h);glazing(right,R,lobby,h);
  glazing(left,right,top+.271,h);
  B(left-.629,-.47,top,right+.618,.443,top+.298,bronzeTrim);
  B(left-.629,-.457,top-.043,right+.618,.342,top,mullion);
  for(const t of [left,left+1.568,right-1.569,right])B(t-.034,-.038,lobby,t+.037,.093,top,bronzeTrim);
  for(const t of [left+1.405,x,right-1.614])B(t-.142,-.253,top-.064,t+.146,.105,top-.039,warm);
  type('Bell Trinity Square',x,-.495,top+.149,2.34,.205,silver,0,.017,aluminium);
  drum(x,1.171);
  for(const s of [-1,1]){
    const l=x+s*1.434;
    B(l-.089,-2.877,lobby-.031,l+.081,.04,lobby-.023,marble);
    B(l-.128,-2.901,lobby-.036,l-.097,-.042,lobby-.025,mosaic);
  }
  sideLeaf([left,0],reversed?[left+1.534,0]:[left+.022,1.52]);
  sideLeaf([right,0],reversed?[right-.022,1.52]:[right-1.534,0]);
  for(const d of [-1,1]) {
    const u=x+d*1.313;
    B(u-.037,-.011,lobby,u+.037,.159,top,mullion);
  }
  const marker=right+.392;
  B(marker-.107,-.936,lobby,marker+.109,-.726,lobby+1.285,nickel);
  B(marker-.121,-.967,lobby+1.283,marker+.125,-.716,lobby+1.344,steel);
  B(marker-.073,-.916,lobby+1.34,marker+.074,-.746,lobby+1.359,silver);
  for(const u of [Math.max(L+.268,x-4.298),Math.min(R-.263,x+4.291)]){
    const p=v(u,-.113,lobby+1.813);
    ring(p,X,Z,.183,.016,white,20);
    ring(p,X,Z,.128,.009,white,16);
    for(let i=0;i<3;i++){
      const g=(i-1)*.043;
      rod(p.add(v(g,0,-.069)),p.add(v(g*2,0,.083)),.012,white,5);
    }
  }
}
function endScreen(a,b,back) {
  const {n,front,box,bed,p}=bay(a,b),w=n/18;
  const low=podium+(back?1.521:.812),top=roof-2.218;
  // Curtain mullions terminate in the underside pocket of a folded edge
  // trim. The separate .006 … .125 roof flashing is its only upper skin.
  const pocket=roof-.093;
  const pitch=(top-low)/7;
  const darkened=faceGlass;
  for(let i=0;i<18;i++){
    const x=i*w,r=x+w;
    front(x,r,.076,low,top,darkened);
    front(r,x,.117,low,top,clearPane);
    front(x,r,.071,top,pocket,transom);
    front(r,x,.146,top,pocket,inner);
    front(x,r,.026,podium,low,back?bronzeTrim:marble);
    front(r,x,.158,podium,low,inner);
    box(x-.026,-.012,podium,x+.024,.219,pocket,mullion);
    box(x-.014,-.023,podium,x+.014,.008,pocket,bronzeTrim);
  }
  for(let j=0;j<=7;j++){
    const z=low+pitch*j;
    box(0,-.014,z-.045,n,j%2?.216:.329,z+.043,mullion);
    box(0,-.022,z-.011,n,.014,z+.017,bronzeTrim);
    if(j%2===0&&j) {
      for(let i=0;i<18;i+=3){
        const l=i*w,r=(i+3)*w;
        tube(p(l,.203,z),p((l+r)*.5,.69,z),.041,nickel,6);
        tube(p((l+r)*.5,.69,z),p(r,.203,z),.041,nickel,6);
        tube(p(l,.706,z),p(r,.706,z),.052,steel,6);
      }
    }
  }
  box(0,-.075,podium-.026,n,.276,podium+.022,bronzeTrim);
  const cap=roof-.032;
  box(0,-.054,roof-.107,n,.009,cap,bronzeTrim);
  box(0,.121,roof-.107,n,.264,cap,bronzeTrim);
  box(n-.059,-.021,podium,n+.013,.261,pocket,mullion);
  for(const k of [2,7,12,16])emitter(p(k*w,back?1.355:1.226,podium-.299),8.133,20.694,0xffd18a,4);
  if(!back){
    bed(0,n,3.001,-.043,podium-.023,dark);
    for(let i=1;i<=131;i++) {
      const x=i*n/132;
      box(x-.009,0,podium-.036,x+.008,3.01,podium-.021,mosaic);
    }
    for(let j=1;j<9;j++){
      const x=j*n/9;
      rod(p(x,1.205,podium-.033),p(x,1.205,podium-.092),.146,mullion,10);
      rod(p(x,1.205,podium-.092),p(x,1.205,podium-.104),.129,illuminated,10);
    }
  }
}
function curtainWall(){
  group('Bell Trinity Square • 483 Bay entrance and back glazing');
  endScreen(frontWest,frontEast,false);
  endScreen(rearEast,rearWest,true);
  span(point(0,3),point(width,3),()=>entry(0,width,mainAxis));
  span(rearEast,rearWest,()=>entry(0,width,width-gardenAxis,podium,true));
  // Sign on the blind point to the west of the glass.
  span(shell.north[4],frontWest,n=>{
    type('483',n*.656,-.145,6.127,2.123,1.069,mullion,1,.153,bronzeTrim);
  });
}
// The south wing cuts the walk to James Street. A separate door module
// faces the service lane so the lower passage does not terminate at glass.
export function eastEntry(){
  const u=doorLines[2][0];
  span(point(u,37.426),point(u,49.175),n=>entry(0,n,jamesAxis-37.426));
}
function lifts(){
  group('Bell Trinity Square • six-sided glazed lifts and guides');
  const core=shell.lift;
  for(let i=1;i<=30;i++){
    const a=core[i+1],b=core[i],f=bay(a,b),{n,front,box,bed}=f;
    if(i===1||i===30) {
      box(0,0,podium,n,.416,roof,quartz[2]);
      continue;
    }
    const faceIndex=[5,9,13,18,22,26].indexOf(i);
    const across=faceIndex!==-1;
    const col=across?mirrored:i%2?smoked:polished;
    for(let j=0;j<8;j++){
      const z=lobby+(roof-lobby)*j/8,t=lobby+(roof-lobby)*(j+1)/8;
      front(0,n,.038,z,t,col);
      if(across) {
        front(0,n,.438,z,t,dark);
        box(.014,.231,z,.091,.346,t,bronzeTrim);
        box(n-.092,.231,z,n-.018,.346,t,bronzeTrim);
        if(j===[3,1,5,2,0,6][faceIndex]) {
          front(.057,n-.053,.218,z+.136,t-.146,inner);
          front(.101,n-.104,.213,z+.286,z+1.832,vision);
          front(.04,n-.039,-.029,z+.121,z+.206,bronzeTrim);
          front(.04,n-.039,-.029,z+2.012,z+2.076,led);
          front(.146,n-.153,.21,z+1.694,z+1.752,warm);
        }
      }
      box(-.025,-.029,z,.031,.164,t,nickel);
      box(0,-.027,z,n,.106,z+.062,transom);
      if(across){
        front(n*.489,n*.511,-.012,z+.029,t-.021,transom);
        const r=d=>new M(d,.541);
        const s=j%2===1?z+1.793:z+1.673;
        box(.014,-.037,s,n-.003,.105,s+.052,mosaic);
        if(j%2===1){
          front(.061,n-.064,.022,z+.218,s-.213,polished);
          front(.071,n-.073,.014,z+.302,z+.341,bronzeTrim);
        }
        if((j+faceIndex)%3!==0){
          front(.063,n-.064,.026,t-.313,t-.127,led);
          front(.076,n*.251,.018,t-1.213,t-.349,inner);
        }
        for(const u of [n*.166,n*.832])
          front(u-.015,u+.015,.012,z+.084,t-.031,r(0x9b9d94));
      }
      if(!across&&n>.715){
        const count=Math.ceil(n/.267);
        for(let k=1;k<count;k++)front(n*k/count-.011,n*k/count+.012,.031,z+.06,t,nickel);
      }
    }
  }
  plate(core.slice(2,31),lobby+.058,gasket);
  span(frontWest,frontEast,()=>{
    const x=10.201;
    for(let i=0;i<3;i++){
      const y=44.684+2.223*i;
      B(x-.161,y-.983,lobby,x+.083,y+.982,3.443,mosaic);
      B(x-.227,y-.879,lobby,x+.006,y+.879,3.139,bronzeTrim);
      B(x-.239,y-.017,lobby,x-.204,y+.017,3.14,mullion);
      for(const h of [1.191,1.318])rod(v(x-.253,y+.963,h),v(x-.281,y+.963,h),.022,led,8);
      B(x-.258,y-.334,3.201,x-.227,y+.334,3.367,transom);
    }
  });
}
function barrel() {
  group('Bell Trinity Square • atrium bridges, soffits and hanging steel');
  const m=new M(0xe8e2d5,.0212);
  const well=ccw(shell.bridge);
  plate(well,roof-.651,m,true);
  span(frontWest,frontEast,()=>{
    const w=width,h=roof-.651;
    for(const [i,y]of [2.843,13.786,24.844,35.677,46.584].entries()){
      const a=i===0?1.472:y-2.426,b=y+2.404;
      B(.149,a,h-.105,w-.148,b,h,slats);
      const n=Math.round((b-a)/.121);
      for(let k=0;k<n;k++){
        const d=a+(b-a)*(k+.5)/n;
        B(.211,d-.026,h-.149,w-.202,d+.029,h-.091,bronzeTrim);
      }
      for(let k=0;k<6;k++){
        const x=1.833+3.947*k;
        B(x-.038,a,h-.182,x+.039,b,h-.116,aluminium);
      }
    }
    for(const [j,d]of [8.53,19.36,30.17,41.171].entries()){
      const width=j===3?3.311:3.728;
      const a=d-width*.5,b=d+width*.5;
      B(.162,a,h-.787,w-.171,b,h,porcelain);
      B(.171,a-.032,h-.017,w-.179,b+.033,h,mosaic);
      for(const q of [a+.133,b-.151]){
        B(.236,q-.028,h-.815,w-.243,q+.023,h-.777,mosaic);
        for(let k=0;k<12;k++) {
          const x=.732+1.861*k;
          B(x-.008,a,h-.806,x+.007,b,h-.778,inner);
        }
      }
      for(let k=0;k<10;k++){
        const x=1.293+2.353*k;
        pole(x,d,h-.847,h-.781,.176,mullion,14);
        pole(x,d,h-.856,h-.838,.127,j===1||j===2?led:warm,14);
      }
    }
    for(const y of [4.162,15.161,25.988,37.134,47.983]){
      for(const side of [0,1]){
        const x=side?w-.269:.274;
        B(x-.116,y-.057,h-1.226,x+.118,y+.074,h,nickel);
        tube(v(x,y,h-1.114),v(x+(side?-2.531:2.531),y+.851,h-.631),.052,bronzeTrim,7);
      }
    }
    for(let j=0;j<3;j++){
      const y=8.83+j*4.796,z=8.054+j*7.695;
      B(.006,y,z-.719,w-.006,y+3.864,z,m);
      B(.021,y-.054,z-.104,w-.019,y+3.921,z+.065,bronzeTrim);
      // The bridge line is luminous from Bay. Recess the trim and
      // wash the visible soffit without filling the open shaft.
      for(const t of [y-.036,y+3.9]){
        B(.157,t-.017,z-.794,w-.157,t+.03,z-.738,bronzeTrim);
        B(.166,t+.004,z-.819,w-.164,t+.069,z-.797,illuminated);
      }
      for(let k=0;k<8;k++){
        const x=k*w/8;
        B(x+.042,y+.161,z-.732,x+w/8-.031,y+3.713,z-.714,honey);
      }
      for(const x of [w*.196,w*.504,w*.817])emitter(v(x,y+1.673,z-.934),9.771,17.412,0xffdc9c,4);
      for(const q of [y+.601,y+3.277])for(let k=0;k<11;k++){
        const x=1.192+k*2.113;
        pole(x,q,z-.791,z-.71,.12,slats,12);
        pole(x,q,z-.8,z-.788,.089,j===0?warm:led,12);
      }
      B(w*.5-.076,y+.01,z-.758,w*.5+.081,y+3.841,z-.714,mosaic);
      for(const d of [y+.074,y+3.768]) {
        const f=bay([.04,d],[w-.04,d]);
        double(f,0,w-.081,0,z+.037,z+1.105,guard);
        f.box(0,-.071,z+1.068,f.n,.071,z+1.142,bronzeTrim);
        for(let i=1;i<=13;i++)f.box(i*w/14-.011,-.024,z,i*w/14+.009,.025,z+1.104,steel);

      }
    }
    // The hanging composition is represented by its observed envelope
    // and material. The precise member angles have not been surveyed.
    const bars=[
      [[7.981,28.3,13.65],[17.391,38.87,22.248]],
      [[18.13,26.832,17.31],[7.26,38.02,20.134]],
      [[14.672,33.91,10.69],[9.239,33.812,24.831]],
      [[6.72,37.32,16.12],[18.873,34.88,23.291]],
      [[10.087,39.782,12.65],[15.283,29.94,23.421]],
    ];
    for(const [a,b]of bars){
      tube(v(...a),v(...b),.134,aluminium,12);
      for(const [x,y,h]of [a,b])tube(v(x,y,h),v(x,y,roof-.641),.009,steel,4);
    }
  });
}
export function bellGlass(){curtainWall();eastEntry();lifts();barrel()}
