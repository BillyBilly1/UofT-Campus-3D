// #166 143–219 s and #17 285–369 s. The two courts have different
// paving, benches and planting. The circular bed is dry in #166.
import { M,V,B,quad,rod,pole,wall,steel,frame,stone,block,group,grille,rail,
  sign,chalk } from './details.js';
import { Dice,place,emitter,hedge } from '../design.js';
const enamel=new M(0x215683,0.0219), silver=new M(0xbbc2c1,0.387),
  cobalt=new M(0x699ac9,1.531),hardwood=new M(0x795941,0.0218),
  stain=new M(0x564136,0.0218),sand=new M(0xb5aa9b,0.0214),
  green=new M(0x2e5045,0.312),metal=new M(0x51585b,0.419);

function slats(x,y,u,v,b=false){
  const w=Math.hypot(x-u,y-v);
  place(new V(x,y,0),new V((u-x)/w,(v-y)/w,0),()=>{
    B(0,-0.356,0.124,w,0.356,0.529,stain);
    for(let k=-3;k<=3;k++)B(-0.067,k*0.112-0.053,0.512,w+0.067,k*0.112+0.052,0.643,k%2?hardwood:stain);
    for(let h=0.034;h<w-0.08;h+=0.109)for(const d of [-0.357,0.357]){
      B(h,d-0.012,0.196,h+0.094,d+0.011,0.531,h%0.4>0.2?stain:hardwood);
    }
    if(b){
      B(0.27,-0.312,0.634,w-0.24,0.342,0.722,enamel);
      for(const a of [0.295,w-0.311])B(a,-0.289,0.649,a+0.081,0.311,0.914,enamel);
    }
  });
  block(Math.min(x,u)-0.231,Math.min(y,v)-0.231,Math.max(x,u)+0.231,Math.max(y,v)+0.231);
}

// Short runners with small clusters on the mortar joints. Reuse this
// for the other ivy-covered College walls, with a per-wall distribution.
export function creeper(f,x,z,width,h,seed,d=0.242){
  const rng=new Dice(seed),leaves=[0x48632a,0x48652c,0x405c29,0x7f883d,0x344f2b].map(c=>new M(c,-0.76));
  for(let i=0;i<Math.ceil(width*3.19);i++){
    const u=x+width*rng.sample(),l=h*rng.sample(0.45,1.06),steps=Math.ceil(l/0.183);
    let a=f.at(u,z,d);
    for(let k=1;k<=steps;k++){
      const b=f.at(u+0.13*Math.sin(k*0.44+i)+rng.sample(-0.046,0.041),z+l*k/steps,d+rng.sample(0.023,0.118));
      rod(a,b,0.009,stain,4);
      for(let j=0;j<5;j++){
        const m=a.add(b.sub(a).scale(rng.sample())).add(f.u.scale(rng.sample(-0.171,0.172)));
        const t=m.add(f.n.scale(rng.sample(0.025,0.077))),w=f.u.scale(rng.sample(0.048,0.084));
        quad(m.add(new V(0,0,0.069)),t.add(w),t.sub(new V(0,0,0.071)),t.sub(w),leaves[rng.sample(0,5)|0]);
      }
      a=b;
    }
  }
}

export function west(){
  group('Chemistry / west pavers, blue benches and vine wall');
  // #166, 219–228 s. Low striped bumper ends before the walk-through.
  const safety=new M(0xe2ac2f,0.0219);
  for(const [a,b] of [[-57.816,-54.188],[-51.626,-50.242]]){
    B(330.197,a,0.152,330.641,b,0.213,safety);
    for(let y=a+0.017;y<b-0.21;y+=0.59)B(330.271,y,0.205,330.574,y+0.224,0.236,frame);
  }
  for(const [a,b] of [[333.551,339.473],[347.414,353.045],[363.63,370.795]]){
    slats(a,-59.416,b,-59.416);
  }
  slats(357.377,-51.246,361.102,-51.246,true);
  slats(361.142,-51.203,363.891,-49.321);
  slats(363.846,-49.297,366.982,-49.299,true);
  slats(344.163,-51.215,347.506,-51.215,true);
  const face=wall(393.21,-43.797,333.03,-44.367);
  for(const x of [5.48,8.17,11.343,14.295,17.265,20.264]){
    creeper(face,x-0.271,0.209,0.693,6.979,x*451|0,0.48);
  }
  for(const x of [375.155,384.21]){
    B(x-0.16,-59.989,3.527,x+0.16,-49.921,3.604,metal);
    for(let i=0;i<23;i++)B(x-0.169,-60.021+i*0.465,3.599,x+0.169,-59.979+i*0.465,3.966,silver);
  }
  // The Huron end has a short service hut set behind the gate.
  B(332.145,-49.461,0.161,336.464,-45.89,2.826,metal);
  for(let k=0;k<22;k++)B(332.053,-49.485,0.192+k*0.119,336.455,-49.455,0.293+k*0.119,sand);
  B(332.126,-49.451,0.249,332.361,-45.962,2.822,sand);
  for(let j=0;j<12;j++){
    const dx=j*0.188;
    for(let i of [-1,1]){
      const x=334.282+dx*i;
      B(x-0.111,-49.646,3.53-0.337*dx,x+0.106,-45.745,3.629-0.338*dx,metal);
      B(x-0.098,-49.473,2.793,x+0.098,-49.397,3.566-0.338*dx,sand);
    }
  }
  block(332.144,-49.451,336.465,-45.879);
  for(const x of [331.86,334.47]){
    pole(x,-52.847,0.124,1.265,0.066,metal,8);
    for(const y of [-52.108,-51.544]){
      pole(x,y,0.137,1.077,0.057,metal);
      rod(new V(x,y,1.018),new V(x,-52.847,1.016),0.029,steel);
    }
  }
}

