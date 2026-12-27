// The former Central Reference Library. College has a pair of projecting
// pavilions. St George has a later, rectilinear entrance with a balustrade.
import { M, V, B, quad, rod, pole, wall, frame, mortar, chalk, steel, sign, sub, arch, reveal, parapet,
  cornice, glazing, shopPane, grille, slate } from './details.js';
import { emitter } from '../design.js';

const brick=new M(0xbe9e66,0.0215), yellow=new M(0xc4ac7e,0.0215),
  course=new M(0xbca888,0.0216),carved=new M(0xd5bf97,0.0212),
  granite=new M(0x9e9183,0.0216),oak=new M(0x593624,0.0218),black=new M(0x2e2925,0.36),
  warm=new M(0xffdfaa,1.29),azure=new M(0x185482,0.0219);

function capital(f,x,z){
  f.ledge(x-0.532,x+0.532,z-0.081,z+0.122,0.057,0.401,carved);
  f.ledge(x-0.461,x+0.461,z+0.118,z+0.682,0.039,0.386,course);
  for(let i=-2;i<=2;i++){
    const a=x+i*0.153;
    rod(f.at(a,z+0.059,0.398),f.at(a+i*0.067,z+0.395,0.543),0.067,carved,6,0.123);
    rod(f.at(a+i*0.067,z+0.395,0.543),f.at(a+i*0.048,z+0.556,0.461),0.123,carved,6,0.036);
  }
  for(const s of [-1,1]){
    const u=x+0.421*s;
    rod(f.at(u,z+0.583,0.244),f.at(u,z+0.583,0.608),0.151,carved,9);
    rod(f.at(u,z+0.583,0.59),f.at(u,z+0.583,0.633),0.093,course,9);
  }
  f.ledge(x-0.608,x+0.608,z+0.688,z+0.764,0.044,0.644,carved);
}

function entablature(f,h,material=brick){
  const w=f.width;
  f.ledge(0,w,h-1.989,h-1.843,-0.106,0.329,course);
  f.ledge(0,w,h-1.846,h-1.729,-0.11,0.401,carved);
  f.ledge(0,w,h-1.737,h-0.742,-0.283,0.174,material);
  f.ledge(0,w,h-0.75,h-0.638,-0.104,0.332,course);
  const count=Math.round(w/0.633);
  for(let j=0;j<count;j++){
    const x=w*(j+0.5)/count;
    f.ledge(x-0.119,x+0.119,h-0.63,h-0.352,0,0.497,course);
    f.ledge(x-0.141,x+0.141,h-0.468,h-0.301,0,0.548,carved);
  }
  cornice(f,h-0.057,carved,0.614);
  f.ledge(-0.083,w+0.083,h-0.227,h-0.069,-0.123,0.641,carved);
  parapet(f,h,course);
}

function pediment(f,x,h){
  // Low segmental head with square modillions and a central lozenge.
  const z=h+0.09,r=4.72,rise=1.816;
  const p=(j,d=0.205)=>f.at(x+r*j,z+rise*(1-j*j),d);
  const o=f.at(x,z-0.196,0.205);
  for(let j=0;j<32;j++){
    const a=j/16-1,b=a+1/16;
    const l=p(a),u=p(b);
    quad(o,l,u,u,brick);
    quad(f.at(x,z,-0.361),p(b,-0.361),p(a,-0.361),p(a,-0.361),brick);
    const y=(v,r,d)=>p(v,d).add(new V(0,0,r));
    for(const [low,hi,d,mat] of [[-0.061,0.104,0.337,carved],[0.104,0.288,0.494,course],[0.288,0.379,0.56,chalk]]){
      quad(y(b,low,d),y(a,low,d),y(a,hi,d),y(b,hi,d),mat);
      quad(y(a,low,d),y(b,low,d),y(b,low,-0.366),y(a,low,-0.366),mat);
      quad(y(a,hi,-0.371),y(b,hi,-0.371),y(b,hi,d),y(a,hi,d),mat);
    }
    if(j%2===0&&j>1&&j<31){
      const t=x+r*a;
      f.ledge(t-0.136,t+0.136,l.z-0.274,l.z+0.048,0.123,0.45,carved);
    }
  }
  f.ledge(x-r,x+r,z-0.33,z+0.036,-0.424,0.51,course);
  quad(f.at(x,z+0.347,0.23),f.at(x-0.403,z+0.763,0.23),
    f.at(x,z+1.173,0.23),f.at(x+0.403,z+0.763,0.23),carved);
}

