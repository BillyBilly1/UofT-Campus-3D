// Koffler House, 13 Bancroft. #166 335–347 s, #188 1729–1747 s.
// The taller drum fronts the axial approach. The other two curved bays
// turn towards the side lanes at different heights.
import { M,V,B,quad,rod,pole,wall,sub,block,group,arch,reveal,sign,
  grille,parapet,steel,stone,frame,glazing,shopPane,rail } from './details.js';
import { walk13, kofflerApron } from '../../../../simulation/campus/koffler-apron.js';
import { hedge } from '../design.js';
import { sortingBin } from '../../streets/furnishings/myhal-east.js';
import { fan } from './energy.js';
const brick=new M(0xb16e58,0.0215), light=new M(0xc89070,0.0215), buff=new M(0xc2ab93,0.0212),
  plinth=new M(0xb5a798,0.0214),dark=new M(0x282733,0.377),blue=new M(0x414754,0.311),
  gray=new M(0x727982,0.453), seam=new M(0x484749,0.22), glass=glazing(shopPane),
  yellow=new M(0xe8b93c,0.3), warm=new M(0xffe7b1,1.78);

function masonry(f,z,h,w=0){
  const n=f.width;
  f.panel(0,n,z,h,0,brick);
  if(z<0.5){
    f.ledge(0,n,z,0.583,-0.044,0.052,plinth);
    for(let t=0.913;t<4;t+=0.363)f.panel(0,n,t,t+0.028,0.007,new M(0x8b5847,0.0215));
  }
  for(const t of [3.452,4.198,7.872,8.591,12.718])if(t>z&&t<h)f.panel(0,n,t,t+0.151,0.014,buff);
  if(w)f.ledge(0,n,h-0.177,h+0.033,-0.27,0.144,plinth);
}
function steelBay(f,lo,h,n,t=0){
  const w=f.width;
  reveal(f,0,w,lo,h,{frame:dark,divisions:n,transom:0.766,plane:-0.084,depth:1.711,glass,tint:0x3f3632,blind:false});
  for(let i=0;i<=n;i++){
    const x=i*w/n;
    f.ledge(x-0.031,x+0.031,lo,h,-0.102,0.049,dark);
  }
  for(let z=lo+0.53;z<h-0.238;z+=0.567)f.panel(0,w,z,z+0.045,0.004,dark);
}

export function kofflerSide(f,i,z,h){
  if(i===0||i===1||i===17)return;
  const w=f.width;
  if(i===2){avenue(f,h);return;}
  if(i>=7&&i<=9){cornerGlass(f,h,i);return;}
  if(i===11){spadinaPortal(f,h);return;}
  if(i===16){serviceEntry(f,h);return;}
  const broad=i===12||i===13;
  if(!broad||w<2.187){
    masonry(f,z,h,1);
    return;
  }
  const count=i===13?2:4;
  for(let k=0;k<count;k++){
    const a=w*k/count,b=w*(k+1)/count,r=(b-a)*0.209;

    for(const [x,y] of [[a,a+r],[b-r,b]])masonry(sub(f,x,y),z,h);
    const section=sub(f,a+r,b-r);
    let low=z;
    for(const t of [0.768,4.814,9.239]){
      if(t<z)continue;
      masonry(section,low,t);
      steelBay(section,t,t+2.493,3);
      low=t+2.493;
    }
    masonry(section,low,h);
  }
  parapet(f,h,brick);
}

