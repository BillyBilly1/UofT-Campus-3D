import { scene } from '../../../../engine/geometry/context.js';
import { M, V, B, quad, rod, pole, frame, black, steel, chalk, zinc, stone, mortar, navy, gravel,
  wall, sub, sign, postSign, reveal, shop, rail, grille, parapet, block, group, glazing, shopPane } from './details.js';
import { emitter } from '../design.js';

const clinker=new M(0x6a4136,0.0215), weathered=new M(0x95856f,0.0214), precast=new M(0xc4b79d,0.0214),
  buff=new M(0xc0ac83,0.0215),dark=new M(0x535048,0.33),light=new M(0xffefcf,1.65),
  commons=new M(0x995340,0.0215),quoin=new M(0xbba986,0.0216),asphalt=new M(0x676460,0.0213);

function laneLights(f,z,pitch){
  for(let x=1.3;x<f.width-0.31;x+=pitch){
    f.ledge(x-0.312,x+0.312,z-0.02,z+0.117,-0.08,0.217,frame);
    f.ledge(x-0.231,x+0.231,z-0.103,z-0.019,0.013,0.187,light);
    emitter(f.at(x,z-0.191,0.414),6.148,3.842,0xffe2af,2);
  }
}

// #174 northbound. The low service wing has square lights in a dark
// brick wall. The off-white brick walk opposite belongs to Bahen.
function serviceWing(f,i,z,h){
  const w=f.width;
  if(i===1){
    const pitch=w/15;
    for(let j=0;j<15;j++){
      const x=pitch*(j+0.5);
      if(j===6){
        f.panel(x-pitch/2,x+pitch/2,0,0.14,0,weathered);
        f.ledge(x-0.756,x+0.756,0.14,2.781,-0.042,0.04,frame);
        f.panel(x-pitch/2,x-0.71,0,2.792,0,clinker);
        f.panel(x+0.71,x+pitch/2,0,2.792,0,clinker);
        f.panel(x-pitch/2,x+pitch/2,2.78,h,0,clinker);
        continue;
      }
      f.panel(x-pitch/2,x+pitch/2,z,2.094,0,clinker);
      f.panel(x-pitch/2,x-0.307,2.094,2.618,0,clinker);
      f.panel(x+0.307,x+pitch/2,2.094,2.618,0,clinker);
      reveal(f,x-0.307,x+0.307,2.094,2.618,{frame:steel,tint:0x624a31,plane:-0.133,blind:false,depth:0.793});
      if(j%5!==3)f.panel(x-0.241,x+0.241,2.156,2.566,-0.784,new M(0xcc9e68,1.3));
      f.panel(x-pitch/2,x+pitch/2,2.618,h,0,clinker);
    }
    f.ledge(0,w,4.205,4.469,-0.131,0.318,weathered);
    f.ledge(0,w,4.491,4.57,0.021,0.251,steel);
    laneLights(f,3.719,7.43);
  }else if(i===0){
    f.panel(0,w,z,h,0,clinker);
    for(const x of [w*0.22,w*0.773]){
      f.ledge(x-2.041,x+2.041,0.071,3.97,0,0.064,zinc);
      for(let t=0.22;t<3.851;t+=0.228)f.panel(x-2.041,x+2.041,t,t+0.026,0.077,frame);
      f.ledge(x-2.273,x+2.273,3.956,4.214,-0.084,0.922,steel);
    }
    f.ledge(0,w,h-0.624,h-0.204,-0.107,0.106,weathered);
  }else{
    const n=Math.round(w/4.427);
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n;
      f.panel(a,b,z,1.271,0,clinker);
      f.panel(a+0.08,b-0.08,1.271,2.777,-0.481,dark);
      f.ledge(a,b,2.777,h,-0.543,0.161,clinker);
      f.ledge(a,a+0.381,z,h,-0.55,0.172,weathered);
      f.ledge(b-0.38,b,z,h,-0.55,0.172,weathered);
      if(i===3)grille(f,a+0.38,b-0.38,1.293,2.801,-0.19,frame,0.14);
      else reveal(f,a+0.33,b-0.33,1.269,2.801,{frame,divisions:3,plane:-0.125});
    }
  }
  parapet(f,h,frame);
}

