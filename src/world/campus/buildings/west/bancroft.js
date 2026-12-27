// Four quite different elevations along the north side of Bancroft.
// #166, 280–324 s and #186, 822–865 s, Commons Bancroft Building.JPG.
// The brick stair turrets are part of the tall east lab, not the house.
import { flue } from '../flues.js';
import { M,V,B,group,block,quad,rod,pole,wall,sub,place,rail,parapet,grille,door,reveal,sign,
  steel,frame,stone,navy,chalk,glazing,shopPane } from './details.js';
import { oculus } from '../trail-science.js';
import { stair } from './stairs.js';
import { fan } from './energy.js';
import { postLamp } from '../../streets/lights.js';
const brick=new M(0x8b4132,0.0215), pier=new M(0x973e2e,0.0215),
  terracotta=new M(0x974736,0.0212), rose=new M(0x9c7775,0.0216),
  pink=new M(0x876261,0.0212), ash=new M(0xbdac97,0.0216),
  ink=new M(0x393b39,0.303), aqua=new M(0x415e58,0.321),
  roof=new M(0x77736f,0.07), wine=new M(0x772127,0.0219), glass=glazing(shopPane);

function ends(f,h,east){
  const w=f.width,x=w*0.46;
  f.panel(0,w,0,0.662,0,ash);
  if(east){
    f.panel(0,1.51,0.662,3.496,0,brick);
    f.panel(3.64,w,0.662,3.496,0,brick);
    f.ledge(1.51,3.641,0.541,3.485,-0.347,-0.201,wine);
    for(const t of [1.49,2.57,3.64])f.ledge(t-0.045,t+0.045,0.579,3.511,-0.398,-0.021,ink);
    for(const t of [1.642,2.691]){
      f.panel(t,t+0.87,2.429,3.331,-0.19,glass);
      f.ledge(t,t+0.852,1.289,1.343,-0.192,-0.066,steel);
    }
    for(const t of [1.442,3.65])f.ledge(t,t+0.081,0.58,3.496,-0.372,0.005,brick);
  }else{
    f.panel(0,1.749,0.652,3.49,0,brick);
    f.panel(3.832,w,0.652,3.49,0,brick);
    reveal(f,1.749,3.832,0.687,3.501,{frame:ink,glass,depth:2.293,divisions:2,transom:0.76,blind:false});
    // Keep this secondary pair below the narrow vertical stair light.
    // No additional street number is legible here.
    for(const x of [1.78,2.792,3.801])f.ledge(x-0.031,x+0.031,0.592,3.499,-0.242,-0.031,ink);
    f.ledge(1.755,3.832,0.54,0.842,-0.246,-0.016,ink);
    for(const x of [2.65,2.934]){
      rod(f.at(x,1.411,0.063),f.at(x,1.941,0.063),0.021,steel,6);
      for(const z of [1.442,1.919])rod(f.at(x,z,-0.162),f.at(x,z,0.069),0.018,steel,6);
    }
    for(const s of [0.071,0.863]){
      f.ledge(s,s+0.709,1.406,1.791,-0.018,0.047,wine);
      f.panel(s+0.09,s+0.621,1.578,1.64,0.053,chalk);
    }
  }
  f.panel(0,w,3.49,4.536,0,brick);
  for(const z of [3.481,4.142])f.ledge(0,w,z,z+0.325,-0.081,0.121,ash);
  const a=x-0.639,b=x+0.639;
  f.panel(0,a,4.52,15.37,0,brick);f.panel(b,w,4.52,15.37,0,brick);
  for(let i=0;i<3;i++){
    const z=4.523+i*3.617;
    reveal(f,a,b,z,z+3.552,{frame:ink,depth:1.61,transom:0.41,glass,blind:false});
    f.ledge(a,b,z+3.522,z+3.644,-0.239,0.054,ink);
    const u=east?b+0.678:a-1.061;
    f.ledge(u,u+0.251,z+0.621,z+2.803,-0.108,0.032,ink);
    f.ledge(u-0.06,u+0.296,z+0.564,z+0.671,-0.111,0.124,ash);
  }
  for(const u of [a-0.396,b])f.ledge(u,u+0.395,4.519,15.318,-0.082,0.19,pier);
  f.panel(0,w,15.353,h,0,brick);
  f.ledge(0,w,15.222,15.702,-0.115,0.236,ash);
  for(const u of [x-0.512,x+0.417])f.ledge(u,u+0.124,15.661,16.688,-0.04,0.069,ash);
  f.ledge(x-0.512,x+0.541,16.662,16.798,-0.039,0.08,ash);
  for(let j=0;j<4;j++)f.ledge(x-0.347+j*0.184,x-0.27+j*0.184,15.894,16.444,0,0.049,terracotta);
  f.panel(0,w,16.993,17.095,0.012,ash);
  parapet(f,h,brick);
}

