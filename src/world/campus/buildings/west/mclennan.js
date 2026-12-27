// #186 684–798s and #17 202–246s. The upper walkway, not the
// sidewalk, is the datum of the west and south entrances.
import { M,V,B,rod,pole,quad,wall,sign,grille,steel,frame,stone,navy,chalk,block,group,
  reveal,glazing,shopPane,parapet,rail } from './details.js';
import { stair } from './stairs.js';
import { barrier } from './physics-walk.js';
import { physicsEquipment } from './burton.js';
import { huronDeck } from '../../../../simulation/campus/west.js';
import { emitter } from '../design.js';
import { graduateHuron } from '../context-south.js';
const precast=new M(0xb3ab9e,0.0214), paver=new M(0xaca79e,0.0224),
  spandrel=new M(0x4b3533,0.0215),grey=new M(0x716f6e,0.0214),
  metal=new M(0x949897,0.41), trim=new M(0x2c302d,0.319),
  curtain=new M(0x466765,0.353),iron=new M(0x242326,0.364),
  light=new M(0xffedce,1.57), dark=new M(0x3a3431,0.172);
const z=1.634;

function lobby(f,a,b,low,h,leaves,divisions,depth=2.824){
  const w=(b-a)/divisions;
  reveal(f,a,b,low,h,{frame:steel,glass:glazing(shopPane),divisions,depth,plane:-0.197,blind:false,sill:false,tint:depth>5?0x4f4235:0x514a42});
  f.ledge(a,b,low+2.172,low+2.296,-0.253,-0.025,metal);
  for(let j=0;j<=divisions;j++){
    const x=a+j*w;
    f.ledge(x-0.048,x+0.048,low,h,-0.261,-0.04,metal);
    if(!leaves.includes(j))continue;
    for(const y of [low+0.037,low+0.863,low+2.037])
      f.ledge(x+0.025,x+w-0.026,y,y+0.12,-0.214,-0.039,steel);
    const u=x+w*(j%2?0.811:0.192);
    rod(f.at(u,low+0.671,0.044),f.at(u,low+1.336,0.044),0.026,trim);
    for(const y of [low+0.721,low+1.308])rod(f.at(u,y,-0.128),f.at(u,y,0.051),0.021,metal);
  }
  f.ledge(a,b,low-0.144,low+0.017,-0.324,0.162,metal);
}

function huronFace(f){
  // Silver-framed ribbon windows sit above dark brick spandrels.
  const w=f.width,pitch=w/9;
  for(let k=0;k<9;k++){
    const x=k*pitch,r=x+pitch,l=x+0.222,b=r-0.219;
    for(let j=0;j<3;j++){
      const g=j*4.343,t=g+4.343,h=t-0.537,a=h-1.454;
      f.ledge(x,r,g-0.042,j===0?g+0.821:g+0.931,-0.116,0.322,precast);
      if(!j){
        reveal(f,l,b,g+0.814,a,{frame:trim,divisions:5,transom:0.519,depth:1.79});
      }else f.ledge(l,b,g+0.886,a,-0.162,0.209,spandrel);
      reveal(f,l,b,a,h,{frame:metal,depth:2.087,plane:-0.083,divisions:5,transom:0.53});
      f.ledge(l,b,a-0.074,a+0.029,-0.108,0.272,steel);
      f.ledge(x,r,h-0.034,t+0.054,-0.121,0.347,precast);
      for(let t=1;t<5;t++){
        const u=l+(b-l)*t/5;
        f.ledge(u-0.025,u+0.025,a,h,-0.078,0.033,metal);
      }
    }
  }
  for(let k=0;k<=9;k++){
    const x=k*pitch;
    f.ledge(x-0.224,x+0.224,-0.079,13.218,-0.304,0.534,precast);
    for(let j=1;j<=3;j++)f.panel(x-0.211,x+0.211,j*4.342,j*4.342+0.023,0.537,grey);
  }
  parapet(f,13.04,precast,0.411);
}

