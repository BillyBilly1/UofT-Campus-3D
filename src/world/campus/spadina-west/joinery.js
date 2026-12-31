// Actual openings in the projecting west bays. The parent house still
// determines its own width, pitch and masonry. Interior finishes inferred.
import {M} from '../../../engine/geometry/context.js';
const lining = new M(0x8e7864), walnut=new M(0x593925), ecru=new M(0xb9ab97);
const bronze=new M(0x97754c,.44), rail=new M(0x383838,.48),shade=new M(0x484242);
const sash=new M(0x77695d), glass=new M(0x8f999c,-6);
const finishes={
  568:[0x47574e,0x433831,3],570:[0xdbccae,0x70322e,2],572:[0x594741,0x292a28,2],
  574:[0x5a4640,0x355342,2],580:[0xf2e9d8,0x654338,1],582:[0xe3dbcd,0x572520,3],
  584:[0xe3dbcd,0x424238,3],586:[0x4d403c,0x404843,1],588:[0xc1ad91,0x412827,2],
  590:[0x50463a,0x303333,2],596:[0xe1d9c9,0x3b3335,1],598:[0xe3d9c9,0x474939,1],
  600:[0xe4daca,0x393439,1],602:[0xb2a085,0x383c42,3],604:[0x6e5547,0x663936,2],
  606:[0xebe1d2,0x4c3935,1],608:[0x47423a,0x695547,3]
};
export const finishFor=n=>finishes[n];
export function casing(w,l,r,z,h,d,trim,lights,top){
  const m=new M(trim,.13);
  const depth=d-.552, b=d+.028;
  for(const x of [l,r]){
    w.slab(x-.042,x+.042,depth,b,z-.06,h+.058,m);
    w.slab(x-.057,x+.057,b,b+.046,z-.041,h+.04,m);
    w.slab(x-.078,x+.078,b+.014,b+.032,h-.03,h+.061,bronze);
  }
  for(const y of [z,h]) w.slab(l,r,depth,b+.049,y-.042,y+.042,m);
  w.flat(l,r,depth+.003,z,h,shade);
  const fold=top?.114:.159;
  for(const x of [l,r-fold]){
    for(let i=0;i<4;i++)w.slab(x+i*fold/4,x+(i+1)*fold/4,d-.318,d-.289+(i%2)*.022,z+.02,h-.01,i%2?lining:ecru);
  }
  w.slab(l+.027,r-.027,d-.361,d-.18,z+.023,z+.088,walnut);
  w.slab(l+.023,r-.023,d-.34,d-.311,h-.137,h-.04,ecru);
  w.flat(l+.026,r-.026,b-.031,z+.038,h-.036,glass);
  const meeting=z+(h-z)*(top?.59:.647);
  w.slab(l,r,b-.044,b+.055,meeting-.024,meeting+.027,m);
  for(let i=1;i<lights;i++){
    const x=l+(r-l)*i/lights;
    w.slab(x-.012,x+.012,b-.03,b+.012,lights===2?z:meeting,h,m);
  }
  w.slab(l-.125,r+.125,d-.114,d+.173,z-.101,z-.029,lining);
  w.slab(l-.082,r+.082,d+.012,d+.148,z-.144,z-.095,ecru);
  if(top||lights===1)return;
  w.slab(l+.08,l+.249,d-.284,d-.189,z+.095,z+.244,bronze);
  w.slab(l+.089,l+.24,d-.291,d-.18,z+.246,z+.272,walnut);
}
export function doorLeaf(w,x,h,color,number){
  const leaf=new M(color);
  for (const s of [-1,1]){
    const u=x+s*.536;
    w.slab(u-.082,u+.082,-.104,.094,h,h+2.52,leaf);
    w.slab(u-.062,u+.062,.092,.138,h+.123,h+2.47,lining);
  }
  w.slab(x-.472,x+.472,-.104,.087,h+.016,h+1.047,leaf);
  for(const u of [x-.221,x+.221]){
    w.slab(u-.19,u+.19,.088,.102,h+.117,h+.887,walnut);
    w.slab(u-.169,u+.169,.103,.118,h+.136,h+.869,leaf);
  }
  w.slab(x-.472,x+.472,-.121,.121,h+2.181,h+2.53,leaf);
  w.flat(x-.463,x+.463,-.494,h+1.04,h+2.189,shade);
  w.flat(x-.463,x+.463,.061,h+1.04,h+2.189,glass);
  // Period fittings for the different property groups. Keep the
  // mail slot clear of the engraved street number and the door swing.
  const muntins=number<576?[-.296,.296]:number<586?[-.321,0,.321]:
      number<596?[-.343,.343]:number<=600?[]:number===606?[0]:[-.228,.228];
  const ironwork=[572,574,590,606].includes(number)?rail:bronze;
  for(const u of muntins)w.slab(x+u-.014,x+u+.014,.057,.089,h+1.04,h+2.189,ironwork);
  if(number>=596&&number<=600){
    for(const u of [-.369,.369])w.slab(x+u-.017,x+u+.017,.086,.105,h+1.073,h+2.172,leaf);
    w.slab(x-.369,x+.369,.086,.105,h+1.131,h+1.165,leaf);
    for(const u of [-.308,-.154,0,.154,.308])w.slab(x+u-.014,x+u+.014,.078,.113,h+1.879,h+2.187,ecru);
  }else if(number===580||number===588||number===608){
    for(const y of [1.24,1.713])w.slab(x-.451,x+.451,.057,.097,h+y,h+y+.029,leaf);
    for(let k=0;k<5;k++){
      const u=x-.437+k*.176;
      w.flat(u,u+.154,.072,h+1.924,h+2.135,k===2?new M(0x7f3930,.3):new M(0x456859,.37));
    }
  }else if(number===582||number===584){
    w.slab(x-.444,x+.444,.082,.109,h+1.49,h+1.534,leaf);
    for(const u of [-.369,.369])w.flat(x+u-.056,x+u+.056,.081,h+1.072,h+1.477,new M(0x736141,.22));
  }
  const plate=number===570||number===572||number===606;
  if(plate){
    w.slab(x-.192,x+.192,.118,.166,h+.711,h+.803,bronze);
    w.slab(x-.15,x+.15,.159,.174,h+.756,h+.782,shade);
  }else{
    w.slab(x-.394,x+.138,.131,.188,h+.925,h+1.014,ironwork);
    w.slab(x-.321,x+.082,.178,.197,h+.954,h+.986,shade);
  }
  if([568,570,588,596,598,600,608].includes(number)){
    const u=x-.543;
    w.slab(u-.044,u+.044,.127,.169,h+1.03,h+1.32,rail);
    for(let j=0;j<(number===608?3:1);j++)
      w.slab(u-.022,u+.022,.161,.188,h+1.077+j*.078,h+1.114+j*.078,bronze);
  }
  w.slab(x-.46,x+.46,.061,.095,h+1.859,h+1.884,bronze);
  w.slab(x+.331,x+.398,.113,.15,h+.719,h+1.089,rail);
  w.slab(x+.334,x+.389,.146,.206,h+.793,h+1.035,bronze);
}
