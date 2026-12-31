// 45 Willcocks. Housing over two quite different ground floor edges.
// Spadina in #93 45–94 s. The compact bay returns and the number of
// tiers are especially clear in the Toronto Society of Architects set.
// #186 904–936 s shows the east undercroft, columns and service walk.
import { lobbyBay, westDoors, casements } from './new-lobby.js';
import { M, V, B, quad, rod, pole, block, group, wall, sub, reveal, sign,
  rail, grille, stone, steel, frame, glazing, shopPane, upperPane } from './details.js';
const cladding=new M(0xabb0b1,0.416), graphite=new M(0x46474d,0.417),rim=new M(0x555558,0.331),
  milk=new M(0xc2c5c1,0.2), charcoal=new M(0x343436,0.236), dark=new M(0x25272c,0.313),
  pale=new M(0xd4d3cd,0.432), buff=new M(0xb8afa0,0.0214), shadow=new M(0x454044,0.0214),
  lamps=new M(0xffedc9,1.511),glass=glazing(shopPane), dorm=glazing(upperPane),
  copper=new M(0x884336,0.0215),burnt=new M(0x843d31,0.0215), bright=new M(0x965044,0.0215),
  plinth=new M(0xa39a8d,0.0214),nickel=new M(0x9f9c94,0.493);
const top=24.854, level=4.547, pitch=(top-level)/7, notch=level+3*pitch;
const N=-15.906, S=-71.176, cell=(N-S)/19, Y=j=>N-cell*j;