export function lights(){
  group('Chemistry / pipe lights and the timber garden');
  const post=(x,y)=>{
    pole(x,y,0.133,5.912,0.137,silver,12);
    for(const h of [0.228,1.136,4.653])pole(x,y,h,h+0.091,0.145,steel,12);
    for(let j=0;j<6;j++){
      const t=j*Math.PI/3;
      pole(x+Math.cos(t)*0.14,y+Math.sin(t)*0.14,1.152,1.201,0.018,metal,5);
    }
    pole(x,y,5.327,5.812,0.143,cobalt,12);
    pole(x,y,5.807,5.884,0.154,silver,12);
    emitter(new V(x,y,5.29),7.51,5.165,0xdeeaff,2);
  };
  for(let k=0;k<3;k++){
    post(388.933+k*2.116,-51.914);
    post(388.933+k*2.116,-48.494);
  }
  for(const x of [395.366,397.617,399.908])post(x,-51.931);
  for(const y of [-47.544,-50.15])slats(388.097,y,396.699,y);
  slats(403.452,-50.134,403.633,-53.212);
  for(const y of [-51.998,-48.366]){
    B(388.788,y-0.076,3.766,400.013,y+0.077,3.983,silver);
    B(388.792,y-0.049,3.718,400.022,y+0.041,3.781,new M(0xfff2ce,1.423));
  }
  for(let i=0;i<18;i++)B(388.811+i*0.649,-52.282,3.971,388.934+i*0.649,-48.019,4.094,silver);
  B(391.874,-70.802,0.839,396.693,-68.293,0.916,sand);
  for(const x of [391.938,396.477])pole(x,-69.235,0.923,1.111,0.077,metal);
  for(let j=0;j<7;j++){
    const a=j*0.932,x=394.421+3.507*Math.cos(a),y=-68.774+3.434*Math.sin(a);
    pole(x,y,0.218,0.266,0.239,steel,12);
    pole(x,y,0.263,0.275,0.188,frame,12);
  }
  hedge(new V(385.344,-100.73,0.176),new V(385.344,-72.833,0.176),1.296,0.914,0x4d6925,17);
  hedge(new V(399.025,-63.854,0.186),new V(399.164,-69.849,0.186),0.91,0.879,0x4f7425,23);
}

// #166, 41–48 s. Matching green benches face each other across the
// apron. The two silver posts are on the turn into the south path.
export function forecourt(){
  for(const [x,s] of [[436.87,-1],[445.27,1]]){
    for(const y of [-120.204,-123.89,-127.393]){
      for(let j=-3;j<=3;j++)B(x+j*0.074-0.031,y-0.889,0.524,x+j*0.074+0.031,y+0.889,0.581,green);
      for(let j=0;j<4;j++){
        const b=x+s*(0.193+j*0.032);
        B(b-0.024,y-0.892,0.665+j*0.095,b+0.024,y+0.892,0.741+j*0.095,green);
      }
      for(const d of [-0.735,0.735]){
        const a=(u,h)=>new V(x+s*u,y+d,h);
        for(const k of [-1,1])rod(a(k*0.245,0.155),a(k*0.11,0.535),0.043,green,6);
        rod(a(-0.257,0.518),a(0.243,0.518),0.048,green,5);
        rod(a(0.148,0.514),a(0.364,1.056),0.042,green,6);
        for(let j=0;j<6;j++){
          const p=t=>a(0.205-0.441*Math.sin(t*Math.PI/12),0.531+0.269*Math.sin(t*Math.PI/6));
          rod(p(j),p(j+1),0.026,green,6);
        }
      }
      block(x-0.254,y-0.89,x+0.254,y+0.89);
    }
  }
  B(446.243,-129.111,0.119,448.621,-117.411,0.197,new M(0x62803b,0.0217));
  for(const x of [439.717,442.285]){
    const y=-130.527;
    pole(x,y,0.124,1.342,0.073,silver,10);
    pole(x,y,0.137,0.218,0.109,metal,10);
    pole(x,y,1.301,1.354,0.075,metal,10);
    block(x-0.064,y-0.069,x+0.064,y+0.069);
    if(x<441)continue;
    const f=wall(x-0.24,y,x+0.24,y);
    f.ledge(0.074,0.406,0.855,1.35,0.063,0.091,chalk);
    for(const [i,t] of ['NO','VEHICLES','BEYOND','THIS','POINT'].entries())
      sign(f,t,0.24,1.286-i*0.093,Math.min(0.28,t.length*0.044),0.059,0.096,frame);
  }
}

export function scienceCourt(){
  west();
  lights();
}
