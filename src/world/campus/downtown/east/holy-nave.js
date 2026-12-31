// Trinity Square: north/south nave elevations, transom stones and two
// different transepts. Median roof slopes measured independently on four
// east-west bands of the 2023 single-return class-6 survey.
import {
  M,B,v,tri,quad,span,slab,plate,strip,tube,rod,pole,TAU,group,
  warm,led,steel,brass,bronze,white,nickel,aluminium,ccw,near,disk,
} from './construction.js';
import {
  edge,front,westShoulder as W,naveWidth as R,ridge,plaza,sideAnchors,
  crossWest as L,crossEast as E,crossMid as C,north,south,southSteps,
  chancelEnd as D,
} from './holy-plan.js';
import {
  panel,skin,sill,end,bed,sloped,rubble,recess,frame,lancet,stainedWindow,archOrder,
  buff,burnt,stone,rock,weather,hidden,ivory,feldspar,light,inner,
  dark,trim,flash,drip,teak,iron,crimson,green,cream,lead,sky,chalk,
} from './holy-work.js';
import { mainDoor,historicPlate } from './holy-doors.js';

const cladding=new M(0x52483c,.0227),coffee=new M(0x403732,.436),
  oxidized=new M(0x48403e,.427),sheet=new M(0x686262,.438);
