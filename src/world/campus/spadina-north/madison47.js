// Accessory building entirely within the 47 Madison parcel (5398912).
// 2025 municipal ortho supplies its face and roof, absent on Massing.
// Low height, slat spacing, side access and door panels are estimates.
import {B,v,rod,plate,panel,perimeter,iron,lead,sill,stone,white,concrete,ash,lights,oak} from './parts.js';
import {madison47Garage} from './edge-plan.js';
export function outbuilding(){
  const h=3.347,p=madison47Garage;
  perimeter(p,(w,i)=>{
    if(i===3||i===0){
      const l=i===3?.426:.711,r=i===3?w-.376:1.751;
      B(-.016,-.049,.113,l,.105,.357,concrete);B(r,-.049,.113,w+.013,.105,.357,concrete);
      B(l,-.042,.106,r,.158,.171,concrete);
    }else B(-.016,-.049,.113,w+.013,.105,.357,concrete);
    if(i===3){
      // Dark battens across a full-height light and the adjacent
      // closed leaf. The glazing returns well behind the fins.
      const l=.426,r=w-.376;
      B(0,-.038,.343,l,.327,h,lead);B(r,-.038,.343,w,.327,h,lead);
      B(l,-.038,2.536,r,.327,h,lead);
      const divide=2.269;
      lights(l,divide,.178,2.538,2,iron,.041,2.123);
      B(l+.081,1.201,.17,divide-.13,1.716,.491,oak);
      B(l+.083,1.698,.416,divide-.15,1.77,1.081,ash);
      B(l+.136,1.171,.456,divide-.182,1.722,.603,stone);
      for(let j=0;j<9;j++){
        const u=l+.078+j*(divide-l-.132)/8;
        B(u-.027,-.151,.181,u+.026,.076,2.493,ash);
      }
      B(divide-.068,-.098,.174,divide+.046,.342,2.576,lead);
      B(divide,.063,.156,r,.179,2.536,iron);
      for(let j=0;j<5;j++){
        const z=.156+j*.476;
        B(divide+.018,.049,z+.028,r-.019,.069,z+.45,lead);
      }
      for(let j=0;j<44;j++){
        const x=.083+j*(w-.139)/44,y=x<l||x>r?-.097:-.012;
        if(x<l||x>divide)B(x-.019,y,.389,x+.021,.084,2.511,ash);
        B(x-.023,-.101,2.565,x+.023,.021,h-.077,ash);
      }
      for(const u of [l+.094,r-.115])B(u-.056,-.105,2.717,u+.054,-.03,3.012,white);
    }else if(i===0){
      panel(0,.711,0,.345,h,lead);
      panel(.711,1.751,0,2.349,h,lead);
      B(.711,.088,.163,1.751,.203,2.348,iron);
      for(const u of [.711,1.751]) B(u-.054,-.067,.149,u+.057,.168,2.419,stone);
      rod(v(1.433,.036,1.161),v(1.636,.036,1.161),.031,sill,5);
      B(1.584,.021,1.127,1.653,.102,1.195,sill);
      panel(1.751,w,0,.345,h,lead);
      for(let x=1.972;x<w;x+=.444)B(x,-.044,.34,x+.036,.013,h,ash);
      for(const x of [w-3.79,w-1.71]){
        B(x-.141,-.141,2.056,x+.831,.014,2.633,iron);
        for(let z=2.132;z<2.548;z+=.056)B(x-.063,-.168,z,x+.761,-.138,z+.029,ash);
        B(x+.315,-.175,2.079,x+.378,-.129,2.603,sill);
      }
    }else panel(0,w,0,.339,h,lead);
    B(-.046,-.124,h-.124,w+.05,.149,h+.053,iron);
    B(-.063,-.151,h+.053,w+.079,.158,h+.103,ash);
  });
  plate(p,h,lead);
  for(const [x,y] of [[244.318,931.262],[244.318,932.578]]){
    rod(v(x,y,h-.012),v(x,y,h+.29),.099,ash,7);
    rod(v(x,y,h+.257),v(x,y,h+.317),.144,sill,7);
  }
  B(225.612,929.001,.109,236.64,933.818,.168,concrete);
  for(const x of [226.531,228.707,231.44,234.238])B(x,929.016,.162,x+.016,933.8,.172,ash);
  B(225.7,928.907,.137,236.572,929.029,.199,stone);
  B(225.687,933.813,.132,236.584,933.93,.196,stone);
  B(235.42,927.156,.12,238.335,929.165,.174,concrete);
}

