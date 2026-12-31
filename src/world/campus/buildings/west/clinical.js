import { ShapeUtils, Vector2 } from 'three';
import { M, V, Front, B, quad, rod, sub, sign, stone, steel, chalk, gravel, frame, mortar, navy,
  shop, reveal, grille, parapet, group, wall, block, pole } from './details.js';
import { stair } from './stairs.js';
import { collegeTower } from '../institution.js';

const cement=new M(0xb5aa99,0.0214), ribs=new M(0xd2c5af,0.0214);
const violet=new M(0x643582,0.0219), zinc=new M(0x565c5d,0.33);

// The north mezzanine sits on the extended terrace, beyond the edge
// of the upper floor plate. The service entry at Huron is at grade.
function research(f,z,h,east=false,court=false){
  const w=f.width;
  if(w<1.35||z>12.94){
    f.panel(0,w,z,h,0,cement);
    return;
  }
  const n=Math.max(1,Math.round(w/(court?2.52:2.24))),dx=w/n;
  if(z<6.44){
    const start=east?f.o.y+246.5:-10;
    if(z<0.4){
      f.ledge(0,w,-0.13,0.187,-0.92,0.031,cement);
      if(east){
        for(const [a,b] of [[0,start-2.73],[start+2.73,w]]){
          f.panel(a,b,0.18,0.93,-0.405,clinker);
          reveal(sub(f,a,b,-0.402),0,b-a,0.93,4.43,{frame,transom:0.705,depth:2.1,divisions:Math.round((b-a)/1.48)});
        }
        shop(sub(f,start-2.73,start+2.73,-0.38),0.176,4.43,[2.73],frame);
        f.ledge(start-3.09,start+3.09,3.56,3.79,-0.71,1.77,zinc);
        f.ledge(start-3.09,start+3.09,3.76,4.02,-0.41,1.79,cement);
      }else{
        for(let j=0;j<n;j++){
          const a=j*dx,b=a+dx;
          f.panel(a,b,0.18,1.43,-0.398,clinker);
          reveal(sub(f,a,b,-0.4),0,dx,1.43,4.43,{frame,transom:0.33,plane:-0.14});
        }
      }
      f.ledge(0,w,4.42,6.45,-0.67,0.044,cement);
      for(let j=0;j<=n;j+=2){
        const x=j*dx;
        if(Math.abs(x-start)<2.83)continue;
        f.ledge(x-0.156,x+0.156,0.11,6.45,-0.82,0.107,ribs);
      }
    }else if(z<5){
      f.panel(0,w,z,6.44,-0.25,clinker);
    }
  }
  for(let row=0;row<2;row++){
    const base=6.435+row*4.755,top=base+4.755;
    if(top<=z+0.01)continue;
    f.ledge(0,w,Math.max(z,base),base+1.36,-1.01,0.314,cement);
    f.ledge(0,w,base+1.32,base+1.434,-0.58,0.427,ribs);
    f.ledge(0,w,top-0.49,top,-0.89,0.289,cement);
    for(let i=0;i<n;i++){
      const a=i*dx,b=a+dx;
      if(z>base+1.43)f.panel(a,b,z,top-0.45,0,cement);
      else{
        reveal(f,a,b,base+1.418,top-0.469,{frame,plane:-0.34,transom:0.257,sill:false,depth:1.67});
        f.ledge(a+dx/2-0.034,a+dx/2+0.034,base+1.42,base+2.15,-0.36,-0.23,frame);
      }
      f.ledge(a-0.126,a+0.128,base+1.21,top+0.029,-0.47,0.505,ribs);
      f.ledge(a-0.064,a+0.064,base+0.94,base+1.34,0.19,0.48,zinc);
      f.panel(a-0.012,a+0.012,base,base+1.19,0.322,mortar);
    }
    f.ledge(w-0.128,w+0.021,base+1.21,top,-0.48,0.5,ribs);
  }
  f.ledge(0,w,15.929,h,-0.36,0.292,cement);
  parapet(f,h,ribs,0.34);
}

