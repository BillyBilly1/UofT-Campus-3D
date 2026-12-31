// Toronto General at Elizabeth Street. The city solids straddle m2416,
// not seven freestanding buildings. See docs/utsg-engineering.md.
import { ShapeUtils, Vector2 } from 'three';
import {
  M, group, B, v, tri, quad, pole, rod, segment, shift, plate, faces, reveal, letters,
  ash, metal, zinc, bronze, pale, aluminium, lamp,
} from '../park-east/common.js';
import { prism, cloud, ice, coping, bays, blue } from '../axis-medical/components.js';
import { survey } from '../axis-medical/survey.js';
import {
  eatonNorth, eatonSouth, liftEast, liftWest, forecourtNorth, forecourtSouth, entrance,
} from '../../../../simulation/campus/bay-south-return.js';
import { opening, hallDoor, vent, duct, condenser, porcelain } from './lab-fittings.js';

const brick = new M(0xc79d79,0.0215), ochre = new M(0xbb8c69,0.0215), clay = new M(0xb58b55,0.0215);
const edge = new M(0xe1c3a9,0.0216), concrete = new M(0xb4a699,0.0216), cap = new M(0xe1d4c2,0.0214);
const revealStone = new M(0x947e6f,0.0216), cocoa = new M(0x423b38,0.32), membrane = new M(0x999088,0.12);
const dim = new M(0x424a4c,0.26), white = new M(0xdad9d4,0.37), mint = new M(0x537875,0.35);
const wardLamp = new M(0xcfb590,1.376), blind = new M(0xbeb6ad,0.14);
const [,core] = survey.m2416;
const [,cooling] = survey.m2419;

// The PM court and the low wings are built by general(). Stop their walls
// where they adjoin the two service towers or the Eaton blocks. The roofs
// are retained, as are the outside portions of walls meeting at a T.
export function sharedHospitalFace(name,f,i,z,h){
  if(name==='pmCourt'){
    if(i===1||i===2)return true;
    if(i===3){
      f.panel(0.548,f.width,z,h,0,concrete);
      coping(f,h);
      return true;
    }
  }
  if(name==='w1064'&&i===0)return true;
  if(name==='w1065'&&i<=6)return true;
  if(name==='w1065'&&i===7){
    f.panel(0,f.width,13.9,h,0,concrete);
    coping(f,h,zinc);
    return true;
  }
  if(name==='w1055'&&i===1){
    f.panel(0,1.31,z,h,0,concrete);
    return true;
  }
  if(name==='w1055'&&i===0){
    f.panel(0,f.width,z,h,0,concrete);
    coping(f,h);
    return true;
  }
  if(name==='w1072'&&i===7){
    f.panel(0,12.18,13.9,h,0,concrete);
    f.panel(12.18,f.width,z,h,0,concrete);
    coping(f,h);
    return true;
  }
  return false;
}

// Expose only the Norman Urquhart wards outside the connections. OID
// 142417 rises above the main roof, whereas 142408 stops one floor below.
export function northServiceConnection(f,i,z,h) {
  const wall=(a,b,low,high,n)=>{
    const run=shift(f,0,a,b);
    if(run.width>3.26&&high-low>3.61){
      bays(run,low,high,n,Math.max(1,Math.round(run.width/3.287)),clay,{
        ratio:0.704,height:0.565,bar:2,glass:cloud,sill:pale,
      });
    }else run.panel(0,run.width,low,high,0,clay);
  };
  if(i===1){
    const north=(-543.17-f.o.y)/f.u.y, south=(-550.37-f.o.y)/f.u.y;
    wall(0,north,z,h,13);
    wall(south,f.width,z,h,13);
  }else{
    const s=x=>(x-f.o.x)/f.u.x;
    wall(0,s(1037.90),13.85,h,10);
    wall(s(1037.90),s(1030.04),50.4,h,1);
    wall(s(1019.94),f.width,12.96,h,10);
  }
  coping(f,h,concrete);
}

