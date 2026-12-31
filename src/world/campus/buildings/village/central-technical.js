// Central Technical School. The entrance tower is 138401 and the old
// workshops wrapping the two light courts have independent surveyed lids.
// The ground datum is the base of the partly exposed basement, not the
// sill of the principal storey (west staircase).
import { M, B, metal, ash, zinc, rod, reveal, door, quad } from '../park-east/common.js';
import { stack } from './harbord-sash.js';
import { vent, condenser } from '../survey/lab-fittings.js';
const rubble=new M(0x908276,.0216),rustic=new M(0x736c64,.0216),cut=new M(0xc9b9a0,.0216),
  freestone=new M(0xb1a491,.0216),mortar=new M(0x82796f,.0216),sienna=new M(0x986046,.0215),
  frame=new M(0x4b4742,.334),roof=new M(0x716662,.121);
const classrooms={
  0:[4,4],2:[4,4,4],4:[2],6:[3,3],8:[2],10:[4,4,4],12:[4,4],
  15:[3,4,3],19:[4,4,4,2,2,4,4,4],21:[4,4,4,4,4],26:[3],28:[4,4,4,4,4,4],32:[3,4,3],
  38:[2,2],40:[1],42:[3,3,3],44:[1],46:[2,2],47:[2,2],49:[4,4],
  51:[4,4,4],53:[4,4,4],55:[1],57:[4,4,4],58:[2],59:[2],
  95:[3,3,3,3],104:[4,4,4,4,4],105:[4,4,4,4],106:[3],
  114:[2],115:[2],116:[4,4],117:[2,2],119:[1],121:[2],122:[3,4,3],124:[4,4,4],
};
function fourLight(f,l,r,z,h,n,outside){
  reveal(f,l,r,z,h,{frame,depth:1.693,plane:-.19,divisions:n,transom:.746,tint:0x484441});
  for(const y of [.346,.54])f.panel(l,r,z+(h-z)*y,z+(h-z)*y+.033,-.132,frame);
  for(let j=0;j<n;j++){
    const x=l+(r-l)*(j+.5)/n; f.panel(x-.018,x+.018,z,h,-.128,frame);
  }
  if(!outside)return;
  f.ledge(l-.15,r+.15,z-.148,z-.031,-.04,.147,cut);
  f.ledge(l-.102,r+.102,h,h+.192,-.086,.098,cut);
  for(let j=0;j<=n;j++){
    const x=l+(r-l)*j/n;
    const half=(j===0||j===n)?.078:.049;
    f.ledge(x-half,x+half,z-.051,h+.024,-.186,.079,freestone);
    if(j===0||j===n){
      for(const t of [z+.548,h-.629]) f.ledge(x-.116,x+.116,t,t+.272,-.007,.115,cut);
    }
  }
  f.ledge(l-.208,r+.208,h+.152,h+.226,-.014,.151,cut);
  for(const x of [l-.148,r+.148]) f.ledge(x-.059,x+.059,h-.168,h+.171,-.01,.14,cut);
}
export function technical(f,i,z,h){
  const w=f.width, court=i>=95&&i<=106,south=i>=33&&i<=49,
    material=south||court?sienna:rubble;
  const bays=classrooms[i];
  if(!bays||z>15.1){
    f.panel(0,w,z,h,0,material);
  }else{
    const span=w/bays.length;
    for(let j=0;j<bays.length;j++){
      const a=j*span,b=a+span,c=(a+b)/2,n=bays[j],r=Math.min((span-.809)*.5,n*.475);
      for(const [base,top,lo,hi] of [[0,4.68,.684,3.364],[4.68,9.21,5.117,8.342],[9.21,13.67,9.782,12.842],[13.67,h,14.245,17.403]]){
        if(top<=z)continue;
        const skin=base===0&&!court?rustic:material;
        const left=c-r,right=c+r;
        f.panel(a,left,base,top,0,skin);f.panel(right,b,base,top,0,skin);
        if(base===0&&((i===6&&j===0)||(i===42&&j===1)||(i===21&&j===2))){
          door(f,c,0,3.364,r,frame);
          f.ledge(left-.162,right+.162,3.364,3.702,-.14,.47,cut);
        }else{
          f.panel(left,right,base,lo,0,skin);fourLight(f,left,right,lo,hi,n,!court);
        }
        f.panel(left,right,hi,top,0,skin);
      }
      if(!court){
        for(const x of [a+.064,b-.068]){
          for(let t=.36;t<h-.3;t+=.755)
            f.panel(x-.055,x+.055,t,t+.366,.012,mortar);
        }
        if(j&&[19,21,28,51,53,57,122,124].includes(i)){
          f.ledge(a-.242,a+.242,.187,h-.23,-.013,.217,material);
          for(const t of [4.293,13.141,h-.614])f.ledge(a-.269,a+.269,t,t+.162,.137,.297,cut);
        }
      }
    }
  }
  if(!court){
    if(z===0){
      f.ledge(0,w,0,.331,-.043,.163,rustic);
      f.ledge(0,w,4.153,4.365,-.075,.158,freestone);
      f.ledge(0,w,4.365,4.51,-.05,.226,cut);
    }
    f.ledge(0,w,h-.644,h-.47,-.024,.125,cut);
    if([0,12,15,32,49,51,59,114,124].includes(i)){
      for(const x of [.21,w-.21]){
        f.ledge(x-.204,x+.204,z,h+.335,-.157,.333,rubble);
        f.ledge(x-.281,x+.281,h+.195,h+.421,-.287,.386,cut);
      }
    }
  }
  f.ledge(0,w,h-.116,h+.111,-.281,.176,cut);
  if([0,12,19,28,53,95,104,122].includes(i))stack(f,.367,z+.241,h,zinc);
}
export function technicalRoof(h){
  // East corridor runs around two stair projections. The transverse
  // airing ducts follow the surviving strips on the bathurst orthophoto.
  // Break at the raised cross wings (138410, 138409, 138398 and 138397).
  // Keep the two separate east returns clear of the taller stair enclosures.
  for(const [x,y,u,t,left=.051,right=.066] of [
    [-309.73,302.54,-308.01,328.82],[-308.54,335.32,-306.82,361.354],
    [-309.73,368.12,-308.01,383.45,.051,0],[-308.01,382.31,-301.42,383.45,0],
    [-352.81,387.863,-325.154,389.513],[-314.083,387.863,-309.16,389.513],
    [-361.18,303.27,-359.91,328.04],[-360.11,371.326,-358.667,392.16],
    [-357.717,284.088,-311.303,285.219]
  ]){
    B(x,y,h,u,t,h+.677,zinc);B(x-left,y-.039,h+.677,u+right,t+.039,h+.759,ash);
    for(let d=1.67;d<Math.max(u-x,t-y);d+=2.527){
      if(t-y>u-x)B(x-.027,y+d,h+.164,u+.032,y+d+.047,h+.794,metal);
      else B(x+d,y-.052,h+.164,x+d+.052,t+.036,h+.794,metal);
    }
  }
  for(const [x,y] of [[-351.184,397.061],[-336.392,397.061],[-320.774,402.093]]){
    B(x,y,h,x+8.44,y+4.58,h+.846,roof);
    for(let j=0;j<8;j++)B(x+.049+j*1.04,y+.104,h+.846,x+1.029+j*1.04,y+4.469,h+.914,zinc);
  }
  condenser(-306.43,306.72,h,3,2);condenser(-304.361,363.672,h,3,2);
}
