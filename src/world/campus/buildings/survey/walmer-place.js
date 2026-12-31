import { walmerEast, walmerWest } from '../../../../simulation/campus/walmer-place.js';
import { faces, plate } from '../park-east/common.js';
// 360 Bloor St W / 7 Walmer. Two retail floors belong to the existing
// Shoppers building. The offset 19-storey tower and its lift enclosure
// use their surveyed walls; the two top caps are in the trails packet.
import { M, reveal, ash, B, v, rod, metal, zinc, aluminium, door, letters } from '../park-east/common.js';
import { vent } from './lab-fittings.js';
const bark=new M(0x63433e,.0215), fired=new M(0x77483a,.0215);
const panel=new M(0xd4cec0,.0214), dark=new M(0x453e3e,.31);
const brass=new M(0xbc9c68,.31), rail=new M(0x565250,.387);
function loggia(f,a,b,z,h,mirror){
  const c=(a+b)/2;
  f.panel(a,a+.178,z,h,0,bark); f.panel(b-.178,b,z,h,0,bark);
  f.ledge(a+.172,b-.172,z,z+.149,-1.047,.618,ash);
  f.ledge(a+.172,b-.172,h-.109,h,-1.047,.618,panel);
  f.ledge(a+.148,b-.148,z+.096,z+.202,.554,.668,panel);
  for(const x of [a+.193,b-.193])f.ledge(x-.087,x+.087,z,h,-1.039,.412,fired);
  f.panel(a+.259,b-.259,h-.397,h-.092,-.838,dark);
  const u=mirror?b-1.184:a+1.184;
  const l=mirror?a+.272:u,r=mirror?u:b-.272;
  f.panel(l,r,z+.141,z+.732,-.839,bark);
  reveal(f,l,r,z+.732,h-.396,{frame:metal,divisions:2,plane:-.897,depth:2.64,sill:false});
  reveal(f,mirror?u:a+.266,mirror?b-.266:u,z+.174,h-.396,{frame:aluminium,divisions:1,plane:-.926,depth:2.772,blind:false,sill:false});
  for(const t of [.291,1.173])f.ledge(a+.195,b-.195,z+t,z+t+.042,.528,.591,rail);
  for(let i=0;i<=18;i++){
    const x=a+.2+(b-a-.4)*i/18;
    const heavy=i%6===0;
    rod(f.at(x,z+(heavy?.142:.308),.553),f.at(x,z+1.203,.553),heavy?.023:.012,rail,5);
  }
  if(Math.round(c+z*2)%5===1){
    f.ledge(c-.522,c+.44,z+.208,z+.479,.021,.298,dark);
    for(let j=0;j<5;j++)rod(f.at(c-.394+.168*j,z+.442,.155),f.at(c-.452+.175*j,z+.733+(j%3)*.078,.211),.079,new M(0x495e39),6);
  }
}
function windowBay(f,a,b,z,h,m,divisions) {
  const c=(a+b)/2, half=(b-a)*.341, l=c-half,r=c+half;
  f.panel(a,l,z,h,0,m); f.panel(r,b,z,h,0,m);
  f.panel(l,r,z,z+.738,0,m); f.panel(l,r,h-.421,h,0,m);
  reveal(f,l,r,z+.738,h-.421,{frame:dark,divisions,plane:-.14,depth:1.72,transom:.351});
  f.ledge(l-.067,r+.067,z+.661,z+.742,-.143,.088,panel);
  f.ledge(a,b,h-.144,h,-.058,.034,ash);
}
export function walmerPlace(f,z,h,entry,id){
  const w=f.width;
  if(id===359927){
    z=51.7;
    if(w>10){
      f.panel(0,w,z,h,0,bark);
      for(let i=0;i<3;i++)vent(f,1.03+i*3.914,3.774+i*3.914,54.237,57.442);
    }else f.panel(0,w,z,h,0,fired);
    f.ledge(0,w,h-.201,h+.081,-.115,.186,panel);
    return;
  }
  if(w<2.307){
    f.panel(0,w,z,h,0,bark);
    f.ledge(0,w,h-.314,h+.221,-.079,.101,panel);
    return;
  }
  const long=Math.abs(f.n.x)>.9;
  // The entrance looks across the rear drive; south glazing starts
  // above the shop roof. The six-metre north/south blades are unpierced.
  const base=9.68;
  if(z<0 && f.n.y>.94 && w<7.3){
    const c=w*.5;
    f.panel(0,c-1.374,z,3.48,0,bark);f.panel(c+1.374,w,z,3.48,0,bark);
    door(f,c,.159,3.48,1.374,brass);
    f.ledge(.232,w-.232,3.361,3.805,-.127,2.142,dark);
    letters(f,'WALMER',c,3.468,3.121,.227,2.149,panel);
    f.panel(0,w,3.48,base,0,bark);
  }else if(z<0){
    const n=w>12?5:2;
    for(let j=0;j<n;j++)
      for(const [lo,hi] of [[z,4.81],[4.81,base]])windowBay(f,j*w/n,(j+1)*w/n,lo,hi,fired,3);
  } else {
    // North of the street-facing shop the narrow south blade is exposed.
    // Only the east face is actually joined to the service wing.
    if (f.n.y<-.9) f.panel(0,w,-.14,base,0,bark);
    else if(z<base) f.panel(0,w,z,base,0,bark);
  }
  f.ledge(0,w,base-.151,base+.085,-.151,.224,panel);
  const balcony=long ? (w>20?[1,6]:w>14?[1,4]:[0]):w>7.3?[f.n.y>.8?1:0]:[];
  const n=long?(w>20?8:w>14?6:2):2;
  if(!long && w<7.3){
    f.panel(0,w,base,h,0,bark);
    for(const x of [.145,w-.145])f.ledge(x-.094,x+.094,base,h,-.04,.063,fired);
  } else {
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n;
      const slab=balcony.includes(j);
      for(let k=0;k<17;k++){
        const lo=base+(h-base)*k/17, hi=base+(h-base)*(k+1)/17;
        if(slab)loggia(f,a,b,lo,hi,j<n/2);
        else windowBay(f,a,b,lo,hi,long&&j>1&&j<n-2?panel:bark,j%2===0?2:3);
      }
      if(slab)for(const x of [a,b])f.ledge(x-.113,x+.113,base,h,-.119,.667,panel);
    }
  }
  f.ledge(-.043,w+.043,h-.311,h+.223,-.177,.211,ash);
  f.ledge(-.047,w+.047,h+.221,h+.299,-.219,.232,zinc);
}
export function walmerCap(){
  podiumReturns();
  for(const [x,y,r] of [[23.721,682.79,.371],[22.48,673.516,.226],[39.261,684.001,.331],[24.01,664.421,.216],[29.84,674.625,.278]]){
    const z=x>27&&x<34?58.279:51.7;
    B(x-.514,y-.502,z,x+.518,y+.508,z+.179,ash);
    rod(v(x,y,z+.164),v(x,y,z+.738),r,zinc,9);
    rod(v(x,y,z+.716),v(x,y,z+.856),r*1.212,metal,10);
  }
}
// Just the two arms of the podium omitted by the shallow Bloor shop.
// The south closures, tower party walls and shop roof already exist.
function podiumReturns(){
  for(const p of [walmerEast,walmerWest]){
    const east=p===walmerEast;
    plate(p,9.68,ash);
    faces(p,(f,i)=>{
      const w=f.width;
      if(i===p.length-1 || (east?i===3:i>=6))return;
      if(east && i===5){
        let edge=0;
        for(const [j,c] of [2.183,5.861,10.551,14.081,17.611,21.141,24.671,27.884].entries()){
          const a=c-1.241,b=c+1.241;
          f.panel(edge,a,-.14,9.68,0,fired);
          f.panel(a,b,-.14,.164,0,ash);
          if(j===1)door(f,c,.164,3.127,1.241,dark);
          else if(j===0||j===2)vent(f,a,b,.164,3.127);
          else {
            f.panel(a,b,.164,1.237,0,bark);
            reveal(f,a,b,1.237,3.127,{frame:dark,divisions:3,depth:2.64});
          }
          f.panel(a,b,3.127,5.721,0,fired);
          reveal(f,a,b,5.721,8.133,{frame:panel,divisions:3,depth:1.946,transom:.397});
          f.panel(a,b,8.133,9.68,0,fired);
          f.ledge(a-.184,b+.184,5.614,5.722,-.167,.221,panel);
          f.ledge(a-.487,a-.269,.149,9.28,-.067,.15,bark);
          edge=b;
        }
        f.panel(edge,w,-.14,9.68,0,fired);
        f.ledge(3.814,7.9,3.271,3.541,-.168,.992,dark);
      }else if(!east && i===5){
        f.panel(0,w,-.14,9.68,0,bark);
        for(const c of [9.627,14.14,18.653]){
          f.ledge(c-1.774,c+1.774,.181,3.946,-.023,.086,metal);
          for(let j=0;j<22;j++)f.ledge(c-1.739,c+1.739,.198+j*.164,.338+j*.164,.086,.122,zinc);
          for(const u of [c-1.82,c+1.82]) f.ledge(u-.105,u+.105,.13,4.312,-.082,.354,dark);
          vent(f,c-1.367,c+1.367,6.862,8.117);
        }
        f.ledge(7.362,20.785,4.114,4.477,-.073,1.172,ash);
      }else f.panel(0,w,-.14,9.68,0,fired);
      f.ledge(0,w,4.469,4.631,-.056,.154,ash);
      f.ledge(0,w,9.452,9.875,-.147,.096,panel);
      f.ledge(0,w,9.869,9.942,-.174,.125,zinc);
    });
  }
  for(const y of [665.617,675.222,681.042]){
    B(46.76,y,9.681,48.612,y+1.218,10.004,zinc);
    B(46.846,y+.108,10.002,48.519,y+1.076,10.857,ash);
    for(let j=0;j<6;j++)B(48.504,y+.16,10.055+.116*j,48.571,y+1.039,10.111+.116*j,dark);
  }
}