// The narrow north extension has a dark, open lower register. No
// opaque roof is drawn across the stair landing or through the doors.
function terrace(f,i,z,h){
  const w=f.width;
  if(i!==1){f.panel(0,w,z,h,0,cement);return}
  const x=253.72-f.o.x, g=2.319;
  const inner=sub(f,0,w,-1.12);
  f.ledge(0,w,0,g,-1.3,0.015,cement);
  for(const [a,b] of [[0,x-2.48],[x+2.48,w]]){
    const count=Math.round((b-a)/2.19);
    reveal(inner,a,b,g,5.303,{frame,divisions:count,transom:0.754,depth:2.04,blind:false});
    f.panel(a,b,0.243,1.09,0.028,frame);
    f.ledge(a,b,g,g+0.387,-0.18,0.262,cement);
    f.ledge(a,b,g+0.361,g+0.434,-0.18,0.291,zinc);
    rod(f.at(a,3.352,0.14),f.at(b,3.352,0.14),0.026,zinc);
    for(let j=0;j<=count;j++){
      const u=a+(b-a)*j/count;
      rod(f.at(u,g+0.377,0.14),f.at(u,3.366,0.14),0.024,zinc);
      if(!(j%2))f.ledge(u-0.143,u+0.143,0.02,5.376,-1.39,-0.04,ribs);
      f.ledge(u-0.122,u+0.122,0,1.321,-0.067,0.126,clinker);
    }
  }
  for(const u of [x-1.24,x+1.24]){
    reveal(f,u-1.24,u+1.24,g,5.321,{frame,plane:-0.42,divisions:2,transom:0.774,depth:3.16,blind:false,sill:false});
    for(const s of [-1,1])f.ledge(u+s*0.14-0.019,u+s*0.14+0.019,3.11,3.914,-0.415,-0.29,steel);
  }
  for(const u of [x-2.52,x,x+2.52])f.ledge(u-0.115,u+0.115,g,5.41,-0.83,0.098,ribs);
  f.ledge(0,w,5.291,6.472,-5.47,0.325,cement);
  sign(f,'33 URSULA FRANKLIN STREET',x+5.81,5.784,5.62,0.245,0.359,frame);
  f.ledge(x-2.016,x+2.016,5.4,6.23,0.317,0.401,chalk);
  f.panel(x+1.74,x+1.95,5.44,6.17,0.416,violet);
  sign(f,'CAMH',x+0.913,5.72,1.16,0.272,0.417,violet);
  sign(f,'CENTRE FOR ADDICTION',x-0.757,5.856,1.87,0.098,0.418,frame);
  sign(f,'AND MENTAL HEALTH',x-0.766,5.676,1.64,0.099,0.418,frame);
  for(let u=0;u<w;u+=2.21)f.panel(u,u+0.018,5.29,6.46,0.338,mortar);
}

export function courtyard(p,hole){
  if(!hole)throw Error('33 Ursula Franklin requires the inner survey ring');
  const points=p.p.concat(hole.p).map(v=>new V(v.x,v.y,p.height));
  const plan=v=>new Vector2(v.x,v.y);
  for(const [a,b,c] of ShapeUtils.triangulateShape(p.p.map(plan),[hole.p.map(plan)])){
    quad(points[a],points[b],points[c],points[c],gravel);
  }
  // The positive-area loop is already oriented into the open garden.
  hole.p.forEach((a,i)=>research(new Front(a,hole.p[(i+1)%hole.p.length]),0,p.height,false,true));
}

