// 404 and 519 are different addresses. The former optician at 590 is
// deliberately excluded. See the Annex BIA's May 2022 opening photograph.
import {B,v,rod,place,span,panel,glazing,pair,cream,brass,lead,ash,oak} from '../bloor/detail.js';
import {frame,bar,disc,loop,globe,bone,colour,ebony,maple,metal,luminous,walnut,paints} from './shop-millwork.js';
import {typeLine} from './shop-type.js';
import {plant,shell} from './shop-room.js';
const birch=colour(0xe0c4a2,.0218),shellac=colour(0xe8cbba),mirror=colour(0x9cb4b4,.58),
  plaster=colour(0xf1eada,.0214),blue=colour(0x375979),bronze=colour(0x987345,.411);
function glasses(x,y,z,i){
  const m=[ebony,bronze,walnut,blue,metal][i%5];
  const r=i%3===0?.036:.033;
  for(const s of pair){
    const u=x+s*.039;
    loop(u,y,z,r,.0051,m,8,i%3===1?.87:.706);
    if(i%5===1)disc(u,y+.001,z,r*.945,lead,8,.66);
    B(u+s*.031-.002,y,z+.008,u+s*.031+.002,y+.117,z+.014,m);
  }
  B(x-.011,y,z,x+.011,y+.007,z+.007,m);
}
function ollie({a,b,deep,mid,head}){
  // Four pink-edged bays and the waist-high racetrack island. Warm white
  // wall faces extend behind real frame racks rather than the front window.
  B(a+.072,.316,.183,b-.077,deep,.193,birch);
  for(let i=0;i<20;i++){
    const x=a+.081+i*.215;
    B(x,.326,.191,x+.004,deep,.195,maple);
  }
  for(const s of pair){
    const m=s===1?b-.084:a+.097;
    place(v(m,s===1?deep:.073),v(0,-s),()=>{
      B(.182,-.002,.252,6.271,.033,head+.016,plaster);
      for(let j=0;j<4;j++){
        const p=(s===1?.889:1.39)+j*1.034;
        B(p,-.072,.922,p+.995,.018,2.459,shellac);
        B(p+.058,-.083,.991,p+.937,-.061,2.393,bone);
        for(let k=0;k<6;k++){
          const z=1.062+k*.232;
          B(p+.056,-.239,z-.029,p+.932,-.072,z,shellac);
          for(let i=0;i<4;i++)glasses(p+.163+i*.216,-.222,z+.037,i+k*3+j);
        }
        B(p+.071,-.124,2.307,p+.938,-.098,2.336,luminous);
      }
      // Vertical capsule mirror with wood edging and a low ledge.
      place(v(s===1?4.908:0,0),v(1,0),()=>{
      for(const [r,y,c]of [[.405,-.07,birch],[.368,-.091,mirror]]){
        for(const z of [1.231,2.027])disc(.743,y,z,r,c,26);
        panel(.743-r,.743+r,y-.001,1.231,2.027,c);
      }
      B(.315,-.292,.663,1.121,.01,.729,bone);
      plant(1.182,-.312,.196,.629,bone);
      });
    });
  }
  const x=mid-.39;
  for(const [a,b,w,c]of [[.199,1.101,.394,plaster],[1.098,1.154,.438,birch]]){
    B(x-.339,2.257-w,a,x+.339,2.257+w,b,c);
    for(const s of pair)bar(x+.339*s,2.257,a,b-a,w,c,28);
  }
  for(let j=0;j<33;j++){
    const t=Math.PI*(j/32-1);
    bar(x+(t<-Math.PI/2?-.339:.339)+.391*Math.cos(t),2.257+.391*Math.sin(t),.247,.808,.009,cream,5);
  }
  plant(x-.282,2.239,1.154,.227,bone);
  B(x-.031,2.068,1.154,x+.331,2.303,1.171,plaster);
  glasses(x+.097,2.126,1.208,2);
  for(const s of pair){
    B(mid+s*1.413-.026,1.156,head-.121,mid+s*1.413+.025,5.569,head-.088,bone);
    for(let j=0;j<5;j++){
      const p=v(mid+s*1.41,1.294+j*.98,head-.093),d=p.add(v(s*.118,0,-.136));
      rod(p,d,.048,plaster);rod(d,d.add(v(s*.013,0,-.011)),.044,luminous);
    }
  }
  B(a+.583,deep-.431,.196,b-.519,deep-.089,1.065,shellac);
  B(a+.535,deep-.478,1.046,b-.49,deep-.073,1.102,bone);
  typeLine('OLLIE QUINN',mid,deep-.054,1.997,1.797,.169,metal,1,.026);
}
function monocle(p){
  const {a,b,h,w,mid,d,head:t}=p;
  p.sash=ebony;
  shell(p);
  const l=a+.28,r=b-.28,u=l+(r-l)*.523,f=l+(r-l)*.778;
  // Black glazed shop door and a separate stair door at the right jamb.
  for(const [x,y]of [[a,l],[r,b]])B(x,-.074,.128,y,d+.103,h,plaster);
  B(a,-.044,t,b,.197,h,plaster);
  B(l,-.036,t-.046,r,d+.142,t+.067,plaster);
  for(const x of [l+.276,mid,r-.276])bar(x,.422,t-.079,.04,.096,luminous,12);
  B(l,-.072,.119,r,d+.16,.195,ash);
  for(let i=0;i<17;i++)B(l+i*(r-l)/17,-.066,.193,l+.006+i*(r-l)/17,d,.199,cream);
  B(l,d-.014,.185,u,d+.128,.437,ebony);
  for(const [x,y,z]of [[l,u,.437],[u,f,.202],[f,r,.202]]){
    frame(x,y,d,z,t,.076,ebony,.138);
    B(x,d-.022,t-.428,y,d+.074,t-.364,ebony);
    panel(x+.052,y-.062,d+.041,z+.068,t-.056,glazing(-7));
    if(x===l)continue;
    B(x+.133,d-.102,.97,x+.159,d-.076,1.656,brass);
    for(const k of [1.026,1.605])B(x+.122,d-.097,k,x+.169,d+.059,k+.033,brass);
    B(x+.281,d-.017,1.055,y-.147,d+.024,1.476,bone);
    for(let j=0;j<6;j++)panel(x+.319,y-.194,d-.02,1.126+j*.046,1.136+j*.046,metal);
  }
  B(f-.061,d,.203,f+.061,6.417,t,plaster);
  for(let i=0;i<12;i++){
    const y=d+.397+i*.302,z=.338+.176*i;
    B(f+.069,y,.179,r+.219,y+.307,z,lead);
    B(f+.066,y-.029,z-.037,r+.203,y+.303,z,ash);
  }
  typeLine('519',(f+r)*.5,d-.068,t-.194,.349,.136,bone,2,.026);
  typeLine('GLASS MONOCLE',(l+u)*.5,d-.073,.352,1.583,.091,bone,1,.019);
  typeLine('EYECARE',(l+u)*.5,d-.076,.251,.624,.05,bone,2,.019);
  // Flat white sign with raised circular M and two rules on the baseline.
  const z=(h+t)*.5;
  B(a+.074,-.209,t+.018,b-.074,-.041,h-.075,bone);
  disc(a+.634,-.251,z,.347,metal,31);disc(a+.634,-.258,z,.318,bone,31);
  typeLine('M',a+.634,-.312,z,.339,.293,metal,2,.03);
  typeLine('GLASS MONOCLE',mid+.42,-.3,z+.086,w*.677,.237,ebony,1,.057);
  typeLine('EYECARE',mid+.42,-.282,z-.224,1.694,.137,metal,2,.044);
  for(const s of pair)B(mid+.42+s*1.163-.201,-.276,z-.243,mid+.42+s*1.163+.201,-.22,z-.219,ebony);
  for(let j=0;j<3;j++){
    const x=l+.217+.652*j;
    B(x,d+.323,.194,x+.627,d+.797,1.096-j*.134,[birch,bronze,ebony][j]);
    for(const a of [0,1])glasses(x+.149+a*.227,d+.406,1.142-j*.134,3*j+a);
  }
  for(const s of pair){
    const x=l+.447+s*.184,z=s<0?1.135:1.32;
    bar(x,d+.53,1.09,z-1.051,.055,metal,8);
    globe(x,d+.542,z+.136,.109,s<0?stoneColour:brass,10,1.346);
    glasses(x,d+.424,z+.149,s+1);
  }
  B(u-.755,d+.135,.513,u-.116,d+.194,.794,ebony);
  typeLine('OPEN',u-.437,d+.087,.66,.482,.148,colour(0xe84554,1.61),1,.014);
  place(v(a+.13,1.59),v(0,1),()=>{
    for(let j=0;j<5;j++){
      const z=.719+j*.33;
      B(.074,-.262,z,3.933,-.004,z+.05,metal);
      for(let k=0;k<13;k++)glasses(.217+k*.282,-.225,z+.091,k+j);
    }
  });
}
const stoneColour=colour(0xbcb0a3);
export function optician(p){
  if(p.no===519)monocle(p);
  else ollie(p);
}
