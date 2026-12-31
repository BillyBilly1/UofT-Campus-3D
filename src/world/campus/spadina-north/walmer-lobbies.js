// 44 Walmer, ERA current photos pp.42–43, and the 2025 east footprint.
// The circular entry has separate short tangent bays. Limit the depth
// of the joinery as the reveals converge. Furniture is an interpretation.
import {B,v,rod,bronze,band,iron,sill,cream,lamp,oak,stone,panel} from './parts.js';

function returnDoor(a,b,z,h,y,trim){
  B(a,y,z,b,y+.075,h,trim);
  B(a+.072,y-.038,z+.21,b-.076,y-.003,h-.088,oak);
  panel(a+.129,b-.132,y-.043,z+.677,h-.168,band);
  B(b-.142,y-.088,z+.803,b-.116,y-.04,z+1.098,bronze);
}
export function foyer44(i,a,b,z,t){
  if(i<21||i>30)return;
  const x=(a+b)*.5,w=b-a, l=a+.111*w, r=b-.111*w;
  // A segmented ring beam and continuous cove at the window head.
  B(a+.029,.284,t-.179,b-.027,.768,t-.118,oak);
  B(a+.058,.347,t-.191,b-.059,.419,t-.178,lamp);
  B(l,.769,z,r,.888,t-.184,stone);
  if(i===24||i===26){
    const right=i===26;
    if(right){
      B(l,.374,z,r,.752,z+.409,oak);
      B(l-.037,.312,z+.403,r+.031,.781,z+.474,sill);
      B(x-.212,.521,z+.473,x+.199,.598,z+.756,iron);
      rod(v(r-.135,.57,z+.471),v(r-.135,.57,z+.929),.019,bronze,6);
      B(r-.273,.488,z+.889,r-.047,.669,z+1.023,lamp);
    }else{
      B(l,.618,z+.093,r,.768,z+1.389,bronze);
      for(let row=0;row<7;row++)for(let col=0;col<4;col++){
        const p=l+.034+col*(r-l-.068)/4,q=p+(r-l-.068)/4-.012,k=z+.146+row*.168;
        panel(p,q,.605,k,k+.154,(row+col===6)?stone:band);
        B(p+.021,.574,k+.081,q-.021,.612,k+.103,bronze);
      }
    }
  }else if(i===23||i===27){
    returnDoor(l+.024,r-.021,z-.03,t-.241,.708,bronze);
  }else{
    B(l,.39,z+.053,r,.751,z+.196,oak);
    B(l,.642,z+.193,r,.761,z+.617,band);
    for(let k=0;k<2;k++){
      const p=l+(r-l)*k/2;
      B(p+.013,.348,z+.197,p+(r-l)/2-.015,.668,z+.298,cream);
    }
    if(i===22||i===29)panel(x-.223,x+.22,.738,z+.847,z+1.284,bronze);
  }
}

export function foyer50(k,f,l,r,z,t){
  const x=(l+r)/2;
  if(f){
    const n=[[0,3,9,6,2],[7,0,4,1,9]][f-1][k];
    if(n>2)for(let j=0;j<n;j++)panel(l+.023,r-.024,.309,t-.123-.093*j,t-.061-.093*j,cream);
    else{
      for(const s of [-1,1]){
        const u=s>0?r-.157:l+.157;
        for(let i=-1;i<=1;i++)B(u+i*.082-.034,.264+i*.024,z+.062,u+i*.082+.034,.381,t-.03,band);
      }
      B(l+.043,.491,z+.036,r-.041,.677,z+.237,oak);
    }
    return;
  }
  if(k===1||k===3){
    returnDoor(k===1?x-.19:l+.081,k===1?r-.068:x+.19,z-.086,t-.156,.969,oak);
    const p=k===1?l+.302:r-.302;
    B(p-.174,.494,z,p+.172,.857,z+.296,stone);
    rod(v(p,.677,z+.283),v(p,.677,z+.928),.024,bronze,6);
    B(p-.164,.534,z+.869,p+.168,.808,z+1.039,lamp);
    B(l+.033,.427,t-.106,r-.034,.654,t-.072,cream);
  }else{
    B(l+.132,.513,z+.079,r-.131,1.062,z+.166,stone);
    for(let j=0;j<4;j++){
      const u=l+.203+j*(r-l-.409)/3;
      B(u-.119,.521,z+.166,u+.103,.859,z+.356+j*.059,j===1?bronze:oak);
    }
    panel(l+.106,r-.237,.75,t-.394,t-.034,band);
  }
}
