// The Board of Education office is buried inside the McCaul block.
// Raised north doorway, Ionic screen and three dormers from the lane
// photographs. Keep the EX and HA links above the service court.
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, pole, rod, quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { cityscapeRoof } from '../context.js';
import { cut, entry, wall, guard, sign, intake, downlight } from '../robarts/huron-detail.js';
import { oaBase, oaStart, oaRun, oaStep, oaDeck } from '../../../../simulation/campus/old-admin.js';
const brick=new M(0x806c52,.0215), sand=new M(0xbca988,.0212), fine=new M(0xd0c2a4,.0212);
const warm=new M(0xa18d71,.0212), deep=new M(0x6b5b47,.0215), footing=new M(0x998f80,.0214);
const iron=new M(0x343432,.337), bronze=new M(0x5b4936,.362), gilt=new M(0xbf995f,.425);
const copper=new M(0x58877d,.338), patina=new M(0x47675f,.386), slate=new M(0x625c58,.258);
const aluminium=new M(0xb9b8ac,.344), steel=new M(0x555e61,.313), blue=new M(0x345361,-6);
const v=(x,y,z=0)=>new V(x,y,z);
const ring=[[746.2,-454.19],[767.29,-453.99],[767.41,-465.57],[767.47,-465.84],
  [769.73,-465.81],[769.77,-469.75],[765.96,-469.78],[766.07,-481.71],[746.46,-481.4]];
const main=8.592, entablature=15.896, eaves=19.921, roof=21.867;