function posterior(){
  group('Toronto General / Norman Urquhart lift towers and south service gallery');
  plate(liftWest,62.1,membrane);
  plate(liftEast,50.4,membrane);
  faces(liftWest,(f,i)=>{
    const w=f.width;
    const low=[50.4,12.96,12.96,12.96,12.96,12.96,54.3,50.4][i];
    if(i===1){
      // South stair face, paired openings between the projecting ribs.
      for(let k=0;k<10;k++){
        const z=12.96+k*4.134;
        opening(f,0,w,z,z+4.134,3.135,6.07,z+0.914,z+3.141,clay);
        reveal(f,3.135,6.07,z+0.914,z+3.141,{divisions:2,glass:cloud,plane:-0.192,frame:bronze});
        f.ledge(3.021,6.182,z+0.769,z+0.917,-0.192,0.136,edge);
      }
      for(const x of [0.428,2.856,6.321,w-0.419])f.ledge(x-0.121,x+0.121,12.96,61.652,-0.038,0.154,ochre);
      f.panel(0,w,54.3,62.1,0,clay);
    }else{
      f.panel(0,w,low,62.1,0,clay);
      if(i===3||i===5)f.ledge(0.143,0.312,low,61.91,-0.028,0.138,edge);
    }
    if(w>4.1){
      f.ledge(0,w,54.32,54.618,-0.074,0.126,concrete);
      for(const s of [0.918,w-3.45])vent(f,s,s+2.51,57.223,59.763);
    }
    coping(f,62.1);
  });
  faces(liftEast,(f,i)=>{
    // West and north sides are inside the lift tower and clinical wing.
    if(i===0||i===1)return;
    const w=f.width;
    f.panel(0,w,13.85,50.4,0,clay);
    if(i===3)f.panel(0,w,12.96,13.85,0,concrete);
    for(const x of [0.552,w-0.531])f.ledge(x-0.139,x+0.139,13.85,50.184,-0.062,0.14,ochre);
    for(let j=0;j<8;j++){
      const z=15.051+j*4.127;
      vent(f,2.773,5.483,z,z+1.21);
      f.ledge(2.621,5.596,z-0.173,z-0.049,-0.051,0.111,edge);
    }
    coping(f,50.4);
  });
  // Small hatch and the white mechanical line crossing the lower roof.
  B(1023.54,-558.12,62.093,1024.816,-556.83,62.234,zinc);
  B(1023.633,-558.03,62.228,1024.721,-556.91,62.342,porcelain);
  duct(1031.42,-558.217,1036.81,-558.217,50.672,0.72);
  for (const x of [1033.23,1035.618])pole(x,-559.453,50.397,51.294,0.245,aluminium,8);
  for (const x of [1021.27,1028.44])pole(x,-555.014,62.09,62.601,0.21,zinc,8);
}

// Paired rectangular ward lights with deep sloping concrete hoods.
// At Elizabeth the first three levels are part of the wider podium.
// The fourth level corresponds to the deep grille visible above the lobby.
function room(f,l,r,lo,hi,n,seed){
  reveal(f,l,r,lo,hi,{
    divisions:n,frame:cocoa,glass:cloud,depth:1.897,plane:-0.296,sill:false,blind:false,
    tint:seed%6===3?0x776b5b:0x38464b,
  });
  for(const x of [l,r])f.ledge(x-0.048,x+0.048,lo-0.043,hi+0.062,-0.304,-0.184,cocoa);
  f.ledge(l-0.074,r+0.074,lo-0.085,lo,-0.35,0.096,concrete);
  f.ledge(l-0.093,r+0.093,hi,hi+0.137,-0.338,0.131,revealStone);
  quad(f.at(l-0.094,hi-0.05,0.129),f.at(r+0.094,hi-0.05,0.129),f.at(r,hi,-0.286),f.at(l,hi,-0.286),concrete);
  for(let k=1;k<n;k++){
    const x=l+k*(r-l)/n;
    f.ledge(x-0.033,x+0.033,lo,hi,-0.321,-0.205,cocoa);
  }
  const c=(l+r)/2;
  if(seed%3!==0){
    const extent=(r-l)*[0.15,0.39,0.676,0.822,0.312][seed%5];
    f.panel(l+0.072,l+extent,lo+0.074,hi-0.045,-0.594,blind);
    f.panel(l+extent-0.058,l+extent,lo+0.074,hi-0.045,-0.578,ash);
  }
  if(seed%7===1 || seed%9===3)f.panel(l+0.074,r-0.046,lo+0.053,hi-0.058,-2.161,wardLamp);
  f.ledge(c-0.511,c+0.511,hi-0.192,hi-0.125,-1.833,-1.365,seed%5?white:lamp);
  f.ledge(l+0.155,r-0.142,lo,lo+0.306,-2.14,-1.615,pale);
}

