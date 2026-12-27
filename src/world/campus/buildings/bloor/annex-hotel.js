// 296 Brunswick Avenue. See docs/bloor-side19.md for the three survey
// pieces, the canopy and the covered walk through the south elevation.
// In each wall frame +X is to an observer's right and +Y points indoors.
import {
  M, B, X, Y, Z, v, pair, place, face, quad, tri, panel, rod, glazing,
  plate, perimeter, cream, lead, oak, brass, lamp, zinc, ash, emitter
} from '../charles/parts.js';
import {block} from '../../../../engine/geometry/context.js';
import {typeLine} from '../bloor-annex/shop-type.js';
import {bar, globe, disc} from '../bloor-annex/shop-millwork.js';

const brick=new M(0x34363c,.0215), rib=new M(0x292d32,.0215), soot=new M(0x3e3e42,.0215),
  painted=new M(0xc9c8bf,.0215), metal=new M(0x272830,.418), black=new M(0x1a1c21,.361),
  rail=new M(0x464950,.415), fascia=new M(0x313540,.0218), bluestone=new M(0x777878,.0216),
  base=new M(0x494b51,.0214), lintel=new M(0x514d4d,.0216), plaster=new M(0xbbb6a8,.0214),
  milk=new M(0xf1eee6,.0219), shadow=new M(0x3c3633,.37918), warm=new M(0x785f4a,.37917),
  saddle=new M(0x905735,.0219), seat=new M(0x63402e,.0219), birch=new M(0xbb9668,.0218),
  walnut=new M(0x543827,.0218), leaf=new M(0x4e6044,.0212), grass=new M(0x82904d,.0212),
  sage=new M(0x6c8057,.0212), orange=new M(0xc25131,.0219), reed=new M(0xbaba80,.0212),
  red=new M(0xac3435,.0219), rose=new M(0xd88877,.0219), blue=new M(0x86e2eb,1.36),
  opal=new M(0xf3e9da,1.24), orangeGlass=new M(0xf6c58d,1.46), frost=new M(0xadb3a6,.32),
  roomGlass=glazing(-7), clear=glazing(-6);

