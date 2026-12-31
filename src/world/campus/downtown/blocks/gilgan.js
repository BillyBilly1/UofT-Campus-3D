// 686 Bay Street, MP 2503@50H_SOUTH_3#32.
// The survey contains two faces of each 200 mm IGU and multiple coincident
// core skins. Rebuild them as one outward room assembly. The sequenced bends,
// slab elevation changes, auditorium cantilever and two roof levels are
// surveyed. Interiors, plant details and door hardware are visual inference.
import { v,M,frame,B,plate,sides,quad,rod,pole,two,zinc,iron,ink,dark,steel,white,emitter } from '../geometry.js';
import { clear,vision,safety,ivory,joint,satin,ceramic,led,wire,door,lettering,light,louvre,fan,pipeRoute } from './parts.js';
import { raised } from '../architecture/sign.js';
import { elm,nw,sw,dock,eastCorner,bayEnd,northEdge } from './gilgan-plan.js';
import { elmPlant } from './gilgan-elm.js';
import { paths } from './gilgan-curve.js';
import { curtain,room } from './glazier.js';
const slateRoof=new M(0x736d68,.281);
const deep=new M(0x213746,.386),core=new M(0x354854,.301),shade=new M(0x466171,.342),
  sea=new M(0x709195,.322),mist=new M(0xacbfc1,.323),blue=new M(0x3576a5,.333),
  silk=new M(0xdde2df,.328),foam=new M(0xcdd9d9,.34),frit=new M(0xc2d6d2,.33),
  nickel=new M(0xa3acac,.401),night=new M(0x263b50,.357),egg=new M(0xd6d4ca,.202),
  cove=new M(0xb37c52,.212),oak=new M(0xa5693e,.221),beech=new M(0xcca16e,.22),
  warm=new M(0xf1d6a2,.812),black=new M(0x283136,.31),heat=new M(0x8a7564,.22),
  pavement=new M(0x9c9992,.0214),soft=new M(0x8fa6af,.341),cobalt=new M(0x235583,.428),
  aqua=new M(0x209dd0,.458),base=new M(0x80857f,.22),soil=new M(0x4c4e4a,.223);
const south=[1287.479,-798.308],corner=[1327.06,-798.161],
  bend=[1326.98,-776.472],slit=[1326.914,-758.028],ne=[1326.793,-724.937],
  seat=[1286.19,-798.314];
const prefix=[1304.833,-725.019],gutter=[1304.834,-725.45],
  fin=[1302.874,-725.456],notch=[1302.872,-725.026];