// Vary the handedness of the two lights and the projecting silver
// channel. This is the asymmetric pattern seen from Spadina, from north
// to south. In a west-facing Front the south edge has station zero.
const vents=[
  'LRRLRLRRLRLLLRRLRRL','RLLLRRLRLRLRLLLRRLL','LRLRLLLRRRLLRLRLRLL',
  'RLRR....LRLRLLRRLRL','LLLR....RLLLRLRLRRL','LRRR....LRLRRLLLRRL','LLRL....LLRLRLRLRRL'
];
function room(f,bay,tier,side=false){
  const w=f.width,z=level+pitch*tier,h=z+pitch, left=vents[tier][bay]==='L';
  const a=0.466+(bay%3===1?0.112:0),b=a+1.762,r=left?b-0.474:a+0.474;
  const l=z+0.751,t=z+2.385;
  const m=side?graphite:tier>=3?copper:bay<8?bright:burnt;
  f.panel(0,w,z,l,0,m);
  f.panel(0,a,l,t,0,m);
  f.panel(b,w,l,t,0,m);
  f.panel(0,w,t,h,0,m);
  reveal(f,a,b,l,t,{frame:rim,glass:dorm,plane:-0.127,depth:2.252,tint:0x394453,blind:side});
  if (!side) casements(f,a,b,l,t,bay,tier,left);
  f.ledge(r-0.034,r+0.032,l,t,-0.147,0.045,steel);
  const x=left?r:a,u=left?b:r;
  for(const v of [x,u])f.ledge(v-0.034,v+0.036,l-0.056,t+0.057,-0.089,0.254,pale);
  for(const s of [l-0.041,t+0.031])f.ledge(x-0.048,u+0.046,s-0.033,s+0.032,-0.107,0.25,pale);
  if((tier*17+bay*3)%7===0)f.ledge(a-0.039,b+0.046,l-0.049,l+0.021,-0.138,0.13,nickel);
}
function facingWest(){
  // The upper notch spans four rooms, not the full depth of the bar.
  for(let j=0;j<19;j++){
    const y=Y(j),v=Y(j+1);
    for(let i=0;i<7;i++){
      if(i>2&&j>=4&&j<8)continue;
      const x=i<3?(j<6?166.493:j<14?166.265:166.594):j<4?166.011:j<11?166.444:166.054;
      room(wall(x,v,x,y),j,i);
    }
  }
  for(const [j,x,u,z,h] of [[0,166.011,166.531,notch,top],[4,166.011,180.043,notch,top],
    [8,166.444,180.047,notch,top],[11,166.054,166.457,notch,top],[19,166.054,166.61,notch,top],
    [6,166.267,166.496,level,notch],[14,166.266,166.593,level,notch]]){
    const m=j===4||j===8?buff:copper;
    B(x,Y(j)-0.061,z,u,Y(j)+0.063,h,m);
  }
  for(const [a,b,x] of [[0,4,166.011],[8,11,166.444],[11,19,166.054]]){
    B(x,Y(b),notch-0.088,166.836,Y(a),notch+0.017,shadow);
    B(x-0.016,Y(b),top-0.058,166.772,Y(a),top+0.069,graphite);
  }
  // Two separate planes on the 2025 orthophoto. One narrow crossing
  // spans an open-air well. The taller housing bar is behind it.
  const f=wall(180.035,Y(8),180.035,Y(4));
  f.ledge(0,f.width,notch-0.094,notch+0.138,-0.344,13.586,stone);
  f.ledge(0,f.width,notch+0.126,notch+1.46,13.266,13.562,buff);
  f.ledge(0,f.width,notch+1.44,notch+1.541,13.221,13.614,steel);
  for(let i=0;i<4;i++){
    const z=notch+i*pitch;
    f.ledge(0,f.width,z,z+0.358,-0.177,0.146,stone);
    reveal(f,0,f.width,z+0.358,z+pitch,{divisions:8,frame:steel,transom:0.634,depth:2.411,tint:0x374044,glass:dorm});
  }
  f.ledge(0,f.width,top-0.073,top+0.138,-0.13,0.271,steel);
  const e=notch+pitch, g=wall(172.531,Y(8),172.531,Y(4));
  for(const [a,b] of [[e-0.566,e],[e+2.279,e+2.486]])
    g.ledge(0,g.width,a,b,-1.912,0.074,cladding);
  for(const face of [g,sub(g,g.width,0,-1.912)]){
    face.panel(0,g.width,e,e+2.279,0,dorm);
    for(let j=0;j<=7;j++){
      const x=g.width*j/7;
      face.ledge(x-0.039,x+0.04,e,e+2.301,-0.092,0.052,steel);
    }
    face.ledge(0,g.width,e+0.417,e+0.518,-0.07,0.074,steel);
  }
  for(const side of [Y(8),Y(4)]){
    B(179.867,side-0.068,notch,180.18,side+0.074,top,stone);
    for(let i=0;i<4;i++){
      const z=notch+i*pitch;
      B(166.381,side-0.074,z,179.988,side+0.086,z+0.061,plinth);
    }
  }
  // Short charcoal end wall above the student council entrance.
  for(let i=0;i<6;i++){
    const z=level+i*pitch,w=7.986;
    const side=wall(173.365,-79.219,173.365,-71.233);
    side.ledge(0,w,z,z+0.328,-0.24,0.067,graphite);
    room(sub(side,4.019,6.93),3,i,true);
    side.panel(0,4.019,z,z+pitch,0,graphite);side.panel(6.93,w,z,z+pitch,0,graphite);
    for(let k=1;k<5;k++)side.panel(0.752*k,0.752*k+0.018,z,z+pitch,0.011,rim);
  }
  const flank=wall(173.415,-71.162,166.522,-71.162);
  flank.panel(0,flank.width,level,top,-2.503,copper);
  flank.panel(0,1.281,level,top,0,copper);flank.panel(3.497,flank.width,level,top,0,copper);
  for(const z of [level,notch,top-0.09])flank.ledge(0,flank.width,z,z+0.083,-0.252,0.049,rim);
  for(let k=0;k<7;k++){
    const z=level+pitch*k;
    flank.panel(1.28,3.498,z,z+0.711,0,copper);
    flank.panel(1.28,3.498,z+2.373,z+pitch,0,copper);
    reveal(flank,1.281,3.497,z+0.711,z+2.373,{plane:-0.082,frame:rim,glass:dorm,divisions:2});
  }
}