function redFront(f){
  const w=f.width,s=w/2;
  for(let i=0;i<2;i++){
    const a=i*s,b=a+s,x=(a+b)/2;
    f.panel(a,b,0,0.688,0,ash);
    f.panel(a,x-2.15,0.688,3.532,0,brick);
    f.panel(x+2.15,b,0.688,3.532,0,brick);
    reveal(f,x-2.15,x+2.15,0.692,3.536,{frame:ink,transom:0.789,depth:2.12,divisions:4,glass});
    for(const u of [x-2.401,x+2.152])f.ledge(u,u+0.249,0.686,3.984,-0.185,0.145,ash);
    f.ledge(x-2.434,x+2.432,3.472,3.955,-0.148,0.191,ash);
    f.ledge(x-2.489,x+2.487,3.952,4.105,-0.086,0.246,ash);
    f.panel(a,b,3.521,4.901,0,brick);
    f.ledge(a,b,3.482,3.821,-0.131,0.083,ash);
    f.ledge(a,b,4.142,4.467,-0.071,0.185,ash);
    for(let j=0;j<3;j++){
      const z=4.902+j*3.707,l=a+0.527,r=b-0.527,t=z+2.513;
      f.panel(a,l,z,z+3.71,0,brick);f.panel(r,b,z,z+3.71,0,brick);
      reveal(f,l,r,z,t,{divisions:6,frame:ink,transom:0.738,glass,depth:2.647,tint:0x454646});
      for(let k=1;k<=5;k++){
        const u=l+(r-l)*k/6;
        f.panel(u-0.061,u+0.061,z,t,-0.052,ink);
      }
      f.ledge(l,r,z-0.101,z+0.066,-0.176,0.127,ash);
      f.panel(l,r,t,z+3.721,0,brick);
      if(j<2)for(const u of [l+0.329,r-1.528]){
        f.ledge(u,u+1.185,t+0.392,t+0.846,-0.047,0.044,ink);
        for(let k=0;k<4;k++)f.panel(u+0.041,u+1.144,t+0.433+0.102*k,t+0.465+0.102*k,0.046,roof);
      }
    }
    for(const u of [a,b-0.516])f.ledge(u,u+0.517,4.446,15.441,-0.088,0.244,pier);
  }
  f.ledge(0,w,14.897,15.361,-0.128,0.265,ash);
  for(let j=0;j<45;j++)f.ledge(j*w/45,j*w/45+0.151,15.534,15.825,-0.047,0.124,pier);
  parapet(f,15.91,brick);
}

function pinkLab(f,z,h,end=false){
  const w=f.width,n=Math.max(1,Math.round(w/3.12));
  if(z<1){
    f.panel(0,w,0,0.733,0,pink);
    for(const t of [0.731,4.743,8.826]){
      const a=t===0.731?0.479:0.318;
      f.panel(0,a,t,t+2.989,0,rose);
      f.panel(w-a,w,t,t+2.989,0,rose);
      reveal(f,a,w-a,t,t+2.989,{frame:aqua,depth:1.95,divisions:n*2,transom:0.69,blind:false,glass,tint:0x365356});
      f.panel(0,w,t+2.988,t===0.731?4.743:t===4.743?8.826:13.363,0,rose);
    }
  }else f.panel(0,w,z,13.365,0,rose);
  for(const t of [3.987,8.026,12.268,13.192,16.718])if(t>z)f.ledge(0,w,t,t+0.081,-0.051,0.072,pink);
  for(let j=0;j<n;j++){
    const x=w*(j+0.5)/n,a=w*j/n,b=w*(j+1)/n;
    f.panel(a,x-0.742,13.36,16.995,0,rose);
    f.panel(x+0.742,b,13.36,16.995,0,rose);
    f.panel(x-0.742,x+0.742,13.36,14.194,0,rose);
    f.panel(x-0.742,x+0.742,15.676,17.01,0,rose);
    place(f.at(x,0,-0.406),f.u.scale(-1),()=>oculus(0,14.936,rose,aqua));
  }
  f.panel(0,w,16.99,h,0,brick);
  parapet(f,h,brick);
}