// Storeys share stations on adjoining walls of the north and south wings.
// The two ward blocks have different end bays, terminating at 54.10 and
// 55.00. The air-handling spine goes up to 61.00.
const levels=[0.133,4.853,9.237,13.9,17.631,21.336,25.041,28.746,32.451,36.156,39.861,43.566,47.271,50.976,54.681];
function wardRun(f,top,count,low,phase,wide=false){
  const w=f.width;
  for(let j=0;j<14;j++){
    const z=j===0?-0.14:levels[j], h=j===13?top:Math.min(top,levels[j+1]);
    if(z>=top)break;
    if(h<=low)continue;
    if(z<low-0.17&&h-low<2.97){
      f.panel(0,w,low,h,0,brick);
      continue;
    }
    const base=Math.max(z,low),pitch=w/count;
    if(j===3){
      f.panel(0,w,base,h,0,brick);
      for(let k=0;k<count;k+=2)vent(f,k*pitch+0.354,Math.min(w,(k+2)*pitch)-0.354,base+0.615,h-0.621);
    }else for(let k=0;k<count;k++){
      const a=k*pitch,b=a+pitch,seed=phase+k*17+j*11;
      const pad=j<3?0.435:wide?0.518:0.587;
      const lo=base+(j===0?0.758:0.936),hi=h-(j<3?0.722:0.761);
      opening(f,a,b,base,h,a+pad,b-pad,lo,hi,j===0?ochre:brick);
      room(f,a+pad,b-pad,lo,hi,wide?3:2,seed);
      if(j<3){
        f.ledge(a,a+0.215,base,h,-0.028,0.136,edge);
        quad(f.at(b-pad,hi-0.147,0.301),f.at(a+pad,hi-0.147,0.301),f.at(a+pad,hi+0.152),f.at(b-pad,hi+0.152),cap);
      }
    }
    f.panel(0,w,h-0.312,h-0.288,0.011,ochre);
    if(j===2||j===3||j===13)f.ledge(-0.012,w+0.012,h-0.211,h-0.081,-0.031,0.116,edge);
  }
  coping(f,top,cap,0.117);
}

function serviceFace(f,z,h,screen=false){
  const w=f.width;
  f.panel(0,w,z,h,0,brick);
  if(w>1.16){
    for(const x of [0.19,w-0.19])f.ledge(x-0.072,x+0.072,z,h-0.14,-0.119,0.061,ochre);
  }
  if(screen&&w>2.4){
    for(const y of [15.032,23.418,38.594,51.163,56.694])
      if(y>z+0.136&&y+1.684<h)vent(f,0.46,w-0.46,y,y+1.684);
  }
  coping(f,h,cap);
}

