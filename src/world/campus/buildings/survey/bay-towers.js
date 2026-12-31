// Bay south of College. City of Toronto 3D Massing and 2025 ortho,
// Open Government Licence – Toronto. See docs/bay-towers.md for the
// photographs, dimensions, and interpretation of the different roof rings.
import {
  B,M,v,X,Y,Z,quad,face,rod,plate,panel,span,group,inscription,place,
  zinc,ash,iron,lead,brass,oak,
} from '../axis-north/fabric.js';

const bone=new M(0xd3cbb9,.0216), pale=new M(0xe0dbd0,.0216),
  stone=new M(0xbcb3a1,.0216), mortar=new M(0x827d74,.0214),
  louvre=new M(0x49515a,.34), black=new M(0x24272d,.46),
  block=new M(0x3c4047,.435), white=new M(0xdadfe0,.43),
  silver=new M(0x9fa8aa,.43), seal=new M(0x232e38,.28),
  blue=new M(0x396581,.47), steel=new M(0x62686c,.46),
  room=new M(0x444b54,.37912), dusk=new M(0x615d55,.37923),
  light=new M(0xffe5ae,1.45), plaster=new M(0xe3d8c9,.0212),
  paving=new M(0x948f87,.0214), roof=new M(0x87817a,.0214),
  sea=new M(0x88afc4,-7), sky=new M(0x68a0be,-7),
  tint=new M(0xb1d2d6,-6), rail=new M(0xb0ccd0,-8),
  planted=new M(0x40553c,.023), leaf=new M(0x618054,.023),
  grey=new M(0x919999,.43), marble=new M(0xa99178,.41);
function walk(p,fn) {
  for(let i=0;i<p.length;i++)span(p[i],p[(i+1)%p.length],w=>fn(w,i));
}
function post(x,y,z,h,r,m,n=9){rod(v(x,y,z),v(x,y,h),r,m,n);}
function coping(w,z,m=stone){
  B(0,-.076,z-.181,w,.203,z+.193,m);
  B(0,-.094,z+.184,w,.247,z+.257,silver);
}
function shrub(x,y,z,r){
  post(x,y,z,z+1.42,.067,oak);
  rod(v(x,y,z+.63),v(x,y,z+1.83),r*.44,planted,7,r);
  rod(v(x,y,z+1.82),v(x+.103,y,z+2.536),r,leaf,7,r*.31);
}
function fan(x,y,z,r){
  B(x-r-.166,y-r-.188,z,x+r+.176,y+r+.188,z+.817,silver);
  post(x,y,z+.783,z+.914,r,iron,16);
  post(x,y,z+.901,z+.931,r*.91,black,16);
  for(let k=0;k<5;k++){
    const p=(a,d)=>v(x+r*d*Math.cos(k*Math.PI*.4+a),y+r*d*Math.sin(k*Math.PI*.4+a),z+.949);
    quad(p(0,.09),p(-.27,.824),p(.237,.847),p(.37,.09),zinc);
  }
  post(x,y,z+.943,z+1.032,r*.164,silver,8);
}
// A continuous insulated curtain wall crosses floor lines. Slabs, sashes,
// shear walls, spandrels, balcony screens and rooms are separate surfaces.
function curtain(a,b,z,h,n,m=sea,frame=iron,depth=1.65){
  panel(a,b,depth,z,h,room);
  panel(a,b,0,z,h,m);
  const pitch=(b-a)/n;
  for(let j=0;j<=n;j++){
    const x=a+j*pitch;
    panel(x-.028,x+.028,-.043,z,h,frame);
    if(j>0&&j<n&&j%3===0)
      face(v(x,.042,z),Y.scale(depth-.042),Z.scale(h-z),grey);
  }
}
function floorline(a,b,z,m,thick=.225){
  panel(a,b,-.052,z-.018,z+thick,m);
  panel(a,b,-.057,z+thick,z+thick+.044,seal);
}
function balcony(a,b,z,d,m=bone,glass=rail,posts=3){
  // Real underside, upstand and two end returns. No solid floor-to-ceiling
  // box occupies the setback traced by the outer edge of the rail.
  const w=b-a;
  face(v(a,-d,z),X.scale(w),Y.scale(d),stone);
  face(v(a,-d,z-.197),Y.scale(d),X.scale(w),m);
  panel(a,b,-d,z-.198,z+.063,m);
  panel(a,b,-d+.064,z+.063,z+1.086,glass);
  panel(a,b,-d+.021,z+1.081,z+1.132,silver);
  for(const x of [a,b]){
    face(v(x,-d,z-.197),Y.scale(d),Z.scale(.256),m);
    face(v(x,-d+.064,z+.055),Y.scale(d-.064),Z.scale(1.033),glass);
    face(v(x,-d+.02,z+1.081),Y.scale(d-.02),Z.scale(.051),silver);
  }
  for(let j=0;j<=posts;j++){
    const x=a+j*w/posts;
    panel(x-.021,x+.021,-d+.009,z+.023,z+1.128,iron);
  }
}
function vestibule(x,w,z,h,trim,hand,depth=.12){
  B(x-w/2-.112,depth-.113,z,x-w/2+.059,depth+.23,h,trim);
  B(x+w/2-.059,depth-.113,z,x+w/2+.112,depth+.23,h,trim);
  B(x-w/2,depth-.082,h-.119,x+w/2,depth+.108,h,trim);
  B(x-.039,depth-.075,z,x+.039,depth+.073,h,trim);
  for(const s of [-1,1]){
    const t=x+s*.158;
    B(t-.017,depth-.239,z+.68,t+.017,depth-.187,h-.382,hand);
    for(const a of [z+.747,h-.447])B(t-.014,depth-.221,a,t+.014,depth+.016,a+.031,hand);
  }
}
function counter(a,b,y,z,m){
  B(a,y,z,b,y+.756,z+.947,m);
  B(a-.049,y-.067,z+.939,b+.044,y+.782,z+1.037,plaster);
  B(a+.224,y+.294,z+1.037,a+.69,y+.433,z+1.394,black);
}
function shop(l,r,n,door,d){
  curtain(l,r,.183,4.37,n,tint,black,d);
  B(l,-.031,-.217,r,.25,.264,black);
  B(l,-.043,3.071,r,.107,3.145,steel);
  B(l,.09,.123,r,d,.187,marble);
  B(l,.031,4.217,r,d,4.326,grey);
  if(door!==null)vestibule(door,1.827,.224,2.706,steel,white,0);
  for(let j=0;j<n;j+=2){
    const x=l+(j+.5)*(r-l)/n;
    B(x-.141,.41,4.183,x+.127,d-.173,4.224,light);
  }
}
function grill(x,w,z,h){
  B(x,.018,z,x+w,.213,h,black);
  for(let y=z+.067;y<h-.02;y+=.137)panel(x+.05,x+w-.05,-.027,y,y+.057,zinc);
}

