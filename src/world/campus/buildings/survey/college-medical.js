// Two buildings on the Toronto heritage inventory plus the separate
// storefront sharing municipal OID 140900 with the former pharmacy institute.
import { M, B, rod, pole, letters, ash, metal, bronze, zinc, pale, aluminium, lamp, reveal } from '../park-east/common.js';
import { opening, hallDoor, labLight, condenser, duct, porcelain, vent } from './lab-fittings.js';

const brick=new M(0x7d4034,0.0215), cream=new M(0xe0d7c4,0.0216), white=new M(0xe0ddd0,0.0215);
const canopy=new M(0x3c4249,0.39), lintel=new M(0xaaa18e,0.0216), frame=new M(0x424341,0.4);
const wood=new M(0x683f28,0.22), brass=new M(0xca9b65,0.46), ink=new M(0x433964,0.12);

function punched(f,a,b,z,h,l,r,low,high,n=1) {
  opening(f,a,b,z,h,l,r,low,high,brick);
  labLight(f,l,r,low,high,n,1,frame,1.33);
  for(const x of [l,r])f.ledge(x-0.064,x+0.064,low-0.096,high+0.119,-0.136,0.093,cream);
  for(const y of [low,high])f.ledge(l-0.108,r+0.108,y-0.086,y+0.074,-0.172,0.14,cream);
  f.ledge(l,r,low+0.342,low+0.422,-0.187,-0.093,pale);
  if(n>2)f.ledge(l,r,high-0.556,high-0.495,-0.178,-0.104,pale);
  for(let i=1;i<n;i++){
    const x=l+(r-l)*i/n;
    f.ledge(x-0.043,x+0.043,low,high,-0.178,-0.068,pale);
  }
}

export function communications(f,z,h){
  const w=f.width, east=f.n.x>0.99 && w>35, west=f.n.x< -0.99&&w>32;
  if(w<4){
    f.panel(0,w,z,h,0,brick);
  }else{
    // The north and south returns are four independent punched openings.
    // Each McCaul ribbon is bookended by three more on each side.
    const count=east||west?12:4, step=w/count;
    for(let i=0;i<count;i++){
      const a=i*step,b=a+step;
      if(east&&i===6){
        opening(f,a,b,z,4.17,a+0.41,b-0.41,0.162,3.317,brick);
        hallDoor(f,(a+b)/2,0.162,3.317,step/2-0.41);
        f.ledge(a-0.34,b+0.34,3.379,3.633,-0.11,1.211,canopy);
        f.ledge(a-0.37,b+0.37,3.627,3.709,-0.121,1.256,zinc);
        f.ledge(a+0.15,b-0.15,3.148,3.395,-0.134,0.139,cream);
        letters(f,'167',(a+b)/2,3.184,0.406,0.155,0.148,metal);
        continue;
      }
      f.panel(a,b,z,0.137,0,ash);
      opening(f,a,b,0.137,0.986,a+0.138,b-0.138,0.29,0.843,lintel);
      labLight(f,a+0.138,b-0.138,0.29,0.843,2,1,frame,0.78);
      f.ledge(a,b,0.887,1.017,-0.123,0.153,cream);
      if(east&&i>=3&&i<9){
        if(i===3)punched(f,3*step,6*step,0.983,4.17,3*step+0.311,6*step-0.07,1.821,3.338,8);
        if(i===7)punched(f,7*step,9*step,0.983,4.17,7*step+0.09,9*step-0.263,1.821,3.338,6);
      }else punched(f,a,b,0.983,4.17,a+0.689,b-0.689,1.807,3.497);
    }
    for(let i=0;i<count;i++){
      if(east&&i>=3&&i<9){
        if(i===3)punched(f,3*step,9*step,4.17,6.98,3*step+0.278,9*step-0.278,4.843,6.606,16);
      }else{
        const l=i*step,r=l+step;
        punched(f,l,r,4.17,6.98,l+0.689,r-0.689,4.84,6.608);
      }
    }
  }
  f.ledge(-0.094,w+0.094,6.867,h+0.111,-0.354,0.264,canopy);
  if(w>0.67)for(let x=0.53;x<w;x+=0.697)f.ledge(x-0.014,x+0.014,6.929,h+0.1,0.247,0.291,metal);
  f.ledge(-0.143,w+0.143,h+0.103,h+0.183,-0.381,0.298,zinc);
}