// One main door in a pale cast stone plane. The centre of the redrawn
// fanlight is just below the seam of the tall curved bay.
function lintel(f=wall(192.648,-96.485,192.648,-100.375),west=false){
  const w=f.width,m=w/2;
  for(const side of [0,w-0.618]){
    f.ledge(side,side+0.618,0.127,5.183,-1.083,0.017,plinth);
    for(const z of [0.63,1.708,2.756,3.611,4.171])f.panel(side,side+0.618,z,z+0.021,0.024,seam);
    const u=side+0.309;
    const L=f.at(u-0.247,3.852,0.242),R=f.at(u+0.247,3.852,0.242),A=f.at(u,4.215,0.075);
    quad(L,A,R,R,dark);
    quad(A,L,f.at(u-0.247,3.852,0),f.at(u,4.215,0),frame);
    quad(A,f.at(u,4.215,0),f.at(u+0.247,3.852,0),R,frame);
    f.ledge(u-0.222,u+0.221,3.794,3.859,0,0.263,blue);
    for(const a of [-1,1])rod(A,a<0?L:R,0.027,dark,5);
    f.panel(u-0.134,u+0.134,3.804,3.854,0.214,warm);
  }
  f.ledge(0,w,4.194,5.246,-0.636,0.027,plinth);
  f.ledge(0.081,w-0.081,5.247,5.426,-0.719,0.049,buff);
  const D=(j,d,level=false)=>f.at(m-1.329*Math.cos(j*Math.PI/16),level?4.211:3.349+0.493*Math.sin(j*Math.PI/16),d);
  for(let j=0;j<16;j++){
    quad(D(j+1,0),D(j,0),D(j,0,true),D(j+1,0,true),plinth);
    quad(D(j,-0.462),D(j+1,-0.462),D(j+1,0),D(j,0),buff);
  }
  arch(f,m,3.348,1.331,0.493,0.13,0.073,buff,16);
  for(const [s,z,n] of [['KOFFLER',4.724,1.551],['HOUSE',4.497,1.121]])sign(f,s,m,z,n,0.174,0.051,dark);
  const gap=west?1.366:0.394;
  const entry=sub(f,0.612,w-0.612,-gap);
  if(west){
    for(const x of [0.603,w-0.603])f.ledge(x-0.031,x+0.031,0.152,4.41,-1.535,-0.123,brick);
    f.ledge(0,w,0.028,0.186,-1.526,0.411,plinth);
    f.ledge(0,w,3.837,4.28,-1.526,-0.234,brick);
  }
  reveal(entry,0,entry.width,0.17,3.892,{divisions:2,frame:dark,glass,transom:0.617,depth:3.694,blind:false,tint:0x443837});
  for(const u of [0.065,0.371,entry.width/2,entry.width-0.371,entry.width-0.065]){
    entry.ledge(u-0.047,u+0.047,0.156,3.671,-0.153,0.031,dark);
  }
  for(const [t,u] of [[0.16,0.451],[1.019,1.114],[2.346,2.517]])entry.ledge(0,entry.width,t,u,-0.178,0.047,dark);
  for(const x of [1.181,1.474])rod(entry.at(x,0.957,0.083),entry.at(x,1.654,0.083),0.02,steel,7);
  entry.panel(0.31,entry.width-0.32,2.372,2.531,-2.043,warm);
  if(west)block(171.746,-100.579,171.944,-96.681);
  else block(192.086,-100.262,192.249,-96.574);
}

// Angles are measured from the outward normal of the underlying wall.
function bow(f,r,half,main){
  const m=f.width/2,n=main?14:10;
  const a=Math.asin(half/r);
  const p=(j,d=0)=>f.at(m+r*Math.sin(-a+2*a*j/n),0,r*Math.cos(-a+2*a*j/n)-Math.sqrt(r*r-half*half)+d);
  const center=f.at(m,0,-Math.sqrt(r*r-half*half));
  const top=main?13.61:9.681;
  const heights=main?[[0.174,4.394],[5.237,8.718],[9.711,12.953]]:[[0.458,4.013],[4.784,8.592]];
  for(let i=0;i<n;i++){
    const v=p(i),u=p(i+1),bay=wall(v.x,v.y,u.x,u.y);
    const w=bay.width;
    let low=0;
    for(const [z,h] of heights){
      if(!main||z>1||i<4||i>=10)steelBay(bay,z,h,1);
      const metal=main?blue:gray;
      bay.ledge(-0.02,w+0.02,low,z,-0.289,0.052,metal);
      if(low)bay.panel(-0.01,w+0.01,low+0.041,low+0.089,0.058,dark);
      low=h;
    }
    bay.ledge(-0.02,w+0.02,low,top,-0.179,0.092,main?blue:gray);
    bay.ledge(-0.024,w+0.024,top-0.041,top+0.069,-0.204,0.14,steel);
    const apex=center.add(new V(0,0,top+(main?1.484:0.083)));
    const at=t=>t.add(new V(0,0,top+0.033));
    quad(at(u),at(v),apex,apex,main?steel:gray);
    rod(at(v),apex,0.034,gray,4);
    if(!main||i<3||i>=11)block(Math.min(v.x,u.x),Math.min(v.y,u.y),Math.max(v.x,u.x),Math.max(v.y,u.y));
  }
  if(!main){
    const p=f.at(m+1.522,0,1.857);
    pole(p.x,p.y,0.124,4.027,0.123,stone,12);
    block(p.x-0.13,p.y-0.13,p.x+0.13,p.y+0.13);
  }
}