// 770 Bay. Three-storey dark C-shaped retail frame. The two wings
// successively step out of the lane court, across the garage roof and up
// to the long cantilever framing the planted slot on the east.
const podium770=[[1277.91,-490.71],[1323.83,-489.9],[1323.29,-454.53],[1318.55,-454.72],
  [1318.54,-454.17],[1307.63,-454.36],[1307.64,-454.75],[1306.63,-454.78],[1277.27,-455.33]];
const east770=[[1308.16,-484.51],[1319.06,-484.29],[1318.54,-454.17],[1307.63,-454.36]];
const hall770=[[1288.92,-485.33],[1307.08,-484.86],[1306.57,-457.12],[1298.12,-457.27],
  [1298.35,-469.95],[1288.65,-470.13]];
const mid770=[[1305.84,-488.72],[1315.58,-488.49],[1315.29,-484.36],[1308.16,-484.51],
  [1307.64,-454.75],[1306.63,-454.78],[1306.57,-457.12],[1307.08,-484.86],[1305.69,-484.89]];
const west770=[[1282.48,-489.05],[1305.83,-488.62],[1305.69,-484.89],[1288.92,-485.33],
  [1288.65,-470.13],[1298.35,-469.95],[1298.3,-466.91],[1295.54,-466.96],[1295.57,-468.35],[1282.11,-468.67]];