const lower=[elm,seat,south,corner,bend,slit,ne,nw,sw,dock];
const levels=[15.6,20.3,25.1,30,34.5,39,...Array.from({length:14},(_,i)=>39+4.3*(i+1))].map(z=>z+.179);
const beam=(p,q,r,m)=>rod(p,q,r,m,6);
function name(f,x,d,z,w,h){
  raised(f,'Sick',x-w*.266,d,z,w*.464,h,aqua,'bold',.157);
  raised(f,'Kids',x+w*.239,d,z,w*.517,h,cobalt,'bold',.157);
}
function strip(f,z,t,k,part){
  const w=f.width;
  const n=Math.max(1,Math.round(w/1.6));
  const backing=part==='west'?shade:part==='lab'?night:part==='north'?sea:core;
  const top=k<5?[18.629,24.829,29.129,33.629,38.129][k]:t-1.043;
  const sill=k<5?[15.779,22.379,26.679,30.929,35.429][k]:z+.797;
  const mechanical=(k===3||k===4)&&(part==='south'||part==='bay-s'||part==='bay-n');
  if(mechanical){
    f.wall(0,w,.037,z,t,deep);
    for(let j=0;j<n;j++){
      const l=j*w/n,r=(j+1)*w/n,a=l+.206,b=r-.206;
      f.rail(l,l+.184,-.092,.045,z,t,shade);
      if(j===0||j===n-1||j%7===5)f.rail(l+.188,r,-.074,.054,z,t,core);
      else{
        louvre(f,a,b,-.02,z+(k===3?.493:.034),t-(k===4?.693:.027),.162,shade,black);
        f.rail(r-.193,r,-.077,.049,z,t,shade);
      }
    }
    return;
  }
  const bcl=part==='lab'?shade:k<3?soft:k<5?sea:mist;
  f.wall(0,w,.019,sill,top,k<2?clear:vision);
  if(sill-z>.008)f.wall(0,w,0,z,sill,bcl);
  f.wall(0,w,0,top,t,k>5?frit:bcl);
  for(const a of [sill+.019,top-.046])f.rail(0,w,-.048,.055,a-.024,a+.024,nickel);
  // The wide opaque belt reads through ceramic frit, with the steel splice
  // visible between neighbouring floors and at each glazed corner.
  if(k>=5){
    f.wall(0,w,-.014,top+.187,t-.049,foam);
    f.wall(0,w,-.013,z+.067,sill-.346,frit);
  }
  for(let j=0;j<=n;j++){
    const x=w*j/n;
    f.rail(x-.026,x+.025,-.061,.076,z,t,part==='lab'?core:nickel);
    if(j<n){
      const u=x+.5*w/n;
      if(k>=5&&j%3!==0)f.rail(u-.012,u+.012,-.032,.032,sill,top,core);
      if((j*3+k*7+Math.floor(w))%13<4){
        const d=[.27,.41,.71][(j+k)%3];
        f.wall(x+.073,x+w/n-.073,.273,top-(top-sill)*d,top,part==='north'?sea:foam);
        f.box(x+.068,.224,top-(top-sill)*d-.017,x+w/n-.068,.306,top-(top-sill)*d+.03,nickel);
      }
    }
  }
  const rooms=Math.max(1,Math.floor(n/4));
  for(let j=0;j<rooms;j++){
    const a=w*j/rooms,b=w*(j+1)/rooms,d=2.43+(j%3)*.168;
    f.wall(a,b,d,sill-.026,top+.043,(j+k)%5===1?backing:part==='west'?night:shade);
    f.cap(a,b,.018,d,sill-.007,core);
    f.cap(b,a,.018,d,top,egg);
    if((j+k)%3!==2)light(f,a+.39,b-.42,d*.741,top-.112);
    if((j*7+k)%4!==1){
      f.box(a+.41,1.243,sill+.11,b-.316,1.916,sill+.297,egg);
      for(let x=a+.81;x<b-.561;x+=1.241)f.box(x,1.315,sill+.297,x+.421,1.663,sill+.522,part==='west'?core:soft);
    }
    if(j>0)f.box(a-.052,.3,sill,a+.071,d,top,backing);
  }
}
function atrium(){
  // Six distinct 3-storey neighbourhoods. The lobby floors and the two
  // different glass lobes are separated by a full metal shelf at each turn.
  const zones=[20.479,34.679,46.779,60.679,72.479,86.479,99.379];
  for(let i=0;i<paths.length;i++){
    const path=paths[i],z=zones[i],t=zones[i+1];
    const ring=[...path,[1320.113,-758.061],[1320.18,-776.514]];
    plate([ring],z,shade,true);
    plate([ring],z+.769,egg);
    plate([ring],t-.182,silk,true);
    plate([ring],t-.013,shade);
    const lines=i%2?[.191,.307,.62,.748,.864]:[.125,.338,.484,.648,.783,.88];
    let run=0;
    for(let j=1;j<path.length;j++){
      const f=frame(path[j-1],path[j]),w=f.width;
      f.wall(0,w,0,z+.728,t-.127,safety);
      f.wall(0,w,0,z,z+.728,partColour(i));
      f.wall(0,w,0,t-.127,t,nickel);
      f.rail(0,w,-.071,.164,z+.637,z+.798,nickel);
      if(run<=0){
        f.rail(-.032,.034,-.07,.191,z+.77,t-.109,core);
        run=1.24;
      }
      run-=w;
      for(const h of lines){
        const a=z+(t-z)*h;
        f.rail(0,w,-.042,.064,a-.026,a+.03,core);
      }
    }
    const rear=frame([1320.121,-776.505],[1320.062,-758.054]);
    rear.wall(0,rear.width,.021,z,t,core);
    for(let j=0;j<3;j++){
      const h=z+.774+(t-z-.775)*j/3;
      rear.box(0,-3.381,h-.274,rear.width,.123,h,ivory);
      rear.wall(.11,rear.width-.11,-3.381,h,h+1.063,safety);
      rear.box(.077,-3.46,h+1.041,rear.width-.07,-3.339,h+1.103,satin);
      for(let x=1.314;x<17.63;x+=3.311){
        rear.box(x-.077,-2.826,h,x+.076,-2.631,h+3.715,satin);
        light(rear,x-.71,x+1.047,-3.067,h+3.563);
      }
    }
    for(const y of [-773.19,-760.79])pole(1324.792,y,z,t,.174,ivory,14);
    for(let k=0;k<6;k++){
      const a=1.411+2.745*k;
      rear.box(a-.968,-5.17,z+.777,a+.967,-4.408,z+1.136,i%2?oak:cove);
      rear.box(a-.92,-5.13,z+1.122,a+.92,-4.447,z+1.222,k%2?frit:blue);
    }
  }
}
function partColour(i){return i===3||i===5?ivory:shade;}
function cladding(){
  for(let k=0;k<levels.length-1;k++){
    const z=levels[k],t=levels[k+1];
    const apron=k<5;
    const southStart=apron?elm:south;
    const faces=[[southStart,corner,'south'],[corner,bend,'bay-s'],[slit,ne,'bay-n'],[ne,prefix,'north'],[notch,nw,'north'],[nw,apron?sw:south,'west']];
    if(apron)faces.push([sw,dock,'lab'],[dock,elm,'lab']);
    if(k===0)faces.push([bend,slit,'bay-n']);
    for(const [a,b,part] of faces)strip(frame(a,b),z,t,k,part);
    for(const [a,b] of [[prefix,gutter],[gutter,fin],[fin,notch]]){
      const f=frame(a,b);
      f.wall(0,f.width,0,z,t,night);
      f.box(.021,-.035,z,f.width-.021,.022,z+.063,satin);
    }
  }
  // Roof of the low Elm Street wing alongside 95 Walton.
  const setback=[elm,south,sw,dock];
  plate([setback],39.179,base);
  for(const [a,b] of [[sw,dock],[dock,elm],[elm,south]]){
    const f=frame(a,b);
    f.box(0,-.13,39.061,f.width,.28,39.74,nickel);
    f.box(-.039,-.177,39.722,f.width+.033,.336,39.818,satin);
  }
  elmPlant();
  for(let j=0;j<14;j++)B(1268+j*1.257,-797.04,39.154,1268.039+j*1.257,-773.91,39.192,pavement);
  atrium();
}