// The stepped block against Spadina and the narrow glazed connecting
// passage are independent municipal solids. The small plant on the north
// side has no domestic sashes.
const clinker=new M(0x75433a,0.0215);
function westTower(f,i,z,h){
  const w=f.width, stairs=i===15||i===16||i===17;
  if(w<1.1||z>23){f.panel(0,w,z,h,0,clinker);return}
  if(stairs){
    f.panel(0,w,z,h,0,clinker);
    if(i===16){
      for(const x of [0.246,w-0.291]){
        for(let j=0;j<7;j++){
          const a=j*3.97;
          f.ledge(x-0.193,x+0.193,a,a+3.97,0,0.092,frame);
          f.panel(x-0.151,x+0.151,a+0.21,a+3.736,0.109,new M(0x9c825a,1.374));
          f.panel(x-0.15,x+0.15,a+1.81,a+1.874,0.126,frame);
        }
      }
    }
  }else{
    const n=Math.max(1,Math.round(w/7.05));
    for(let j=0;j<7;j++){
      const a=j*h/7,b=(j+1)*h/7;
      if(b<=z+0.25)continue;
      f.ledge(0,w,Math.max(z,a),a+1.21,-0.28,0.06,clinker);
      f.ledge(0,w,b-0.92,b,-0.28,0.061,clinker);
      f.ledge(0,w,a+1.195,a+1.294,-0.44,0.123,zinc);
      for(let k=0;k<n;k++){
        const l=k*w/n,r=l+w/n;
        reveal(f,l,r,a+1.28,b-0.883,{divisions:Math.max(1,Math.round((r-l)/1.232)),frame,plane:-0.28,sill:false,tint:0x1d3438});
        f.ledge(l,l+0.3,a+1.21,b-0.88,-0.36,0.05,cement);
        if(w>5)f.panel(l+0.4,l+1.49,a+1.288,b-0.93,-0.313,new M(0x46625e,0.35));
      }
    }
    for(const x of [0,w-0.327])f.ledge(x,x+0.33,z,h,-0.33,0.23,cement);
    if(i===12){
      f.ledge(0.43,w-0.38,h-1.51,h+0.17,0.09,0.268,chalk);
      sign(f,'CAMH',w*0.74,h-0.906,2.19,0.548,0.29,violet);
      sign(f,'CENTRE FOR ADDICTION',w*0.377,h-0.647,5.18,0.218,0.285,mortar);
      sign(f,'AND MENTAL HEALTH',w*0.377,h-1.031,4.37,0.217,0.285,mortar);
    }
  }
  parapet(f,h,clinker);
}