function curtain(f,a,b,l,h,n,t=0.603,interior=false){
  const w=b-a;
  reveal(f,a,b,l,h,{divisions:n,frame:nickel,transom:t,depth:interior?4.442:2.66,
    blind:false,plane:-0.084,glass:interior?glass:dorm,tint:interior?0x4b3c32:0x32414b});
  for(let k=0;k<=n;k++){
    const x=a+w*k/n;
    f.ledge(x-0.028,x+0.028,l,h,-0.143,0.056,interior?pale:rim);
  }
  if(t)f.ledge(a,b,l+(h-l)*t-0.03,l+(h-l)*t+0.033,-0.114,0.031,steel);
  if(!interior)return;
  // A warm timber reveal, sill and track beneath the floor above.
  f.ledge(a,b,l-0.024,l+0.027,-4.116,0.024,plinth);
  f.ledge(a,b,h-0.24,h-0.176,-3.27,-2.21,new M(0x80553f,0.0218));
  f.ledge(a+0.379,b-0.379,h-0.301,h-0.236,-2.823,-2.671,lamps);
  for(let k=0;k<n;k+=3){
    const x=a+w*(k+0.5)/n;
    f.ledge(x-0.12,x+0.12,l,h,-3.876,-3.378,buff);
  }
}
function leaves(f,x,n){
  const a=x-n*0.539,b=x+n*0.539;
  curtain(f,a,b,0.171,4.236,n,0.569,true);
  for(let j=0;j<n;j++){
    const u=a+1.078*j;
    for(const t of [u+0.056,u+1.023])f.ledge(t-0.048,t+0.048,0.175,2.553,-0.119,0.071,pale);
    f.ledge(u,u+1.078,0.18,0.358,-0.086,0.073,pale);
    f.ledge(u,u+1.078,2.419,2.557,-0.099,0.073,pale);
    const v=u+(j%2?0.909:0.165);
    rod(f.at(v,1.019,0.169),f.at(v,1.63,0.169),0.02,nickel,6);
    for(const t of [1.115,1.531])rod(f.at(v,t,-0.038),f.at(v,t,0.183),0.019,nickel,5);
  }
}
function westLobby(){
  const f=wall(168.569,-71.197,168.569,-26.669);
  B(166.308,-71.162,4.414,177.881,-26.449,4.562,shadow);
  const n=8;
  const dy=(f.width-6.585)/n;
  for(let j=0;j<=n;j++){
    const x=6.585+dy*j;
    f.ledge(x-0.277,x+0.278,0.15,level,0.46,1.836,buff);
    for(let k=1;k<4;k++)f.panel(x-0.27,x+0.272,k*1.118,k*1.118+0.017,1.851,plinth);
    const v=f.at(x,0);
    block(166.716,v.y-0.278,168.123,v.y+0.278);
    if(j<n){
      const l=x+0.016,r=x+dy-0.016;
      curtain(f,l,r,0.662,4.42,3,0.438,true);
      lobbyBay(f,l,r,j);
      f.ledge(l,r,0.092,0.691,-1.138,1.811,buff);
      f.ledge(l,r,0.64,0.736,1.297,1.874,plinth);
    }
  }
  const mid=3.353;
  leaves(f,mid,4);
  westDoors(f);
  for(const [a,b] of [[0,mid-2.156],[mid+2.156,6.585]])curtain(f,a,b,0.167,4.417,1,0.59,true);
  f.ledge(mid-2.155,mid+2.156,4.227,4.482,-0.364,0.029,graphite);
  B(166.418,-71.493,0.073,167.471,-70.939,level,buff);
  B(163.532,-72.104,0.122,169.064,-64.725,0.181,new M(0xb1aaa2,0.0216));
  B(165.179,-72.184,0.167,166.214,-64.667,0.187,graphite);
  B(163.51,-71.276,0.171,167.94,-70.428,0.19,graphite);
  block(168.412,-71.214,168.675,-26.47);
  const r=wall(173.31,-79.247,173.31,-71.151);
  B(166.691,-79.304,0.09,173.492,-71.124,0.181,plinth);
  for(let j=0;j<5;j++){
    const a=r.width*j/5,b=r.width*(j+1)/5;
    curtain(r,a,b,0.169,level,1,0.544,true);
    r.ledge(a+0.051,b-0.043,0.238,2.497,-0.099,0.007,milk);
  }
  const letter=wall(173.27,-74.656,173.27,-71.337);
  // The lettering in the frosting reads vertically.
  const vertical=(text,x)=>{
    for(const [j,c] of [...text].entries())if(c!==' ')sign(letter,c,x,2.353-0.139*j,0.105,0.104,0.029,graphite);
  };
  vertical('NEW COLLEGE',1.002);
  vertical('STUDENT COUNCIL',1.267);
  B(168.547,-71.339,0.086,173.37,-71.125,4.399,graphite);
  B(166.607,-72.001,0.13,173.365,-71.217,0.787,stone);
  block(173.27,-79.169,173.443,-71.17);
  block(168.571,-71.501,173.374,-71.171);
  // Main concrete crosswalk across the grass to the curb.
  B(160.532,-70.31,0.049,164.761,-66.908,0.166,buff);
}