const last770=[[1279.46,-488.98],[1282.48,-489.05],[1282.11,-468.67],[1279.11,-468.85]];
const roof770=14.9;
// 32 storeys in the developer's count. The 29 residential levels above
// retail terminate under a common terrace and mechanical storey.
function charcoalBand(w,l,h){
  B(0,-.088,l,w,.212,h,block);
  for(let x=1.27;x<w-.21;x+=1.27)panel(x-.014,x+.014,-.095,l,h,black);
}
function shop770(w){
  // Entry and cafe are set back from the service street corner. Unit 2
  // has a 20'4" opening and a 47'2" depth on the retail leasing drawing.
  const a=.79,b=7.13,c=18.62,d=c+6.198,e=w-2.33;
  B(0,.13,-.21,w,1.71,.175,paving);
  B(0,0,-.21,a,1.841,4.33,black);
  B(e,0,-.21,w,1.83,4.33,block);
  place(v(0,1.352),X,()=>{
    shop(a,b,6,3.412,7.46);
    B(1.761,-.19,.227,2.414,.161,3.163,steel);
    B(4.424,-.19,.227,4.936,.161,3.163,steel);
    B(1.762,-.183,2.738,4.93,.188,3.168,steel);
    inscription('LUMIERE',5.119,-.076,1.946,1.789,.207,white);
    inscription('770 BAY ST',5.123,-.076,1.677,1.794,.162,white,.087);
    counter(5.049,6.781,3.565,.181,oak);
    for(let i=0;i<8;i++){
      const t=2.78+.291*i;
      post(t,2.66,2.633+(i%3)*.139,4.21,.013,brass,5);
      post(t,2.66,2.262+(i%3)*.139,2.641+(i%3)*.139,.037,light,6);
    }
    for(const x of [1.247,5.958]){
      rod(v(x,-.551,.181),v(x,-.551,.714),.246,black,12,.365);
      for(const s of [-1,1])rod(v(x,-.552,.667),v(x+s*.198,-.55,1.027),.191,leaf,6,.071);
    }
    shop(b,c,8,15.026,6.824);
    counter(7.443,12.027,3.171,.18,oak);
    for(let j=0;j<14;j++){
      const x=7.48+j*.348;
      B(x,3.07,.18,x+.081,3.177,1.102,brass);
      B(x,5.86,.27,x+.171,5.939,3.992,oak);
    }
    B(b,-.086,3.611,c,.11,4.368,black);
    inscription('NEO COFFEE BAR',13.55,-.107,3.768,3.961,.309,white);
    shop(c,d,5,d-1.076,14.376);
    counter(c+.68,d-2.19,2.153,.181,grey);
    B(c+.33,3.689,.264,c+2.593,4.611,1.91,zinc);
    for(const z of [.714,1.373])B(c+.467,3.621,z,c+2.452,3.761,z+.376,iron);
    B(c,-.082,3.581,d,.163,4.369,black);
    inscription('PIZZAIOLO',c+1.644,-.121,3.761,3.071,.348,white);
    shop(d,e,6,e-1.411,6.35);
    counter(d+.471,e-3,2.841,.181,marble);
    B(d,-.087,3.61,e,.108,4.371,black);
    inscription('BOAT KING',d+.941,-.11,3.771,3.328,.296,white);
    for(const x of [b,c,d,e])B(x-.082,-.049,.18,x+.081,6.471,4.367,block);
  });
}
function podiumFace(w,i){
  if(i>1&&i<7){
    if(i===4)curtain(0,w,0,roof770,7,tint,black);
    else panel(0,w,0,-.18,roof770,block);
    return;
  }
  if(i===1)shop770(w);
  else if(i===0){
    B(0,0,-.187,10.31,.316,4.371,block);
    grill(.67,6.516,.917,3.884);
    B(10.31,.04,.106,17.21,.326,4.361,iron);
    for(let k=0;k<21;k++)panel(10.31,17.21,-.042,.285+k*.183,.346+k*.183,zinc);
    shop(17.21,w-.788,21,w-5.44,3.714);
    B(w-.788,0,-.176,w,.37,4.37,block);
  }else{
    B(0,0,-.19,w,.3,4.38,block);
    grill(1.13,5.496,.41,3.927);
    grill(w-8.231,6.173,.366,3.912);
  }
  charcoalBand(w,4.332,6.132);
  charcoalBand(w,13.219,roof770);
  const start=i===0?17.154:0,end=i===1?w-2.33:w;
  if(i===7||i===8){
    const open=i===7?w-11.72:13.07;
    const l=i===7?0:open,r=i===7?open:w;
    curtain(l,r,6.114,13.241,Math.round((r-l)/1.43),tint,black);
    const courtL=i===7?open:0,courtR=i===7?w:open;
    for(const x of [courtL+.593,(courtL+courtR)/2,courtR-.59])
      post(x,.49,6.084,13.37,.338,steel,12);
    B(courtL,.223,6.139,courtR,.372,7.014,black);
    panel(courtL,courtR,.197,7.014,7.586,rail);
    return;
  }
  if(start>0)B(0,0,6.122,start,.31,13.243,block);
  if(end<w)charcoalPost(end,w,6.086,13.331);
  const n=i===1?26:22;
  curtain(start,end,6.119,13.237,n,sea,black,2.881);
  for(let j=0;j<=n;j++){
    const x=start+j*(end-start)/n;
    B(x-.041,-.163,6.053,x+.041,.094,13.308,black);
    if(j%3===1)B(x,.923,6.12,x+.441,1.37,13.311,pale);
  }
  for(const z of [6.83,9.641,10.017,12.571])B(start,-.124,z,end,.256,z+.074,black);
  B(start,.056,9.678,end,2.91,9.997,ash);
  for(const x of [start+4.018,end-5.371])B(x,1.122,6.201,x+2.867,2.174,6.873,oak);
}
function charcoalPost(a,b,z,h){
  B(a,-.084,z,b,.241,h,block);
  for(let k=z+1.66;k<h;k+=1.66)panel(a,b,-.094,k,k+.014,black);
}