function clinicalWing(f,i,z,h){
  const w=f.width;
  if(w<2||z>6.99){f.panel(0,w,z,h,0,stone);return}
  const north=i===2 && f.n.y>0.97, entrance=north?257-f.o.x:-10;
  const n=Math.max(1,Math.round(w/4.26));
  for(let j=0;j<3;j++){
    const a=j*h/3,b=(j+1)*h/3;
    if(b<z+0.33)continue;
    const strip=(l,r)=>{
      if(r-l<0.093)return;
      f.ledge(l,r,a,a+0.895,-0.29,0.1,stone);
      reveal(f,l,r,a+0.895,b-0.57,{frame:zinc,divisions:Math.max(1,Math.round((r-l)/1.41)),transom:0.744,plane:-0.25});
      f.ledge(l,r,b-0.57,b,-0.4,0.09,stone);
    };
    if(j===0 && entrance>4 && entrance<w-4){
      strip(0,entrance-3.36);strip(entrance+3.36,w);
      shop(sub(f,entrance-3.36,entrance+3.36),0.16,b,[3.36],zinc);
      f.ledge(entrance-3.64,entrance+3.64,b-0.51,b-0.26,-0.21,2.53,cement);
      for(const s of [-1,1])f.ledge(entrance+3.25*s-0.106,entrance+3.25*s+0.106,0.096,b-0.46,2.11,2.34,frame);
      f.ledge(entrance-3.59,entrance+3.59,0.045,0.174,-0.29,3.42,stone);
    }else strip(0,w);
    for(let k=0;k<=n;k++){
      const x=k*w/n;
      if(!j&&Math.abs(x-entrance)<3.32)continue;
      f.ledge(x-0.217,x+0.217,a,b,-0.36,0.201,ribs);
    }
  }
  parapet(f,h,ribs);
}
export function hospital(f,id,i,z,h,seed){
  const w=f.width;
  if(id===138861)research(f,z,h,i===14);
  else if(id===138862)westTower(f,i,z,h);
  else if(id===138866)terrace(f,i,z,h);
  else if(id===138863||id===138864||id===138865){
    const stories=id===138863?2:1;
    for(let j=0;j<stories;j++){
      const a=h*j/stories,b=h*(j+1)/stories;
      if(z>=b)continue;
      if(w<4.34)f.panel(0,w,a,b,0,cement);
      else{
        f.panel(0,w,a,a+1.375,0,cement);
        reveal(f,0,w,a+1.375,b-1.12,{divisions:Math.ceil(w/1.58),frame,transom:0.65,plane:-0.23});
        f.ledge(0,w,b-1.12,b,-0.31,0.085,cement);
        for(let t=0;t<w-0.16;t+=3.17)f.ledge(t,t+0.174,a,b,-0.34,0.187,ribs);
      }
    }
    parapet(f,h,ribs);
  }
  else if(id===138882){
    if(w<1.33)f.panel(0,w,z,h,0,stone);
    else collegeTower(f,z,h,seed);
  }else if(id===138880){
    // Entrance pavilion is a single level. The front and doors belong
    // to collegeEntrance, the flanks meet the foot of the tall piers.
    if(i!==6){
      f.panel(0,w,z,0.84,0,cement);
      reveal(f,0,w,0.84,3.66,{frame,divisions:Math.max(1,Math.round(w/1.41)),blind:false,plane:-0.045});
      f.ledge(0,w,3.66,4.56,-0.09,0.16,stone);
    }
  }else if(id===138883)clinicalWing(f,i,z,h);
  else if(id===138875){
    for(const a of [0,3.3]){
      f.panel(0,w,a,a+1.04,0,clinker);
      reveal(f,0,w,a+1.04,a+2.741,{frame,divisions:Math.max(1,Math.round(w/1.39)),transom:0.66,plane:-0.21});
      f.ledge(0,w,a+2.741,a+3.3,-0.27,0.04,clinker);
    }
    parapet(f,h,stone);
  }else if(id===138871){
    station(f,i,z,h);
  }else if([138867,138868,138869,138870,138873,138874].includes(id)){
    f.panel(0,w,z,h,0,clinker);
    if(w>3.2&&f.n.x>0.94)grille(f,0.48,w-0.44,z+0.31,h-0.313,0.05,zinc,0.123);
    parapet(f,h,frame);
  }else if(id===138877){
    f.panel(0,w,z,h,0,cement);
    f.ledge(0,w,h-0.78,h-0.31,-0.067,0.04,zinc);
  }else{
    f.panel(0,w,z,h,0,cement);
    if(w>1.96 && h-z>1.06){
      if(z>8)grille(f,0.31,w-0.31,z+0.27,h-0.294,0.035,zinc,0.197);
      else if(w>5){
        const n=Math.floor(w/2.72);
        for(let k=0;k<n;k++){
          const x=w*(k+0.5)/n;
          // Deep ribs and vents on the service wings.
          grille(f,x-0.64,x+0.64,h-2.35,h-0.77,0.04,steel,0.164);
          f.ledge(x-1.11,x-0.98,z,h,-0.08,0.158,ribs);
        }
      }
    }
    parapet(f,h,stone);
  }
}
export function clinicSite(){
  group('33 Ursula Franklin / north stairs and garden');
  stair(0,true);
  B(285.31,-248.95,0.036,296.05,-244.12,0.164,stone);
  for(let x=286;x<296.05;x+=1.74)B(x,-248.95,0.163,x+0.021,-244.12,0.169,mortar);
  B(284.17,-249.82,0,286.01,-243.85,0.179,stone);
  const north=wall(230,-210.12,278,-210.12);
  north.ledge(19.65,20.44,0.42,1.563,6.17,6.26,chalk);
  north.ledge(19.985,20.073,0,0.52,6.187,6.23,frame);
  sign(north,'33',20.03,1.223,0.42,0.19,6.281,frame);
  north.panel(19.806,20.228,0.626,1.119,6.283,navy);
  // Each opaque stair enclosure straddles a re-entrant in the inner ring.
  for(const [x,y,w,d] of [[245.37,-228.78,4.25,4.87],[256.1,-228.74,4.36,4.87],
    [244.74,-264.26,4.26,4.05],[257.31,-264.16,4.27,4.05],
    [236.51,-251.62,3.56,7.37],[236.41,-242.18,3.56,7.41],
    [266.07,-251.47,3.47,7.32],[265.97,-241.98,3.47,7.41]]){
    B(x,y,0,x+w,y+d,18.44,clinker);
    B(x-0.08,y-0.08,18.44,x+w+0.08,y+d+0.08,18.58,cement);
    B(x+0.26,y+0.26,18.57,x+w-0.26,y+d-0.26,18.59,mortar);
  }
  B(244.6,-256.38,0.064,260.38,-253.98,0.142,gravel);
  B(254.13,-260.82,0.05,256.19,-250.479,0.144,gravel);
  for(const x of [246.53,251.93,257.42]){
    B(x-0.96,-258.06,0.058,x+0.91,-256.19,0.416,stone);
    B(x-0.84,-257.94,0.411,x+0.78,-256.31,0.429,mortar);
  }
  for(const y of [-255.42,-236.15]){
    B(285.69,y-3.51,0.057,286.16,y+3.51,0.47,gravel);
    B(285.62,y-3.55,0.47,286.22,y+3.55,0.563,stone);
  }
  // Low service spine, twin curbs and stepped offsets in the Daniels aerial.
  for(const [u,v,a,b] of [[189,-296,189,-286],[189,-286,186.2,-282],[186.2,-282,191,-277],[191,-277,191,-266]]){
    rod(new V(u,v,28.089),new V(a,b,28.089),0.114,zinc,10);
    for(const pct of [0.12,0.57,0.85]){
      const x=u+(a-u)*pct,y=v+(b-v)*pct;
      B(x-0.221,y-0.121,27.795,x+0.22,y+0.122,28.03,frame);
    }
  }
  B(191.79,-284.21,27.789,197.6,-281.83,28.46,frame);
  grille(wall(197.61,-284.21,191.78,-284.21),0.13,5.72,27.86,28.4,0.032,steel,0.119);
  // Concealed sides of the roof: service curb and parapet returns at
  // surveyed plant rooms, no extra rooftop storeys.
  for(const [x,y,w,d] of [[229.3,-225.6,4.91,2.82],[229.56,-270.32,2.85,4.95],
    [274.08,-269.99,2.83,4.89],[271.68,-225.32,4.96,2.87]]){
    B(x-0.19,y-0.19,16.27,x+w+0.19,y+d+0.19,16.51,zinc);
  }
}

