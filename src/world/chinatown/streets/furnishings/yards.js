// Beyond the lane entrances the video does not establish placement of
// services. Follow the mapped parcel edges, garage and marked stalls.
// All fixtures here are inferred. No names, fees, licence plates or
// other business-specific information is supplied by this reconstruction.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { RandomStream, V } from '../../../../engine/geometry/math.js';
import { X, Z } from '../../../../simulation/chinatown/coordinates.js';
import { B, face, pole, rod, quad } from '../../core/geometry.js';
import { lamp, litSection } from './lighting.js';

const steel=new M(0x767870,.52),iron=new M(0x373834,.414);
const weathered=new M(0x726d61,.331),rim=new M(0x2e302f,.241);
const blue=new M(0x204455,.19),paper=new M(0xc7c8b8,.18);
const concrete=new M(0x938b7b,.0214);
const amber=new M(0xdb993e,.187),red=new M(0x9f362a,.194);

function yardLight(x,y,j) {
  // Standard fits between wheel stops. The yellow collars articulate
  // the concrete bumper, below the double spot and inspection panel.
  pole(x,y,.016,.416,.207,concrete,11);
  pole(x,y,.414,.467,.146,iron,12);
  for(const z of [.179,.281])pole(x,y,z,z+.052,.209,amber,11);
  rod(new V(x,y,.442),new V(x,y,6.739),.092,weathered,10,.059);
  pole(x,y,6.486,6.713,.082,iron,10);
  B(x-.067,y-.11,.69,x+.067,y-.031,1.183,iron);
  B(x-.059,y-.116,.716,x+.058,y-.101,1.164,steel);
  B(x-.047,y-.117,.844,x+.041,y-.104,.897,amber);
  B(x-.049,y-.842,6.491,x+.049,y+.842,6.595,iron);
  for(const s of [-1,1]) {
    rod(new V(x,y,6.052),new V(x,y+s*.717,6.535),.018,steel,6);
    const q=y+s*.902;
    B(x-.237,q-.364,6.521,x+.237,q+.364,6.667,iron);
    B(x-.199,q-.322,6.465,x+.199,q+.322,6.548,rim);
    B(x-.177,q-.296,6.449,x+.177,q+.296,6.491,new M(0xffefd5,1.73));
    for(let k=-2;k<=2;k++){
      B(x-.175,q+k*.106,6.445,x+.175,q+k*.106+.012,6.454,steel);
      B(x-.173,q+k*.117,6.662,x+.174,q+k*.117+.021,6.684,weathered);
    }
    lamp(x,q,6.407,15.683,s===1?35.1:31.54,j===2?0xffddb3:0xffedcb,1);
  }
  if(j===0||j===3) {
    B(x-.312,y-.135,1.991,x+.312,y-.054,2.862,steel);
    B(x-.304,y-.141,1.999,x+.304,y-.124,2.854,paper);
    B(x-.283,y-.145,2.186,x+.283,y-.132,2.824,blue);
    for(const [a,b,c,d] of [[-.131,2.249,-.059,2.746],[-.085,2.674,.094,2.746],
      [.091,2.485,.161,2.706],[-.072,2.454,.109,2.523]]){
      B(x+a,y-.151,b,x+c,y-.14,d,paper);
    }
    for(let k=-1;k<=1;k++)face(new V(x-.147,y-.146,2.066+k*.041),
      X.scale(.316-.027*k),Z.scale(.013),blue);
  }
  block(x-.107,y-.111,x+.109,y+.103);
}