function cartouche(f,x,top,west){
  const z=top+0.915;
  f.ledge(x-1.238,x+1.238,z-0.064,z+1.693,-0.042,0.291,carved);
  f.ledge(x-1.093,x+1.093,z+0.123,z+1.518,0.214,0.313,granite);
  f.panel(x-1.046,x+1.046,z+0.167,z+1.477,0.331,new M(0xddc7a9,0.42));
  arch(f,x,z+1.451,1.21,0.659,0.127,0.394,course);
  for(const s of [-1,1]){
    rod(f.at(x+s*1.096,z+1.483,0.37),f.at(x+s*0.41,z+1.926,0.37),0.077,carved);
    rod(f.at(x+s*0.829,z+1.827,0.26),f.at(x+s*0.829,z+1.827,0.419),0.15,carved,10);
  }
  rod(f.at(x,z+1.927,0.23),f.at(x,z+1.927,0.537),0.219,carved,8);
  if(!west){
    sign(f,'KOFFLER',x,z+1.036,1.023,0.158,0.349,mortar);
    sign(f,'STUDENT SERVICES',x,z+0.748,1.817,0.153,0.349,mortar);
    sign(f,'CENTRE',x,z+0.454,0.871,0.164,0.349,mortar);
  }
}

function bookSign(f,x,z,words){
  f.ledge(x-0.617,x+0.617,z,z+0.985,0.042,0.118,azure);
  sign(f,'U OF T',x,z+0.679,0.688,0.13,0.141,chalk);
  sign(f,words,x,z+0.318,1.045,0.228,0.141,chalk);
}

function entrance(f,x,g,east=false,west=false){
  const top=g+(east?3.422:4.073),r=east?1.138:1.107;
  reveal(f,x-r,x+r,g,top,{frame:oak,depth:3.61,divisions:2,plane:-0.493,
    transom:east?0.759:0.719,tint:0x4c372a,blind:false,sill:false,glass:glazing(shopPane)});
  const t=top-(east?0.865:1.153);
  f.ledge(x-r,x+r,t-0.112,t+0.083,-0.514,-0.362,oak);
  for(const s of [-1,1]){
    const u=x+s*0.552;
    for(const y of [u-0.458,u+0.458])f.ledge(y-0.083,y+0.083,g,t,-0.529,-0.393,oak);
    f.ledge(u-0.493,u+0.493,g,g+0.428,-0.565,-0.383,oak);
    f.ledge(u-0.49,u+0.49,g+1.229,g+1.303,-0.591,-0.391,oak);
    const k=x+s*0.189;
    rod(f.at(k,g+0.84,-0.286),f.at(k,g+1.52,-0.286),0.025,steel,6);
    for(const z of [g+0.892,g+1.491])
      rod(f.at(k,z,-0.463),f.at(k,z,-0.278),0.018,steel,5);
    const d=x+s*r;
    for(const [a,b,D,m] of [[0,0.119,0.209,course],[0.119,0.202,0.289,carved],[0.202,0.508,0.218,course],[0.508,0.579,0.282,carved]]){
      f.ledge(d+(s>0?a:-b),d+(s>0?b:-a),g,top+b,-0.495,D,m);
      f.ledge(x-r-a,x+r+a,top+a,top+b,-0.35,D,m);
    }
  }
  f.ledge(x-1.896,x+1.896,top+0.58,top+0.728,-0.053,0.46,course);
  f.ledge(x-2.017,x+2.017,top+0.728,top+0.892,-0.081,0.559,carved);
  f.ledge(x-0.323,x+0.323,top-0.141,top+0.537,0.053,0.411,carved);
  f.ledge(x-r,x+r,t+0.165,t+0.29,-2.67,-2.23,warm);
  if(west){
    f.panel(x-r+0.09,x+r-0.09,t+0.13,top-0.07,-0.816,new M(0xf8dfae,-1.487));
    for(const s of [-1,1]){
      const u=x+s*0.522;
      f.panel(u-0.314,u+0.314,g+0.453,t-0.138,-1.291,new M(0xb4996e,-1.448));
    }
  }
  // The College west light must reach the jambs on the street side of
  // the recessed glass. Keep the transom light inside the other entries.
  emitter(f.at(x,t,west?0.648:-0.58),7.42,west?6.913:5.78,0xffdb9b,2);
  if(east){
    for(const s of [-1,1]){
      const u=x+1.84*s;
      f.ledge(u-0.101,u+0.101,g+1.987,g+2.487,0,0.204,black);
      f.ledge(u-0.074,u+0.074,g+2.042,g+2.408,0.196,0.238,warm);
    }
    bookSign(f,x-2.489,g+1.291,'BOOK STORE');
  }else{
    if(!west)sign(f,'214',x,t+0.364,0.585,0.231,-0.397,chalk);
    cartouche(f,x,top,west);
    bookSign(f,x+2.836,g+0.881,'BOOK STORE');
    if(west)bookSign(f,x-2.887,g+0.944,'UT');
  }
  return top;
}