export function physicsWall(f,id,i,lo,h,seed){
  const w=f.width;
  if(id===138754){
    graduateHuron(f,lo,h,seed);
  }else if(id===138756){
    f.panel(0,w,lo-0.093,h,0,precast);
    if(w>4.21){
      f.ledge(0.084,w-0.084,56.189,57.267,-0.064,0.079,trim);
      grille(f,0.291,w-0.288,57.619,58.896,0.083,metal);
    }
    parapet(f,h,grey);
  }else if(id===138753){
    // The north, east and short southeast faces belong to trail-science.
    if(i===7)huronFace(f);
    else if(i===6)huronReturn(f);
    else if(i>2){
      f.panel(0,w,lo-0.041,h,0,spandrel);
      for(let j=0;j<=3;j++)f.ledge(0,w,4.33*j-0.321,4.33*j+0.198,-0.06,0.167,precast);
    }
  }else if(id===138748){
    f.panel(0,w,13.01,h,0,grey);
    for(let x=0.042;x<w-0.038;x+=1.297)f.ledge(x,x+0.049,13.013,h,-0.011,0.058,metal);
    parapet(f,h,metal);
  }else if(id===138751){
    const bottom=i===4||i===6?9.342:lo;
    f.panel(0,w,bottom-0.037,h,0,spandrel);
    if(w>2&&i!==0){
      f.ledge(0,w,10.77,13.358,-0.061,0.15,curtain);
      for(let x=0.053;x<w-0.038;x+=0.801)f.ledge(x,x+0.029,10.751,13.457,0.143,0.208,trim);
    }
    parapet(f,h,metal);
  }else if(id===138747){
    f.panel(0,w,lo-0.057,h,0,spandrel);
  }else{
    // The southern walls on 138749 and 138755 have identical endpoints.
    // Draw once from the lightwell. Leave the east stair and drum open.
    const edge=id===138755?i-2:i;
    if(id!==138750&&edge>=4&&edge<=25)return;
    if(id===138755&&i===0)return;
    if(f.n.x < -0.988&&f.o.x<358.12&&f.o.y>-138.03)return;
    const tunnel=Math.max(f.o.y,f.at(w,0).y)>-137&&Math.min(f.o.y,f.at(w,0).y)<-125;
    const a=Math.max(lo-0.039,tunnel?3.711:-0.059);
    f.panel(0,w,a,h,0,spandrel);
    if(h>10.8)parapet(f,h,metal);
  }
}

function huronReturn(f){
  // Three bays turn the south corner. Only the middle one has a
  // double doorway opening onto the elevated landing.
  const w=f.width;
  for(let k=0;k<3;k++){
    const l=w*k/3,r=l+w/3,a=l+0.236,b=r-0.221;
    for(let j=0;j<3;j++){
      let g=j*4.343,t=g+4.343;
      if(!j && k===1){
        f.ledge(a,b,-0.025,1.187,-0.168,0.184,grey);
        lobby(f,a,b,1.187,3.983,[2,3],6);
      }else{
        f.ledge(a,b,g-0.04,g+0.918,-0.107,0.327,precast);
        f.ledge(a,b,g+0.911,g+2.526,-0.186,0.219,spandrel);
        reveal(f,a,b,g+2.526,t-0.367,{frame:metal,depth:1.794,divisions:6,transom:0.517});
      }
      f.ledge(l,r,t-0.368,t+0.025,-0.117,0.313,precast);
    }
    f.ledge(l-0.241,l+0.241,-0.031,13.361,-0.304,0.484,precast);
  }
  parapet(f,13.04,precast);
}
function westEntry(){
  // Physical Laboratories west threshold (OSM 1432352439). The
  // recessed hall extends into the upper-level connection to the drum.
  const f=wall(365.043,-135.372,365.043,-126.318);
  lobby(f,0.328,8.743,0.17,3.529,[2,3,4,5],8,5.236);
  for(const u of [0,8.714])f.ledge(u,u+0.363,0.136,3.671,-0.302,0.288,stone);
  block(365.029,-135.51,365.256,-126.324);
  B(357.917,-135.519,0.09,365.148,-126.371,0.172,paver);
  B(357.856,-137.563,0.097,358.443,-135.219,3.799,spandrel);
  B(357.937,-126.151,0.101,358.295,-124.374,3.801,spandrel);
  for(const y of [-135.253,-126.362]){
    B(357.875,y-0.172,0.013,358.211,y+0.171,10.907,precast);
    B(357.875,y-0.184,3.498,365.211,y+0.172,3.921,precast);
  }
  // The upper glass runs back from the west plane at x=358.
  const top=wall(357.961,-137.618,358.042,-124.397);
  for(let k=0;k<3;k++){
    const p=top.width/3,x=p*k;
    top.ledge(x-0.186,x+0.186,3.438,10.904,-0.322,0.465,precast);
    top.ledge(x,x+p,3.529,4.038,-0.264,0.087,precast);
    top.ledge(x,x+p,9.989,10.925,-0.257,0.117,precast);
    reveal(top,x+0.169,x+p-0.172,4.028,10.009,{depth:2.182,divisions:3,transom:0.471,frame:steel});
    for(const h of [5.145,8.738])top.ledge(x+0.178,x+p-0.178,h,h+0.074,-0.166,0.034,steel);
  }
  for(const y of [-133.599,-127.953]){
    B(361.74,y-0.461,3.381,362.136,y+0.454,3.573,light);
    emitter(new V(361.926,y,3.29),6.204,5.74,0xffedcf,2);
  }
}

