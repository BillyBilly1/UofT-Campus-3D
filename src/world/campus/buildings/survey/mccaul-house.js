// Montgomery Sisam's 240 McCaul has a white, glazed courtyard side and
// patterned red masonry on the public side. The four levels are visible
// in the architects' street elevation. The west wall steps at each stack.
import { M, B, v, rod, pole, quad, reveal, letters, shift, ash, metal, pale, aluminium, lamp } from '../park-east/common.js';
import { opening, hallDoor, condenser } from './lab-fittings.js';
import { glazing, upperPane } from '../interiors.js';

const brick=new M(0x914133,0.0215), overburn=new M(0x7b392e,0.0215), bond=new M(0xa64e42,0.0215);
const gray=new M(0x85847e,0.0216), white=new M(0xdddcd8,0.0214), oak=new M(0xa67551,0.2);
const cloth=new M(0xbbb5a7,0.12), plinth=new M(0xc1af96,0.0216), slate=new M(0x343f47,0.39);
const floors=[0.148,2.934,5.636,8.33,11.08];

function room(f,a,b,lo,hi,columns,curtain=false){
  const w=b-a;
  reveal(f,a,b,lo,hi,{frame:pale,depth:1.652,plane:-0.176,divisions:columns,sill:false,blind:false,tint:0x5a5248});
  const seed=Math.round(Math.abs(f.at(a,lo).y*2.39+f.at(b,lo).x*3.42+lo*7));
  f.ledge(a-0.044,b+0.044,lo-0.063,lo+0.012,-0.183,0.064,aluminium);
  for(const x of [a,b])f.ledge(x-0.027,x+0.027,lo,hi,-0.221,-0.108,pale);
  if(curtain && seed%5!==4){
    const extent=w*[0.25,0.41,0.69,0.936,0.164][seed%5];
    for(let x=a;x<a+extent;x+=0.094){
      const u=Math.min(a+extent,x+0.094);
      f.panel(x,u,lo+0.016,hi-0.012,-0.334,Math.round((x-a)/0.094)%2?cloth:white);
    }
  }
  f.ledge(a+0.09,b-0.071,lo+0.013,lo+0.302,-1.821,-1.121,oak);
  f.ledge(a+0.063,b-0.049,lo+0.308,lo+0.377,-1.803,-1.106,cloth);
  if(seed%3===0)f.ledge(a+0.231,b-0.228,hi-0.221,hi-0.139,-1.813,-1.499,lamp);
}

function relief(f,a,b,z,h){
  f.panel(a,b,z,h,0,brick);
  // The outer facing projects every sixth header. Keep the reveal clear.
  for(let x=a+0.126;x<b-0.104;x+=0.403) {
    let j=0;
    for(let y=z+0.044;y<h-0.096;y+=0.279){
      const s=x+(j++%2)*0.093;
      if(s+0.066<b)f.ledge(s-0.057,s+0.057,y,y+0.071,-0.014,0.04,j%3===0?bond:overburn);
    }
  }
}