function screen(f,a,b,z,h,vertical=false){
  f.ledge(a,b,z,h,-0.11,0.009,graphite);
  for(let x=a+0.518;x<b;x+=vertical?0.538:1.373)f.panel(x,x+0.022,z,h,0.017,dark);
  for(let y=z+0.783;y<h;y+=vertical?2.81:0.823)f.panel(a,b,y,y+0.017,0.019,dark);
}
function eastRooms(){
  const f=wall(190.159,-20.941,190.159,-79.539);
  const dx=f.width/18;
  for(let j=0;j<18;j++){
    const x=j*dx,u=x+dx;
    for(let i=0;i<7;i++){
      if(i<2&&j>=10&&j<=14)continue;
      const z=level+i*pitch;
      if(i===0&&j>=5&&j<=9){
        screen(f,x,u,z,z+pitch);continue;
      }
      // Blue-grey ribbon glazing with a silver panel on each slab.
      const l=z+0.156,h=z+pitch-0.724;
      const t=j%4===2?3:2;
      reveal(f,x,u,l,h,{glass:dorm,frame:rim,divisions:t,transom:0,depth:1.956,tint:0x344452});
      f.ledge(x,u,z-0.027,l+0.002,-0.156,0.053,cladding);
      f.ledge(x,u,h,z+pitch,-0.191,0.074,cladding);
      f.panel(x+0.033,u-0.013,h+0.069,h+0.089,0.088,pale);
      if((j+i)%3===0)f.panel(x+0.022,x+dx/2-0.038,l+(h-l)*0.744,l+(h-l)*0.744+0.051,-0.027,steel);
    }
    if(j%2===0||j===15){
      const l=j>=10&&j<=14?level+pitch*2:level;
      f.ledge(x-0.071,x+0.061,l,top,-0.184,0.217,pale);
    }
  }
  f.ledge(0,f.width,top-0.137,top+0.089,-0.239,0.085,cladding);
  const a=dx*10,b=dx*15,t=level+pitch*2;
  f.ledge(a,b,t-0.117,t+0.171,-4.513,0.361,buff);
  f.ledge(a,b,level-0.387,level+0.181,-4.477,0.352,stone);
  for(const x of [a,b])f.ledge(x-0.101,x+0.127,level,t+0.083,-4.584,0.361,pale);
  for(const z of [level,level+pitch]){
    const back=sub(f,a,b,-4.423);
    curtain(back,0,back.width,z,z+pitch-0.323,9,0.655);
    back.ledge(0,back.width,z+pitch-0.324,z+pitch+0.021,-0.211,0.048,shadow);
  }
  f.ledge(a,b,level,level+0.748,-0.112,0.223,buff);
  f.panel(a,b,level+0.742,level+1.341,0.111,glazing(-8));
  rail(f,a+0.077,b-0.076,level+0.426,level+0.426,0.173,steel,12);
  for(const x of [a+4.994,b-5.039]){
    const p=f.at(x,0,-1.097);
    pole(p.x,p.y,0.156,t,0.281,buff,16);
    block(p.x-0.264,p.y-0.264,p.x+0.264,p.y+0.264);
  }
  for(const j of [1,2,3,5,6,7,8,9])f.ledge(a+0.067,b-0.147,4.113,4.163,-0.322*j,-0.31*j,steel);
}

