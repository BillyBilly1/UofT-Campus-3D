// Earth Sciences along Huron. Look north in #186, 735–813 s, then
// compare the staircase and the passage against #174, 240–291 s.
import { M,V,B,quad,block,group,rod,pole,wall,sub,reveal,glazing,shopPane,upperPane,
  steel,frame,arch,parapet,rail,door,grille,place,postSign } from './details.js';
import { granite } from '../residence.js';
import { oculus } from '../trail-science.js';
import { southScience, loading } from './earth-south.js';
const ochre=new M(0xc1ac8b,0.0216), crown=new M(0xcbbb9d,0.0212),
  sash=new M(0x394847,0.347), rust=new M(0x944838,0.0215), bed=new M(0x938571,0.0212),
  deep=new M(0x393733,0.16), ledge=new M(0x8d8070,0.0214), light=new M(0xffedcf,1.721);
const glass=glazing(shopPane);

function basement(f,a,b,x){
  const z=0.162,r=0.711;
  f.panel(a,x-r,-0.241,1.057,0,ochre);
  f.panel(x+r,b,-0.241,1.057,0,ochre);
  f.panel(x-r,x+r,-0.241,z,0,bed);
  const P=(k,d,high=false)=>f.at(x-r*Math.cos(k*Math.PI/16),high?1.057:z+0.547*Math.sin(k*Math.PI/16),d);
  for(let k=0;k<16;k++){
    quad(P(k+1,0),P(k,0),P(k,0,true),P(k+1,0,true),ochre);
    quad(P(k,0),P(k+1,0),P(k+1,-0.26),P(k,-0.26),bed);
    const c=f.at(x,z,-0.257);
    quad(c,P(k,-0.257),P(k+1,-0.257),c,glazing(upperPane));
  }
  arch(f,x,z,r,0.551,0.112,0.047,bed,16);
  // A recessed well needs a floor above the adjacent grass surface.
  // Mask the back end of the well at oblique viewing angles too.
  f.ledge(x-r-0.106,x+r+0.106,0.056,0.949,-0.81,-0.401,deep);
  f.panel(x-r-0.08,x+r+0.08,0.03,0.863,-0.669,deep);
  f.ledge(x-r-0.015,x+r+0.015,0.01,0.21,-0.786,-0.273,deep);
  for(const t of [x-r,x+r])f.ledge(t-0.04,t+0.04,z,0.821,-0.72,-0.233,bed);
  for(let j=-2;j<=2;j++)f.panel(x+0.222*j-0.01,x+0.222*j+0.01,z,0.637-0.035*j*j,-0.228,sash);
  f.ledge(x-r-0.099,x+r+0.099,z-0.027,z+0.042,-0.249,0.192,ledge);
}

function longFace(f,n){
  const w=f.width;
  for(let j=0;j<n;j++){
    const a=j*w/n,b=(j+1)*w/n,x=(a+b)/2,r=0.748;
    basement(f,a,b,x);
    let low=1.057;
    for(let k=0;k<3;k++){
      const l=1.746+k*4.019,h=l+2.185;
      f.panel(a,b,low,l,0,ochre);
      f.panel(a,x-r,l,h,0,ochre);f.panel(x+r,b,l,h,0,ochre);
      reveal(f,x-r,x+r,l,h,{frame:sash,transom:k?0.72:0.19,depth:1.832,plane:-0.194,glass,tint:0x2f4643});
      f.ledge(x-r-0.104,x+r+0.104,l-0.127,l+0.033,-0.214,0.117,bed);
      f.ledge(x-r-0.128,x+r+0.128,h-0.04,h+0.122,-0.197,0.096,crown);
      if(!k)for(let l=0;l<2;l++)f.panel(x-0.722,x+0.722,h-0.13-0.147*l,h-0.063-0.147*l,-0.137,sash);
      low=h;
    }
    f.panel(a,b,low,13.839,0,ochre);
    f.panel(a,x-0.74,13.839,15.32,0,ochre);f.panel(x+0.74,b,13.839,15.32,0,ochre);
    place(f.at(x,0,-0.303),f.u.scale(-1),()=>oculus(0,14.58,ochre,sash));
    f.panel(a,b,15.32,17.5,0,ochre);
    f.panel(a,a+0.028,1.15,16.793,0.005,bed);
    for(let k=0;k<3;k++)f.ledge(a,a+0.154,17.543+k*0.481,17.621+k*0.481,-0.081,0.118,frame);
    rod(f.at(a,17.36),f.at(a,18.831),0.036,frame,6);
  }
  for(const h of [1.04,4.43,12.527,16.792])f.ledge(0,w,h,h+0.116,-0.035,0.097,crown);
  for(const h of [17.94,18.725])rod(f.at(0,h),f.at(w,h),0.023,frame,6);
  parapet(f,17.5,ochre);
}

