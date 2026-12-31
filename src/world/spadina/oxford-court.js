// 34 Oxford to the Mews west of 28. Toronto 2025 vertical imagery shows
// the diagonal pale bands, one continuous north-south fence, service vans
// in the north court, tree strip and rear mews. Material colours, planting
// heights, curb shape and hardware are estimated, as are the parts under trees.
import {block,group,M} from '../../engine/geometry/context.js';
import {v,B,quad,iron,ash,zinc,pipe,stone,cream,lead,rod} from '../campus/spadina-link/detail.js';
import {southParked} from '../campus/buildings/assets.js';
const grey=new M(0x817b75,.0213),warm=new M(0xa48d7f,.0213),white=new M(0xc4b6a9,.0214),
  earth=new M(0x655844,.0216),grass=new M(0x797949,.0216),leaves=new M(0x476347,.0217),
  worn=new M(0xa6a08a,.23),clay=new M(0x856254,.0214);
function mat(a,b,y,t,z,m){
  quad(v(a,y,z),v(b,y,z),v(b,t,z),v(a,t,z),m);
}
function grate(x,y){
  B(x-.268,y-.268,.139,x+.268,y+.268,.151,ash);
  B(x-.23,y-.23,.152,x+.23,y+.23,.16,iron);
  for(let k=-4;k<=4;k++)B(x-.253,y+k*.044-.012,.157,x+.255,y+k*.044+.015,.17,zinc);
}
function fence(x,y,t,low){
  // The inset piers carry a lighter framed infill. Keep the south
  // path to the mews and the lane across its north end unobstructed.
  const n=Math.ceil((t-y)/2.876),h=low?1.041:1.774;
  block(x-.078,y-.079,x+.078,t+.079);
  for(let i=0;i<=n;i++){
    const a=y+(t-y)*i/n;
    B(x-.079,a-.079,.137,x+.078,a+.079,h+.043,low?iron:clay);
    B(x-.099,a-.098,h+.042,x+.099,a+.1,h+.093,low?zinc:stone);
    if(i===n)break;
    const b=y+(t-y)*(i+1)/n;
    for(const z of [.301,h-.116])B(x-.043,a+.079,z,x+.042,b-.079,z+.053,iron);
    if(!low){
      B(x-.05,a+.082,.138,x+.051,b-.082,.384,clay);
      B(x-.068,a+.082,.384,x+.067,b-.082,.427,stone);
    }
    for(let j=1;j<15;j++){
      const p=a+.082+(b-a-.164)*j/15;
      B(x-.014,p-.013,low?.337:.412,x+.014,p+.013,h-.089,iron);
    }
  }
}
function motor(x,y,dir,m){
  southParked(v(x,y,.148),dir,m,48);
  const u=dir===0?2.39:1.05,t=dir===0?1.05:2.39;
  block(x-u,y-t,x+u,y+t);
}
function drive(){
  // Paving around the eastern entrance of the photovoltaic block.
  mat(3.963,12.943,-520.953,-458.162,.144,warm);
  mat(3.962,12.947,-520.964,-515.462,.148,grey);
  mat(4.018,12.877,-515.463,-514.293,.15,white);
  for(let i=0;i<8;i++){
    const y=-514.307+i*5.022;
    quad(v(4.009,y,.149),v(12.872,y+2.617,.149),v(12.872,y+4.193,.149),v(4.009,y+1.584,.149),white);
  }
  for(let y=-514.41;y< -475;y+=2.511)mat(4.009,12.861,y,y+.017,.152,ash);
  for(const x of [4.982,7.686,10.36])mat(x,x+.021,-514.467,-473.986,.152,ash);
  for(const y of [-510.677,-491.193,-473.542])grate(11.922,y);
  // Short masonry base with a break at the former loading doors.
  fence(12.918,-520.611,-499.288,false);
  fence(12.958,-497.399,-456.943,false);
  mat(3.998,12.794,-468.467,-456.887,.146,grey);
  mat(4.14,12.723,-464.46,-464.389,.149,worn);
  motor(11.441,-470.326,Math.PI/2,0xadafae);
  motor(9.34,-459.888,0,0xdcd8ce);
}
function mews(){
  mat(13.032,20.299,-521.064,-494.18,.144,grey);
  mat(13.041,20.367,-519.58,-519.478,.149,white);
  mat(13.045,24.911,-494.117,-456.995,.144,grass);
  mat(13.215,15.466,-519.459,-456.903,.147,warm);
  mat(13.977,15.418,-489.217,-464.213,.152,grey);
  mat(15.405,24.871,-496.963,-493.846,.146,grey);
  mat(20.283,43.213,-501.627,-494.126,.143,grey);
  mat(22.549,24.732,-494.338,-459.247,.149,warm);
  mat(25.04,38.926,-496.147,-493.852,.155,white);
  for(let x=25.185;x<38.82;x+=1.281)mat(x,x+.023,-496.153,-493.849,.158,ash);
  for(const y of [-512.234,-503.24,-497.88])grate(18.843,y);
  // Tree wells run down the back of the terrace. The narrow strip by
  // 30C is a footway, not a vehicle aisle.
  for(const y of [-489.643,-483.739,-476.824,-470.927,-464.52]){
    mat(16.021,20.742,y-2.418,y+2.314,.151,earth);
    for(const x of [15.966,20.798]){
      B(x-.066,y-2.449,.145,x+.067,y+2.366,.21,stone);
      for(let i=0;i<5;i++){
        const d=y-2.134+.845*i;
        rod(v(x,d,.157),v(x+.134,d-.035,.588),.169,leaves,6,.12);
        rod(v(x,d,.207),v(x-.119,d+.103,.416),.134,grass,6,.117);
      }
    }
  }
  fence(24.986,-492.837,-458.521,true);
  fence(20.069,-515.812,-502.259,true);
}
function northYard(){
  mat(42.337,71.435,-475.615,-440.186,.143,grey);
  mat(43.731,71.419,-439.982,-435.902,.144,warm);
  const ivory=0xd9d8ce,silver=0xadafae;
  for(const [x,y,m] of [[47.97,-461.206,ivory],[48.11,-463.911,silver],[48.008,-466.426,ivory],
    [48.219,-471.871,ivory],[48.239,-474.414,ivory],[55.576,-453.963,silver],[55.49,-459.202,ivory],
    [54.822,-467.349,silver],[62.004,-463.423,ivory],[73.712,-463.978,silver],[73.619,-466.678,ivory]])
    motor(x,y,x>50&&x<65?Math.PI/2:0,m);
  for(let y=-475.61;y< -458.33;y+=2.658)mat(45.32,50.772,y,y+.058,.151,worn);
  for(const x of [42.568,45.214,47.923,50.58,53.178,55.921]){
    mat(x,x+.06,-458.21,-451.821,.153,worn);
    if(x<50)continue;
    mat(x,x+.06,-475.637,-470.186,.154,worn);
  }
  for(const y of [-478.12,-483.679,-489.62]){
    B(38.934,y-.061,.155,43.981,y+.061,.479,clay);
    B(38.884,y-.096,.48,44.021,y+.094,.547,stone);
    block(38.933,y-.06,43.986,y+.06);
  }
  grate(56.129,-465.494);
}
export function oxfordWestCourt(){
  group('牛津街 34 号 · 34 Oxford east drive');
  drive();mews();
  group('牛津街 30 号 · Oxford rear service yard');
  northYard();
}