function eatonWards(){
  group('Toronto General / John David Eaton Building, north and south patient wings');
  const n=eatonNorth,s=eatonSouth;
  // Only the three free faces of the U are exposed. The five edges
  // inside the U meet the central spine over their entire height.
  wardRun(segment(n[0],n[1]),54.1,8,13.9,13);
  // The short gap beyond the MaRS-facing service roof is open to grade.
  const west=segment(n[0],n[1]);wardRun(shift(west,0,0,6.94),13.9,2,0,7);
  wardRun(segment(n[1],n[2]),54.1,7,0,29);
  wardRun(segment(n[2],n[3]),54.1,9,13.9,38);
  plate(n,54.1,membrane);
  // Start at the tip of the diagonal, excluding the six common edges.
  for(const i of [6,7,8,9,10,11,12,13,14,15,16]){
    const f=segment(s[i],s[(i+1)%s.length]);
    if(i===7)wardRun(f,55,4,13.9,55,true);
    else if(i===8)wardRun(f,55,7,13.9,91);
    else if(i===11)wardRun(f,55,2,19.1,77,true);
    else if(i===14)wardRun(f,55,7,19.1,49);
    else if(i===15)wardRun(f,55,3,19.1,66);
    else if(i===16)wardRun(f,55,2,13.85,19);
    else serviceFace(f,i===6?10.74:19.1,55,i===10||i===12);
  }
  plate(s,55,membrane);
  // Roof seams and ducts follow the long return on Elizabeth.
  for(const [x,y,u,b,h,w] of [
    [1117.214,-535.823,1117.214,-508.352,54.347,0.633],
    [1116.633,-508.352,1118.383,-508.352,54.347,0.633],
    [1118.382,-588.433,1118.382,-570.769,55.267,0.697],
    [1101.719,-586.35,1118.33,-586.35,55.267,0.681],
  ])duct(x,y,u,b,h,w);
  for(const x of [1094.127,1117.231])pole(x,-512.438,54.061,54.862,0.21,zinc,9);
  for(const x of [1097.263,1098.774,1100.242])pole(x,-588.995,54.953,55.719,0.24,zinc,9);
}

// Roof wells in OIDs 142414 and 142415 are LOWER than their host
// roof. Triangulate the roof around them and the fan penthouse.
const westWell=[[1085.34,-546.01],[1096.43,-545.85],[1096.55,-554.04],[1089.03,-554.14],[1088.99,-551.45],[1085.42,-551.5]];
const northWell=[[1110.32,-532.37],[1110.44,-541.52],[1101.22,-541.64],[1101.1,-532.49]];
const nose=[core[14],core[15],core[16],[1127.22,-552.52],[1127.18,-549.69]];
function spineRoof(){
  const polygon=[core.slice(0,14).concat([nose[4],nose[3]]),westWell,northWell,cooling];
  const vectors=polygon.map(p=>p.map(([x,y])=>new Vector2(x,y)));
  const q=polygon.flat().map(([x,y])=>v(x,y,61));
  for(const [a,b,c] of ShapeUtils.triangulateShape(vectors[0],vectors.slice(1)))tri(q[a],q[b],q[c],membrane);
  for(const [well,z] of [[westWell,60.5],[northWell,60.9]]){
    plate(well,z,concrete);
    // Normals face into the stairwell, preserving the lower well floor.
    faces(well.slice().reverse(),f=>{
      f.panel(0,f.width,z,61.13,0,edge);
      f.ledge(0,f.width,61.103,61.187,-0.244,0.053,white);
    });
    const [x,y]=well===westWell?[1092.117,-550.78]:[1105.613,-538.31];
    for(const dx of [-2.12,2.12])for(const dy of [-1.746,1.526]){
      B(x+dx-0.522,y+dy-0.56,z,x+dx+0.522,y+dy+0.56,z+0.119,zinc);
      B(x+dx-0.444,y+dy-0.495,z+0.118,x+dx+0.444,y+dy+0.495,z+0.194,porcelain);
    }
  }
  plate(nose,63.9,cap);
  faces(nose,(f,i)=>{
    f.panel(0,f.width,61,63.9,0,brick);
    if(i===2||i===4)vent(f,1.293,5.448,61.794,63.117);
    coping(f,63.9,white);
  });
  condenser(1101.846,-515.213,61,2,2);
  duct(1101.017,-512.996,1106.187,-512.996,61.296,0.651);
  duct(1106.187,-512.996,1106.187,-509.126,61.296,0.651);
  for(const x of [1099.717,1100.413,1101.109,1101.805]){
    pole(x,-516.398,60.98,61.79,0.219,zinc,7);
    pole(x,-516.398,61.781,61.891,0.297,ice,7);
  }
  for(const [x,y] of [[1099.263,-519.07],[1105.71,-526.33],[1102.138,-522.07],[1111.113,-533.363]]){
    B(x-0.338,y-0.384,60.991,x+0.338,y+0.384,61.217,concrete);
    pole(x,y,61.203,61.667,0.19,metal,9);
  }
  for(const [x,y] of [[1096.784,-543.126],[1098.129,-543.079],[1099.474,-543.019]]){
    B(x-0.497,y-0.54,61,x+0.506,y+0.513,61.21,zinc);
    pole(x,y,61.185,61.944,0.337,porcelain,9);
  }
}

