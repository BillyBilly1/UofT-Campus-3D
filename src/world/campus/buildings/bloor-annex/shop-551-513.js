// The two Annex tenancies face north. Local x increases westward from
// the east party wall. Photographs and limits in docs/bloor-right-door.md.
import {B,v,panel,place,span,Y,rod,tri,quad,glazing,ash,brass,zinc,lead,oak,cream,pair,emitter} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,bar,disc,frame,loop,globe,metal,ebony,bone,maple,walnut,lemon,wine,luminous,leaf,olive,jade,paints} from './shop-millwork.js';
import {register,bottle} from './shop-room.js';

const glass=glazing(-7),black=colour(0x151618,.428),grey=colour(0x2e2c2c,.449),steel=colour(0xbdbcb7,.416);
const white=colour(0xfcfdff,1.581),warm=colour(0xffb148,1.64),amber=colour(0xf96d0d,1.478);
const orange=colour(0xf3631a,.347),peel=colour(0xb83b19,.389),fire=colour(0xf21b2d,1.441);
const navy=colour(0x152fa3,1.225),blue=colour(0x194690,.425),aqua=colour(0xaad8eb,1.49);
const oakFloor=colour(0xbd986e,.0218),porcelain=colour(0xbdafa0,.0214),sand=colour(0xc5ad8b,.0219);
const corners=(x,y,r)=>[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]];
function pipe(x,y,z,r,m,points){
  let p;
  for(const [a,b]of points){
    const q=v(x+a,y,z+b);
    if(p)rod(p,q,r,m,6);
    p=q;
  }
}
function insetDoor(x,d,h,thai){
  const a=x-.512,b=x+.512;
  B(a-.064,d-.078,.167,b+.065,d+.145,.212,ash);
  B(a-.033,d-.017,.209,b+.043,d+.114,.219,zinc);
  frame(a,b,d-.068,.201,2.329,.065,black,.123);
  panel(a+.065,b-.065,d,.254,2.269,glass);
  frame(a,b,d-.057,2.329,h,.046,grey,.131);
  panel(a+.034,b-.034,d+.017,2.364,h-.042,glass);
  B(a,d-.071,.24,b,d+.077,.355,grey);
  B(a+.048,d-.031,1.063,b-.049,d+.08,1.113,black);
  const handle=thai?b-.145:a+.131;
  for(const z of [1.005,1.384])B(handle-.017,d-.202,z,handle+.023,d-.046,z+.027,metal);
  rod(v(handle,d-.194,.956),v(handle,d-.194,1.466),.017,thai?steel:ebony,8);
  for(const z of [.402,1.235,2.065])bar(thai?a:b,d-.081,z,.123,.009,zinc,6);
  disc(thai?b-.038:a+.038,d-.081,.955,.022,steel,9);
  B(a+.126,d-.083,1.577,a+.421,d-.062,1.826,bone);
  for(let j=0;j<4;j++)panel(a+.163,a+.381-j*.021,d-.085,1.748-.038*j,1.764-.038*j,j?metal:wine);
}
function shell(w,h,thai){
  const depth=thai?7.834:6.716;
  B(.024,.11,.097,w-.021,depth,.181,thai?oakFloor:porcelain);
  B(.013,.102,h,w-.012,depth+.047,h+.11,grey);
  B(.019,depth,.163,w-.014,depth+.067,h+.043,thai?sand:metal);
  for(const x of [.012,w-.079]){
    B(x,.073,.172,x+.066,depth,h+.067,thai?sand:grey);
    B(x-.009,.08,.183,x+.075,depth,.296,thai?walnut:metal);
  }
  const pitch=thai?.226:.622;
  for(let x=.124;x<w-.092;x+=pitch){
    B(x,.191,.181,x+.006,depth-.108,.184,thai?maple:ash);
    if(thai)for(let j=0;j<3;j++){
      const y=1.441+x%.95+j*1.94;
      B(x,y,.181,x+pitch,y+.009,.185,oak);
    }
  }
  if(!thai)for(let y=.249;y<depth-.12;y+=pitch)B(.104,y,.181,w-.076,y+.008,.185,ash);
  for(const y of [1.139,4.383])emitter(v(w*.569,y,h-.466),y<2?3.997:3.613,y<2?5.941:4.132,thai?0xffd4a9:0xffdeba,2);
}
// 551. The skewer and lettering project independently from the black box.
// A maple leaf separates the Y and S instead of a printed apostrophe.
function skewerMark(x,y,z,scale){
  const p=(a,b)=>v(x+a*scale,y,z+b*scale);
  rod(p(0,-.369),p(0,-.268),.023*scale,white,6);
  rod(p(0,.256),p(0,.374),.023*scale,white,6);
  const line=[[.251,.238],[-.28,.238],[-.166,-.252],[.117,-.252],[.146,-.153],[-.104,-.153],[-.147,.122],[.209,.122]];
  for(let i=1;i<line.length;i++)rod(p(...line[i-1]),p(...line[i]),.036*scale,amber,6);
  rod(p(-.073,-.022),p(.172,-.022),.034*scale,amber,6);
  rod(p(.171,-.023),p(.131,-.139),.036*scale,amber,6);
}
function shelbySign(w,h){
  B(.036,-.145,2.771,w-.031,.209,h,metal);
  B(.136,-.245,2.884,w-.116,.057,h-.035,black);
  B(-.004,-.299,2.735,w+.011,.243,2.889,grey);
  B(.006,-.324,2.829,w-.007,.141,2.86,lead);
  B(.111,-.254,h-.053,w-.094,.181,h-.025,metal);
  type('SHELBY',2.81,-.377,3.441,3.073,.591,white,2,.153,grey);
  type('S',4.838,-.377,3.441,.438,.59,white,2,.153,grey);
  const pts=[[0,.112],[.032,.064],[.057,.077],[.054,.018],[.091,.049],[.102,.022],[.134,.027],[.115,-.009],[.13,-.018],[.057,-.061],[.069,-.083],[.009,-.074],[.011,-.11],[-.011,-.11],[-.009,-.074],[-.069,-.083],[-.057,-.061],[-.13,-.018],[-.115,-.009],[-.134,.027],[-.102,.022],[-.091,.049],[-.054,.018],[-.057,.077],[-.032,.064]];
  const at=(i,d)=>v(4.479+pts[i][0]*.809,d,3.672+pts[i][1]*.809);
  for(let i=0;i<pts.length;i++){
    const j=(i+1)%pts.length;
    tri(at(j,-.385),at(i,-.385),v(4.479,-.385,3.672),amber);
    quad(at(i,-.385),at(j,-.385),at(j,-.239),at(i,-.239),grey);
  }
  B(2.013,-.289,2.925,4.419,-.239,3.127,grey);
  type('LEGENDARY SHAWARMA',3.222,-.349,3.029,2.302,.141,amber,0,.087,black);
  skewerMark(.787,-.372,3.369,1.044);
  for(const x of [.769,4.872]){
    bar(x,-.148,2.708,.033,.073,lead);
    bar(x,-.148,2.697,.014,.062,luminous);
  }
}
function utilities(x){
  for(const [j,u]of [x,x+.152].entries()){
    bar(u,-.218,.182,.563,.022,zinc,8);
    bar(u,-.218,.367+j*.112,.073,.031,metal,8);
    rod(v(u,-.224,.732),v(u,.041,.732),.024,zinc,7);
    globe(u,-.215,.735,.033,zinc);
  }
  rod(v(x,-.222,.523),v(x+.152,-.222,.523),.019,zinc,6);
  disc(x-.023,-.251,.548,.063,lead,14);
  loop(x-.023,-.258,.548,.048,.012,steel,14);
}
// Refrigerated unit has an illustrated blue end panel facing Bloor.
// The actual glass door and can shelves face the entrance aisle.
function cooler(x,y){
  const w=.631,r=x+w;
  B(x,y,.217,r,y+.827,1.746,metal);
  B(x-.009,y-.011,.266,r+.009,y+.836,.327,zinc);
  B(x-.009,y-.022,1.654,r+.009,y+.831,1.736,steel);
  panel(x+.023,r-.022,y-.016,.345,1.637,blue);
  frame(x+.015,r-.016,y-.027,.333,1.661,.026,ebony);
  const c=x+w/2;
  for(let i=0;i<10;i++){
    const a=x+.041+i*.055;
    B(a,y-.029,1.668,a+.028,y+.049,1.719,grey);
  }
  for(let j=0;j<5;j++)disc(c+.052*Math.sin(j*4.21),y-.021-j*.001,.49+j*.076,.099,j%2?walnut:ebony,10,.88);
  disc(c,y-.033,1.246,.148,bone,20);
  const pt=i=>v(c+.132*Math.cos(i*Math.PI/12),y-.037,1.246+.132*Math.sin(i*Math.PI/12));
  for(let i=0;i<24;i++)tri(pt(i),pt(i+1),v(c,y-.037,1.246),i<12?wine:navy);
  pipe(c,y-.046,1.245,.014,bone,[[-.126,-.022],[-.069,-.019],[.021,.012],[.08,.039],[.125,.037]]);
  type('pepsi',c,y-.037,1.008,.318,.113,white,2,.009);
  place(v(r,y+.041),Y,()=>{
    frame(0,.757,-.156,.345,1.649,.032,steel);
    panel(.026,.728,-.143,.373,1.624,glass);
    for(let j=0;j<5;j++){
      const z=.371+.239*j;
      B(.028,-.124,z,.719,.016,z+.021,steel);
      for(let i=0;i<6;i++){
        const t=.097+i*.105;
        bar(t,-.065,z+.021,.155,.043,[blue,wine,jade,navy,lemon][j],8);
        bar(t,-.065,z+.174,.009,.043,steel,8);
      }
    }
    B(.041,-.194,.799,.064,-.15,1.214,metal);
    B(.032,-.122,1.592,.713,-.073,1.612,aqua);
  });
}
function lineArt(y,l,skewer=false){
  panel(.064,l-.068,y,.331,2.655,metal);
  for(let j=0;j<7;j++)B(.014,y-.028,.369+j*.086,l-.017,y+.022,.407+j*.086,black);
  const c=l*.47,z=1.858;
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    const x=c+1.115*Math.cos(a),h=z+.601*Math.sin(a);
    loop(x,y-.021,h,.032+(j%3)*.012,.007,j%2?orange:bone,11,.806);
  }
  if(skewer){
    // The east mural has a different set of food illustrations.
    skewerMark(c-.758,y-.045,z,.984);
    for(let j=0;j<3;j++){
      const x=c+.298+j*.398;
      pipe(x,y-.057,z,.011,j===0?orange:bone,[[-.093,.093],[-.041,-.326],[.052,-.326],[.123,.094],[-.093,.093]]);
      pipe(x,y-.057,z,.009,j===1?orange:bone,[[-.093,.152],[.133,.152],[.129,.104],[-.109,.104],[-.093,.152]]);
      for(let k=0;k<2;k++)pipe(x-.047+k*.071,y-.055,z,.007,cream,[[0,.21],[.021,.264],[-.024,.319],[.007,.393]]);
    }
    type('SHELBY’S',c,y-.041,z-.547,.983,.126,orange,2,.011);
    return;
  }
  disc(c,y-.026,z,.383,orange,22,1.221);
  for(const side of pair){
    const t=z+side*.132;
    panel(c-.81,c+.809,y-.031,t-.095,t+.095,black);
    type(side===1?'GOOD SHAWARMA':'IS A HUMAN RIGHT !',c,y-.043,t,1.389,.123,bone,0,.011);
    pipe(c,y-.024,z,.01,cream,[[side*1.321,.347],[side*1.384,.109],[side*1.441,.401]]);
  }
}
function shawarmaPit(x,y){
  B(x-.849,y-.114,.199,x+.836,y+.432,1.041,zinc);
  B(x-.798,y+.222,1.04,x+.792,y+.367,2.209,black);
  for(const dir of pair){
    const t=x+.361*dir;
    for(let k=0;k<7;k++)B(t-.215,y+.206,1.148+k*.124,t+.211,y+.269,1.178+k*.124,k%2?amber:peel);
    bar(t,y,1.013,1.162,.019,zinc);
    bar(t,y,1.046,.026,.245,steel,11);
    for(let k=0;k<12;k++){
      const r=.133+k*.008-.014*Math.cos(k);
      bar(t,y,1.107+k*.072,.073,r,[maple,oak,walnut,paints[6]][(k+(dir+1))%4],11,r+.015);
    }
    bar(t,y,1.978,.096,.057,zinc);
  }
  B(x-.877,y-.34,2.118,x+.877,y+.478,2.251,steel);
  B(x-.74,y-.237,2.092,x+.743,y-.155,2.121,luminous);
}
function shelbyRoom(w){
  shell(w,2.765,false);
  const end=w-.116;
  // The rear pick-up counter has a corrugated orange face and a row of
  // digital food boards above an exposed steel prep bench.
  B(1.882,3.948,.187,end,4.638,1.064,peel);
  for(let i=0;i<28;i++){
    const x=1.897+i*(end-1.922)/28;
    B(x,3.906,.211,x+.108,3.987,1.061,orange);
  }
  B(1.811,3.847,1.05,end,4.683,1.142,steel);
  type('SHELBY’S',3.796,3.881,.554,3.458,.481,ebony,0,.024);
  register(3.331,4.073,1.142);
  B(2.083,3.946,1.146,2.904,4.285,1.555,grey);
  for(let i=0;i<4;i++)B(2.103+i*.196,3.923,1.151,2.254+i*.196,3.976,1.523,steel);
  for(let j=0;j<4;j++){
    const x=4.728+j*.147;
    B(x,4.062,1.148,x+.105,4.164,1.369,j%2?bone:orange);
    B(x-.011,4.046,1.355,x+.118,4.186,1.388,bone);
  }
  shawarmaPit(2.243,5.651);
  for(let i=0;i<5;i++){
    const x=.409+i*.949;
    B(x,4.691,1.999,x+.928,4.81,2.713,black);
    panel(x+.028,x+.901,4.682,2.024,2.691,i===4?orange:grey);
    for(let j=0;j<3;j++){
      const z=2.124+j*.218;
      const c=x+.193;
      if(i===4){
        B(x+.088,4.657,z-.047,x+.283,4.681,z+.065,grey);
        loop(c,4.653,z+.016,.056,.013,bone,9,.632);
      }else if(i===0||i===3){
        disc(c,4.675,z,.121,cream,9,.658);
        disc(c+.02,4.669,z,.082,i%2?oak:paints[1],9,.613);
        for(let k=0;k<4;k++)disc(c-.061+k*.032,4.662,z-.019+k*.013,.012,k%2?olive:maple,6);
      }else{
        rod(v(c-.083,4.62,z-.04),v(c+.084,4.62,z+.037),.045,i===1?cream:maple,8);
        rod(v(c+.073,4.62,z+.033),v(c+.087,4.62,z+.041),.043,leaf,7);
      }
      for(let k=0;k<2;k++)panel(x+.354,x+.841-.092*k-.029*(j%2),4.673,z+k*.045-.017,z+k*.045+.001,k?cream:bone);
    }
    for(const u of [x+.149,x+.726])B(u,4.72,2.687,u+.032,4.758,2.769,metal);
  }
  place(v(w-.095,3.934),Y.scale(-1),()=>lineArt(0,2.941));
  place(v(1.183,.317),Y,()=>lineArt(0,3.204,true));
  B(.079,.101,.181,1.181,3.823,2.765,grey);
  B(w-.451,1.971,1.167,w-.111,3.771,1.225,maple);
  for(const y of [2.218,2.798,3.451]){
    const c=w-.681;
    const feet=corners(c,y,.194),tops=corners(c,y,.121);
    for(const [i,u]of feet.entries()){
      rod(v(...u,.181),v(...tops[i],.934),.018,orange,6);
      rod(v(...u,.467),v(...feet[(i+1)%4],.467),.014,orange,5);
    }
    B(c-.157,y-.151,.887,c+.161,y+.155,.937,orange);
    B(c-.055,y-.016,.936,c+.051,y+.014,.941,black);
  }
  // Warm V lights run across the ceiling, leaving the front two bulbs free.
  for(const t of [1.24,2.517,3.788]){
    const c=v(3.512,t-.569,2.596);
    for(const dir of pair){
      const p=v(3.512+dir*1.523,t+.341,2.596);
      rod(p,c,.022,luminous,5);
      rod(p,p.add(v(0,0,.171)),.006,grey,4);
    }
  }
  for(const x of [1.692,2.611]){
    bar(x,.867,2.369,.433,.009,black);
    bar(x,.867,2.322,.133,.032,brass);
    globe(x,.867,2.276,.058,warm,8,1.221);
  }
  cooler(3.408,.387);
  // Freestanding order screen faces the open aisle.
  B(1.564,1.526,.182,2.231,2.021,.243,metal);
  B(1.731,1.629,.23,2.082,1.929,1.471,grey);
  place(v(2.144,1.425),Y,()=>{
    B(0,-.032,.961,.679,.12,1.947,ebony);
    panel(.061,.612,-.039,1.119,1.861,bone);
    panel(.061,.612,-.041,1.716,1.861,orange);
    for(let i=0;i<6;i++)disc(.169+(i%2)*.266,-.047,1.218+Math.floor(i/2)*.185,.071,i%2?maple:wine,8);
  });
}
function shelbys(p){
  const w=p.w,h=p.h,s=.305,t=2.748,l=1.168,r=4.257,x=w*.857,d=.984;
  shelbyRoom(w);
  shelbySign(w,h);
  // From the east party wall to the west recess: a separate solid door,
  // four clear store lights and the shop's actual glazed entrance.
  B(.005,-.046,.121,.206,.345,t,grey);
  B(.202,.114,.151,1.133,.198,t,black);
  frame(.187,1.118,.033,.191,2.316,.064,grey,.129);
  B(.269,.067,.201,1.047,.133,2.231,grey);
  B(.217,-.025,.159,1.129,.28,.209,zinc);
  B(.534,.046,.607,.808,.085,.664,metal);
  panel(.551,.795,.039,.622,.648,black);
  for(const z of [1.094,1.168])disc(.954,.046,z,.021,steel,9);
  B(.927,.024,1.092,.988,.053,1.129,zinc);
  frame(.196,1.114,.062,2.339,t,.063,black,.123);
  B(1.098,-.024,.156,l+.053,.402,t,grey);
  B(l,-.036,.129,r,.347,s,metal);
  B(l-.033,-.059,s-.044,r+.038,.346,s+.016,lead);
  frame(l,r,.019,s,t,.068,grey,.176);
  const divisions=[l,l+.71,l+1.468,l+2.259,r];
  for(let j=0;j<4;j++){
    const a=divisions[j],b=divisions[j+1];
    panel(a,b,.109,s+.018,t-.014,glass);
    B(a-.033,.027,s,a+.032,.182,t,grey);
    B(a-.016,.012,s,a+.019,.032,t,black);
    for(const z of [s+.132,2.638])disc(a,.008,z,.006,steel,6);
  }
  B(r-.066,-.013,.16,r+.058,.173,t,black);
  B(r-.036,.041,.172,r+.044,d+.176,s,grey);
  span([r,.092],[r,d+.046],b=>{
    panel(0,b,.003,s,t,glass);
    frame(0,b,-.028,s,t,.048,grey,.071);
  });
  B(r,d-.041,.183,x-.511,d+.094,t,grey);
  B(x+.512,d-.048,.171,w-.093,d+.159,t,metal);
  B(w-.159,-.064,.147,w,d+.224,t,grey);
  B(r,-.012,.11,w-.107,d+.11,.187,ash);
  for(const u of [.293,.567,.827])B(r,u,.186,w-.108,u+.005,.188,lead);
  B(r,-.044,t-.071,w-.095,d+.164,t+.048,grey);
  insetDoor(x,d,t,false);
  B(x-.438,d-.187,.986,x-.402,d-.155,1.477,black);
  bar(x,.407,t-.088,.022,.082,steel);
  bar(x,.407,t-.101,.015,.058,luminous);
  // Window neon and the pipes seen in both exterior photographs.
  loop(2.985,.215,1.759,.247,.014,jade,24,.549);
  type('OPEN',2.985,.207,1.767,.402,.106,fire,2,.011);
  for(const u of [2.854,3.112])rod(v(u,.239,1.878),v(u,.239,2.704),.004,metal,4);
  panel(2.682,2.759,.082,1.638,1.821,cream);
  panel(2.69,2.751,.076,1.691,1.781,paints[10]);
  utilities(1.542);
}

