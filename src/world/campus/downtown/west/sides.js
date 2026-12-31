// Secondary entrances, receiving court and Beverley face of the AGO.
// Jackman Hall is entered from McCaul beneath its own suspended eyebrow.
// Its two poster boxes are physical cabinets, not printed onto a wall.
import {
  M,B,X,Y,Z,v,quad,tri,panel,face,group,place,span,emitter,rod,rodZ,
  plate,slab,rect,rim,beam,edges,mix,div,airUnit,flasher,frame,fittedDoor,
  rainpipe,text, maple,walnut,alloy,iron,shell,zinc,ash,lead,soot,
  ice,snow,sill,black,onyx,rubber,stone,granite,ivory,lamp,cream,cedar,
  clear,highGlass,shield,blueGlass,brass,oldRed,warmWall,tile, oak,
} from './craft.js';
import {receiving as apron} from './gallery-plan.js';
const grey = new M(0xbab8b2,.0214), batten = new M(0xd6d4cf,.39),
  limestone = new M(0xc6beb2,.0216), grout = new M(0x8d8c88,.0214),
  gunmetal = new M(0x484d52,.357), felt = new M(0x726e67,.0213),
  white = new M(0xe1e2dd,.0214), peach = new M(0xcba880,.0216),
  buff = new M(0xf3d8af,.0219), glassBack = new M(0x34444f,.37926),
  posterRed = new M(0xd53229,.0219), posterBlue = new M(0x167299,.0219),
  board = new M(0xc4936d,.0218), gate = new M(0x505660,.423), tileRed = new M(0xa7584e,.0215);

