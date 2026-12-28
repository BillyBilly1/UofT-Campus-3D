// 673 Spadina at Sussex. Film 163, 1500.9, 1509.3, 1514.83 and
// 1518.0. West-front and north-side awnings turn at the white corner.
// The painted sash heads and beveled sill pendants remain on both faces.
import {B,V,M,X,Y,Z,group,turn,quad,face,line,stroke,arch,emitter} from '../../robarts/sussex-detail.js';
import {cut,entry,sign,iron,brass,ivory,zinc,downlight,intake} from '../../robarts/huron-detail.js';
import {faceBrick} from '../../../../../engine/materials/masonry.js';
import {houseWall as wall,drip,wedge,sheet,vent,pipe,tar,oak,meter} from './fabric.js';
import {drive} from './washington-lane.js';
import {birdcage} from './spadina-671.js';
import {kitchenWing} from './spadina-673a.js';

const brick=new M(0x884237,faceBrick),red=new M(0x923e30,faceBrick);
const paint=new M(0xdad7cf,0.166),warm=new M(0xc9bfab,0.0212),stone=new M(0xe4dbc7,0.0212);
const trim=new M(0xe9e6da,0.173),basalt=new M(0x29292c,0.0218),frame=new M(0x2d2724,0.271);
const glass=new M(0x819399,-8.365),pearl=new M(0xbfc2bc,0.174),shadow=new M(0x494a49,0.272);
const cloth=new M(0xa51e29,0.132),crease=new M(0x671620,0.166),fold=new M(0x811928,0.17);
const paper=new M(0xe3dac6,0.143),black=new M(0x232020,0.155),amber=new M(0xffd9a3,1.121);
const canvas=new M(0xbd2735,0.118),bench=new M(0x6b3a31,0.0218),table=new M(0x9c7652,0.0218);
const plaster=new M(0xb69879,0.0214),gold=new M(0xbf883b,0.161),green=new M(0x6a7c40,0.0217);
const mortar=new M(0x7a483d,0.0215),flashing=new M(0x45464a,0.344);
const w=7.167,d=10.454,crown=8.342;
function hood(a,b,y,z,drop,reach,side=false){
  const p=new V(a,y-0.026,z+0.347),dx=X.scale(b-a),fall=new V(0,-reach,-0.347);
  const bottom=p.add(fall),cross=Z.scale(-drop),t=bottom.add(cross);
  face(p,fall,dx,fold);
  face(p,dx,fall,crease);
  face(t,dx,Z.scale(drop),cloth);
  face(bottom,dx,cross,crease);
  for(const [x,k] of [[a,-1],[b,1]]){
    const q=new V(x,y-0.026,z+0.347),s=q.add(fall),r=s.add(cross);
    const h=new V(x,y-0.027,z-drop);
    if(k>0){quad(r,h,q,s,cloth);}
    else {quad(h,r,s,q,cloth);}
    line(x,y-0.056,z+0.279,x,y-reach,z-0.045,0.021,iron,5);
    line(x,y-0.072,z-drop+0.019,x,y-reach,z-drop+0.019,0.019,frame,5);
  }
  const edge=y-reach-0.028;
  B(a-0.014,edge-0.009,z-drop-0.029,b+0.017,edge+0.029,z-drop+0.025,fold);
  B(a-0.011,edge-0.011,z-0.021,b+0.014,edge+0.016,z+0.012,canvas);
  for(const x of [a+0.057,b-0.051])
    B(x-0.014,edge-0.006,z-drop+0.017,x+0.014,edge+0.009,z-0.006,fold);
  const x=(a+b)/2;
  if(side){
    sign('BHOJ',x,edge-0.024,z-0.286,(b-a)*0.617,0.185,trim);
    sign('INDIAN CUISINE',x,edge-0.024,z-drop+0.078,(b-a)*0.886,0.101,trim);
  }else{
    sign('BHOJ INDIAN CUISINE',x,edge-0.023,z-0.303,b-a-0.261,0.243,trim);
    sign('DINE IN    TAKE OUT    CATERING',x,edge-0.023,z-0.526,b-a-0.456,0.121,paper);
    sign('416 961 8351',x,edge-0.023,z-drop+0.078,1.425,0.129,trim);
  }
}
function upperLight(x,blind){
  return cut(x,0.958,4.217,6.376,{rise:0.113,trim:paint,sill:stone,depth:0.203,bar:0.068,
    split:4.819,drape:blind,room:1.925,use:'residential',arch:warm});
}
function keyAndLugs(x){
  const a=x-0.477,b=x+0.477;
  for(const u of [a+0.019,b-0.019]){
    B(u-0.036,-0.032,4.203,u+0.04,0.139,6.421,warm);
    B(u-0.077,-0.109,3.923,u+0.082,0.012,4.149,warm);
    B(u-0.098,-0.123,4.023,u+0.096,0.004,4.121,stone);
  }
  B(a-0.099,-0.151,4.089,b+0.108,0.115,4.213,stone);
  for(const u of [a-0.123,b+0.123]){
    B(u-0.137,-0.085,6.135,u+0.135,0.017,6.463,stone);
    B(u-0.143,-0.102,6.409,u+0.148,0.028,6.48,warm);
  }
  arch(x,-0.094,6.381,0.483,0.116,0.121,0.107,stone,false,14,warm);
  wedge(x,-0.123,6.543,0.081,0.117,0.434,stone,0.152);
  wedge(x,-0.129,6.969,0.119,0.051,0.078,stone,0.156);
  B(x-0.018,0.139,4.216,x+0.019,0.214,4.824,trim);
  B(a+0.044,0.156,6.061,b-0.039,0.226,6.113,trim);
}
function parapet(len){
  B(0,-0.018,7.516,len,0.276,crown,basalt);
  for(const h of [7.533,7.867,8.184])
    drip(0,len,-0.013,h,0.042,0.029,flashing);
  for(let i=1;i<6;i++){
    const x=i*len/6;
    B(x-0.013,-0.057,7.569,x+0.013,0.027,crown,shadow);
  }
  B(-0.048,-0.103,crown-0.077,len+0.039,0.34,crown+0.063,flashing);
}
const spice=new M(0x873e28,0.178),saffron=new M(0xbe6531,0.171),lime=new M(0xa8b889,0.163);
function dish(x,y,z,i){
  const circle=(a,b,r,m,d)=>line(x+a,y-d,z+b,x+a,y-d-0.007,z+b,r,m,r>0.08?12:7);
  circle(0,0,0.138,black,0.002);
  circle(0,0,0.113,[spice,green,saffron,plaster,paper,gold][i],0.011);
  // Distinct serving arrangements. The printed item names are illegible
  // at this distance and no unsupported menu prices are transcribed.
  if(i===0){
    for(const [a,b] of [[-0.051,-0.023],[0.037,-0.041],[0.015,0.056]])circle(a,b,0.033,saffron,0.022);
    circle(-0.022,0.02,0.021,lime,0.031);
  }else if(i===1){
    for(const a of [-0.073,-0.014,0.052])B(x+a,y-0.031,z-0.023,x+a+0.034,y-0.014,z+0.027,paper);
    circle(0.022,0.061,0.021,gold,0.028);
  }else if(i===2){
    for(const a of [-0.049,0,0.049]){
      stroke(x+a-0.037,y-0.027,z+0.061,x+a+0.026,z-0.057,0.028,spice);
      circle(a-0.012,-0.047,0.018,green,0.032);
    }
  }else if(i===3){
    circle(0,0,0.078,spice,0.022);
    circle(0.013,-0.005,0.074,green,0.031);
    circle(-0.039,0.034,0.027,saffron,0.042);
  }else if(i===4){
    for(const [a,b] of [[-0.041,-0.037],[0.048,-0.023],[0.001,0.046]])circle(a,b,0.047,spice,0.024);
    circle(0.016,0,0.018,lime,0.033);
  }else{
    for(const b of [-0.041,0.019])for(const a of [-0.061,0,0.061])circle(a,b,0.023,green,0.019);
    circle(-0.021,0.051,0.028,paper,0.032);
  }
}
function placard(x,z,w,h,menu){
  const y=0.125,a=x-w*0.5;
  B(a,y,z,a+w,y+0.011,z+h,paper);
  sign('BHOJ',x,y-0.012,z+h-0.117,w*0.557,0.061,cloth);
  for(const v of [z+0.067,z+h-0.139])B(a+0.024,y-0.013,v,a+w-0.027,y+0.011,v+0.017,fold);
  if(menu!==false){
    for(const j of [0,1]){
      const u=z+0.231+j*0.362;
      dish(x,y-0.009,u,menu*2+j);
      for(let i=0;i<2;i++)B(a+0.052,y-0.019,u-0.169-i*0.031,a+w-(i?0.119:0.052),y+0.003,u-0.152-i*0.031,shadow);
    }
  }else for(let i=0;i<7;i++)
    B(a+0.051,y-0.016,z+0.168+i*0.048,a+w-(i===4?0.167:0.057),y+0.004,z+0.183+i*0.048,shadow);
}
function diningRoom(){
  // The west and north windows look into one continuous corner room.
  B(0.042,0.04,0.052,5.857,5.783,0.219,table);
  B(0.017,0.033,3.279,5.914,5.761,3.416,plaster);
  B(0.065,5.589,0.185,5.927,5.821,3.339,plaster);
  B(5.805,0.029,0.121,5.963,5.617,3.414,plaster);
  B(0.056,3.766,0.172,0.273,5.692,3.417,plaster);
  for(const y of [1.247,3.186,4.736]){
    B(4.691,y-0.472,0.203,5.698,y+0.473,0.694,bench);
    B(5.577,y-0.493,0.631,5.773,y+0.487,1.216,bench);
    B(3.967,y-0.407,0.932,4.838,y+0.409,0.984,table);
    line(4.412,y,0.206,4.412,y,0.931,0.062,frame,6);
    for(const k of [-0.26,0.26])line(4.352,y+k,0.976,4.352,y+k,1.013,0.137,paper,10);
    line(4.392,y,2.493,4.392,y,3.296,0.014,frame,5);
    line(4.392,y,2.283,4.392,y,2.538,0.229,brass,10,0.056);
    line(4.392,y,2.254,4.392,y,2.298,0.177,amber,10);
  }
  emitter(new V(4.491,2.104,2.211),3.62,2.864,0xffd2a2);
  B(1.534,4.531,0.224,3.253,5.341,1.273,bench);
  B(1.469,4.453,1.217,3.32,5.423,1.302,oak);
  B(1.734,4.661,1.293,2.177,4.907,1.479,frame);
  B(2.388,5.536,1.787,4.542,5.601,2.767,fold);
  sign('BHOJ',3.457,5.508,2.099,1.183,0.354,paper);
  for(const [x,y] of [[0.742,2.291],[2.63,1.194]])downlight(x,y,3.277,2.287,1.267);
}
function west(){
  const door=entry(1.079,0.968,0.219,2.379,{trim:frame,depth:0.239,split:0,backed:false,tint:glass});
  const transom=cut(1.079,1.163,2.514,3.074,{trim:paint,depth:0.162,split:0,backed:false});
  const menu=cut(2.903,1.716,0.636,3.121,{trim:trim,sill:false,depth:0.181,split:2.533,backed:false,tint:glass});
  const bay=cut(4.818,1.629,0.632,3.134,{trim:trim,sill:false,depth:0.179,split:2.392,backed:false,tint:glass});
  const side=entry(6.449,0.952,0.202,2.832,{trim:paint,depth:0.194,wood:false,split:2.197});
  const row=[upperLight(1.31,'parted'),upperLight(3.462,'slat'),upperLight(5.853,'curtain')];
  wall(0,w,0.089,3.659,paint,[door,transom,menu,bay,side],6731);
  wall(0,w,3.659,7.616,brick,row,6732);
  for(const f of row)keyAndLugs(f.x);
  parapet(w);
  for(const [a,b] of [[0,0.498],[1.655,5.881],[6.988,w]])B(a,-0.061,0.101,b,0.147,0.622,basalt);
  for(const x of [0.192,1.852,3.866,5.803,7.076]){
    B(x-0.077,-0.049,0.605,x+0.071,0.177,3.49,paint);
    B(x-0.086,-0.087,3.376,x+0.088,0.117,3.52,ivory);
  }
  for(const [a,b] of [[0.491,1.674],[5.882,7.003]]){
    B(a-0.139,-0.461,0.071,b+0.139,0.081,a<1?0.219:0.202,warm);
    B(a-0.067,-0.104,2.923,b+0.067,0.086,3.061,warm);
  }
  B(0.539,-0.097,2.361,1.614,0.142,2.492,ivory);
  B(0.553,0.105,2.523,1.608,0.153,3.043,paper);
  sign('BHOJ',1.079,0.091,2.632,0.839,0.269,cloth);
  placard(1.06,1.053,0.541,0.753,false);
  for(const [i,x] of [2.36,2.901,3.443].entries())placard(x,1.478,0.524,0.921,i);
  B(2.082,0.203,0.742,3.7,0.217,1.483,pearl);
  B(4.056,0.212,0.714,5.561,0.235,1.453,pearl);
  B(4.017,0.119,1.457,5.616,0.179,1.526,paint);
  // Narrow black hanging board in the partially screened second pane.
  B(4.902,0.212,1.662,5.281,0.254,2.164,black);
  for(const x of [4.916,5.271])line(x,0.219,2.118,5.108,0.223,2.369,0.009,iron,4);
  B(5.987,0.132,0.326,6.912,0.186,2.176,paint);
  B(6.239,0.067,1.282,6.653,0.149,1.428,black);
  B(6.226,0.054,1.416,6.669,0.128,1.454,frame);
  drip(-0.037,w+0.018,0,3.594,0.089,0.083,warm);
  hood(-0.113,3.865,0,3.443,0.758,1.022);
  // The sign turns on a short diagonal face, leaving the main name
  // legible from the southbound platform without stretching its letters.
  const a=new V(-0.113,-1.048,2.685),b=new V(-0.965,-0.137,2.684);
  const c=new V(-0.026,-0.026,3.789),f=Z.scale(0.758);
  face(b,a.sub(b),f,cloth);
  quad(b.add(f),a.add(f),c,c,fold);
  line(a.x,a.y,a.z,b.x,b.y,b.z,0.027,crease,6);
  line(a.x,a.y,3.443,b.x,b.y,3.443,0.021,canvas,6);
  downlight(1.073,-0.464,3.391,3.378,2.834);
  B(3.778,-0.092,2.338,3.93,0.06,2.61,shadow);
  B(3.796,-0.096,2.392,3.915,-0.092,2.563,brass);
}
function north(){
  turn(0,d,3,()=>{
    const back=entry(2.293,1.156,0.214,2.611,{trim:frame,count:1,depth:0.224,split:2.249});
    const side=cut(4.841,1.049,0.673,2.617,{trim:trim,split:1.534,count:1,drape:'reed'});
    const open=cut(7.816,1.497,0.568,3.014,{trim:paint,split:1.598,count:2,backed:false,tint:glass});
    const corner=cut(9.55,1.249,0.569,3.008,{trim:paint,split:1.599,count:2,backed:false,tint:glass});
    wall(0,6.679,0.079,3.639,red,[back,side],6736);
    wall(6.679,d,0.083,3.639,paint,[open,corner],6737);
    const top=[upperLight(1.718,'closed'),upperLight(4.197,'parted')];
    wall(0,d,3.639,7.637,brick,top,6738);
    for(const f of top)keyAndLugs(f.x);
    parapet(d);
    B(0,-0.089,0.09,1.644,0.04,0.531,basalt);
    B(2.91,-0.096,0.09,d,0.044,0.548,basalt);
    B(1.415,-0.494,0.058,3.112,0.134,0.214,warm);
    B(3.977,-0.095,0.09,4.17,0.137,3.379,paint);
    B(5.584,-0.162,1.564,5.784,0.072,2.783,shadow);
    B(6.679,-0.091,0.506,6.936,0.119,3.616,trim);
    B(8.616,-0.1,0.54,8.823,0.114,3.572,paint);
    B(10.186,-0.106,0.555,d,0.085,3.541,trim);
    for(const x of [7.029,8.737,10.107])B(x-0.042,0.113,0.637,x+0.031,0.173,2.897,paint);
    drip(6.623,d,0,3.51,0.089,0.122,paint);
    for(const x of [1.568,3.118,5.712,6.319,7.172]){
      B(x-0.094,-0.06,4.002,x+0.096,0.03,4.153,mortar);
      B(x-0.042,-0.105,3.998,x+0.041,-0.053,4.114,warm);
    }
    hood(1.031,3.502,0,3.161,0.526,0.889,true);
    hood(4.025,5.594,0,3.123,0.531,0.843,true);
    hood(7.049,d+0.137,0,3.441,0.757,0.939,true);
    downlight(2.249,-0.39,3.105,2.873,2.511);
    pipe(0.453,0,0.261,crown,paint,0.058);
    meter(0.988,-0.017,1.384);
    intake(5.979,0,2.111,0.652,0.442,shadow);
  });
}
function roof(){
  sheet(0.037,w-0.031,0.098,d+0.074,8.237,tar,1.439,flashing);
  B(0.123,0.131,7.772,w,d,8.169,brick);
  for(const [a,b] of [[0.039,0.272],[w-0.247,w-0.005]])B(a,0.083,8.213,b,d,8.449,flashing);
  for(const [p,q] of [[1.131,8.792],[4.356,9.337]])vent(p,q,8.227,0.359,0.102,zinc);
  for(const x of [1.479,5.99]){
    B(x-0.096,0.339,8.229,x+0.119,0.667,8.264,shadow);
    for(let i=-2;i<=2;i++)B(x-0.084,0.502+i*0.051,8.255,x+0.109,0.522+i*0.051,8.291,zinc);
  }
}
export function spadinaCorner(){
  group('史巴丹拿道六七三号博吉印度餐馆 · 673 Spadina Avenue and Bhoj Indian Cuisine');
  turn(167.041,376.881,3,()=>{
    west();north();diningRoom();roof();
    drive(-0.314,-2.679,w,-0.033,0.167,1);
    drive(-4.993,-0.025,0.031,d,0.163,1);
    kitchenWing();
  });
  group('史巴丹拿道六七一号鸟笼屋 · Birdcage House at 671 Spadina Avenue');
  turn(167.041,376.881,3,birdcage);
}