// Five large exhaust fans are visible in the 2025 orthophoto. They sit in
// a row, on one continuous curb with feeder pipes, not five separate towers.
function fanGallery(){
  const [h]=survey.m2419;
  plate(cooling,h,concrete);
  faces(cooling,(f,i)=>{
    const w=f.width;
    f.panel(0,w,61,h,0,ochre);
    if(i===0||i===2){
      for(let j=0;j<5;j++){
        const x=w*(j+0.5)/5;
        vent(f,x-1.607,x+1.607,62.031,66.827);
        f.ledge(x-1.784,x+1.784,66.891,67.074,-0.143,0.197,cap);
      }
    }else vent(f,1.14,w-1.14,64.329,66.316);
    coping(f,h,concrete);
  });
  B(1104.439,-574.394,h,1109.663,-555.147,h+0.227,white);
  for(let j=0;j<5;j++){
    const x=1107.119-j*0.066,y=-572.309+j*3.667;
    pole(x,y,h+0.224,h+0.49,1.716,white,24);
    pole(x,y,h+0.487,h+0.511,1.598,dim,24);
    const p=(a,r,k)=>v(x+Math.cos(a)*r,y+Math.sin(a)*r,h+k);
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4+j*0.365;
      quad(p(a,0.221,0.539),p(a+0.169,1.489,0.536),p(a+0.75,1.448,0.593),p(a+0.52,0.231,0.575),aluminium);
      rod(p(a,0.176,0.71),p(a,1.664,0.71),0.026,metal,5);
    }
    pole(x,y,h+0.512,h+0.745,0.326,porcelain,12);
    for(const k of [-1,1]){
      const d=x+k*1.958;
      rod(v(d,y-1.781,h+0.416),v(d,y+1.873,h+0.416),0.17,aluminium,8);
      B(d-0.136,y-0.096,h+0.219,d+0.136,y+0.096,h+0.416,metal);
    }
  }
  for(const x of [1106.113,1106.714,1107.306]){
    rod(v(x,-574.841,61.171),v(x,-574.841,68.664),0.142,white,8);
    rod(v(x,-574.841,68.664),v(x,-573.43,68.664),0.142,white,8);
  }
}