function broadside(a,b,z,h,pitch=1.629,course=1.112,offset=-.013){
  const n=Math.round((b-a)/pitch),m=Math.round((h-z)/course);
  for(let i=1;i<n;i++)panel(a+(b-a)*i/n-.012,a+(b-a)*i/n+.013,offset,z,h,grout);
  for(let i=1;i<m;i++)panel(a,b,offset-.007,z+(h-z)*i/m-.012,z+(h-z)*i/m+.01,grout);
}
function conduit(x,y,z,h) {
  rodZ(x,y,z,h,.027,zinc,7);
  for(let t=z+.09;t<h;t+=1.525)B(x-.061,y-.027,t,x+.06,y+.115,t+.031,gunmetal);
}
function cabinet(a,b,h,ground=1.397) {
  B(a,-.121,ground,b,.051,h,lead);
  frame(a-.025,b+.025,-.17,ground-.013,h,.04,.071,alloy);
  B(b-.123,-.205,ground+.348,b-.092,-.16,ground+.555,alloy);
  for(let z=h-.29;z<h-.04;z+=.066)B(a+.072,-.14,z,b-.073,-.088,z+.023,onyx);
}
function pairPoster(x,blue){
  const base=blue?posterBlue:posterRed;
  B(x,-.125,.896,x+1.281,-.012,2.794,lead);
  frame(x,x+1.281,-.161,.899,2.791,.045,.036,alloy);
  panel(x+.045,x+1.236,-.141,.939,1.648,base);
  panel(x+.045,x+1.236,-.142,1.648,2.737,blue?gunmetal:walnut);
  for(let k=0;k<6;k++) {
    const a=x+.075+k*.19,b=a+.136;
    panel(a,b,-.145,1.681+.132*(k%2),2.503-.169*((k+1)%3),blue?[ash,cedar,alloy][k%3]:[board,iron,tileRed][k%3]);
  }
  for(const [t,w] of [[1.48,.55],[1.411,.313],[1.349,.447],[1.127,.219]])panel(x+.083,x+.083+w,-.148,t,t+.026,ice);
  text('AGO',x+1.02,-.15,1.088,.334,.118,ivory);
  panel(x+.044,x+1.237,-.153,.938,2.742,clear);
}
function jackmanHall(){
  place(v(682.7,-995.23),Y,()=>{
    const w=6.07;
    B(.026,.013,.077,.367,4.418,12.038,stone);
    B(w-.389,.037,.058,w-.023,4.413,12.038,shell);
    B(0,0,3.025,w,4.516,12.067,grey);
    B(0,0,.021,3.414,.484,3.034,grey);
    B(5.248,.008,.051,w,.474,3.074,grey);
    B(-.023,-.059,.046,3.429,.248,.684,ash);
    B(5.234,-.061,.047,w+.022,.249,.683,ash);
    broadside(.036,3.36,.718,2.989,1.505,3.01);
    broadside(0,w,3.079,12.006,1.505,3.01);
    B(0,0,12.054,w,4.451,12.327,stone);
    B(-.072,-.052,12.307,w+.071,4.514,12.391,alloy);
    pairPoster(.238,false);pairPoster(1.746,true);
    fittedDoor(3.379,5.289,.035,.218,2.999,onyx,clear,true,true);
    text('JACKMAN HALL',4.297,-1.375,3.272,1.491,.182,onyx);
    text('AGO',.319,-1.376,3.286,.542,.337,onyx);
    B(-.092,-1.362,2.978,5.811,.421,3.538,alloy);
    B(-.032,-1.29,2.926,5.747,-.076,2.982,lead);
    for(let x=0;x<5.6;x+=1.928)B(x,-1.367,3.019,x+.015,-1.354,3.503,zinc);
    for(const x of [.86,5.133]){
      B(x-.167,-.087,3.754,x+.162,.114,4.032,zinc);
      rod(v(x,-.119,3.902),v(x,-1.192,3.517),.032,alloy,8);
      rodZ(x,-.112,3.804,3.968,.059,ice,8);
    }
    rod(v(.842,-.125,3.879),v(5.143,-.125,3.879),.027,alloy,8);
    for(let x=.504;x<5.52;x+=.831)rodZ(x,-.68,2.894,2.937,.065,lamp,9);
    // Ticket desk, suspended wayfinding and wood ceiling visible through
    // the paired exterior doors in the AGO's accessibility guide.
    B(.364,.412,.147,w-.38,4.68,.228,soot);
    B(2.882,4.293,.226,w-.288,4.521,2.991,warmWall);
    B(3.162,.402,.215,3.41,4.284,2.998,stone);
    B(5.091,.872,.223,5.657,3.154,1.269,board);
    B(4.902,.761,1.254,5.762,3.234,1.362,sill);
    B(4.961,.899,1.361,5.039,2.864,1.944,clear);
    B(3.353,1.89,2.337,5.271,2.053,2.712,snow);
    text('JACKMAN HALL',4.308,1.887,2.512,1.317,.121,black);
    for(let i=0;i<18;i++)B(3.228,.286+i*.213,2.919,5.68,.481+i*.213,3.048,i%4===1?walnut:cedar);
    B(3.738,2.111,2.869,4.656,2.226,2.937,lamp);
    emitter(v(4.283,1.356,2.712),4.25,.715,0xffd79b);
    B(3.055,-.101,1.532,3.157,.014,1.671,onyx);
    B(3.211,-.129,1.516,3.369,.027,1.776,ivory);
    for(let i=0;i<4;i++)panel(3.231,3.343,-.137,1.743-.043*i,1.757-.043*i,i===0?posterRed:lead);
    for(const x of [.343,1.81,3.226,4.687])for(const h of [3.871,6.079,9.757]){
      rod(v(x,.019,h),v(x,-.032,h),.024,gunmetal,7);
    }
    for(const x of [.159,3.022,5.893])conduit(x,4.511,.378,11.86);
  });
}
function serviceOpening(x,w,tall) {
  const h=tall?4.417:2.687;
  B(x-.042,-.169,.156,x+w+.063,.046,h+.16,black);
  if(tall){
    B(x+.066,-.186,.248,x+w-.046,-.166,h-.067,zinc);
    for(let z=.296;z<h-.123;z+=.198)B(x+.113,-.211,z,x+w-.114,-.176,z+.041,gunmetal);
    for(const u of [x+.067,x+w-.088]){
      B(u-.112,-.291,.137,u+.106,-.123,h+.045,alloy);
      B(u-.186,-.569,.141,u+.164,-.265,1.282,rubber);
      B(u-.173,-.593,.978,u+.154,-.572,1.112,brass);
    }
  }else{
    B(x+.053,-.189,.237,x+w-.068,-.136,h-.036,gate);
    B(x+w-.201,-.234,1.036,x+w-.154,-.186,1.473,alloy);
    for(let i=0;i<8;i++)B(x+.138,-.207,.36+i*.066,x+w-.148,-.184,.391+i*.066,black);
    B(x+.128,-.194,1.655,x+.413,-.178,1.947,cream);
  }
  B(x-.04,-.464,h+.049,x+w+.08,.014,h+.157,alloy);
  B(x+.09,-.298,h+.007,x+.581,-.076,h+.046,lamp);
}
function receiving() {
  // Narrow easterly block has real depth past the main wing.
  B(678.219,-1010.51,.039,690.953,-1004.296,7.019,stone);
  B(678.27,-1010.48,7.013,690.941,-1004.28,11.792,grey);
  B(678.111,-1010.601,11.771,691.053,-1004.196,11.931,ice);
  for(const x of [680.211,685.75]){
    B(x,-1007.659,11.916,x+1.993,-1005.739,12.434,sill);
    B(x+.129,-1007.518,12.42,x+1.843,-1005.899,12.517,grout);
    face(v(x+.246,-1007.406,12.543),X.scale(1.486),Y.scale(1.38),highGlass);
    for(let k=0;k<=3;k++)B(x+.227+k*.491,-1007.405,12.519,x+.281+k*.491,-1006.022,12.583,alloy);
  }
  span(apron[0][0],apron[0][1],w=>{
    broadside(0,w,.212,11.76,1.815,2.34);
    for(const shutter of apron[0][2])serviceOpening(...shutter);
    B(.152,-.132,6.005,w-.114,-.043,7.687,lead);
    for(let i=0;i<14;i++)B(.273,-.188,6.123+i*.103,w-.231,-.112,6.169+i*.103,alloy);
    for(let i=0;i<9;i++)B(.209+i*.672,-.193,6.043,.289+i*.672,-.115,7.65,gate);
  });
  span(apron[1][0],apron[1][1],w=>{
    broadside(0,w,.23,11.561,2.821,1.987);
    for(const shutter of apron[1][2])serviceOpening(...shutter);
    for(const x of [.406,6.902,12.751,17.687,24.09]){
      rainpipe(x,-.087,.202,11.873,.074,zinc);
      cabinet(x+.171,x+1.044,2.219);
    }
    for(const x of [6.163,10.887,23.385])conduit(x,-.072,.218,7.256);
    B(6.163,-.103,7.185,23.396,-.032,7.274,alloy);
  });
  span([690.953,-1004.295],[678.331,-1004.295],w=>{
    broadside(.02,w,.254,11.78,2.11,1.941);
    for(const x of [.64,4.72,9.712]){
      cabinet(x,x+.611,2.133,.885);conduit(x+.235,-.077,2.113,11.655);
    }
    B(.156,-.281,3.694,w-.23,.094,3.928,batten);
    B(4.713,-.072,4.571,8.766,-.008,5.42,gunmetal);
    for(let i=0;i<7;i++)B(4.796,-.104,4.677+.099*i,8.691,-.06,4.714+.099*i,alloy);
  });
  span([678.329,-1004.274],[678.293,-985.419],w=>{
    broadside(.025,w,.293,11.944);
    serviceOpening(2.125,1.306,false);
    rainpipe(1.186,-.134,.23,11.921,.073);
    B(.058,-.048,.136,w-.04,.005,.628,ash);
  });
  // Narrow vestibule north of the Jackman Hall entrance.
  span([678.293,-989.16],[678.29,-985.414],w=>{
    B(.109,-.117,.337,w-.077,-.089,3.676,glassBack);
    fittedDoor(.664,2.916,-.349,.225,2.883,black,highGlass,true);
    panel(.166,w-.147,-.209,2.921,3.616,clear);
    frame(.107,w-.084,-.295,2.861,3.691,.073,.146,black);
    B(.107,-.477,3.664,w-.013,.039,3.883,alloy);
  });
}