function reveal(a,b,z,t,d,m){
  B(a-.018,0,z,a,.31,t,m);
  B(b,0,z,b+.018,.31,t,m);
  B(a,0,z-.017,b,d+.029,z,m);
  B(a,0,t,b,d+.029,t+.016,m);
}
function windowFrame(a,b,z,t,d,pane,trim=black){
  for(const x of [a,b])B(x-.032,d-.079,z-.024,x+.032,d+.032,t+.024,trim);
  for(const h of [z,t])B(a,d-.085,h-.036,b,d+.035,h+.036,trim);
  panel(a,b,d,z,t,pane);
}
// The head is a very flat masonry segment over a rectangular metal
// window. Separate gauged bricks form the dark curved course at the top.
function segmental(a,b,z){
  const n=Math.ceil((b-a+.111)/.097);
  const curve=(i,r,y)=>{
    const f=i/n;
    return v(a-.074+(b-a+.148)*f,y,z+.014+.436*f*(1-f)+r);
  };
  for(let i=0;i<n;i++){
    const p=curve(i,0,-.019),q=curve(i+.938,0,-.019);
    const l=curve(i,.173,-.019),r=curve(i+.938,.173,-.019);
    quad(p,q,r,l,i%7===1?soot:i%2?rib:brick);
    quad(p,p.add(Y.scale(.025)),q.add(Y.scale(.025)),q,rib);
  }
  tri(v(a,0,z),v(b,0,z),v((a+b)/2,-.012,z+.098),rib);
}
// The two upper floors have separate window cuts. A plywood stool, bed
// platform and curtains sit behind the glazing. No opaque plane at the pane.
function roomBay(a,b,z,t,k,deep=false){
  const x=(a+b)/2,d=deep?1.631:1.146;
  const linen=k%2?cream:milk;
  B(a,.228,z-.046,b,d,z+.033,birch);
  for(const u of [a,b])B(u-.02,.212,z,u+.02,d,t,plaster);
  B(a,.189,t-.026,b,d,t+.054,plaster);
  panel(a,b,d,z,t,k%3===0?warm:shadow);
  const drop=[.097,.31,.206,.772,.151][k%5];
  B(a+.061,.268,t-drop,b-.06,.302,t-.038,linen);
  B(a+.058,.251,t-drop-.025,b-.06,.297,t-drop+.009,ash);
  const left=k%2===0;
  for(let j=0;j<4;j++){
    const u=left?a+.049+.051*j:b-.049-.051*j;
    B(u-.027,.351+.039*(j%2),z+.033,u+.026,.442,t-.027,j%2?plaster:linen);
  }
  if(deep&&k%3===0){
    B(a+.119,.732,z+.075,b-.105,d-.013,z+.18,birch);
    B(a+.136,.754,z+.176,b-.119,d-.019,z+.32,milk);
    B(a+.226,d-.396,z+.304,b-.204,d-.073,z+.459,cream);
    B(a+.123,.746,z+.218,b-.101,.901,z+.334,seat);
  }else{
    B(a+.137,.604,z+.103,b-.089,d,z+.167,birch);
    if(k%3===1){
      for(let i=0;i<4;i++){
        const u=a+.194+i*.078;
        B(u,.695,z+.164,u+.066,.863,z+.395+.039*(i%3),[walnut,ash,lead,cream][i]);
      }
      B(x+.167,.677,z+.174,x+.356,.806,z+.421,black);
      panel(x+.181,x+.341,.672,z+.189,z+.401,cream);
    }else{
      bar(x-.129,.827,z+.166,.163,.088,walnut,8,.103);
      for(let j=0;j<5;j++){
        const p=x-.117+.121*Math.sin(j*2.39);
        rod(v(x-.128,.827,z+.294),v(p,.827+.096*Math.cos(j*2.39),z+.448+.151*Math.sin(j)),.018,leaf,4,.039);
      }
    }
  }
  if(k%3===0){
    bar(x+.188,d-.233,z+.425,.513,.013,brass,5);
    bar(x+.188,d-.233,z+.791,.241,.129,orangeGlass,8,.078);
  }
}
// The narrow edge band is laid out by hand on three separate panels.
// Its centre remains clear. The transom, curtains, artwork and tables
// must remain visible from the lane. See the Journey window photograph.
function pizzeriaLight(a,b,z,t,d){
  const x=(a+b)/2,l=a+.057,r=b-.057,lo=z+.062,hi=t-.062;
  const nx=55,ny=43,dx=(r-l)/nx,dz=(hi-lo)/ny;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    if(i>=3&&i<nx-3&&j>=3&&j<ny-3)continue;
    const u=l+i*dx,h=lo+j*dz;
    panel(u,u+dx,d-.027,h,h+dz,(i+j)%2===0?milk:black);
  }
  for(const s of pair){
    const u=x+s*(r-l)*.165;
    B(u-.019,d-.081,z+.024,u+.024,d+.025,t-.027,metal);
  }
  typeLine('RAFFAELLA',x,d-.036,z+.916,(r-l)*.195,.115,ash,2,.009,metal,0,-.046);
  // Two plants come up above the inner sill either side of the glazing.
  for(const s of pair){
    const u=x+s*(r-l)*.395,y=d+.209;
    bar(u,y,z+.016,.224,.078,walnut,8,.107);
    for(let j=0;j<8;j++){
      const t=j*2.399,q=v(u,y,z+.191),high=s<0?.801:.495;
      const dir=v(.182*Math.cos(t),.134*Math.sin(t)),d=Z.scale(.025+high*(1-j/11));
      const stem=q.add(dir.scale(.274)).add(d.scale(.611));
      rod(q,stem,.007,leaf,4);
      const tip=q.add(dir).add(d),fold=stem.add(dir.scale(.335)).add(d.scale(.239));
      const across=v(.059*Math.cos(t+.419),.036*Math.sin(t+.419),-.013);
      for(const sign of pair){
        const edge=fold.add(across.scale(sign)).add(v(0,0,-.008));
        quad(stem,edge,tip,fold,sign>0?sage:leaf);
        quad(stem,fold,tip,edge,leaf);
      }
    }
  }
  for(let j=0;j<5;j++){
    const q=i=>v(l+dx*3+(r-l-6*dx)*(j+i/6)/5,d+.256,t-.158-.084*Math.sin(i*Math.PI/6));
    for(let i=0;i<6;i++){
      const p=q(i);
      rod(p,q(i+1),.005,walnut,4);
      if(i%2===0)bar(p.x,p.y,p.z-.047,.041,.011,lamp,5);
    }
    rod(q(0),v(q(0).x,q(0).y,t+.01),.004,walnut,4);
    if(j===4)rod(q(6),v(q(6).x,q(6).y,t+.01),.004,walnut,4);
  }
}
function diningArt(){
  const gold=new M(0xcb9749,.0219),teal=new M(0x3f7374,.0219),paper=new M(0xf0deb8,.0219);
  place(v(6.948,5.347),Y.scale(-1),()=>{
    B(.007,.016,1.23,3.073,.073,3.297,birch);
    for(let j=0;j<36;j++)B(.062+j*.082,.009,1.237,.073+j*.082,.031,3.284,oak);
    // Original miniature reliefs in the proportions of the frame wall.
    // No image textures and no merchandise or poster lettering invented.
    const grid=[[.496,2.53,.41,.534],[.496,1.943,.41,.512],[1.071,2.578,.603,.391],
      [1.064,2.127,.598,.376],[1.07,1.692,.602,.369],[1.693,2.469,.491,.663],
      [1.693,1.784,.498,.573],[2.138,2.591,.291,.389],[2.138,2.112,.291,.389],
      [2.138,1.626,.291,.389],[2.657,2.579,.601,.401],[2.657,2.103,.594,.385],
      [2.657,1.615,.593,.397]];
    for(const [i,[x,h,w,k]]of grid.entries()){
      const a=x-w/2,b=x+w/2,z=h-k/2,t=h+k/2;
      const mat=[teal,rose,red,walnut,gold][i%5];
      B(a,-.028,z,b,.016,t,i%2?walnut:metal);
      panel(a+.016,b-.016,-.031,z+.016,t-.016,i%3?paper:milk);
      if(i>=7&&i<=9){
        for(let j=0;j<7;j++)for(let n=0;n<9;n++){
          const u=a+.021+j*(w-.042)/7,y=z+.021+n*(k-.042)/9;
          panel(u,u+(w-.042)/7,-.033,y,y+(k-.042)/9,(j+n)%2?red:milk);
        }
      }else{
        const r=Math.min(k,w)*.224;
        disc(x,h>2.2?-.035:-.034,h+.023,r,mat,9,1.148);
        tri(v(x-r,-.039,h-.086),v(x+r,-.039,h-.044),v(x+.024,-.039,h+.12),i%3?gold:teal);
        panel(x-.119,x+.12,-.036,z+.047,z+.057,black);
      }
    }
  });
  for(const y of [2.109,5.676]){
    rod(v(6.87,y,2.151),v(6.654,y,2.151),.151,black,12);
    globe(6.62,y,2.151,.134,orangeGlass,9,.91);
  }
  for(const y of [2.658,4.469,6.245]){
    B(4.808,y-.342,.195,6.045,y+.348,.892,walnut);
    B(4.766,y-.36,.877,6.066,y+.364,.93,cream);
    for(let j=0;j<8;j++){
      B(4.803+.155*j,y-.361,.925,4.88+.155*j,y+.367,.936,rose);
      for(let k=0;k<5;k++){
        B(4.803+.155*j,y-.361+k*.147,.935,4.88+.155*j,y-.29+k*.147,.94,red);
      }
    }
    bar(5.709,y,.936,.014,.145,milk,9);
    bar(5.327,y,.936,.158,.029,brass,6);
    bar(5.327,y,1.083,.094,.052,red,6,.066);
  }
  // Draped fabric and a dotted canopy of warm bulbs over the long tables.
  const cloth=new M(0xd4b693,.0219);
  for(let i=0;i<6;i++){
    const x=2.133+i*.455;
    for(let j=0;j<9;j++){
      const y=.743+j*.559,z=3.081-.079*Math.cos(i+j*.807),u=y+.561,t=3.081-.079*Math.cos(i+(j+1)*.807);
      const a=v(x,y,z),b=v(x,u,t),c=v(x,u,3.279),d=v(x,y,3.279);
      quad(a,b,c,d,cloth);
      quad(d,c,b,a,cloth);
      bar(x-.021,y-.018,z-.048,.068,.019,orangeGlass,5);
    }
  }
}
function brickWindow(a,b,z,t,kind,k,ground=false){
  const d=.196;
  reveal(a,b,z,t,d,brick);
  B(a-.069,-.083,z-.093,b+.069,.277,z-.009,lintel);
  B(a-.075,-.099,z-.038,b+.075,.205,z-.014,rail);
  windowFrame(a+.031,b-.031,z+.033,t-.036,d,ground?clear:roomGlass);
  if(kind===3)pizzeriaLight(a,b,z,t,d);
  else if(kind){
    const u=a+(b-a)*(kind<0?.346:.672);
    B(u-.026,d-.068,z+.018,u+.026,d+.024,t-.03,metal);
    const l=kind<0?a:u,r=kind<0?u:b;
    B(l+.012,d-.063,z+.516,r-.011,d+.029,z+.565,metal);
  }
  if(!ground)roomBay(a,b,z,t,k,b-a>1.309);
}
function streetTop(w,h){
  const a=1.423,b=w-1.341,step=(b-a+.214)/3;
  for(let floor=0;floor<2;floor++){
    const z=floor?7.17:4.016,t=floor?9.018:5.94;
    panel(0,w,0,floor?6.667:3.287,z,brick);
    panel(0,a,0,z,t,brick);
    panel(b,w,0,z,t,brick);
    for(let j=0;j<3;j++){
      const x=a+j*step,end=x+step-.214;
      const split=floor?[ -1,0,1 ][j]:[1,-1,0][j];
      brickWindow(x,end,z,t,split,floor*3+j);
      if(j<2)panel(end,x+step,0,z,t,brick);
    }
    panel(0,w,0,t,floor?h:6.667,brick);
    B(a-.093,-.118,z-.112,b+.091,.064,z-.052,lintel);
    for(let i=0;i<3;i++){
      const x=a-.107+(b-a+.214)*i/3;
      B(x,-.029,t+.016,x+(b-a+.214)/3-.012,.063,t+.304,lintel);
    }
  }
  // Stacked flashing, pressed metal brackets and a short north downpipe.
  B(-.025,-.114,h-.498,w+.021,.148,h-.421,metal);
  B(-.136,-.281,h-.341,w+.133,.177,h-.221,rail);
  B(-.162,-.309,h-.23,w+.149,.198,h-.182,black);
  B(-.219,-.362,h-.182,w+.186,.211,h-.089,metal);
  B(-.245,-.385,h-.086,w+.211,.272,h-.048,rail);
  for(let j=0;j<16;j++){
    const x=.118+(w-.243)*j/15;
    B(x-.068,-.246,h-.431,x+.068,.024,h-.339,metal);
    B(x-.055,-.194,h-.477,x+.055,.012,h-.403,rib);
    B(x-.057,-.253,h-.425,x+.057,-.225,h-.384,ash);
  }
  const u=w-.582;
  rod(v(u,-.097,3.387),v(u,-.097,h-.348),.054,black,8);
  for(const t of [3.718,4.992,6.627,8.933])B(u-.089,-.156,t,u+.089,.031,t+.047,rail);
  rod(v(u,-.095,h-.423),v(u,.503,h+.253),.046,metal,6);
  for(const x of [1.527,5.936])rod(v(x,.455,h),v(x,.455,h+.324),.035,metal,6);
  rod(v(1.527,.455,h+.323),v(5.936,.455,h+.323),.035,metal,6);
}
function handle(x,y,z){
  for(const h of [z,z+.593])rod(v(x,y,h),v(x,y-.073,h),.014,rail,6);
  rod(v(x,y-.075,z-.068),v(x,y-.075,z+.661),.014,zinc,7);
}
function streetDoors(w){
  // Left pair open visually into the room. The centre serving window is
  // split horizontally. The right door has a frosted sidelight and stoop.
  const d=.238;
  for(const [l,r] of [[0,1.148],[3.266,4.219],[4.947,5.565],[6.947,w]]){
    B(l,.004,.049,r,.371,3.287,metal);
    B(l,-.007,.069,r,.341,.212,black);
  }
  B(1.148,.007,2.642,3.266,.365,3.287,metal);
  B(1.148,.047,.066,3.266,.429,.18,bluestone);
  for(const l of [1.148,2.207]){
    windowFrame(l,l+1.059,.198,2.63,d,clear);
    handle(l<2?2.095:2.317,.161,.991);
    B(l+.018,.108,.199,l+1.041,.232,.291,black);
  }
  B(4.219,.004,.073,4.947,.334,1.098,metal);
  B(4.219,.004,2.421,4.947,.334,3.287,metal);
  windowFrame(4.219,4.947,1.109,2.421,.134,clear);
  B(4.209,.041,1.719,4.959,.171,1.764,metal);
  B(4.107,-.146,1.044,5.026,.329,1.103,rail);
  B(4.126,-.153,1.078,5.008,.031,1.111,oak);
  B(5.565,.004,.066,6.947,.368,.361,bluestone);
  B(5.565,.004,2.719,6.947,.366,3.287,metal);
  windowFrame(5.564,6.948,.356,2.704,.189,frost);
  handle(5.704,.111,1.01);
  B(5.463,-.618,.055,7.049,.111,.341,ash);
  B(5.445,-.632,.302,7.061,.046,.358,bluestone);
  B(3.809,-.171,.651,4.052,.031,.893,rail);
  disc(3.929,-.181,.771,.085,red,14);
  for(const x of [1.978,3.677,5.202]){
    B(x-.169,-.124,2.657,x+.174,.042,2.809,rail);
    B(x-.143,-.131,2.688,x+.149,-.103,2.785,opal);
  }
  typeLine('296',.742,-.035,1.627,.532,.19,cream,1,.023);
  typeLine('annex',.751,-.035,1.418,.452,.097,cream,1,.024);
  // Small details at the pickup ledge. No invented hours or menu text.
  bar(4.816,-.051,1.115,.157,.06,walnut,8,.085);
  for(let i=0;i<9;i++){
    const a=2.4*i;
    rod(v(4.816,-.051,1.234),v(4.816+.119*Math.sin(a),-.05+.114*Math.cos(a),1.358+.051*Math.cos(i)),.017,i%2?sage:leaf,4,.034);
  }
}

