// Robert Brown House, incorporated into the east end of 4 Bancroft.
// #186 @ 822–830 and the Commons photograph Robert Brown House.JPG
// show both sides of the loggia and the different upper and lower radii.
import { stair } from './stairs.js';
import { granite } from '../residence.js';
import { hedge } from '../design.js';
import { M,V,B,quad,group,block,rod,pole,wall,sub,reveal,arch,glazing,
  shopPane,steel,frame,cornice,sign,navy } from './details.js';
const brick=new M(0x893c31,0.0215), carved=new M(0x927561,0.0212),
  umber=new M(0x886554,0.0212), wood=new M(0xe0d6bc,0.0218),
  red=new M(0xa75741,0.0218), shadow=new M(0x46322f,0.0212), slate=new M(0x3a393c,0.221),
  oak=new M(0x5b3326,0.0218), plinth=new M(0x785e53,0.0212),
  glass=glazing(shopPane);
const skins=[0x795c4c,0x816557,0x745449,0x896754,0x6b5046,0x7c6256].map(c=>new M(c,0.0212));

function rustication(f,a,b,z,h){
  f.panel(a,b,z,h,0,shadow);
  const n=Math.round((h-z)/0.283);
  for(let i=0;i<n;i++){
    let x=a,j=0;
    while(x<b-0.013){
      const k=(i*11+j*43+Math.floor(f.o.x))%17;
      const end=Math.min(b,x+(j===0&&i%2?0.323:0.58+0.029*k));
      const y=z+(h-z)*i/n;
      f.ledge(x+0.009,end-0.008,y+0.006,y+(h-z)/n-0.006,-0.012,0.054+0.029*Math.sin(k),skins[k%6]);
      x=end;j++;
    }
  }
}

function vault(f,x,r,z,h,rise,m,cap){
  // Spandrel above the arch and the underside to the back of the pier.
  const p=(j,d=0,top=false)=>f.at(x-r*Math.cos(j*Math.PI/18),top?h:z+rise*Math.sin(j*Math.PI/18),d);
  for(let j=0;j<18;j++){
    quad(p(j+1),p(j),p(j,0,true),p(j+1,0,true),m);
    quad(p(j,-0.513),p(j+1,-0.513),p(j+1),p(j),cap);
  }
  arch(f,x,z,r,rise,0.181,0.102,cap,18);
}

function column(x,y){
  const shaft=new M(0x7a493a,0.0212);
  for(const [z,h,r,u,m] of [[1.682,1.913,0.236,0.236,carved],[1.91,2.057,0.223,0.159,umber],
    [2.053,3.191,0.159,0.124,shaft],[3.19,3.26,0.161,0.176,carved],
    [3.25,3.518,0.165,0.233,umber],[3.514,3.607,0.264,0.264,carved]]){
    rod(new V(x,y,z),new V(x,y,h),r,m,16,u);
  }
  for(let j=0;j<9;j++){
    const v=j*Math.PI*2/9;
    rod(new V(x+0.153*Math.cos(v),y+0.153*Math.sin(v),3.274),
      new V(x+0.226*Math.cos(v),y+0.226*Math.sin(v),3.49),0.039,carved,6,0.066);
  }
}

// The two square-headed sash windows sit behind stone roundheads.
function roundSash(f,x,r,l,z,t,m,fan){
  const k=fan?r*0.84:r*0.96;
  vault(f,x,r,z,t,k,m,fan?carved:brick);
  reveal(f,x-r,x+r,l,z,{frame:wood,plane:-0.151,depth:1.236,divisions:fan?2:1,transom:0.711,blind:false,glass});
  f.ledge(x-r-0.062,x+r+0.062,l-0.137,l+0.041,-0.191,0.132,carved);
  for(let j=0;j<18;j++){
    const P=(a,d)=>f.at(x-r*Math.cos(a*Math.PI/18),z+k*Math.sin(a*Math.PI/18),d);
    const c=f.at(x,z,-0.147);
    quad(c,P(j,-0.147),P(j+1,-0.147),c,fan?wood:glass);
  }
  f.ledge(x-r-0.06,x+r+0.06,z-0.051,z+k+0.437,-0.812,-0.375,shadow);
  f.ledge(x-r-0.03,x+r+0.03,z+k,z+k+0.213,-0.667,-0.154,shadow);
  for(const u of [x-r,x+r])f.ledge(u-0.036,u+0.035,z-0.051,z+k,-0.677,-0.135,shadow);
}