function westFront() {
  span([515.72,-985.797],[515.74,-1014.952],w=>{
    broadside(0,w,.269,11.859,2.091,1.765,-.034);
    B(0,-.057,.183,w,.02,.876,ash);
    B(0,-.038,5.04,w,.05,5.226,sill);
    B(.36,-.202,4.269,8.367,.124,4.517,stone);
    B(.97,-.198,1.728,3.456,-.039,3.057,gunmetal);
    B(1.07,-.229,1.827,3.333,-.2,2.942,posterBlue);
    text('AGO',2.246,-.236,2.464,1.382,.53,ivory);
    for(let z=2.062;z<2.174;z+=.067)panel(1.477,3.042,-.235,z,z+.017,ice);
    for(const x of [10.582,19.236,26.511]){
      B(x,-.096,1.514,x+1.745,-.063,2.33,gunmetal);
      for(let j=0;j<9;j++)B(x+.043,-.133,1.559+.083*j,x+1.706,-.081,1.593+.083*j,zinc);
      B(x+.475,-.069,4.114,x+1.217,-.018,4.394,lead);
      B(x+.502,-.147,4.081,x+1.199,-.069,4.239,ice);
    }
    rainpipe(w-.408,-.078,.174,11.94,.062);
  });
  // Two recessed service courts separated by a projecting exhibition wall.
  const lower=[[523.354,-1014.895],[523.306,-1020.859],[519.832,-1020.882],
    [519.808,-1040.676],[521.574,-1040.675],[521.54,-1045.332],
    [519.753,-1045.325],[519.748,-1046.793],[529.086,-1046.801],
    [529.109,-1031.511],[531.132,-1031.47],[531.011,-1021.97],
    [528.919,-1021.996],[528.808,-1014.694]];
  slab(lower,.052,11.826,grey,felt);
  rim(lower,11.801,12.154,.225,white);rim(lower,12.143,12.19,.264,alloy);
  for(const [a,b,n] of [[0,1,true],[2,3,false],[4,5,true]])span(lower[a],lower[b],w=>{
    broadside(.017,w-.013,.224,11.793,1.659,1.615);
    B(.008,-.042,.133,w-.011,.034,.731,grout);
    if(n){
      serviceOpening(.78,2.138,false);
      cabinet(w-.934,w-.202,2.038,.96);conduit(w-.353,-.123,1.97,5.662);
    }else{
      B(.293,-.168,5.036,w-.279,.013,5.396,sill);
      for(const x of [1.686,8.17,14.563]){
        B(x,-.152,4.627,x+1.377,-.026,4.889,zinc);
        B(x+.036,-.146,4.554,x+1.344,-.032,4.642,lamp);
      }
      rainpipe(.723,-.116,.207,11.877);
      rainpipe(w-.623,-.116,.207,11.917);
    }
  });
  B(519.736,-1046.785,9.158,529.11,-1045.477,18.039,shell);
  const tower=[[528.813,-1014.789],[528.924,-1021.997],[531.011,-1021.97],
    [531.132,-1031.47],[529.103,-1031.511],[529.082,-1045.553],
    [519.758,-1045.552],[519.746,-1066.162],[558.279,-1066.658],[558.862,-1014.563]];
  slab(tower,9.004,18.032,white,new M(0xbdb6ac,.0213));
  rim(tower,17.997,18.282,.24,white);rim(tower,18.271,18.348,.298,ice);
  B(529.071,-1046.792,.072,558.358,-1031.427,9.047,white);
  B(531.031,-1031.541,.064,558.509,-1021.971,9.091,white);
  B(528.821,-1022.007,.032,558.854,-1014.574,9.051,white);
  B(536.334,-1045.342,18.013,551.29,-1040.137,19.041,grey);
  B(536.205,-1045.492,18.996,551.447,-1039.949,19.219,felt);
  B(545.482,-1022.631,18.017,558.662,-1015.468,19.063,grout);
  B(545.294,-1022.789,19.042,558.723,-1015.241,19.199,batten);
  for(let k=0;k<5;k++)B(547.581+k*1.647,-1024.826,18.028,548.709+k*1.647,-1022.52,18.655,zinc);
  B(546.46,-1039.446,18.031,549.563,-1033.911,18.182,lead);
  B(556.782,-1040.461,18.031,558.747,-1024.913,18.419,alloy);
  for(let k=0;k<10;k++)B(556.914,-1039.818+1.49*k,18.407,558.635,-1039.654+1.49*k,18.497,zinc);
  // Warm grey paneled risers visible from Beverley over the courtyard.
  span([528.892,-1014.899],[529.103,-1045.823],w=>{
    broadside(0,w,12.007,17.965,2.385,1.568,-.137);
    B(7.419,.091,10.037,16.994,2.211,18.023,zinc);
    for(let i=0;i<12;i++)B(7.522+i*.761,.023,11.887,7.593+i*.761,2.156,18.153,alloy);
  });
}
export function gallerySides(){
  group('AGO / Jackman Hall · box office, poster vitrines and hung canopy');
  jackmanHall();
  group('AGO / McCaul truck doors and cooling plenums');
  receiving();
  group('AGO / Beverley galleries and lower service courts');
  westFront();
}