// The pink canopy follows the diagonal footpath. The mitres share their
// end vertices so no triangular sliver of daylight appears on either bend.
export function serviceCourt(){
  group('CAMH / covered path and yard');
  const rose=new M(0xab5977,0.36), trim=new M(0xd894a3,0.32);
  const line=[[248.42,-277.5],[248.12,-284.55],[257.5,-292.82],[257.36,-298.75]];
  const tangent=i=>new V(...line[i+1]).sub(new V(...line[i])).unit();
  const stations=line.map(([x,y],i)=>{
    const u=tangent(Math.max(0,i-1)),v=tangent(Math.min(i,line.length-2));
    const b=u.add(v).unit(),k=1.095/(u.x*b.x+u.y*b.y);
    return (s,z)=>new V(x-s*b.y*k,y+s*b.x*k,z);
  });
  for(let i=1;i<stations.length;i++){
    const a=stations[i-1],b=stations[i];
    const span=b(0,0).sub(a(0,0)).len(),n=Math.ceil(span/4.8);
    for(const s of [-1,1]){
      const A=a(s,3.03),B=b(s,3.03),C=b(0,3.27),D=a(0,3.27);
      const face=(u,v,w,x,m)=>s>0?quad(u,v,w,x,m):quad(x,w,v,u,m);
      face(D,C,B,A,trim);
      face(b(0,3.081),a(0,3.081),a(s,2.836),b(s,2.836),chalk);
      face(A,B,b(s,2.836),a(s,2.836),rose);
      for(let j=0;j<n*3;j++){
        const interp=(r,h)=>a(r,h).add(b(r,h).sub(a(r,h)).scale(j/(n*3)));
        rod(interp(s,3.046),interp(0,3.282),0.022,rose,5);
        if(j%3)continue;
        const p=interp(0.91*s,0.05);
        pole(p.x,p.y,0.04,2.91,0.057,rose,8);
        block(p.x-0.061,p.y-0.061,p.x+0.061,p.y+0.061);
        rod(interp(s*0.91,2.36),interp(s*0.52,2.947),0.031,rose,6);
      }
    }
    rod(a(0,3.265),b(0,3.265),0.064,rose,7);
    quad(a(-1,0.151),b(-1,0.151),b(1,0.151),a(1,0.151),stone);
  }
  B(283.94,-289.5,0,287.62,-285.6,3.09,clinker);
  block(283.94,-289.5,287.62,-285.6);
  B(283.83,-289.61,3.09,287.73,-285.49,3.29,zinc);
  const hut=wall(287.62,-285.6,287.62,-289.5);
  hut.ledge(0.78,3.12,0.117,2.499,-0.051,0.046,zinc);
  hut.panel(1.923,1.972,0.136,2.431,0.057,frame);
  grille(hut,0.969,2.86,1.712,2.284,0.082,steel);
  // 250 College. The plant buildings are in the municipal data, but the
  // enclosing vertical screen, exhaust wells and supply ducts are not.
  group('250 College / penthouse screen and service yard');
  const shell=[[225.58,-334.42],[278.62,-335.17],[278.29,-359.73],[225.41,-358.97]];
  for(let i=0;i<4;i++){
    const f=wall(...shell[i],...shell[(i+1)%4]),w=f.width;
    f.ledge(-0.31,w+0.31,49.223,53.895,-0.185,0.192,ribs);
    sub(f,w,0,-0.185).panel(0,w,49.19,53.91,0,cement);
    f.ledge(-0.34,w+0.34,53.89,54.13,-0.23,0.231,steel);
    const n=Math.round(w/1.286);
    for(let j=0;j<=n;j++){
      const x=w*j/n;
      f.ledge(x-0.037,x+0.037,49.245,53.91,0.127,0.31,zinc);
    }
  }
  for(const x of [252.69,258.45]){
    B(x-2.51,-350.35,49.097,x+2.51,-344.17,53.9,steel);
    pole(x,-347.34,53.83,54.13,2.19,zinc,24);
    pole(x,-347.34,54.12,54.16,1.91,frame,24);
    for(let i=0;i<10;i++){
      const r=Math.PI*i/5;
      rod(new V(x,-347.34,54.17),new V(x+2*Math.cos(r),-347.34+2*Math.sin(r),54.17),0.052,steel,5);
    }
  }
  for(const [x,y,a,b,h] of [[216.36,-305.85,226.08,-301.69,11.84],[226.22,-307.77,231.68,-302.18,12.77],
    [247.86,-304.57,259.25,-301.55,11.87],[272.21,-307.85,281.92,-302.63,12.27],[260.43,-319.86,272.14,-315.34,12.21],
    [231.07,-329.13,241.15,-325.37,12.86],[243.73,-331.19,262.11,-326.79,13.68]]){
    B(Math.max(x,217.82),y,10.21,a,b,h,ribs);
    const f=wall(a,y,Math.max(x,217.82),y);
    grille(f,0.22,f.width-0.23,10.491,h-0.216,0.037,steel,0.196);
  }
  for(const [x,y,u,v] of [[221,-312,221,-303],[221,-303,246,-303],[246,-303,246,-308],
    [246,-308,244,-308],[235,-311,224,-311],[244,-311,256,-311],[256,-311,256,-323],
    [264,-313,264,-303],[264,-303,284,-303],[284,-303,284,-317],[228,-317,273,-317]]){
    for(const d of [-0.34,0.34]){
      const a=x===u?d:0,b=y===v?d:0;
      rod(new V(x+a,y+b,11.391),new V(u+a,v+b,11.391),0.253,steel,8);
      for(let j=0;j<1;j+=4.2/Math.hypot(x-u,y-v)){
        const p=x+(u-x)*j+a,q=y+(v-y)*j+b;
        B(p-0.16,q-0.16,10.216,p+0.16,q+0.16,11.289,zinc);
      }
    }
  }
}