function mcCaulEnd(f,south){
  const w=f.width;
  // Corner light, a single bedroom, then paired lights. North pavilion
  // reverses that rhythm and has a separate ground-floor window.
  const bays=south?[[0.148,0.43],[0.663,0.774],[0.908,1]]:[[0.129,0.26],[0.448,0.732],[0.882,1]];
  for(let j=1;j<4;j++){
    const z=floors[j],h=floors[j+1],lo=z+0.414,hi=h-0.434;
    let a=0;
    for(const [l,r] of bays){
      relief(f,a,w*l,z,h);
      relief(f,w*l,w*r,z,lo);
      relief(f,w*l,w*r,hi,h);
      room(f,w*l,w*r,lo,hi,r-l>0.15?2:1,true);
      a=w*r;
    }
    relief(f,a,w,z,h);
  }
  if(!south){
    for(const [a,b,l,r] of [[0,w*0.5,0,1.524],[w*0.5,w,w*0.519,w*0.653]]){
      relief(f,a,l,0.148,2.934);
      relief(f,r,b,0.148,2.934);
      relief(f,l,r,0.148,0.476);
      relief(f,l,r,2.369,2.934);
      room(f,l,r,0.476,2.369,1,true);
    }
    return;
  }
  // The covered entry is open to its metal gate, with a white soffit.
  const beyond=-1.99;
  opening(shift(f,beyond),0,w,0.07,2.93,w*0.31,w*0.552,0.16,2.697,plinth);
  // Move the pierced rear screen and its oak door behind the gate.
  f.ledge(w*0.31,w*0.552,0.16,2.697,beyond-0.13,beyond+0.018,oak);
  for(let i=1;i<9;i++){
    const u=w*(0.31+0.0242*i);
    f.ledge(u,u+0.014,0.169,2.685,beyond+0.011,beyond+0.03,gray);
  }
  quad(f.at(w,2.918,0),f.at(w,2.918,beyond),f.at(0,2.918,beyond),f.at(0,2.918,0),white);
  f.ledge(0,w,0.09,0.164,beyond,0.029,gray);
  for(const x of [0.806,1.18,w-1.086]){
    rod(f.at(x,0.154,-0.566),f.at(x,2.934,-0.566),0.139,white,12);
  }
  f.ledge(0,w*0.279,0.151,1.762,-0.446,0.056,plinth);
  f.ledge(w*0.687,w,0.151,1.762,-0.446,0.056,plinth);
  letters(f,'240',w*0.76,1.154,0.494,0.163,0.074,metal);
  f.ledge(w*0.049,w*0.228,0.869,1.477,-0.067,0.114,gray);
  f.ledge(w*0.055,w*0.222,0.911,1.438,0.103,0.132,plinth);
  const x=w*0.279, r=w*0.687;
  for(let i=0;i<=24;i++){
    const u=x+(r-x)*i/24,y=1.438+0.47*Math.sin(Math.PI*i/12)**2;
    rod(f.at(u,0.169,-0.211),f.at(u,y,-0.211),0.022,metal,5);
    if(i){
      const prev=1.438+0.47*Math.sin(Math.PI*(i-1)/12)**2;
      rod(f.at(u-(r-x)/24,prev,-0.211),f.at(u,y,-0.211),0.026,metal,5);
    }
  }
}

function whiteCourt(f,w){
  // Paired bedroom windows alternate with a taller glazed door. White
  // spandrels end on the same mullion as the panel above.
  const n=Math.max(1,Math.round(w/3.8));
  for(let j=0;j<4;j++){
    const z=floors[j],h=floors[j+1];
    for(let i=0;i<n;i++){
      const a=i*w/n,b=(i+1)*w/n,lo=z+(j===0||i%3===1?0.069:0.599),hi=h-0.286;
      opening(f,a,b,z,h,a+0.083,b-0.083,lo,hi,white);
      room(f,a+0.083,b-0.083,lo,hi,Math.max(1,Math.round((b-a)/1.34)));
      f.ledge(a,a+0.068,z,h,-0.164,0.017,aluminium);
      for(let q=z+0.098;q<lo;q+=0.146)f.panel(a,b,q,q+0.012,0.011,ash);
    }
    f.ledge(0,w,h-0.119,h-0.049,-0.131,0.103,pale);
  }
}

function bedroom(f,w,recess){
  const n=Math.max(1,Math.round(w/(recess?3.256:3.947)));
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
    const z=floors[j],h=floors[j+1],a=w*i/n,b=w*(i+1)/n;
    const x=(a+b)/2,r=Math.min((b-a)*(recess?0.235:0.307),1.15);
    opening(f,a,b,z,h,x-r,x+r,z+0.396,h-0.429,brick);
    room(f,x-r,x+r,z+0.396,h-0.429,recess?1:2,true);
    for(const k of [-1,1]){
      const l=x+k*(r+0.082);
      f.ledge(l-0.045,l+0.045,z+0.298,h-0.328,-0.047,0.036,bond);
    }
    f.ledge(x-r-0.1,x+r+0.1,h-0.435,h-0.287,-0.113,0.037,overburn);
  }
}