function fenestration(f,a,b,z,h,pitch=1.285){
  if(b-a<0.11)return;
  // Split each continuous strip into actual rooms, with near-black
  // intermediate jambs. Breaks in the blinds stay aligned with mullions.
  const n=Math.max(1,Math.round((b-a)/pitch)),dx=(b-a)/n;
  for(let j=0;j<n;j+=4){
    const k=Math.min(4,n-j),x=a+dx*j;
    reveal(f,x,x+dx*k,z,h,{frame,divisions:k,plane:-0.24,depth:1.82,sill:false,tint:0x263737});
    if(j%12===0)f.panel(x+0.046,x+dx-0.05,z+0.044,h-0.055,-0.418,new M(0x725f48,0.172));
  }
  f.ledge(a,b,z-0.068,z+0.017,-0.492,0.049,zinc);
}

// 215 Huron. The tall volume sits on the western service plinth. The
// north wall has one separate column of windows at the Huron end.
function offices(f,i,z,h){
  if(i===0 && f.width>25)f=wall(350.8,-308.62,313.32,-308.77);
  const w=f.width,west=i===4,north=i===5,alley=i===6;
  if(i===1||i===2||i===3){
    f.panel(0,w,z,4.23,0,weathered);
    if(w>4.88)grille(f,0.544,w-0.546,1.806,3.455,0.036,zinc,0.156);
    parapet(f,4.23,gravel);
    return;
  }
  if(z<3.27){
    if(alley){
      f.panel(0,w,0,2.43,-1.176,black);
      for(const [a,b] of [[1.1,4.311],[5.312,16.381],[17.04,w-0.276]]){
        f.panel(a,b,0.077,2.392,-0.677,new M(0xe7d9ac,-1.467));
        f.panel(a,b,0.839,0.921,-0.631,black);
        for(let x=a+0.54;x<b;x+=1.236)f.ledge(x,x+0.054,0.12,2.342,-0.69,-0.565,frame);
      }
      f.panel(0,w,0,2.386,-0.461,glazing(shopPane));
      f.ledge(0,w,2.34,3.347,-1.307,0.053,weathered);
      // Cast concrete lattice with fully open cells.
      for(let j=0;j<=4;j++)f.ledge(0,w,j*0.574,0.098+j*0.574,-0.29,0.048,weathered);
      const count=Math.ceil(w/0.652);
      for(let j=0;j<=count;j++){
        const x=j*w/count;
        f.ledge(x-0.052,x+0.052,0,2.426,-0.309,0.048,weathered);
      }
      laneLights(f,3.311,6.18);
    }else{
      const door=i===0?16.04:west?(-297.9-f.o.y)/f.u.y:-10;
      if(door>2.8){
        f.ledge(door-2.831,door+2.831,3.074,3.322,-0.57,1.802,weathered);
        shop(sub(f,door-2.52,door+2.52,-0.346),0.167,3.116,[2.52],black);
      }
      for(const [a,b] of (door>0?[[0,door-2.52],[door+2.52,w]]:[[0,w]])){
        f.panel(a,b,0,0.91,0,buff);
        fenestration(f,a,b,0.91,2.766);
        f.ledge(a,b,2.766,3.337,-0.486,0.071,buff);
      }
      for(let j=0;j<=Math.round(w/4.29);j++){
        const x=w*j/Math.round(w/4.29);
        if(Math.abs(x-door)>2.36)f.ledge(x-0.24,x+0.24,0,3.347,-0.391,0.179,precast);
      }
      if(west){
        f.ledge(door-2.79,door+2.79,0.033,0.168,-0.41,5.018,stone);
        sign(f,'215',door,3.109,0.626,0.168,1.816,black);
      }
    }
  }
  const pitch=(h-3.32)/8;
  for(let j=0;j<8;j++){
    const a=3.32+j*pitch,b=a+pitch,l=a+0.836,t=l+1.639;
    if(z>b-0.129)continue;
    f.ledge(0,w,Math.max(z,a),l,-0.36,alley?0.069:0.011,alley?weathered:buff);
    f.ledge(0,w,Math.max(z,t),b,-0.432,alley?0.071:0.01,alley?weathered:buff);
    if(z>=t)continue;
    const edge=north?4.388:west?0.91:alley?0.463:2.98;
    const end=w-(north?1.742:west?3.882:alley?0.358:2.14);
    if(north){
      f.panel(0,1.346,l,t,0,buff);
      f.panel(2.839,edge,l,t,0,buff);
      reveal(f,1.346,2.839,l,t,{frame,plane:-0.202});
    }else f.panel(0,edge,l,t,0,alley?weathered:buff);
    f.panel(end,w,l,t,0,alley?weathered:buff);
    fenestration(f,edge,end,Math.max(l,z),t,1.415);
    if(j%2===0)f.panel(0,w,b-0.044,b,0.076,gravel);
  }
  parapet(f,h,precast);
}