function eastLobby(){
  const lower=wall(189.789,-23.061,189.789,-53.494);
  const l=14.376,r=25.444;
  screen(lower,0,l,0.052,4.511);
  screen(lower,r,lower.width,0.052,4.511);
  screen(lower,l,r,0.052,0.864);
  screen(lower,l,r,1.412,4.511);
  for(let j=0;j<2;j++){
    const a=l+(r-l)*0.5*j,b=a+(r-l)*0.5;
    lower.panel(a,a+0.415,0.864,1.412,0,graphite);
    lower.panel(b-0.409,b,0.864,1.412,0,graphite);
    reveal(lower,a+0.415,b-0.409,0.864,1.412,{frame:dark,divisions:2,depth:1.376,plane:-0.114,blind:false,glass:dorm});
    lower.ledge(a+0.419,b-0.416,0.865,0.977,-0.233,-0.041,milk);
  }
  for(const x of [0.262,1.367,11.44,12.545]){
    lower.ledge(x,x+1.088,0.153,2.719,0.019,0.051,dark);
    lower.panel(x+0.059,x+1.043,0.222,2.661,0.059,graphite);
    const u=x+((x<1||x===11.44)?0.857:0.136);
    lower.ledge(u,u+0.059,1.236,1.529,0.049,0.113,steel);
    lower.panel(u-0.009,u+0.163,1.887,2.181,0.068,x===1.367?new M(0xd8a64a,0.0219):milk);
  }
  for(const [a,b] of [[3.056,7.386],[7.495,11.103],[25.683,29.915]]){
    grille(lower,a,b,0.315,3.947,0.041,dark,0.108);
    lower.ledge(a-0.083,b+0.059,0.221,0.315,0.021,0.206,graphite);
  }
  B(188.875,-53.689,0.076,189.795,-53.382,4.532,graphite);
  B(185.214,-53.507,4.295,190.212,-22.778,4.551,charcoal);
  const front=wall(186.688,-53.519,186.688,-69.782);
  B(186.59,-69.918,0.087,190.15,-53.338,0.172,plinth);
  B(186.666,-69.943,0.142,190.154,-69.794,4.414,charcoal);
  B(186.642,-53.608,0.076,189.874,-53.382,4.402,charcoal);
  block(186.61,-69.864,186.749,-53.588);
  block(186.714,-69.932,190.172,-69.793);
  block(186.7,-53.574,189.855,-53.416);
  // Three entrance leaves sit between the two concrete piers.
  curtain(front,0,6.517,0.147,4.289,5,0.556,true);
  leaves(front,8.134,3);
  curtain(front,9.751,16.282,0.147,4.287,5,0.556,true);
  for(const u of [1.711,5.547,10.539,14.024]){
    front.ledge(u-0.177,u+0.183,4.133,4.227,0.718,1.148,lamps);
    front.ledge(u-0.215,u+0.218,4.217,4.331,0.679,1.187,dark);
  }
  // A narrower charcoal return at the south end. The first high
  // horizontal light is continuous above a small bicycle alcove.
  const end=wall(190.169,-69.812,190.169,-79.541);
  screen(end,0,end.width,0.039,4.549,true);
  grille(end,1.572,4.373,0.956,3.992,0.041,dark,0.121);
  const rear=wall(190.17,-79.536,173.341,-79.536);
  screen(rear,0,rear.width,0.13,4.647);
  for(let j=0;j<3;j++){
    const a=1.167+5.062*j;
    grille(rear,a,a+3.258,0.369,3.978,0.069,charcoal,0.101);
  }
  for(let j=0;j<7;j++){
    const z=level+pitch*j;
    const w=rear.width,b=4.413;
    rear.panel(0,b,z,z+pitch,0,graphite);
    if(j<6)rear.panel(b,w,z,z+pitch,0,graphite);
    else rear.panel(b,11.219,z,z+pitch,0,graphite);
    for(let u=0.743;u<(j===6?11.18:w);u+=0.755)rear.panel(u,u+0.018,z,z+pitch,0.013,dark);
    rear.panel(0,j===6?11.219:w,z,z+0.023,0.018,dark);
  }
  // Roof steps down one storey above the west end of this return.
  B(178.844,-79.567,level+6*pitch,179.012,-71.187,top,graphite);
  B(185.559,-25.399,0.091,189.896,-23.017,level,graphite);
  block(189.663,-53.459,189.873,-22.914);
  block(189.95,-79.459,190.17,-69.78);
  block(173.269,-79.569,190.135,-79.463);
}

