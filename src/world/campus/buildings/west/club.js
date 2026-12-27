// The former Primrose Club. Willcocks #163 23–40 s. Kitchen court,
// continuous screen and the south patio in #186 904–950 s. The municipal
// 138857/858 shells exclude the seasonal canopy west of the club.
import { flue, openPot, headers } from '../flues.js';
import { M,V,B,quad,rod,pole,block,group,wall,sub,glazing,shopPane,sign,
  reveal,rail,grille,frame,steel,stone,navy } from './details.js';
import { fan } from './energy.js';
import { hedge } from '../design.js';
const dark=new M(0x343232,0.379), red=new M(0x784337,0.0215),trim=new M(0xb5a38a,0.0212),
  paint=new M(0xe6dcc6,0.0218), bronze=new M(0x67543c,0.37),ivory=new M(0xdddbc8,0.0219),
  timber=new M(0x795a46,0.0218),paving=new M(0xaca49a,0.0214),pewter=new M(0xa3a2a0,0.414),
  backing=new M(0xb9ad9f,0.0214),ash=new M(0x868280,0.23),rust=new M(0x61433c,0.417),
  metal=new M(0x837461,0.43), zinc=new M(0x787775,0.391), warm=new M(0xffe7bb,1.84);
const glass=glazing(shopPane);
function plaque(){
  // The tablet is fastened to the post under the western urn.
  const f=wall(207.531,-9.467,208.223,-9.467);
  f.ledge(0,0.692,0.641,1.024,-0.014,0.042,trim);
  f.ledge(0.014,0.678,0.661,1.007,0.043,0.066,new M(0x50372e,0.446));
  sign(f,'THE FACULTY CLUB',0.346,0.871,0.572,0.054,0.074,ivory);
  sign(f,'UNIVERSITY OF TORONTO',0.346,0.758,0.601,0.037,0.074,ivory);
  B(217.508,-17.438,3.889,218.138,-17.008,4.021,bronze);
  B(217.554,-17.091,3.819,218.095,-17.016,3.896,warm);
  // The solitary bars on either side of the service steps do not cross
  // the landing used by the existing Faculty Club teleport.
  for(const x of [216.885,218.687]){
    const a=new V(x,-15.539,1.084),b=new V(x,-17.093,1.948);
    rod(a,b,0.027,dark);
    for(const p of [a,b])rod(p,new V(p.x,p.y,p.z-0.972),0.022,dark);
  }
}
function lights(f,n,h,upper=true){
  const w=f.width;
  for(let k=0;k<n;k++){
    const a=k*w/n,b=(k+1)*w/n,m=(a+b)/2,r=Math.min(0.767,0.264*(b-a));
    let y=0;
    for(const z of upper?[1.265,4.917]:[1.298]){
      const t=Math.min(z+2.312,h-0.784);
      f.panel(a,b,y,z,0,red);
      f.panel(a,m-r,z,t,0,red);
      f.panel(m+r,b,z,t,0,red);
      reveal(f,m-r,m+r,z,t,{frame:paint,depth:1.925,divisions:3,transom:0.547,blind:false});
      for(const j of [1,2,4,5])f.panel(m-r,m+r,z+(t-z)*j/6,z+(t-z)*j/6+0.025,-0.051,paint);
      f.ledge(m-r-0.127,m+r+0.122,z-0.131,z+0.037,-0.155,0.17,trim);
      f.ledge(m-0.113,m+0.113,t-0.041,t+0.297,-0.15,0.124,trim);
      y=t;
    }
    f.panel(a,b,y,h,0,red);
  }
  for(const z of [0.826,4.257,h-0.421,h-0.218])f.ledge(0,w,z,z+0.137,-0.046,0.115,trim);
}
function wing(){
  lights(wall(219.282,-21.411,219.282,-37.941),5,8.721);
  lights(wall(199.606,-25.569,199.606,-21.228),1,8.641);
  B(199.522,-25.738,0.132,200.736,-25.433,8.646,red);
  const west=wall(200.626,-51.733,200.626,-25.538);
  lights(west,7,8.621);
  B(199.606,-51.805,0.089,200.698,-34.563,0.846,trim);
  B(200.43,-51.946,0.163,211.227,-51.637,8.136,backing);
  B(211.018,-51.863,0.142,211.201,-37.737,8.562,red);
  B(211.083,-38.124,5.981,219.306,-37.717,8.621,red);
  B(211.177,-53.687,0.149,219.082,-37.916,6.263,backing);
  B(199.433,-25.622,8.531,219.441,-16.976,8.767,ash);
  B(200.389,-37.951,8.484,219.312,-25.579,8.664,ash);
  B(200.371,-51.934,8.272,211.234,-37.941,8.569,ash);
  B(211.165,-53.819,6.149,219.214,-37.622,6.311,ash);
  const rear=wall(219.221,-53.729,211.096,-53.729);
  for(const x of [1.873,5.184])rear.ledge(x-0.927,x+0.923,0.067,2.613,-0.231,0.06,frame);
  grille(rear,2.99,4.048,0.492,2.384,0.041,steel,0.112);
  block(200.414,-51.87,211.185,-49.128);block(211.15,-53.758,219.112,-49.128);
  // Twin hip ridges and the short valley behind the eastern chimney,
  // set back from the flat parapet. Roof pitches estimated from shadow.
  const slope=new M(0x878786,0.213);
  function hipped(x,y,w,d,rise){
    const half=w/2,h=8.791;
    const a=new V(x,y,h),b=new V(x+w,y,h),c=new V(x+w,y+d,h),e=new V(x,y+d,h);
    const u=new V(x+half,y+half*0.827,h+rise),v=new V(x+half,y+d-half*0.829,h+rise);
    quad(a,b,u,u,slope);quad(b,c,v,u,slope);quad(c,e,v,v,slope);quad(e,a,u,v,slope);
    for(const [p,q] of [[a,u],[b,u],[u,v],[c,v],[e,v]])rod(p,q,0.071,pewter,5);
    B(x,y,8.534,x+w,y+d,h,ash);
  }
  hipped(210.943,-30.642,8.152,11.371,2.296);
  hipped(211.552,-38.939,7.545,10.784,1.999);
  hipped(209.672,-27.18,3.464,5.033,1.199);
  for(const [x,y] of [[209.953,-21.388],[209.889,-26.417]]){
    B(x,y,8.594,x+0.672,y+1.354,10.644,red);
    B(x-0.094,y-0.092,10.583,x+0.768,y+1.468,10.814,trim);
    headers(x+0.336,y+0.677,10.434,0.336,0.677,red);
    for(const d of [0.363,0.991])openPot(x+0.337,y+d,10.811,0.162,0.246,0.261,trim,dark);
  }
  for(const x of [199.51,206.695,219.204])B(x,-25.624,8.697,x+0.138,-17.063,9.011,trim);
  B(199.466,-17.205,8.671,219.306,-17.061,8.963,trim);
  B(200.451,-51.874,8.512,200.589,-25.363,8.987,trim);
  B(200.379,-52.011,8.498,211.149,-51.894,8.798,backing);
  const pipe=wall(200.503,-37.811,208.373,-34.326);
  for(const x of [0.046,0.458])rod(pipe.at(0,8.856,x),pipe.at(pipe.width,8.856,x),0.054,zinc);
  for(let j=0;j<=8;j++)pipe.ledge(j*1.063,j*1.063+0.059,8.57,8.953,-0.041,0.576,metal);
  B(202.722,-26.714,8.421,204.089,-25.237,9.371,red);
  for(const x of [200.771,202.073,204.073,205.488])flue(x,-20.334,8.753,0.544,0.254,{metal:true,material:zinc});
  for(const [x,y,r] of [[216.212,-48.158,0.615],[216.198,-49.481,0.615],[213.221,-42.721,0.41],
    [214.877,-42.658,0.41],[217.225,-44.713,0.343]])fan(x,y,6.328,r);
  B(212.044,-52.911,6.242,213.395,-45.081,7.305,metal);
  B(212.074,-46.136,6.581,217.666,-45.158,7.571,zinc);
  B(215.639,-52.619,6.268,217.803,-51.422,7.284,pewter);
  B(216.798,-45.419,6.339,218.054,-43.174,6.997,steel);
}