function airPlant(){
  // LiDAR 2503 returns 1/2/4. The outline represented the perimeter
  // screen. The walkable roof and the top of the ventilated screen differ.
  const z=99.379,deck=107.849,top=113.779;
  const upper=[south,corner,bend,[1325.011,-776.48],[1324.943,-758.037],slit,ne,prefix,gutter,fin,notch,nw];
  const edges=[112.914,112.914,112.905,112.916,108.917,108.917,108.917,112.905,112.902,112.941,112.903,112.911];
  for(let i=0;i<upper.length;i++){
    const f=frame(upper[i],upper[(i+1)%upper.length]),w=f.width;
    const rim=edges[i];
    const t=rim-.109;
    const n=Math.max(1,Math.round(w/1.584));
    const dark=i===3||i===8;
    f.wall(0,w,0,z,t,dark?core:i===0||i===1?foam:mist);
    f.wall(w,0,.201,deck,t,steel);
    for(let u=.235;u<w-.1;u+=2.352) {
      f.box(u-.058,.165,deck-.04,u+.056,.286,t-.007,wire);
      if(t-deck>2.7)beam(f.p(u,.267,t-.561),f.p(u,1.26,deck+.024),.037,nickel);
    }
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      f.rail(x-.017,x+.017,-.034,.024,z,t,dark?deep:sea);
    }
    for(const k of [100.279,102.929,105.279,107.479,109.279,111.979])if(k<t-.01)f.rail(0,w,-.025,.028,k,k+.039,dark?soft:sea);
    f.rail(-.012,w+.012,-.19,.302,t-.078,rim,nickel);
    f.rail(-.024,w+.024,-.222,.314,rim-.023,rim+.029,satin);
    const last=edges[(i+1)%edges.length];
    if(last!==rim)f.box(w-.128,-.073,Math.min(last,rim)-.136,w+.123,.303,Math.max(last,rim),nickel);
    if(i===0){
      for(let k=0;k<3;k++){
        const x=2.997+k*1.526;
        f.rail(x,x+.841,-.048,.118,102.928,109.211,black);
        for(const d of [.023,.791])f.rail(x+d,x+d+.039,-.074,-.027,102.928,109.21,nickel);
        f.rail(x,x+.841,-.065,.009,106.041,106.103,sea);
      }
      name(f,31.219,-.228,101.776,10.235,2.894);
    }
    // Bay elevation: four narrow vertical slots and four real lines of
    // channel letters. South has *three* slots and its own two-tone logo.
    if(i===1){
      for(let k=0;k<4;k++){
        const a=2.361+k*1.492;
        f.rail(a,a+.809,-.056,.022,101.156,107.549,black);
        for(const x of [a-.033,a+.809])f.rail(x,x+.039,-.084,.011,101.109,107.595,nickel);
        f.rail(a-.02,a+.842,-.084,.01,104.184,104.25,sea);
      }
      for(const [k,word,length] of [[0,'PETER GILGAN',10.114],[1,'CENTRE FOR',8.968],[2,'RESEARCH',7.947],[3,'AND LEARNING',10.934]]){
        const h=106.254-1.702*k;
        const u=8.151+length*.5;
        for(const z0 of [.191,.941])f.rail(8.146,8.13+length,-.162,-.058,h+z0,h+z0+.063,wire);
        raised(f,word,u,-.309,h,length,1.124,wire,'roman',.222);
        raised(f,word,u,-.329,h,length,1.124,ivory,'roman',.021);
      }
    }
    if(i===5){
      for(let k=0;k<20;k++){
        const a=.75+k*1.601;
        f.rail(a,a+.724,-.151,.003,101.025,107.458,deep);
        f.rail(a+.724,a+1.477,-.211,.022,100.914,107.562,foam);
        f.rail(a,a+.724,-.192,-.105,104.119,104.16,nickel);
      }
    }
    if(i===3||i===10)louvre(f,.144,w-.145,-.127,100.581,108.917,.137,nickel,ink);
  }
  plate([upper],deck,base);
  const penthouse=[[1302.942,-761.861],[1305.042,-761.853],[1305.096,-776.554],[1314.546,-776.519],[1314.549,-777.367],[1324.576,-777.328],[1324.399,-728.145],[1317.719,-728.171],[1317.708,-725.491],[1303.218,-725.572]];
  sides([penthouse],deck,top,egg);
  plate([penthouse],top,silk);
  for(let j=0;j<penthouse.length;j++){
    const f=frame(penthouse[j],penthouse[(j+1)%penthouse.length]);
    f.box(-.075,-.091,top-.118,f.width+.076,.23,top+1.382,ivory);
    f.box(-.125,-.123,top+1.361,f.width+.14,.26,top+1.459,satin);
  }
  // Long white roof, single rectangular hatch, paired short stacks.
  B(1308.32,-751.446,top-.02,1317.522,-746.872,top+.393,zinc);
  B(1308.493,-751.333,top+.39,1317.33,-747.035,top+.452,soft);
  for(let i=0;i<=5;i++)B(1308.479+i*1.769,-751.344,top+.416,1308.536+i*1.769,-747.03,top+.481,nickel);
  for(const y of [-746.899,-751.292]){
    pole(1318.677,y,top,top+1.32,.347,heat,16);
    pole(1318.677,y,top+1.299,top+1.462,.396,wire,16);
    pole(1318.677,y,top+1.461,top+1.475,.278,ink,16);
  }
  for(let i=0;i<23;i++){
    const y=-775.835+i*2.046;
    if(y>-751.62 && y< -746.54)continue;
    B(1305.62,y,top-.037,1323.823,y+.023,top+.012,egg);
  }
  B(1305.54,-767.736,top-.016,1310.825,-762.056,116.306,egg);
  for(let j=0;j<10;j++){
    const x=1305.687+j*.537;
    B(x,-767.745,top+.127,x+.032,-767.716,116.287,zinc);
  }
  louvre(frame([1305.671,-767.745],[1310.683,-767.745]),.183,4.881,-.044,top+.461,116.074,.099,steel);
  for(let j=0;j<=10;j++)B(1305.67+j*.483,-767.762,116.296,1305.695+j*.483,-762.046,116.349,ivory);
  pipeRoute([v(1310.53,-764.225,top+1.312),v(1312.72,-764.225,top+1.312),v(1312.72,-766.743,top+1.312),v(1314.143,-766.743,top+1.312),v(1314.143,-766.743,top)],.276,satin);
  // West stack line. The cluster is interrupted twice, at the riser and at
  // the stair. Nine surveyed centres follow the aerial rather than even pitch.
  const bank=[[1290.496,-739.041,1296.654,-728.647,113.893],
    [1290.675,-752.906,1296.769,-742.716,113.892],
    [1290.731,-766.796,1296.94,-753.622,114.096]];
  for(const [l,b,r,t,h] of bank){
    B(l,b,deck-.067,r,t,h-.086,nickel);
    B(l-.07,b-.04,h-.102,r+.05,t+.11,h,ivory);
    for(let d=b+.234;d<t;d+=.624)B(l,d,h-.004,r,d+.042,h+.039,satin);
    louvre(frame([l,t],[l,b]),.18,t-b-.211,-.075,deck+.351,h-.231,.148,wire);
    for(const q of [l+.14,r-.218]){
      B(q,b-.105,deck+.07,q+.114,b,h-.062,steel);
      B(q,t,deck+.07,q+.114,t+.117,h-.062,steel);
    }
    for(let u=l+.592;u<r;u+=1.058)B(u,b-.089,deck+.213,u+.029,b+.08,h-.103,sea);
    const riser=frame([l,b],[r,b]);
    for(let j=0;j<2;j++)riser.box(1.484+j*2.311,-.183,deck+.139,3.624+j*2.311,-.008,deck+2.37,wire);
  }
  for(const y of [-731.318,-734.722,-737.984,-745.754,-752.246,-755.515,-758.817,-762.148,-765.332]){
    const x=1292.944-.00372*(y+775),bed=y< -753.4?114.096:113.893;
    pole(x,y,bed-.011,bed+.545,1.005,wire,20);
    pole(x,y,bed+.519,bed+2.739,.741,nickel,24);
    for(const z0 of [bed+.51,bed+1.19,bed+2.71])pole(x,y,z0,z0+.076,.791,satin,24);
    pole(x,y,bed+2.779,bed+2.903,.811,satin,24);
    pole(x,y,bed+2.901,bed+2.915,.679,black,24);
    for(const k of [-.87,.87])beam(v(x+k,y-.761,bed+.03),v(x+k*.62,y-.452,bed+2.25),.048,steel);
  }
  // A low duct and raised cover are separated by the exposed transfer joint.
  for(const [b,t,h] of [[-768.032,-754.086,110.221],[-752.772,-731.721,111.678]]){
    B(1297.11,b,deck-.056,1299.337,t,h, silk);
    B(1297.011,b-.073,h-.133,1299.448,t+.097,h+.019,satin);
    for(let y=b+.223;y<t;y+=1.622)B(1297.08,y,h-.024,1299.373,y+.047,h+.042,soft);
  }
  for(const y of [-737.037,-751.121,-759.554,-765.482])
    B(1296.413,y,deck+.312,1297.27,y+1.162,deck+1.289,ivory);
  for(const y of [-769.277,-771.025]){
    B(1293.12,y-.289,deck,1294.152,y+.641,deck+1.417,steel);
    fan(1293.615,y+.131,deck+1.417,.427,5);
  }
  // Steel transfer rack separating the exhaust row from the cooling bank.
  for(let k=0;k<=9;k++){
    const x=1289.531+k*1.388;
    for(const y of [-777.481,-773.841]){
      B(x-.082,y-.084,deck,x+.082,y+.081,deck+3.292,wire);
      if(k<9){
        beam(v(x,y,deck+.388),v(x+1.388,y,deck+3.186),.061,steel);
        beam(v(x,y,deck+3.255),v(x+1.388,y,deck+.28),.051,zinc);
      }
    }
    B(x-.083,-777.677,deck+3.259,x+.083,-773.591,deck+3.482,satin);
  }
  for(let k=0;k<7;k++){
    const y=-777.522+k*.609;
    B(1289.31,y-.052,deck+3.418,1302.194,y+.052,deck+3.532,nickel);
  }
  // Four individual cooling cells, two pairs either side of the seam.
  // Their upper lips, steel supports and intake screens are visible over
  // the southern parapet. Steam returns are excluded from the solid roof.
  for(const [a,b] of [[-787.017,-778.949],[-795.692,-787.632]]){
    const l=1292.884,r=1298.753,h=116.913,x=1295.894;
    for(const u of [l+.184,r-.178]){
      for(let i=0;i<4;i++){
        const y0=a+.108+i*2.615;
        B(u-.104,y0-.127,deck-.103,u+.107,y0+.119,h-3.405,wire);
        if(i){
          beam(v(u,y0,deck+.231),v(u,y0-2.615,h-3.457),.043,zinc);
          beam(v(u,y0,h-3.457),v(u,y0-2.615,deck+.231),.043,zinc);
        }
      }
    }
    B(l,a,h-3.633,r,b,h-.149,wire);
    B(l-.047,a-.047,h-.204,r+.046,b+.047,h,ivory);
    for(const [u,v] of [[[l,b],[l,a]],[[r,a],[r,b]],[[l,a],[r,a]],[[r,b],[l,b]]]){
      const f=frame(u,v);
      louvre(f,.18,f.width-.174,-.088,h-3.369,h-.576,.124,zinc,deep);
      f.box(-.04,-.115,h-3.536,f.width+.04,.047,h-3.431,nickel);
      f.box(-.04,-.115,h-.465,f.width+.04,.047,h-.378,nickel);
    }
    for(const y of [a+2.027,b-2.026]){
      fan(x,y,h,1.751,19);
      for(const rad of [1.582,1.816])for(let j=0;j<32;j++){
        const p=m=>v(x+rad*Math.cos(Math.PI*m/16),y+rad*Math.sin(Math.PI*m/16),h+.338);
        beam(p(j),p(j+1),.019,steel);
      }
    }
    for(let j=0;j<7;j++){
      const y=a+.075+j*1.317;
      B(r+.23,y-.046,h-.71,r+.31,y+.046,h+.804,wire);
      if(j)beam(v(r+.27,y,h+.798),v(r+.27,y-1.317,h+.798),.04,satin);
    }
    B(r-.101,a,h-.273,r+.426,b,h-.19,zinc);
  }
  B(1301.377,-786.266,deck,1305.36,-782.092,deck+.341,zinc);
  B(1301.53,-786.112,deck+.338,1305.196,-782.257,deck+.354,shade);
  B(1311.546,-783.58,deck-.06,1320.978,-780.362,111.312,egg);
  B(1311.45,-783.631,111.244,1321.109,-780.284,111.341,satin);
  louvre(frame([1311.548,-783.613],[1320.98,-783.613]),.096,9.349,-.067,108.12,111.09,.127,wire);
  for(let i=0;i<8;i++){
    const x=1311.929+i*1.154;
    B(x,-783.525,111.339,x+.056,-780.416,111.379,heat);
    B(x+.079,-783.344,111.341,x+.682,-780.733,111.35,new M(i>4?0x987d5c:0xbb8e64,.237));
  }
  for(const a of [0,.471,.941]){
    pipeRoute([v(1320.86,-781.981-a,deck+1.111),v(1323.419+a,-781.981-a,deck+1.111),
      v(1323.419+a,-778.666,deck+1.111),v(1323.419+a,-778.666,deck+2.457),v(1323.419+a,-777.134,deck+2.457)],.097,wire);
  }
  // The asphalt maintenance deck is a distinct level behind the windscreen.
  for(let k=0;k<15;k++){
    const y=-797.198+k*1.283;
    B(1299.824,y,deck-.022,1324.49,y+.033,deck+.012,slateRoof);
  }
  for(const x of [1300.121,1306.832,1310.264,1321.743]){
    B(x,-797.218,deck-.03,x+.042,-778.42,deck+.017,slateRoof);
    for(const y of [-796.508,-789.456]){
      pole(x,y,deck-.046,deck+.133,.109,ink,10);
      pole(x,y,deck+.126,deck+.161,.127,nickel,10);
    }
  }
}
function revolving(f,x,d,z){
  const r=1.235;
  for(let i=0;i<28;i++){
    const a=2*Math.PI*i/28,b=2*Math.PI*(i+1)/28;
    const point=(u,h)=>f.p(x+r*Math.cos(u),d+r*Math.sin(u),z+h);
    if(i%14>1&&i%14<12){
      beam(point(a,2.693),point(b,2.693),.047,satin);
      continue;
    }
    quad(point(a,.042),point(b,.042),point(b,2.642),point(a,2.642),clear);
    for(const h of [.082,2.632])beam(point(a,h),point(b,h),.066,steel);
    if(i%2===0)beam(point(a,.023),point(a,2.683),.038,steel);
  }
  for(let j=0;j<4;j++){
    const a=j*Math.PI/2+.29;
    const p=h=>f.p(x,d,z+h),q=h=>f.p(x+(r-.056)*Math.cos(a),d+(r-.056)*Math.sin(a),z+h);
    quad(p(.071),q(.071),q(2.629),p(2.629),clear);
    for(const h of [.088,1.07,2.63])beam(p(h),q(h),.04,satin);
    beam(q(.075),q(2.625),.044,nickel);
  }
  beam(f.p(x,d,z),f.p(x,d,z+2.745),.078,satin);
}
function bayVestibule(f){
  // South-most two double doors and revolving drum at the polished lintel.
  const l=13.518,r=23.158,z=.214,h=2.779;
  f.cap(l-.35,r+.39,-.532,3.54,z+.006,pavement);
  f.wall(l,r,.096,h,5.243,clear);
  f.box(l-.16,-.374,h-.122,r+.16,.337,h+.216,satin);
  for(const x of [l,l+2.913,l+6.153,r])f.box(x-.097,-.348,.146,x+.097,.178,h+.192,satin);
  for(const x of [l+.139,l+3.072])door(f,x,x+2.581,.036,z,2.477,satin,'push');
  revolving(f,l+7.917,.952,z);
  const mirror=new M(0xb7b9b4,.433),sapphire=new M(0x163665,.414);
  f.rail(l+5.839,l+6.323,-.389,.294,z,h+.222,mirror);
  f.rail(l+6.323,l+6.743,-.337,.294,z,h+.181,sapphire);
  raised(f,'686 Bay Street',l+6.169,-.404,1.897,1.623,.147,night,'medium',.014,0,true);
  // Street lettering stands on an unbroken polished lintel extending over
  // the adjacent blue display wall, free of the upper auditorium return.
  f.rail(8.648,r+.16,-.416,.024,h-.022,h+.214,mirror);
  f.rail(8.649,r+.16,-.423,.023,h+.213,h+.237,ink);
  raised(f,'PETER GILGAN CENTRE FOR RESEARCH AND LEARNING',14.224,-.442,h+.248,10.768,.321,ivory,'medium',.068);
  raised(f,'SickKids',21.635,-.464,h+.24,3.068,.851,ivory,'bold',.111);
  for(let i=0;i<7;i++){
    const a=8.713+i*.662;
    f.rail(a,a+.648,-.118,.018,.218,h-.033,i%2?deep:sapphire);
    f.rail(a+.642,a+.663,-.141,.011,.228,h-.04,nickel);
    for(let j=0;j<11;j++)f.wall(a+.209,a+.219,-.126,2.093-j*.11,2.156-j*.11,soft);
  }
  f.box(l+5.871,-.448,1.14,l+6.007,-.387,1.473,steel);
  f.wall(l+5.883,l+5.997,-.455,1.195,1.413,ink);
  for(const x of [l+6.641,r-.141])f.box(x-.03,-.236,h+.213,x+.03,.024,5.227,core);
  for(let i=0;i<5;i++){
    const a=24.178+i*2.261;
    f.rail(a,a+2.236,-.119,.266,.219,2.937,i%2?cobalt:deep);
    if(i===1||i===3){
      for(let k=0;k<5;k++)f.wall(a+.28,a+1.928-k*.121,-.125,1.68-k*.113,1.69-k*.113,foam);
    }
  }
  f.box(8.983,6.712,.202,36.754,7.023,13.79,core);
  f.cap(.003,37.441,.031,7.244,.179,egg);
  for(let x=1.437;x<36;x+=3.196){
    // Both swing pairs and the entire revolving sweep must be clear.
    const overDoor=x+.078>l&&x-.078<r;
    f.box(x-.078,.114,overDoor?h+.154:.222,x+.078,.45,13.717,black);
    f.box(x-.175,4.773,.143,x+.167,5.096,13.714,nickel);
    for(const d of [2.181,3.935,5.433])light(f,x-.711,x+.821,d,4.951);
  }
  f.box(22.592,2.763,.21,28.291,3.47,1.108,oak);
  f.box(22.525,2.704,1.089,28.358,3.563,1.18,egg);
  for(const a of [23.746,27.507])f.box(a,2.752,1.188,a+.412,3.056,1.452,deep);
  for(let k=0;k<13;k++){
    const u=2.343+k*.319,z=.185+k*.165;
    f.box(u,3.039,.173,u+.341,6.719,z+.176,beech);
    f.box(u-.022,3.021,z+.137,u+.324,6.72,z+.182,nickel);
  }
  for(const d of [3.06,6.613]){
    beam(f.p(2.214,d,1.214),f.p(6.932,d,3.678),.044,satin);
    for(const n of [0,3,6,9,12])beam(f.p(2.472+n*.315,d,.293+n*.166),f.p(2.472+n*.315,d,1.357+n*.165),.027,satin);
  }
  for(const a of [5.56,15.4,28.9])emitter(f.p(a,2.208,3.037),8.17,32,0xffefca);
}