// Blind boxes, reveals and furniture are inside the sealed glazed units.
function interior(a,b,z,h,shade){
  const mid=(a+b)/2;
  face(v(a,.037,z+.093),X.scale(b-a),Y.scale(1.587),ash);
  face(v(a,.037,h-.12),Y.scale(1.587),X.scale(b-a),plaster);
  if(shade){
    panel(a+.094,b-.106,.23,h-shade,h-.052,plaster);
    panel(a+.081,b-.102,.209,h-shade-.038,h-shade,steel);
  }else{
    panel(a+.41,b-.19,1.21,z+.623,z+.81,oak);
    panel(mid-.297,1.194+mid-.297,1.46,z+.88,z+1.361,steel);
    panel(a+.27,b-.32,1.11,h-.193,h-.131,light);
  }
}
function lumGlass(w,z,h,start,count,m=sea){
  curtain(0,w,z,h,count,m,seal);
  for(let j=start;j<29;j++){
    const f=14.9+j*3.028,t=f+3.028;
    if(f>=h-.34||f<z-.33)continue;
    floorline(0,w,f,grey,.313);
    panel(0,w,-.041,f+2.324,f+2.39,iron);
    for(let k=0;k<count-1;k+=2){
      const a=w*k/count,b=w*(k+2)/count;
      interior(a,b,f,t,k===2||k===8?1.017:0);
    }
  }
}
export function lumiere(){
  group('770 Bay / Lumiere, retail podium and roof garden • 142043–48');
  plate(podium770,.146,paving);
  walk(podium770,podiumFace);
  plate(podium770,4.317,block,true);
  plate(podium770,6.148,grey);
  plate(podium770,13.219,steel,true);
  plate(podium770,roof770,roof);
  // Upper return behind the round columns at the open northwest corner.
  span([1289.13,-455.11],[1289.34,-468.19],w=>curtain(0,w,6.122,13.233,9,tint));
  span([1289.34,-468.19],[1277.5,-468.41],w=>curtain(0,w,6.122,13.233,8,tint));
  for(const x of [1280.02,1283.72,1287.42]){
    B(x-1.274,-460.44,roof770,x+1.228,-456.61,15.317,stone);
    B(x-1.128,-460.29,15.314,x+1.109,-456.781,15.386,sea);
    for(const y of [-459.138,-457.78])B(x-1.131,y,15.38,x+1.111,y+.077,15.441,steel);
  }
  const terrace=102.712;
  walk(east770,(w,i)=>{
    if(i===3)return; // covered by the narrow bridge up to the terrace
    if(i===1){
      lumGlass(w,roof770,terrace,0,23,sky);
      B(3.297,-.162,roof770,5.83,.167,terrace,block);
      for(let j=0;j<29;j++){
        const z=15.16+j*3.028;
        balcony(.012,3.294,z,1.321,white,rail,3);
        balcony(5.834,w-.417,z,1.739,pale,rail,18);
        panel(5.852,w-.427,-1.69,z+.047,z+.624,white);
        B(3.33,-.19,z,5.796,-.158,z+.042,zinc);
      }
      // The north stone bookend projects past the glass balcony faces.
      B(w-.414,-1.796,roof770,w+.033,.231,111,pale);
    }else if(i===0){
      panel(0,7.147,0,terrace,111,block);
      span([7.147,0],[w,0],d=>{
        lumGlass(d,roof770,terrace,0,3);
        for(let j=0;j<29;j++)balcony(0,d,15.161+j*3.028,1.191,white,rail,3);
      });
    }else{
      panel(0,w,0,roof770,111,stone);
      for(let j=0;j<29;j++){
        const z=15.36+j*3.028;
        for(const x of [1.45,4.83,8.74]){
          const a=x+(j%3-1)*.295;
          B(a,-.089,z,a+.417,.007,z+2.197,lead);
          panel(a+.037,a+.38,-.11,z+.047,z+2.144,
            [greenGlass,skyBlue,silver][(j+Math.round(x))%3]);
        }
      }
    }
  });
  walk(hall770,(w,i)=>{
    // Exposed floor range follows each separate west setback.
    if(i===1)return;
    const base=i===0||i===5?82.4:i===4?82.4:roof770;
    if(i===0||i===4||i===5){
      lumGlass(w,base,terrace,22,i===0?14:i===4?6:11);
    }else{
      lumGlass(w,base,terrace,0,i===2?6:9);
      for(let j=i===3?23:0;j<29;j++){
        const z=15.116+j*3.028;
        balcony(.224,w-.247,z,i===2?1.394:1.428,white,rail,i===2?6:9);
      }
    }
    if(i!==2)charcoalPost(0,w,terrace,111);
    else {
      panel(0,w,0,terrace,111,zinc);
      for(let k=0;k<8;k++)panel(.494,w-.48,-.063,104.311+k*.538,104.594+k*.538,iron);
    }
    coping(w,111,white);
  });
  // Narrow longitudinal joint between the core and east bar.
  span(hall770[1],hall770[2],w=>panel(0,w,0,terrace,111,steel));
  walk(mid770,(w,i)=>{
    if(i===3||i===6)return;
    const lower=i===7||i===8?82.4:roof770;
    if(w<2)panel(0,w,0,lower,terrace,block);
    else{
      lumGlass(w,lower,terrace,0,i===0?7:3);
      if(i===0)for(let j=0;j<29;j++)balcony(.071,w-.154,15.127+j*3.028,1.215,white,rail,7);
    }
    coping(w,terrace);
  });
  walk(west770,(w,i)=>{
    if([1,2,3,4,5].includes(i))return;
    const z=i===9?52.4:roof770;
    if(w<2)panel(0,w,0,z,82.4,block);
    else{
      lumGlass(w,z,82.4,i===9?12:0,i===0?17:i===9?14:i===8?10:2);
      if(i===0||i===9||i===8)
        for(let j=i===9?13:0;j<23;j++){
          const line=15.108+j*3.028;
          if(i===0)balcony(.201,w-.236,line,1.303,white,rail,16);
          if(i===9)balcony(.267,8.65,line,1.365,white,rail,6);
          if(i===8)balcony(.211,w-.343,line,1.442,white,rail,10);
        }
    }
    coping(w,82.4,silver);
  });
  walk(last770,(w,i)=>{
    if(i===1)return;
    lumGlass(w,roof770,52.4,0,i===3?15:2);
    coping(w,52.4);
  });
  plate(last770,52.4,stone);
  plate(west770,82.4,plinth);
  plate(mid770,terrace,gravel);
  plate(hall770,111,stone);
  plate(east770,terrace,grey);
  // Open-centred canopy, trees below, paired fans immediately to its west.
  const [a,b,c,d]=east770;
  const garden=[[1309.73,-481.37],[1315.47,-481.26],[1315.04,-455.17],[1309.28,-455.27]];
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    const strip=[east770[i],east770[j],garden[j],garden[i]];
    plate(strip,111,pale); plate(strip,110.372,stone,true);
    span(east770[i],east770[j],w=>panel(0,w,0,110.35,111,pale));
    span(garden[j],garden[i],w=>panel(0,w,0,110.35,111,plinth));
  }
  for(let k=0;k<5;k++){
    const y=-481.44+6.251*k;
    post(1308.96,y,terrace,110.41,.181,steel);
    post(1317.89,y,terrace,110.41,.212,pale);
  }
  for(const y of [-473.53,-467.51,-461.65]){
    B(1310.31,y-2.256,terrace,1314.91,y+2.181,103.43,ash);
    shrub(1312.532,y,103.372,2.273);
  }
  for(const x of [1291.32,1294.55,1297.41,1300.67,1304.09,1305.71]){
    post(x,-483.533,110.97,111.59,x>1304?.344:.636,zinc);
    post(x,-483.533,111.57,111.722,x>1304?.427:.681,white);
  }
  for(const y of [-463.11,-460.02])fan(1302.21,y,111,1.197);
  B(1289.62,-471.873,111,1292.371,-470.669,111.198,grey);
  B(1291.147,-479.97,111,1292.111,-478.96,111.323,plaster);
  for(const x of [1300.431,1302.177])grilleRoof(x,-471.149,111);
}
const greenGlass=new M(0x7e9c88,.415),skyBlue=new M(0x6693a9,.455),
  plinth=new M(0xb3aca2,.0214),gravel=new M(0x706968,.0214);
