// 290 Major, in Campus coordinates. Original art on the wall remains
// part of 459; seats, planting and deck are a single public-space group.
import {B,v,tri,quad,rod,lead,ash,emitter,pair} from '../bloor/detail.js';
import {colour,bar} from './shop-millwork.js';
import {majorBounds,majorSeats,majorPosts,majorRacks} from '../../../../simulation/campus/major-park.js';
import {majorGarden} from './major-garden.js';

const oak=[0x927355,0x84725e,0x916f52,0x856854,0x977962,0x947866].map(x=>colour(x,.0218));
const plank=[0x998778,0x8b7e73,0x87796c,0x918075,0x9b8a7c].map(x=>colour(x,.0218));
const rock=[0x554d4e,0x403d41,0x594f47,0x665956,0x38363b,0x46434a].map(x=>colour(x,.0212));
const chips=[0x948c86,0x817978,0x726e71,0x645958].map(x=>colour(x,.0212));
const end=colour(0x615143,.0218),iron=colour(0x43362f,.43),alloy=colour(0xb8bfbb,.49),
  wear=colour(0x786a5b,.0218),corten=colour(0x844b30,.43),black=colour(0x353137,.0218),
  glow=colour(0xffcc69,1.661),rim=colour(0x716960,.0216);
const {west,east,south,north,z}=majorBounds;
function paving(){
  B(west,south,.044,east,north,z-.01,ash);
  // Three runs of boards; the strip at the bike stands is concrete.
  B(west,south,z-.017,east,600.104,z,rim);
  for(let j=0;j<3;j++)B(west,597.319+1.103*j,z-.004,east,597.333+1.103*j,z+.001,ash);
  B(west,600.104,.151,east,north,z-.009,black);
  const n=22,pitch=(east-west)/n;
  for(let i=0;i<n;i++){
    const x=west+i*pitch,a=x+.003,r=x+pitch-.003;
    let y=600.111,k=0;
    while(y<north){
      const t=Math.min(north,y+(k?3.415:1.013+.705*(i%4)));
      B(a,y,z-.023,r,t-.005,z,plank[(i*3+k*2)%5]);
      for(const u of [y+.043,t-.043])if(t-y>.159)bar(x+.073,u,z-.002,.004,.008,lead,5);
      if(t-y>.86)B(x+.031,y+.221,z-.002,x+.037,t-.418,z+.001,wear);
      k++;y=t;
    }
  }
  B(east-.029,south,.138,east,north,z+.002,lead);
  for(const y of majorPosts){
    const x=-88.961;
    bar(x,y,z,.022,.102,lead,13);
    bar(x,y,z+.014,.912,.069,alloy,14);
    bar(x,y,z+.915,.014,.071,lead,14);
    bar(x,y,z+.929,.021,.069,alloy,14,.063);
    for(let i=0;i<4;i++)bar(x+.087*Math.cos(i*1.571),y+.087*Math.sin(i*1.571),z+.016,.017,.009,alloy,6);
  }
  for(const y of majorRacks){
    const x=-89.586;
    for(const s of pair){
      B(x+s*.246-.084,y-.086,z,x+s*.246+.084,y+.077,z+.031,lead);
      const a=v(x+s*.246,y,z+.019),b=v(x+s*.293,y,z+.856);
      rod(a,b,.047,corten,4);
      rod(a.add(v(0,.033,.139)),v(x-s*.271,y+.032,z+.844),.023,iron,4);
    }
    rod(v(x-.292,y,z+.855),v(x+.292,y,z+.855),.052,corten,4);
  }
}
function sleeper(a,b,c,d,long){
  // Rust-brown plate feet, through rods and end grain visible from Major.
  const length=d-b,top=z+.461;
  for(const u of long?[b+.168,b+length*.542,d-.289]:[b+.256,d-.254]){
    B(a+.106,u-.067,z,c-.063,u+.065,top-.128,iron);
    B(a+.083,u-.109,z,c-.049,u+.107,z+.027,corten);
    B(a+.052,u-.123,top-.218,c-.058,u+.112,top-.172,lead);
    for(const s of pair)bar(a+.152,u+.086*s,z+.023,.021,.016,alloy,6);
  }
  B(a+.073,b+.026,top-.171,c-.064,d-.023,top-.036,black);
  const n=long?36:24;
  for(let i=0;i<n;i++){
    const y=b+i*length/n,r=y+length/n-.006,g=long?Math.sin(i*.16)*.028:0;
    B(a+g,y,top-.178,c+g,r,top,oak[(3*i)%6]);
    B(c+g-.018,y+.003,top-.174,c+g+.006,r-.002,top-.004,i%3?end:wear);
    for(let j=0;j<3;j++){
      const t=top-.018-(j+.14*Math.sin(i*2+j))*.043;
      B(c+g,y+.009+j*.005,t-.006,c+g+.008,r-.009-.007*(i%2),t,plank[(i+j)%5]);
    }
    for(const x of [a+.117,c-.129])bar(x+g,y+.047,top-.003,.005,.011,lead,6);
  }
  if(!long)return;
  // Partial backrest covers the granite end of the timber only.
  for(const y of [b+.111,b+1.606]){
    rod(v(a+.106,y,top-.047),v(a+.018,y,top+.391),.038,lead,4);
    B(a-.011,y-.044,top+.346,c-.147,y+.049,top+.403,ash);
    B(c-.221,y-.034,top+.012,c-.157,y+.035,top+.371,lead);
  }
  for(let k=0;k<3;k++)B(a-.015,b+.081,top+.153+k*.086,a+.068,b+1.646,top+.231+k*.086,plank[k]);
  B(a+.034,b+.083,top+.376,a+.16,b+1.668,top+.419,wear);
  B(a+.099,b+.066,top-.191,a+.158,d-.074,top-.171,glow);
  emitter(v(a+.22,b+1.047,z+.198),1.763,3.442,0xffca65,2);
  emitter(v(a+.21,d-.53,z+.214),1.521,2.97,0xffc569,2);
}
function carvedSeat(){
  // Fractured outer sides change into a cut grey seat and an angled
  // back. The upper lip bends down at both ends of the split block.
  const [a,b,c,d]=majorSeats[1],cut=colour(0x888589,.0212),polish=colour(0x68676a,.0212);
  const n=17,edge=(i,k)=>{
    const t=i/n,y=b+t*(d-b),f=Math.sin(t*Math.PI),a1=Math.sin(i*2.181+k*.733+.257*Math.sin(i*3.142));
    const x=[-.19,-.096,.014,-.081,-.663,-.88,-1.093,-1.163,-1.013][k];
    const h=[0,.137,.388,.461,.448,.676,.691,.351,0][k];
    const e=k<3||k>5;
    return v(c+x+(e?.026*a1:0)+(k<4?-.091:.092)*(1-f),
      y+(i&&i<n&&e?.025*a1:0),z+h+(k===5||k===6?.069*(1-f):0)+(e?.025*Math.cos(1.721*i+.0133*i*i+k):0));
  };
  for(let i=0;i<n;i++)for(let k=0;k<8;k++){
    const p=edge(i,k),q=edge(i+1,k),r=edge(i+1,k+1),s=edge(i,k+1);
    const rough=k<2||k>=6;
    tri(p,q,r,rough?rock[(i+k)%6]:k<4?cut:polish);
    tri(p,r,s,rough?rock[(3*i+k+1)%6]:k<4?cut:polish);
    if(rough&&k<2){
      for(let j=0;j<9;j++){
        const u=.038+.123*(j%3),v1=.058+.189*Math.floor(j/3);
        const t=p.add(q.sub(p).scale(u)).add(r.sub(p).scale(v1)).add(v(.003,0,0));
        tri(t,t.add(v(.001,.013,.002)),t.add(v(.001,-.004,.009)),chips[(j+i)%4]);
      }
    }
  }
  for(const i of [0,n]){
    const centre=v(a+.617,i?d:b,z+.248);
    for(let k=0;k<9;k++){
      const p=edge(i,k),q=edge(i,(k+1)%9);
      if(i)tri(centre,q,p,rock[k%6]);else tri(centre,p,q,rock[k%6]);
    }
  }
}
export function majorPark(){
  paving();
  sleeper(...majorSeats[0],false);
  sleeper(...majorSeats[2],true);
  carvedSeat();
  majorGarden();
}