function gallery(){
  const east=wall(282.364,-80.218,282.364,-89.644),south=wall(282.364,-89.644,273.519,-89.644);
  for(const [f,a,b,centres] of [[east,6.921,9.426,[8.182]],[south,0,4.731,[1.218,3.41]]]){
    if(f===south){
      rustication(f,a,b,0,1.727);
      f.ledge(a,b,1.65,1.807,-0.46,0.118,carved);
    }else{
      // The entrance lies in the east bay of the loggia.
      B(282.271,-89.31,0.089,286.974,-87.396,0.184,carved);
      stair(15);
      B(280.051,-89.497,0.154,280.486,-87.24,1.806,plinth);
      for(let k=0;k<6;k++){
        const x=280.445+k*0.297;
        B(x,-89.292,0.039,x+0.301,-87.429,1.811-0.182*k,carved);
      }
    }
    let start=a;
    for(const x of centres){
      const r=0.875;
      vault(f,x,r,3.591,5.312,0.916,plinth,carved);
      f.ledge(start,x-r,3.577,5.343,-0.532,0.051,carved);
      start=x+r;
    }
    f.ledge(start,b,3.577,5.343,-0.492,0.047,carved);
  }
  for(const [x,y] of [[282.17,-89.455],[280.056,-89.455],[277.851,-89.455],[282.17,-87.278]])column(x,y);
  B(277.212,-89.622,1.696,280.479,-86.964,1.847,carved);
  B(277.394,-89.487,1.782,277.965,-86.774,5.336,carved);
  B(277.825,-87.327,1.683,282.223,-86.851,5.425,brick);
  B(277.857,-89.413,5.058,282.302,-86.871,5.343,umber);
  B(279.991,-87.376,1.829,281.449,-87.32,4.234,oak);
  const entry=wall(281.381,-87.393,280.041,-87.393);
  for(const u of [0.094,0.737]){
    entry.ledge(u,u+0.513,1.98,2.669,0,0.042,shadow);
    entry.ledge(u,u+0.513,2.846,3.954,0,0.042,shadow);
    entry.panel(u+0.077,u+0.444,2.961,3.866,0.048,oak);
  }
  block(277.698,-89.692,280.01,-86.849);
  block(279.929,-89.696,282.394,-89.383);
  block(279.925,-87.366,282.339,-86.987);
  block(281.045,-89.303,281.341,-87.301);
  let a=0;
  // East wall seen after emerging from the covered passage.
  for(const x of [2.081,4.742]){
    rustication(east,a,x-0.709,0,5.339);
    rustication(east,x-0.709,x+0.709,0.919,1.695);
    rustication(east,x-0.709,x-0.449,0,0.919);
    rustication(east,x+0.449,x+0.709,0,0.919);
    reveal(east,x-0.449,x+0.449,0.133,0.917,{divisions:2,frame:umber,glass,depth:0.978,blind:false});
    roundSash(east,x,0.709,1.694,3.711,5.339,plinth,true);
    a=x+0.709;
  }
  rustication(east,a,6.933,0,5.339);
  rustication(south,4.731,8.847,0,1.491);
  south.panel(4.732,8.847,1.488,2.347,0,brick);
  a=4.732;
  for(const x of [5.659,6.724,7.789]){
    south.panel(a,x-0.407,2.344,5.342,0,brick);
    roundSash(south,x,0.407,2.344,3.851,5.344,brick,false);
    a=x+0.407;
  }
  south.panel(a,8.854,2.344,5.342,0,brick);
  south.ledge(5.057,8.354,2.226,2.391,-0.27,0.117,carved);
  // White projecting box over the three small arches.
  const bay=sub(south,4.795,8.432,0.47);
  south.panel(3.033,4.795,5.31,9.104,0,brick);
  south.panel(8.431,8.859,5.31,9.104,0,brick);
  for(const x of [4.801,8.434])south.ledge(x-0.071,x+0.075,5.323,9.157,-0.16,0.52,wood);
  bay.ledge(-0.041,bay.width+0.04,5.286,5.759,-0.634,0.084,wood);
  bay.ledge(0,bay.width,8.341,9.132,-0.641,0.042,wood);
  reveal(bay,0,bay.width,5.759,8.35,{frame:wood,depth:1.697,divisions:4,transom:0.711,glass,blind:false});
  for(let j=0;j<4;j++)bay.ledge(0.101+j*0.892,0.831+j*0.892,8.447,8.976,0.059,0.118,wood);
  cornice(south,9.074,wood);
  const side=sub(east,0,6.327);
  for(let j=0;j<2;j++){
    const x=j*2.596+2.057;
    side.panel(j?3.304:0,x-0.664,5.339,9.04,0,brick);
    side.panel(x-0.664,x+0.664,5.339,5.975,0,brick);
    side.panel(x-0.664,x+0.664,8.181,9.077,0,brick);
    reveal(side,x-0.664,x+0.664,5.975,8.181,{frame:wood,transom:0.736,glass,blind:false});
    side.panel(x+0.664,j?6.732:3.304,5.339,9.077,0,brick);
  }
  cornice(side,9.059,wood);
  const rear=wall(273.513,-80.209,282.369,-80.209);
  for(let j=0;j<3;j++){
    const x=(j+0.5)*rear.width/3;
    const a=x-rear.width/6,b=x+rear.width/6;
    for(const z of [0,4.525]){
      rear.panel(a,b,z,z+1.617,0,brick);
      rear.panel(a,b,z+3.743,z+4.526,0,brick);
      rear.panel(a,x-0.614,z+1.617,z+3.743,0,brick);
      rear.panel(x+0.614,b,z+1.617,z+3.743,0,brick);
      reveal(rear,x-0.614,x+0.614,z+1.617,z+3.743,{frame:wood,transom:0.68});
    }
  }
  cornice(rear,9.055,wood);
  // Small blue campus locator on the approach from Huron.
  const signboard=wall(284.062,-89.081,284.062,-90.19);
  signboard.ledge(0,1.109,0.736,1.701,-0.063,0.063,navy);
  for(const x of [0.046,1.081])rod(signboard.at(x,0.117),signboard.at(x,1.799),0.031,frame);
  const pt=(x,z)=>signboard.at(x,z,0.089);
  const curve=i=>pt(0.547+0.171*Math.cos(i*Math.PI/9),1.176+0.171*Math.sin(i*Math.PI/9));
  for(let i=0;i<18;i++)rod(curve(i),curve(i+1),0.019,wood,5);
  rod(pt(0.56,1.51),pt(0.56,1.234),0.032,wood);
  rod(pt(0.56,1.23),pt(0.329,1.23),0.021,wood);
  rod(pt(0.329,1.23),pt(0.253,1.061),0.021,wood);
  rod(pt(0.831,0.888),pt(0.297,0.888),0.02,wood);
  for(const h of [0.984,0.79])rod(pt(0.613,h),pt(0.831,0.888),0.018,wood);
  const paint=new M(0xb72e23,0.28);
  pole(279.675,-93.863,0.127,0.932,0.127,paint);
  pole(279.675,-93.863,0.824,0.982,0.158,paint);
  pole(279.675,-93.863,0.978,1.065,0.072,paint);
  rod(new V(279.443,-93.863,0.637),new V(279.907,-93.863,0.637),0.082,paint,9);
  block(279.472,-94.04,279.885,-93.74);
  granite(new V(282.407,-95.254,0.169),new V(0.626,0.464,0.642),0xa58975,8);
  block(281.968,-95.547,282.986,-94.876);
  hedge(new V(274.023,-91.476,0.18),new V(281.851,-91.476,0.18),1.411,1.074,0x526627,32);
  block(284.022,-90.219,284.094,-89.052);
}