function station(f,i,z,h){
  const w=f.width,green=new M(0x233a34,0.36);
  if(w>1.3){
    f.ledge(.017,w-.017,h-.206,h-.087,-.158,.126,cement);
    f.ledge(.016,w-.016,h-.103,h-.051,-.114,.155,zinc);
  }
  if(i===2){
    f.ledge(0,w,z,h,-0.352,-0.242,clinker);
    grille(f,0.53,w-0.59,1.157,2.879,-0.138,zinc,0.145);
    f.ledge(4.21,w,z,h,-0.329,0.126,clinker);
    f.ledge(0,4.21,2.809,h,-0.36,0.114,clinker);
  }else if(i!==0){
    f.panel(0,w,z,h,0,clinker);
    if(w>4.33)grille(f,1.08,w-0.83,h-1.98,h-0.53,0.041,zinc,0.156);
  }else{
    // Set back the double door; the adjacent gates look into the yards.
    // This edge starts above a buried four metre return against 138862.
    const x=(-257.267-f.o.y)/f.u.y;
    f.ledge(0,x-1.587,z,h,-0.574,0.07,clinker);
    f.ledge(x+1.587,w,z,h,-0.574,0.07,clinker);
    f.ledge(x-1.587,x+1.587,3.362,h,-0.574,0.07,clinker);
    f.panel(x-1.588,x+1.588,z,3.362,-0.563,frame);
    f.ledge(x-1.498,x+1.498,0.464,3.306,-0.56,-0.382,green);
    for(const q of [x-1.443,x+1.443]){
      for(const h of [.766,1.806,2.997]){
        f.ledge(q-.054,q+.054,h,q===x-1.443?h+.163:h+.136,-.387,-.332,steel);
        rod(f.at(q,h-.021,-.319),f.at(q,h+.19,-.319),.023,zinc,6);
      }
    }
    const u=x+1.768;
    if(u+.146<w){
      rod(f.at(u,z+.163,.133),f.at(u,h-.129,.133),.057,zinc,7);
      for(const p of [.496,1.837,3.127])f.ledge(u-.089,u+.089,p,p+.063,.046,.198,frame);
    }
    for(const dx of [-0.893,0.893]){
      f.ledge(x+dx-0.027,x+dx+0.027,0.46,3.3,-0.39,-0.352,frame);
      f.ledge(x+dx-0.178,x+dx+0.178,3.263,3.363,-0.264,-0.105,new M(0xffe6aa,1.53));
    }
    f.ledge(x-0.968,x-0.893,1.39,1.74,-0.376,-0.268,steel);
    f.ledge(x-0.821,x-0.765,1.43,1.68,-0.38,-0.305,steel);
    sign(f,'UNIVERSITY',x,2.928,1.23,0.151,-0.369,chalk);
    sign(f,'STATION',x,2.688,0.884,0.151,-0.369,chalk);
    for(const top of [2.241,1.626]){
      f.panel(x-0.216,x+0.216,top-0.301,top,-0.371,chalk);
      f.panel(x-0.216,x+0.216,top-0.094,top,-0.354,top>2?new M(0xb62930):navy);
      for(let j=0;j<3;j++)f.panel(x-0.151,x+0.151,top-0.153-j*0.052,top-0.135-j*0.052,-0.357,mortar);
    }
    f.ledge(x-1.619,x+1.619,0.051,0.463,-0.61,0.517,cement);
    f.ledge(x-1.671,x+1.671,0.026,0.318,0.487,0.911,stone);
  }
  parapet(f,h,clinker);
}

