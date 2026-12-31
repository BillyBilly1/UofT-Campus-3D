// 184–200 College. Keep the stone entries, stair datum and long College
// casements in engineering.js. Everything here faces the courts or King's.
import { M, B, v, rod, pole, group, Front, segment, plate, letters, shift, ash, metal, aluminium, zinc, pale, bronze } from '../park-east/common.js';
import { opening, labLight, hallDoor, vent, membrane, condenser, duct, porcelain } from './lab-fittings.js';
import { site, survey } from '../context.js';

const brick=new M(0x954f3a,0.0215), ochre=new M(0x905339,0.0215), dark=new M(0x724438,0.0215);
const sash=new M(0x37383a,0.33), sill=new M(0xb9ad98,0.0216), stone=new M(0xc8b89e,0.0214);
const floors=[[0.68,1.792],[2.968,5.97],[7.19,9.874],[11.39,14.078]];

function edge(f,h) {
  f.ledge(0,f.width,h-0.386,h-0.154,-0.084,0.104,sill);
  f.ledge(-0.036,f.width+0.036,h-0.154,h+0.04,-0.337,0.157,stone);
  f.ledge(-0.044,f.width+0.044,h+0.04,h+0.118,-0.365,0.197,zinc);
}

function returnBay(f,a,b,h,king=false,slim=false,service=0){
  const x=(a+b)*0.5,r=Math.min(slim?0.692:king?1.203:0.951,(b-a)*0.334);
  const l=x-r,u=x+r;
  f.panel(a,l,-0.152,h,0,brick);
  f.panel(u,b,-0.152,h,0,brick);
  let last=-0.152;
  if(service){
    f.panel(l,u,last,0.162,0,sill);
    hallDoor(f,x,0.162,2.989,r);
    f.ledge(l-0.163,u+0.163,2.989,3.21,-0.123,0.112,stone);
    f.panel(l,u,3.21,5.97,0,brick);
    vent(f,l+0.13,u-0.13,4.29,5.5);
    last=5.97;
  }
  for(const [k,[low,hi]] of floors.entries()){
    if(low<last || hi>h)continue;
    f.panel(l,u,last,low,0,k===0?sill:king?stone:ochre);
    labLight(f,l,u,low,hi,k===0||slim?1:2,1,sash);
    f.ledge(l-0.105,u+0.105,low-0.154,low-0.052,-0.097,0.14,sill);
    if(k){
      for(const y of [low+0.321,(hi+low)*0.5]) f.ledge(l,u,y-0.037,y+0.037,-0.196,-0.111,sash);
      if(king)for(const t of [l,u]) f.ledge(t-0.078,t+0.078,last,hi,-0.024,0.057,stone);
      else f.ledge(l-0.053,u+0.053,hi,hi+0.129,-0.015,0.092,sill);
    }
    last=hi;
  }
  f.panel(l,u,last,h,0,brick);
  if(king)f.ledge(l-0.119,u+0.119,last,last+0.161,-0.038,0.151,sill);
}

function courtStrip(f,h,n){
  for(let i=0;i<n;i++)returnBay(f,i*f.width/n,(i+1)*f.width/n,h);
  edge(f,h);
  if(h>17.9) {
    f.ledge(0,f.width,14.827,15.024,-0.085,0.128,sill);
    f.ledge(0,f.width,15.024,h-0.419,-0.091,0.039,aluminium);
    for(let i=0;i<n;i++){
      const a=f.width*i/n,b=f.width*(i+1)/n;
      if(b-a>1.72)vent(f,a+0.36,b-0.36,15.439,16.927);
    }
  }
}

function stairTower(f,z,h){
  f.panel(0,f.width,z,h,0,ochre);
  if(f.width>2.55 && h-z>3.14)vent(f,0.612,f.width-0.612,h-2.563,h-1.179);
  edge(f,h);
}