export function bicycle(x,y,z,parallel=false){
  const point=a=>new V(x+(parallel?0.317*Math.cos(a):0),y+(parallel?0:0.317*Math.cos(a)),z+0.618+0.317*Math.sin(a));
  pole(x,y,z,z+1.071,0.033,steel,8);
  for(let j=0;j<18;j++)rod(point(j*Math.PI/9),point((j+1)*Math.PI/9),0.021,steel,6);
}

export function house13(){
  group('Koffler House / stone portal and curved steel curtain walls');
  const front=wall(190.065,-95.174,190.065,-101.686);
  const wing=wall(198.502,-94.159,192.418,-94.159);
  bow(front,3.379,3.256,true);
  bow(wing,3.274,3.042,false);
  lintel();
  for(const [a,b] of [[-94.131,-95.186],[-101.658,-104.104]])masonry(wall(190.065,a,190.065,b),0,13.578,1);
  masonry(wall(192.43,-94.158,190.016,-94.158),0,13.573,1);
  masonry(wing,9.637,13.574,1);
  const right=wall(199.927,-94.157,198.501,-94.157);
  masonry(right,0,13.581,1);
  B(189.877,-95.343,13.537,190.09,-101.654,13.69,stone);
  for(const x of [181.257,182.536])fan(x,-98.57,13.572,0.521);
  B(175.137,-99.821,13.534,179.919,-97.293,14.622,stone);
  B(186.609,-89.232,13.536,191.22,-85.872,14.622,steel);
  B(185.438,-89.963,13.567,186.798,-85.422,15.091,gray);
  for(let i=0;i<6;i++){
    const f=wall(172.624,-88.071,181.348,-97.105);
    const x=i*1.685;
    f.ledge(x,x+1.35,13.548,14.436,-1.225,0.601,steel);
    grille(f,x+0.087,x+1.287,13.695,14.344,0.607,frame,0.115);
  }
  // Forecourt and concrete walk, with a narrow paver band on the axis.
  B(190.116,-101.732,0.061,walk13.slab,-94.129,0.177,plinth);
  B(199.821,-94.142,0.089,202.232,-86.815,0.179,plinth);
  const w=walk13,band=new M(0x9e978c,.0216);
  B(w.front,w.south,.154,w.slab,w.north,w.top,band);
  const edge=(x,y)=>new V(x,y,kofflerApron(x,y));
  const foot=p=>new V(p.x,p.y,w.bed);
  for(const [l,r] of [[w.slab,w.slope],[w.slope,w.end]]){
    const a=edge(l,w.south),b=edge(r,w.south),c=edge(r,w.north),d=edge(l,w.north);
    quad(a,b,c,d,band);
    quad(foot(a),foot(b),b,a,band);
    quad(foot(c),foot(d),d,c,band);
    if(r===w.end)quad(foot(b),foot(c),c,b,band);
  }
  // The joints stop at the edge of this slab. Continuing through the
  // approach left dark strips suspended above the brick road.
  for(let x=192.654;x+.019<=w.slab;x+=1.811)
    B(x,-101.463,.174,x+.019,-94.148,.179,seam);
  for(const y of [-96.079]){
    pole(193.554,y,0.15,1.135,0.081,yellow,10);
    block(193.473,y-0.087,193.641,y+0.087);
  }
  rail(wall(192.513,-101.002,194.141,-101.002),0,1.589,0.175,0.175,0.034,dark,2);
  block(192.514,-101.042,194.129,-100.953);
  for(let j=0;j<5;j++){
    const y=-86.474+j*0.872;
    bicycle(200.767,y,0.169);
  }
  block(200.694,-86.793,200.833,-82.655);
  sortingBin(196.799,-96.311);
  const south=wall(190.061,-104.09,181.453,-112.677);
  for(const x of [1.713,2.553,4.201]){
    const a=south.at(x,0,1.277);
    bicycle(a.x,a.y,0.171);
    block(a.x-0.123,a.y-0.283,a.x+0.123,a.y+0.283);
  }
  rail(wall(192.598,-102.433,188.506,-106.561),0,4.827,0.174,0.174,0.024,steel,4);
  for(const [x,y] of [[191.85,-103.24],[190.66,-104.424],[189.41,-105.671]])block(x-0.384,y-0.384,x+0.384,y+0.384);
  hedge(new V(172.225,-104.662,0.159),new V(179.942,-113.016,0.162),1.367,0.975,0x536331,41);
}