function podium(){
  const a=frame(eastCorner,bayEnd),b=frame(elm,eastCorner);
  const structure=(f,x,y,d=0,z=.142,t=5.185,pane=clear)=>{
    const n=Math.max(1,Math.round((y-x)/1.599));
    f.wall(x,y,d,z,t,pane);
    for(let i=0;i<=n;i++){
      const u=x+(y-x)*i/n;
      f.rail(u-.027,u+.027,d-.073,d+.118,z,t,black);
      if(i%4===0)f.rail(u-.046,u+.046,d+.114,d+.436,z,t,shade);
    }
    for(const h of [z+.056,2.824,5.181,8.924,11.239,t-.066])if(h>z+.006&&h<t-.043)
      f.rail(x,y,d-.044,d+.072,h,h+.044,core);
  };
  structure(a,0,13.518);
  structure(a,23.158,37.572);
  structure(a,0,9.365,0,5.186,13.75);
  structure(a,9.365,37.572,-2.931,5.436,13.749);
  for(const x of [9.365,37.572]){
    const p=a.p;
    quad(p(x,-2.93,5.42),p(x,.135,5.42),p(x,.135,13.71),p(x,-2.93,13.71),clear);
    for(let j=0;j<3;j++)a.box(x-.034,-2.932+j*1.454,5.411,x+.041,-2.85+j*1.454,13.74,nickel);
  }
  bayVestibule(a);
  // Projecting auditorium. Pairs of staggered wall battens wrap the upper
  // volume behind the glazing, with gaps to the floor and lobby below.
  a.box(9.347,-3.021,5.04,37.588,5.826,5.694,core);
  a.cap(37.492,9.439,-2.957,.055,5.034,egg);
  for(let j=1;j<56;j++){
    const x=9.439+j*.501;
    a.cap(x+.012,x,-2.95,-.02,5.031,satin);
  }
  for(let j=0;j<8;j++){
    const x=11.691+3.194*j;
    a.box(x-.157,-2.118,5.021,x+.157,-.538,5.04,deep);
    const p=a.p(x,-1.334,5.011);
    pole(p.x,p.y,5.012,5.026,.088,warm,12);
  }
  a.box(9.427,-2.854,5.696,37.422,5.83,5.819,foam);
  for(let n=0;n<9;n++){
    const u=10.778+3.066*n;
    a.box(u-.653,-2.589,4.984,u+.653,-2.212,5.075,shade);
    const p=a.p(u,-2.406,4.955);
    pole(p.x,p.y,4.958,4.99,.093,led,10);
    light(a,u-1.104,u+.984,1.11,13.47);
  }
  for(let i=0;i<99;i++){
    const u=10.334+i*.264,d=1.403-.081*Math.min(i,31)+.09*Math.max(i-63,0);
    a.box(u,d,5.807,u+.271,d+.41,13.67,cove);
    a.box(u+.062,d-.094,6.14,u+.131,d-.005,13.386,i%4===3?beech:oak);
    if(i%4===1)a.box(u+.012,-1.997,6.032,u+.581,-1.412,6.604,night);
  }
  for(let x=10.298;x<36.4;x+=3.131)light(a,x-.59,x+.783,-2.071,13.47,warm);
  a.wall(9.462,37.386,-2.621,5.811,6.624,safety);
  a.box(9.407,-2.675,6.616,37.388,-2.55,6.691,nickel);
  for(const x of [13.8,24.43,32.36])emitter(a.p(x,-2.052,10.21),9.1,43,0xffce85);
  // Wrap the measured high canopy continuously around Bay and Elm.
  a.box(-2.127,-3.074,13.729,37.573,.11,14.404,shade);
  a.box(-2.184,-3.108,14.279,37.625,.141,14.48,satin);
  b.box(11.393,-2.137,13.729,b.width-.03,.476,14.404,shade);
  b.box(11.352,-2.191,14.274,b.width+.045,.521,14.491,satin);
  raised(a,'CENTRE FOR RESEARCH AND LEARNING',9.384,-3.038,14.454,21.411,.812,nickel,'medium',.077);
  raised(b,'PETER GILGAN',b.width-6.012,-2.138,14.494,9.451,.812,nickel,'medium',.077);
  for(let x=11.822;x<b.width;x+=1.291)light(b,x-.245,x+.229,-1.735,13.691);
  structure(b,26.409,b.width,0,.129,13.728);
  b.wall(26.406,b.width-9.347,5.663,.132,13.72,core);
  for(let u=27.076;u<b.width-5;u+=2.647){
    b.box(u,2.917,.148,u+.277,3.193,13.816,nickel);
    b.box(u+.364,4.271,.17,u+1.66,5.187,.656,beech);
    light(b,u-.811,u+1.172,3.762,4.91);
  }
  for(const [x,y] of [[0,1.485],[9.811,15.014],[21.879,26.409]])b.wall(x,y,.018,.126,5.207,deep);
  for(const [l,r] of [[1.485,9.811],[15.014,21.879]]){
    b.wall(l,r,.241,.125,5.157,core);
    b.box(l,-.027,4.167,r,.198,5.246,shade);
    for(let k=0;k<23;k++)b.rail(l+.077,r-.077,.182,.266,.227+k*.168,.269+k*.168,wire);
    for(const x of [l+.112,r-.119])b.box(x-.113,-.127,.166,x+.113,.246,4.237,iron);
  }
  b.wall(0,26.418,0,5.179,13.729,shade);
  louvre(b,3.482,24.16,-.064,7.281,9.227,.134,shade);
  for(const [x,y] of [[0,11.403],[26.461,b.width]])b.wall(x,y,.057,13.719,14.404,soft);
  curtain(a,37.572,a.width,.176,5.179,1.6,nickel,core,.358,2.784);
  for(const [z,t] of [[5.179,11.279],[11.279,14.404]])curtain(a,37.572,a.width,z,t,1.601,nickel,soft,.732,2.115);
  const lowerReturn=[...northEdge,sw,dock,elm];
  for(let i=1;i<lowerReturn.length;i++){
    const f=frame(lowerReturn[i-1],lowerReturn[i]),w=f.width;
    if(w<3.33||i===7){
      f.wall(0,w,0,.099,5.187,deep);
      if(w>.78)louvre(f,.123,w-.113,-.046,.754,4.171,.12,wire);
    }else if(i>=14){
      f.wall(0,w,.013,.144,5.19,core);
      f.rail(0,w,-.021,.072,.118,.772,base);
      if(i===14)louvre(f,9.148,33.146,-.061,1.393,4.163,.141,wire);
    }else{
      curtain(f,.01,w-.01,.132,5.18,1.636,nickel,core,.414,1.137);
      if(i===3)door(f,3.208,5.547,-.081,.215,2.614,shade);
    }
  }
  const topReturn=[bayEnd,ne,nw,sw,dock,elm];
  for(let j=1;j<topReturn.length;j++){
    const f=frame(topReturn[j-1],topReturn[j]),w=f.width;
    for(const [i,z,t] of [[0,5.178,11.279],[1,11.279,14.404]]){
      if(j===4||j===3){
        f.wall(0,w,.023,z,t,i===1?soft:core);
        for(let k=0;k<w-.064;k+=1.6)f.rail(k,k+.047,-.054,.061,z,t,nickel);
        if(!i)louvre(f,.646,w-.711,-.091,z+.91,t-.827,.164,shade);
      }else if(w<2.114)f.wall(0,w,0,z,t,shade);
      else curtain(f,0,w,z,t,1.6,nickel,core,.582,1.494);
    }
  }
  const so=[elm,eastCorner,bayEnd,ne,nw,sw,dock];
  plate([so],5.171,soft,true);
  plate([so],13.721,ivory,true);
  plate([lower],14.398,deep,true);
  plate([lower],15.779,soft);
  for(let k=0;k<lower.length;k++){
    const f=frame(lower[k],lower[(k+1)%lower.length]);
    f.wall(0,f.width,0,14.403,15.779,sea);
    f.rail(0,f.width,-.057,.026,15.613,15.791,nickel);
  }
}
export function gilgan(){
  podium();
  cladding();
  airPlant();
}