function plant(){
  const roof=new M(0x8e8982,0.0213);
  // The two roof wells have separate parapets. Do not cover the open
  // south court with a single coplanar plate.
  const deck=(x,y,u,v,z=top)=>B(x,y,z-0.145,u,v,z,roof);
  deck(166.483,Y(4),185.503,-19.603);
  deck(166.479,-19.615,171.77,-15.864);
  deck(185.456,-20.109,190.245,-15.888);
  deck(180.028,Y(8),190.179,Y(4));
  deck(185.418,Y(4),190.15,-19.649);
  deck(166.083,-57.463,190.171,Y(8));
  deck(166.052,-71.215,178.41,-57.461);
  deck(183.615,-71.224,190.154,-57.461);
  deck(178.408,-71.218,183.62,-68.776);
  deck(178.942,-79.561,190.172,-71.153);
  deck(173.219,-79.29,178.966,-71.003,level+6*pitch);
  B(180.002,Y(8),top-0.076,180.231,Y(4),top+0.32,pale);
  for(const x of [166.538,190.005])B(x,-53.899,top-0.035,x+0.148,-40.02,top+0.187,cladding);
  const y=-57.463,v=-68.774;
  B(178.417,v,11.591,183.623,y,11.838,buff);
  for(const [x,t,u,r] of [[178.411,y,178.411,v],[183.623,y,178.411,y],[183.623,v,183.623,y],[178.411,v,183.623,v]]){
    const f=wall(x,t,u,r);
    screen(f,0,f.width,11.641,top-0.051);
    f.ledge(0,f.width,top-0.034,top+0.17,-0.12,0.107,pale);
    for(let j=0;j<4;j++){
      const z=13.721+2.745*j;
      if(f.width<10&&t!==y)continue;
      f.ledge(0.634,f.width-0.636,z,z+1.683,0.013,0.148,dark);
      f.panel(0.703,f.width-0.712,z+0.056,z+1.631,0.156,dorm);
      for(let a=0.729;a<f.width-0.799;a+=1.348)f.panel(a,a+0.063,z,z+1.693,0.179,cladding);
    }
  }
  // West mechanical housing, narrow rooflight and the white return
  // duct around the smaller court. No exposed fans are evident here.
  B(171.312,-59.427,24.723,176.417,-39.441,26.868,buff);
  B(171.171,-59.528,26.839,176.55,-39.309,27.073,cladding);
  for(const y of [-59.437,-49.419,-39.389])B(171.171,y-0.058,27.042,176.541,y+0.061,27.177,graphite);
  B(177.441,-53.704,24.794,179.712,-42.119,25.27,steel);
  for(let j=0;j<6;j++){
    const v=-53.596+1.913*j;
    B(177.482,v,25.264,179.671,v+1.787,25.296,graphite);
    for(const s of [-1,1]){
      const p=(a,b)=>new V(178.568+a*s,v+b,25.774-a*0.429);
      quad(p(0,0),p(1.039,0),p(1.039,1.783),p(0,1.783),dorm);
      for(const b of [0,1.783])rod(p(0,b),p(1.039,b),0.069,pale,5);
    }
  }
  for(const [x,y,u,v] of [[184.431,-42.127,184.431,-55.564],[184.431,-55.564,177.376,-55.564],
    [177.376,-55.564,177.376,-68.633],[177.376,-68.633,174.129,-68.633],[174.129,-68.633,174.129,-59.179]]){
    const f=wall(x,y,u,v);
    f.ledge(-0.31,f.width+0.31,25.221,26.019,-0.514,0.514,pale);
    for(let j=0.611;j<f.width;j+=1.428){
      f.ledge(j,j+0.048,25.174,26.038,-0.536,0.536,cladding);
      f.ledge(j-0.023,j+0.094,24.816,25.233,-0.384,0.384,rim);
    }
  }
}

export function collegeResidence(){
  group('New College III / Spadina red brick rooms and recessed terrace');
  facingWest();
  westLobby();
  group('New College III / silver east court and deep entrance');
  eastRooms();
  eastLobby();
  plant();
  const doo=wall(166.94,-20.728,171.344,-20.728);
  sign(doo,'WILLIAM DOO AUDITORIUM',2.224,3.411,2.922,0.139,0.092,milk);
  sign(doo,'BASEMENT',2.224,3.157,1.116,0.117,0.096,milk);
  // The two piers by the entrance stand apart. The transparent corner
  // between them must remain visible from the Willcocks path.
  const corner=wall(166.272,-20.814,166.272,-15.982);
  curtain(corner,0,corner.width,0.116,4.447,4,0.593,true);
  B(166.315,-20.914,0.171,166.969,-20.573,4.492,buff);
  B(171.211,-20.777,0.157,171.59,-16.611,4.458,buff);
  B(166.521,-20.768,0.105,171.522,-20.716,0.184,stone);
  B(166.501,-16.114,4.558,171.73,-15.89,top,copper);
  B(171.428,-19.865,4.583,171.702,-15.893,top,copper);
  B(166.271,-26.96,0.164,166.573,-21.044,level,buff);
  B(166.208,-26.946,0.163,166.232,-21.311,0.768,stone);
  const sidewalk=wall(166.211,-26.818,166.211,-21.101);
  curtain(sidewalk,0,sidewalk.width,0.785,4.451,5,0.618,true);
  B(170.889,Y(4),4.558,171.861,-19.308,top,copper);
  B(171.698,Y(4),4.587,185.529,Y(4)+0.237,top,charcoal);
  screen(wall(190.165,-15.946,190.165,-20.951),0,5.018,8.536,24.811,true);
}