function lightwell(){
  const front=wall(365.58,-156.92,357.99,-156.89),w=front.width;
  front.ledge(0,w,-0.061,z,-0.293,0.033,grey);
  front.ledge(0,w,5.112,5.718,-0.31,0.166,stone);
  front.ledge(0,w,8.459,10.893,-0.269,0.164,precast);
  grille(front,0.219,w-0.204,8.876,10.567,0.206,trim,0.105);
  for(const x of [0,w-0.476])front.ledge(x,x+0.477,z,8.479,-0.466,0.271,precast);
  lobby(front,0.472,w-0.473,z,5.129,[1,2,4,5],7,3.663);
  reveal(front,0.469,w-0.468,5.715,8.46,{frame:metal,divisions:6,transom:0.607,depth:2.873});
  front.ledge(0,w,5.083,5.434,-0.043,1.177,precast);
  for(const x of [1.63,5.95]){
    front.ledge(x-0.431,x+0.431,5.035,5.102,0.221,0.774,light);
    emitter(front.at(x,4.933,0.649),6,4.9,0xffedd4,2);
  }
  block(357.958,-156.976,365.681,-156.533);
  const court=wall(365.521,-178.006,365.58,-156.919),step=court.width/4;
  court.ledge(0,court.width,-0.083,z,-0.126,0.147,grey);
  for(let j=0;j<4;j++){
    const a=j*step,b=a+step,l=a+0.246,r=b-0.246;
    court.ledge(a-0.247,a+0.247,z-0.037,10.923,-0.149,0.448,precast);
    if(j===1){
      lobby(court,l,r,z,4.96,[0,1],4);
      block(365.496,-172.74,365.875,-167.449);
    }else{
      court.ledge(l,r,z,2.493,-0.16,0.143,precast);
      reveal(court,l,r,2.489,4.964,{frame:metal,divisions:4,depth:1.916,transom:0.61});
    }
    court.ledge(l,r,4.958,6.111,-0.147,0.244,stone);
    reveal(court,l,r,6.102,8.349,{frame:metal,divisions:4,depth:1.919,transom:0.468});
    court.ledge(l,r,8.343,10.891,-0.187,0.217,precast);
    for(let k=1;k<=4;k++){
      const x=l+(r-l)*k/5;
      court.panel(x,x+0.026,8.353,10.887,0.227,grey);
    }
  }
  court.ledge(court.width-0.263,court.width+0.036,z,10.921,-0.243,0.416,stone);
  block(365.423,-177.976,365.672,-156.86);
}

