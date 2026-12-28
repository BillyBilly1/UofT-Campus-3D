// Tower roof surveyed separately from the lower west entrance roof.
// The rectified aerial still leans at this height. The double fan deck
// and six circular vents were registered relative to the T139522 outline.
import { B,M,v,rod,span,plate,group,grille,rect,ash,zinc,lead,cream } from '../../axis-north/fabric.js';
import { elevation,coping,exhaust,housing,cooler } from './assembly.js';
import { duct,conduit,rainPipe } from './st-luke-craft.js';
import { pink,edge } from './drew-entry.js';
import { granite,stone,shutter,bevel,cap } from './drew-concrete.js';

const silver=new M(0xb9bdb8,.448),tint=new M(0x909693,.455),ductWall=new M(0x888780,.0214);
const roof=new M(0xb1aa98,.0219),dark=new M(0x333639,.429),walk=new M(0xb3b1ab,.0214);
const z=78.694;
function fan(x,y,h){
  rod(v(x,y,h),v(x,y,h+.273),1.523,tint,36,1.377);
  rod(v(x,y,h+.265),v(x,y,h+.313),1.382,silver,36);
  rod(v(x,y,h+.312),v(x,y,h+.318),1.287,dark,36);
  for(let i=0;i<9;i++){
    const a=2*Math.PI*i/9;
    rod(v(x+.17*Math.cos(a),y+.17*Math.sin(a),h+.372),
      v(x+1.068*Math.cos(a+.166),y+1.068*Math.sin(a+.166),h+.391),.17,tint,6,.091);
  }
  for(let i=-5;i<=5;i++){
    const u=i*.203,r=Math.sqrt(1.31**2-u*u);
    rod(v(x+u,y-r,h+.554),v(x+u,y+r,h+.554),.021,ash,5);
  }
  rod(v(x,y,h+.321),v(x,y,h+.579),.25,silver,14,.18);
}
function coolingDeck(){
  const x=1477.064,y=-237.141;
  B(x,y,z,x+13.565,y+7.285,z+.131,dark);
  for(const t of [y+.157,y+7.128])for(const h of [.149,1.11]){
    B(x+.157,t-.039,z+h,x+13.412,t+.047,z+h+.059,silver);
    if(h<1)for(let j=0;j<10;j++){
      const u=x+.213+j*1.456;
      B(u,t-.034,z+.117,u+.047,t+.054,z+1.142,silver);
    }
  }
  for(const a of [x+.161,x+13.391]){
    for(const h of [.149,1.11])B(a-.038,y+.133,z+h,a+.039,y+7.159,z+h+.057,silver);
    for(let j=0;j<=5;j++){
      const t=y+.146+j*1.397;
      B(a-.024,t-.028,z+.134,a+.027,t+.043,z+1.123,silver);
    }
  }
  for(const p of [1481.542,1486.029]){
    B(p-2.126,y+1.605,z+.131,p+2.126,y+5.81,z+1.241,tint);
    B(p-2.183,y+1.576,z+1.183,p+2.181,y+5.943,z+1.273,silver);
    for(const t of [y+1.548,y+5.823])grille(p-1.961,p+1.961,t,z+.229,z+1.115,shutter);
    fan(p,y+3.676,z+1.271);
    for(const u of [p-2.021,p+2.006])conduit(u,y+1.662,u,y+5.865,z+1.348,.076);
  }
  for(const y of [-235.153,-233.832])conduit(1471.872,y,1479.51,y,z+.372,.155);
  duct([[1489.704,-232.784],[1493.911,-232.784],[1493.911,-241.652]],z+.169,.667,.711);
}
function upperPlant(){
  const machine=[[1466.95,-254.12],[1468.99,-254.11],[1469,-246.03],[1484.58,-246.29],
    [1484.66,-238.59],[1466.53,-238.48]];
  housing(machine,z-.009,87.884,ductWall,[1,2,4]);
  housing([[1484.58,-246.29],[1490.54,-246.25],[1490.53,-238.64],[1484.66,-238.59]],
    z-.037,89.049,pink,[0,1]);
  for(let i=0;i<6;i++){
    const x=1468.167+2.214*i+(i>=3?1.482:0);
    exhaust(x,-240.427,87.883,.589,.426);
    rod(v(x,-240.427,88.433),v(x,-240.427,88.508),.232,silver,9);
  }
  for(const y of [-242.673,-243.42])conduit(1467.019,y,1484.769,y,88.163,.118);
  for(const y of [-254.417,-251.399,-248.18,-245.024,-241.351]){
    B(1459.532,y,91.41,1466.46,y+.083,91.491,bevel);
    B(1465.267,y+.227,91.38,1466.269,y+1.108,91.718,cap);
  }
  housing(rect(1460.93,-246.25,1463.282,-243.779),91.398,92.493,bevel,[0,1,2,3]);
  B(1461.227,-245.962,92.487,1462.914,-244.1,92.667,walk);
  cooler(1494.935,-241.21,z+.038,2.055,8.241,1.359,3);
  for(const y of [-248.341,-252.614])exhaust(1496.917,y,z,.711,1.325);
  // The bright service lines kink at the southeast corner.
  for(const n of [0,.387]){
    const p=[[1483.524+n,-245.662],[1483.524+n,-254.31+n],[1496.203+n,-254.31+n],[1500.019+n,-246.129+n],[1499.874+n,-238.075]];
    for(let j=1;j<p.length;j++)conduit(...p[j-1],...p[j],z+.287,.103);
  }
  for(const x of [1470.675,1471.058]){
    conduit(x,-256.993,x,-245.518,z+.279,.142);
    conduit(x,-239.106,x,-228.619,z+.279,.142);
  }
  for(let j=0;j<15;j++){
    const x=1472.737+j*1.349;
    B(x,-256.636,z-.012,x+1.309,-255.71,z+.063,walk);
  }
  for(const [x,y]of [[1472.9,-254.474],[1494.776,-249.136],[1499.193,-230.121]]){
    B(x-.254,y-.213,z,x+.229,y+.229,z+.225,shutter);
    rod(v(x,y,z+.212),v(x,y,z+1.973),.033,silver,7,.021);
  }
}
function lowWing(){
  // T139510 bundles a single tall transition into the western wing.
  // 2023 DSM shows most of its roof at 8–10 m beside the garage.
  const low=[[1448.99,-252.56],[1451.52,-252.66],[1451.5,-253.99],[1458.946,-254.047],
    [1457.9,-246.54],[1457.94,-238.43],[1461.053,-238.46],[1461.399,-228.691],[1448.93,-228.73]];
  const top=8.715;
  for(let i=0;i<low.length;i++){
    if(i===7)continue;
    elevation(low[i],low[(i+1)%low.length],w=>{
      B(-.059,.01,i===8?6.031:.101,w+.074,.233,top,pink);
      if(w>4){
        const n=Math.floor(w/1.31);
        for(let j=1;j<n;j++){
          const u=j*w/n;
          B(u-.009,-.023,6.032,u+.016,.024,top,bevel);
        }
      }
      if(i===8||i===2){
        grille(.889,w-.688,-.028,6.866,8.197,shutter);
        B(.861,-.12,6.786,w-.639,.235,6.881,edge);
      }
    });
  }
  coping(low,top,pink,roof,.233);
  B(1449.867,-251.792,top,1456.977,-240.578,top+.099,bevel);
  for(const x of [1450.546,1451.138])conduit(x,-251.309,x,-232.803,top+.249,.096);
  for(const y of [-250.463,-248.687,-246.183,-244.621])conduit(1451.03,y,1458.521,y,top+.219,.127);
  cooler(1452.594,-240.723,top,3.533,4.311,1.325,1);
  duct([[1454.19,-236.86],[1454.19,-234.297],[1457.189,-234.297]],
    top+.127,.826,.617);
  housing(rect(1455.572,-235.576,1459.14,-232.446),top,10.087,stone,[0,2,3]);
  for(const y of [-248.241,-244.017])exhaust(1454.014,y,top+.091,.333,.71);
}
export function drewPlant(){
  group('乔治·德鲁楼机械屋与冷却塔 · George Drew west annex and rooftop plant');
  lowWing();coolingDeck();upperPlant();
}
