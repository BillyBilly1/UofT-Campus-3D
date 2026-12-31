// College south, Ross to Huron. Street elevations based on the municipal
// heritage evaluation of 223 and 229 College, pp. 34–39. The College
// entrances have their own depth and stair pitch, shared by navigation.
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, pole, rod } from '../../core/geometry.js';
import { place } from '../design.js';
import { cityscapeRoof } from '../context.js';
import { wall, cut, entry, sign, guard, downlight, intake } from '../robarts/huron-detail.js';
import { gageNorth,gageEast,fellows,ross } from '../../../../simulation/campus/gage.js';
const v=(x,y,z=0)=>new V(x,y,z);
const buff=new M(0x92765a,.0215), red=new M(0xa66852,.0215), rose=new M(0x8d4732,.0215);
const base=new M(0x99846a,.0216),sand=new M(0xc0ae90,.0212),white=new M(0xd6c9b5,.0212);
const zinc=new M(0x939694,.393), patina=new M(0x54847a,.379), ash=new M(0x646265,.237);
const dark=new M(0x3d3934,.251),rail=new M(0x2a2725,.363),oak=new M(0x583c29,.0218);
const sash=new M(0xd8d5c8,.243), bronze=new M(0xa28962,.429);
function walls(ring,z,emit) {
  for(const [i,[x,y]] of ring.entries()) {
    const [u,t]=ring[(i+1)%ring.length],d=v(x-u,y-t);
    place(v((x+u)/2,(y+t)/2),d.unit(),()=>emit(d.len(),i));
  }
  cityscapeRoof(ring.map(([x,y])=>v(x,y)),z,ash);
}
function stairs(f,paint) {
  place(v(f.x,f.y),v(f.c,f.s),()=>{
    const {apron,n,step,run,w,length,top}=f;
    for(let j=0;j<n;j++) {
      const y=-length+j*run,z=apron+(j+1)*step;
      B(-w,y,-.109,w,j===n-1?.32:y+run,z,paint);
      B(-w-.019,y-.027,z-.034,w+.019,y+.114,z+.001,sand);
    }
    for(const s of [-1,1]) {
      const x=s*(w-.09),pt=j=>v(x,-length+(j+.5)*run,apron+(j+1)*step+.899);
      for(let j=0;j<n;j+=.5) {
        const t=pt(j),z=apron+(Math.floor(j)+1)*step;
        pole(x,t.y,z,t.z,j%2===0?.023:.012,rail,6);
      }
      rod(pt(0),pt(n-1),.032,rail,7);
      rod(pt(n-1),v(x,-.073,top+.899),.032,rail,7);
      for(let y=pt(n-1).y;y<-.091;y+=.146)pole(x,y,top,top+.896,.016,rail,5);
    }
  });
}
function shield(x,z,r) {
  const p=(u,h,d)=>v(x+u*r,d,z+r*h);
  const path=[[0,-1.16],[-.526,-.826],[-.744,-.341],[-.815,.704],[-.391,.652],[0,.938],[.39,.652],[.815,.704],[.744,-.341],[.526,-.826]];
  for(let j=0;j<path.length;j++) {
    const a=path[j],b=path[(j+1)%path.length];
    quad(p(...a,-.096),p(...b,-.096),p(0,0,-.178),p(0,0,-.178),white);
    quad(p(...a,-.097),p(...b,-.097),p(...b,.011),p(...a,.011),sand);
  }
}
function cartouche() {
  const pt=(a,d=.265)=>v(.698*Math.cos(a),-d,9.46+.749*Math.sin(a));
  for(let j=0;j<32;j++) {
    const a=Math.PI*j/16,b=a+Math.PI/16;
    quad(pt(a),pt(b),v(0,-.29,9.46),v(0,-.29,9.46),sand);
    rod(pt(a,.364),pt(b,.364),.094,base,7);
    rod(pt(a,.426),pt(b,.426),.037,white,6);
  }
  for(const s of [-1,1])for(let j=0;j<2;j++) {
    const p=t=>v(s*(.701+(.311-.024*t)*Math.sin(t)),-.312,9.474+(.453+.269*Math.cos(t))*(j?1:-1));
    for(let i=0;i<19;i++)rod(p(i*.48),p((i+1)*.48),.052,white,6);
  }
  place(v(0,-.309),v(1,0),()=>shield(0,9.51,.502));
}
function gageDoor(f,north) {
  for(const s of [-1,1]) {
    const x=s*1.283;
    B(x-.23,-.307,.144,x+.23,.057,5.346,base);
    B(x-.144,-.361,f.top,x+.144,-.129,5.21,sand);
    B(x-.246,-.423,f.top-.047,x+.246,-.069,1.376,white);
    B(x-.239,-.4,4.878,x+.239,-.046,5.193,sand);
    for(let k=-2;k<=2;k++)B(x+.048*k,-.369,1.441,x+.048*k+.018,-.342,4.873,white);
    if(north) {
      pole(x,-.811,1.117,5.079,.238,sand,14);
      for(const [z,t] of [[1.042,.335],[1.179,.284],[4.82,.281],[4.895,.335]])pole(x,-.811,z,z+.103,t,white,14);
      B(x-.337,-1.139,4.993,x+.337,-.516,5.166,sand);
      B(x-.336,-1.155,.123,x+.336,-.41,1.112,base);
    }
  }
  const d=north?1.383:.595;
  B(-1.613,-d+.112,5.131,1.613,.142,5.511,base);
  B(-1.771,-d,5.48,1.771,.139,5.633,sand);
  B(-1.834,-d-.065,5.631,1.834,.147,5.707,patina);
  for(let i=-9;i<=9;i++)B(i*.17-.044,-d+.022,5.377,i*.17+.044,-d+.147,5.493,white);
  B(-1.09,-.086,3.607,1.09,.307,3.945,white);
  sign('223',0,-.106,3.69,.54,.174,rail);
  B(1.726,-.138,2.116,1.922,-.051,2.521,rail);
  for(let i=0;i<4;i++)B(1.764,-.151,2.19+i*.059,1.881,-.134,2.216+i*.059,zinc);
  downlight(0,-d*.579,5.136);
}
function gageSide(w,id) {
  const north=id===3,east=id===4,west=id===0,rear=id===7,entrance=north||east;
  const a=-w/2,b=w/2,axes=north?[-5.144,0,5.144]:east?[-8.091,-4.047,0,4.047,8.091]:
    west?[-7.006,-3.5,0,3.5,7.006]:rear?[-4.942,-1.548,1.895,5.029]:id===5?[0]:[];
  const basement=[],holes=[];
  for(const x of axes) {
    if(entrance&&x===0) {
      const f=north?gageNorth:gageEast;
      gageDoor(f,north);
      holes.push(entry(x,2.046,f.top,5.062,{count:2,trim:rail,wood:true,room:2.612,depth:.276,split:3.513}));
    } else {
      basement.push(cut(x,1.311,.19,.837,{count:3,trim:dark,room:.851}));
      const q=cut(x,1.75,1.763,4.226,{rise:.879,arch:sand,grid:5,count:2,trim:sash,depth:.219,room:1.713,fine:true});
      holes.push(q);
      for(const s of [-1,1]) {
        B(x+s*.871,-.051,1.69,x+s*.985,.044,4.236,sand);
        B(x+s*.606,-.24,1.403,x+s*.793,.041,1.62,base);
      }
      B(x-1.062,-.29,1.591,x+1.062,.044,1.722,sand);
      B(x-.124,-.106,4.976,x+.124,.012,5.267,white);
      for(let i=1;i<6;i++)rod(v(x,.188,4.224),v(x+.865*Math.cos(Math.PI*i/6),.188,4.224+.861*Math.sin(Math.PI*i/6)),.014,sash,5);
      B(x-.876,.139,4.191,x+.876,.228,4.26,sash);
    }
    for(const [z,h,r] of [[6.423,8.816,.733],[10.027,12.221,.611]]) {
      holes.push(cut(x,r*2,z,h,{trim:sash,count:1,split:h-.677,depth:.19,fine:true}));
      for(const s of [-1,1])B(x+s*r,-.06,z,x+s*(r+.117),.014,h+.084,sand);
      B(x-r-.146,-.093,h,x+r+.146,.012,h+.158,sand);
      B(x-r-.232,-.182,z-.112,x+r+.232,.044,z,white);
      B(x-.019,.148,z,x+.019,.204,h-.686,sash);
    }
  }
  wall(a,b,-.154,.933,base,basement,223+id);
  wall(a,b,.933,14.079,buff,holes,1914+id);
  for(const [p,q] of entrance?[[a,-1.103],[1.103,b]]:[[a,b]])B(p,-.119,.861,q,.034,1.092,sand);
  for(const [z,h,d,m] of [[9.387,9.523,.113,sand],[9.502,9.616,.264,white],[9.601,9.658,.294,patina],
    [12.476,12.617,.172,sand],[12.601,12.766,.194,base],[12.733,12.981,.221,dark],
    [12.971,13.076,.442,sand],[13.069,13.214,.581,patina],[14.049,14.341,.079,sand]])B(a-d,-d,z,b+d,.322,h,m);
  for(let i=a+.196;i<b;i+=.467) {
    B(i-.082,-.457,12.764,i+.082,.084,13.037,base);
    for(const t of [i-.122,i+.123])B(t-.04,-.263,12.598,t+.04,-.142,12.713,white);
  }
  B(a,.021,14.041,b,.269,14.334,buff);
  if(entrance)for(const s of [-1,1])shield(s*(north?2.626:2.144),8.455,.452);
  if(north) {
    cartouche();
    B(-3.957,-.078,13.482,3.957,.068,14.178,sand);
    B(-3.804,-.11,13.563,3.804,-.041,14.082,white);
  }
}
function gagePlant() {
  // The square rooflight and U-shaped air handling equipment in the
  // orthophoto project above the lower rear parapet.
  const z=14.106,x=379.39,y=-423.133;
  B(x-1.428,y-1.402,z-.04,x+1.428,y+1.447,z+.244,zinc);
  const p=v(x,y,z+1.12);
  for(let i=0;i<4;i++) {
    const corner=j=>v(x+(j%4<2?1:-1)*1.401,y+(j%4===1||j%4===2?1:-1)*1.401,z+.21);
    quad(corner(i),corner(i+1),p,p,new M(0x445666,-7));
    rod(corner(i),p,.053,zinc,7);
    rod(corner(i).add(corner(i+1)).scale(.5),p,.036,zinc,6);
  }
  for(const [a,b,u,t] of [[370.812,-426.393,373.46,-421.616],[374.7,-427.11,377.533,-422.519],[381.065,-420.01,383.868,-414.42]]) {
    B(a,b,z,u,t,z+1.147,zinc);
    for(const r of [b+.865,t-1.084]) {
      pole((a+u)/2,r,z+1.141,z+1.247,.727,dark);
      for(let k=0;k<10;k++)rod(v((a+u)/2,r,z+1.256),v((a+u)/2+.71*Math.cos(k*.628),r+.71*Math.sin(k*.628),z+1.256),.026,zinc,5);
    }
  }
  for(const [a,b,u,t] of [[371.1,-428.818,377.212,-427.438],[371.08,-427.544,372.393,-425.922],
    [370.943,-421.642,375.168,-420.41],[374.968,-423.118,376.49,-417.025],[376.041,-417.44,381.747,-416.178],
    [377.271,-426.053,380.38,-424.778],[379.851,-424.917,381.087,-422.007]]) {
    B(a,b,z+.317,u,t,z+1.024,sash);
    for(let i=a+.181;i<u;i+=1.331)B(i,b-.036,z+.293,i+.042,t+.033,z+1.067,zinc);
  }
  for(const [x,y,h] of [[372.51,-433.521,2.17],[379.124,-417.792,3.63],[370.751,-433.291,2.311],
    [375.351,-432.571,1.27],[380.49,-431.63,1.574],[383.729,-434.54,2.26]]) {
    B(x-.271,y-.294,z,x+.272,y+.286,z+.43,ash);
    pole(x,y,z+.409,z+h,.119,zinc,9);
    pole(x,y,z+h-.224,z+h,.153,sash,9);
  }
}
export function gageBuilding() {
  group('Gage Building / 223 College and Ross Street portals');
  walls([[369.05,-435.73],[369.25,-415.65],[368.41,-415.64],[368.43,-413.2],
    [386,-413.38],[385.77,-436.49],[383.08,-436.46],[383.09,-435.87]],14.106,gageSide);
  stairs(gageNorth,sand);stairs(gageEast,sand);
  gagePlant();
}