function southReturn(){
  // Deep brown blind wall cantilevered over the yellow supply line.
  B(367.123,-178.862,1.163,384.197,-178.434,10.895,spandrel);
  B(367.133,-178.91,1.097,384.07,-178.382,1.894,grey);
  B(367.091,-178.951,10.749,384.081,-178.373,10.962,metal);
  B(367.132,-177.739,-0.036,384.076,-176.653,1.152,dark);
  B(365.484,-178.129,0.014,367.19,-177.249,10.822,precast);
  B(367.147,-178.875,0.114,367.661,-177.77,10.896,spandrel);
  B(367.106,-178.821,0.144,384.208,-175.11,0.204,dark);
  const yellow=new M(0xd5aa31,0.284);
  const pipe=(x,y,h)=>new V(x,y,h);
  const line=[pipe(383.986,-178.334,0.659),pipe(381.472,-178.334,0.659),
    pipe(381.325,-178.332,0.52),pipe(381.325,-178.324,0.31),
    pipe(381.164,-178.324,0.186),pipe(380.546,-178.327,0.186),
    pipe(380.408,-178.327,0.378),pipe(380.408,-177.634,0.38)];
  for(let j=1;j<line.length;j++)rod(line[j-1],line[j],0.068,yellow,9);
  for(const x of [379.735,380.243]){
    pole(x,-178.919,0.092,1.273,0.067,yellow);
    pole(x,-178.919,1.211,1.343,0.077,trim);
    rod(new V(x,-178.43,0.493),new V(x,-177.444,0.493),0.096,metal,10);
  }
  const face=wall(384.11,-178.972,367.305,-178.972);
  face.ledge(0.368,1.119,1.327,1.657,0.019,0.052,new M(0x8c2423,0.0219));
  sign(face,'FIRE DEPARTMENT',0.747,1.518,0.661,0.069,0.071,chalk);
  sign(face,'CONNECTION',0.752,1.381,0.562,0.062,0.071,chalk);
  grille(face,15.436,16.477,0.266,0.957,-0.203,metal);
  for(const x of [387.979,387.681]){
    const y=x>387.91?-158.54:-159.91;
    pole(387.957,y,0.143,10.914,0.081,metal);
    for(let j=0;j<5;j++)pole(387.957,y,0.342+j*2.276,0.414+j*2.276,0.102,trim);
  }
  B(383.614,-180.881,0.057,387.818,-179.119,0.469,precast);
  B(383.737,-180.744,0.454,387.685,-179.242,0.476,dark);
  block(383.633,-180.878,387.786,-179.178);
  block(367.111,-178.792,384.249,-177.293);
  // Vertical two-storey aluminum window with a precast outer frame.
  const f=wall(387.852,-179.141,384.005,-179.133);
  for(const x of [0,3.399])f.ledge(x,x+0.451,-0.074,10.94,-0.794,0.201,precast);
  for(const [a,b] of [[-0.053,1.397],[4.72,5.826],[9.078,10.904]])f.ledge(0,3.841,a,b,-0.719,0.085,precast);
  for(const [a,b] of [[1.389,4.729],[5.816,9.088]]){
    reveal(f,0.445,3.407,a,b,{frame:metal,divisions:2,depth:2.039,transom:0.615});
    for(const t of [0.337,0.632])f.ledge(0.43,3.421,a+(b-a)*t,a+(b-a)*t+0.047,-0.14,0.091,steel);
  }
  f.ledge(-0.031,3.89,10.887,10.994,-0.895,0.238,steel);
  block(383.969,-179.142,387.856,-178.814);
}