function terraceSeat(x,y,f){
  // Bent tubular cafe chair. A curved back has two rails, no patron.
  const side=.205*f;
  for(const u of [x-.193,x+.193]){
    for(const s of pair){
      rod(v(u+s*.024,y+s*.216,.158),v(u,y+s*.162,.569),.014,black,5);
    }
    rod(v(u,y-side,.532),v(u,y-side*1.25,.911),.015,black,5);
    rod(v(u,y+side,.534),v(u,y-side,.535),.013,metal,5);
  }
  for(const t of [.742,.816,.893]){
    const a=v(x-.196,y-side*1.25,t),b=v(x,y-side*1.483,t+.013);
    rod(a,b,.018,metal,6);
    rod(b,v(x+.196,y-side*1.25,t),.018,metal,6);
  }
  for(let i=0;i<5;i++)B(x-.194+i*.082,y-.181,.542,x-.122+i*.082,y+.163,.577,metal);
}
function terrace(){
  B(6.113,-3.87,.147,6.886,-.701,.799,black);
  for(let i=0;i<6;i++)B(6.082,-3.869,.181+i*.103,6.121,-.705,.264+i*.103,metal);
  B(6.061,-3.901,.781,6.906,-.686,.843,rail);
  B(6.113,-3.826,.841,6.866,-.724,.864,walnut);
  // Tufts behind the two cafe tables. They end inside the raised planter.
  for(let j=0;j<32;j++){
    const x=6.319+.348*(j%2),y=-3.696+.186*(j>>1);
    for(let i=0;i<9;i++){
      const t=2.391*(i+j*4),dx=.154*Math.sin(t),dy=.175*Math.cos(t);
      const p=v(x+dx*.381,y+dy*.381,.853),e=v(x+dx,y+dy,1.267+.213*Math.sin(t*4.09));
      const a=v(.016*Math.cos(t),-.016*Math.sin(t)),m=[leaf,grass,sage,reed][(i+3*j)%4];
      tri(p.sub(a),p.add(a),e,m);
      tri(p.add(a),p.sub(a),e,m);
    }
  }
  for(const y of [-1.179,-3.087]){
    bar(5.326,y,.144,.037,.218,black,10);
    bar(5.326,y,.166,.656,.039,black,8);
    bar(5.326,y,.814,.055,.344,metal,16);
    bar(5.326,y,.869,.013,.336,rail,16);
    for(const s of pair)terraceSeat(5.296,y+s*.548,-s);
  }
  for(const y of [-3.72,-2.41,-.954]){
    B(.816,y-.022,.158,.901,y+.058,1.029,metal);
    B(.787,y-.057,.139,.938,y+.092,.186,rail);
  }
  for(let j=0;j<5;j++)B(.814,-3.94,.282+j*.151,.891,-.239,.418+j*.151,fascia);
  B(.785,-3.95,1.027,.929,-.221,1.068,metal);
}
function marquee(){
  // The old massing polygon gives the operating footprint under the
  // canopy, not a six metre high annexe. The dark apron overhangs it.
  const l=.414,r=7.341,y=-4.052;
  B(.72,-4.107,.051,7.481,.084,.157,bluestone);
  for(let j=0;j<7;j++){
    const x=.728+j*.955;
    for(let i=0;i<5;i++){
      const u=-4.069+i*.814;
      B(x,u,.151,x+.946,u+.804,.16,(i+j)%4===1?ash:bluestone);
    }
  }
  B(l,y,2.86,r,.06,3.437,black);
  B(l-.038,y-.031,3.411,r+.026,.063,3.476,rail);
  B(l-.024,y-.028,2.84,r+.019,.077,2.898,metal);
  for(const x of [l,r]){
    B(x-.062,-4.033,3.407,x+.031,.041,3.493,black);
    B(x-.039,-3.784,3.467,x+.044,-3.582,3.57,rail);
    B(x-.069,-.083,5.856,x+.061,.071,6.036,black);
    rod(v(x,-3.691,3.561),v(x,-.076,5.943),.018,metal,6);
    rod(v(x,-3.209,3.881),v(x,-2.981,4.026),.033,rail,6);
    for(let j=0;j<4;j++){
      const u=y+.031+j*1.004;
      B(x-.04,u,2.924,x+.037,u+.992,3.372,fascia);
    }
  }
  for(const [a,b] of [[l+.068,3.791],[3.914,r-.064]]){
    B(a,y-.029,2.903,b,y+.013,3.406,opal);
    B(a,y-.042,2.897,b,y+.01,2.917,rail);
    B(a,y-.043,3.391,b,y+.008,3.413,rail);
  }
  typeLine('annex',1.472,y-.066,3.139,1.272,.181,black,1,.034);
  typeLine('RAFFAELLA',5.657,y-.066,3.139,1.825,.247,black,2,.034,metal,0,.052);
  for(const x of [1.181,2.965,4.753,6.525]){
    B(x-.033,y+.069,2.852,x+.024,.04,2.862,rail);
    for(const d of [.606,1.946,3.231]){
      bar(x,-d,2.817,.04,.098,metal,10);
      bar(x,-d,2.813,.018,.071,orangeGlass,10);
    }
  }
  for(const x of [1.996,5.913])emitter(v(x,-2.104,2.704),3.631,3.115,0xffdfbc,2);
  terrace();
}
function pendant(x,y,z){
  bar(x,y,3.217,.073,.09,black,8);
  bar(x,y,z+.099,3.132-z,.009,brass,6);
  globe(x,y,z,.184,orangeGlass,11,.729);
  bar(x,y,z+.106,.059,.067,brass,8,.036);
  bar(x,y,z-.033,.012,.187,opal,12);
}
function table(x,y,i){
  // Gingham on the horizontal and hanging faces. The crossings are
  // opaque raised weave, not a reference image pasted over the top.
  const l=x-.378,r=x+.378,f=y-.411,b=y+.411,top=.924;
  B(x-.284,y-.249,.179,x+.284,y+.249,.224,metal);
  B(x-.054,y-.049,.202,x+.054,y+.049,.899,black);
  B(l,f,.724,r,b,top,milk);
  for(let col=0;col<10;col++)for(let row=0;row<10;row++){
    if(!(col%2||row%2))continue;
    const u=l+.0756*col,w=f+.0822*row,m=col%2&&row%2?red:rose;
    face(v(u,w,top+.002),X.scale(.0756),Y.scale(.0822),m);
  }
  for(let k=0;k<10;k++){
    const u=l+.0756*k,t=f+.0822*k;
    for(let j=0;j<3;j++){
      if(!(k%2||j%2))continue;
      const m=k%2&&j%2?red:rose;
      const q=.725+j*.066;
      panel(u,u+.0756,f-.002,q,q+.066,m);
      face(v(l-.002,t+.0822,q),Y.scale(-.0822),Z.scale(.066),m);
    }
  }
  for(const s of pair){
    const u=x+s*.238,t=y+.171;
    bar(u,t,.927,.012,.112,cream,10);
    bar(u,t,.935,.011,.132,milk,10);
    bar(u,t-.241,.93,.083,.031,brass,7);
    bar(u,t-.241,1.005,.065,.046,i===1?red:seat,7,.052);
  }
  bar(x,y-.112,.93,.124,.036,rail,8);
  bar(x,y-.112,1.054,.022,.195,bluestone,12);
  bar(x,y-.112,1.076,.025,.186,birch,16);
  bar(x,y-.112,1.101,.011,.158,orange,16);
  for(let j=0;j<9;j++){
    const a=j*2.399,r=.046+j*.012;
    bar(x+r*Math.sin(a),y-.112+r*Math.cos(a),1.111,.01,.026,j%3?saddle:red,6);
  }
  const t=y-.612;
  for(const u of pair)for(const s of pair){
    const a=x+u*.181,b=t+s*.164;
    rod(v(a,b,.19),v(a-.023*u,b,.582),.014,black,5);
    if(s<0)rod(v(a,b,.515),v(a,b-.067,.981),.013,black,5);
  }
  bar(x,t,.564,.071,.221,seat,10);
  B(x-.217,t-.229,.827,x+.217,t-.166,1.023,saddle);
}
function restaurant(){
  // Street door and three south windows share an actual room.
  B(.071,.172,.088,7.441,5.818,.191,walnut);
  B(.829,5.814,.088,7.463,12.841,.191,walnut);
  B(.086,.177,3.284,7.439,5.844,3.342,plaster);
  B(.856,5.834,3.284,7.465,12.873,3.342,plaster);
  B(7.026,.158,.126,7.191,12.869,3.297,seat);
  B(.842,12.749,.153,7.11,12.89,3.295,shadow);
  B(.074,5.683,.128,.993,5.914,3.305,brick);
  B(.831,10.389,.148,2.371,10.52,3.306,rib);
  B(2.327,10.476,.149,2.397,12.817,3.302,walnut);
  for(let j=0;j<26;j++){
    const t=.197+.254*j;
    B(t,.216,.19,t+.008,t<.793?5.798:12.731,.195,birch);
  }
  for(let i=0;i<4;i++){
    const y=2.02+i*2.291,x=i<2?1.206:1.981;
    table(x,y,i);
    pendant(x,y,2.18+(i%2)*.181);
  }
  B(5.239,1.792,.194,6.96,2.038,1.095,walnut);
  B(5.177,1.727,1.09,7.019,2.121,1.173,cream);
  B(4.88,1.338,.197,5.185,2.096,1.112,seat);
  B(4.238,.427,.193,5.061,1.487,1.076,walnut);
  B(4.175,.392,1.073,5.14,1.502,1.094,ash);
  B(4.311,.659,1.097,4.787,1.051,1.137,milk);
  for(let j=0;j<3;j++)bar(4.371+.148*j,.764,1.14,.154,.054,milk,8,.061);
  // Long wall, dark display recess, bottle shelf, chalk lettering and
  // leather banquette. These stay visible from the lane through the side.
  B(6.011,3.478,.189,7.036,11.951,.455,walnut);
  B(6.032,3.487,.433,6.92,11.94,.642,saddle);
  B(6.667,3.462,.629,7.05,11.929,1.238,seat);
  for(let j=0;j<29;j++){
    const y=3.588+j*.286;
    B(6.601,y,.638,6.686,y+.244,1.23,saddle);
  }
  diningArt();
  place(v(7.003,12.593),Y.scale(-1),()=>{
    B(0,-.021,1.405,3.247,.032,2.798,birch);
    B(.044,-.051,1.45,3.201,.01,2.752,black);
    typeLine('RAFFAELLA',1.604,-.069,2.144,2.588,.514,cream,2,.011);
    B(3.894,-.092,1.503,6.956,.118,2.832,metal);
    for(const z of [1.523,2.023,2.523]){
      B(3.811,-.291,z,7.033,-.066,z+.05,birch);
      for(let i=0;i<11;i++){
        const x=4.054+i*.26,h=z+.064;
        bar(x,-.189,h,.209,.054,i%2?leaf:seat,5);
        bar(x,-.189,h+.209,.103,.024,brass,5);
        panel(x-.041,x+.041,-.244,h+.05,h+.155,i%3?milk:red);
      }
    }
  });
  for(const y of [3.506,5.612,7.829,10.37])pendant(5.782,y,2.076);
  for(const y of [2.91,7.514])emitter(v(2.984,y,2.477),4.936,4.736,0xffc18c,2);
}

