// 16 Bancroft. Compare both ends of the patio in #166 330–339 s and
// #186 873–902 s. The west rear is a service wall, unlike the front.
import { M,V,B,quad,rod,pole,block,group,wall,sub,arch,reveal,glazing,shopPane,
  stone,frame,steel,navy,sign,rail,grille,cornice,place } from './details.js';
import { hedge } from '../design.js';

const red=new M(0x8c4e3e,0.0215), terra=new M(0x9e5644,0.0215), brown=new M(0x7f4937,0.0215),
  white=new M(0xebe7da,0.0218),cream=new M(0xc5b697,0.0212), slate=new M(0x39383b,0.17),
  ink=new M(0x252325,0.257), zinc=new M(0x6a7274,0.37), brick=new M(0x904433,0.0215),
  timber=new M(0x85705b,0.0218), gold=new M(0xe0af4f,0.149), glass=glazing(shopPane);

function sash(f,lo,h,n,levels=5){
  const w=f.width;
  reveal(f,0,w,lo,h,{frame:white,divisions:n,glass,transom:0.48,depth:1.825,blind:false,sill:false});
  for(let j=0;j<=n;j++){
    const t=w*j/n;
    f.ledge(t-0.027,t+0.027,lo,h,-0.125,0.016,white);
    if(j<n){
      const x=t+w/n/2;
      f.panel(x-0.014,x+0.014,lo,h,-0.027,white);
    }
  }
  for(let j=0;j<=levels;j++){
    const z=lo+(h-lo)*j/levels;
    f.panel(-0.018,w+0.018,z-0.018,z+0.018,0.022,white);
  }
}
function bay(f,x){
  const r=1.167;
  const path=[[x-r,0],[x-0.593,0.412],[x+0.593,0.412],[x+r,0]];
  for(let i=0;i<3;i++){
    const a=f.at(path[i][0],0,path[i][1]),b=f.at(path[i+1][0],0,path[i+1][1]);
    const edge=wall(a.x,a.y,b.x,b.y);
    sash(edge,1.729,4.115,i===1?2:1,6);
    edge.ledge(0,edge.width,1.599,1.748,-0.676,0.103,white);
    edge.ledge(0,edge.width,4.075,4.244,-0.497,0.105,white);
    edge.ledge(-0.025,edge.width+0.019,4.204,4.304,-0.464,0.136,slate);
  }
  for(const u of [-0.951,-0.422,0.422,0.951])f.ledge(x+u-0.043,x+u+0.043,1.401,1.64,0.013,0.321,timber);
  f.ledge(x-r-0.082,x+r+0.082,4.301,4.438,-0.03,0.089,terra);
}
function front(){
  const f=wall(222.29,-91.17,209.18,-90.96),x=2.637,w=f.width;
  let start=0;
  for(const [mid,r,lo,h] of [[x,0.964,0.291,4.139],[6.392,1.167,1.663,4.274],[10.334,1.167,1.663,4.274]]){
    f.panel(start,mid-r,0,4.766,0,red);
    f.panel(mid-r,mid+r,0,lo,0,red);
    f.panel(mid-r,mid+r,h,4.774,0,red);
    if(mid!==x)bay(f,mid);
    start=mid+r;
  }
  f.panel(start,w,0,4.773,0,red);
  f.ledge(x+1.249,w,0.102,0.513,-0.039,0.053,brown);
  const leaf=sub(f,x-0.963,x+0.963,-0.102);
  leaf.ledge(0,1.926,0.289,1.191,-0.133,0.021,ink);
  for(const u of [0,0.242,1.571,1.833])leaf.ledge(u,u+0.092,1.171,2.898,-0.152,0.014,ink);
  for(const [a,b] of [[0.093,0.242],[0.334,1.573],[1.666,1.834]]){
    reveal(leaf,a,b,1.18,2.773,{frame:ink,divisions:a===0.334?3:1,glass,depth:2.631,blind:false,sill:false,tint:0x583e2d});
    for(const z of [1.586,1.995,2.419])leaf.panel(a,b,z,z+0.038,0.004,ink);
  }
  leaf.ledge(-0.014,1.951,2.759,2.984,-0.145,0.063,ink);
  sash(leaf,2.976,4.136,3,2);
  leaf.ledge(0.195,0.309,1.17,1.393,0,0.085,steel);
  for(const s of [-1,1]){
    const u=x+s*1.169;
    f.ledge(u-0.201,u+0.201,0.153,4.322,-0.281,0.224,white);
    for(const z of [0.3,0.604,3.995,4.139])f.ledge(u-0.244,u+0.244,z-0.078,z+0.086,-0.28,0.304,white);
    f.panel(u-0.146,u+0.146,0.695,3.831,0.226,new M(0xdddace,0.0218));
  }
  f.ledge(x-1.494,x+1.494,4.116,4.609,-0.19,0.318,white);
  f.ledge(x-1.522,x+1.522,4.522,4.661,-0.147,0.401,white);
  arch(f,x,4.663,1.456,0.357,0.129,0.328,white,24);
  arch(f,x,4.653,1.533,0.493,0.056,0.421,slate,24);
  f.ledge(x-1.356,x+1.356,0.047,0.302,-0.092,0.414,stone);
  for(let j=0;j<18;j++){
    const u=j*0.381;
    f.ledge(0,j%2?0.537:0.42,u,u+0.327,-0.077,0.129,terra);
    f.ledge(w-(j%2?0.46:0.562),w,u,u+0.319,-0.086,0.125,terra);
  }
  f.panel(0,w,4.757,5.616,0,red);
  const crown=sub(f,3.674,9.477);
  for(const x of [0,3.21]){
    const s=sub(crown,x+0.307,x+2.292);
    sash(s,5.673,7.784,3);
    crown.panel(x,x+0.307,5.577,7.881,0,red);
    crown.panel(x+2.292,x+2.59,5.579,7.881,0,red);
    crown.ledge(x+0.17,x+2.419,5.545,5.732,-0.149,0.167,cream);
  }
  crown.panel(2.59,3.211,5.565,7.901,0,red);
  crown.panel(0,crown.width,7.782,8.499,0,red);
  cornice(crown,8.413,white);
  for(const [a,b] of [[0,3.721],[9.394,w]]){
    f.panel(a,b,5.608,6.845,0,red);
    cornice(sub(f,a,b),6.912,white,0.372);
  }
  block(209.235,-91.159,222.331,-90.888);
}