function landing(){
  const apron=(x,y,u,v,g=z)=>{
    B(x,y,0.608,u,v,g-0.124,precast);
    B(x,y,g-0.128,u,v,g,paver);
  };
  const high=huronDeck(-130);
  apron(329.958,-177.34,365.566,-163.969);
  apron(357.953,-163.969,365.557,-156.889);
  apron(329.958,-138.019,354.842,-124.425,high);
  apron(329.958,-124.425,338.744,-68.068,high);
  const a=new V(329.958,-163.969,z),b=new V(329.958,-138.019,high),u=new V(2.332,0,0);
  quad(a,a.add(u),b.add(u),b,paver);
  quad(b,a,new V(a.x,a.y,0.613),new V(b.x,b.y,0.613),precast);
  for(const [y,t,x] of [[-177.34,-163.969,332.235],[-163.969,-138.019,332.235],
    [-138.019,-134.376,332.235],[-126.556,-68.063,338.315]]){
    B(330.76,y,-0.031,x,t,0.671,dark);
    for(let v=y+0.7;v<t;v+=1.37)B(330.453,v,0.041,330.777,v+0.095,0.679,grey);
    if(t<=-163.95 || y>=-138.03)barrier(329.986,y,329.986,t,huronDeck(y),huronDeck(t));
    else block(329.916,y,330.026,t);
  }
  B(329.964,-134.377,0.017,354.82,-126.554,0.675,precast);
  B(329.979,-176.493,0.031,365.482,-164.007,0.86,grey);
  const basement=wall(357.82,-177.45,330.134,-177.45);
  for(let i=0;i<12;i++){
    const step=basement.width/12,u=step*i;
    basement.ledge(u,u+0.082,0.131,0.951,-0.47,0.112,precast);
    reveal(basement,u+0.086,u+step,0.138,0.794,{frame:trim,plane:-0.119,depth:0.751,divisions:2,blind:false});
  }
  B(330.134,-177.477,0.776,357.82,-177.269,1.146,grey);
  for(const [x,u] of [[329.976,357.824],[364.084,365.717]])barrier(x,-177.301,u,-177.301,z,z);
  barrier(329.986,-68.112,338.617,-68.112,high,high);
  stair(9);stair(10);
  for(const [a,b,c,d,top] of [[360.96,-179.022,360.96,-182.266,z],[328.949,-131.794,326.657,-131.794,high],[328.949,-129.138,326.657,-129.138,high]]){
    const f=wall(a,b,c,d);
    rail(f,0,f.width,top,0.167,0,iron,6);
    if(top===high){
      for(let k=1;k<16;k++){
        const t=k/16,g=top+(0.167-top)*t;
        rod(f.at(f.width*t,g+0.095),f.at(f.width*t,g+0.95),0.018,iron,4);
      }
    }
    block(Math.min(a,c)-0.037,Math.min(b,d)-0.037,Math.max(a,c)+0.037,Math.max(b,d)+0.037);
  }
  const f=wall(329.71,-125.431,329.71,-123.859);
  f.ledge(0,1.572,0.368,2.565,-0.186,0.112,navy);
  for(const [title,left,h,w,r] of [['255',1.437,2.11,0.461,0.235],['HURON STREET',1.437,1.864,1.041,0.108],
    ['MCLENNAN PHYSICAL',1.437,1.255,1.291,0.121],['LABORATORIES',1.437,1.038,1.054,0.122],
    ['BURTON TOWER',1.437,0.824,0.823,0.085]])sign(f,title,left-w/2,h,w,r,0.137,chalk);
  const wheel=t=>f.at(1.281+Math.cos(t)*0.084,0.542+Math.sin(t)*0.084,0.146);
  for(let k=1;k<=11;k++)rod(wheel(k*Math.PI/6),wheel((k+1)*Math.PI/6),0.014,chalk,5);
  rod(f.at(1.31,0.726,0.15),f.at(1.31,0.726,0.171),0.044,chalk,10);
  rod(f.at(1.304,0.672,0.154),f.at(1.281,0.564,0.154),0.017,chalk,5);
  rod(f.at(1.291,0.571,0.154),f.at(1.165,0.571,0.154),0.019,chalk,5);
  rod(f.at(1.162,0.568,0.154),f.at(1.127,0.48,0.154),0.015,chalk,5);
  f.ledge(0.654,1.031,0.552,0.593,0.115,0.153,chalk);
  for(const sz of [-1,1])rod(f.at(1.038,0.572,0.149),f.at(0.934,0.572+sz*0.085,0.149),0.024,chalk,5);
  for(const y of [-125.28,-124.01])pole(329.685,y,0.131,0.412,0.044,iron);
  block(329.578,-125.425,329.885,-123.852);
}

function breezeway(){
  // Seven transverse frames under the louvred bridge. Drop the
  // western plaza to the level threshold of the east-west passage.
  for(let k=0;k<6;k++){
    const a=354.814+k*0.534;
    B(a,-137.481,0.061,a+0.535,-124.416,1.187-(k+1)*0.17,paver);
  }
  for(const y of [-135.171,-126.624]){
    rail(wall(354.787,y,357.998,y),0,3.211,1.187,0.167,0,trim,5);
    block(354.762,y-0.044,358.006,y+0.044);
  }
  B(332.184,-137.51,6.953,357.992,-128.698,7.318,grey);
  for(let k=0;k<=6;k++){
    const x=332.17+4.292*k;
    B(x-0.09,-137.524,7.312,x+0.091,-128.681,7.917,metal);
    if(!(k%2))B(x-0.162,-129.272,1.17,x+0.162,-128.902,7.184,precast);
  }
  for(let k=0;k<20;k++){
    const y=-137.352+k*0.433;
    B(332.156,y,7.392,358.038,y+0.264,7.736,trim);
  }
  for(const y of [-136.821,-129.121])B(332.14,y,7.13,358.036,y+0.174,7.982,metal);
}

export function physicsSite(){
  group('McLennan / Ursula Franklin entrance and service return');
  lightwell();
  southReturn();
  group('McLennan / Huron Street terrace and stair');
  landing();
  breezeway();
  westEntry();
  physicsEquipment();
}