function centralSpine(){
  // There is no second ground-level curtain wall underneath the measured
  // ward perimeter. Keep the setback mechanical band clear of the hoods.
  const c=core;
  const screen=(a,b,lo)=>{
    const f=segment(a,b),w=f.width;
    f.panel(0,w,lo,61,0,brick);
    f.ledge(0,w,lo+0.16,lo+0.338,-0.193,0.169,edge);
    if(w>3.88){
      const n=Math.max(1,Math.round(w/4.17));
      for(let k=0;k<n;k++)vent(f,w*k/n+0.428,w*(k+1)/n-0.428,lo+1.122,59.519);
    }
    coping(f,61,cap);
  };
  for(let j=0;j<5;j++)screen(c[j],c[j+1],55);
  for(const j of [9,10,11])screen(c[j],c[j+1],54.1);
  screen(eatonNorth[0],c[9],54.1);
  screen(c[12],eatonNorth[3],54.1);
  const bevel=(a,b,low,phase)=>{
    const f=segment(a,b);
    wardRun(f,55,3,low,phase,true);
    screen(a,b,55);
  };
  bevel(c[8],eatonNorth[0],0,22);
  bevel(eatonNorth[3],c[13],13.9,43);
  // The short connector meets the east wall of Norman Urquhart. Mapped
  // endpoints differ by a few decimetres, so continue into the jamb.
  const link=[ [1078.333,-550.37],[1078.233,-543.17],c[7],c[6] ];
  plate(link,54.3,membrane);
  for(const [a,b] of [[c[5],link[0]],[link[1],c[8]]]){
    const f=segment(a,b);
    wardRun(f,54.3,1,a===c[5]?13.85:0,58);
  }
  for(const i of [5,6,7])serviceFace(segment(c[i],c[i+1]),54.3,61,true);
  for(const i of [13,14,15,16]){
    const f=segment(c[i],i===16?eatonSouth[6]:c[i+1]);
    if(i===16)screen(eatonSouth[6],c[0],55);
    f.panel(0,f.width,10.74,61,0,brick);
    f.ledge(0,f.width,10.74,11.172,-0.033,0.184,edge);
    if(i===13||i===16){
      for(let j=0;j<12;j++){
        const z=12.366+j*3.831;
        f.ledge(0.52,f.width-0.481,z,z+2.282,-0.131,0.061,concrete);
        vent(f,0.681,f.width-0.645,z+0.178,z+2.051);
      }
    }
    if(i===14||i===15)f.ledge(0.123,0.278,11.234,61,-0.062,0.09,edge);
  }
  spineRoof();
  fanGallery();
}

function elizabeth(){
  group('Toronto General / Eaton lobby, 200 Elizabeth Street and forecourt');
  for(const [outline,panels] of [[forecourtNorth,9],[forecourtSouth,10]]){
    plate(outline,13.9,membrane);
    faces(outline,(f,i)=>{
      if(i===1)wardRun(f,13.9,panels,0,39,true);
      else if(i===0&&outline===forecourtNorth)wardRun(f,13.9,2,0,104,true);
      else if(i===2&&outline===forecourtNorth)serviceFace(f,10.74,13.9);
      else if(i===0&&outline===forecourtSouth)serviceFace(f,10.74,13.9);
    });
  }
  for(const y of [-539.781,-521.006,-514.433]){
    B(1123.91,y-2.281,13.904,1126.691,y+2.28,14.126,zinc);
    for(let j=0;j<7;j++){
      const h=y-2.048+j*0.639;
      B(1124.071,h,14.124,1126.556,h+0.573,14.229,porcelain);
    }
  }
  duct(1121.82,-536.119,1121.82,-506.611,14.158,1.074);
  duct(1121.82,-506.611,1125.061,-506.611,14.158,1.074);
  for(const x of [1128.997,1130.111])duct(x,-590.177,x,-566.33,14.186,0.43);

  plate(entrance,10.74,membrane);
  for(let j=0;j<3;j++){
    const f=segment(entrance[j],entrance[j+1]),w=f.width;
    f.panel(0,w,-0.134,0.179,0,concrete);
    if(j===1){
      for(const k of [-1,1])hallDoor(f,w/2+k*1.201,0.179,3.216,1.201);
      for(const [a,b] of [[0,w/2-2.402],[w/2+2.402,w]]){
        reveal(f,a,b,0.179,3.216,{glass:prism,depth:3.11,divisions:3,frame:mint,blind:false,sill:false});
      }
      f.ledge(0,w,3.216,3.728,-0.341,0.092,mint);
      for(const x of [0.904,w-0.904])f.ledge(x-0.199,x+0.199,0.131,3.83,-0.077,0.224,concrete);
      f.ledge(-0.151,w+0.151,3.708,4.16,-0.067,6.341,white);
      f.ledge(-0.158,w+0.158,4.163,4.242,-0.092,6.442,zinc);
      f.ledge(-0.081,w+0.081,3.713,4.143,6.239,6.391,blue);
      letters(f,'TORONTO GENERAL HOSPITAL',w/2,3.784,6.179,0.274,6.411,ice);
      for(let k=0;k<9;k++){
        const x=0.474+k*1.419;
        f.ledge(x,x+0.052,3.607,3.709,0.229,6.331,zinc);
        if(k%2)f.ledge(x+0.288,x+0.479,3.643,3.702,1.019,4.521,lamp);
      }
      for(const x of [0.55,w-0.55]){
        rod(f.at(x,0.109,4.77),f.at(x,3.707,4.77),0.178,white,10);
        rod(f.at(x,0.123,4.77),f.at(x,0.465,4.77),0.226,dim,10);
      }
      f.panel(0,w,3.726,4.32,0,mint);
    }else{
      reveal(f,0,w,0.179,4.32,{glass:prism,depth:2.491,divisions:Math.ceil(w/1.36),frame:mint,transom:0.73});
    }
    for(const z of [4.32,7.532]){
      const n=Math.ceil(w/1.592);
      reveal(f,0,w,z,z+2.163,{glass:cloud,depth:1.231,frame:mint,divisions:n,sill:false});
      f.panel(0,w,z+2.163,z+3.212,0,edge);
      for(let k=0;k<=n;k++)f.ledge(w*k/n-0.036,w*k/n+0.036,z,z+2.196,-0.137,0.052,mint);
      for(const y of [z+2.184,z+3.019])f.ledge(0,w,y,y+0.084,-0.162,0.119,pale);
    }
    if(j===1)letters(f,'JOHN DAVID EATON BUILDING',w/2,6.843,7.137,0.297,0.025,bronze);
    coping(f,10.74,white);
  }
  B(1130.716,-551.471,10.766,1132.016,-550.453,11.113,aluminium);
}