function highWindow(f,x,r,lo,hi,mat){
  const head=hi-0.343;
  reveal(f,x-r,x+r,lo,hi,{frame:black,plane:-0.178,divisions:3,transom:0.719,depth:2.64,tint:0x4b443d,blind:false});
  for(let j=0;j<12;j++){
    const p=u=>f.at(x-r*Math.cos(Math.PI*u/12),head+0.342*Math.sin(Math.PI*u/12),0.018);
    const a=p(j),b=p(j+1);
    quad(b,a,f.at(x-r*Math.cos(Math.PI*j/12),hi+0.038,0.018),
      f.at(x-r*Math.cos(Math.PI*(j+1)/12),hi+0.038,0.018),mat);
  }
  arch(f,x,head,r,0.342,0.169,0.102,mat);
  f.ledge(x-r-0.141,x+r+0.141,hi+0.511,hi+0.83,0,0.125,course);
  f.ledge(x-0.192,x+0.192,hi+0.039,hi+0.827,0,0.196,carved);
  for(const s of [-1,1])rod(f.at(x+s*0.19,hi+0.612,0.143),f.at(x+s*0.63,hi+0.662,0.153),0.101,carved,8,0.021);
  f.ledge(x-r-0.124,x+r+0.124,lo-0.165,lo+0.027,-0.114,0.153,carved);
  f.panel(x-r+0.06,x+r-0.06,hi-0.298,hi-0.18,-1.471,warm);
}

function libraryBay(f,a,b,h,reading=true){
  const x=(a+b)/2,r=Math.min(1.123,(b-a)*0.292);
  if(r<0.459){f.panel(a,b,0,h,0,brick);return}
  const c=reading?4.546:4.24;
  f.panel(a,b,0,0.967,0,course);
  f.panel(a,x-r,0.967,3.362,0,course);
  f.panel(x+r,b,0.967,3.362,0,course);
  reveal(f,x-r,x+r,0.967,3.362,{frame:black,divisions:2,transom:0.663,depth:2.91,blind:false,tint:0x8c785d});
  f.panel(x-r+0.09,x+r-0.09,1.012,3.33,-2.91,new M(0xa68760,1.123));
  f.panel(a,b,3.362,c,0,course);
  f.panel(a,b,c,c+1.819,0,brick);
  f.panel(a,x-r,c+1.819,12.34,0,brick);
  f.panel(x+r,b,c+1.819,12.34,0,brick);
  highWindow(f,x,r,c+1.819,12.34,brick);
  f.panel(a,b,12.34,h,0,brick);
  f.ledge(a,b,c-0.135,c+0.149,-0.086,0.247,carved);
  f.ledge(a,b,0.396,0.596,-0.08,0.212,granite);
}

function pavilion(f,i,h){
  const east=i===6,west=i===15,x=f.width/2;
  const g=east?0.773:west?0.294:2.454;
  // Central apron from pilaster to pilaster. Two windows on the side
  // pavilions belong to the same reading room as the central bays.
  const r=east?4.297:4.309;
  for(const [a,b] of [[0,x-r],[x+r,f.width]]){
    if(b-a>2.012)libraryBay(f,a,b,h);
    else f.panel(a,b,0,h,0,brick);
  }
  const span=east?1.138:1.107, top=g+(east?3.422:4.073),base=east?4.679:4.546;
  f.panel(x-r,x+r,0,g,0,course);
  for(const [a,b] of [[x-r,x-span],[x+span,x+r]]){
    f.panel(a,b,g,base,0,course);
    f.panel(a,b,base,Math.max(top,base),0,east?yellow:brick);
  }
  if(east){
    f.panel(x-r,x+r,base,5.36,0,yellow);
    f.panel(x-span,x+span,top,base,0,course);
    f.panel(x-r,x-1.081,5.36,10.19,0,yellow);
    f.panel(x+1.081,x+r,5.36,10.19,0,yellow);
    reveal(f,x-1.081,x+1.081,5.36,10.19,{frame:black,divisions:2,transom:0.741,plane:-0.37});
    f.panel(x-r,x+r,10.19,h,0,yellow);
    for(let j=0;j<8;j++){
      const u=x+(j-3.5)*0.339;
      f.ledge(u-0.107,u+0.107,5.04,5.267,0.319,0.622,carved);
      rod(f.at(u,5.22,0.485),f.at(u,5.743,0.485),0.113,carved,7,0.054);
      f.ledge(u-0.086,u+0.086,5.71,5.801,0.359,0.644,carved);
    }
    f.ledge(x-1.763,x+1.763,5.779,5.914,0.05,0.707,carved);
    for(const s of [-1,1])f.ledge(x+1.559*s-0.168,x+1.559*s+0.168,5.079,5.781,0.019,0.681,carved);
    f.ledge(x-1.31,x+1.31,10.146,10.481,0,0.247,carved);
    f.ledge(x-1.323,x+1.323,10.427,12.288,0,0.158,carved);
    f.panel(x-1.105,x+1.105,10.629,12.101,0.181,course);
    f.ledge(x-4.12,x+4.12,h,h+1.259,-0.651,0.166,course);
    f.ledge(x-4.272,x+4.272,h+1.233,h+1.416,-0.748,0.241,carved);
  }else{
    if(top<base)f.panel(x-span,x+span,top,base,0,course);
    f.panel(x-r,x+r,Math.max(base,top),h,0,brick);
    pediment(f,x,h);
  }
  for(const s of [-1,1]){
    for(const u of [x+s*2.641,x+s*3.816]){
      f.ledge(u-0.41,u+0.41,base,h-2.664,-0.103,0.316,east?carved:brick);
      for(let j=0;j<3;j++)f.ledge(u-0.518,u+0.518,base-0.074+j*0.131,base+0.071+j*0.131,-0.08,0.437,course);
      capital(f,u,h-2.741);
    }
    f.ledge(x+4.211*s-0.061,x+4.211*s+0.061,0.123,base,0,0.103,granite);
  }
  entrance(f,x,g,east,west);
}