export function unionWall(f,i,z,h){
  const w=f.width;
  if(i>=4&&i<7)return;
  if(w<1.385 || z>4){f.panel(0,w,z,7.003,0,red);return;}
  if(i===7){
    const n=7;
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n,m=(a+b)/2;
      const gate=j===1||j===5,exit=j===2;
      f.panel(a,b,0,0.592,0,brown);
      f.panel(a,b,0.594,gate?1.041:1.394,0,red);
      f.panel(a,m-0.721,gate?1.041:1.394,3.562,0,red);
      f.panel(m+0.721,b,gate?1.041:1.394,3.562,0,red);
      if(gate){
        f.ledge(m-0.721,m+0.721,1.041,3.569,-0.144,0.031,j===1?slate:new M(0x375047,0.0219));
        f.ledge(m-0.644,m+0.633,1.287,3.481,0.011,0.067,frame);
        f.panel(m-0.571,m+0.572,1.446,3.311,0.073,new M(0x384a43,0.0219));
        f.ledge(m-0.612,m-0.541,1.829,2.341,0.064,0.143,steel);
        f.ledge(m-0.216,m+0.216,3.598,3.877,0.012,0.236,ink);
        f.panel(m-0.138,m+0.138,3.637,3.823,0.239,new M(0xffe2b4,1.495));
      }else{
        reveal(f,m-0.721,m+0.721,1.394,3.562,{frame:zinc,glass,divisions:2,transom:0.62});
        if(j>=3){
          f.ledge(m-1.609,m-0.593,2.219,3.026,0,0.418,stone);
          grille(f,m-1.561,m-0.639,2.293,2.943,0.437,zinc,0.092);
          rod(f.at(m-1.42,2.286,0.357),f.at(m-1.42,0.477,0.119),0.031,zinc);
        }
      }
      f.panel(a,b,3.561,4.544,0,red);
      f.panel(a,m-1.136,4.539,6.328,0,red);
      f.panel(m+1.136,b,4.539,6.328,0,red);
      if(exit)f.ledge(m-1.137,m+1.137,4.481,6.334,-0.078,0.073,ink);
      else reveal(f,m-1.136,m+1.136,4.539,6.328,{frame:steel,glass,divisions:2,transom:0.687});
      f.panel(a,b,6.327,6.969,0,red);
      f.ledge(m-1.22,m+1.22,4.447,4.567,-0.137,0.122,stone);
      f.ledge(a+0.047,a+0.461,0.21,6.912,-0.047,0.13,terra);
    }
    cornice(f,6.939,ink,0.504);
    return;
  }
  const n=Math.max(1,Math.round(w/3.784));
  for(let k=0;k<2;k++){
    const l=3.48*k;
    f.panel(0,w,l,l+0.988,0,red);f.panel(0,w,l+2.874,l+3.49,0,red);
    for(let j=0;j<n;j++){
      const x=(j+0.5)*w/n;
      f.panel(j*w/n,x-0.694,l+0.988,l+2.876,0,red);
      f.panel(x+0.694,(j+1)*w/n,l+0.988,l+2.876,0,red);
      sash(sub(f,x-0.694,x+0.694),l+0.988,l+2.876,2,4);
    }
  }
  cornice(f,6.947,white);
}