export function communicationsPlant(){
  // Two long white duct runs turn inward around the rooftop equipment.
  for(const [x,y,u,b] of [
    [672.28,-449.62,672.28,-415.11],[681.8,-449.67,681.8,-415.11],
    [672.28,-415.11,681.8,-415.11],[672.28,-449.62,681.8,-449.62],
    [674.57,-436.86,674.57,-419.73],[674.57,-436.86,680.13,-436.86],
    [679.89,-443.61,679.89,-421.72],[674.57,-421.72,679.89,-421.72],
  ])duct(x,y,u,b,8.334,0.714);
  for(const [x,y] of [[675.6,-420.88],[675.43,-431.51],[678.27,-447.764]])condenser(x,y,8.07,2,1);
  B(672.81,-448.58,8.043,673.57,-447.79,9.876,brick);
  B(672.71,-448.68,9.855,673.67,-447.69,10.017,cream);
}

function institute(f,x){
  const w=f.width,a=3.174,b=w-1.366,pitch=(b-a)/11;
  opening(f,0,a,-0.142,7.76,x-0.836,x+0.836,0.169,2.614,white);
  hallDoor(f,x,0.169,2.614,0.836);
  f.ledge(x-1.074,x+1.074,2.597,2.711,-0.25,0.692,canopy);
  f.ledge(x-0.794,x+0.794,2.936,4.587,-0.019,0.055,pale);
  letters(f,'CAMH',x,4.018,1.102,0.29,0.067,ink);
  for(let j=0;j<4;j++)f.panel(x-0.558,x+0.469-j*0.078,3.218+j*0.151,3.246+j*0.151,0.068,ink);
  f.panel(b,w,-0.14,7.76,0,white);
  f.panel(a,b,-0.142,0.261,0,ash);
  for(let i=0;i<11;i++){
    const l=a+pitch*i,u=l+pitch;
    for(const [y,t] of [[0.254,2.916],[2.916,4.794],[4.794,7.422]]){
      reveal(f,l,u,y,t,{frame,depth:2.137,plane:-0.152,blind:false,sill:false,tint:0x3c4948});
      f.ledge(l,u,y,y+0.061,-0.194,-0.039,aluminium);
      if(y>4)f.ledge(l,u,6.801,6.842,-0.187,-0.069,zinc);
      if((i+Math.trunc(y))%3===0)f.panel(l+0.096,u-0.046,t-0.39,t-0.31,-1.807,lamp);
    }
  }
  for(let i=0;i<=11;i++){
    const s=a+pitch*i,r=i===0||i===11?0.149:0.081;
    f.ledge(s-r,s+r,0.19,7.661,-0.267,0.264,lintel);
    f.ledge(s-r+0.016,s+r-0.013,0.274,7.569,0.248,0.292,cream);
    for(const z of [2.931,4.816])f.panel(s-r,s+r,z,z+0.019,0.293,ash);
  }
  f.ledge(a-0.184,b+0.184,7.43,7.983,-0.368,0.337,lintel);
  f.ledge(a-0.206,b+0.206,7.978,8.071,-0.395,0.364,zinc);
  // Guard around the light well. Keep the surveyed 2.45 m approach clear.
  const y=1.163;
  for(let s=a+0.329;s<b;s+=0.139)rod(f.at(s,0.168,0.774),f.at(s,y,0.774),0.016,metal,4);
  for(const z of [0.196,y])rod(f.at(a+0.326,z,0.774),f.at(b,z,0.774),0.038,metal,7);
}