function turret(){
  const x=280.603,y=-88.143;
  const point=(t,r,z)=>new V(x+r*Math.cos(t),y+r*Math.sin(t),z);
  const ring=(r,z,u,h,m)=>{
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16;
      quad(point(a,r,z),point(b,r,z),point(b,u,h),point(a,u,h),m);
    }
  };
  function course(r,z,h,m){ring(r,z,r,h,m);}
  B(277.82,-89.356,4.996,282.257,-86.923,5.566,carved);
  ring(1.472,4.372,1.927,4.593,umber);
  ring(1.927,4.593,2.544,5.039,carved);
  ring(2.544,5.039,2.61,5.385,carved);
  course(2.661,5.34,5.466,umber);
  ring(2.661,5.466,2.553,5.578,carved);
  for(let j=0;j<36;j++){
    const a=-Math.PI*0.664+j*0.073;
    const p=point(a,2.32,4.891),q=point(a+0.03,2.589,5.254);
    rod(p,q,0.057,umber,7,0.113);
    rod(q,point(a-0.027,2.59,5.324),0.056,carved,6);
  }
  for(const [r,z,h,n,paint] of [[2.391,5.496,9.07,16,brick],[1.988,9.726,11.519,16,wood]]){
    const tall=z<6;
    for(let j=0;j<n;j++){
      const a=-Math.PI/2+(j-0.5)*2*Math.PI/n,b=a+2*Math.PI/n;
      const p=point(a,r,z),q=point(b,r,z);
      const f=wall(q.x,q.y,p.x,p.y),w=f.width;
      if(tall&&j!==0&&j!==4||!tall&&j>6&&j<13){
        f.panel(0,w,z,h,0,paint);
        continue;
      }
      const t=z+(tall?0.547:0.217),u=h-(tall?0.437:0.126);
      const m=tall?0.065:0.083;
      f.ledge(0,w,z,t,-0.218,0,paint);
      f.ledge(0,w,u,h,-0.219,0,paint);
      f.ledge(0,m,t,u,-0.173,0.009,paint);f.ledge(w-m,w,t,u,-0.173,0.011,paint);
      reveal(f,m,w-m,t,u,{frame:wood,depth:tall?1.413:0.823,glass,transom:tall?0.739:0.5,divisions:tall?1:2,blind:false});
      if(tall){
        for(let a=1;a<5;a++)f.panel(m+a*(w-2*m)/5-0.014,m+a*(w-2*m)/5+0.014,u-0.584,u,-0.033,wood);
        f.panel(m,w-m,u-0.302,u-0.269,-0.031,wood);
      }else for(const l of [0.28,0.74])f.panel(m,w-m,t+(u-t)*l,t+(u-t)*l+0.028,-0.036,wood);
    }
  }
  ring(2.464,8.953,2.688,9.101,wood);
  ring(2.688,9.101,1.978,9.793,slate);
  for(const [z,r] of [[9.62,2.155],[9.761,2.023],[11.452,2.156],[11.609,2.256]])course(r,z,z+0.098,wood);
  ring(1.932,11.544,2.396,11.735,wood);
  // Overlapping courses on the conical cap, with a dark metal finial.
  for(let j=0;j<13;j++){
    const r=2.379-0.174*j,z=11.707+j*0.182;
    ring(r,z,r-0.226,z+0.207,j%2?slate:new M(0x534f55,0.27));
  }
  rod(point(0,0,13.993),point(0,0,14.618),0.282,slate,16,0.063);
  pole(x,y,14.554,14.943,0.043,frame,8);
  for(let j=0;j<8;j++)rod(point(0,0,14.791),point(j*Math.PI/4,0.136,14.843),0.021,frame,5);
}