// The western entrance is visible at 105–114 s in #93. Its two black
// leaves stay closed. The portal is recessed, unlike the eastern bay.
function spadinaPortal(f,h){
  const a=0.583,b=4.473,w=f.width;
  masonry(sub(f,0,a),0,h);
  lintel(sub(f,a,b,0.233),true);
  masonry(sub(f,a,b),5.36,5.937);
  steelBay(sub(f,a,b),5.937,8.297,3);
  masonry(sub(f,a,b),8.297,h);
  masonry(sub(f,b,w),0,4.71);
  for(let i=0;i<14;i++){
    const z=0.764+i*0.246;
    f.panel(b,w,z,z+0.018,0.012,seam);
  }
  let k=b;
  for(const [l,r,recessed] of [[4.93,7.671,true],[8.561,10.51,false],[12.144,14.093,false],[15.217,19.478,true]]){
    masonry(sub(f,k,l),4.71,h);
    const pane=sub(f,l,r);
    if(!recessed)steelBay(pane,4.71,8.242,2);
    else {
      f.ledge(l,r,4.631,4.713,-2.226,0.11,plinth);
      f.ledge(l,r,8.201,8.324,-2.254,0.163,buff);
      for(const x of [l,r])f.ledge(x-0.037,x+0.046,4.707,8.267,-2.451,0.127,brick);
      steelBay(sub(f,l,r,-2.169),4.705,8.242,3);
      rail(f,l,r,4.673,4.673,-0.016,dark,4);
    }
    masonry(pane,8.242,10.41);
    steelBay(pane,10.41,11.767,r-l>3?4:2);
    masonry(pane,11.767,h);
    k=r;
  }
  masonry(sub(f,k,w),4.71,h);
  parapet(f,h,plinth);
  const n=new M(0x1e2b42,0.0219),c=new M(0xe2e2d7,0.219);
  f.ledge(5.56,6.221,2.454,2.938,0.011,0.094,n);
  for(const [s,z] of [['KOFFLER',2.819],['HOUSE',2.716],['VIA BANCROFT AVE',2.569]])
    sign(f,s,5.887,z,0.518,s.length>10?0.044:0.061,0.104,c);
  f.ledge(5.33,6.831,0.367,1.725,0.129,0.247,n);
  for(const u of [5.384,6.742])rod(f.at(u,0.069,0.183),f.at(u,1.826,0.183),0.028,dark,7);
  for(const [s,z,width,t] of [['569',1.472,0.391,0.156],['SPADINA CRESCENT',1.294,1.141,0.069],
    ['KOFFLER HOUSE',0.976,1.116,0.098],['VIA BANCROFT AVENUE',0.522,1.017,0.059]])
    sign(f,s,6.072,z,width,t,0.257,c);
  for(const t of [0.476,0.584])f.line(5.471,0.533,5.539,t,0.258,0.02,c);
  block(170.328,-95.809,170.602,-94.324);
  sortingBin(167.482,-100.827);
  B(164.515,-100.631,0.114,170.71,-96.738,0.176,new M(0x9b8177,0.0215));
  B(167.81,-101.407,0.099,170.694,-100.631,0.175,plinth);
  B(168.06,-103.583,0.06,172.224,-101.394,0.164,plinth);
}