export function pier(x,h,shape=0,finial=false) {
  // The piers step back in plan as well as in depth. Sloping caps
  // include the side triangles visible from the lane by the cafe.
  const w=shape===0?1.163:shape===1?.872:1.322;
  const scales=shape===2?[1.152,1.103,.841,.721]:[.873,.825,.684,.508];
  const marks=shape===1?[.89,1.94,3.708,h-.522]:[.934,1.92,3.866,7.283,h-.077];
  let z=plaza-.091;
  for(const [i,q]of marks.entries()){
    const a=w*.5-i*.032,d=scales[Math.min(3,i)],b=x-a,r=x+a;
    if(i===0) {
      B(b,-d+.027,z,r,.046,q,rock);
      rubble(b,r,z,q,-d,7+shape);
    } else B(b,-d,z,r,.062,q,i<2?burnt:i===4?light:buff);
    if(i>=1&&i<marks.length-1){
      const u=i===1?.054:i===3?.228:.139;
      const t=i===3?.248:.164;
      const lo=(p,y)=>v(p,y,q),hi=(p,y)=>v(p,y,q+t);
      const a0=lo(b-.087,-d-.116),b0=lo(r+.087,-d-.116),
        c=hi(r-.042,-d+u),e=hi(b+.042,-d+u);
      B(b-.098,-d-.123,q-.084,r+.095,.018,q,trim);
      quad(a0,b0,c,e,flash);
      quad(lo(b-.087,.025),a0,e,hi(b+.042,.025),stone);
      quad(b0,lo(r+.087,.024),hi(r-.042,.024),c,stone);
      if(i>=2){
        B(b+.106,-d+u-.074,q+.08,r-.106,-d+u+.041,q+.229,cladding);
        sloped(b+.102,r-.105,-d+u-.117,-d+u+.063,q+.227,q+.411,trim);
      }
    }
    z=q-.016;
  }
  if(finial) {
    const r=.431,u=-.126;
    for(const [b,h,d,m] of [[edge-.473,edge+.236,r+.011,burnt],[edge+.218,edge+.441,r+.043,trim],
      [edge+.431,edge+.783,r-.015,buff],[edge+.772,edge+1.202,r-.073,weather],
      [edge+1.187,edge+1.341,r+.029,stone],[edge+1.331,edge+1.488,r+.009,buff],
      [edge+1.475,edge+1.55,r+.093,flash]]){
      const q=Array.from({length:8},(_,i)=>[x+d*Math.cos((i+.5)*TAU/8),u+d*Math.sin((i+.5)*TAU/8)]);
      slab(q,b,h,m,m,rock);
    }
  }
}
function downpipe(x,z=plaza+.093,h=edge-.011,d=.218) {
  const line=[v(x,-d-.197,z),v(x,-d,z+.223),v(x,-d,h-.449),v(x,-d-.136,h-.176),v(x,-d-.139,h)];
  for(let i=0;i<4;i++)tube(line[i],line[i+1],.066,oxidized,8);
  for(let k=0;k<5;k++){
    const h=z+.516+k*2.485;
    B(x-.1,-d-.068,h,x+.104,.026,h+.043,trim);
    for(const u of [x-.073,x+.074])rod(v(u,-d-.065,h+.018),v(u,-d-.086,h+.018),.011,brass,6);
  }
  tube(v(x,-d-.118,edge-.209),v(x,-d-.111,edge-.008),.096,lead,8);
}
function cornice(a,b,z=edge){
  B(a,-.105,z-.399,b,.125,z-.218,weather);
  B(a,-.203,z-.285,b,.051,z-.192,burnt);
  B(a,-.321,z-.194,b,.023,z-.052,trim);
  B(a,-.392,z-.122,b,.071,z+.043,flash);
  const n=Math.round((b-a)/.648);
  for(let k=0;k<n;k++){
    const x=a+(k+.5)*(b-a)/n;
    B(x-.074,-.29,z-.392,x+.07,.031,z-.161,coffee);
    B(x-.079,-.317,z-.274,x+.087,-.111,z-.164,drip);
  }
}
function wallSide(y,frontage) {
  const p=frontage?[[W,y],[L,y]]:[[L,y],[W,y]];
  span(...p,w=>{
    const anchors=sideAnchors.map(x=>frontage?x-W:L-x).sort((a,b)=>a-b);
    const heights=frontage?[4.436,4.384,4.373]:[4.397,4.391,4.415];
    const widths=frontage?[1.265,1.252,1.249]:[1.244,1.231,1.237];
    let low=0;
    for(let i=0;i<3;i++){
      const x=(anchors[i]+anchors[i+1])*.5,r=widths[i],z=heights[i],s=9.315-(i%2)*.052;
      skin(low,x-r,.153,edge);
      stainedWindow(x,z,s,r,1.541,2,edge,frontage?119+i:67+i);
      low=x+r;
    }
    skin(low,w,.153,edge);
    rubble(0,w,.171,.983,-.013,frontage?95:52);
    for(const h of [1.901,4.059]){
      sill(0,w,h,0,1.071);
      B(0,-.091,h-.109,w,.018,h-.043,weather);
    }
    cornice(0,w);
    for(const [i,q]of anchors.entries())pier(q,edge,i===0||i===3?2:0,i===0||i===3);
    for(const u of [anchors[1]-.73,anchors[2]+.746])downpipe(u);
  });
}
function spandrel(l,r,a,b,y=0) {
  const h=Math.min(a,b);
  if(Math.abs(a-b)<.001)return;
  const t=a<b?r:l;
  tri(v(l,y,h),v(r,y,h),v(t,y,Math.max(a,b)),buff);
  tri(v(r,y+.45,h),v(l,y+.45,h),v(t,y+.45,Math.max(a,b)),inner);
  quad(v(l,y,a),v(r,y,b),v(r,y+.45,b),v(l,y+.45,a),stone);
}
function heraldry(x,z,side,index) {
  const theme=side>0?[5,4,3][index]:index;
  const bronzeDark=new M(0x514331,.487),patina=new M(0x465249,.451),
    brassEdge=new M(0x9e8653,.487),red=new M(0x623e30,.454);
  const m=[bronzeDark,patina,oxidized,bronzeDark,red,patina][theme];
  const p=(u,t,d=0)=>v(x+.815*u+side*.58*t,-.311-d,z+.815*t-side*.58*u);
  const arc=(a,r,b=0)=>p(r*Math.cos(a),r*Math.sin(a),b);
  const line=(a,b,d=.017)=>tube(a,b,d,brassEdge,6);
  const square=theme===4;
  const shield=square?[[-.239,.219],[.239,.219],[.239,-.214],[-.239,-.214]]:
    [[-.221,.202],[.224,.202],[.211,.023],[.16,-.12],[.074,-.216],[0,-.246],[-.074,-.216],[-.164,-.12],[-.214,.023]];
  for(let i=0;i<shield.length;i++){
    const a=shield[i],b=shield[(i+1)%shield.length],c=p(...a,.037),d=p(...b,.037);
    tri(d,c,p(0,0,.041),m);
    quad(c,d,p(...b,-.191),p(...a,-.191),bronzeDark);
    line(c,d,.012);
  }
  if(theme===1||theme===5){
    // Visible strokes only. The two ciphers are not transcribed as text.
    const west=[
      [[-.168,.128],[-.168,-.067]], [[-.168,.017],[-.08,.123]],
      [[-.158,.026],[-.076,-.062]], [[.021,.124],[-.054,.124],[-.054,-.062],[.018,-.062]],
      [[-.052,.03],[.011,.03]], [[.055,-.056],[.052,.112],[.109,.033],[.157,.116],[.163,-.064]],
    ];
    const east=[
      [[-.193,.127],[-.173,-.048],[-.131,.046],[-.09,-.047],[-.062,.131]],
      [[.041,.114],[.014,.137],[-.027,.109],[-.025,.064],[.037,.014],[.034,-.039],[-.011,-.059],[-.033,-.047]],
      [[.079,-.061],[.079,.126],[.125,.126],[.166,.087],[.166,-.026],[.131,-.061],[.079,-.061]],
    ];
    for(const row of theme===1?west:east)for(let i=1;i<row.length;i++){
      line(p(...row[i-1],.062),p(...row[i],.062),.013);
    }
  }else if(square){
    for(const k of [-1,1])line(p(-.188,k*.166,.073),p(.189,-k*.166,.072));
    for(let i=0;i<4;i++){
      const a=TAU*i/4;
      line(arc(a,.081,.062),arc(a,.146,.091),.024);
      line(arc(a-.144,.121,.081),arc(a+.144,.121,.081));
    }
    rod(p(0,0,.073),p(0,0,.121),.045,brassEdge,7,.022);
  }else {
    const n=[6,0,9,8,0,0][theme];
    for(let i=0;i<n;i++){
      const a=i*TAU/n,r=i%2?.177:.235,T=arc(a,r,.119);
      const b=arc(a-.417,.106,.066),c=arc(a+.417,.106,.066),d=arc(a,.091,.143);
      tri(b,T,d,bronzeDark);tri(T,c,d,brass);tri(c,b,d,m);
      line(T,d,.014);
    }
    rod(p(0,0,.048),p(0,0,.161),.069,bronzeDark,8,.049);
    for(const k of [-1,1])line(p(-.046,k*.029,.167),p(.044,-k*.03,.168),.011);
  }
}
function battlement(w,southSide) {
  const x=w/2,top=16.953,base=edge;
  // Above the gable ends the stepped crest stands free of the slate roof.
  const ends=[0,.657,1.134,1.94,2.46,3.256,3.798,4.46,x];
  for(const k of [-1,1]){
    const nav=u=>k<0?u:w-u;
    const h=u=>top-(x-u)*.763;
    for(let j=0;j<ends.length-1;j++){
      const a=ends[j],b=ends[j+1];
      const l=Math.min(nav(a),nav(b)),r=Math.max(nav(a),nav(b));
      const layer=j===0?.583:j%2?.86:.484;
      const A=h(a)+layer,Bh=h(b)+layer;
      const p=k<0?A:Bh,q=k<0?Bh:A;
      skin(l,r,base,Math.min(p,q),buff);
      spandrel(l,r,p,q);
      B(l,.021,Math.min(p,q)-.121,r,.439,Math.min(p,q)-.093,light);
      for(const t of [l,r])if(j>0){
        const T=t===l?p:q;
        end(t,t===l?.449:0,t===l?0:.449,T-.452,T,weather);
      }
      const a1=v(l,-.054,p-.04),a2=v(r,-.054,q-.04),d=v(0,.553,0),f=v(0,0,.091);
      quad(a1,a2,a2.add(f),a1.add(f),lead);
      quad(a1.add(f),a2.add(f),a2.add(f).add(d),a1.add(f).add(d),flash);
    }
    const a=v(nav(.772),-.084,h(.772)-.179),b=v(nav(x),-.084,h(x)-.162);
    const shift=v(0,0,.271);
    const sink=v(0,-.055,0);
    if(k<0)quad(a,b,b.add(shift),a.add(shift),weather);
    else quad(b,a,a.add(shift),b.add(shift),weather);
    for(let i=0;i<3;i++){
      const u=v(0,-.057*i,i===0?-.125:i===1?.168:.238);
      tube(a.add(u),b.add(u),i===1?.063:.042,[coffee,stone,feldspar][i],6);
      tube(a.add(u),v(nav(.139),a.y-.044*i,a.z+.067*i),.049,lead,6);
    }
    for(let j=0;j<3;j++){
      const q=(j+.593)/3;
      const X=a.x+(b.x-a.x)*q,Z=a.z+(b.z-a.z)*q;
      if(southSide)heraldry(X,Z+.011,k,j);
      else B(X-.128,-.231,Z-.128,X+.129,.024,Z+.107,stone);
    }
  }
  for(const X of [.104,w-.103]){
    pier(X,edge+.694,2,true);
    pole(X,-.068,edge+1.437,14.072,.253,buff,8);
    for(const [z,r]of [[13.927,.337],[14.047,.384],[14.127,.349]])pole(X,-.069,z,z+.096,r,z>14.11?lead:stone,8);
  }
}
function transverseDoor(){
  span([L,south],[E,south],w=>{
    const x=w/2,z=southSteps[5],r=.918,s=3.187,H=1.091,R=r+.319,T=5.174;
    skin(0,x-R,.175,T);
    skin(x+R,w,.175,T);
    recess(x,R,z,s,H+.329,T,buff);
    mainDoor(x,z,s,r,H,.031,true);
    for(const [a,b]of [[0,x-R-.091],[x+R+.091,w]]){
      rubble(a,b,.167,1.014,-.011,2);
      for(const Z of [1.879,4.046])sill(a,b,Z);
    }
    const W=1.087;
    skin(0,x-W,T,edge);skin(x+W,w,T,edge);
    recess(x,W,T,10.162,1.207,edge,buff);
    lancet(x,T,10.162,W,1.207,2,2,23);
    frame(x,T,10.162,W,1.207,stone,.933);
    B(x-W-.047,-.116,T-.106,x+W+.054,.108,T+.029,flash);
    historicPlate(x-2.646,-.068,3.368,.918,.641);
    // Protective covering visible in the October 2026 south view.
    const shroud=new M(0x71695e,.0218),pale=new M(0x776e60,.0218);
    const tarp=(i,j)=>{
      const t=i/16,z=j/4;
      const sag=Math.sin(t*Math.PI);
      return v(x-W-.183+t*(2*W+.366),-.225-(1-z)*(.141*Math.sin(t*17.72+z*.815)**2+.047*sag),
        9.973+.056*Math.cos(i*2.43)*(1-z)+z*1.723-.146*(1-z)*sag);
    };
    for(let i=0;i<16;i++) {
      for(let j=0;j<4;j++){
        const a=tarp(i,j),b=tarp(i+1,j),c=tarp(i+1,j+1),d=tarp(i,j+1);
        quad(a,b,c,d,i%4?shroud:pale);
        if(!i||i===15){
          const q=!i?a:b,p=!i?d:c;
          quad(q,p,v(p.x,.078,p.z),v(q.x,.078,q.z),pale);
        }
      }
      const a=tarp(i,0),b=tarp(i+1,0);
      tube(a,b,.031,trim,5);
      const c=tarp(i,1).add(v(0,-.011,0)),d=tarp(i+1,1).add(v(0,-.011,0));
      tube(c,d,.012,coffee,5);
    }
    B(x-W-.241,-.261,11.651,x+W+.239,.026,11.737,cladding);
    battlement(w,true);
    for(const t of [-.071,.394]){
      B(t-.106,-.671,2.994,t+.189,-.601,3.601,cream);
      for(const q of [t-.064,t+.034])for(let j=0;j<5;j++)
        panel(q,q+.084,-.679,3.031+j*.103,3.117+j*.103,[crimson,lead,burnt,ivory][j%4]);
    }
  });
}
function northernTransept() {
  span([E,north],[L,north],w=>{
    const x=w/2,r=1.454,z=4.179,s=9.519;
    skin(0,x-r,.169,edge);skin(x+r,w,.17,edge);
    stainedWindow(x,z,s,r,1.858,3,edge,46);
    rubble(0,w,.183,1.026,-.012,71);
    for(const h of [1.897,4.032])sill(0,w,h);
    battlement(w,false);
    const endSpot=w-1.341;
    B(endSpot-.179,-.039,1.173,endSpot+.174,.012,1.679,steel);
    for(let i=0;i<9;i++)panel(endSpot-.159,endSpot+.165,-.049,1.201+i*.048,1.225+i*.048,trim);
  });
}
function returns() {
  // The north arm is accessible from the office-side court, the south
  // one turns into the low cafe wing. Keep their lanterns independent.
  for(const [a,b,i]of [
    [[L,-R],[L,south],0],[[L,north],[L,R],1],
    [[E,7.858],[E,north],2],
  ])span(a,b,w=>{
    const u=i===2?w*.563:w*.463;
    if(i===2){
      skin(0,u-.373,.161,edge);skin(u+.373,w,.161,edge);
      stainedWindow(u,6.148,9.816,.373,.617,1,edge,65,buff,1);
    }else skin(0,w,.153,edge,buff);
    rubble(0,w,.161,.987,-.024,13+i);
    for(const H of [1.887,4.04])sill(0,w,H);
    cornice(0,w);
    downpipe(i===1?w-.407:.422);
  });
  for(const sign of [-1,1]) {
    const A=[W,sign*R],B0=[W,sign*5.621],C0=[front,sign*5.621];
    for(const [a,b]of (sign<0?[[C0,B0],[B0,A]]:[[A,B0],[B0,C0]]))span(a,b,w=>{
      const t=a[0]===b[0]?edge:13.617;
      skin(0,w,.15,t,burnt);
      rubble(0,w,.158,.969,-.009,39);
      for(const h of [1.92,4.026,6.201])sill(0,w,h);
      if(t>edge)B(0,-.126,t-.117,w,.258,t+.021,lead);
      else{
        cornice(0,w);
        const z=x=>ridge-(sign>0?R-x:5.621+x)*.579;
        spandrel(0,w,z(0),z(w));
      }
    });
  }
}
export function nave(){
  group('Holy Trinity • south wall, counterforts, north lane and leaded windows');
  wallSide(-R,true);wallSide(R,false);returns();
  group('Holy Trinity • armorial south gable and north transept');
  transverseDoor();northernTransept();
}