export function studentRear(f,id,i,z,h){
  if(id===138741&&(i===12||i===13))return;
  const w=f.width;
  if(w<1.276||h-z<1.373){f.panel(0,w,z,h,0,commons);return}
  const floors=id===138738?5:id===138741?5:4;
  const n=Math.max(1,Math.round(w/3.944));
  for(let j=0;j<floors;j++){
    const a=h*j/floors,b=a+h/floors;
    if(b<=z+0.119)continue;
    const lo=Math.max(z,a+0.934),hi=b-0.636;
    if(hi-lo<0.532){f.panel(0,w,z,b,0,commons);continue}
    f.panel(0,w,Math.max(a,z),lo,0,commons);
    f.panel(0,w,hi,b,0,commons);
    for(let k=0;k<n;k++){
      const l=w*k/n,r=w*(k+1)/n,x=(l+r)/2;
      if(id===138740||id===138739&&i<3){
        f.panel(l,r,lo,hi,0,commons);
        if(w>3.18)grille(f,x-1.031,x+1.031,lo,hi-0.118,0.027,frame,0.128);
        continue;
      }
      const margin=(r-l)*0.204,t=l+margin,u=r-margin;
      f.panel(l,t,lo,hi,0,commons);
      f.panel(u,r,lo,hi,0,commons);
      reveal(f,t,u,lo,hi,{frame:black,divisions:2,transom:0.744,plane:-0.137,depth:1.38});
      f.ledge(x-0.107,x+0.107,lo,hi,-0.174,0.055,commons);
      f.ledge(t-0.052,u+0.052,lo-0.102,lo+0.019,-0.233,0.122,quoin);
    }
    if(j===1||j===floors-1)f.ledge(0,w,b-0.239,b-0.071,-0.054,0.205,quoin);
  }
  parapet(f,h,quoin);
}
export function huron(f,id,i,z,h){
  if(id===137743)serviceWing(f,i,z,h);
  else offices(f,i,z,h);
}

