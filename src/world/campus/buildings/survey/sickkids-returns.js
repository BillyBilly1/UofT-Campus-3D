// The Hospital for Sick Children, 170 Elizabeth. City of Toronto 3D Massing
// and 2024/25 8cm orthos (EPSG:3857 bbox -8837488,5412420,-8837186,5412722).
// Contains information licensed under the Open Government Licence – Toronto.
// SickKids News, Elizabeth entrance and helipad photographs:
// https://www.sickkids.ca/siteassets/news/news-archive/news-generic-teaser-images/news-generic-sickkids-exterior-main-building-sign-1200x800.jpg
// https://www.sickkids.ca/siteassets/news/news-archive/2022/helipad-teaser.png
// Stair glazing, court openings, louvre spacing and room depths are inferred.
// No interior party wall is rebuilt against an existing axis-medical shell.
import {
  B, M, v, rod, quad, group, segment, place, plate, reveal, zinc, metal, light, lamp, aluminium, bronze,
} from '../axis-medical/components.js';
import { disc, rim } from '../../landscape/queens/grounds.js';
import { sickKidsRings } from '../../../../simulation/campus/sickkids-plan.js';

const clay = new M(0xa86448,.0215), copper = new M(0x945338,.0215), buff = new M(0x996c48,.0215);
const green = new M(0x558589,.42), verdigris = new M(0x87aba9,.43), frame = new M(0x2b3c44,.42);
const blue = new M(0x486370,-7), jade = new M(0x547b83,-6), grey = new M(0x798781,.27);
const screed = new M(0x736e67,.0214), tar = new M(0x4b484b,.0213), sill = new M(0xc6ad95,.0216);
const white = new M(0xeeeae2,.16), red = new M(0xad4639,.25), teal = new M(0x405963,.34);
const level = .07;