function pitched(){
  const peak=276.408,back=-79.935,front=-89.834,H=13.377,z=9.037;
  for(const s of [-1,1]){
    const x=s>0?282.688:273.428;
    const P=(t,y)=>new V(peak+t*(x-peak),y,H+(z-H)*t);
    for(let j=0;j<22;j++){
      const u=j/22,v=(j+1)/22;
      const a=s>0?front:back,b=s>0?back:front;
      quad(P(u,a),P(v,a),P(v,b),P(u,b),slate);
      rod(P(v,a),P(v,b),0.026,new M(0x545258,0.197),4);
    }
  }
  const N=new V(peak,back,H),A=new V(273.428,back,z),D=new V(282.688,back,z);
  quad(D,A,N,N,red);
  const dormer=wall(282.207,-81.182,282.207,-84.147);
  dormer.ledge(0,2.965,z,9.58,-1.197,0,red);
  dormer.ledge(0,0.614,9.57,11.235,-3.271,0.061,red);
  dormer.ledge(2.35,2.965,9.57,11.235,-3.271,0.061,red);
  reveal(dormer,0.614,2.35,9.577,11.236,{frame:wood,divisions:2,depth:1.419,glass,transom:0.8});
  dormer.wedge(0,2.965,11.224,12.495,0.061,slate);
  for(let k=0;k<7;k++)dormer.ledge(0.316+k*0.15,2.649-k*0.15,11.297+k*0.141,11.367+k*0.141,0.054,0.198,umber);
  for(const u of [0,2.965]){
    const a=dormer.at(1.484,12.554,0.304),b=dormer.at(u,11.235,0.304);
    const A=dormer.at(1.484,12.554,-4.345),D=dormer.at(u,11.235,-4.345);
    if(u>0)quad(b,a,A,D,slate);else quad(a,b,D,A,slate);
    rod(a,b,0.088,wood,4);
  }
  const f=wall(278.751,-89.438,273.521,-89.438),w=f.width;
  f.wedge(0,w,11.306,13.496,0,red);
  f.ledge(0,w,11.307,11.457,-1.896,0.056,wood);
  const skirt=wall(282.688,-89.624,273.428,-89.624);
  skirt.wedge(0,5.101,9.038,11.332,0,red);
  f.ledge(0,w,9.066,9.641,-0.59,0.021,red);
  f.panel(0,0.494,9.604,11.332,0,red);
  f.panel(w-0.486,w,9.604,11.332,0,red);
  reveal(f,0.494,w-0.486,9.641,11.333,{frame:wood,glass,divisions:4,transom:0.79,depth:1.338,plane:0.147});
  for(const x of [0,w]){
    const a=f.at(w/2,13.543,0.298),b=f.at(x,11.27,0.298);
    quad(a,b,f.at(x,11.27,-3.079),f.at(w/2,13.543,-4.621),slate);
    rod(a,b,0.103,wood,4);
    f.ledge(x-0.052,x+0.052,9.11,11.297,-2.447,0.167,red);
  }
}

export function brownHouse(){
  group('Robert Brown House / stone loggia, corner turret and tiled cone');
  gallery();
  pitched();
  turret();
}