// Walk from the pink colonnade up a five-riser flight to the recessed doors.
// The outer two supports have circular and square cross sections.
function pinkEntry(){
  const f=wall(239.18,-89.691,231.58,-89.691),m=3.8;
  const z=stair(13);
  for(const s of [-1,1]){
    const x=m+2.651*s,a=x-0.772,b=x+0.772;
    f.panel(x-1.149,x+1.149,0,1.392,0,rose);
    f.panel(x-1.149,a,1.392,4.329,0,rose);f.panel(b,x+1.149,1.392,4.329,0,rose);
    reveal(f,a,b,1.392,3.638,{frame:aqua,glass,divisions:1,depth:2.28,tint:0x39544f});
    f.panel(a,b,3.638,4.322,0,rose);
    f.ledge(a-0.106,b+0.106,1.296,1.411,-0.228,0.098,pink);
    const u=m+1.344*s;
    f.ledge(u-0.161,u+0.162,z,4.316,-0.436,0.206,rose);
  }
  const inset=sub(f,m-1.251,m+1.251,-0.31);
  reveal(inset,0,2.502,z,4.331,{frame:steel,glass,depth:3.712,transom:0.664,divisions:2,blind:false,tint:0x755c4a});
  for(const u of [0.029,1.232,2.431])inset.ledge(u-0.047,u+0.047,z,4.292,-0.14,0.063,steel);
  for(const u of [1.071,1.431])rod(inset.at(u,z+0.786,0.128),inset.at(u,z+1.531,0.128),0.025,steel);
  inset.ledge(0,2.502,z,z+0.187,-0.152,0.047,steel);
  inset.ledge(0,2.502,3.091,3.177,-0.149,0.068,steel);
  inset.panel(0.216,2.287,3.743,3.841,-1.908,new M(0xffdfb6,1.49));
  block(233.812,-89.684,236.932,-89.463);
  pole(238.731,-92.499,0.127,4.403,0.253,chalk,16);
  block(238.466,-92.752,238.996,-92.237);
  B(231.611,-92.984,0.071,232.498,-89.673,4.494,rose);
  block(231.611,-92.984,232.489,-89.681);
  B(231.566,-93.068,4.316,239.193,-89.49,4.689,chalk);
  B(231.579,-92.998,4.678,238.042,-89.643,9.81,rose);
  B(238.039,-91.084,4.678,239.178,-89.643,9.81,rose);
  const corner=wall(239.18,-91.08,239.18,-93.068);
  for(const f of [corner,wall(239.18,-93.068,238.042,-93.068)]){
    f.ledge(0,f.width,4.684,5.556,-0.197,0,rose);
    f.ledge(0,f.width,8.343,9.793,-0.164,0,rose);
    reveal(f,0,f.width,5.551,8.344,{frame:aqua,transom:0.706,divisions:2,depth:1.421,glass});
  }
  const outer=wall(239.175,-92.998,231.583,-92.998);
  for(const z of [5.12,8.993,9.708])outer.panel(0,outer.width,z,z+0.046,0.012,pink);
  outer.ledge(0,outer.width,9.764,9.882,-0.047,0.097,steel);
  for(const x of [233.282,237.39]){
    pole(x,-91.244,4.203,4.324,0.198,frame);
    pole(x,-91.244,4.172,4.208,0.147,new M(0xffe2c3,1.478));
  }
  B(232.718,-96.12,0.026,238.043,-92.995,0.176,stone);
  const notice=wall(232.291,-93.017,231.862,-93.017);
  notice.ledge(0,0.429,1.665,2.375,-0.036,0.044,chalk);
  sign(notice,'P',0.215,2.197,0.119,0.148,0.055,frame);
  const point=j=>notice.at(0.215+0.133*Math.cos(j*Math.PI/9),2.198+0.133*Math.sin(j*Math.PI/9),0.06);
  for(let i=0;i<18;i++)rod(point(i),point(i+1),0.019,wine,5);
  rod(point(2),point(11),0.016,wine,6);
  notice.panel(0.011,0.417,1.91,2.029,0.048,wine);
  sign(notice,'FIRE ROUTE',0.218,1.968,0.379,0.055,0.056,chalk);
  notice.line(0.054,1.766,0.372,1.766,0.055,0.015,ink);
  for(const t of [1.729,1.807])for(const s of [1,-1])notice.line(0.215+0.158*s,1.769,0.215+0.119*s,t,0.056,0.015,ink);
  B(229.312,-92.367,0.229,230.264,-91.542,1.253,new M(0x245390,0.23));
  B(229.256,-92.414,1.229,230.318,-91.485,1.334,navy);
  block(229.265,-92.406,230.32,-91.497);
}

