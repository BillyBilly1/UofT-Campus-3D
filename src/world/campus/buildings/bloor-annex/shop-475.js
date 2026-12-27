// The former reader's entry adjoins BMV on the left of the property.
// The adjoining leaf opens into the rental unit. No current tenant is
// assumed. The single reference does not establish the far west jamb.
import {B,v,panel,rod,glazing,ash,zinc,lead,cream,oak} from '../bloor/detail.js';
import {colour,metal,ebony,bone} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
const bronze=colour(0x513c30,.408),anodized=colour(0x342a25,.424),wood=colour(0x896448,.0218),
  grout=colour(0xae8067,.0212),glass=glazing(-6);
export function rental(p){
  const {w,h}=p,d=.372;
  const a=.512,b=1.511,c=1.686,e=2.723;
  Object.assign(p,{axis:(c+e)/2,l:c,r:e,d,shell:bronze,sash:bronze,joinery:false,sign:wood,windows:[[e+.171,w-.161,2]]});
  B(.023,-.051,2.833,w,.223,h,anodized);
  for(let j=0;j<6;j++){
    const z=2.861+.163*j;
    B(.032,-.098,z,w-.022,-.021,z+.153,j%3===0?wood:oak);
  }
  for(const x of [.126,1.439,3.959,6.547])for(let i=0;i<6;i++)B(x,-.106,2.933+.163*i,x+.014,-.092,2.942+.163*i,lead);
  B(.014,-.121,.117,.512,d+.083,2.884,bronze);
  B(b,-.102,.188,c,d+.047,2.856,bronze);
  B(e,-.106,.148,e+.167,d+.066,2.864,anodized);
  B(.484,.004,.161,e,d+.124,.244,ash);
  for(let i=0;i<6;i++)B(.535+.361*i,-.029,.174,.881+.361*i,.253,.254,grout);
  for(const [l,r,back]of [[a,b,d+.083],[c,e,d]]){
    panel(l,r,back,.248,2.84,glass);
    for(const x of [l+.039,r-.039])B(x-.031,back-.061,.242,x+.038,back+.067,2.845,anodized);
    for(const z of [.261,2.415,2.794])B(l,back-.056,z,r,back+.104,z+.066,anodized);
    B(l,back-.073,.267,r,back+.063,.391,anodized);
    const x=l===a?r-.157:l+.151;
    for(const z of [.929,1.241])rod(v(x,back+.019,z),v(x,back-.147,z),.015,zinc,7);
    rod(v(x,back-.142,.889),v(x,back-.142,1.283),.019,zinc,8);
  }
  type('475',1.043,d+.049,2.638,.433,.122,bone,1,.027);
  // Dark stair visible through the former separate business entrance.
  B(1.514,d,.182,1.661,5.09,2.89,cream);
  B(.054,4.883,.181,1.528,5.142,2.922,metal);
  for(let j=0;j<13;j++){
    const y=.821+j*.295,z=.347+j*.174;
    B(.146,y,.195,1.509,y+.295,z,ash);
    B(.151,y-.019,z-.027,1.508,y+.031,z+.017,anodized);
  }
  rod(v(1.404,.844,1.267),v(1.404,4.219,3.234),.032,zinc,7);
  B(e+.154,-.061,.112,w,.263,.449,bronze);
  B(w-.169,-.076,.243,w,.242,2.93,bronze);
  panel(e+.142,w-.133,.073,.409,2.864,glass);
  B(e+.12,-.043,2.461,w-.087,.144,2.515,anodized);
  B(4.483,-.035,.416,4.538,.129,2.855,bronze);
  B(e+.169,.281,2.539,w-.198,.424,2.631,zinc);
  for(let i=0;i<4;i++)B(2.994+i*.143,3.731,.194,3.049+i*.143,5.666,.728+.106*i,bone);
  for(let i=0;i<3;i++)B(4.951,.851,.212+i*.124,6.058,1.768,.311+i*.124,cream);
  B(w-.263,.492,.222,w-.174,.905,2.241,ash);
  B(.347,-.11,2.647,1.644,.361,2.814,ebony);
  B(.393,-.153,2.665,1.617,-.076,2.788,bronze);
}
