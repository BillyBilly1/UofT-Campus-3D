// Roof equipment is registered in the plane of its own surveyed roof.
// Correcting the lean in the city orthophoto puts the long racks on the
// penthouses, with one shorter field on the lower west roof.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod, pole } from '../../core/geometry.js';
import { Front } from '../context-skin.js';
import { cityscapeRoof } from '../context.js';

const zinc=new M(0x9c9c96,.378),bright=new M(0xc9c6bf,.342),dark=new M(0x414043,.26);
const tar=new M(0x645e58,.0213),shadow=new M(0x2d3034,.161),pane=new M(0x242942,.358);
const wire=new M(0x6a7180,.29),roof=19.52;
const at=(x,y,z)=>new V(x,y,z);
export function enclosure(f,h,small=false) {
  const w=f.width;
  f.panel(0,w,roof-.048,h,0,small?zinc:bright);
  f.ledge(0,w,roof,roof+.248,-.07,.114,tar);
  f.ledge(-.042,w+.042,h-.153,h+.066,-.205,.119,zinc);
  const n=Math.max(1,Math.round(w/.682));
  for(let j=1;j<n;j++) {
    const x=w*j/n;
    f.ledge(x-.017,x+.017,roof+.23,h-.141,0,.043,zinc);
  }
  if(w<3.6)return;
  const t=w>15?4:1;
  for(let j=0;j<t;j++) {
    const x=(j+.5)*w/t,r=Math.min(1.144,.284*w/t);
    const z=roof+(small?.93:1.554),top=h-.973;
    f.ledge(x-r-.08,x+r+.08,z-.073,top+.066,.031,.088,zinc);
    f.panel(x-r,x+r,z,top,.089,shadow);
    for(let k=z+.019;k<top-.044;k+=.16)f.ledge(x-r,x+r,k,k+.047,.089,.201,dark);
    f.ledge(x-.037,x+.037,z,top,.11,.216,bright);
  }
}
function penthouse(vertices,top) {
  const loop=vertices.map(([x,y])=>at(x,y,0));
  for(let i=0;i<loop.length;i++)enclosure(new Front(loop[i],loop[(i+1)%loop.length]),top);
  cityscapeRoof(loop,top,tar);
}
function rack(x,y,z,rows,cols,step) {
  for(let k=0;k<rows;k++) {
    const p=y+k*step;
    const lo=z+.213,hi=z+.587,span=cols*1.741;
    for(const a of [x+.313,x+span-.313]) {
      B(a-.079,p+.157,z,a+.077,p+.241,lo+.067,dark);
      B(a-.079,p+1.211,z,a+.077,p+1.299,hi-.024,dark);
      B(a-.136,p+.074,z,a+.149,p+1.394,z+.079,zinc);
    }
    for(let j=0;j<cols;j++) {
      const a=x+j*1.741,b=a+1.725;
      const pt=(u,v,h=0)=>at(a+(b-a)*u,p+v*1.399,lo+(hi-lo)*v+h);
      quad(pt(0,0),pt(1,0),pt(1,1),pt(0,1),pane);
      for(const t of [0,1]) {
        rod(pt(t,0),pt(t,1),.028,bright,4);
        rod(pt(0,t),pt(1,t),.029,bright,4);
      }
      for(let i=1;i<7;i++)quad(pt(i/7,0,.005),pt(i/7+.005,0,.005),pt(i/7+.005,1,.005),pt(i/7,1,.005),wire);
      for(let i=1;i<4;i++)quad(pt(0,i/4,.006),pt(1,i/4,.006),pt(1,i/4+.006,.006),pt(0,i/4+.006,.006),wire);
    }
  }
}
function duct(x,y,u,v,height=.53,w=.31) {
  const horizontal=Math.abs(x-u)>Math.abs(y-v);
  const z=roof+height;
  B(Math.min(x,u)-w,Math.min(y,v)-w,z,Math.max(x,u)+w,Math.max(y,v)+w,z+.568,bright);
  const count=Math.ceil(Math.hypot(x-u,y-v)/1.866);
  for(let i=0;i<=count;i++) {
    const a=x+(u-x)*i/count,b=y+(v-y)*i/count,t=horizontal?.033:w+.03,q=horizontal?w+.03:.033;
    B(a-t,b-q,z-.024,a+t,b+q,z+.604,zinc);
    if(i%2===0)B(a-.095,b-.118,roof,a+.095,b+.118,z,dark);
  }
}
function blower(x,y,n,m) {
  const z=roof+1.31;
  B(x-.081,y-.084,roof,x+1.263*n,y+1.264*m,roof+.253,dark);
  B(x,y,roof+.25,x+1.24*n,y+1.24*m,z,zinc);
  for(let j=0;j<n;j++)for(let k=0;k<m;k++) {
    const a=x+(j+.5)*1.24,b=y+(k+.5)*1.24;
    B(a-.611,b-.608,z,a+.609,b+.602,z+.079,bright);
    pole(a,b,z+.068,z+.114,.482,shadow,16);
    pole(a,b,z+.11,z+.222,.127,zinc,10);
    const p=(t,r,h)=>at(a+r*Math.cos(t),b+r*Math.sin(t),z+h);
    for(let i=0;i<8;i++) {
      const t=i*Math.PI/4;
      quad(p(t,.098,.161),p(t+.19,.427,.126),p(t+.68,.448,.168),p(t+.61,.119,.211),zinc);
      rod(p(t,.121,.215),p(t,.483,.204),.013,dark,4);
    }
  }
}
export function roofPlant() {
  penthouse([[512.18,-275.98],[512.34,-290.91],[501.83,-291.01],[501.36,-245.70],[511.86,-245.52]],25.2);
  penthouse([[541.4,-245.72],[549.83,-245.68],[550.12,-271.11],[541.57,-271.16]],24.67);
  rack(504.11,-288.43,25.2,20,3,2.076);
  rack(543.95,-266.84,24.67,10,2,1.948);
  rack(491.26,-270.157,roof,10,2,2.212);
  for(const [a,b,y,t] of [[489.39,501.29,-297.77,-239.09],[501.3,548.13,-245.49,-233.29],[512.61,539.98,-296.92,-276.41],[550.56,559.11,-295.17,-235.29],[512.7,538.78,-255.19,-245.64]]) {
    for(let k=a+.11;k<b;k+=1.319)B(k,y,roof+.005,k+.021,t,roof+.023,tar);
    for(let k=y+.424;k<t;k+=3.66)B(a,k,roof+.005,b,k+.026,roof+.026,tar);
  }
  for(let i=0;i<10;i++) {
    const y=-288.15+4.317*i;
    B(500.241,y,25.195,513.047,y+.301,25.413,bright);
    for(const x of [501.034,512.628])B(x,y,roof,x+.309,y+.301,25.416,bright);
  }
  for(const spec of [[498.16,-244.21,498.16,-258.46],[493.29,-244.22,498.16,-244.22],[493.29,-242.05,493.29,-244.22],
    [504.81,-237.06,553.29,-237.06],[553.29,-237.06,553.29,-249.16],[553.29,-249.16,559.76,-249.16],
    [506.22,-237.31,506.22,-244.76],[518.33,-240.53,534.57,-240.53],[517.66,-277.86,517.66,-292.53],
    [517.66,-292.53,544.416,-292.53],[544.416,-292.53,544.416,-275.98],[516.716,-287.18,539.63,-287.18],
    [515.184,-253.544,533.09,-253.544],[494.514,-280.414,500.91,-280.414],[494.514,-280.414,494.514,-270.917]])duct(...spec);
  for(const v of [[498.764,-258.22,2,3],[491.87,-291.73,2,2],[496.011,-295.13,2,2],[505.047,-242.74,2,3],
    [526.498,-251.62,3,4],[532.05,-250.09,2,3],[537.024,-283.91,3,3],[526.492,-290.96,2,2],[553.41,-242.26,2,2]])blower(...v);
  for(const [x,y] of [[493.84,-242.57],[498.42,-285.34],[515.26,-240.68],[522.57,-240.89],[532.072,-240.713],[555.18,-266.93],[535.83,-286.056]]) {
    B(x-.43,y-.431,roof,x+.431,y+.43,roof+.232,shadow);
    pole(x,y,roof+.224,roof+1.278,.263,zinc,12);
    pole(x,y,roof+1.211,roof+1.377,.326,dark,12);
    rod(at(x,y,roof+1.36),at(x,y,roof+1.555),.428,bright,12,.191);
  }
}