export function wallbergSurvey(f,z,h,points,id){
  const w=f.width,p=f.at(w*0.5,0);
  if(id===138648){
    // No municipal wall, jamb or glass may occupy the reconstructed stone
    // steps, recessed entry or the corridors between the two College wings.
    if(p.x<567 || p.y< -377.74 || (p.y< -370 && p.x<619))return;
    if(f.n.x>0.998 && w>18){
      const widths=[3.5,4.12,4.12,4.12,w-15.86];
      let a=0;
      for(const [j,d] of widths.entries()){
        returnBay(f,a,a+d,h,true,j===0);
        a+=d;
      }
      edge(f,h);
      f.ledge(0,w,0.153,0.539,-0.019,0.094,sill);
    }else if(points.length){
      const x=points[0];
      opening(f,0,w,z,h,x-0.811,x+0.811,0.152,2.94,brick);
      hallDoor(f,x,0.152,2.94,0.811);
      for(const y of [4.153,8.244,12.147]){
        f.ledge(x-0.893,x+0.893,y-0.043,y+1.399,-0.218,0.054,stone);
        vent(f,x-0.689,x+0.689,y+0.109,y+1.24);
      }
    }else if(w>7) courtStrip(f,h,w>12?4:3);
    else stairTower(f,z,h);
  }else if(id===138646) stairTower(f,z,h);
  else if(id===138656){
    if(p.x>598.21 && w>20){
      // Split around the surveyed loading door, very near Pratt.
      const x=points[0]??1.08;
      returnBay(f,0,2*x,h,false,false,true);
      const step=(w-2*x)/5;
      for(let i=0;i<5;i++)returnBay(f,2*x+i*step,2*x+(i+1)*step,h);
      edge(f,h);
    }else if(p.y< -358.8 || p.x<567.01 || p.x>597.4)return;
    else if(w>8) courtStrip(f,h,w>13?4:3);
    else if(w>3.5)courtStrip(f,h,1);
    else stairTower(f,z,h);
  }else if(id===138657){
    if(z<0){
      if(p.x<599.135)return;
      f.panel(0,w,p.x<599.2?16.05:z,h,0,brick);
      edge(f,h);
    }else {
      f.panel(0,w,z,h,0,aluminium);
      f.ledge(0,w,h-0.122,h+0.09,-0.153,0.097,porcelain);
      for(let i=0;i<w-0.16;i+=1.132) f.ledge(i,i+0.029,z,h-0.15,0.006,0.07,zinc);
    }
  }else if(id===138658){
    // The other sixteen edges are common with the taller duct room 138654.
    if(p.y> -342.67 || (f.n.x>0.998 && p.x>563.48)) courtStrip(f,h,w>9?4:2);
  }
}

function wbPlant(){
  // Continuous mechanical spine set back from the street.
  for(const [x,y,u,t,z] of [
    [492.18,-369.241,564.76,-369.241,18.291],[499.48,-369.25,499.48,-346.68,18.291],
    [550.51,-369.24,550.51,-355.47,18.291],[550.51,-355.47,550.51,-344.74,18.04],
    [565.39,-369.241,612.26,-369.241,17.601],[591.25,-369.241,591.25,-348.76,17.601],
    [594.11,-351.26,594.11,-341.57,22.653],
  ])duct(x,y,u,t,z,0.864);
  for(let x=491.8;x<614;x+=1.65){
    const h=x<566.8 ? 18.03 : 17.32;
    B(x-0.368,-370.637,h-0.013,x+0.364,-370.116,h+0.201,porcelain);
    pole(x,-370.39,h+0.19,h+0.583,0.158,zinc,8);
    pole(x,-370.39,h+0.578,h+0.702,0.21,aluminium,8);
  }
  for(const [x,y,z,n,m] of [[492.68,-361.31,18.03,2,4],[506.38,-365.62,18.03,3,2],[573.18,-366.31,17.32,2,2],[598.414,-365.669,17.32,3,2],[622.32,-368.116,15.16,3,3]])condenser(x,y,z,n,m);
  for(let x=488;x<536.91;x+=1.63)B(x,-377.987,16.856,x+0.022,-372.029,16.879,ash);
  for(let x=568;x<614.54;x+=1.401)B(x,-377.752,15.167,x+0.022,-371.706,15.189,ash);
  for(const [x,y,z] of [[520,-363.2,18.03],[523.28,-363.2,18.03],[526.56,-363.2,18.03],[584.45,-364.6,16.05],[586.67,-364.61,16.05]]){
    B(x-0.823,y-0.883,z-0.011,x+0.829,y+0.894,z+1.209,porcelain);
    pole(x,y,z+1.204,z+3.79,0.617,aluminium,14);
    for(let i=0;i<4;i++)pole(x,y,z+1.719+i*0.64,z+1.799+i*0.64,0.682,zinc,14);
    pole(x,y,z+3.783,z+3.867,0.708,porcelain,14);
    pole(x,y,z+3.865,z+3.889,0.579,metal,14);
    rod(v(x,y,z+3.611),v(x+1.15,y+1.3,z),0.031,zinc,5);
  }
  for(let y=-356.58;y< -344.6;y+=1.071)B(516.76,y,6.855,530.04,y+0.032,6.884,ash);
  for(let x=538.56;x<565.91;x+=1.26)B(x,-377.52,18.035,x+0.031,-358.42,18.061,aluminium);
}