// 513. Individual reclaimed boards change length at staggered butt joints.
// Programmed lengths follow the cladding courses in the two exterior photos.
const plank=[0x965349,0x95564c,0x8d594b,0xb7a69a,0xb9ad9d,0xa99a87,0x746555,0x73604d,0x6b6747,0x6b7352,0xb89069,0x825c51].map(c=>colour(c,.0218));
const marks=[0xd3c7b9,0x645340,0x8e7460,0xbdb5a8,0x796f58,0x885447].map(c=>colour(c,.0218));
function plankRange(a,b,z,t,y,i,code,joints){
  const edges=[a,...joints,b];
  for(let j=0;j<edges.length-1;j++){
    const l=edges[j]+.002,r=edges[j+1]-.003,depth=y-.002*((i+j)%4);
    B(l,depth,z+.002,r,.035,t-.004,plank[parseInt(code[j%code.length],12)]);
    const points=(x,q,w,h,k)=>quad(v(x,depth-.0015-k*.0005,q),v(x+.78*w,depth-.0015-k*.0005,q-h*.34),
      v(x+w,depth-.0015-k*.0005,q+h*.58),v(x+w*.077,depth-.0015-k*.0005,q+h),marks[(j+i+2*k)%6]);
    const width=r-l;
    for(let k=0;k<(width>.76?4:2);k++){
      const q=z+(t-z)*(.18+.197*k),s=width*(.169+.019*((5*i+j+7*k)%10));
      points(l+(width-s)*(.08+.039*((j+13*i+5*k)%21)),q,s,.005+.004*((i+2*j+k)%4),k);
    }
    for(const [u,vv]of [[l+.024,t-.031],[r-.024,z+.028]])disc(u,depth-.004,vv,.005,metal,5);
  }
}
function cladding(w,h){
  const a=1.209,b=2.293,r=4.342;
  B(0,.016,.112,a,.154,2.835,walnut);
  B(r,.016,.112,w,.224,2.835,walnut);
  B(0,-.008,2.835,w,.262,h,walnut);
  B(b,.001,.131,r,.218,.909,walnut);
  const left=[['86',[.687]],['10',[.603]],['39',[.363]],['59',[.881]],['01',[.421]],['40',[.804]],['30',[.571]],['2',[]],['64',[.479]],['03',[.734]],['40',[.961]],['11',[.483]],['7',[]],['69',[.751]],['59',[.259]],['48',[.627]],['76',[.335]]];
  const right=['3','1','5','6','8','4','2','03','9','7','1','34','1','4','5','2','0'];
  for(const [i,[code,breaks]]of left.entries()){
    const z=.128+i*2.707/17;
    plankRange(0,a,z,z+2.707/17,-.048,i,code,breaks);
    plankRange(r,w,z,z+2.707/17,-.048,i,right[i],i===7||i===11?[4.684]:[]);
  }
  const under=[['71',[3.177]],['034',[2.79,3.81]],['651',[3.086,3.498]],['10',[3.76]],['345',[2.671,3.559]]];
  for(const [j,[code,breaks]]of under.entries())plankRange(b,r,.128+j*.148,.276+j*.148,-.051,j,code,breaks);
  const lintel=[['37216',[.719,1.51,2.693,3.851]],['94021',[.361,1.253,2.776,3.767]],['7314',[1.077,2.551,4.411]],['61925',[.551,1.851,2.842,3.777]],['5a100',[.609,1.331,2.582,4.113]],['a0512',[.882,1.72,2.291,3.87]],['647a11',[.546,1.289,2.494,3.189,4.32]]];
  for(const [i,[code,breaks]]of lintel.entries()){
    const z=2.835+i*(h-2.835)/7;
    plankRange(0,w,z,z+(h-2.835)/7,-.043,i,code,breaks);
  }
  for(const [x,u]of [[.049,.123],[w-.045,w-.135]]){
    B(x-.034,-.144,.159,x+.037,-.063,h,black);
    B(x-.026,-.153,.189,x+.028,-.131,h,lead);
    rod(v(x,-.11,h-.167),v(u,-.12,h-.022),.04,metal,7);
    for(let z=.314;z<h;z+=.852)B(x-.054,-.16,z,x+.053,-.066,z+.023,zinc);
  }
  B(-.002,-.267,h-.078,w+.003,.142,h,ebony);
  B(0,-.275,h-.09,w,-.21,h-.047,lead);
  B(4.414,-.178,.173,4.702,.038,.518,lead);
  rod(v(4.521,-.176,.492),v(4.521,-.172,.711),.026,zinc,7);
  rod(v(4.518,-.173,.708),v(4.768,-.173,.704),.026,zinc,7);
}
function bkkWord(x,y,z,w,t,blade){
  const h=t*.477;
  for(const side of pair){
    B(x-w*.494,y,z+h*side-.038*t,x+w*.494,y+.053*t,z+h*side+.038*t,fire);
    type(side===1?'EAT':'BKK',x,y-.027*t,z+side*.237*t,.976*w,.333*t,white,1,.051*t,black);
  }
  B(x-.491*w,y-.004,z-.051*t,x+.491*w,y+.059,z+.051*t,navy);
  type('THAI BAR & RESTAURANT',x,y-.013,z,.939*w,.064*t,bone,0,blade?0:.011);
}
function bkkSign(){
  const x=2.588;
  B(x-.616,-.163,2.861,x+.616,.024,3.789,grey);
  B(x-.641,-.182,2.877,x+.641,-.114,3.772,black);
  bkkWord(x,-.203,3.323,1.248,.862,false);
  const u=.611,y=-.527,h=3.266;
  for(const d of [2.953,3.591]){
    B(u-.047,-.448,d-.036,u+.047,-.04,d+.031,black);
    B(u-.065,-.086,d-.07,u+.069,.011,d+.077,zinc);
  }
  rod(v(u-.121,y,h),v(u+.121,y,h),.373,ebony,24);
  for(const side of pair)place(v(u+side*.124,y),Y.scale(side),()=>{
    loop(0,-.003,h,.361,.011,lead,28);
    bkkWord(0,-.012,h,.498,.471,true);
  });
  rod(v(u,-.147,3.758),v(u,-.551,3.748),.013,metal,5);
  rod(v(u,-.55,3.747),v(u,-.48,3.633),.049,zinc,8);
}
function bkkEntry(w){
  const x=w*.357,t=2.835,s=.912,d=1.342,l=1.209,b=2.293,r=4.342;
  B(l-.137,.022,.143,l+.041,d+.163,t,walnut);
  for(let i=0;i<9;i++){
    const u=i*.149;
    B(l+.001,u,.217,l+.062,u+.148,t,plank[i%3===0?1:2]);
  }
  B(l,-.038,.107,b+.016,d+.095,.184,ash);
  B(l+.051,-.019,.182,b-.052,d,.191,metal);
  for(let y=.004;y<d;y+=.041)B(l+.067,y,.191,b-.061,y+.007,.194,lead);
  B(l,.028,t-.058,b+.025,d+.16,t+.071,walnut);
  bar(x,.61,t-.089,.034,.062,luminous);
  insetDoor(x,d,t,true);
  // The public window turns inward toward the recessed shop entrance.
  // The inner edge of that pane is slightly behind the door jamb.
  span([x+.515,d+.032],[b+.068,.037],u=>{
    B(0,-.028,.148,u,.177,s,walnut);
    for(let j=0;j<5;j++){
      const z=.148+j*.143;
      B(.003,-.042,z,u-.002,.023,z+.139,plank[[2,7,4,0,2][j]]);
    }
    B(0,-.054,s-.068,u,.277,s+.017,metal);
    panel(0,u,.078,s,t,glass);
    frame(0,u,.011,s,t,.048,grey,.112);
  });
  B(b-.032,-.089,s-.071,r+.018,.357,s+.017,grey);
  frame(b,r,.008,s,t,.055,black,.174);
  for(const z of [1.558,2.179])B(b,.019,z-.029,r,.161,z+.03,black);
  B((b+r)/2-.031,.019,s,(b+r)/2+.031,.171,t,black);
  const rails=[s,1.558,2.179,t];
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const a=b+i*(r-b)/2;
    panel(a,a+(r-b)/2,.108,rails[j],rails[j+1],glass);
  }
  B(b-.028,-.078,s,b+.147,.141,t,black);
  for(const [j,c]of [...'open'].entries())type(c,b+.061,-.095,2.467-j*.134,.086,c==='p'?.134:.102,aqua,2,.019);
  for(const z of [1.08,1.391,1.783,2.7])disc(b+.106,-.087,z,.005,zinc,7);
  B(r-.032,-.057,s,r+.028,.132,t,black);
  // Lunch sheet on the clear left pane. Dishes are grouped under the
  // two lines of type, with the yellow footer kept clear of the muntin.
  const c=2.893;
  panel(c-.19,c+.19,.078,1.634,2.118,bone);
  type('LUNCH',c,.065,2.061,.274,.049,metal,3,.016);
  type('SPECIAL',c,.065,2.003,.299,.051,metal,3,.015);
  for(let j=0;j<6;j++){
    const q=c-.108+(j%3)*.108,z=1.924-.104*Math.floor(j/3);
    disc(q,.065,z,.042,paints[(j*3+2)%10],9);
    disc(q+.006,.059,z,.022,j%2?maple:oak,8);
    loop(q,.053,z,.046,.005,lead,9);
    panel(q-.032,q+.035,.071,z-.057,z-.05,metal);
  }
  panel(c-.186,c+.185,.073,1.637,1.742,lemon);
}
function caneChair(x,y,dir){
  // Bentwood hoop, woven cane insert and splayed feet.
  place(v(x,y),v(dir,0),()=>{
    for(const u of pair)for(const d of pair)rod(v(u*.191,d*.191,.181),v(u*.143,d*.145,.629),.016,grey,6);
    bar(0,0,.588,.064,.226,ebony,15);
    for(const d of pair)rod(v(d*.174,-.149,.623),v(d*.193,-.198,.981),.016,grey,6);
    disc(0,-.193,1.028,.194,maple,16,.844);
    loop(0,-.204,1.028,.203,.024,ebony,18,.844);
    for(let j=-6;j<=6;j++){
      const u=j*.024,q=Math.sqrt(.176*.176-u*u);
      panel(u-.004,u+.004,-.196,1.028-q*.841,1.028+q*.841,sand);
      panel(-q,q,-.197,1.025+u*.84,1.031+u*.84,oakFloor);
    }
    for(let i=0;i<18;i++){
      const p=k=>v(.203*Math.cos(k*Math.PI/9),-.214,1.028+.171*Math.sin(k*Math.PI/9));
      rod(p(i),p(i+1),.017,black,5);
    }
  });
}
function fern(x,y,z,k){
  const root=v(x,y,z);
  for(let j=0;j<11;j++){
    const t=j*2.382;
    const m=root.add(v(k*.211*Math.sin(t),k*.211*Math.cos(t),k*(j%2?.106:-.069)));
    const tip=root.add(v(k*.282*Math.sin(t),k*.282*Math.cos(t),-k*(.166+.139*(j%4))));
    const e=v(.069*k*Math.cos(t),-.069*k*Math.sin(t),.036*k);
    const green=[leaf,jade,olive,paints[3]][j%4];
    quad(root,m.sub(e),tip,m.add(e),green);
    quad(root,m.add(e),tip,m.sub(e),green);
    rod(root,m,.006,jade,4);
  }
}
function fig(x,y){
  bar(x,y,.184,.292,.124,cream,10,.174);
  bar(x,y,.455,.047,.182,oak,11);
  const r=v(x,y,.485),p=v(x+.032,y-.043,1.411);
  rod(r,p,.031,walnut,6,.018);
  for(let j=0;j<12;j++){
    const t=2.329*j;
    const q=v(x+.247*Math.cos(t),y+.227*Math.sin(t),1.652+.137*(j%5));
    rod(p,q,.013,oak,5,.006);
    fern(q.x,q.y,q.z,.519+.074*(j%3));
  }
}
function blossomLamp(x,y,z,c){
  const shade=[colour(0xf16c2c,1.209),colour(0xcecb36,1.265),colour(0xc54283,1.124),colour(0xeb4629,1.174)][c];
  const trim=[paints[1],lemon,paints[8],wine][c];
  bar(x,y,z+.203,2.891-z-.182,.012,ebony);
  globe(x,y,z+.056,.091,luminous,9);
  for(let j=0;j<3;j++){
    const h=z+j*.086,r=[.176,.183,.156][j];
    for(let i=0;i<12;i++){
      const a=(i+.38*j)*Math.PI/6,m=(i+j)%4===3?trim:shade;
      const p=(s,t,d)=>v(x+s*Math.cos(a)-t*Math.sin(a),y+s*Math.sin(a)+t*Math.cos(a),h+d);
      const u=p(r+.035,0,.037);
      for(const side of pair){
        const a=p(r-.031,side*.069,.017);
        tri(p(r,0,-.048),u,a,m);
        tri(a,u,p(r-.015,0,.108),m);
      }
      tri(p(r-.052,0,.077),p(r+.021,-.043,-.031),p(r+.021,.049,-.031),shade);
    }
  }
}
function dinner(x,y,wood){
  const top=wood?maple:grey;
  B(x-.428,y-.397,.866,x+.431,y+.404,.934,top);
  bar(x,y,.183,.685,.052,metal);
  bar(x,y,.182,.052,.287,ebony,10,.219);
  for(const dir of pair){
    caneChair(x,y+.661*dir,-dir);
    if(wood){
      const u=x+dir*.081,t=y+dir*.202;
      bar(u,t,.936,.048,.105,ebony,11,.149);
      bar(u,t,.983,.008,.137,oak,10);
      for(let j=0;j<5;j++)bar(u+.066*Math.sin(j),t+.069*Math.cos(j),.99,.023,.02,j%2?maple:olive,6);
      for(const v of [x+.246,x+.276])B(v,t-.111,.939,v+.008,t+.127,.948,walnut);
    }
  }
  bar(x+.301,y,.939,.103,.051,brass);
  bar(x+.301,y,1.042,.007,.046,luminous);
  if(!wood)bottle(x+.248,y+.117,.936,.183,walnut,lemon);
}
function backdrop(w){
  // Screen for the narrow lounge, modelled as perforated terracotta
  // blocks. The foliage hangs above the blocks, clear of the seat backs.
  const clay=colour(0xab5940,.0215);
  place(v(.086,3.344),Y,()=>{
    B(0,-.041,.201,3.876,.052,2.875,olive);
    for(let j=0;j<5;j++){
      const z=.214+j*.223;
      B(.016,-.153,z,3.823,-.022,z+.068,clay);
      for(let i=0;i<15;i++){
        const x=.016+i*.251+(j%2)*.064;
        B(x,-.148,z+.057,x+.061,-.041,z+.229,clay);
        B(x+.182,-.147,z+.059,x+.207,-.045,z+.222,clay);
      }
    }
    for(let i=0;i<7;i++)fern(.341+i*.513,-.334,2.376+.227*Math.cos(i*2.1),.916+.332*(i%2));
  });
  B(.041,7.306,.172,1.753,7.798,2.939,olive);
  fern(.795,7.134,2.409,1.267);
  for(let i=0;i<7;i++){
    const a=1.751+i*.164;
    quad(v(a,7.093-i%2*.073,.198),v(a+.164,7.02+i%2*.073,.195),v(a+.164,7.02+i%2*.073,2.297),v(a,7.093-i%2*.073,2.297),i%2?cream:bone);
  }
  B(1.574,6.991,2.261,w-.123,7.422,2.303,walnut);
  for(let j=0;j<21;j++)bottle(1.737+j*.136,7.132,2.305,.289+j%4*.025,[brownBottle,jade,ebony][j%3],cream);
  B(2.966,6.783,.192,w-.109,7.611,1.124,metal);
  B(2.921,6.744,1.121,w-.064,7.62,1.227,maple);
  for(let j=0;j<7;j++){
    const x=3.037+j*.259;
    rod(v(x,6.765,.363),v(x+.215,6.761,1.03),.009,brass,4);
  }
  for(let j=0;j<4;j++){
    const x=3.244+j*.392,z=1.733+j%2*.124;
    const point=i=>v(x+.228*Math.cos(i*Math.PI/3),7.424,z+.228*Math.sin(i*Math.PI/3));
    for(let i=0;i<6;i++)rod(point(i),point(i+1),.019,maple,5);
    bottle(x,7.385,z-.171,.247,j%2?jade:brownBottle);
  }
}
const brownBottle=colour(0x70442c,.413);
function eatBkk(p){
  const w=p.w;
  shell(w,2.916,true);
  cladding(w,p.h);
  bkkEntry(w);
  bkkSign();
  // A glass-lined entrance leads to the restaurant seating. Keep the
  // sightline across the fig to the right-hand window and its cane chairs.
  B(2.288,.874,.18,2.414,1.819,.61,sand);
  B(2.291,1.72,.154,2.452,2.067,2.91,sand);
  B(.088,.144,.222,1.09,1.611,2.825,plank[2]);
  fig(2.777,.764);
  for(const [i,x]of [3.294,2.596,2.722,2.05].entries())blossomLamp(x,1.683+1.444*i,2.154+.112*(i%3),i);
  for(const [x,y]of [[3.738,1.167],[3.839,3.461],[3.798,5.592],[.896,3.557],[.872,5.667]])dinner(x,y,x>3);
  backdrop(w);
  for(const d of pair)place(v(d>0?w-.089:.084,d>0?5.976:2.026),Y.scale(-d),()=>{
    const n=d>0?3:1;
    for(let j=0;j<n;j++){
      const x=.538+j*1.463;
      B(x-.336,-.097,1.359,x+.328,-.012,2.184,ebony);
      panel(x-.303,x+.295,-.104,1.391,2.141,paints[j?4:0]);
      for(let i=0;i<7;i++){
        const t=x-.216+i*.073;
        B(t,-.113,1.721+.077*Math.abs(i-3),t+.026,-.103,2.097,maple);
        disc(t+.012,-.116,1.719+.077*Math.abs(i-3),.029,i%2?paints[10]:lemon,7);
      }
      frame(x-.318,x+.314,-.119,1.379,2.156,.013,brass);
    }
  });
  for(let y=1.57;y<7.44;y+=1.315){
    B(3.393,y-.077,2.879,4.381,y+.071,2.937,black);
    for(const x of [3.604,4.149]){
      bar(x,y,2.746,.141,.049,metal);
      bar(x,y,2.728,.021,.047,luminous);
    }
  }
}
export function southPair(p){
  if(p.no===551)shelbys(p);
  else if(p.no===513)eatBkk(p);
  else return false;
  return true;
}