function grilleRoof(x,y,h){
  B(x,y,h,x+1.14,y+1.882,h+.612,lead);
  for(let i=0;i<7;i++)B(x,y+.057+i*.253,h+.611,x+1.132,y+.172+i*.253,h+.682,silver);
}

// Residences of College Park. The original north and south massing
// polygons partition the corner bays, projecting balcony stacks and
// crowns at their termination heights. Keep one perimeter at each change
// in section. The tall ribbed corner piers run past the last railing.
const northBase=[[1356.28,-508.05],[1389.08,-507.43],[1388.6,-476.35],[1355.78,-476.96]];
const northBlue=[[1357.41,-506.77],[1387.87,-506.13],[1387.47,-477.67],[1356.99,-478.2]];
const southBase=[[1359.38,-573.98],[1388.73,-573.87],[1388.11,-539.43],[1358.82,-539.81]];
const southBlue=[[1361.82,-571.75],[1385.8,-571.21],[1385.7,-542.11],[1361.35,-542.65]];
const northCrown=[[1359.13,-503.45],[1386,-503.01],[1385.74,-480.87],[1358.8,-481.36]];
const southCrown=[[1362.11,-569.42],[1385.74,-569.01],[1385.5,-544.11],[1361.41,-544.63]];
const shell=new M(0xbebbb4,.0216), trim=new M(0xdedbd1,.0216),
  cobalt=new M(0x3a6179,.445), granite=new M(0x2d2b2b,.45),
  duskGlass=new M(0x7994a4,-7), slate=new M(0x6d7481,.41);