function backStair(){
  const f=wall(209.182,-90.964,209.59,-63.08);
  // Main escape lands on the north end of the flight. The diagonal tie
  // bars on the legs are visible from the entrance to the service lane.
  const r=f.width/7;
  for(const [x,top,n,out,step] of [[r*1.5,1.042,5,0.206,0.311],[r*2.5,4.516,25,1.95,0.28],[r*5.5,1.042,5,0.193,0.311]]){
    const a=x-1.432,b=x+1.346;
    f.ledge(a,b,top-0.128,top,0.03,out+1.464,ink);
    for(const s of [out+0.21,out+1.422]){
      for(const u of [a+0.064,b-0.061])rod(f.at(u,0.122,s),f.at(u,top+1.016,s),0.039,ink,6);
      rail(f,a,b,top,top,s,ink,6);
      for(const h of [0.362,0.643])rod(f.at(a,top+h,s),f.at(b,top+h,s),0.024,ink,6);
      const end=a-step*n;
      for(const h of [-0.095,0.527,1.037])rod(f.at(a,top+h,s),f.at(end,0.163+h,s),0.037,ink,6);
      for(let j=0;j<=n;j+=3){
        const y=top-(top-0.153)*j/n;
        rod(f.at(a-step*j,y-0.057,s),f.at(a-step*j,y+1.029,s),0.022,ink,5);
      }
      if(n>5)for(const [l,u] of [[a,b],[b,a]])rod(f.at(l,0.337,s),f.at(u,top-0.136,s),0.019,ink,6);
    }
    for(let j=0;j<n;j++){
      const y=top-(top-0.152)*j/n;
      f.ledge(a-step*(j+1),a-step*j+0.024,y-0.069,y,out+0.152,out+1.457,slate);
    }
    const p=f.at(a-step*n,0,out+0.147),q=f.at(b,0,out+1.465);
    block(p.x,p.y,q.x,q.y);
  }
  for(const t of [1.673,12.127,19.641,25.226]){
    rod(f.at(t,0.083,0.19),f.at(t,6.943,0.19),0.056,zinc);
    for(let j=0;j<5;j++)f.ledge(t-0.097,t+0.098,1+j*1.22,1.068+j*1.22,0,0.253,zinc);
  }
}

function gsuRoof(){
  const ridge=(x,y,z)=>new V(x,y,z);
  const a=ridge(208.983,-91.307,6.972),b=ridge(222.484,-91.307,6.972),
    c=ridge(222.399,-62.146,6.972),d=ridge(209.181,-62.146,6.972),
    u=ridge(215.783,-85.009,10.184),v=ridge(215.883,-65.368,10.184);
  quad(a,b,u,u,slate);quad(b,c,v,u,slate);quad(c,d,v,v,slate);quad(d,a,u,v,slate);
  for(const [x,y] of [[a,u],[b,u],[u,v],[d,v],[c,v]])rod(x,y,0.063,frame,5);
  B(209.683,-63.142,6.924,217.59,-58.274,7.289,zinc);
  B(209.751,-63.342,6.972,217.509,-59.357,7.956,slate);
  for(const [x,y,w,h] of [[209.933,-84.327,1.105,10.341],[220.131,-81.82,0.778,9.849],[220.19,-72.864,0.89,9.676]]){
    B(x,y,7.011,x+w,y+1.131,h,brick);
    B(x-0.067,y-0.074,h-0.164,x+w+0.077,y+1.226,h+0.018,cream);
    B(x+0.098,y+0.141,h,x+w-0.103,y+0.843,h+0.031,slate);
  }
  B(212.798,-91.316,8.396,218.542,-87.352,8.571,slate);
  for(const x of [212.828,218.418])B(x,-91.186,6.966,x+0.143,-87.522,8.427,red);
  for(const s of [-1,1]){
    const x=215.73+s*6.579;
    B(x-0.334,-82.019,7.018,x+0.211,-78.419,8.173,slate);
  }
}