// Former Oddfellows Hall. The auditorium behind the College offices has
// four taller storeys, with the short southern service head kept separate.
function stonePorch() {
  const z=fellows.top;
  for(const s of [-1,1])for(const d of [-1.491,-.313]) {
    const x=s*2.236;
    B(x-.445,d-.448,-.127,x+.445,d+.446,z+.481,base);
    B(x-.497,d-.475,z+.43,x+.497,d+.474,z+.613,white);
    pole(x,d,z+.602,z+.769,.407,sand,16);
    rod(v(x,d,z+.746),v(x,d,4.421),.35,white,18,.303);
    for(const [h,t] of [[4.31,.346],[4.397,.414],[4.478,.488]])pole(x,d,h,h+.104,t,sand,16);
    B(x-.487,d-.451,4.571,x+.487,d+.451,4.801,white);
  }
  B(-2.859,-2.096,4.749,2.859,.19,5.127,sand);
  B(-3.031,-2.199,5.087,3.031,.235,5.221,white);
  B(-3.112,-2.273,5.202,3.112,.288,5.308,zinc);
  for(let j=-12;j<=12;j++)B(j*.228-.069,-2.164,4.943,j*.228+.069,-1.959,5.121,white);
  B(-1.636,-.083,3.72,1.636,.18,4.113,rail);
  sign('229',0,-.092,3.801,.619,.231,white);
  downlight(0,-1.037,4.742);
}
function templeCrown() {
  const p=(t,h,d)=>v(t,-d,20.316+.921*(1-(t/2.74)**2)+h);
  for(let i=0;i<26;i++) {
    const a=-2.74+i*5.48/26,b=a+5.48/26;
    quad(p(a,0,.121),p(b,0,.121),v(b,-.121,20.137),v(a,-.121,20.137),red);
    quad(p(a,0,-.381),p(b,0,-.381),v(b,.381,20.137),v(a,.381,20.137),red);
    quad(p(a,0,.146),p(b,0,.146),p(b,0,-.411),p(a,0,-.411),sand);
    for(const k of [0,.134])rod(p(a,k,.23),p(b,k,.23),.096,k?white:sand,8);
  }
  rod(v(0,-.131,20.616),v(0,-.194,20.616),.38,white,16);
  for(const x of [-.196,0,.196])for(let j=0;j<16;j++) {
    const p=i=>v(x+.135*Math.cos(i*Math.PI/8),-.216,20.61+.085*Math.sin(i*Math.PI/8));
    rod(p(j),p(j+1),.014,bronze,5);
  }
}
function hallSide(w,id) {
  const front=id===0,side=id===1||id===11, rear=id===3||id===9;
  const a=-w/2,b=w/2,holes=[],baseHoles=[];
  const axes=front?[-6.826,0,6.826]:side?[-4.471,.124,4.459]:
    rear?[-11.694,-8.414,-5.113,-1.758,1.624,5.061,8.419,11.743]:
    id===4||id===8?[-2.015,1.911]:id===6?[0]:[];
  const levels=front||side?[[1.716,4.629],[5.531,7.967],[9.064,11.445],[12.511,14.838],[16.343,18.598]]:
    [[1.616,4.756],[6.041,9.063],[10.107,13.038],[14.362,17.966]];
  for(const [i,x] of axes.entries()) {
    if(!front||x)baseHoles.push(cut(x,front?2.74:1.17,.219,1.008,{count:front?5:2,trim:rail,room:.771}));
    for(const [j,[z,h]] of levels.entries()) {
      if(front&&x===0&&!j) {
        holes.push(entry(0,3.226,fellows.top,4.582,{count:4,trim:oak,depth:.346,wood:true,room:2.217}));
        continue;
      }
      if(!j&&(id===6||id===11&&i===2)) {
        holes.push(entry(x,1.514,.147,3.316,{count:2,depth:.109}));
        continue;
      }
      const triple=front;
      for(const index of triple?[-1,0,1]:[0]) {
        const u=x+index*1.559,r=triple?(index?.524:.819):.583;
        holes.push(cut(u,r*2,z,h,{count:triple&&index===0?2:1,trim:j===4?sash:dark,split:h-.652,
          fine:true,depth:.211,room:front?1.92:1.451,sill:white}));
        if(triple&&j<4) {
          B(u-r-.093,-.101,h,u+r+.093,.017,h+.221,sand);
          for(const s of [-1,1]) {
            const p=(x,z)=>v(u+s*x,-.179,z);
            quad(p(0,h-.058),p(.127,h-.058),p(.207,h+.341),p(0,h+.341),white);
          }
          if(j===3) {
            rod(v(u,-.048,h+.581),v(u,-.126,h+.581),.198,white,10);
            B(u-.054,-.128,h+.245,u+.054,.017,h+.414,white);
          }
        }
        if(triple&&j===4)for(const s of [-1,1])B(u+s*r,-.111,z,u+s*(r+.128),.033,h+.087,white);
      }
      if(triple) {
        B(x-2.349,-.209,z-.164,x+2.349,.089,z,sand);
        for(let k=-2;k<=2;k++)B(x+k*.926-.111,-.154,z-.302,x+k*.926+.111,.043,z-.144,white);
        for(const s of [-1,1])for(const t of [.172,.926,1.827])B(x+s*.862,-.086,z+t,x+s*1.016,.052,z+t+.134,sand);
      } else {
        B(x-.734,-.087,h,x+.734,.041,h+.147,sand);
        B(x-.786,-.179,z-.151,x+.786,.069,z,sand);
      }
    }
  }
  const exit=id===6||id===11;
  if(exit) {
    const x=id===6?0:4.459;
    wall(a,b,-.134,19.63,red,[...baseHoles.filter(q=>Math.abs(q.x-x)>1),...holes],141180+id);
    for(const [p,q] of [[a,x-.822],[x+.822,b]])if(q>p)B(p,-.054,1.084,q,.077,1.223,base);
  } else {
    wall(a,b,-.14,1.147,base,baseHoles,141171+id);
    wall(a,b,1.147,19.63,red,holes,229+id);
    B(a,-.119,1.074,b,.099,1.221,sand);
  }
  if(front) {
    for(const x of [-10.308,-3.459,3.459,10.308])for(let i=0;i<39;i++) {
      const r=i%2?.279:.381,z=1.202+i*.453;
      B(x-r,-.181,z,x+r,.136,z+.413,white);
      B(x-r-.014,-.196,z+.055,x+r+.014,-.159,z+.085,sand);
    }
    stonePorch();templeCrown();
  }
  if(side||front) {
    for(const [z,h,d,m] of [[15.759,15.938,.091,white],[15.911,16.143,.188,sand],[18.586,18.829,.248,white],
      [18.82,19.079,.176,sand],[19.063,19.266,.413,white],[19.25,19.419,.586,white],[19.399,19.524,.707,zinc]])B(a-d,-d,z,b+d,.276,h,m);
    for(let t=a+.232;t<b;t+=.557) {
      B(t-.094,-.459,18.923,t+.094,.087,19.202,sand);
      B(t-.114,-.499,19.102,t+.114,.047,19.247,white);
    }
  }
  if(rear)for(let j=0;j<9;j++) {
    const x=a+.21+(w-.42)*j/8;
    B(x-.209,-.149,.993,x+.209,.062,19.49,red);
  }
  const high=front||side?20.241:19.732;
  B(a,-.025,19.491,b,.424,high,red);
  B(a-.065,-.078,high,b+.065,.496,high+.097,sand);
}
export function oddFellows() {
  group('Oddfellows Hall / 229 College and four-storey auditorium');
  walls([[342.43,-412.96],[363.82,-412.9],[363.82,-426.38],[363.29,-426.39],[363.37,-454.47],
    [354.95,-454.5],[354.96,-459.66],[352.47,-459.67],[352.45,-454.45],[343.54,-454.4],
    [343.46,-426.54],[342.47,-426.51]],19.63,hallSide);
  stairs(fellows,base);
  // OID 141173 is the rooftop lift head, visible on the 2025 ortho.
  // The long flight descends to the rear roof, not the lane.
  B(348.224,-425.457,19.627,351.246,-418.567,24.743,red);
  B(348.112,-425.514,24.672,351.331,-418.446,24.827,sand);
  B(348.226,-425.393,24.826,351.181,-418.563,24.854,ash);
  place(v(349.716,-425.457),v(1,0),()=>{
    intake(-.873,0,22.244,.815,1.542,zinc);
    B(.198,-.074,21.918,1.192,.06,24.103,dark);
    B(.323,-.079,22.864,.489,-.037,22.916,white);
    B(.043,-1.226,21.735,1.424,.089,21.912,zinc);
    guard(.097,1.351,-1.182,21.934,.944,rail,.168);
  });
  for(let j=0;j<14;j++) {
    const y=-430.37+j*.28,z=19.633+(j+1)*.1627;
    B(349.881,y,z-.064,351.092,y+.289,z,zinc);
    if(j%3===0)for(const x of [349.921,351.05])pole(x,y+.09,z,z+.932,.027,rail,6);
  }
  for(const x of [349.921,351.05])for(const h of [-.057,.932])
    rod(v(x,-430.28,19.796+h),v(x,-426.62,21.912+h),.042,rail,6);
  for(const [x,y,u,t] of [[345.66,-425.73,346.586,-420.934],[346.14,-425.812,353.639,-424.795],
    [353.226,-427.746,358.841,-426.902],[357.766,-429.391,358.86,-426.974],[349.317,-445.486,351.556,-444.011]]) {
    B(x,y,19.747,u,t,20.446,zinc);
    for(let j=x+.197;j<u;j+=.944)B(j,y-.037,19.626,j+.046,t+.073,20.488,sash);
  }
  for(const [x,y] of [[350.123,-418.871],[360.12,-421.728],[346.013,-432.131],[351.13,-437.862],
    [348.171,-438.761],[351.294,-444.517],[347.641,-450.108],[358.242,-452.773]]) {
    B(x-.588,y-1.084,19.608,x+.569,y+.917,20.427,zinc);
    for(const t of [-.486,.438]) {
      pole(x,y+t,20.394,20.501,.394,dark,10);
      for(let j=0;j<7;j++)rod(v(x,y+t,20.513),v(x+.376*Math.cos(j*.898),y+t+.376*Math.sin(j*.898),20.535),.028,zinc,6);
    }
  }
}