function cornerPiers(x,z,h,width,projection,flute=true){
  const d=width/2;
  B(x-d,-projection,z,x+d,.067,h,shell);
  B(x-d-.024,-projection-.081,z+.021,x+d+.024,-projection+.017,h-.031,trim);
  if(flute){
    for(const t of [x-.55*d,x+.55*d])panel(t-.022,t+.022,-projection-.09,z+.3,h-.33,stone);
    B(x-d-.053,-projection-.144,h-.486,x+d+.053,.078,h-.318,bone);
    B(x-d-.019,-projection-.098,h-.108,x+d+.019,.081,h+.073,pale);
  }
}
function archHead(a,b,base,rise,y,m){
  const mid=(a+b)/2;
  const at=t=>v(a+(b-a)*t,y,base+4*rise*t*(1-t));
  for(let j=0;j<9;j++){
    const p=at(j/9),q=at((j+1)/9);
    quad(p,q,v(q.x,y,base+rise+.143),v(p.x,y,base+rise+.143),m);
    quad(p,p.add(Y.scale(.175)),q.add(Y.scale(.175)),q,stone);
  }
  B(mid-.131,y-.095,base+rise-.138,mid+.131,y+.064,base+rise+.253,pale);
}
// The stepped blue-glass crown changes both plane and sash rhythm from
// the limestone-clad flats. Horizontal strips describe the actual floors
// and the large blank panels between successive levels.
function collegeRibbon(w,z,t,n,lights,cap=false){
  const s=(t-z)/n,dx=w/lights;
  curtain(0,w,z,t,lights,cap?sky:duskGlass,cap?silver:steel);
  for(let f=0;f<n;f++){
    const low=z+s*f;
    floorline(0,w,low,cap?cobalt:stone,cap?.463:.527);
    panel(0,w,-.051,low+s*.78,low+s*.78+.059,silver);
    panel(0,w,-.052,low+s-.153,low+s,cap?blue:grey);
    for(let j=0;j<lights;j+=3){
      const x=dx*j,b=Math.min(w,x+3*dx);
      if(j+3<lights)panel(b-.073,b+.073,-.064,low+.354,low+s,white);
      if(j+2<lights)interior(x,b,low,low+s,cap?0:(j===3||j===12?.88:0));
    }
  }
}
function towerSlabs(w,base,pitch,count,stack){
  for(const [a,b,depth,top] of stack){
    for(let k=0;k<count;k++){
      const z=base+.126+k*pitch;
      if(z>=top-.49)break;
      balcony(a,b,z,depth,bone,rail,Math.max(2,Math.round((b-a)/1.21)));
      panel(a+.084,b-.094,-depth+.044,z+.064,z+.262,stone);
    }
    const h=Math.min(base+count*pitch,top);
    if(b-a>1.5)B(a,-depth,h-.146,b,.024,h+.062,bone);
  }
}
function bayStack(w,legs,count,h,base=12.7){
  const p=(h-base)/count;
  collegeRibbon(w,base,h,count,24);
  for(const [start,end,thickness,limit] of legs){
    cornerPiers(start-.134,base,limit,.413,.356,false);
    cornerPiers(end+.139,base,limit,.393,.386,false);
  }
  towerSlabs(w,base,p,count,legs);
}
// North tower, 763 Bay. Four different stop lines at the corners
// (142079–82). Its inner and outer pairs of balcony stacks do not reach
// the blue shoulders. The park elevation is straight, without west decks.
function collegeNorth(){
  const base=12.7,count=36;
  const corners=[116,116.7,115.3,115.3];
  walk(northBase,(w,i)=>{
    const h=corners[i];
    if(i===0){
      bayStack(w,[[2.31,6.264,1.37,116],[10.207,13.008,1.316,82.8],
        [19.302,22.326,1.396,82.8],[26.34,30.627,1.483,116]],count,h);
      for(const x of [7.111,9.384,13.497,16.211,18.834,23.063,25.463])
        cornerPiers(x,base,x<10||x>23?h+.93:86.2,.407,.22);
    }else if(i===1){
      collegeRibbon(w,base,h,count,25);
      for(const x of [.304,3.128,6.287,9.183,12.34,15.643,18.932,22.051,25.11,28.083,w-.21]){
        const m=Math.abs(x-w/2)<4;
        cornerPiers(x,base,m?86.4:h+.644,m?.463:.589,m?.47:.273);
      }
      for(const x of [10.178,20.124])cornerPiers(x,base,82.96,.618,.781,false);
    }else if(i===2){
      bayStack(w,[[2.387,6.316,1.43,116.7],[10.027,12.267,1.421,81.5],
        [20.661,23.163,1.45,82],[26.568,30.476,1.439,115.3]],count,h);
      for(const x of [7.079,9.384,12.814,16.236,19.953,23.944,25.733])
        cornerPiers(x,base,x>11&&x<21?85.4:h+.952,.437,.244);
    }else{
      bayStack(w,[[.117,3.308,1.258,115.3],[9.24,12.011,1.42,82.1],
        [19.234,21.929,1.471,82.6],[27.811,w-.116,1.219,116]],count,h);
      for(const x of [3.864,6.742,8.813,12.745,15.57,18.398,22.481,24.534,27.117])
        cornerPiers(x,base,Math.abs(x-15.57)<3.62?86.3:h+.984,.429,.38);
    }
    for(const x of [.126,w-.141])cornerPiers(x,base,h+.991,.55,.407);
    for(const x of [3.81,6.622,w-6.693,w-3.872]){
      if(i===1)continue;
      archHead(x-1.107,x+1.107,h-2.094,.51,-.203,bone);
    }
  });
  // 142088–94. Higher glass bar through the middle reaches the crest
  // between the two barrel roofs; the other faces finish lower.
  const heights=[147.3,147,147.6,146.5];
  walk(northBlue,(w,i)=>{
    collegeRibbon(w,117.02,heights[i],10,i%2===0?20:18,true);
    const m=w/2;
    for(const x of [.321,m-4.39,m,m+4.39,w-.331]){
      const high=Math.abs(x-m)<5;
      cornerPiers(x,117.02,high?(i===2?150.1:i===0?150.9:151.42):heights[i]+.72,
        high?.563:.427,high?.496:.278,false);
    }
    if(i%2===0){
      const cap=i===0?150.9:150.1;
      panel(m-4.412,m+4.412,0,heights[i],cap,sky);
      panel(m-4.412,m+4.412,.391,heights[i],cap,cobalt);
      B(m-4.524,-.134,cap-.217,m+4.521,.491,cap+.131,bone);
    }
    B(-.342,-1.044,heights[i]-.281,w+.344,.229,heights[i]+.072,pale);
  });
  // Section vertices use Campus coordinates. Emit after leaving each
  // face's local frame to keep both ends at the original survey corners.
  for(let i=0;i<4;i++){
    collar(northBase,northBlue,i,corners[i],117.02);
    collar(northBlue,northCrown,i,heights[i],148.1);
  }
  roofPair(northCrown,148.1,154.3,3,true);
}
// Narrow vertical spandrel and sloped terrace between two measured
// outlines. The inner perimeter is left open for the next tier.
function collar(lo,hi,i,a,b){
  const j=(i+1)%4;
  const at=(p,index,z)=>v(...p[index],z);
  quad(at(lo,i,a),at(lo,j,a),at(hi,j,b),at(hi,i,b),stone);
  // Close the short radial face at changes of parapet elevation.
  span(lo[i],hi[i],w=>panel(0,w,0,a,b,bone));
}
// 761 Bay. South-facing wraparound balconies run nearly to the penthouse.
// The flanking faces and the park grid have different column spacing.
// The southwest return is the otherwise omitted 142086 municipality part.
function collegeSouth(){
  const h=[136.3,136,135.5,136],base=12.7;
  walk(southBase,(w,i)=>{
    const high=h[i];
    collegeRibbon(w,base,high,43,i%2?26:22);
    if(i===0){
      towerSlabs(w,base,(high-base)/43,43,
        [[.486,9.514,1.468,136.3],[10.542,18.841,1.536,136.3],[19.833,w-.761,1.373,136]]);
      for(const x of [.211,9.965,19.321,w-.366])cornerPiers(x,base,high+.562,.434,1.457);
    }else if(i===3){
      towerSlabs(w,base,(high-base)/43,43,[[.212,3.171,1.346,108.475],
        [10.348,13.826,1.512,100.221],[20.557,24.067,1.51,100.221],[31.148,w-.137,1.32,112.02]]);
      for(const x of [3.674,6.73,9.862,14.085,17.111,20.118,24.561,27.658,30.671])
        cornerPiers(x,base,x>11&&x<22?100.221:110.83,.496,.424);
    }else if(i===2){
      towerSlabs(w,base,(high-base)/43,43,[[1.536,4.893,1.487,99.617],
        [9.911,12.56,1.21,89.413],[17.557,20.319,1.313,89.413],[24.644,27.826,1.405,99.617]]);
      for(const x of [1.209,5.427,7.611,9.617,12.971,14.873,17.235,20.767,22.497,24.201,28.217])
        cornerPiers(x,base,x<10||x>20?109.864:89.44,.413,.345);
    }else{
      for(const x of [.109,3.201,6.364,9.535,12.736,15.796,18.694,21.681,24.72,27.905,31.01,34.05])
        cornerPiers(x,base,Math.abs(x-17.2)<4?88.414:105.36,.463,.347);
    }
    const crown=high-25.699;
    for(const x of [.312,w-.255,w/2-4.109,w/2+4.109])
      cornerPiers(x,crown,high+.863,.51,.341,false);
    B(-.317,-1.033,high-.317,w+.325,.314,high+.063,pale);
  });
  // Section vertices use Campus coordinates. Emit after leaving each
  // face's local frame to keep both ends at the original survey corners.
  for(let i=0;i<4;i++){
    collar(southBase,southBlue,i,h[i],136.72);
    collar(southBlue,southCrown,i,136.72,136.86);
  }
  roofPair(southCrown,136.86,141.8,5,false);
}