function canopy(){
  // Six fabric bays. The outdoor passage remains between the west
  // edge of this enclosure and the metal cladding of 45 Willcocks.
  const left=192.985,right=200.617,v=-51.69,dy=2.855;
  B(left+0.149,-55.41,0.112,right,-25.181,0.915,new M(0x82766c,0.0216));
  for(let j=0;j<=6;j++){
    const y=v+j*dy;
    const p=new V(left,y,3.253),q=new V(right,y,4.379);
    rod(p,q,0.074,rust,5);
    rod(new V(left,y,1.887),p,0.056,dark,6);
    rod(new V(right-0.249,y,0.834),q,0.079,dark,6);
    rod(new V(left,y,2.301),new V(left+1.451,y,3.45),0.057,metal,6);
    if(j===6)continue;
    const u=new V(right,y+dy,4.379),t=new V(left,y+dy,3.253);
    quad(p,q,u,t,ivory);
    quad(new V(left,y,3.204),new V(left,y+dy,3.204),new V(right,y+dy,4.327),new V(right,y,4.327),metal);
    B(left-0.043,y,2.864,left+0.044,y+dy,3.299,rust);
    quad(p,t,new V(left,y+dy,2.273),new V(left,y,2.271),glazing(-8));
  }
  for(let j=0;j<15;j++){
    const a=-56.443+j*2.094;
    if(j<10){
      B(192.801,a,0.049,193.173,a+2.085,2.353,paving);
      for(const z of [0.388,1.759])for(const y of [a+0.183,a+1.878])
        rod(new V(192.777,y,z),new V(192.82,y,z),0.031,frame,6);
    }else{
      B(192.861,a,0.11,193.163,a+2.093,0.963,paving);
      for(let i=0;i<9;i++)B(192.909,a,0.943+i*0.188,193.027,a+2.067,1.117+i*0.188,timber);
      B(192.853,a,0.883,193.101,a+0.082,2.68,dark);
    }
    if(j===0||j===6||j===9||j===12)B(192.779,a+0.387,0.314,192.812,a+0.719,0.465,warm);
  }
  block(192.791,-56.462,193.157,-25.083);
  B(193.045,-25.303,0.125,200.673,-25.099,2.604,timber);
  block(193.013,-25.363,200.567,-25.132);
  // Chairs and empty tables inside the walled court.
  for(const x of [194.498,198.267])for(const y of [-27.377,-30.236,-33.376,-46.313,-49.274]){
    block(x-1.006,y-0.491,x+1.006,y+0.491);
    pole(x,y,0.896,1.608,0.091,dark,8);
    pole(x,y,1.604,1.687,0.569,timber,12);
    for(const s of [-1,1]){
      const u=x+s*0.807;
      B(u-0.232,y-0.233,1.349,u+0.231,y+0.247,1.419,timber);
      B(u+0.228*s-0.037,y-0.231,1.369,u+0.029+0.228*s,y+0.229,1.839,timber);
      for(const a of [-0.182,0.181])for(const b of [-0.187,0.187])pole(u+a,y+b,0.904,1.361,0.022,frame,5);
    }
  }
  // Gap at the top of the fourth tread, between the ivy return and
  // first post (#186, 910 s). Keep a clear approach past the chairs.
  for(const [a,b] of [[193.113,194.822],[196.519,205.888]]){
    const screen=wall(b,-55.289,a,-55.289);
    for(let i=0;i<15;i++)screen.ledge(0,screen.width,0.939+i*0.065,0.964+i*0.065,0,0.042,timber);
    const n=Math.ceil(screen.width/1.861);
    for(let j=0;j<=n;j++){
      const x=screen.width*j/n;
      screen.ledge(x-0.044,x+0.044,0.767,1.957,-0.067,0.129,dark);
    }
    block(a,-55.381,b,-55.197);
  }
  hedge(new V(193.511,-54.937,0.933),new V(194.471,-54.937,0.933),0.667,0.42,0x445627,7);
  hedge(new V(196.879,-54.937,0.933),new V(199.456,-54.937,0.933),0.667,0.343,0x425c28,9);
  block(199.976,-55.403,200.424,-25.371);
}