export function wallbergCourt(){
  group('Wallberg Memorial / north research courts, plant and laboratory wings');
  if(!site.length)survey();
  const plans=new Map(site.filter(p=>p.id>=138643 && p.id<=138654).map(p=>[p.id,p]));
  // The city partition boundaries are explicit. Each interval belongs to
  // the outermost floor only, including the stepped service tower.
  function plan(id,emit,cap=porcelain){
    const {p,height}=plans.get(id);
    for(let i=0;i<p.length;i++)emit(new Front(p[i],p[(i+1)%p.length]),i,height);
    plate(p.map(q=>[q.x,q.y]),height,cap);
  }
  plan(138649,(f,i,h)=>{
    if(i===0)courtStrip(f,h,3);
    // College and St George and the two returns at the stone steps are
    // already built in wbEntrance() and run().
  });
  plan(138647,(f,i,h)=>{
    const w=f.width;
    if(i===26)return;
    const base=[16.85,16.85,0,0,0,0,14.7,14.7,14.7,0,0,0,0,0,6.85,0,0,17.32,16.19,14.02,0,0,16.05,17.32,15.16,15.16,0,16.85,16.85,16.85][i];
    if([4,5,9,13,15,21].includes(i))courtStrip(f,h,[4,15].includes(i)?(i===15?4:2):1);
    else if(i===14){
      f.panel(0,w,6.85,7.135,0,brick);
      for(let j=0;j<4;j++){
        const a=w*j/4,b=w*(j+1)/4;
        for(const [z,t,lo,hi] of [[7.135,10.78,7.32,9.89],[10.78,14.824,11.27,13.93]]){
          opening(f,a,b,z,t,a+0.698,b-0.698,lo,hi,brick);
          labLight(f,a+0.698,b-0.698,lo,hi,2,2);
        }
      }
      f.panel(0,w,14.824,h,0,aluminium);
      vent(f,0.858,w-0.858,15.51,16.783);
      edge(f,h);
    }else{
      f.panel(0,w,base,h,0,base>14?aluminium:brick);
      if(w>0.264)edge(f,h);
    }
  });
  plan(138650,(f,i,h)=>{if(i<4)courtStrip(f,h,i===3?4:1)});
  plan(138651,(f,i,h)=>{
    if(i===2)return;
    if(i===0) {
      f.panel(0,f.width,0,0.213,0,sill);
      for(let j=0;j<3;j++) {
        const a=j*f.width/3,b=(j+1)*f.width/3;
        opening(f,a,b,0.213,h,a+0.314,b-0.314,0.219,4.284,dark);
        f.panel(a+0.314,b-0.314,0.219,4.284,-0.238,sash);
        for(let k=0;k<15;k++){
          const z=0.223+k*0.268;
          f.ledge(a+0.314,b-0.314,z,z+0.253,-0.224,-0.168,zinc);
        }
        f.ledge(a+0.18,b-0.18,4.283,4.478,-0.044,0.117,stone);
        vent(f,a+0.51,b-0.51,4.87,5.869);
      }
      edge(f,h);
    }else stairTower(f,0,h);
  },sill);
  plan(138653,(f,i,h)=>{
    if(i===5)return;
    if(i===6)courtStrip(f,h,4);
    else if(i===0)stairTower(f,0,h);
    else stairTower(f,16.19,h);
  },membrane);
  plan(138654,(f,i,h)=>{
    if(i>=19&&i<=22)return;
    if(i<4||i===23)stairTower(f,0,h);
    else stairTower(f,14.02,h);
  });
  plan(138643,(f,i,h)=>stairTower(f,18.03,h));
  plan(138644,(f,i,h)=>stairTower(f,17.32,h));
  wbPlant();
}