// 34 Ross is a separate house south of the Gage loading apron. Its
// south polygonal bay has a small hip intersecting the main roof.
const house=[[366.83,-443.4],[366.84,-452.52],[366.84,-452.86],[373.78,-452.48],[375.21,-454.07],
  [378.52,-453.97],[379.85,-452.21],[385.62,-452.2],[385.61,-446.12],[386.97,-446.12],
  [386.97,-443.36],[386.19,-443.36],[386.18,-439.47],[385.27,-439.47],[385.26,-438.78],
  [372.58,-438.78],[372.43,-443.57]];
const shingles=new M(0x564747,.228), fascia=new M(0x8a7768,.0218);
function residence(w,id) {
  const b=w/2,a=-b,holes=[],door=id===9;
  const axes=id===0?[-2.995,.061,3.162]:id===2?[-1.621,1.593]:id===6?[-1.578,1.523]:
    id===7?[-1.431,1.459]:id===14?[-4.501,-1.674,1.618,4.548]:id===16?[-1.413,1.347]:
    [3,4,5,9,11,15].includes(id)?[0]:[];
  for(const x of axes) {
    const pair=id===4||id===11;
    if(id===7) {
      // The south half of the east bay is visible beside the green
      // porch of 32 Ross. The yellow arches project over the side lights.
      holes.push(cut(x,1.062,.185,.849,{count:2,trim:sash,room:.641}));
      for(const z of [1.349,4.379]) {
        holes.push(cut(x,1.358,z,z+1.978,{trim:sash,depth:.187,split:z+1.337,count:1,room:1.76}));
        for(const s of [-1,1])B(x+.681*s,-.113,z,x+.817*s,.029,z+2.039,sand);
        B(x-.872,-.172,z-.122,x+.872,.081,z,white);
        B(x-.855,-.112,z+1.976,x+.855,.089,z+2.144,sand);
      }
      continue;
    } else if(door) {
      holes.push(entry(0,1.543,ross.top,3.691,{trim:oak,depth:.203,wood:true,count:2}));
      for(const s of [-1,1]) {
        B(s*.82,-.126,.143,s*1.041,.03,3.774,sand);
        B(s*.879,-.183,1.099,s*.985,-.064,3.713,white);
      }
      B(-1.136,-.237,3.676,1.136,.097,3.961,white);
      B(-1.225,-.39,3.921,1.225,.076,4.037,fascia);
      sign('34',0,-.25,3.726,.291,.158,rail);
      downlight(0,-.269,3.886);
    } else {
      holes.push(cut(x,.851,.186,.796,{trim:dark,room:.499,count:2}));
      holes.push(cut(x,pair?1.871:1.036,1.426,3.27,{rise:.193,arch:base,trim:sash,count:pair?2:1,room:1.354,grid:4}));
    }
    holes.push(cut(x,pair?1.676:1.001,4.629,6.391,{trim:sash,count:pair?2:1,depth:.166,room:1.474,grid:4}));
    const r=pair?.944:.627;
    B(x-r,-.071,6.386,x+r,.018,6.554,sand);
    B(x-r-.061,-.151,4.502,x+r+.061,.016,4.618,base);
  }
  wall(a,b,-.14,7.14,rose,holes,804457+id);
  if(id===7) {
    for(let j=0;j<28;j++)B(a+j*.217,-.106,3.804,a+j*.217+.113,.012,3.972,sand);
    for(let j=0;j<27;j++) {
      const p=j=>v(-2.713+j*.199,-.181,6.612+.466*Math.sin(j*Math.PI/27));
      rod(p(j),p(j+1),.084,sand,7);
      rod(p(j),p(j).add(v(0,0,-.121)),.047,white,5);
    }
    const h=10.094,r=1.045;
    for(const s of [-1,1]) {
      const u=v(2.588*s,-.205,7.126),t=v(0,-.205,h);
      quad(u,v(s*r,-.205,7.126),v(s*r,-.205,8.898),v(s*r,-.205,8.898),rose);
      quad(u,t,t.add(v(0,4.017,0)),u.add(v(0,4.017,0)),shingles);
      rod(u,t,.122,white,6);
      rod(u.add(v(0,-.081,.119)),t.add(v(0,-.081,.119)),.058,fascia,6);
      B(1.874*s,-.287,7.487,2.128*s,-.164,7.676,white);
    }
    quad(v(-r,-.205,8.897),v(r,-.205,8.897),v(0,-.205,h),v(0,-.205,h),rose);
    wall(-r,r,7.126,8.9,rose,[-.648,0,.648].map(x=>cut(x,.443,7.278,x?8.282:8.53,
      {count:1,fine:true,depth:.093,trim:sash,room:.711,head:sand})),34,-.205);
    B(-1.067,-.289,8.492,1.066,-.183,8.622,white);
  }
  if(!door)B(a,-.074,.847,b,.073,1.036,base);
  B(a,-.052,6.871,b,.078,7.018,sand);
  B(a-.096,-.206,7.011,b+.096,.262,7.148,fascia);
  for(let u=a+.192;u<b-.05;u+=.425)B(u-.046,-.139,6.778,u+.046,.031,7.037,white);
  if(id===7||id===11||id===14)for(const x of [a+.153,b-.157]) {
    for(let j=0;j<29;j++)B(x-.116,-.071,1.038+j*.201,x+.119,.028,1.187+j*.201,j%4?rose:red);
  }
}
export function rossHouse(f) {
  const p=f.at(f.width,0),m=f.at(f.width/2,0);
  const id=house.findIndex(([x,y])=>Math.hypot(p.x-x,p.y-y)<.025);
  if(id<0)throw Error('Unmapped Ross elevation at '+[p.x,p.y]);
  place(m,f.u.scale(-1),()=>residence(f.width,id));
}
export function supersededRossRoof(a,b,c,z) {
  return Math.abs(z-10.37)<.003&&[a,b,c].every(p=>p.x>366.78&&p.x<387.05&&p.y< -438.734&&p.y> -454.15);
}
function hip(corners,cap,z) {
  for(let i=0;i<corners.length;i++) {
    const j=(i+1)%corners.length;
    const a=v(...corners[i],7.129),b=v(...corners[j],7.129),c=v(...cap[j],z),d=v(...cap[i],z);
    quad(a,b,c,d,shingles);
    rod(a,d,.039,fascia,6);
    for(let k=1;k<24;k++) {
      const f=k/24;
      rod(a.scale(1-f).add(d.scale(f)),b.scale(1-f).add(c.scale(f)),.012,fascia,4);
    }
  }
  cityscapeRoof(cap.map(([x,y])=>v(x,y)),z,shingles);
}
export function rossRoof() {
  stairs(ross,base);
  hip([[372.29,-452.526],[385.831,-452.394],[386.391,-438.606],[372.398,-438.571]],
    [[374.771,-449.506],[383.157,-449.463],[383.379,-441.742],[374.826,-441.692]],10.37);
  hip([[366.655,-453.016],[373.902,-452.586],[373.869,-443.241],[366.621,-443.166]],
    [[368.639,-450.967],[373.275,-450.799],[373.193,-444.942],[368.589,-444.984]],9.473);
  hip([[373.616,-452.501],[375.115,-454.272],[378.566,-454.193],[380.029,-452.371],[379.82,-449.064],[373.887,-449.052]],
    [[375.854,-451.551],[376.24,-451.907],[377.18,-451.908],[377.651,-451.353],[377.618,-450.397],[375.947,-450.491]],10.03);
  hip([[384.913,-446.347],[387.196,-446.304],[387.174,-443.191],[384.931,-443.133]],
    [[384.417,-445.663],[386.398,-445.621],[386.414,-443.963],[384.412,-443.91]],8.387);
  for(const [x,y,z] of [[374.989,-440.419,10.68],[381.334,-440.216,10.533],[382.098,-451.369,10.412]]) {
    B(x-.418,y-.22,7.433,x+.427,y+.231,z,rose);
    B(x-.467,y-.277,z-.134,x+.5,y+.301,z+.036,sand);
    for(const s of [-1,1])pole(x+s*.237,y,z,z+.273,.152,base,8);
  }
}