function cart(x,y,side,colour,seed,z=.019){
  const r=new RandomStream(seed),paint=new M(colour,.244);
  const origin=new V(x,y,z);
  litSection(origin,origin.add(new V(0,side)),()=>{
    // Four steel caster forks, two-part lid, pressed stiffeners,
    // lift pockets and warning decals. Closed, no loose refuse.
    for(const u of [-.589,.589])for(const v of [-.278,.278]){
      const c=new V(u,v,.08);
      rod(c.sub(X.scale(.034)),c.add(X.scale(.034)),.079,rim,8);
      rod(c.sub(X.scale(.054)),c.add(X.scale(.054)),.036,steel,8);
      for(const s of [-1,1])B(u+s*.044-.009,v-.029,.081,u+s*.044+.009,v+.029,.222,iron);
    }
    B(-.727,-.371,.19,.727,.371,.244,iron);
    B(-.757,-.409,.237,.757,.409,1.189,paint);
    B(-.773,-.424,1.144,.773,.424,1.218,steel);
    B(-.778,-.424,1.207,.778,.424,1.241,iron);
    for(const u of [-.658,-.329,.329,.658])
      B(u-.037,-.436,.271,u+.037,-.406,1.133,paint);
    for(const side of [-1,1]){
      const u=.758*side,a=Math.min(.006,u),b=Math.max(-.006,u);
      B(a,-.429,1.224,b,.423,1.288,rim);
      for(let k=0;k<5;k++){
        const t=a+.069+.147*k;
        B(t-.042,-.391,1.28,t+.043,.383,1.314,iron);
      }
      rod(new V(a,.408,1.247),new V(b,.408,1.247),.055,steel,6);
      rod(new V(a+.178,-.452,1.233),new V(b-.178,-.452,1.233),.031,rim,7);
      B(u,-.322,.771,u+side*.094,.307,.899,steel);
      B(u,-.324,.787,u+side*.087,-.321,.882,rim);
      B(u,-.129,.812,u+side*.099,.118,.884,amber);
      B(u-.14*side,-.445,.399,u-.031*side,-.431,.451,red);
    }
    B(-.224,-.424,.692,.217,-.408,1.027,paper);
    face(new V(-.2,-.426,.949),X.scale(.396),Z.scale(.062),red);
    for(let i=0;i<5;i++)face(new V(-.178,-.428,.739+.039*i),
      X.scale(.31-.067*r.fraction()),Z.scale(.012),iron);
    for(let i=0;i<42;i++) {
      const u=r.fraction()*1.312-.647,v=r.fraction()*.227+.309;
      const p=new V(u,-.415,v),d=X.scale(.029+r.fraction()*.081);
      quad(p,p.add(d),p.add(d.scale(.783)).add(Z.scale(.013)),p.add(Z.scale(.005)),i%3?weathered:steel);
    }
  });
  block(x-.424,y-.756,x+.424,y+.756);
}

function pallets(x,y,z) {
  const rng=new RandomStream(8901);
  for(let n=0;n<4;n++){
    const a=new V(x+n*.018,y+n*.012,z+n*.143);
    litSection(a,a.add(new V(1,rng.fraction()*.14-.07)),()=>{
      const slat=()=>new M([0x866548,0x866c52,0x90775b,0x766048][rng.sample()%4],.0218);
      for(const u of [-.552,0,.552]){
        B(u-.042,-.499,.021,u+.043,.491,.118,slat());
        B(-.604,u*.764-.056,0,.604,u*.764+.056,.022,slat());
      }
      for(let j=0;j<7;j++){
        const t=-.485+j*.144;
        B(-.603,t,.117,.598,t+.115,.143,slat());
        if(n===3)for(const u of [-.551,0,.551])pole(u,t+.061,.141,.144,.008,iron,5);
      }
    });
  }
  block(x-.583,y-.47,x+.637,y+.509);
}

export function yardDetails() {
  group('Dundas / car park luminaires and commercial yard fittings');
  for(const i of [0,6,12,17])yardLight(80.751+i*2.747,59.656,Math.round(i/6));
  cart(63.108,39.67,-1,0x315348,3287);
  cart(79.141,68.934,1,0x344a55,8531);
  cart(86.271,-58.19,-1,0x395740,5973,.018);
  pallets(54.681,46.473,.014);
  pallets(77.797,-39.266,.018);
}