// South side above the lane. A window is cut out of the brickwork before
// its pane and sill are added. The downstairs apertures look into the
// restaurant, not the shallow shadow boxes used on the upper floors.
function course(a,b,lo,hi,slots,z,t,k,headed=true,ground=false){
  // Restaurant windows are visible from one another. Return the brick
  // piers and line their indoor faces to avoid one-sided walls from inside.
  const fill=(l,r,z1,z2)=>{
    if(ground)B(l,0,z1,r,.254,z2,brick);
    else panel(l,r,0,z1,z2,brick);
  };
  fill(a,b,lo,z);
  fill(a,b,t,hi);
  let last=a;
  for(const [l,r,kind] of slots){
    fill(last,l,z,t);
    brickWindow(l,r,z,t,kind,k++,ground);
    if(headed)segmental(l,r,t);
    last=r;
  }
  fill(last,b,z,t);
}
function courseBase(a,b){
  B(a,-.032,.048,b,.089,.755,base);
  B(a,-.041,.737,b,.072,.793,lintel);
}
function downspout(x,h){
  rod(v(x,-.088,.701),v(x,-.088,h-.119),.049,black,7);
  for(const t of [.791,2.742,4.013,6.319,8.299]){
    B(x-.095,-.143,t,x+.095,.013,t+.046,rail);
    B(x-.041,-.151,t-.009,x+.041,-.101,t+.065,metal);
  }
  rod(v(x,-.095,.719),v(x,-.26,.463),.049,black,7);
  rod(v(x,-.089,h-.14),v(x,.186,h+.107),.046,rail,6);
}
function sconce(x,z,y=0){
  B(x-.052,y-.045,z-.193,x+.052,y+.013,z+.193,black);
  bar(x,y-.109,z-.167,.327,.064,metal,8);
  for(const t of [z-.167,z+.155])bar(x,y-.109,t,.013,.048,lamp,8);
}
function frontReturn(w,h){
  const bank=[[.489,2.809,1],[3.692,4.972,0]];
  course(0,w,.081,3.463,[[.514,2.728,3]],.903,2.744,0,true,true);
  course(0,w,3.463,6.55,bank,4.081,5.903,2);
  course(0,w,6.55,h,bank,7.179,9.037,6);
  courseBase(0,w);
  B(0,-.184,h-.349,w+.152,.181,h-.207,rail);
  B(0,-.225,h-.219,w+.183,.173,h-.129,metal);
  B(0,-.273,h-.129,w+.222,.247,h-.068,rail);
  for(let j=0;j<13;j++){
    const x=.084+j*.453;
    B(x-.051,-.159,h-.483,x+.063,.039,h-.336,metal);
    B(x-.045,-.169,h-.466,x+.052,-.138,h-.419,ash);
  }
  // Grille and alarm bell close to the corner, caulk lines where the
  // narrow supply pipe and the service wires enter the brick.
  B(4.168,-.044,2.23,4.706,.039,2.716,black);
  for(let j=0;j<4;j++)B(4.178,-.075,2.258+j*.104,4.692,-.024,2.296+j*.104,rail);
  rod(v(4.918,.015,2.793),v(4.918,-.099,2.793),.151,orange,12);
  rod(v(4.918,-.099,2.793),v(4.918,-.121,2.793),.09,red,12);
  rod(v(4.918,-.052,2.924),v(4.918,-.051,3.418),.014,metal,5);
  B(w-.31,-.154,3.34,w-.143,.029,3.496,metal);
  B(w-.351,-.269,3.341,w-.183,-.101,3.44,cream);
  rod(v(w-.275,-.203,3.387),v(w-.41,-.301,3.338),.055,black,8);
  downspout(w-.361,h-.321);
  for(let j=0;j<2;j++){
    const x=w-.596+.246*j;
    B(x-.039,-.125,7.161,x+.039,.058,7.686,metal);
    for(let k=0;k<4;k++)B(x-.072,-.171,7.221+k*.102,x+.062,-.08,7.258+k*.102,rail);
    const a=v(x,-.163,7.533),b=v(3.433,-.2,6.982+j*.076);
    rod(a,b,.015,black,5);
    rod(b,v(.177,-.126,7.093+j*.079),.014,metal,5);
  }
  sconce(3.216,5.742);
  rod(v(3.218,-.045,4.011),v(3.218,-.045,5.779),.014,black,5);
}
function laneLightBox(x){
  // Two separate faces on a blade perpendicular to the long facade.
  B(x-.086,-.674,4.049,x+.085,-.067,5.801,metal);
  for(const z of [4.269,5.573])B(x-.055,-.111,z-.037,x+.055,.009,z+.037,rail);
  for(const s of pair){
    place(v(x+s*.085,-.362),Y.scale(s),()=>{
      B(-.274,-.014,4.079,.246,.009,5.772,opal);
      for(let i=0;i<5;i++)typeLine('annex'[i],0,-.028,5.499-i*.302,.233,.216,black,0,.012);
    });
  }
}
function longSide(w,h){
  const left=15.42,right=19.81;
  // The flat back wing, the covered entry and the broad redressed
  // factory bays are different widths on the same municipal edge.
  const back=[[1.284,2.61,0],[4.818,6.454,-1],[8.226,9.694,1],[12.138,13.397,0]];
  const run=[[21.091,23.516,1],[25.292,27.304,0],[29.467,31.611,-1],[33.486,35.988,1],[37.538,39.279,0]];
  const entry=[[16.192,17.229,0],[18.056,19.081,0]];
  for(const [s,t,k] of [[3.434,6.52,0],[6.52,h,4]]){
    const z=s+.558,top=t-.586;
    course(0,left,s,t,back,z+.093,top,k,false);
    course(left,right,s,t,entry,z+.331,top-.159,k,false);
    course(right,w,s,t,run,z,top,k+6);
  }
  B(left,-.026,2.692,right,.154,3.434,base);
  B(left-.074,-.108,2.659,right+.071,.089,2.728,rail);
  laneLightBox(right+.368);
  downspout(left-.206,h);
  for(const x of [3.763,10.427,14.882])sconce(x,3.53);
  // Exposed ducting on the rear wing. A separate delivery door sits
  // beyond the guest access under the bridge.
  course(0,11.397,.066,3.434,[[.892,2.96,1],[4.528,6.804,0],[8.122,9.828,0]],.947,2.672,8,false);
  courseBase(0,11.397);
  panel(11.397,11.884,0,.053,3.434,brick);
  panel(11.884,13.98,0,2.76,3.434,brick);
  B(11.884,.006,.066,13.98,.182,2.76,metal);
  for(let j=0;j<15;j++)B(11.942,-.014,.137+j*.161,13.917,.028,.271+j*.161,rail);
  panel(13.98,left,0,.061,3.434,brick);
  for(const h of [3.178,3.312])rod(v(.081,-.089,h),v(14.673,-.089,h),.043,metal,7);
  for(let j=0;j<8;j++){
    const x=.288+j*1.897;
    B(x,-.145,3.087,x+.055,.021,3.391,rail);
  }
  course(right,w,.051,3.434,[run[1],run[2],run[4]],.913,2.739,11,true,true);
  courseBase(right,w);
  for(const x of [20.609,24.516,28.607,32.542,36.748,40.303]){
    B(x-.138,-.17,.073,x+.146,.113,h+.044,rib);
    B(x-.156,-.196,h-.066,x+.175,.141,h+.068,rail);
    B(x-.163,-.196,.044,x+.165,.11,.819,base);
    rod(v(x+.216,-.099,4.051),v(x+.216,-.099,5.66),.012,metal,5);
    sconce(x+.235,5.723,-.043);
  }
  // Plaster and leather seating behind the furthest lights. Leave
  // the two windows nearest Brunswick open into the dining room.
  B(right+.17,.254,.088,31.75,2.96,.211,oak);
  B(right+.17,.064,3.217,31.75,2.966,3.356,base);
  B(right+.068,2.926,.167,31.747,3.096,3.331,warm);
  for(const x of [right+.21,31.811])B(x,.186,.151,x+.131,3.101,3.347,shadow);
  B(21.473,2.014,.211,31.101,2.91,.588,saddle);
  B(21.479,2.676,.576,31.106,2.894,1.32,seat);
  for(const x of [24.779,26.302,28.637,30.304]){
    bar(x,1.537,.203,.666,.058,metal,7);
    bar(x,1.537,.862,.085,.425,cream,12);
    pendant(x,1.61,2.081);
  }
  for(const x of [27.961,36.204])downspout(x,h);
  for(const x of [36.834,37.543]){
    const p=v(x,-.143,4.33);
    B(x-.066,-.222,4.133,x+.157,.014,4.521,black);
    rod(p,v(x-.132,-.259,4.51),.019,rail,5);
    for(let j=0;j<3;j++)B(x-.188,-.314,4.516+j*.084,x-.085,-.22,4.553+j*.084,metal);
  }
}
function rear(w,h){
  for(const [lo,hi,k] of [[.077,3.442,0],[3.442,6.571,3],[6.571,h,5]]){
    const a=w*.23,b=w*.56,c=w*.829;
    course(0,w,lo,hi,[[a-.81,a+.81,0],[b-1.033,b+1.033,1],[c-.845,c+.845,-1]],lo+.859,hi-.583,k,false);
  }
  courseBase(0,w);
  downspout(w-.304,h);
  for(const u of [1.114,4.849,8.379])sconce(u,3.084);
}