export function house(f,z,h){
  const w=f.width,p=f.at(w/2,0);
  if(p.x>619&&p.x<626 && p.y> -490&&p.y< -484){
    // A one-storey playhouse with a tapered roof in the courtyard.
    f.panel(0,w,z,2.254,0,white);
    if(f.n.x>0.98&&w>3) {
      f.ledge(0.366,1.674,0.161,2.1,-0.16,0.082,oak);
      f.ledge(2.009,3.202,0.752,1.77,-0.088,0.087,slate);
    }
    return;
  }
  f.panel(0,w,z,0.148,0,gray);
  if(p.x>680 && f.n.x>0.98 && w>7)mcCaulEnd(f,p.y< -505);
  else if(p.x>676 && p.x<678 && f.n.x>0.98){
    hallDoor(f,w/2,0.16,2.733,w/2-0.067);
    f.panel(0,w,2.73,11.08,-0.176,glazing(upperPane));
    f.panel(0,w,2.73,11.08,-2.077,oak);
    for(const y of [2.739,5.636,8.33,10.931]){
      f.ledge(0,w,y,y+0.146,-1.979,0.033,pale);
      f.ledge(0.326,w-0.326,y-0.326,y-0.234,-1.744,-1.351,lamp);
    }
    f.ledge(w/2-0.037,w/2+0.037,2.748,11.08,-0.216,0.075,aluminium);
  }else if(w<1.861)f.panel(0,w,0.145,h,0,brick);
  else if((f.n.x>0.98 && p.x<620 && p.y> -504)||
    (f.n.y>0.98&&p.y< -491&&p.y> -504 && w>12)||
    (f.n.y< -0.98&&p.y> -473&&w>4))whiteCourt(f,w);
  else bedroom(f,w,p.x<607.99);
  f.ledge(-0.027,w+0.027,h-0.126,h+0.077,-0.191,0.092,aluminium);
}

export function houseRoof(){
  const h=11.08,solar=new M(0x293d52,0.47);
  for(const y of [-511.692,-506.221]){
    for(const x of [624.181,641.71,654.596]){
      for(let i=0;i<8;i++){
        const a=x+i*1.301,b=a+1.241;
        B(a,y,h,a+0.081,y+1.91,h+0.147,metal);
        quad(v(a,y,h+0.156),v(b,y,h+0.156),v(b,y+1.927,h+0.593),v(a,y+1.927,h+0.593),solar);
        rod(v(a,y+1.927,h),v(a,y+1.927,h+0.593),0.027,aluminium,5);
        rod(v(a,y+1.927,h+0.593),v(b,y+1.927,h+0.593),0.021,aluminium,5);
      }
    }
  }
  for(const [x,y,n,m] of [[642.299,-501.608,4,3],[650.109,-500.694,2,3]])condenser(x,y,h,n,m);
  for(const [x,y] of [[613.46,-466.04],[614.81,-511.325],[632.271,-465.446]]){
    pole(x,y,h,h+0.672,0.21,metal,9);
    pole(x,y,h+0.632,h+0.753,0.321,pale,9);
  }
  // The small projecting lights are connected to the north-facing court
  // with a short covered walkway. The pointed playhouse is free of the roof plate.
  const points=[[621.041,-489.084],[624.93,-489.024],[624.89,-485.34],[620.95,-485.39]];
  const peak=(x,y)=>v(622.93+(x-622.93)*0.203,-487.19+(y+487.19)*0.203,5.238);
  for(let i=0;i<4;i++){
    const [x,y]=points[i],[u,b]=points[(i+1)%4];
    quad(v(x,y,2.253),v(u,b,2.253),peak(u,b),peak(x,y),white);
    for(let j=1;j<14;j++){
      const t=j/14;
      rod(v(x,y,2.253).scale(1-t).add(peak(x,y).scale(t)),v(u,b,2.253).scale(1-t).add(peak(u,b).scale(t)),0.013,pale,4);
    }
  }
  quad(...points.map(([x,y])=>peak(x,y)),aluminium);
  B(617.67,-488.717,2.202,621.179,-487.126,2.337,white);
  quad(v(617.71,-488.74,2.237),v(617.67,-487.16,2.237),v(617.67,-487.16,11.08),v(617.71,-488.74,11.08),white);
}