// At the east portal two wide windows span the road, a smaller one
// faces the walk. They have a common mullion line under the transoms.
function bridge(f,east){
  const w=f.width,mat=east?ochre:rust;
  for(let k=0;k<3;k++){
    const lo=4.32+4.171*k,top=lo+4.171;
    const widths=east?[0,3.47,8.418,w]:[0,w*0.224,w*0.5,w*0.775,w];
    for(let i=1;i<widths.length;i++){
      const a=widths[i-1],b=widths[i],l=a+0.284,r=b-0.274;
      f.panel(a,l,lo,top,0,mat);f.panel(r,b,lo,top,0,mat);
      f.panel(l,r,lo,lo+0.679,0,mat);f.panel(l,r,top-0.419,top,0,mat);
      reveal(f,l,r,lo+0.679,top-0.419,{frame:steel,glass,divisions:b-a>3.99?4:2,transom:0.297,depth:2.522,plane:0.033,blind:false,tint:0x3f676e});
      f.ledge(l-0.044,r+0.044,lo+0.581,lo+0.69,-0.031,0.181,steel);
      f.ledge(l,r,lo+1.493,lo+1.567,0.028,0.134,steel);
    }
    f.panel(0,w,top-0.131,top-0.048,0.01,crown);
  }
  f.panel(0,w,16.833,17.514,0,mat);
  parapet(f,17.51,mat);
}

// Court faces run above an independent column-and-shop assembly. Respect
// its soffit and do not cap either end of the two covered walks.
function cloister(f,z,h,material,glassier){
  const w=f.width;
  if(w<2.03 || z>h-3.472){
    f.panel(0,w,z,h,0,material);return;
  }
  const n=Math.max(1,Math.round(w/(glassier?5.458:3.769)));
  const rows=Math.max(1,Math.round((h-z)/4.278));
  for(let j=0;j<rows;j++){
    const lo=z+j*(h-z)/rows,top=z+(j+1)*(h-z)/rows;
    const sill=lo+(glassier?0.719:1.07);
    f.panel(0,w,lo,sill,0,material);
    f.panel(0,w,top-0.614,top,0,material);
    for(let i=0;i<n;i++){
      const a=w*i/n,b=w*(i+1)/n,r=(b-a)*(glassier?0.093:0.224);
      f.panel(a,a+r,sill,top-0.614,0,material);
      f.panel(b-r,b,sill,top-0.614,0,material);
      reveal(f,a+r,b-r,sill,top-0.614,{frame:glassier?steel:sash,transom:0.708,divisions:glassier?3:2,depth:1.385});
      f.ledge(a+r,b-r,sill-0.1,sill,-0.15,0.103,bed);
    }
    f.panel(0,w,lo+0.218,lo+0.281,0.022,glassier?crown:bed);
  }
  parapet(f,h,material);
}

export function earthEast(f,id,i,z,h){
  const w=f.width;
  if(id===138842||i===25||i===26){southScience(f,id,i,z,h);return;}
  if(i===12)return; // Separate oculi and lab rooms in trail-science.
  if(i===14||i===1){bridge(f,i===14);return;}
  if(i===20){
    const a=(-115.69-f.o.y)/f.u.y,b=(-121.254-f.o.y)/f.u.y;
    longFace(sub(f,0,a),2);
    longFace(sub(f,b,w),18);
    return; // glazed stair bay remains in campusdoors
  }
  if(i===16){
    for(let j=0;j<4;j++){
      const t=4.295*j;
      if(!j){
        door(f,w*0.56,0.148,3.922,0.929,steel);
        for(const [a,b] of [[0,w*0.56-0.929],[w*0.56+0.929,w]])
          reveal(f,a,b,0.148,3.922,{glass,blind:false,frame:steel,transom:0.67});
      }else reveal(f,0,w,t,t+3.922,{glass,frame:steel,divisions:3,transom:0.521,depth:2.282});
      f.ledge(0,w,t+3.92,t+4.299,-0.42,0.234,steel);
    }
    f.ledge(0,w,17.184,h,-0.123,0.184,ochre);
    return;
  }
  if(i===15||i===13){
    f.panel(0,w,0,h,0,ochre);
    return;
  }
  if(i>=35)return; // hidden inside the drum
  if(i>=8&&i<=11){f.panel(0,w,0,h,0,ochre);return;}
  if(i===27){cloister(f,z,h,rust,i===27);return;}
  if(i===21||i===22){
    f.panel(0,w,0,h,0,ochre);
    for(const t of [0.51,1.119,4.436,12.528,16.79])f.ledge(0,w,t,t+0.109,-0.03,0.084,crown);
    return;
  }
  const raised=i<=7||i===24||i>28;
  cloister(f,raised?Math.max(z,4.143):z,h,i===3||i>=28?rust:ochre,raised);
}

