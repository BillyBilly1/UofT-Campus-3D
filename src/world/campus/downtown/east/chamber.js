// Revell's Council Chamber. Dimensions from the historic section, CPCI's
// precast survey and the city roof outline. Radius and z are independent
// through the flaring stem, inverted cone, glass ribbon and shallow shell.
import { drum, terrace } from './civic-plan.js';
import {
  M, v, tri, quad, group, TAU, bay, pole, steel, soffit, concrete,
  aluminium, white, warm, nickel, bitumen, porcelain, vision, gasket, tube,
} from './construction.js';
const [x,y]=drum;
const shell=new M(0xece8dd,.0214), dome=new M(0xf6f3ed,.26),
  shade=new M(0x777065,.0214), fascia=new M(0xbab8b3,.41),
  inner=new M(0x413f3d,.0218), glass=new M(0x70818a,-7),
  panel=new M(0x8f6949,.0218), reveal=new M(0xb1a798,.0214);
const n=144;
const point=(i,r,z)=>v(x+r*Math.cos(i*TAU/n),y+r*Math.sin(i*TAU/n),z);
function revolve(r,z,R,Z,m) {
  for(let i=0;i<n;i++) {
    const a=point(i,r,z),b=point(i+1,r,z),c=point(i+1,R,Z);
    if(R<.0001) tri(a,b,c,m);
    else quad(a,b,c,point(i,R,Z),m);
  }
}
function stem() {
  const steps=[
    [3.048,.22],[3.048,5.02],[3.08,5.41],[3.18,5.76],
    [3.37,6.09],[3.63,6.38],[3.92,6.62],[4.33,6.91],
    [4.45,6.97],[11.82,11.18],[11.92,11.22],[12.13,11.22],
    [12.13,11.36],[15.03,13.02],[15.14,13.07],[15.14,13.16],
    [17.07,14.24],[17.26,14.24],[17.26,14.43],
  ];
  for(let j=1;j<steps.length;j++) revolve(...steps[j-1],...steps[j],j===11||j===15?reveal:shell);
  // Glass clerestory at the roof opening, with the underside visible.
  for(let i=0;i<n;i+=2){
    const a=point(i,12.26,terrace),b=point(i+2,12.26,terrace);
    const {n:w,box,front,bed}=bay([a.x,a.y],[b.x,b.y]);
    front(0,w,.08,terrace+.15,11.17,vision);
    box(-.033,-.024,terrace+.07,.033,.12,11.19,nickel);
    bed(0,w,-.042,.17,terrace+.14,aluminium);
    front(0,w,-.042,terrace,terrace+.14,nickel);
    front(0,w,-.029,11.12,11.25,steel);
    if(i%8===0) front(.17,w-.17,1.33,9.26,9.31,warm);
  }
  revolve(12.31,11.25,12.08,11.37,porcelain);
  revolve(12.3,11.12,12.3,11.25,aluminium);
}
function truss() {
  // Prestressed compression ring on doubly inclined V struts. Use
  // trapezoidal concrete members, not a circular tube or a painted V.
  const base=14.33,head=17.56;
  function strut(i,d) {
    const j=i+d*3;
    const p=(off,r)=>point(i+off,17.05+r,base),q=(off,r)=>point(j+off*.81,22.46+r,head);
    const a=p(-.35,-.32),b=p(.35,-.32),c=p(.35,.32),e=p(-.35,.32),
      A=q(-.35,-.32),B=q(.35,-.32),C=q(.35,.32),E=q(-.35,.32);
    quad(e,c,C,E,shade);quad(b,a,A,B,soffit);quad(c,b,B,C,concrete);quad(a,e,E,A,concrete);
  }
  for(let i=0;i<n;i+=6){strut(i,-1);strut(i,1)}
  revolve(17.3,14.21,17.3,14.57,fascia);
  revolve(17.3,14.57,16.65,14.57,nickel);
  revolve(16.65,14.57,16.65,17.73,glass);
  revolve(15.35,14.46,15.35,17.77,inner);
  revolve(15.35,17.22,16.66,17.22,shade);
  for(let i=0;i<n;i+=2) {
    const a=point(i,16.76,0),b=point(i+2,16.76,0),{n:w,box,front}=bay([a.x,a.y],[b.x,b.y]);
    box(-.032,-.013,14.45,.032,.14,17.46,steel);
    if(i%6===0) front(.17,w-.15,.73,17.07,17.14,warm);
    if(i%6!==0) front(.29,w-.24,1.07,14.67,16.97,panel);
  }
}
function roof() {
  revolve(16.43,17.48,23.69,17.48,shade);
  revolve(23.69,17.48,23.69,17.81,shell);
  revolve(23.69,17.81,23.74,17.84,nickel);
  revolve(23.74,17.84,23.74,17.91,white);
  revolve(23.74,17.91,23.3,17.91,fascia);
  const radius=23.3, rise=5.69, R=(radius**2+rise**2)/(2*rise),
    z=r=>17.91+rise+Math.sqrt(R*R-r*r)-R;
  for(let i=0;i<20;i++){
    const a=radius*(1-i/20),b=radius*(1-(i+1)/20);
    revolve(a,z(a),b,z(b),dome);
  }
  for(const r of [22.77,22.63,22.49])revolve(r,z(r)+.012,r-.022,z(r-.022)+.012,fascia);
  for(let i=0;i<n;i+=4){
    // Very fine standing seams following the curve of the shell.
    for(let j=0;j<8;j++){
      const a=radius*(1-j/9),b=radius*(1-(j+1)/9);
      quad(point(i,a,z(a)+.009),point(i+.023,a,z(a)+.009),
        point(i+.023,b,z(b)+.009),point(i,b,z(b)+.009),white);
    }
  }
}
function bridge(a,b) {
  const {n:w,box,front,bed,jamb,p}=bay(a,b);
  const width=1.56, bottom=13.91, floor=14.51, head=17.01;
  box(0,-width,bottom,w,width,floor,concrete);
  box(0,-width-.072,head,w,width+.072,head+.32,concrete);
  bed(0,w,-1.48,1.48,head+.33,bitumen);
  const count=Math.round(w/1.6);
  for(const s of [-1,1]) {
    const t=s*1.46;
    front(s<0?0:w,s<0?w:0,t,floor,head,vision);
    box(0,t-.064,floor,w,t+.064,floor+.23,aluminium);
    box(0,t-.034,head-.3,w,t+.034,head,gasket);
    for(let k=0;k<=count;k++) {
      const u=w*k/count;
      box(u-.039,t-.061,floor,u+.039,t+.061,head,nickel);
      if(k%2===0)box(u-.028,t-.07,head+.32,u+.028,t+.07,head+.43,aluminium);
    }
    tube(p(0,t*.86,floor+1),p(w,t*.86,floor+1),.035,steel,6);
  }
  for(let k=0;k<count;k+=2)bed(w*k/count,w*(k+1)/count,.27,-.27,head-.056,warm);
  jamb(.01,-width,width,floor,head,inner);
}
export function chamber(){
  group('Toronto City Hall • Council Chamber / pedestal, V struts and dome');
  stem();truss();roof();
  group('Toronto City Hall • Council Chamber / enclosed bridges');
  bridge([1225.16,-1213.42],[1239.66,-1219.14]);
  bridge([1284.84,-1214.44],[1269.82,-1219.44]);
}
