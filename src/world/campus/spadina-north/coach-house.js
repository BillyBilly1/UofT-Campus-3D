// OID 357366. Service court and roof are registered independently of the
// 500 Huron address point. Door leaves and interior fixtures are inferred.
import {B,v,rod,panel,oak,iron,brass,stone,timber,band,ash,cream,glazing} from './parts.js';
export function carriageLeaf(a,b,z,t,i){
  const x=(a+b)*.5,w=b-a, north=i<2, base=north?t-.784:t-.969;
  const frame=north?timber:oak;
  for(const q of [a,b])B(q-.069,-.071,z,q+.069,.244,t+.082,band);
  B(a-.107,-.085,t,b+.107,.157,t+.126,stone);
  B(a,-.046,z-.041,b,.263,z+.02,iron);
  // A true glazed transom above the boarded bay, with a return shelf,
  // joists and the back of the separately recessed workshop.
  B(a,.16,z,b,3.239,z+.069,ash);
  B(a,3.184,z,b,3.259,t,band);
  B(a,.093,t-.045,b,3.259,t+.007,oak);
  for(const q of [a,b])B(q-.04,.161,z,q+.04,3.227,t,timber);
  const rows=north?3:2;
  panel(a,b,.18,base,t,glazing(-7));
  for(let j=1;j<rows;j++){
    const u=a+w*j/rows;B(u-.021,.083,base,u+.023,.194,t,cream);
  }
  B(a,.064,base-.048,b,.207,base+.049,frame);
  B(a,1.941,base-.116,b,3.197,base+.028,timber);
  for(let j=0;j<i+2;j++){
    const u=a+.119+j*w/(i+2);
    B(u,2.54,base+.028,u+.198,2.984,base+.238+.081*(j%3),j%2?oak:cream);
  }
  if(north){
    for(let j=0;j<2;j++){
      const l=a+j*w*.5,r=l+w*.5;
      B(l,.09,z,r,.177,base,timber);
      for(let q=0;q<6;q++){
        const u=l+.032+q*(r-l-.064)/6;
        B(u,.065,z+.05,u+(r-l-.064)/6-.007,.091,base-.04,q%2?oak:frame);
      }
      for(const h of [z+.174,base-.176]){
        B(l,.033,h-.065,r,.066,h+.066,frame);
        B(j?r-.39:l,-.003,h-.027,j?r:l+.39,.033,h+.029,iron);
      }
      const hand=j?1:-1,u=x+.104*hand;
      B(u-.055,.014,z+.873,u+.057,.067,z+1.089,iron);
      rod(v(u,-.028,z+.92),v(u,.018,z+.92),.026,brass,7);
      rod(v(u,-.028,z+.92),v(u,-.028,z+1.041),.024,brass,7);
      if(i===0)rod(v(l+.087,.049,z+.246),v(r-.087,.049,base-.226),.049,oak,4);
    }
  }else{
    const count=i===4?5:6;
    for(let j=0;j<count;j++){
      const lo=z+j*(base-z)/count,hi=z+(j+1)*(base-z)/count;
      B(a,.046,lo,b,.169,hi,frame);
      B(a+.084,.024,lo+.054,b-.08,.049,hi-.048,timber);
      B(a,.01,lo,b,.061,lo+.024,iron);
    }
    for(const u of [x-.16,x+.16])B(u-.02,-.117,z+.26,u+.02,.066,z+.306,iron);
    B(x-.195,-.134,z+.257,x+.195,-.102,z+.306,iron);
  }
  const apron=i===0?4.696:i===5?5.924:5.198;
  B(a-.12,-apron,.118,b+.119,.16,.166,ash);
  for(const h of [1.033,2.633,4.113])B(a-.119,-h,.165,b+.119,-h+.014,.169,iron);
  if(i===1||i===5){
    B(a+.135,-1.43,.164,b-.133,-1.197,.173,iron);
    for(let k=0;k<16;k++){const p=a+.159+k*(w-.31)/16;B(p,-1.391,.172,p+.033,-1.226,.179,band)}
  }
}