export function bancroft(f,id,i,z,h){
  const w=f.width, pinkWing=id===138847, tower=id===138851||id===138852;
  if(id===138848||id===138850)return;
  if(id===138841&&i===0){redFront(f);return;}
  if(tower&&(id===138851?i===1:i===2)){ends(f,h,id===138851);return;}
  if(pinkWing&&i===2){pinkLab(f,z,h);return;}
  if(w<1.83||z>h-2.617||id===138849||tower){
    const m=tower&&h-z>2?ink:pinkWing?rose:brick;
    f.panel(0,w,z,h,0,m);
    if(tower&&w>2.811){
      for(let u=0.13;u<w;u+=0.235)f.panel(u,u+0.031,z,h,0.037,roof);
      f.ledge(0,w,h-0.142,h+0.034,-0.037,0.056,ash);
    }
    return;
  }
  // Narrow court-facing projection, central window bands and broader
  // service windows above the east stair landing.
  const service=id===138841&&[5,6,7].includes(i);
  const rows=Math.max(1,Math.round((h-z)/4.117)),n=Math.max(1,Math.round(w/(service?5.729:4.02)));
  const m=pinkWing?rose:brick;
  for(let k=0;k<rows;k++){
    const t=z+(h-z)*k/rows,u=z+(h-z)*(k+1)/rows;
    f.panel(0,w,t,t+1.023,0,m);f.panel(0,w,u-0.547,u,0,m);
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n,r=(b-a)*(pinkWing?0.111:0.166);
      f.panel(a,a+r,t+1.023,u-0.547,0,m);
      f.panel(b-r,b,t+1.023,u-0.547,0,m);
      if(service&&i===6&&k===1)grille(f,a+r,b-r,t+1.023,u-0.547,0.009);
      else reveal(f,a+r,b-r,t+1.023,u-0.547,{frame:pinkWing?aqua:ink,divisions:service?4:3,transom:0.722,depth:1.571});
    }
    f.ledge(0,w,t+0.804,t+0.953,-0.09,0.093,pinkWing?pink:ash);
  }
  parapet(f,h,m);
}

export function labRoof(){
  group('Bancroft / pink portico and the laboratory ventilation banks');
  pinkEntry();
  stair(14);
  block(268.588,-89.719,273.547,-89.509);
  B(248.298,-92.92,0.061,250.871,-89.631,0.334,stone);
  B(248.28,-91.97,0.061,250.906,-89.643,0.523,stone);
  block(248.114,-89.78,251.236,-89.574);
  for(const [x,y] of [[265.043,-95.149],[230.915,-95.522]])postLamp(x,y);
  // Flues have a long offset shadow in the 2025 orthophoto. Heights
  // relative to the raised duct are an estimate, not a measured section.
  const aluminium=new M(0xc2c3bc,0.42);
  B(223.911,-74.913,17.755,246.728,-72.495,19.482,steel);
  for(let j=0;j<38;j++){
    const x=224.038+j*0.595;
    B(x,-74.969,19.462,x+0.059,-72.471,19.591,aluminium);
  }
  for(const [u,v,n] of [[224.672,-81.904,5],[242.961,-81.738,6],[239.119,-75.931,9],[224.343,-75.783,3]]){
    for(let i=0;i<n;i++){
      const x=u+0.758*i;
      for(let j=0;j<2;j++){
        const y=v-0.613*j,h=21.647+0.32*(i%2);
        flue(x,y,18.385,h-18.199,0.184,{metal:true,material:aluminium,rim:steel,sides:8});
      }
    }
    B(u-0.358,v-0.904,18.006,u+n*0.758-0.308,v+0.412,18.392,roof);
  }
  for(const [x,y,u,v] of [[248.209,-73.858,265.511,-72.366],[249.957,-69.912,268.276,-68.572],
    [248.214,-79.416,249.625,-73.714],[264.171,-72.528,265.502,-66.018],
    [262.65,-65.944,271.362,-64.451],[254.138,-63.791,260.884,-62.282]]){
    B(x,y,16.32,u,v,17.457,aluminium);
    for(const a of [x,u-0.11])B(a,y,15.869,a+0.113,v,16.353,frame);
  }
  for(const x of [255.013,258.427,261.763])fan(x,-71.088,15.907,0.992);
}