function patio(){
  const south=wall(217.926,-96.377,209.133,-96.377),west=wall(209.133,-96.377,209.133,-91.027);
  const east=wall(217.926,-91.038,217.926,-96.377);
  block(217.843,-96.374,217.987,-91.069);
  for(const f of [south,west,east]){
    const n=Math.round(f.width/0.157);
    f.ledge(0,f.width,0.144,0.312,-0.203,0.041,stone);
    for(const t of [0.487,1.336])f.ledge(0,f.width,t,t+0.112,-0.084,0.034,timber);
    for(let j=0;j<=n;j++){
      const u=j*f.width/n;
      f.ledge(u-0.061,u+0.061,0.246,1.49+0.025*Math.cos(j*5),-0.02,0.069,timber);
      if(j%3===0)rod(f.at(u,1.212,0.09),f.at(u+0.361,1.546,0.108),0.027,ink,5);
    }
  }
  block(209.094,-96.442,218.019,-96.264);
  block(209.093,-96.374,209.271,-91.069);
  hedge(new V(210.227,-96.162,1.217),new V(217.584,-96.162,1.217),0.619,0.448,0x5c652b,12);
  const P=(j,r,d)=>south.at(3.582+r*1.612*Math.cos(j*Math.PI/20),0.925+r*0.511*Math.sin(j*Math.PI/20),d);
  for(let i=0;i<40;i++){
    const c=south.at(3.582,0.925,0.169);
    quad(c,P(i+1,1,0.169),P(i,1,0.169),c,navy);
    rod(P(i,1,0.169),P(i+1,1,0.169),0.016,cream,6);
  }
  sign(south,'G.S.U. PUB',3.582,1.118,1.363,0.157,0.179,gold);
  sign(south,'UNIVERSITY OF TORONTO',3.582,0.674,1.818,0.083,0.182,white);
  east.ledge(1.217,4.693,0.28,1.431,0.081,0.101,new M(0x84502d,0.0218));
  sign(east,'G.S.U. PUB',2.969,0.877,2.413,0.252,0.111,gold);
  west.ledge(3.127,5.206,0.427,1.326,0.081,0.116,new M(0x8c2f23,0.0219));
  sign(west,'GRADUATE STUDENTS UNION',4.165,0.941,1.858,0.088,0.127,white);
  const f=wall(222.007,-94.386,220.647,-94.386);
  for(const u of [0.102,1.264])rod(f.at(u,0.146),f.at(u,2.267),0.031,zinc);
  f.ledge(0,1.36,0.501,2.243,-0.083,0.081,navy);
  for(const [s,v,h,w] of [['16',1.906,0.185,0.247],['GRADUATE',1.304,0.112,0.831],['STUDENTS UNION',1.088,0.112,1.173]])
    sign(f,s,0.681,v,w,h,0.092,white);
  B(218.157,-94.57,0.166,218.819,-93.997,1.335,zinc);
  B(218.144,-94.592,1.021,218.845,-94.568,1.191,ink);
  block(218.127,-94.575,218.867,-93.982);
  block(220.635,-94.473,222.067,-94.292);
  B(218.028,-96.225,0.082,220.606,-91.097,0.177,stone);
  B(207.961,-96.924,0.119,208.161,-96.724,1.345,new M(0xe0a32a,0.31));
  block(207.966,-96.931,208.16,-96.712);
  B(208.94,-96.612,0.061,218.058,-90.962,0.175,new M(0x846f5b,0.0218));
}

export function union(){
  group('16 Bancroft / Graduate Students Union and patio');
  front();
  patio();
  gsuRoof();
  backStair();
}