// Paired sheet-metal barrel roofs. The roof ends inherit the flared edges
// of the penthouse footprint, including the slight skew on the south tower.
function roofPair(p,z,t,rows,north){
  const at=(x,y,h)=>v(...[0,1].map(j=>
    (1-y)*(p[0][j]*(1-x)+p[1][j]*x)+y*(p[3][j]*(1-x)+p[2][j]*x)),h);
  const seam=t-2.4;
  walk(p,w=>{
    panel(0,w,0,z,seam,slate);
    panel(.79,w-.79,-.052,z+.264,seam-.32,louvre);
    for(let a=z+.381;a<seam-.324;a+=.267)
      panel(.807,w-.803,-.069,a,a+.074,steel);
  });
  for(const a of [0,.601]){
    const pick=(x,f,q=0)=>at(x,a+f*.399,seam+2.4*Math.sin(f*Math.PI)+q);
    for(let i=0;i<12;i++){
      const f=i/12,g=(i+1)/12;
      quad(pick(0,f),pick(1,f),pick(1,g),pick(0,g),i<6?grey:silver);
      for(const x of [0,1]){
        const low=r=>at(x,a+r*.399,seam-.02);
        if(x===0)quad(low(g),low(f),pick(x,f),pick(x,g),steel);
        else quad(low(f),low(g),pick(x,g),pick(x,f),steel);
      }
      const slots=a===0?[.19]:[.19,.498,.799];
      for(const x of slots){
        for(let j=0;j<rows;j++){
          const k=.136+j*.747/rows,b=Math.max(k,f),c=Math.min(k+.54/rows,g);
          if(c<=b)continue;
          quad(pick(x-.067,b,.043),pick(x+.067,b,.043),pick(x+.067,c,.043),pick(x-.067,c,.043),black);
          quad(pick(x-.055,b,.068),pick(x+.055,b,.068),pick(x+.055,c,.068),pick(x-.055,c,.068),blue);
        }
      }
      if(a===0&&i>1&&i<10){
        quad(pick(.474,f,.066),pick(.891,f,.066),pick(.891,g,.066),pick(.474,g,.066),iron);
        for(let j=0;j<24;j++){
          const x=.48+j*.017;
          quad(pick(x,f,.092),pick(x+.004,f,.092),pick(x+.004,g,.092),pick(x,g,.092),zinc);
        }
      }
    }
  }
  quad(at(0,.399,seam),at(1,.399,seam),at(1,.601,seam),at(0,.601,seam),roof);
  for(const x of (north?[.184,.338,.72]:[.26,.624])){
    const c=at(x,.5,seam);
    fan(c.x,c.y,seam,1.34);
  }
}
const nCourt=[[1354.76,-509.41],[1392.56,-508.82],[1391.92,-478.6],[1388.64,-478.7],
  [1388.41,-474.94],[1386.16,-474.98],[1386.08,-472.58],[1354.09,-473.13]];
const sCourt=[[1359.52,-583.44],[1385.52,-583.23],[1385.44,-574.42],[1393.76,-574.27],
  [1392.98,-538.7],[1355.24,-539.42],[1355.86,-571.58],[1359.11,-571.51]];
