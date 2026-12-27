import {M,B,v,quad,rod,panel,glazing,cream,zinc,lead,brass,oak,pair,ash,tri,X,Y,Z,face,emitter} from '../bloor/detail.js';
import {Wall} from '../design.js';
import {typeLine} from './shop-type.js';

export const colour=(c,g=.0219)=>new M(c,g);
export const metal=colour(0x373634,.4),ebony=colour(0x211f22,.39),bone=colour(0xf6efe1,.28),pot=colour(0x955238,.0214),
  walnut=colour(0x603f2d,.0218),maple=colour(0xc6996e,.0218),lemon=colour(0xefbc45),wine=colour(0xad2930),jade=colour(0x19503d),
  luminous=colour(0xfff4d9,1.67),glass=glazing(-7),leaf=colour(0x528048),olive=colour(0x839740),cool=colour(0xc1edff,1.37);
export const paints=[0x30647d,0xdc6435,0xe5b646,0x376451,0xdbbcb0,0xba2e49,0xa97a48,0xf3e3bf,0x774165,0x585344,0x419699,0x8199ae].map(x=>colour(x));
export function bar(x,y,z,h,r,m,n=7,r2=r){rod(v(x,y,z),v(x,y,z+h),r,m,n,r2);}
export function disc(x,y,z,r,m,n=16,s=1){
  const p=i=>v(x+r*Math.cos(i*Math.PI*2/n),y,z+r*s*Math.sin(i*Math.PI*2/n));
  for(let i=0;i<n;i++)tri(v(x,y,z),p(i),p(i+1),m);
}
export function loop(x,y,z,r,th,m,n=18,s=1){
  const p=(i,u)=>v(x+u*Math.cos(i*Math.PI*2/n),y,z+u*s*Math.sin(i*Math.PI*2/n));
  for(let i=0;i<n;i++)quad(p(i,r),p(i+1,r),p(i+1,r-th),p(i,r-th),m);
}
export function globe(x,y,z,r,m,n=7,shape=1){
  const p=(j,i)=>{
    const a=i*Math.PI*2/n,d=j*Math.PI/4;
    return v(x+Math.cos(a)*r*Math.sin(d),y+Math.sin(a)*r*Math.sin(d),z-Math.cos(d)*shape*r);
  };
  for(let j=0;j<4;j++)for(let i=0;i<n;i++)quad(p(j,i),p(j,i+1),p(j+1,i+1),p(j+1,i),m);
}
export function frame(a,b,y,z,h,t,m,depth=.06){
  B(a,y,z,b,y+depth,z+t,m);B(a,y,h-t,b,y+depth,h,m);
  for(const x of [a,b-t])B(x,y,z+t,x+t,y+depth,h-t,m);
}
const materials={
  alloy:0xaaa9a6,bronze:0x4d3c30,brick:0x803f2e,walnut:0x6f422d,ivory:0xf8f6e7,pale:0xc8ad88,
  steel:0x2b2a29,jade:0x164941,leaf:0x527b4a,azure:0x4b8f92,stone:0x9c8370,tile:0xebe6dd,
  brass:0xb69967,pink:0xe99c9d,timber:0x886047,blue:0x203549,claret:0x852129
};
const f=new Wall(0,1);
function pilaster(a,b,h,p){
  const m=p.shell,span=b-a;
  B(a,-.063,.133,b,.328,h,m);
  B(a,-.109,.159,b,.345,.328,lead);
  if(p.frame==='stone'||p.frame==='brick'){
    const modules=Math.ceil((h-.391)/(p.frame==='stone'?.36:.089));
    for(let i=0;i<modules;i++){
      const z=.329+i*(h-.39)/modules;
      B(a+.005,-.094,z,b-.005,.095,z+(h-.39)/modules-.008,m);
    }
    B(a-.008,-.152,h-.117,b+.008,.236,h-.039,p.frame==='brick'?lead:cream);
  }else if(p.joinery){
    for(const x of [a+.008,b-.032])B(x,-.1,.33,x+.024,.008,h,m);
    for(const z of [.372,.459,h-.096])B(a,-.126,z,b,.091,z+.039,m);
    if(span>.216)frame(a+.052,b-.052,-.083,.656,h-.24,.024,m);
  }else{
    B(a+.016,-.097,.311,b-.016,.127,h-.026,m);
    for(let i=.442;i<h;i+=.824)disc(a+span*.5,-.101,i,.009,zinc,6);
    B(b-.009,-.102,.312,b,.27,h-.026,metal);
  }
}
function knee(a,b,p){
  const {sill:s,frame:style,shell:m,detail}=p;
  if(s<.235)return;
  B(a,-.033,.128,b,.356,s-.016,p.joinery?m:style==='tile'?ebony:lead);
  if(detail==='checker'){
    const n=Math.round((b-a)/.292),pitch=(b-a)/n,h=(s-.283)/2;
    B(a,-.057,.193,b,.022,s-.056,bone);
    for(let i=0;i<n;i++)for(let j=0;j<2;j++){
      const x=a+(i+.5)*pitch,z=.225+(j+.5)*h;
      quad(v(x-.491*pitch,-.062,z),v(x,-.062,z-h*.494),v(x+.491*pitch,-.062,z),v(x,-.062,z+h*.494),p.sign);
    }
  }else if(style==='tile'){
    const n=Math.max(1,Math.round((b-a)/.132)),k=Math.max(1,Math.round((s-.196)/.135));
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){
      const u=a+i*(b-a)/n,z=.166+j*(s-.196)/k;
      panel(u+.003,u+(b-a)/n-.003,-.04,z,z+(s-.196)/k-.005,m);
    }
  }else if(p.joinery&&s>.43){
    const n=Math.max(1,Math.ceil((b-a)/1.1));
    for(let i=0;i<n;i++)frame(a+i*(b-a)/n+.041,a+(i+1)*(b-a)/n-.041,-.079,.228,s-.062,.034,m);
  }else{
    for(let x=a+.031;x<b-.05;x+=.727)B(x,-.051,.18,x+.012,.031,s-.026,p.sash);
  }
  B(a,-.099,s-.051,b,.33,s+.021,p.joinery?m:zinc);
  B(a,-.12,s-.066,b,-.07,s-.045,p.sash);
}
function windowBank(a,b,n,p){
  const {head:h,sill:s,frame:style,display,sash,sashTint}=p;
  knee(a,b,p);
  const timber=p.joinery,th=timber?.078:style==='alloy'?.049:.06;
  const t=display==='pub'?3.33:timber?h-.389:style==='steel'?h-.31:2.413;
  const divided=h>3.32||['cafe','drapes','pub','suits','blinds','rail','monocle'].includes(display);
  const cuts=[a];
  for(let i=1;i<n;i++){
    let value=i/n;
    if(display==='garden'||display==='art')value=i===1?.27:value;
    if(display==='rail'&&n===2)value=.42;
    if(p.no===471&&a>p.axis&&n===2)value=(p.mid-a)/(b-a);
    if(display==='drapes'&&n===4)value=[.174,.586,.809][i-1];
    cuts.push(a+(b-a)*value);
  }
  cuts.push(b);
  for(let j=0;j<n;j++){
    const left=cuts[j],right=cuts[j+1],span=right-left;
    f.glass(left,right,.117,s+.018,divided?t:h,1,th*.77,sashTint);
    if(divided)f.glass(left,right,.132,t,h,display==='pub'||span>2.91?2:1,th*.71,sashTint);
    if(timber){
      for(const y of [.006,.029])B(left,y,s+.061,left+.019,.095,h-.039,sash);
      if(divided)B(left,-.019,t-.035,right,.127,t+.039,sash);
    }
    if(display==='cafe'){
      // Twin pleated half curtains held apart by individual brass poles.
      const nfolds=Math.ceil(span/.061);
      for(let i=0;i<nfolds;i++){
        const l=left+span*i/nfolds,r=l+span/nfolds;
        quad(v(l,.172+.044*(i%2),s+.058),v(r,.216-.044*(i%2),s+.058),
          v(r,.216-.044*(i%2),1.729),v(l,.172+.044*(i%2),1.729),bone);
      }
      rod(v(left,.19,1.765),v(right,.19,1.765),.014,brass,6);
      for(let x=left+.061;x<right;x+=.164)bar(x,.192,1.71,.061,.007,brass,4);
    }
    if(display==='blinds'||display==='drapes'){
      if(display==='blinds'){
        for(let j=0;j<17;j++)B(left+.047,.193,t-.078-j*.039,right-.046,.227,t-.055-j*.039,oak);
        rod(v(right-.081,.238,t-.814),v(right-.081,.238,t-.058),.008,lemon,4);
      }else if(j===0||j===n-1){
        for(let i=0;i<8;i++){
          const x=left+i*span/8;
          quad(v(x,.21+.05*(i%2),s),v(x+span/8,.26-.05*(i%2),s),
            v(x+span/8,.26-.05*(i%2),t),v(x,.21+.05*(i%2),t),bone);
        }
      }
    }
    if(display==='privacy'||display==='screen'&&p.fit==='herbal'||display==='wax'){
      for(let j=0;j<11;j++)panel(left+.05,right-.05,.112,s+.104+j*.101,s+.191+j*.101,j===3?p.sash:bone);
    }
    if(display==='pub'){
      for(let i=0;i<9;i++){
        const x=left+span*(i+.5)/9;
        bar(x,-.173,s,.704,.014,ebony,4);
        bar(x,-.173,s+.707,.09,.044,ebony,4,.004);
        loop(x,-.188,s+.397,.083,.012,ebony,9,1.78);
      }
      B(left,-.192,s+.654,right,-.144,s+.697,ebony);
      typeLine('PAUPERS',(left+right)/2,.099,2.443,span*.8,.396,brass,3,.008);
    }
  }
}
// Hinge, closer and lock at the edges of each separate leaf. Profiles
// follow the construction of the storefront. Unmeasured hardware is inferred.
function doorLeaves(p,height){
  const {axis:x,d,width,count,sash,sashTint,fit}=p;
  const traditional=p.joinery||['pub','brasserie','tavern','bistro'].includes(fit);
  const barPull=['coffee','spa','clinic','books','boutique','dental','office','bank','salon','bakery'].includes(fit);
  const bright=traditional?brass:p.frame==='steel'?metal:zinc;
  const left=x-width*.5,right=x+width*.5,top=.182+height;
  for(const u of [left-.022,right+.022])B(u-.022,d-.074,.182,u+.022,d+.086,top+.048,sash);
  B(left,d-.062,top,right,d+.077,top+.048,sash);
  for(let j=0;j<count;j++){
    const a=left+j*width/count+.004,b=a+width/count-.008,dir=j%2?-1:1;
    const hinge=dir>0?a:b,edge=dir>0?b:a,lock=edge-dir*.079;
    f.glass(a,b,d,.182,top,1,traditional?.073:.052,sashTint);
    B(a+.045,d-.055,.227,b-.045,d+.054,.347,sash);
    B(a+.081,d+.048,1.143,b-.081,d+.091,1.197,metal);
    for(const z of [.417,1.214,top-.237]){
      B(hinge-.027,d-.067,z,hinge+.027,d-.053,z+.12,bright);
      bar(hinge,d-.072,z-.016,.15,.012,bright,6);
      for(const t of [.011,.097])bar(hinge,d-.072,z+t,.008,.014,metal,6);
    }
    // Hydraulic arm and shoe fitted behind the head.
    const u=hinge+.218*dir;
    B(u-.136,d+.038,top-.125,u+.136,d+.127,top-.043,metal);
    rod(v(u,d+.108,top-.046),v(u+.089*dir,d+.231,top-.021),.011,zinc,5);
    rod(v(u+.089*dir,d+.231,top-.021),v(u+.274*dir,d+.055,top+.016),.01,zinc,5);
    if(traditional){
      const t=edge-.115*dir;
      B(t-.044,d-.085,.912,t+.044,d-.028,1.482,bright);
      for(const z of [.94,1.453])disc(t,d-.089,z,.009,metal,6);
      for(const z of [1.071,1.364])rod(v(t,d-.081,z),v(t,d-.168,z),.018,bright,8);
      for(let k=0;k<7;k++){
        const pt=i=>v(t,d-.159-.027*Math.sin(Math.PI*i/7),1.071+i*.042);
        rod(pt(k),pt(k+1),.021,k===3?walnut:bright,7);
      }
    }else if(barPull){
      const t=edge-.152*dir,z=fit==='clinic'||fit==='dental'?1.01:.789,end=fit==='coffee'?1.689:1.901;
      for(const h of [z+.065,end-.065])rod(v(t,d-.029,h),v(t,d-.139,h),.013,bright,7);
      bar(t,d-.14,z,end-z,.019,bright,8);
      for(const h of [z,end-.02])bar(t,d-.14,h,.016,.021,metal,7);
    }else{
      const c=edge-dir*.132,g=edge-dir*Math.min((b-a)*.68,.612);
      B(a+.033,d-.039,1.098,b-.033,d+.046,1.229,sash);
      for(const t of [c,g])rod(v(t,d-.037,1.166),v(t,d-.142,1.166),.024,bright,7);
      rod(v(c,d-.144,1.166),v(g,d-.144,1.166),.024,bright,9);
    }
    B(lock-.038,d-.067,.786,lock+.036,d+.038,.894,sash);
    disc(lock,d-.071,.841,.031,bright,12);
    B(lock-.003,d-.078,.826,lock+.003,d-.071,.857,ebony);
  }
}
function vestibule(p){
  const {l,r,d,head:h,sash,m,n,width,count,sashTint,axis:x,no,sliding}=p;
  const height=sliding?2.238:p.joinery?2.172:p.frame==='stone'?2.319:2.194;
  const top=.182+height+.048;
  for(const [j,u]of [l,r].entries()){
    if(no===412&&j){
      B(u-.046,.036,.167,u+.046,d+.113,p.sill,sash);
      B(u-.046,.036,h-.129,u+.046,d+.113,h,sash);
      quad(v(u,d,p.sill),v(u,.036,p.sill),v(u,.036,h-.067),v(u,d,h-.067),glass);
    }else B(u-.046,.036,.167,u+.046,d+.113,h,sash);
    if(d>.54&&(j?m:n)){
      // Deep cheek of the recess, with an inset horizontal kick rail.
      const t=u+(j?.036:-.036);
      const y1=.069,y2=d+.034,s=p.sill;
      // Solid edge stops and a metal-lined upper reveal.
      for(const yy of [y1,y2])B(t-.052,yy,.181,t+.052,yy+.026,h,p.shell);
      for(const zz of [s,top])B(t-.061,y1,zz,t+.061,y2,zz+.029,zinc);
    }
  }
  B(l,-.138,.149,r,d+.169,.189,ash);
  B(l+.072,.041,.191,r-.072,d+.04,.196,metal);
  for(let u=l+.121;u<r-.1;u+=.082)B(u,.093,.195,u+.014,d+.024,.201,lead);
  B(l,.006,h-.036,r,d+.121,h+.081,p.joinery?p.shell:lead);
  if(d>.47)bar(x,d*.52,h-.062,.029,.081,luminous,9);
  if(sliding){
    f.glass(l+.047,x,d,.192,top,1,.058,sashTint);
    f.glass(x,r-.047,d+.061,.192,top,1,.058,sashTint);
    B(l,d-.17,top-.09,r,d+.15,top+.107,sash);
    B(x-.14,d-.217,top-.017,x+.14,d-.118,top+.063,ebony);
    for(const s of pair){
      const u=x+s*.51;
      B(u-.512,d-.059,.984,u+.512,d-.017,1.079,sash);
      tri(v(u-.107*s,d-.066,1.256),v(u+.135*s,d-.066,1.358),v(u-.107*s,d-.066,1.46),p.sign);
    }
  }else{
    doorLeaves(p,height);
    if(p.joinery)for(let j=0;j<count;j++){
      const u=x-width/2+j*width/count;
      B(u+.041,d-.082,.237,u+width/count-.041,d+.086,.593,sash);
      frame(u+.094,u+width/count-.094,d-.118,.304,.549,.022,sash);
    }
    const center=x+width*(count===2?.278:-.094);
    // Notices follow the tenant. Avoid assigning undocumented trading
    // times, ratings, inspections or delivery partners.
    if(p.name==='460'){
      // The closure notice is fitted with the former bakery counter.
    }else if(['bank','books','rx','tech','stationery','bulk','grocer','bottles','discount','post'].includes(p.fit)){
      const shade=p.joinery?bone:p.frame==='steel'?ebony:p.sign;
      const text=shade===bone?ebony:bone;
      B(center-.138,d-.034,1.301,center+.138,d-.007,1.641,shade);
      typeLine('HOURS',center,d-.043,1.583,.196,.036,text,1,0);
      for(let i=0;i<6;i++){
        panel(center-.105,center-.044,d-.038,1.346+i*.033,1.353+i*.033,text);
        panel(center+.004,center+.094-(i>3?.013:0),d-.038,1.346+i*.033,1.353+i*.033,text);
      }
      for(const t of [-.084,.084])disc(center+t,d-.044,1.326,.008,zinc,6);
    }
    else if(['fried','gyro','wok','slice','katsu','burger'].includes(p.fit)){
      const u=x-width*.252;
      for(const [j,m]of [wine,jade].entries()){
        const z=1.241+j*.158;
        B(u-.119,d-.041,z,u+.098,d-.024,z+.121,m);
        disc(u-.077,d-.045,z+.064,.021,bone,8);
        for(const t of [.038,.071])panel(u-.029,u+.07,d-.046,z+t,z+t+.013,bone);
      }
    }else if(['spa','dental','stairs','clinic','office'].includes(p.fit)){
      const w=Math.min(.27,width*.239);
      panel(center-w,center+w,d-.026,1.21,1.711,glazing(-8));
      for(let i=0;i<3;i++)panel(center-w,center+w,d-.03,1.768+i*.056,1.791+i*.056,cream);
      disc(center,d-.051,1.467,.067,p.sash,16);
    }else if(['brew','brasserie','pub','tavern','bistro'].includes(p.fit)){
      for(const s of pair)rod(v(center,d-.057,1.854),v(center+s*.16,d-.052,1.664),.005,brass,4);
      B(center-.187,d-.054,1.483,center+.185,d-.038,1.677,walnut);
      typeLine('PULL',center,d-.078,1.58,.277,.084,bone,2,.022);
    }else if(['sushi','ramen','gyoza','pho','bakery','tea'].includes(p.fit)){
      const u=x+(count>1?.325:-.254);
      B(u-.074,d-.042,1.141,u+.073,d-.02,1.385,cream);
      disc(u,d-.048,1.32,.037,p.sign,9);
      for(let k=0;k<3;k++)panel(u-.053,u+.043,d-.047,1.17+.028*k,1.181+.028*k,ebony);
    }
  }
  f.glass(l,r,d,top,h,sliding?2:1,.043,sashTint);
  const z=top+(h-top)*.41;
  const street=p.name==='ZAAD'?348:p.name==='CUPPA TEA'?346:p.name==='DUKE'||p.name==='DUKE BARBER SHOP'?344:p.name==='444'?444:p.name==='VALUE BUDS'?496:p.name==='FRESHII'?382:no;
  if(no===524){
    // The civic number is on the separate stair leaf, not both panes.
    B(l+.014,d-.128,top-.021,r-.013,d+.087,top+.031,zinc);
  }else if(no===412){
    typeLine('412',x,d-.135,z+.092,.691,.296,sash,0,.029);
    B(l+.064,d-.128,.831,r-.064,d+.039,1.071,metal);
  }else if(p.joinery){
    B(x-.214,d-.129,z-.105,x+.214,d-.059,z+.105,walnut);
    frame(x-.201,x+.201,d-.141,z-.094,z+.094,.012,brass,.021);
    typeLine(String(street),x,d-.15,z,.286,.117,cream,2,.019);
  }else if(['coffee','spa','office','dental','clinic','salon','books','bakery'].includes(p.fit)){
    typeLine(String(street),x,d-.079,z,.346,.129,bone,0,.017);
  }else{
    B(x-.229,d-.129,z-.091,x+.229,d-.059,z+.092,sash);
    typeLine(String(street),x,d-.143,z,.291,.108,p.frame==='ivory'||p.frame==='alloy'?ebony:bone,1,.014);
  }
  if(p.display==='pub'||p.fit==='office'||p.fit==='condo'||p.fit==='bank'||p.fit==='dental'){
    B(r-.031,.006,.854,r+.106,.068,1.203,lead);
    panel(r-.016,r+.086,.002,1.091,1.178,cool);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)disc(r+.002+.034*j,-.004,1.013-.032*i,.009,bone,6);
  }
}
function stair(a,b,h,p){
  B(a,-.012,.13,b,2.66,.171,lead);
  for(let i=0;i<12;i++){
    const y=.117+i*.229;
    B(a,y,.171,b,y+.233,.281+i*.167,walnut);
    B(a,y-.015,.266+i*.167,b,y+.01,.292+i*.167,zinc);
  }
  B(a,.106,.173,a+.099,2.942,h,metal);B(b-.084,.106,.173,b,2.94,h,metal);
  B(a,2.913,.165,b,3.04,h,ebony);
  for(const u of [a+.126,b-.118])rod(v(u,.204,1.173),v(u,2.568,2.941),.026,zinc,7);
  B(a,-.19,h-.52,b,.184,h,cream);
  for(const [j,label] of ['Presse','Internationale'].entries())
    typeLine(label,(a+b)/2,-.216,h-.127-j*.203,(b-a)*(j?.855:.521),.136,wine,3,.026,wine,.16);
}
export function millwork(p){
  const {a,b,n,m,l,r,trim,frame,head:h}=p;
  const c=materials[frame];
  p.joinery=['claret','walnut','timber','pale','jade','leaf','azure'].includes(frame);
  p.sashTint=frame==='brick'||frame==='tile'?0x383737:frame==='stone'?0x433b32:c;
  p.sash=colour(p.sashTint,p.joinery?.0218:.386);
  p.shell=colour(c,p.joinery?.0218:frame==='brick'?.0215:frame==='stone'?.0212:.38);
  p.sign=colour(p.colour,p.detail==='wood'?.0218:.0219);
  p.letter=colour(p.accent,p.accent>=0xed0000?1.56:.0219);
  // At 524 the stair is visible through the left leaf and the restaurant
  // door faces the other way inside the reveal. The second door serves the
  // same parcel. Keep the approach to the restaurant clear of its divider.
  const start=p.no===515?a+1.192:p.no===524?l-.094:a;
  if(p.no===515)stair(a,start,h,p);
  if(p.no===524){
    const u=a+.066,b=start-.046;
    const aggregate=colour(0xae9c87,.0214);
    // Return the roughcast around both exposed front corners. The narrow
    // left strip continues past the glass stair leaf to the stringer.
    B(a-.044,-.148,.134,u,3,h,aggregate);
    B(a-.044,-.149,.141,u+.012,.704,.328,ash);
    B(p.b-trim-.005,-.143,.183,p.b,.012,h,aggregate);
    B(p.b-trim-.009,-.153,.157,p.b,.017,.313,ash);
    for(const x of [a+.036,p.b-trim+.043])
      for(let j=0;j<61;j++){
        const s=x+Math.sin(j*2.569)*.017,z=.341+.0392*j;
        B(s-.012,-.151,z,s+.014,-.137,z+.008,j%3?ash:cream);
      }
    B(b,.013,.15,start+.017,3.19,h,zinc);
    for(let i=0;i<12;i++){
      const y=.998+i*.236,z=.322+i*.163;
      B(u,y,.154,b,y+.24,z,ash);
      B(u,y-.009,z-.021,b,y+.244,z,metal);
      B(u,y-.018,z-.023,b,y+.013,z,zinc);
    }
    const tile=colour(0x895443,.0214);
    B(u,-.152,.147,r,.966,.201,ash);
    for(let i=0;i<9;i++)for(let j=0;j<4;j++){
      const x=u+(r-u)*i/9,y=-.149+j*.216;
      B(x+.004,y,.2,x+(r-u)/9-.005,y+.21,.217,(i*7+j)%6?tile:colour(0x945747,.0214));
    }
    for(let i=0;i<6;i++)B(u,.078+i*.155,.213,b,.086+i*.155,.219,ash);
    // Shallow tiled return below the food poster ends at the east jamb.
    const stepEnd=p.b-trim;
    B(r,-.157,.143,stepEnd,.063,.207,ash);
    for(let i=0;i<10;i++){
      const x=r+i*(stepEnd-r)/10;
      B(x+.003,-.155,.168,x+(stepEnd-r)/10-.004,.028,.218,i%4?tile:colour(0x985843,.0214));
    }
    B(r+.009,-.116,.222,stepEnd-.012,-.058,p.sill+.035,bone);
    B(r+.033,-.13,p.sill-.035,stepEnd-.038,.122,p.sill+.035,zinc);
    for(const x of [a+.068,b-.014]){
      B(x-.009,-.141,.213,x+.007,.627,2.534,aggregate);
      for(let j=0;j<150;j++){
        const y=.231+.331*Math.sin(j*2.399),z=.26+(j*119%173)*.0129;
        B(x-.021,y,z,x+.011,y+.024,z+.019,j%3?ash:cream);
      }
    }
    B(u,.012,h-.054,b,1.083,h,metal);
    bar((u+b)/2,.471,h-.091,.044,.085,luminous,12);
    rod(v(u+.076,1,1.099),v(u+.076,3.325,2.722),.024,zinc,8);
    f.glass(u,b,.734,.214,2.433,1,.053,0xb9b9b1);
    f.glass(u,b,.72,2.433,h,1,.047,0xb9b9b1);
    B(u,.642,1.049,b,.752,1.142,zinc);
    typeLine('524',(u+b)/2,.618,2.16,.372,.15,ebony,0,.025,metal);
    for(const z of [1.196,1.517])B(b-.144,.558,z,b-.108,.707,z+.018,lead);
    B(b-.149,.544,1.181,b-.101,.566,1.562,zinc);
    B(p.r-.088,-.042,.198,p.r+.184,.017,.314,zinc);
    typeLine('OPEN',p.r+.048,-.045,.254,.204,.046,ebony,0,.012,lead);
    for(const s of [l+.124,r-.113]){
      B(s-.032,.039,2.484,s+.024,.947,2.522,metal);
      B(s-.047,.033,2.51,s+.034,.321,2.544,zinc);
    }
    // A bright inset edging is visible beside the dark glass.
    for(const u of [r+.038,p.b-trim-.041])B(u-.022,-.045,.384,u+.022,.121,h,cream);
  }
  if(p.no===512){
    const t=a+1.955,face=colour(0xc6bba9,.0214);
    // Narrow employee/service opening at the far west end. Model its own
    // door panel and head rather than extending the display through it.
    B(a,-.013,.153,t,.215,h,face);
    B(a+.046,-.068,.162,t,.012,.621,ash);
    const u=a+.647;
    B(u-.489,-.087,.163,u+.489,-.009,2.416,lead);
    B(u-.447,-.107,.178,u+.447,-.065,2.369,metal);
    B(u+.284,-.164,.99,u+.351,-.084,1.168,zinc);
    rod(v(u+.187,-.164,1.082),v(u+.311,-.161,1.082),.015,lead,7);
    for(const z of [.352,1.382,2.129])bar(u-.452,-.121,z,.101,.018,zinc);
    B(u-.449,-.138,.155,u+.457,.019,.19,zinc);
    p.trimWest=t-a;
  }
  const glassStart=p.no===512?a+p.trimWest:start+trim;
  for(const [u,v,k] of [[glassStart,l,n],[r,b-trim,m]]){
    if(!k||v-u<.381)continue;
    windowBank(u,v,k,p);
  }
  if(p.no!==512)pilaster(start,n?start+trim:l,h,p);
  pilaster(m?b-trim:r,b,h,p);
  vestibule(p);
  if(p.no===512){
    for(const [x1,x2]of [[glassStart,l],[r,b-trim]]){
      B(x1,.048,.997,x2,.089,1.057,p.sign);
      for(let x=x1+.202;x<x2-.21;x+=.642){
        disc(x,.047,1.026,.019,lemon,8);
        B(x+.046,.046,1.019,x+.144,.051,1.029,bone);
      }
    }
    for(const x of [l-.142,r+.142]){
      bar(x,-.218,.161,.898,.045,zinc,9);
      bar(x,-.218,1.059,.112,.057,p.sign,9);
      bar(x,-.218,.161,.038,.083,lead,9);
    }
  }
  if(p.no===463){
    // Myeongdong's photograph catches the west jamb of the cleaners,
    // its meter and two utility runs on the boundary with the restaurant.
    const mortar=colour(0x776154,.0214),brick=colour(0xb48260,.0215);
    B(r+.016,-.154,.151,b-.003,.028,h,mortar);
    for(let i=0;i<34;i++){
      const y=.179+i*.079,x=r+.024+(i%2)*.109;
      for(let j=-1;j<5;j++){
        const l=Math.max(x+j*.206,r+.021),u=Math.min(x+j*.206+.198,b-.008);
        if(u-l>.013)B(l,-.166,y,u,-.134,y+.072,(i+j)%7?brick:pot);
      }
    }
    for(const x of [b-.333,b-.272])bar(x,-.206,.183,2.712,.023,lead,7);
    B(b-.44,-.322,1.152,b-.129,-.165,1.507,metal);
    B(b-.424,-.337,1.211,b-.14,-.309,1.465,lead);
    disc(b-.29,-.356,1.321,.072,zinc,12);
    for(let i=0;i<3;i++){
      const x=b-.526+i*.133;
      bar(x,-.267,.131,.337,.038,zinc,8);
      bar(x,-.267,.438,.064,.058,metal,8);
    }
  }
  if(p.no===522){
    // The branch photo locates the two fixed panes and patty banner
    // west of the recessed entrance. Separate rail along the right reveal.
    const mark=colour(0x63272c,.0219);
    B(glassStart,-.126,2.328,l,-.027,2.784,bone);
    typeLine('BEEF PATTY - PLANTAIN',(glassStart+l)*.5,-.147,2.554,l-glassStart-.124,.204,mark,1,.023,mark);
    for(const z of [1.023,1.614])B((glassStart+l)*.5,.002,z,l,.124,z+.047,mark);
    for(const y of [-.023,.342,.71])bar(r-.068,y,.165,.872,.022,zinc,8);
    for(const z of [.566,1.028])rod(v(r-.068,-.029,z),v(r-.068,.764,z),.022,zinc,8);
    B(r+.029,-.044,.187,b-trim,.071,.483,metal);
    // A slim menu strip survives at the edge of the 520 photograph.
    B(b-.393,-.121,.439,b-.029,-.064,2.271,ebony);
    B(b-.377,-.132,.493,b-.048,-.117,2.236,lemon);
    typeLine('DAILY',b-.216,-.153,2.119,.269,.086,wine,0,.018,wine);
    for(let j=0;j<4;j++){
      const x=b-.215,z=1.872-.376*j;
      disc(x,-.146,z,.142,bone,16,.711);
      for(let i=0;i<11;i++){
        const t=i*2.398,r=.032*Math.sqrt(i);
        disc(x+Math.cos(t)*r,-.15-.001*i,z+Math.sin(t)*r*.59,.039,[pot,walnut,leaf,lemon][(i+j)%4],7,.76);
      }
      B(x-.104,-.147,z-.162,x+.104,-.139,z-.141,wine);
    }
  }
  p.windows=[[glassStart,l,n],[r,b-trim,m]].filter(([u,v,k])=>k&&v-u>.381).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]));
}