// The survey of the lower service roofs ends just short of the wall
// survey. Join only the measured edge pairs. The large light courts
// on either side of Norman remain open all the way down.
function flashings(){
  const [,court]=survey.pmCourt,[,north]=survey.w1055,[,south]=survey.w1065,[,link]=survey.w1064;
  const s=eatonSouth;
  const side=(a,b,h)=>{
    const f=segment(a,b);
    f.panel(0,f.width,0.065,h,0,concrete);
    coping(f,h,zinc);
  };
  const nw=[1091.514,-527.91],ne=[1090.659,-504.068];
  plate([north[2],ne,eatonNorth[1],nw],13.9,zinc);
  side(north[2],nw,13.9);
  side(eatonNorth[1],ne,13.9);
  plate([south[1],south[2],s[14],s[15]],19.1,zinc);
  // Tapered closure on the air stair and its short overhang above
  // the west terrace, where the City and OSM records diverge.
  plate([[1020.12,-556.29],liftWest[4],liftWest[3],[1020.763,-561.254],court[2]],12.96,zinc);
  const lt=[1078.353,-551.427];
  plate([lt,link[2],link[3],s[16],s[0],core[5],[1078.333,-550.37]],13.85,zinc);
  side(link[3],s[16],13.85);
  // Duct headers and a bank of condensers on the shaded service roof.
  for(const x of [1066.14,1067.43,1074.382,1075.607]){
    duct(x,-524.314,x,-503.569,14.463,0.81);
    duct(x,-503.569,x+3.319,-503.569,14.463,0.81);
  }
  duct(1076.114,-516.661,1086.385,-516.661,14.446,0.947);
  duct(1086.385,-516.661,1086.385,-525.167,14.446,0.947);
  for(const x of [1083.372,1084.621,1085.859,1087.938])
    duct(x,-515.164,x,-503.783,14.307,0.342);
  condenser(1070.683,-511.311,13.9,2,3);
  condenser(1079.714,-520.824,13.9,2,2);
}

export function baySouthReturn(){
  posterior();
  flashings();
  eatonWards();
  centralSpine();
  elizabeth();
}