function stoneShop(a,b,door=false){
  const mid=(a+b)/2;
  curtain(a,b,.176,10.914,4,tint,steel,2.35);
  B(a,-.04,-.16,b,.331,.186,granite);
  B(a,.003,.133,b,2.351,.197,paving);
  B(a,-.108,4.479,b,2.337,4.903,granite);
  for(const z of [3.092,6.831,9.184])floorline(a,b,z,steel,.078);
  archHead(a+.146,b-.146,9.711,1.06,-.345,bone);
  for(const x of [a,b]){
    cornerPiers(x,.63,10.948,.501,.467);
    B(x-.333,-.596,-.096,x+.333,.15,1.182,granite);
    for(let z=1.73;z<9.461;z+=.72)panel(x-.26,x+.26,-.567,z,z+.029,mortar);
  }
  if(door)vestibule(mid,1.846,.186,3.097,iron,silver,0);
  else counter(a+.631,b-.661,1.217,.195,oak);
}
function trumpet(x,y,h,r){
  const p=(j,u,z)=>v(x+u*Math.cos(j*.31415926536),y+u*Math.sin(j*.31415926536),z);
  const rim=(j,u)=>p(j,u,h+.75*Math.cos(j*.31415926536));
  post(x,y,.661,h-.913,.192,steel,14);
  for(let i=0;i<20;i++){
    quad(p(i,.19,h-1.01),p(i+1,.19,h-1.01),rim(i+1,r),rim(i,r),silver);
    quad(rim(i,r),rim(i+1,r),rim(i+1,r-.08),rim(i,r-.08),white);
    quad(rim(i,r-.08),rim(i+1,r-.08),p(i+1,.151,h-.99),p(i,.151,h-.99),iron);
    rod(p(i,.198,h-1.013),rim(i,r+.014),.016,zinc,4);
  }
}
function collegeCourt(){
  for(const ring of [nCourt,sCourt]){
    const north=ring===nCourt;
    plate(ring,12.7,roof);
    walk(ring,(w,i)=>{
      B(0,-.309,10.89,w,.706,12.7,bone);
      for(const z of [10.966,11.234,12.349])B(0,-.547,z,w,.345,z+.177,trim);
      coping(w,12.7);
      if(i===(north?7:5)){
        const bays=north?8:7;
        for(let j=0;j<bays;j++)stoneShop(w*j/bays,w*(j+1)/bays,north?j===2||j===6:j===3||j===5);
      }else if(i===(north?0:4)){
        const m=north?18.262:19.334;
        stoneShop(0,4.105);
        stoneShop(4.105,8.016,true);
        curtain(8.016,w,.018,10.944,21,duskGlass,iron,3.3);
        vestibule(m,2.634,.118,3.28,steel,brass,0);
        B(m-4.176,-2.92,3.651,m+4.176,.137,4.022,granite);
        inscription(north?'763':'761',m-.626,-2.958,3.69,1.253,.296,white);
        for(const x of [m-3.917,m+3.917])post(x,-2.678,.093,3.701,.171,steel);
        for(const x of [8.032,m-4.176,m+4.176,w-.426])cornerPiers(x,0,10.974,.662,.661);
      }else if(w>10){
        const n=Math.floor(w/4.222);
        for(let j=0;j<n;j++)stoneShop(w*j/n,w*(j+1)/n,j===2);
      }else {
        B(0,0,-.144,w,.42,10.969,shell);
        if(w>2.8)grill(.426,w-.852,2.231,3.718);
      }
    });
  }
  const passage=[[1363.17,-539.27],[1384.09,-538.87],[1383.52,-508.96],[1362.68,-509.33],
    [1362.86,-519.69],[1364.21,-519.67],[1364.36,-528.3],[1363.01,-528.32]];
  plate(passage,5.38,bone,true);
  plate(passage,12.41,paving);
  walk(passage,(w,i)=>{
    if(i===0||i===2)return;
    B(0,-.084,5.368,w,.447,5.942,bone);
    curtain(0,w,5.927,11.29,Math.ceil(w/1.337),duskGlass,silver);
    B(0,-.064,11.231,w,.358,12.41,bone);
    coping(w,12.41);
    if(w<2)return;
    const n=i===1?6:2;
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      cornerPiers(x,5.42,11.663,.632,.341);
      if(i!==5&&Math.abs(j-n/2)>0){
        post(x,.686,.018,5.42,.481,stone,12);
        post(x,.686,-.07,.847,.557,granite,12);
      }
    }
  });
  B(1354.79,-539.231,.011,1391.21,-509.501,.079,paving);
  for(const y of [-514.11,-533.96]){
    post(1359.25,y,.042,.752,3.537,stone,28);
    post(1359.25,y,.747,.809,3.224,planted,28);
    trumpet(1359.42,y-.912,3.372,.683);
    trumpet(1359.76,y+.818,4.461,.907);
    span([1356.035,y+2.173],[1356.091,y-2.174],w=>{
      B(0,0,.201,w,.497,1.64,granite);
      inscription('THE RESIDENCES OF',w/2-1.635,-.016,1.253,3.27,.168,brass);
      inscription('COLLEGE PARK',w/2-1.75,-.017,.847,3.5,.336,white);
    });
  }
  for(const x of [1366.34,1381.07]){
    B(x-1.321,-536.473,12.41,x+1.31,-511.34,12.92,bone);
    B(x-1.211,-536.334,12.92,x+1.203,-511.491,12.961,planted);
    for(const y of [-534.731,-529.236,-523.917,-518.207,-513.107])shrub(x,y,12.962,1.073);
  }
}
export function bayTowers(){
  lumiere();
  group('761 and 763 Bay / Residences of College Park, carriage court');
  collegeCourt();
  group('763 Bay / Residences of College Park North');
  collegeNorth();
  group('761 Bay / Residences of College Park South');
  collegeSouth();
}