function serviceCourt(){
  // The west part of the rear wall sits back behind the garden fence.
  const f=wall(211.214,-51.982,200.403,-51.982);
  for(const x of [3.368,5.46]){
    f.ledge(x-0.932,x+0.911,0.894,3.542,-0.074,0.278,dark);
    f.ledge(x-0.851,x+0.834,0.972,3.45,0.266,0.323,frame);
    f.ledge(x+0.478,x+0.698,1.944,1.991,0.308,0.393,steel);
  }
  f.ledge(4.086,4.743,4.224,4.432,0.114,0.383,dark);
  f.ledge(4.149,4.71,4.253,4.373,0.384,0.397,warm);
  f.ledge(0,10.773,5.144,5.356,0.023,0.361,frame);
  f.ledge(0,10.773,7.914,8.273,-0.064,0.138,dark);
  B(200.446,-55.455,0.106,211.176,-51.886,0.913,paving);
  B(193.05,-56.442,0.161,209.481,-55.389,0.915,buffStone());
  B(205.551,-59.449,0.153,209.568,-56.436,0.914,stone);
  for(let j=0;j<4;j++){
    const y=-56.436-j*0.421;
    B(193.019,y-0.427,0.092,205.571,y,0.915-j*0.183,paving);
    B(193.023,y-0.433,0.866-j*0.183,205.588,y-0.395,0.899-j*0.183,ash);
  }
  B(193.024,-58.198,0.169,193.476,-55.619,1.346,paving);
  block(193.018,-58.223,193.454,-55.569);
  B(190.054,-56.822,0.078,193.014,-20.997,0.177,paving);
  for(let j=0;j<21;j++)B(190.014,-56.602+j*1.71,0.165,192.987,-56.573+j*1.71,0.182,ash);
  for(const y of [-31.815,-45.31,-52.174]){
    B(191.369,y-0.248,0.169,191.981,y+0.229,0.192,dark);
    for(let j=0;j<10;j++)B(191.399+j*0.059,y-0.224,0.191,191.423+j*0.059,y+0.211,0.201,metal);
  }
  const yellow=new M(0xe5af3c,0.19);
  B(190.043,-24.874,0.121,193.711,-13.938,0.199,paving);
  B(193.021,-25.038,0.192,193.104,-13.963,0.204,yellow);
  for(const y of [-24.124,-21.348,-18.491,-15.903])B(190.073,y,0.19,193.697,y+0.019,0.203,ash);
  for(const [x,y] of [[191.048,-21.632],[191.883,-20.691]]){
    pole(x,y,0.187,0.208,0.259,metal,14);
    pole(x,y,0.205,0.211,0.219,dark,14);
  }
  const green=new M(0x2e763d,0.0219);
  for(const y of [-19.944,-19.442]){
    B(190.203,y-0.239,0.199,190.809,y+0.239,1.417,green);
    B(190.797,y-0.181,0.281,190.825,y+0.181,1.305,dark);
    B(190.187,y-0.249,1.408,190.845,y+0.254,1.506,green);
    for(let j=-2;j<=2;j++)B(190.818,y+0.066*j-0.009,0.278,190.836,y+0.066*j+0.01,1.288,green);
  }
  block(190.197,-20.193,190.838,-19.199);
  for(const x of [192.904,193.107])pole(x,-56.424,0.156,3.188,0.047,frame,7);
}
function buffStone(){return new M(0xb0a697,0.0214);}
export function primrose(){
  group('Faculty Club / hipped roofs and six-bay patio');
  plaque();
  wing();
  canopy();
  serviceCourt();
}