export function westYards(){
  group('University Station / service gates');
  const t=wall(205.76,-265.97,205.68,-253.77);
  t.ledge(7.87,9.46,0.033,0.166,0.648,21.33,stone);
  for(let i=1;i<22;i++)t.ledge(7.87,9.46,0.164,0.169,i,i+0.017,mortar);
  for(const [x,y,u,v,d] of [[200.04,-253.78,200.01,-249.84,10.916],[201.38,-262.04,201.36,-258.951,12.844]]){
    const gate=wall(x,y,u,v),w=gate.width;
    gate.ledge(0,w,0.026,0.151,-1.056,d,cement);
    for(const a of [0,w])gate.ledge(a-0.211,a+0.211,0,2.447,-0.493,0.263,clinker);
    for(let a=0.24;a<w-0.18;a+=0.141)gate.ledge(a,a+0.021,0.206,2.249,-0.02,0.012,frame);
    for(const z of [0.206,2.249])gate.ledge(0,w,z,z+0.063,-0.031,0.027,frame);
    gate.ledge(w/2-0.057,w/2+0.057,0.19,2.298,-0.041,0.037,frame);
    block(x-0.042,y-0.042,u+0.042,v+0.042);
  }
  // Concrete aprons and yard connections behind the tower.
  const asphalt=new M(0x736f69,0.0213);
  // The north drive is a single surveyed contour in layer 12. The
  // masonry thresholds meet it along y=-312.18. South of the tree
  // strip the College service lane has its own dropped kerbs.
  B(192.17,-312.18,0.071,212.77,-303.29,0.126,asphalt);
  B(192.17,-303.29,0.071,199.63,-295.74,0.126,asphalt);
  B(204.79,-303.29,0.071,212.77,-295.74,0.126,asphalt);
  B(199.63,-303.29,0.058,204.79,-284.93,0.153,cement);
  B(217.64,-291.24,0.045,284.19,-287.54,0.132,stone);
  for(let j=0;j<20;j++)B(218+j*3.26,-291.24,0.129,218.024+j*3.26,-287.54,0.137,gravel);
  const p=wall(167.11,-327.85,167.11,-302.38);
  for(const a of [5.1,7.434]){
    p.ledge(a-0.058,a+0.058,0.041,1.789,-0.099,0.02,frame);
  }
  p.ledge(4.636,7.913,0.948,1.946,-0.126,0.08,chalk);
  sign(p,'PUBLIC PARKING',6.293,1.523,1.373,0.117,0.093,frame);
  sign(p,'SHIPPING AND RECEIVING',6.28,1.291,1.891,0.094,0.091,frame);
  p.panel(4.65,7.89,0.979,1.024,0.092,violet);
  for(let j=0;j<13;j++){
    const t=5.03+j*1.191;
    p.ledge(t-0.054,t+0.054,0.074,0.789,-0.119,0.014,frame);
  }
  p.ledge(4.97,19.37,0.67,0.772,-0.128,0.023,frame);
  block(166.99,-322.86,167.16,-308.46);
}