function parapet(f,h) {
  const w=f.width;
  f.ledge(0,w,h-.36,h+.12,-.16,.063,green);
  f.ledge(-.024,w+.024,h+.12,h+.19,-.21,.084,verdigris);
  f.panel(0,w,h-.404,h-.36,.015,frame);
  for(let x=.53;x<w-.04;x+=.515) f.panel(x-.015,x+.015,h-.36,h+.12,.074,verdigris);
}
function wall(f,a,b,z,h,m) {
  f.panel(a,b,z,h,0,m);
  if(z<.5) f.ledge(a,b,z,.49,-.02,.067,sill);
}
function door(f,a,b,z,h) {
  const t=z+2.385, c=(a+b)/2;
  f.panel(a,b,t,h,0,clay);
  reveal(f,a,b,z,t,{plane:-.22,depth:.89,glass:blue,frame,transom:.82,divisions:2,sill:false});
  f.ledge(a,b,z,z+.122,-.229,.044,metal);
  for(const x of [c-.136,c+.136]) f.ledge(x-.016,x+.016,z+.69,z+1.39,-.22,-.112,aluminium);
  f.ledge(a-.14,b+.14,t+.13,t+.28,-.031,.46,green);
  f.panel(c-.43,c+.43,t+.02,t+.098,.021,lamp);
}
// Double-height stair lights separated from the taller paired half-round
// glazing. Rear backing and curtain are inside the shaft, not on its face.
function stair(f,h,right) {
  const w=f.width;
  const a=right?w-3.36:.46,b=a+2.9;
  wall(f,0,a,level,h,copper);
  wall(f,b,w,level,h,copper);
  const e=right ? a-2.81 : b+.63;
  for(const z of [3.71,4.04,h-2.06]) f.ledge(0,w,z,z+.165,-.044,.132,sill);
  wall(f,a,b,level,4.23,copper);
  for(let j=0;j<4;j++) {
    const low=4.23+j*(h-4.23)/4,high=4.23+(j+1)*(h-4.23)/4;
    f.panel(a,b,low,low+.56,0,copper);
    f.panel(a,b,high-.42,high,0,copper);
    reveal(f,a,b,low+.56,high-.42,{divisions:2,transom:.5,glass:blue,plane:-.142,depth:1.45,frame});
    f.ledge(a,b,high-.602,high-.402,-.16,.092,metal);
    f.panel(a+.07,b-.07,low+.78,low+1.08,-1.296,sill);
  }
  // Fine vertical brick relief beside the stair glazing.
  for(const x of [a-.164,b+.164,e,e+.233]) f.ledge(x-.057,x+.057,4.23,h-.4,-.03,.088,clay);
}
function bow(f,a,b,lo,hi) {
  const p=(i,z,depth=0)=>f.at(a+(b-a)*i/6,z,.54*Math.sin(Math.PI*i/6)+depth);
  const mid=(a+b)/2;
  f.panel(a,b,lo,hi,-.926,teal);
  for(const x of [a,b]) {
    const k=x===b;
    quad(f.at(x,lo,k?0:-.93),f.at(x,lo,k?-.93:0),f.at(x,hi,k?-.93:0),f.at(x,hi,k?0:-.93),frame);
  }
  for(let j=0;j<8;j++) {
    const z=lo+(hi-lo)*j/8,h=lo+(hi-lo)*(j+1)/8;
    for(let i=0;i<6;i++) {
      const leaf=(s,t,d,m)=>quad(p(i+1,s,d),p(i,s,d),p(i,t,d),p(i+1,t,d),m);
      leaf(z,z+.74,0,j%2?green:teal);
      leaf(z+.74,h,0,i<3?jade:blue);
      for(const t of [z+.74,h-.072]) leaf(t,t+.069,.018,aluminium);
    }
    f.panel(a,b,z,z+.82,-.21,teal);
    f.panel(a+.15,b-.15,h-.31,h-.224,-.63,j%3===1?lamp:grey);
    quad(f.at(b,z,-.93),f.at(b,z),f.at(a,z),f.at(a,z,-.93),grey);
  }
  for(let i=0;i<=6;i++) rod(p(i,lo,.026),p(i,hi,.026),.038,frame,5);
  for(let i=0;i<6;i++) {
    const a0=f.at(mid,hi,-.04), b0=f.at(mid,lo,-.04);
    quad(a0,p(i+1,hi),p(i,hi),a0,green);
    quad(b0,p(i,lo),p(i+1,lo),b0,metal);
  }
}
function cheek(f,h,east) {
  const w=f.width, a=east?1.69:w-4.04, b=a+2.35;
  wall(f,0,a,level,h,clay);
  wall(f,b,w,level,h,clay);
  wall(f,a,b,level,3.97,clay);
  bow(f,a,b,3.97,h-1.75);
  f.panel(a,b,h-1.75,h,0,clay);
  f.ledge(0,w,h-1.625,h-1.404,-.013,.192,sill);
  f.ledge(0,w,3.59,3.743,-.104,.163,sill);
  const d=east?b+.52:a-1.43;
  for(let i=0;i<9;i++) f.panel(d+.106*i,d+.106*i+.046,4.1,h-1.724,.024,copper);
}
// Gerrard matches the twelve-storey w8022 spandrel datum. The end of
// the wing is stepped down and capped in standing-seam metal.
function gerrard(f,h,posts,west) {
  const w=f.width;
  const gap=west?1.87:1.28, end=w-(west?1.07:1.56);
  wall(f,0,gap,level,h,copper);
  wall(f,end,w,level,h,copper);
  const a=gap+.32, b=a+1.922;
  if(west) {
    wall(f,gap,a,level,3.66,clay);
    door(f,a,b,level,3.66);
    wall(f,b,end,level,3.66,clay);
  } else {
    f.panel(gap,end,level,1.006,0,copper);
    reveal(f,gap,end,1.006,3.27,{glass:jade,depth:.916,divisions:4,transom:.742,frame});
    f.panel(gap,end,3.27,3.66,0,copper);
  }
  f.ledge(0,w,3.47,3.68,-.06,.216,sill);
  for(let i=0;i<8;i++) {
    const z=3.66+i*3.59, cap=i===7?h:z+3.59;
    const low=z+1.062,top=z+2.989;
    f.panel(gap,end,z,low,0,copper);
    f.panel(gap,end,top,cap,0,copper);
    const dx=(end-gap)/posts;
    for(let k=0;k<posts;k++) {
      const x=gap+dx*k,y=x+dx;
      if(k) f.panel(x-.047,x+.047,low,top,0,frame);
      reveal(f,k?x+.047:x,k===posts-1?y:y-.047,low,top,{
        glass:blue,depth:.99,divisions:2,frame,plane:-.112,transom:i===7?.73:0,
      });
      if((k*3+i)%5===0) f.panel(x+.162,y-.376,top-.243,top-.167,-.918,lamp);
    }
    f.ledge(gap-.093,end+.093,top-.03,top+.062,-.14,.079,frame);
    if(i===5||i===7) f.ledge(0,w,top+.122,top+.241,-.037,.143,sill);
  }
  for(let k=0;k<=posts;k++) {
    const x=gap+(end-gap)*k/posts;
    if(k%2===0||k===posts) f.ledge(x-.101,x+.101,3.694,h-.373,-.032,.142,clay);
  }
}
function landing(f,h) {
  const w=f.width;
  wall(f,0,w,level,3.98,copper);
  for(let j=0;j<8;j++) {
    const z=3.98+j*(h-3.98)/8,t=3.98+(j+1)*(h-3.98)/8;
    f.panel(0,w,z,z+.84,0,copper);
    reveal(f,0,w,z+.84,t-.32,{glass:jade,depth:.811,divisions:2,frame});
    f.panel(0,w,t-.32,t,0,copper);
  }
  for(const x of [.068,w-.068]) f.ledge(x-.069,x+.069,level,h-.4,-.071,.061,green);
}
function service(f,h,low=level) {
  const w=f.width;
  f.panel(0,w,low,h,0,buff);
  for(let j=1;j<9;j++) f.ledge(0,w,h-j*3.51,h-j*3.51+.092,0,.073,sill);
  for(const z of [10.1,20.63,27.65]) {
    f.panel(.68,w-.68,z,z+1.26,.022,frame);
    for(let j=0;j<8;j++) f.ledge(.68,w-.68,z+j*.156,z+j*.156+.061,.016,.122,zinc);
  }
}
// East screen below the two twin-fan cells. Each changing lower
// boundary coincides with the existing Elm link or plant court.
function elm(f,z,side) {
  const w=f.width;
  const count=side?4:3, dx=(w-.714)/count;
  const jamb=.647;
  let floor=z;
  if(z===level) {
    wall(f,0,jamb,level,3.62,buff);
    const stop=jamb+dx-.58;
    if(f.n.y<0) door(f,jamb,stop,level,3.62);
    else wall(f,jamb,stop,level,3.62,buff);
    wall(f,stop,w,level,3.62,buff);
    floor=3.62;
  }
  for(let j=1;j<15;j++) {
    const s=.07+j*3.55;
    if(s<floor-.01) continue;
    const low=s+.881, top=s+2.79;
    f.panel(0,w,floor,low,0,buff);
    f.ledge(0,w,s-.076,s+.044,-.025,.106,sill);
    f.panel(0,jamb,low,top,0,buff);
    for(let k=0;k<count;k++) {
      const a=jamb+k*dx,b=a+dx-.58;
      f.panel(b,k===count-1?w:a+dx,low,top,0,buff);
      if(j===14 || (side && k===0)) {
        f.panel(a,b,low,top,0,frame);
        for(let r=0;r<12;r++) f.panel(a+.035,b-.035,low+.075+r*.15,low+.14+r*.15,.051,grey);
        f.ledge(a-.069,b+.069,low-.061,low+.023,-.01,.144,aluminium);
      } else {
        reveal(f,a,b,low,top,{frame:bronze,glass:blue,divisions:2,plane:-.161,depth:1.272});
        if((j+k*3)%5===1) f.panel(a+.068,b-.141,top-.237,top-.161,-1.09,lamp);
      }
    }
    floor=top;
  }
  f.panel(0,w,floor,52.46,0,buff);
  for(let k=0;k<=count;k++) {
    const x=.357+k*dx;
    f.ledge(x-.145,x+.145,z,51.89,-.025,.174,buff);
  }
  f.panel(0,w,52.46,53.15,0,metal);
  for(let x=.063;x<w;x+=.692) f.panel(x,x+.052,52.46,53.15,.038,zinc);
  f.ledge(0,w,53.15,57.49,-.07,.251,green);
  for(let x=.062;x<w-.026;x+=.158) f.panel(x,x+.042,53.15,57.49,.278,verdigris);
  f.ledge(0,w,57.49,57.61,-.214,.289,aluminium);
}
// Two pairs of fans. A separate collar, blades, hub, perforated guards,
// header pipes and raised grid behind the blue corrugated screen.
function cell(x,y) {
  B(x-2.87,y-3.51,57.55,x+2.87,y+3.51,60.13,grey);
  for(const s of [-1,1]) {
    const a=y+s*1.72;
    disc(x,a,1.49,1.49,60.16,frame,28);
    rim(x,a,1.464,1.464,60.13,1.464,1.464,60.51,aluminium,0,Math.PI*2,28);
    rim(x,a,1.37,1.37,60.51,1.37,1.37,60.13,metal,0,Math.PI*2,28);
    rim(x,a,1.474,1.474,60.516,1.37,1.37,60.516,zinc,0,Math.PI*2,28);
    const rot=(t,r)=>v(x+r*Math.cos(t),a+r*Math.sin(t),60.31);
    for(let i=0;i<7;i++) {
      const t=i*Math.PI*2/7;
      quad(rot(t,.146),rot(t+.15,1.296),rot(t+.43,1.224),rot(t+.67,.18),light);
    }
    rod(v(x,a,60.19),v(x,a,60.47),.27,aluminium,10);
    for(let j=-3;j<=3;j++) {
      const u=j*.378,r=Math.sqrt(1.44*1.44-u*u);
      rod(v(x+u,a-r,60.55),v(x+u,a+r,60.55),.019,zinc,5);
    }
    for(let j=-2;j<=2;j++) B(x-2.92,y+s*3.512-.052,58.97+j*.473,x+2.92,y+s*3.512+.032,59.038+j*.473,aluminium);
    const run=x+s*2.31;
    rod(v(run,y-3.38,60.27),v(run,y+3.38,60.27),.15,green,8);
    for(const yy of [y-3.38,y+3.38]) rod(v(run,yy,57.58),v(run,yy,60.27),.15,green,8);
  }
}
function fans() {
  place(v(1104.02,-782.21),v(.99985,.01732).unit(),()=>{
    for(let x=-4.84;x<5.1;x+=.77) B(x-.043,-14.76,57.502,x+.042,14.76,57.603,zinc);
    for(let y=-14.6;y<14.8;y+=.855) B(-5.1,y-.051,57.574,5.1,y+.054,57.636,aluminium);
    for(const x of [-5,5]) {
      for(let j=-6;j<=6;j++) B(x-.034,j*2.45-.031,57.53,x+.039,j*2.45+.036,58.56,metal);
      for(const h of [58.03,58.52]) B(x-.038,-14.78,h,x+.039,14.78,h+.064,aluminium);
    }
    for(const y of [-7.92,7.92]) cell(.04,y);
  });
}
// The cross points to true north. The deck, side paths and access hut
// follow the rotated south face of m2388. Its existing roof is at 56.78.
function helipad() {
  const p=v(1072.26,-782.845), right=v(45.6,.82).unit();
  place(p,right,()=>{
    const concrete=new M(0xc9b8a8,.0213);
    for(const y of [-14.92,14.92]) B(-18.62,y-.72,56.787,18.63,y+.72,56.862,white);
    for(const x of [-18.1,18.13]) B(x-.64,-14.2,56.787,x+.64,14.2,56.862,white);
    for(const y of [-1.229,1.229]) B(13.41,y-.104,56.794,17.64,y+.104,56.869,white);
    disc(0,0,13.62,13.62,56.896,concrete,66);
    for(const [r,d] of [[13.58,.692],[6.26,.234]]) rim(0,0,r,r,56.924,r-d,r-d,56.924,white,0,Math.PI*2,66);
    for(const x of [-17.36,17.36]) for(const y of [-11.81,11.81]) {
      B(x-.212,y-.147,56.85,x+.212,y+.147,57.108,metal);
      B(x-.101,y-.088,57.108,x+.101,y+.088,57.253,lamp);
    }
    // OID 142390 is the glazed connection between the landing deck and plant.
    B(19.21,-7.52,56.785,26.13,7.52,57.041,sill);
    B(19.21,-7.52,59.546,26.13,7.52,59.801,tar);
    B(25.92,-7.52,57.035,26.13,7.52,59.57,metal);
    for(const y of [-7.412,7.412]) B(19.217,y-.102,57.034,26.02,y+.102,59.551,metal);
    const f=segment([19.217,-7.507],[19.217,7.507]);
    reveal(f,0,f.width,57.041,59.546,{glass:blue,depth:4.42,divisions:9,transom:.811,frame:aluminium});
    for(const x of [6.24,8.774]) f.ledge(x-.048,x+.048,57.042,59.526,-.17,.096,metal);
  });
  place(p,v(.960474,-.27837).unit(),()=>{
    for(const [arm,reach,z,m] of [[1.59,4.679,56.951,white],[1.282,4.39,56.979,screed]]) {
      B(-arm,-reach,z-.018,arm,reach,z,m);
      B(-reach,-arm,z-.018,-arm,arm,z,m);
      B(arm,-arm,z-.018,reach,arm,z,m);
    }
    for(const x of [-.722,.722]) B(x-.143,-1.281,56.987,x+.143,1.281,57.012,red);
    B(-.58,-.165,56.987,.58,.165,57.012,red);
  });
  fans();
}
// 142330. Deep brick returns around the glazed Elizabeth entrance.
// Match the existing ward datum. Bay counts and interior shades are
// inferred from Elizabeth photographs, not a measured room schedule.
function elizabethReturn(f,h,side){
  const street=side===7, court=side===8;
  const w=f.width, p=street?1.51:court?1.83:1.22;
  const end=w-(street?1.36:court?1.58:1.92);
  const piers=street?[p,5.61,10.74,end]:court?[p,6.31,11.26,end]:[p,7.64,end];
  const z0=4.13, step=(h-.39-z0)/8;
  wall(f,0,p,level,h,copper);
  wall(f,end,w,level,h,copper);
  if(court){
    wall(f,p,p+.65,level,z0,clay);
    door(f,p+.65,p+2.76,level,z0);
    wall(f,p+2.76,end,level,z0,clay);
  }else{
    wall(f,p,end,level,1.03,clay);
    reveal(f,p,end,1.03,3.32,{glass:jade,depth:1.09,divisions:street?7:8,frame,transom:.72});
    f.panel(p,end,3.32,z0,0,copper);
  }
  f.ledge(0,w,3.83,4.025,-.08,.22,sill);
  for(let j=0;j<8;j++){
    const z=z0+j*step, t=z+step, low=z+.951,high=t-.608;
    f.panel(p,end,z,low,0,j===6?clay:copper);
    f.panel(p,end,high,t,0,clay);
    for(let k=1;k<piers.length;k++){
      const a=piers[k-1]+.175,b=piers[k]-.175;
      reveal(f,a,b,low,high,{plane:-.119,glass:street?jade:blue,depth:.94,frame,
        divisions:street?(k===2?3:2):court?3:4,transom:j===7?.716:0});
      if((k+j+(street?2:0))%3===0)
        f.panel(a+.24,b-.18,high-.244,high-.16,-.81,lamp);
    }
    f.ledge(p-.057,end+.057,low-.096,low,-.18,.084,green);
    if(j===2||j===6)f.ledge(0,w,t-.169,t-.076,-.05,.127,sill);
  }
  for(const x of piers){
    f.ledge(x-.175,x+.175,z0,h-.39,-.126,.132,clay);
    f.panel(x-.029,x+.029,z0,h-.39,.136,copper);
  }
  f.panel(p,end,h-.39,h,0,clay);
  parapet(f,h);
}
export function sickKidsReturns() {
  group('儿童医院临街翼与停机坪 · SickKids / Gerrard returns, Elizabeth stairs and Elm helipad');
  const roofs=[31.9,32.1,32.4,32.5,32.8,33,57.5,33.2];
  const edge=(j,i)=>{
    const p=sickKidsRings[j];
    return segment(p[i],p[(i+1)%p.length]);
  };
  for(const [j,p] of sickKidsRings.entries()) plate(p,roofs[j],j===6?tar:screed);
  const expose=(j,i,fn,lo=level)=>{
    const f=edge(j,i), h=roofs[j];
    if(fn) fn(f,h);
    else wall(f,0,f.width,lo,h,copper);
    parapet(f,h);
  };
  expose(0,0);
  expose(0,2);
  expose(0,3,(f,h)=>stair(f,h,false));
  expose(0,4,landing);
  expose(0,6);
  expose(1,0);
  expose(1,2,landing);
  expose(1,3,(f,h)=>stair(f,h,true));
  expose(1,5);
  expose(2,0,(f,h)=>cheek(f,h,true));
  // The western flank is visible only above the 17.50 m roof of w8017.
  expose(2,6,(f,h)=>{
    const a=1.66,b=f.width-1.54;
    f.panel(0,a,17.5,h,0,copper);
    f.panel(b,f.width,17.5,h,0,copper);
    for(let j=0;j<4;j++) {
      const z=17.5+j*3.72,t=j===3?h:z+3.72;
      f.panel(a,b,z,z+1.302,0,copper);
      reveal(f,a,b,z+1.302,z+3.093,{glass:blue,plane:-.123,depth:.809,frame,divisions:8});
      f.panel(a,b,z+3.093,t,0,copper);
      for(const k of [2,4,6]) {
        const x=a+(b-a)*k/8;
        f.ledge(x-.098,x+.098,z,t-.024,-.132,.08,clay);
      }
    }
  });
  expose(2,7,landing);
  expose(2,8,(f,h)=>gerrard(f,h,4,true));
  for(const i of [0,2,3,4,5,8]) expose(3,i);
  expose(3,1,service);
  expose(3,6,null,6.87);
  expose(3,7,null,6.87);
  expose(4,0,landing);
  expose(4,1,(f,h)=>cheek(f,h,false));
  expose(5,3,(f,h)=>cheek(f,h,false));
  expose(5,4,landing);
  expose(5,5,(f,h)=>gerrard(f,h,2,false));
  expose(5,6);
  const lip=edge(6,0);
  lip.panel(0,lip.width,56.78,57.5,0,zinc);
  elm(edge(6,1),level,false);
  elm(edge(6,2),17.62,true);
  elm(edge(6,3),16.8,true);
  wall(edge(6,4),0,edge(6,4).width,level,57.5,buff);
  elm(edge(6,5),level,false);
  for(const i of [6,7,8])elizabethReturn(edge(7,i),roofs[7],i);
  helipad();
}