// A dark steel window wrapping the Spadina corner terminates before
// the fluted brick on the long stretch around the circle.
function cornerGlass(f,h,i){
  const w=f.width;
  const n=i===8?3:2;
  masonry(f,0,0.353);
  steelBay(f,0.353,4.165,n);
  masonry(f,4.165,4.862);
  steelBay(f,4.862,8.197,n);
  masonry(f,8.197,h,1);
  for(const t of [4.266,8.393])f.ledge(0,w,t,t+0.127,-0.039,0.149,buff);
}

function avenue(f,h){
  const w=f.width,a=1.673,b=4.187;
  masonry(sub(f,0,a),0,h);
  masonry(sub(f,b,w),0,h);
  const bay=sub(f,a,b);
  masonry(bay,0,0.583);
  steelBay(bay,0.583,3.728,3);
  masonry(bay,3.728,4.758);
  steelBay(bay,4.758,7.739,3);
  masonry(bay,7.739,h);
  parapet(f,h,plinth);
  for(let j=0;j<14;j++)f.panel(b,w,0.721+j*0.237,0.744+j*0.237,0.013,seam);
}

function serviceEntry(f,h){
  const w=f.width,a=1.257,b=2.953;
  masonry(sub(f,0,a),0,3.993);
  masonry(sub(f,b,3.56),0,3.993);
  masonry(sub(f,3.56,5.99),0,0.692);
  steelBay(sub(f,3.56,5.99),0.692,3.521,3);
  masonry(sub(f,3.56,5.99),3.521,3.993);
  masonry(sub(f,5.99,w),0,3.993);
  f.ledge(a,b,0,0.179,-1.174,0.074,plinth);
  f.ledge(a,b,3.541,3.994,-1.287,0.037,plinth);
  for(const x of [a,b])f.ledge(x-0.015,x+0.017,0.167,3.583,-1.304,0.041,light);
  f.ledge(a,b,0.15,3.595,-1.251,-1.164,brick);
  f.ledge(a+0.281,b-0.264,0.142,2.399,-1.185,-1.036,dark);
  f.ledge(a+0.33,b-0.338,0.232,2.334,-1.07,-1.011,blue);
  f.ledge(a+0.486,b-0.493,2.613,2.964,-1.182,-0.914,dark);
  f.panel(a+0.502,b-0.515,2.689,2.911,-0.906,warm);
  block(198.747,-90.346,198.923,-88.574);
  for(const z of [3.993,8.471]){
    masonry(sub(f,0,2.108),z,z+4.478);
    masonry(sub(f,4.697,w),z,z+4.478);
    const mid=sub(f,2.108,4.697);
    masonry(mid,z,z+0.745);steelBay(mid,z+0.745,z+3.641,3);masonry(mid,z+3.641,z+4.478);
    for(const x of [1.215,5.622]){
      rod(f.at(x,z+2.116,0.006),f.at(x,z+2.116,0.086),0.546,buff,20);
      for(let t=0;t<4;t++){
        const X=x+0.183*Math.cos(t*Math.PI/2),m=z+2.116+0.183*Math.sin(t*Math.PI/2);
        rod(f.at(X,m,0.085),f.at(X,m,0.109),0.173,brick,9);
      }
    }
  }
  masonry(f,12.949,h,1);
}