function ionic(x) {
  // One continuous taper between the torus mouldings and the volutes.
  B(x-.598,-.624,main,x+.598,.576,main+.162,sand);
  const profile=[[8.744,.562],[8.845,.591],[8.91,.487],[8.962,.511],
    [9.062,.474],[15.132,.414],[15.176,.466],[15.224,.445],[15.288,.519],[15.381,.553]];
  for(let i=1;i<profile.length;i++) {
    const [a,r]=profile[i-1],[b,t]=profile[i];
    rod(v(x,-.022,a),v(x,-.022,b),r,i%3?fine:sand,22,t);
  }
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8;
    pole(x+.49*Math.cos(a),-.022+.49*Math.sin(a),15.263,15.433,.057,sand,6);
  }
  for(const s of [-1,1]) {
    const u=x+.476*s;
    rod(v(u,-.49,15.605),v(u,.489,15.605),.215,sand,14);
    for(const d of [-.504,.507]) {
      const pt=k=>v(u+s*(.241-k*.014)*Math.cos(k+.56),d,15.605+(.241-k*.014)*Math.sin(k+.56));
      for(let j=0;j<26;j++)rod(pt(j*.5),pt((j+1)*.5),.024,fine,5);
    }
  }
  B(x-.491,-.481,15.375,x+.491,.493,15.805,sand);
  B(x-.691,-.526,15.776,x+.691,.585,entablature,fine);
}
function pediment(x,d,z,w,rise,base,top) {
  for(const s of [-1,1]) {
    const p=x+w*s;
    quad(v(x,d,z+rise),v(p,d,z),v(x,d,z),v(x,d,z),base);
    quad(v(x,d-.046,z+rise+.06),v(p,d-.046,z+.06),v(p,d+.455,z+.06),v(x,d+.455,z+rise+.06),top);
    for(const k of [0,.099])rod(v(x,d-.059,z+rise+k),v(p,d-.059,z+k),.055,k?top:base,7);
  }
  B(x-w,d-.127,z-.073,x+w,d+.461,z+.023,base);
}
function oldDoor() {
  // The old steps are gone. The photographed railing stays IN the reveal.
  for(const s of [-1,1]) {
    const u=1.365*s;
    B(u-.217,-.251,3.857,u+.217,.084,7.932,sand);
    B(u-.176,-.299,3.926,u+.176,-.165,7.798,fine);
    for(let j=0;j<6;j++)rod(v(u,-.294,4.121+j*.687),v(u,-.317,4.121+j*.687),.084,warm,10);
    B(u-.192,-.427,7.602,u+.192,-.021,7.874,warm);
    B(u-.219,-.472,7.849,u+.219,-.018,8.017,fine);
    B(2.077*s-.266,-.161,5.221,2.077*s+.266,-.044,6.145,bronze);
    B(2.077*s-.221,-.171,5.263,2.077*s+.221,-.154,6.103,patina);
    for(let i=0;i<7;i++)B(2.077*s-.149,-.175,5.387+.078*i,2.077*s+.149,-.165,5.395+.078*i,gilt);
  }
  B(-1.617,-.319,3.699,1.617,.122,4.017,warm);
  B(-1.713,-.388,3.945,1.713,.701,4.074,fine);
  guard(-1.116,1.116,-.041,4.084,.863,iron,.1);
  B(-1.595,-.349,7.874,1.595,.07,8.395,sand);
  sign('ADMINISTRATION BUILDING',0,-.364,8.046,2.675,.142,bronze);
  B(-1.782,-.524,8.353,1.782,.076,8.513,fine);
  for(let i=-14;i<=14;i++)B(i*.116-.038,-.479,8.274,i*.116+.038,-.264,8.369,warm);
  pediment(0,-.751,8.539,1.789,.669,sand,copper);
}
function screen() {
  const holes=[];
  for(const x of [-3.838,0,3.838]) {
    for(const [z,h] of [[main+.227,11.853],[12.858,15.574]]) {
      holes.push(cut(x,2.826,z,h,{grid:4,count:3,bar:.086,depth:.147,trim:iron,fine:true,room:2.224}));
    }
    B(x-1.478,.902,11.826,x+1.478,1.051,12.91,iron);
    for(let j=-1;j<=1;j++) {
      const a=x+j*.967;
      B(a-.415,.879,11.933,a+.415,.968,12.745,bronze);
      B(a-.364,.859,11.987,a+.364,.915,12.667,iron);
      rod(v(a,.867,12.344),v(a,.827,12.344),.124,bronze,8);
    }
    if(x)pediment(x,.819,9.627,1.165,.337,iron,bronze);
    guard(x-1.412,x+1.412,-.175,main,.872,iron,.115);
  }
  wall(-5.855,5.855,main,entablature,deep,holes,1915,1.025);
  for(const s of [-1,1]) {
    B(s*5.849,-.025,main,s*5.958,1.031,entablature,brick);
    ionic(s*5.762);ionic(s*1.918);
  }
  B(-6.321,-.602,15.882,6.321,1.118,16.011,sand);
  B(-6.472,-.694,16.001,6.472,.061,16.449,fine);
  sign('THE BOARD OF EDUCATION',0,-.713,16.089,9.02,.256,bronze);
  B(-6.614,-.833,16.43,6.614,.049,16.593,sand);
  for(let i=-35;i<=35;i++)B(i*.184-.055,-.934,16.507,i*.184+.055,-.713,16.671,warm);
  B(-6.662,-1.019,16.642,6.662,.087,16.766,fine);
  B(-6.713,-1.083,16.751,6.713,.184,16.813,sand);
}
function frame(q) {
  const {x,r,low,z}=q;
  for(const s of [-1,1]) {
    B(x+r*s,-.162,low-.164,x+(r+.179)*s,.068,z+.196,warm);
    B(x+(r+.041)*s,-.192,low,x+(r+.079)*s,-.131,z+.104,sand);
  }
  B(x-r,-.148,z,x+r,.044,z+.196,warm);
  B(x-r-.042,-.189,z+.057,x+r+.042,-.097,z+.097,sand);
  B(x-r-.191,-.226,low-.184,x+r+.191,.095,low-.062,sand);
}
function rustication(a,b,openings) {
  const holes=openings.filter(q=>q.low<main).sort((l,r)=>l.x-r.x);
  for(let j=0;j<11;j++) {
    const k=4.898+j*.299;
    let left=a;
    for(const {x,r} of holes) {
      if(x-r-.158>left)B(left,-.083,k,x-r-.158,.038,k+.237,j%4?brick:deep);
      left=x+r+.158;
    }
    if(b>left)B(left,-.083,k,b,.038,k+.237,j%4?brick:deep);
  }
}
function highRoof(a,b,axes) {
  // Copper curb wraps to the deck. No solid backing behind dormer glass.
  let cur=a;
  for(const x of [...axes,b+1.062]) {
    const end=x-1.062;
    if(end>cur) {
      quad(v(cur,-.089,eaves),v(end,-.089,eaves),v(end,.815,roof),v(cur,.815,roof),copper);
      for(let u=cur+.12;u<end;u+=.505)rod(v(u,-.113,eaves),v(u,.799,roof),.021,patina,5);
    }
    if(x>b)break;
    const q=cut(x,1.877,20.289,21.662,{count:2,trim:steel,depth:.122,room:1.109,split:21.163});
    wall(x-1.062,x+1.062,eaves,roof,patina,[q],1936,-.142);
    for(const s of [-1,1]) {
      const u=x+1.061*s;
      quad(v(u,-.14,eaves),v(u,.832,eaves),v(u,.832,roof),v(u,-.141,roof),patina);
      B(u-.046,-.197,eaves,u+.046,-.116,roof,steel);
    }
    B(x-1.126,-.214,roof-.044,x+1.126,.898,roof+.102,patina);
    cur=x+1.062;
  }
  B(a,.691,roof-.049,b,.879,roof+.071,patina);
}
function facade(w,id) {
  const front=id===0,west=id===8,back=id===7,tower=id>=3&&id<=5;
  const a=-w/2,b=w/2;
  const axes=front?[-8.109,-4.091,0,4.091,8.109]:
    west?[-11.102,-8.771,-6.446,-3.024,0,3.201,6.656,8.911,11.122]:
    back?[-7.534,-5.029,-2.513,0,2.513,5.029,7.534]:
    id===1?[-4.218,-1.944,.336,3.412]:id===6?[-3.511,-.455,1.914,4.289]:id===4?[0]:[];
  const basement=[],openings=[];
  if(front) {
    for(const x of [-6.602,6.611])intake(x,0,2.933,.936,.752,aluminium);
    for(const x of [6.449,7.134]) {
      rod(v(x,-.094,.78),v(x,-.309,.78),.114,iron,10);
      rod(v(x,-.224,.78),v(x,-.398,.78),.082,new M(0x9c3723,.389),9);
    }
    oldDoor();screen();
  } else if(west) {
    intake(-9.302,0,2.893,1.152,.693,aluminium);
    sign('MEDICINE',-11.591,-.033,3.574,3.694,.527,iron);
    sign('263 MCCAUL',-10.739,-.032,3.056,1.954,.224,iron);
    basement.push(entry(-6.393,1.136,oaDeck,4.521,{count:1,trim:steel,room:1.52,depth:.119}));
  }
  // Retain the measured jog at the southeast stair tower.
  if(id===4)basement.push(entry(0,1.637,.174,2.798,{count:2,trim:bronze,depth:.238,room:1.644}));
  for(const [i,x] of axes.entries()) {
    if(!front&&!tower&&(!west||i>5))basement.push(cut(x,1.144,2.616,3.699,{count:2,trim:iron,room:.765}));
    if(front&&x===0)openings.push(cut(x,2.236,4.069,7.841,{count:3,trim:iron,split:6.941,grid:4,fine:true,depth:.621,room:2.13}));
    else if(west&&(i===3||i===4)) {
      if(i===3)openings.push(entry(-1.462,2.213,5.899,8.31,{count:2,depth:.099,trim:steel}));
    } else {
      const q=cut(x,1.446,5.073,7.681,{count:2,trim:aluminium,split:6.961,depth:.219,room:1.81});
      openings.push(q);frame(q);
    }
    for(const [z,h] of [[9.106,11.862],[12.966,15.483]]) {
      if(front&&Math.abs(x)<6)continue;
      if(west&&z<10&&(i===3||i===4)) {
        if(i===3)openings.push(entry(-1.462,2.213,9.761,12.266,{count:2,depth:.097,trim:steel}));
        continue;
      }
      openings.push(cut(x,tower?1.779:1.317,z,h,{trim:aluminium,count:2,split:h-.749,depth:.198,room:1.607,fine:true,sill:warm}));
      B(x-.769,-.075,h,x+.769,.026,h+.167,warm);
    }
    if(!front||Math.abs(x)>6)openings.push(cut(x,1.211,17.321,19.046,{count:1,trim:aluminium,depth:.202,room:1.273}));
  }
  if(front) {
    openings.push(cut(0,11.71,main,entablature,{empty:true}));
    for(const x of [-4.671,-3.016,-.839,.839,3.016,4.671])openings.push(cut(x,1.218,17.321,19.046,{trim:aluminium}));
  }
  const low=front?4.069:4.761;
  wall(a,b,-.176,low,footing,basement,140899+id);
  wall(a,b,low,eaves,brick,openings,140913+id);
  for(const [p,q] of (front?[[a,-1.592],[1.592,b]]:[[a,b]])) {
    B(p,-.018,low-.119,q,.014,4.841,sand);
    B(p,-.144,4.763,q,.055,4.926,fine);
  }
  for(let t=a+1.911;t<b;t+=1.911) {
    if(tower||west)continue;
    B(t,-.019,.177,t+.018,.04,2.123,deep);
  }
  rustication(a,b,openings);
  const ribbons=[[8.203,8.29,.119,warm],[8.29,8.598,.221,sand],[15.896,16.342,.151,sand],
    [16.312,16.446,.199,warm],[16.443,16.571,.352,sand],[16.563,16.708,.492,fine],[16.7,16.777,.571,warm],
    [19.341,19.527,.152,sand],[19.502,19.703,.275,fine],[19.697,19.844,.398,sand],[19.843,19.933,.463,patina]];
  for(const [z,h,d,m] of ribbons) {
    const r=front&&h<9?1.679:front&&h<17?6.231:0;
    for(const [p,q] of (r?[[a,-r],[r,b]]:[[a,b]]))B(p===a?p-d:p,-d,z,q===b?q+d:q,.539,h,m);
  }
  for(let u=a+.093;u<b;u+=.196)if(!front||Math.abs(u)>6.413)B(u-.057,-.458,16.422,u+.057,-.096,16.589,warm);
  if(tower||id===2)B(a,-.064,19.916,b,.226,roof,brick);
  else highRoof(a,b,front?[-3.838,0,3.838]:west?[-8.774,-5.25,-1.818,1.82,5.244,8.778]:
    id===1||id===6?[-2.492,1.733]:[]);
}
function rooftop() {
  cityscapeRoof([[747.034,-455.012],[766.489,-454.813],[766.594,-465.801],[769.73,-465.81],[769.77,-469.75],
    [765.167,-469.742],[765.27,-480.892],[747.258,-480.602]].map(([x,y])=>v(x,y)),roof,slate);
  // Four flat-topped corner returns break the fall of the copper curb.
  for(const [x,y,s,t] of [[746.19,-454.19,1,-1],[767.29,-453.99,-1,-1],[766.07,-481.71,-1,1],[746.46,-481.4,1,1]]) {
    const p=(a,b,h)=>v(x+a*s,y+b*t,h);
    for(const swap of [true,false]) {
      const at=(a,b,h)=>swap?p(a,b,h):p(b,a,h);
      quad(at(-.072,-.083,eaves),at(3.291,-.083,eaves),at(3.291,.785,22.551),at(.778,.785,22.551),copper);
      quad(at(.778,3.303,22.551),at(3.291,3.303,22.551),at(3.936,3.943,roof),at(.778,3.943,roof),patina);
      for(let i=0;i<7;i++)rod(at(i*.498,0,eaves),at(.813+i*.398,.759,22.553),.027,patina,5);
      quad(at(3.285,-.093,eaves),at(3.285,.791,22.542),at(3.285,3.314,22.534),at(3.286,3.305,eaves),copper);
    }
    B(x+s*.778,y+t*.785,22.477,x+s*3.298,y+t*3.306,22.59,slate);
    rod(p(-.079,-.076,eaves),p(.783,.793,22.571),.054,patina,7);
  }
  const a=753.028,b=760.169,l=-469.329,r=-464.463;
  B(a,l,roof-.043,b,r,24.126,footing);
  B(a-.067,l-.063,24.092,b+.073,r+.076,24.196,aluminium);
  B(a+.165,l+.165,24.177,b-.169,r-.162,24.219,slate);
  place(v(756.585,l),v(1,0),()=>{
    intake(-1.896,0,22.232,2.391,1.421,steel);
    intake(1.868,0,22.232,2.391,1.421,steel);
  });
  for(const x of [a-.004,b+.004])for(let i=0;i<6;i++)B(x-.02,l+.424+i*.764,roof,x+.02,l+.449+i*.764,24.085,warm);
  pole(750.472,-466.17,roof,22.19,.387,steel);
  rod(v(750.472,-466.17,22.15),v(750.472,-466.17,22.691),.459,aluminium,14,.236);
  B(760.837,-465.673,roof,761.68,-464.491,22.399,aluminium);
  B(760.919,-465.553,22.398,761.602,-464.584,22.411,steel);
  for(let i=0;i<11;i++)B(747.511,-456.39-2.36*i,roof,765.093,-456.376-2.36*i,roof+.011,steel);
}
function curtain(a,b,z,h) {
  const n=Math.ceil((b-a)/1.293);
  quad(v(a,0,z),v(b,0,z),v(b,0,h),v(a,0,h),blue);
  for(let i=0;i<=n;i++) {
    const x=a+(b-a)*i/n;
    B(x-.036,-.052,z,x+.036,.101,h,aluminium);
  }
  for(const t of [z,z+1.128,h])B(a,-.048,t-.041,b,.081,t+.041,aluminium);
  B(a,.239,z+.914,b,.284,z+.953,steel);
  for(let i=0;i<n;i+=2) {
    const x=a+(b-a)*i/n;
    B(x-.021,.249,z,x+.021,.282,z+.923,steel);
  }
}
function bridges() {
  // Glazed roof and vertical bars on the longer link to Health Sciences.
  const x=742.433,u=745.338,y=-462.443,t=-444.605;
  B(x,y,5.49,u,t,5.907,steel);
  for(const p of [x,u])place(v(p,(y+t)/2),v(0,p===x?-1:1),()=>curtain((y-t)/2,(t-y)/2,5.9,9.115));
  for(let i=0;i<=14;i++) {
    const a=y+i*(t-y)/14;
    B(x-.034,a-.038,9.088,u+.037,a+.038,9.233,aluminium);
    B(x,a-.033,5.461,u,a+.033,5.519,iron);
  }
  quad(v(x,y,9.151),v(u,y,9.151),v(u,t,9.151),v(x,t,9.151),blue);
  for(const p of [x,(x+u)/2,u])B(p-.034,y,9.081,p+.034,t,9.246,aluminium);
  for(const p of [x+.427,u-.426])B(p-.045,y,8.971,p+.045,t,9.128,steel);
  // West service core. Leave the gallery ends clear at the Admin doors.
  const l=-470.321,r=-462.422,a=742.079,b=746.448;
  for(const [base,h] of [[5.512,5.9],[9.439,9.762],[12.892,13.301]]) {
    B(a,l,base,b,r,h,steel);
    for(const c of [l,r])B(a,c-.051,h-.113,b,c+.058,h+.018,aluminium);
  }
  const half=(b-a)/2;
  for(const c of [l,r])place(v((a+b)/2,c),v(c===l?1:-1,0),()=>{
    if(c===l)curtain(-half,half,5.905,9.471);
    else {
      curtain(-half,-1.076,5.907,9.449);
      B(1.766,-.042,5.904,half,.159,9.45,steel);
      B(-1.084,-.032,9.107,1.79,.104,9.454,steel);
    }
    curtain(-half,half,9.765,12.881);
  });
  for(const y of [l+.179,r-.172])B(a+.041,y-.071,-.136,a+.179,y+.092,13.388,steel);
  B(a+.137,l+.148,13.299,b-.096,r-.142,13.367,slate);
  for(let j=0;j<5;j++)B(a+.083,l+.223+1.814*j,13.366,b-.081,l+.244+1.814*j,13.386,iron);
}
function stair() {
  const a=743.591,b=746.321;
  for(let j=0;j<12;j++) {
    const y=oaStart-j*oaRun,z=oaBase+(j+1)*oaStep;
    B(a,y-oaRun,-.138,b,y,z,footing);
    B(a,y-.084,z-.037,b,y+.014,z+.001,warm);
  }
  B(a,-462.439,-.138,b,oaStart-12*oaRun,oaDeck,footing);
  B(743.341,-462.439,-.138,a,oaStart,oaDeck+.14,footing);
  for(const p of [743.713,745.969]) {
    const pt=j=>v(p,oaStart-oaRun*(j+.5),oaBase+(j+1)*oaStep+.919);
    rod(pt(0),pt(11),.032,iron,8);
    for(const j of [0,4,8,11])rod(pt(j),pt(j).add(v(0,0,-.919)),.026,iron,7);
    rod(pt(11),v(p,-459.01,oaDeck+.919),.031,iron,8);
  }
  for(const x of [743.807,744.962,746.086])B(x-.032,-462.438,oaDeck,x+.032,-462.355,5.546,steel);
  for(const h of [oaDeck+.29,oaDeck+2.29])B(743.743,-462.417,h,746.177,-462.35,h+.068,steel);
  for(let j=0;j<20;j++)B(743.802+j*.116,-462.42,oaDeck+.256,743.818+j*.116,-462.393,oaDeck+2.329,steel);
  downlight(744.567,-461.066,5.49);
}
export function oldAdmin() {
  group('Old Administration Building / 263 McCaul and glazed court bridges');
  for(const [i,[x,y]] of ring.entries()) {
    const [u,t]=ring[(i+1)%ring.length],d=v(x-u,y-t);
    place(v((x+u)/2,(y+t)/2),d.unit(),()=>facade(d.len(),i));
  }
  rooftop();
  bridges();
  stair();
}