function courtyardDoor(a,b,y){
  const middle=(a+b)*.5;
  windowFrame(a,b,.182,2.329,y,clear);
  B(a,y-.106,2.29,b,y+.029,2.344,metal);
  B(middle-.033,y-.088,.17,middle+.031,y+.051,2.338,black);
  for(const x of [middle-.116,middle+.116])handle(x,y-.041,.922);
  B(a,y-.081,.171,b,y+.046,.266,metal);
  const d=y+2.748;
  B(a,.023,.074,b,d,.175,birch);
  B(a,y+.02,2.313,b,d,2.388,plaster);
  for(const x of [a,b])B(x-.032,.012,.174,x+.024,d,2.342,shadow);
  panel(a,b,d,.134,2.338,warm);
  B(a+.128,d-.741,.168,b-.086,d-.126,.937,birch);
  B(a+.108,d-.793,.934,b-.068,d-.074,.982,cream);
  for(const x of [a+.399,b-.381]){
    rod(v(x,d-.823,2.319),v(x,d-.823,1.941),.01,black,5);
    globe(x,d-.823,1.909,.094,lamp,8);
  }
}
function topiary(x,y,z){
  B(x-.208,y-.204,z,x+.209,y+.204,z+.527,metal);
  B(x-.212,y-.207,z+.508,x+.215,y+.213,z+.556,rail);
  bar(x,y,z+.54,.472,.037,walnut,6);
  for(let i=0;i<15;i++){
    const a=i*2.397,t=z+.668+i*.059,r=.197-.009*i;
    const u=x+.081*Math.cos(a),w=y+.081*Math.sin(a);
    bar(u,w,t,.197,r,[sage,leaf,leaf][i%3],6,r*.637);
  }
}
function doorLight(x){
  sconce(x,1.896,-.006);
  for(const z of [1.747,2.012])bar(x,-.106,z,.016,.066,orangeGlass,8);
}
function courtWall(w,h,west){
  // The opening behind the passage is uncovered. The ring turns back
  // towards the lane at the first and last inner walls of the hotel.
  const a=west?.341:1.207,b=a+1.822;
  B(0,0,.053,a,.137,2.756,painted);
  B(b,0,.053,w,.137,2.756,painted);
  B(a,0,2.314,b,.137,2.754,painted);
  courtyardDoor(a,b,.119);
  topiary(b+.451,-.23,.126);
  doorLight(b+.201);
  doorLight(w-.611);
  if(west){
    typeLine('annex',.798,.085,1.632,.545,.111,milk,1,.007);
    B(3.004,-.038,.083,w-.031,.079,.184,ash);
  }
  const windows=west?[[.874,2.255,0],[3.833,5.294,-1]]:[[1.056,2.558,1],[4.088,5.553,0]];
  course(0,w,2.749,6.516,windows,4.138,5.833,2,false);
  course(0,w,6.516,h,windows,7.133,8.924,4,false);
}
function courtOpening(w,h){
  panel(0,w,0,2.675,3.442,brick);
  const windows=[[.457,1.562,0],[2.709,3.974,0]];
  course(0,w,3.442,6.516,windows,4.159,5.826,4,false);
  course(0,w,6.516,h,windows,7.148,8.931,2,false);
}
function passage(){
  // Survey coordinates at the south end of the 4.39 m wide notch.
  // Keep a free ground route under the deck and into the open court.
  const west=-224.56,east=-220.17,lip=583.277;
  B(west-.024,lip,.04,east+.024,592.777,.117,bluestone);
  for(let j=0;j<7;j++){
    const y=lip+.211+j*1.403;
    B(west,y,.109,east,y+.012,.121,ash);
  }
  B(west-.073,lip,2.643,east+.067,586.309,2.806,plaster);
  B(west-.024,lip,.071,west+.017,586.3,2.747,painted);
  B(east-.018,lip,.071,east+.039,586.291,2.756,painted);
  B(west-.017,lip-.036,.097,west+.076,lip+.063,2.684,metal);
  B(east-.079,lip-.036,.097,east+.018,lip+.061,2.695,rail);
  for(const y of [583.862,585.476]){
    B(west+.497,y-.032,2.559,east-.48,y+.038,2.657,rail);
    B(west+.572,y-.026,2.537,east-.56,y+.028,2.569,opal);
  }
  place(v(west+.018,lip),Y,()=>{
    doorLight(1.537);
    B(.141,-.112,2.317,.288,.026,2.393,cream);
    rod(v(.183,-.089,2.354),v(.116,-.167,2.31),.04,black,7);
    typeLine('LOBBY',.681,-.016,1.431,.406,.106,metal,1,.014);
    B(.927,-.02,1.421,1.099,.007,1.444,metal);
    tri(v(1.054,-.022,1.382),v(1.127,-.022,1.433),v(1.054,-.022,1.484),metal);
    topiary(2.818,-.246,.124);
  });
  place(v(east-.021,586.286),Y.scale(-1),()=>{
    doorLight(1.091);
    B(1.528,-.072,.133,2.638,.02,2.31,metal);
    panel(1.579,2.585,-.08,.331,2.232,frost);
    handle(2.463,-.087,.887);
    B(1.526,-.243,.095,2.669,.025,.196,cream);
  });
  // Rear planter and slatted timber screen, inside the court boundary.
  B(-224.443,591.913,.103,-220.384,592.609,.735,walnut);
  for(let i=0;i<6;i++)B(-224.461,591.894,.141+i*.099,-220.362,591.934,.228+i*.099,i%3?oak:birch);
  for(let i=0;i<3;i++)B(-224.41+i*1.998,592.477,.144,-224.327+i*1.998,592.598,1.997,metal);
  for(let i=0;i<11;i++)B(-224.474,592.393,.728+i*.119,-220.296,592.48,.833+i*.119,i%2?oak:saddle);
  for(let i=0;i<27;i++){
    const x=-224.277+i*.142,y=592.027+.163*(i%2),t=1.156+.141*(i%4);
    rod(v(x,y,.703),v(x+.078,y+.085,t),.087,[sage,grass,leaf][i%3],6,.182);
    rod(v(x+.078,y+.085,t),v(x-.054,y+.134,t+.254),.191,[leaf,sage,grass][i%3],6,.074);
  }
  block(west-.081,lip,west+.023,586.294);
  block(east-.024,lip,east+.077,586.31);
  block(-224.45,591.891,-220.308,592.596);
  emitter(v(-222.332,584.609,2.353),4.812,4.07,0xffdfbb,2);
  emitter(v(-223.832,587.26,2.17),3.345,2.839,0xffc692,2);
}
function northReturn(w,h,i){
  if(i===9||i===15){
    const bank=i===9?[[1.103,2.642,1],[4.334,6.773,-1],[9.509,10.957,0]]:
      [[1.28,3.201,1],[4.819,6.415,0],[9.114,10.645,1],[12.238,13.665,0]];
    course(0,w,.061,3.426,i===9?[bank[1]]:[bank[0],bank[2]],1.022,2.663,2,false);
    course(0,w,3.426,6.533,bank,4.238,5.9,i===9?0:3,false);
    course(0,w,6.533,h,bank,7.163,8.983,i===9?4:1,false);
    courseBase(0,w);
    downspout(w-.299,h);
    return;
  }
  panel(0,w,0,.043,h,brick);
  B(0,-.02,.039,w,.062,.728,base);
}
function roof(h){
  // Equipment is subordinate to the black parapet at street height.
  for(const [x,y,w,d]of [[-211.763,587.38,1.686,1.273],[-234.561,590.277,2.178,1.531]]){
    B(x-.056,y-.08,h,x+w+.084,y+d+.067,h+.119,bluestone);
    B(x,y,h+.113,x+w,y+d,h+.947,rail);
    B(x-.081,y-.073,h+.945,x+w+.072,y+d+.066,h+1.043,lead);
    for(let j=0;j<7;j++)B(x+.089,y-.033,h+.215+j*.091,x+w-.088,y+.056,h+.263+j*.091,metal);
    bar(x+w*.51,y+d*.47,h+1.04,.117,.526,black,14);
    for(let j=0;j<8;j++){
      const u=x+w*.51-.397+.111*j,dy=Math.sqrt(.521*.521-(u-x-w*.51)**2);
      B(u-.017,y+d*.47-dy,h+1.15,u+.017,y+d*.47+dy,h+1.18,rail);
    }
  }
  // Follow the roof over the bridge, not the open court.
  const line=[v(-211.674,588.394,h+.213),v(-213.171,584.753,h+.213),
    v(-232.011,584.753,h+.213),v(-233.457,590.358,h+.213)];
  for(let i=1;i<line.length;i++)rod(line[i-1],line[i],.084,lead,8);
  for(let j=0;j<8;j++){
    const x=-213.227-2.668*j;
    B(x-.037,584.635,h,x+.039,584.89,h+.198,metal);
  }
}
function annexHouse(h,ring){
  plate(ring,h,base);
  perimeter(ring,(w,i)=>{
    if(i===0)rear(w,h);
    else if(i===1)longSide(w,h);
    else if(i===3)frontReturn(w,h);
    else if(i===4){
      streetTop(w,h);
      streetDoors(w);
      restaurant();
    }else if(i===10||i===12)courtWall(w,h,i===12);
    else if(i===11)courtOpening(w,h);
    else northReturn(w,h,i);
    B(0,-.043,h-.033,w,.178,h+.146,brick);
    B(-.021,-.072,h+.135,w+.018,.214,h+.178,rail);
  });
  passage();
  roof(h);
}
// Only the half-wall left between Future Bistro and the hotel survives in
// this ring. It has a separate return and flashing, no fictitious tenancy.
function link(h,ring){
  plate(ring,h,base);
  perimeter(ring,(w,i)=>{
    if(i===4){
      panel(0,w,0,.063,h,brick);
      B(.018,-.024,.074,w-.016,.045,3.698,base);
      for(let j=0;j<9;j++)B(.088,-.043,1.037+j*.092,w-.09,.017,1.084+j*.092,metal);
      B(w-.123,-.083,.081,w-.022,.056,h-.138,rail);
    }else if(i===0||i===6||i===7)panel(0,w,0,.056,h,brick);
    // Faces shared with 138375 and 483 are already sealed by those walls.
    B(0,.014,h-.066,w,.168,h+.101,metal);
  });
}
export function annexHotel(id,h,ring){
  if(id===138370){
    place(v(-193.63,582.41),Y,marquee);
    // block() is in world space, even within a place() frame.
    block(-193.418,583.189,-189.669,583.348);
    block(-192.962,588.467,-189.716,589.338);
    for(const x of [-192.451,-190.543])block(x-.761,587.457,x+.768,588.017);
    return true;
  }
  if(id===138375){annexHouse(h,ring);return true;}
  if(id===138373){link(h,ring);return true;}
  return false;
}