export function specimens(){
  loading();
  group('Earth Sciences / Huron rock walk and brick return');
  // Match the widths of the lower arcade, which sits east of the
  // surveyed parapet. Close each end at the recessed glass line.
  B(291.982,-89.89,-0.101,307.771,-89.539,4.239,ochre);
  B(295.005,-109.072,-0.092,306.581,-108.512,4.215,ochre);
  // The flue enclosure starts on the roof but intersects the southern
  // outside edge in plan. Fill only that 5.8 m notch in the podium.
  B(295.236,-173.528,0.008,301.791,-173.387,17.501,ochre);
  B(295.021,-170.363,-0.021,295.468,-168.839,4.192,ochre);
  B(287.021,-170.258,-0.11,287.825,-162.514,4.181,rust);
  B(287.512,-170.279,-0.11,292.787,-169.984,4.175,rust);
  B(287.107,-170.222,3.969,295.291,-162.45,4.241,bed);
  block(295.057,-109.056,306.552,-108.511);
  block(292.287,-89.845,307.682,-89.61);
  // A second return at the back of the service stair. Its sidelights
  // and door keep a clear space in front of this wall.
  B(305.814,-108.8,-0.086,306.393,-106.116,3.965,ochre);
  B(306.153,-106.39,-0.016,307.061,-105.932,4.145,ochre);
  block(307.24,-106.985,307.466,-103.614);
  B(295.154,-173.521,-0.138,295.303,-168.859,4.173,ochre);
  block(295.109,-173.486,307.929,-173.266);
  for(const s of [-1,1]){
    const y=-99.15+3.799*s;
    B(306.908,y-0.491,0.064,308.19,y+0.49,4.36,ochre);
    B(306.864,y-0.515,0.046,308.218,y+0.515,0.758,bed);
    block(306.901,y-0.511,308.194,y+0.506);
    for(let j=0;j<10;j++)B(308.175,y-0.491,0.918+j*0.337,308.199,y+0.49,0.929+j*0.337,bed);
  }
  rail(wall(309.47,-95.089,309.47,-89.017),0,5.24,0.133,0.143,0.199,frame,3);
  block(309.645,-95.118,309.691,-89.851);
  postSign(wall(308.161,-90.011,310.931,-90.011),1.486,0.114,'EARTH SCIENCES CENTRE','5 BANCROFT AVENUE');
  block(309.091,-89.956,310.216,-89.836);
  const list=[
    [-169.04,0.671,0.784,0x9f9284],[-166.208,1.17,0.897,0xbaa8a3],
    [-161.25,0.722,0.722,0x64554c],[-158.587,0.478,0.629,0x93725f],
    [-155.84,0.704,0.427,0x8f8a7c],[-153.61,0.441,0.531,0xb29f87],
    [-151.419,0.537,0.74,0x715757],[-149.372,0.856,0.543,0x938780],
    [-146.884,0.903,1.074,0x664c43],[-143.474,0.619,0.716,0x876f69],
    [-141.227,0.706,0.469,0x594e47],[-136.39,0.845,0.567,0x907369],
    [-133.502,1.032,1.122,0x9e8f86],[-128.841,0.704,0.623,0xa18a73],
    [-125.513,0.581,0.849,0x80706a],[-112.933,0.783,1.271,0x724c43]
  ];
  for(const [i,[y,r,h,c]] of list.entries()){
    const x=309.442+Math.sin(i*1.71)*0.342;
    granite(new V(x,y,0.122),new V(0.741*r,r,h),c,7+i%6);
    block(x-r*0.479,y-0.617*r,x+r*0.479,y+0.617*r);
    if(i===15)B(x+0.394,y-0.247,0.763,x+0.446,y+0.171,0.938,steel);
  }
  const south=wall(307.94,-173.59,295.26,-173.59);
  rail(south,-0.626,5.993,0.143,0.151,1.157,frame,6);
  block(301.947,-174.787,308.638,-174.731);
  for(let j=0;j<21;j++)B(308.189,-170.156+2.802*j,0.179,308.352,-170.041+2.802*j,0.421,ledge);
}