function courtyardLane(){
  const f=wall(350.42,-308.43,350.42,-248.89);
  // #174 145–179 s: service trench, dark gratings, inset doors, yellow
  // emergency box. Gratings remain on the narrow walk, not in the wall.
  f.ledge(0,59.41,0.013,0.172,-4.379,-0.308,stone);
  for(let k=0;k<80;k++)f.ledge(k*0.741,k*0.741+0.014,0.166,0.176,-4.39,-0.71,gravel);
  for(let u=0.914;u<4.36;u+=0.659)f.ledge(0,59.41,0.169,0.176,-u,-u+0.013,gravel);
  for(const [a,b] of [[18.41,19.66],[22.41,55.31]]){
    rail(f,a,b,0.171,0.171,-0.789,frame,Math.ceil((b-a)/1.441));
    f.ledge(a,b,0.046,0.171,-0.71,0.411,dark);
    for(let j=a;j<b;j+=0.341)f.ledge(j,j+0.021,0.181,1.09,-0.797,-0.765,frame);
    block(351.18,a-308.43,351.24,b-308.43);
  }
  // The doorway is below grade at the north end of the parking screen.
  const s=wall(350.743,-285.577,350.743,-288.631);
  s.ledge(0,3.052,0.141,2.246,0.038,0.123,black);
  s.panel(0.357,2.72,0.211,2.231,0.143,new M(0xdfba83,-1.468));
  for(const u of [0.478,1.488,2.587])s.ledge(u,u+0.074,0.2,2.241,0.146,0.217,zinc);
  rail(s,0,2.976,0.186,0.188,0.431,frame,4);
  for(const [a,b] of [[20.572,28.17],[35.678,41.773],[46.108,52.924]]){
    f.ledge(a,b,0.173,0.183,-4.176,-1.234,dark);
    for(let u=a;u<b;u+=0.109)f.ledge(u,u+0.018,0.182,0.189,-4.163,-1.235,steel);
    for(let u=1.451;u<4.126;u+=0.244)f.ledge(a,b,0.186,0.192,-u,-u+0.021,zinc);
  }
  const q=wall(354.832,-248.79,354.832,-307.91);
  q.ledge(13.096,13.79,1.241,2.134,-0.246,0.329,new M(0xe3ae35,0.37));
  q.panel(13.175,13.744,1.391,1.941,0.356,frame);
  for(let i=0;i<7;i++)q.ledge(13.209,13.738,1.406+i*0.064,1.422+i*0.064,0.352,0.367,steel);
  rod(q.at(13.434,0.02,0.145),q.at(13.434,1.39,0.145),0.038,steel,6);
  // Apron facing the south lobby. A separate light well and grates
  // stand beside the trees along the north rim of the square.
  B(352.16,-318.391,0.012,383.49,-308.057,0.163,asphalt);
  B(382.73,-326.96,0.038,400.48,-317.19,0.174,asphalt);
  for(let i=0;i<51;i++)B(352.29+i*0.614,-318.397,0.161,352.304+i*0.614,-308.17,0.167,mortar);
  for(let i=0;i<16;i++)B(352.19,-318.264+i*0.63,0.157,383.43,-318.25+i*0.63,0.171,mortar);
}

function commonsRoof(){
  // Planted strips and solar panels are distinct in the 2025 city view.
  for(let i=0;i<9;i++){
    const y=-376.81+i*3.671;
    if(y> -342)continue;
    B(314.32,y,19.515,323.084,y+2.179,19.807,gravel);
    for(let j=0;j<3;j++)B(314.443,y+0.12+j*0.659,19.802,322.91,y+0.719+j*0.659,19.893,
      new M([0x717956,0x615f44,0x858359][(i+j)%3],0.0217));
  }
  for(const [x,y,h] of [[339.13,-342.74,19.026],[336.98,-355.11,14.191],[328.227,-369.02,19.548]]){
    B(x,y,h-0.032,x+4.624,y+2.671,h+1.149,steel);
    for(let i=0;i<2;i++){
      pole(x+1.13+2.198*i,y+1.326,h+1.122,h+1.24,0.895,frame,12);
      pole(x+1.13+2.198*i,y+1.326,h+1.241,h+1.276,0.281,steel,8);
    }
  }
  // These inclined PV sheets sit just above an already covered roof.
  // Export their upward faces into the same indexed surface as the roof
  // for the distant view, shadows and flight. Leave the row gaps open.
  const first=scene.v.length;
  for(let j=0;j<5;j++){
    const y=-377.217+j*2.743;
    B(332.96,y,19.521,342.44,y+2.162,19.849,steel);
    for(let i=0;i<8;i++){
      const x=333.03+i*1.177;
      quad(new V(x,y,19.862),new V(x+1.133,y,19.862),new V(x+1.133,y+2.105,20.167),new V(x,y+2.105,20.167),new M(0x38465a,0.43));
    }
  }
  if(scene.currentCity)(scene.currentCity.roofRuns??=[]).push([first,scene.v.length]);
}