function collegeShop(f){
  const w=f.width,c=w/2;
  f.panel(0,0.343,-0.141,7.76,0,brick);
  f.panel(w-0.343,w,-0.141,7.76,0,brick);
  f.panel(0.343,w-0.343,-0.14,0.16,0,ash);
  labLight(f,0.343,w-0.343,5.206,6.926,7,1,frame);
  f.ledge(0.327,w-0.327,6.922,7.614,-0.17,0.074,wood);
  f.ledge(0.327,w-0.327,7.614,7.76,-0.145,0.116,cream);
  f.ledge(0.313,w-0.313,3.423,5.212,-0.171,0.119,wood);
  for(const z of [3.43,3.554,4.996,5.128,6.951,7.538])f.ledge(0.309,w-0.309,z,z+0.049,-0.022,0.177,brass);
  letters(f,'THE COPPER BOOT',c,4.108,5.02,0.444,0.152,cream);
  letters(f,'171 COLLEGE',c,7.094,2.652,0.227,0.112,brass);
  hallDoor(f,0.961,0.16,3.166,0.608);
  f.panel(1.567,2.033,0.16,3.431,0,brick);
  hallDoor(f,4.793,0.16,3.166,0.872);
  f.panel(0.343,w-0.343,3.166,3.431,0,wood);
  for(const [l,r] of [[2.033,3.921],[5.665,w-0.343]]){
    f.ledge(l,r,0.16,0.88,-0.17,0.043,wood);
    labLight(f,l,r,0.88,3.166,2,1,frame,2.028);
  }
  for(let i=0;i<6;i++){
    const s=0.977+i*1.179;
    rod(f.at(s,5.109,0.149),f.at(s,5.322,0.534),0.024,bronze,5);
    rod(f.at(s,5.322,0.534),f.at(s,5.198,0.559),0.096,brass,7);
  }
}

export function pharmacy(f,z,h,points){
  const w=f.width,p=f.at(w/2,0);
  if(p.x<656.16 && f.n.y>0.99 && w>13)institute(f,points[0]??1.81);
  else if(p.y> -413 && w>7)collegeShop(f);
  else{
    const retail=p.x>656.169 || p.y> -417.51;
    if(retail && w>30){
      const axes=[3.461,6.21,12.494,15.196,22.911,27.323];
      let a=0;
      for(const x of axes){
        opening(f,a,x+1.074,z,h,x-0.697,x+0.697,4.94,6.593,cream);
        labLight(f,x-0.697,x+0.697,4.94,6.593,1,2,wood);
        a=x+1.074;
      }
      f.panel(a,w,z,h,0,cream);
      for(const x of [0.23,w-0.249])rod(f.at(x,0.336,0.144),f.at(x,7.516,0.144),0.072,wood,6);
    }else{
      f.panel(0,w,z,h,0,retail ? cream : white);
      if(f.n.y< -0.99 && w>6.4)for(const x of [0.923,w-2.94])vent(f,x,x+1.93,3.313,4.819);
    }
  }
  f.ledge(-0.023,w+0.023,h-0.191,h+0.055,-0.29,0.089,zinc);
}

export function institutePlant(){
  for(let y=-438.5;y< -418.21;y+=1.098)B(642.23,y,7.766,655.744,y+0.019,7.784,porcelain);
  for(const [x,y,u,b] of [[642.38,-432.63,650.32,-432.63],[650.32,-432.63,650.32,-422.443]])duct(x,y,u,b,8.052,0.15);
  condenser(642.497,-424.217,7.76,1,2);
  condenser(660.174,-442.685,7.76,2,2);
  for(const y of [-419.78,-431.274,-439.703]) {
    B(659.433,y-0.614,7.753,660.971,y+0.619,7.924,canopy);
    pole(660.18,y,7.916,8.642,0.298,zinc,10);
    pole(660.18,y,8.626,8.754,0.371,aluminium,10);
  }
}