export function library(f,i,z,h){
  const w=f.width;
  if(z>0.04||w<1.76){
    f.panel(0,w,z,h,0,brick);
    parapet(f,h,carved);
    return;
  }
  if(i===11||i===15||i===6)pavilion(f,i,h);
  else if(i>=8&&i<=16){
    const n=i===13?7:Math.max(1,Math.round(w/4.206));
    for(let j=0;j<n;j++)libraryBay(f,w*j/n,w*(j+1)/n,h);
  }else{
    // St George's northern addition has paired, stone-framed windows
    // above a dressed base. The back is simpler than the frontage.
    const stGeorge=i===2||i===4;
    const n=Math.max(1,Math.round(w/(stGeorge?3.209:3.82)));
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n,x=(a+b)/2,r=Math.min(0.837,(b-a)*0.29);
      for(const [g,l,t,k] of [[0,1.193,3.45,4.56],[4.56,5.186,8.61,9.35],[9.35,10.162,13.31,h]]){
        const m=g?yellow:course;
        f.panel(a,b,g,l,0,m);
        f.panel(a,x-r,l,t,0,m);
        f.panel(x+r,b,l,t,0,m);
        reveal(f,x-r,x+r,l,t,{frame:black,divisions:2,transom:0.698,plane:-0.165,depth:1.86});
        f.panel(a,b,t,k,0,m);
        f.ledge(x-r-0.093,x+r+0.093,l-0.106,l+0.018,-0.317,0.146,course);
        if(stGeorge&&g)f.ledge(x-r-0.029,x+r+0.029,t,t+0.514,0,0.113,carved);
      }
    }
    f.ledge(0,w,4.433,4.647,-0.09,0.213,carved);
  }
  entablature(f,h);
}

export function readingRoof(){
  // Surveyed centreline of the long multi-light roof over the stacks.
  const x=432.07,y=-345.88,end=-312.37;
  B(x-4.283,y-0.23,16.46,x+4.283,end+0.23,17.07,granite);
  const pane=glazing(shopPane);
  for(const s of [-1,1]){
    const p=(u,t)=>new V(x+s*u,t,18.57-u*0.348);
    const a=p(0,y),b=p(4.119,y),c=p(4.119,end),d=p(0,end);
    const roof=(m,k)=>{
      const v=new V(0,0,k);
      if(s===1)quad(a.add(v),b.add(v),c.add(v),d.add(v),m);
      else quad(d.add(v),c.add(v),b.add(v),a.add(v),m);
    };
    roof(new M(0x313638,0.22),-0.118);
    roof(pane,0);
    for(let i=0;i<=29;i++){
      const t=y+(end-y)*i/29;
      rod(p(0,t),p(4.12,t),0.047,steel,5);
    }
    for(const u of [1.03,2.06,3.09,4.124])rod(p(u,y),p(u,end),0.051,steel,5);
  }
  for(const f of [wall(x+4.12,y,x-4.12,y),wall(x-4.12,end,x+4.12,end)])f.wedge(0,8.24,17.038,18.574,0,slate);
  rod(new V(x,y,18.601),new V(x,end,18.601),0.073,steel,6);
  for(const [a,b,c,d] of [[414,-315,423.23,-312.33],[421,-346.28,427.16,-341.11],[406.21,-336.95,412.76,-331.2]]){
    B(a,b,16.48,c,d,17.91,course);
    B(a-0.117,b-0.113,17.898,c+0.12,d+0.13,18.021,steel);
    grille(wall(c,b,a,b),0.416,c-a-0.433,16.641,17.714,0.092,mortar,0.131);
  }
}