export function huronSite(){
  group('215 Huron / courts and shared service walk');
  courtyardLane();
  serviceDetail();
  B(319.03,-299.578,32.045,343.122,-292.073,34.57,weathered);
  B(318.943,-299.673,34.558,343.21,-291.97,34.711,gravel);
  B(319.22,-292.287,32.04,324.36,-287.64,34.51,buff);
  grille(wall(343.14,-299.59,319.06,-299.59),0.923,23.06,32.773,34.19,0.078,steel,0.167);
  B(345.39,-295.73,32.068,347.714,-289.86,33.431,steel);
  for(const y of [-294.46,-291.323])pole(346.52,y,33.414,33.597,0.921,frame,12);
  B(320.89,-324.81,0.027,349.92,-308.619,0.149,asphalt);
  B(331.16,-314.63,0.041,337.13,-308.562,0.171,stone);
  for(let x=321.32;x<350;x+=2.706)B(x,-324.72,0.138,x+0.061,-319.01,0.154,chalk);
  for(const [x,y] of [[341,-253.22],[336.61,-270.99],[329.573,-261.78],[348.16,-278.241]]){
    B(x-0.647,y-0.62,5.399,x+0.647,y+0.62,5.979,steel);
    pole(x,y,5.932,6.073,0.537,dark,10);
  }
  commonsRoof();
}

export function officesRoof(p){
  // The parcel includes the single-storey southwest projection. The
  // straight south edge of the upper roof is visible in both aerials.
  const P=(i,z)=>new V(p.p[i].x,p.p[i].y,z);
  quad(P(0,p.height),P(6,p.height),P(5,p.height),P(4,p.height),gravel);
  quad(P(1,4.23),P(4,4.23),P(3,4.23),P(2,4.23),asphalt);
  B(314.434,-313.39,4.214,319.753,-312.886,4.361,steel);
}

function serviceDetail(){
  // The pale tab of the neighbouring door faces the lower steps.
  B(350.151,-254.78,0.051,351.613,-249.53,2.693,new M(0x374653,0.37));
  block(350.151,-254.78,351.613,-249.53);
  const end=wall(351.61,-249.53,351.61,-254.78);
  for(let t=0.171;t<5.181;t+=0.246)end.ledge(t,t+0.053,0.247,2.58,0,0.095,zinc);
  end.ledge(-0.07,5.383,2.597,2.718,-1.57,0.117,frame);
  end.ledge(0.21,0.692,2.148,2.266,0.118,0.177,light);
  // Bike loops outside 215 and by the east lattice.
  for(const [x,y,n] of [[307.113,-306.74,4],[351.407,-306.196,11]]){
    for(let j=0;j<n;j++){
      const v=y+j*1.487;
      const p=t=>new V(x,v+0.293*Math.cos(t),0.794+0.29*Math.sin(t));
      for(let k=0;k<12;k++)rod(p(k*Math.PI/6),p((k+1)*Math.PI/6),0.021,steel,6);
      pole(x,v,0.136,1.121,0.036,steel,7);
      block(x-0.045,v-0.276,x+0.045,v+0.276);
    }
  }
  for(let y=-282.91;y< -250;y+=1.31)B(323.709,y,5.417,323.771,y+1.297,5.478,frame);
}
