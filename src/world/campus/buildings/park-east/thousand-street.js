// T139240–42 share their sidewalk canopy. Bay runs south from St Joseph.
// The north curtain is full-height at the lobby. The café turns the corner.
import { block } from '../../../../engine/geometry/context.js';
import { B, M, v, place, segment, letters, pole, metal, ash, light, aluminium, rod } from './common.js';
const coal=new M(0x21262e,.359),glass=new M(0x77939b,-6),white=new M(0xf2f1e8,.0214),
  glow=new M(0xfff1cb,1.14),red=new M(0xa71927,.37),blue=new M(0x1263ab,.36),
  gold=new M(0xeac389,.371),oak=new M(0x775234,.0218),green=new M(0x53692e,.22);
function curtain(f,l,r,lobby=false){
  const n=Math.round((r-l)/1.48);
  f.panel(l,r,.124,11.91,-.128,glass);
  for(let i=0;i<=n;i++){
    const x=l+(r-l)*i/n;
    f.ledge(x-.034,x+.034,.113,11.92,-.23,.034,coal);
    if(i===n||lobby)continue;
    for(const z of [6,9]){
      const a=x+.064,b=x+(r-l)/n-.064;
      f.panel(a,b,z+.069,z+2.87,-2.574,(i+z)%4?ash:light);
      f.panel(a,b,z+((3*i+z)%5===0?.35:1.4),z+2.9,-.249,(i+z)%3?light:ash);
    }
  }
  for(const z of lobby?[.098,4.468,8.071,11.82]:[.098,2.803,5.789,8.884,11.79])
    f.ledge(l,r,z,z+(z>5&&!lobby?.234:.099),-.221,.029,coal);
  if(!lobby)for(const z of [5.812,8.971,11.859])f.ledge(l,r,z,z+.14,-3.75,-.105,metal);
}
function doors(f,x,lobby=false){
  const h=lobby?3.236:2.82;
  for(const d of [-.682,.074]){
    f.panel(x-1.084,x+1.084,.14,h,d,glass);
    for(const u of [-1.053,0,1.053])f.ledge(x+u-.038,x+u+.038,.139,h,d-.053,d+.041,lobby?gold:coal);
    for(const z of [.142,h-.096])f.ledge(x-1.05,x+1.05,z,z+.086,d-.073,d+.041,metal);
  }
  for(const u of [-.162,.162]){
    for(const z of [.78,1.66])f.ledge(x+u-.017,x+u+.017,z,z+.03,.071,.235,aluminium);
    f.ledge(x+u-.023,x+u+.023,.709,1.764,.199,.24,aluminium);
  }
}
function bayStores(f){
  curtain(f,0,55.48);
  B(25.865,.011,.058,29.941,54.91,.147,ash);
  f.ledge(-.09,55.55,4.397,4.468,-.147,2.155,new M(0x9dd5d8,-6));
  f.ledge(-.09,55.55,4.386,4.52,2.095,2.178,aluminium);
  for(let i=0;i<=37;i++){
    const x=55.48*i/37;
    f.ledge(x-.041,x+.039,4.352,4.546,-.065,2.162,metal);
    if(i%3===1)f.ledge(x-.34,x+.34,4.339,4.375,.764,.841,glow);
  }
  for(const [l,r,m] of [[2.13,11.94,oak],[11.94,38.47,white],[38.47,55.36,light]]){
    f.panel(l,r,.144,5.86,-3.07,m);
    f.ledge(r-.116,r,.146,5.812,-3.13,.012,metal);
    for(let j=l+.91;j<r-.8;j+=2.61)f.ledge(j-.548,j+.548,3.845,3.944,-2.186,-1.98,glow);
  }
  doors(f,25.2);
  f.ledge(22.72,27.68,3.126,4.038,-.145,.194,white);
  letters(f,'CITY DENTAL',24.86,3.364,3.486,.427,.207,coal);
  for(let i=0;i<4;i++) f.ledge(26.74+i*.145,26.836+i*.145,3.208,[3.47,3.836,3.617,3.391][i],.197,.267,blue);
  f.panel(26.378,27.914,.769,2.397,.081,light);
  for(let i=0;i<5;i++)f.ledge(26.46,27.84,1.126+i*.177,1.223+i*.177,.082,.102,blue);
  f.panel(21.198,24.558,.141,4.26,-2.987,blue);
  f.ledge(26.31,29.94,.144,1.24,-2.2,-1.55,white);
  f.ledge(26.21,30.04,1.23,1.288,-2.263,-1.51,ash);
  for(let i=0;i<6;i++){
    const x=14.346+i*1.21;
    f.ledge(x,x+.751,.156,.575,-2.168,-1.631,metal);
    f.ledge(x,x+.751,.49,1.133,-2.266,-2.138,coal);
  }
  doors(f,50.98);
  f.ledge(48.67,53.268,3.084,4.063,-.189,.201,red);
  letters(f,'PHARMASAVE',50.966,3.352,4.202,.471,.227,glow);
  f.ledge(48.462,48.878,.128,4.097,-.146,.31,metal);
  f.ledge(54.105,55.483,.114,4.78,-.158,.078,coal);
  for(const [z,word,m] of [[3.66,'SANOMED',red],[3.33,'MEDICAL',red],[2.07,'WALK IN',coal],[1.77,'CLINIC',coal],[1.354,'DOCTORS',coal]]){
    f.ledge(54.146,55.437,z-.059,z+.232,.066,.148,m);
    letters(f,word,54.791,z,1.144,.179,.16,glow);
  }
  for(let i=0;i<5;i++){
    const z=.618+i*.38;
    f.ledge(39.339,47.704,z,z+.051,-2.566,-1.887,white);
    for(let j=0;j<21;j++){
      const x=39.54+j*.381;
      f.ledge(x,x+.274,z+.051,z+.267,-2.306,-2.044,[blue,light,white,red][(i+j)%4]);
    }
  }
}
function joseph(f){
  curtain(f,0,19.112,true);
  curtain(f,21.112,29.85);
  f.ledge(19.076,21.13,.084,12,-2.29,.095,coal);
  f.panel(.051,19.027,.19,11.87,-3.079,light);
  f.ledge(0,19.067,.036,.166,-3.24,.349,ash);
  for(const x of [4.978,13.43,15.17]){
    f.ledge(x-.628,x+.628,.17,.641,-2.375,-1.303,metal);
    f.ledge(x-.625,x+.625,.578,1.138,-2.371,-2.102,coal);
    f.ledge(x-.527,x+.527,.795,1.061,-2.11,-1.87,light);
  }
  f.ledge(2,5.862,1.6,3.02,-3.102,-2.966,oak);
  f.ledge(12.664,15.901,.172,1.21,-1.181,-.628,white);
  const c=10.526;
  doors(f,c,true);
  for(const s of [-1,1]){
    const x=c+s*1.921;
    f.ledge(x-.084,x+.084,.141,7.939,-.769,.171,metal);
    f.ledge(x-.053,x+.053,.163,3.677,-.763,.192,gold);
  }
  f.ledge(c-1.999,c+2,7.842,8.016,-.184,.206,aluminium);
  f.ledge(c-2.142,c+2.142,3.432,3.876,-.873,2.156,coal);
  letters(f,'57 ST JOSEPH',c,3.506,3.078,.281,2.164,gold);
  // Bring the entry walk onto the axis of the two pairs of bollards
  // and the four planters already cast into the St Joseph sidewalk.
  f.ledge(c-1.384,c+1.384,.146,.191,-.272,4.87,ash);
  for(const x of [c-1.632,c+1.632]){
    f.ledge(x-.246,x+.246,.173,.412,.355,2.928,metal);
    for(let i=0;i<6;i++){
      const y=.631+i*.39;
      pole(x,55.48+y,.412,.584+.117*Math.sin(2*i),.231,green,8);
    }
    f.ledge(x-.084,x+.084,.179,1.135,2.885,3.064,metal);
    f.ledge(x-.066,x+.066,.553,1.044,3.05,3.079,glow);
    const wx=1299.875+x,wy=139.127+x*.00824;
    block(wx-.218,wy+.374,wx+.224,wy+3.029);
  }
  for(const x of [9.481,11.573])for(const d of [.472,1.332])f.ledge(x-.071,x+.071,3.425,3.437,d-.066,d+.066,glow);
  doors(f,24.027);
  f.ledge(21.15,27.35,.166,1.137,-3.315,-2.411,oak);
  for(const x of [23.82,24.924,26.028])f.ledge(x-.499,x+.497,2.021,2.856,-3.06,-2.998,coal);
  for(const x of [27.673,28.765]){
    f.ledge(x-.352,x+.352,.192,.586,-1.475,-.778,oak);
    f.ledge(x-.352,x+.352,.58,1.096,-1.483,-1.329,coal);
  }
  // Café menu and the small two-seat counter behind the corner glass.
  for(const x of [23.82,24.924,26.028])for(let i=0;i<5;i++)
    f.ledge(x-.314,x+.131+.104*Math.sin(i),2.217+.098*i,2.235+.098*i,-3.005,-2.988,light);
  for(const x of [27.672,28.765]){
    pole(x,54.994,.144,.917,.052,aluminium,8);
    pole(x,54.994,.918,.963,.339,oak,20);
  }
  const center=f.at(27.853,4.44,.151);
  rod(center,f.at(27.853,4.44,.251),.656,coal,24);
  letters(f,'SECOND',27.853,4.49,.926,.181,.267,white);
  letters(f,'CUP',27.853,4.196,.529,.2,.266,white);
}
function terrace(){
  // Dark stone walk, raised coping, white pads around three sides,
  // slatted shade and a planted edge at the south end of the shoulder.
  B(.818,1.066,45.121,25.314,21.695,45.361,ash);
  B(1.428,21.598,45.12,24.474,26.776,45.361,ash);
  for(let i=0;i<36;i++){
    const x=1.138+i*.676;
    B(x,1.09,45.357,x+.014,21.618,45.368,metal);
  }
  B(3.487,18.767,45.353,12.998,22.892,45.551,metal);
  B(3.711,18.96,45.491,12.811,22.681,45.563,new M(0x56c6d8,.36));
  B(3.711,18.959,45.575,12.811,22.681,45.592,new M(0x9edef5,-6));
  for(const y of [19.765,20.671]){
    rod(v(12.19,y,45.555),v(12.19,y,46.114),.033,aluminium);
    rod(v(12.19,y,46.114),v(12.841,y,46.314),.033,aluminium);
    rod(v(12.841,y,46.314),v(13.568,y,46.314),.033,aluminium);
    rod(v(13.568,y,46.314),v(13.568,y,45.36),.033,aluminium);
  }
  for(const y of [15.735,23.712])for(const x of [4.277,5.969,7.661,9.353,11.045]){
    B(x,y,45.36,x+1.24,y+1.937,45.743,coal);
    B(x+.038,y+.052,45.744,x+1.204,y+1.89,45.863,white);
    B(x+.039,y+.906,45.859,x+1.203,y+.929,45.866,ash);
  }
  for(const x of [4.072,8.102,12.124])for(const y of [8.036,13.429])B(x,y,45.36,x+.146,y+.146,48.019,metal);
  for(const y of [8.034,13.428])B(3.836,y,47.907,12.574,y+.153,48.115,metal);
  for(let i=0;i<41;i++){
    const x=3.912+i*.211;
    B(x,7.933,48.113,x+.097,13.731,48.265,oak);
  }
  for(const y of [2.432,7.931,14.186]){
    B(18.844,y,45.34,24.146,y+4.234,46.146,light);
    B(18.986,y+.141,46.133,23.958,y+4.089,46.242,green);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)pole(19.576+i*1.263,y+.721+j*1.32,46.204,46.513+.159*Math.sin(i*17+j),.692,green,8);
  }
  for(const x of [20.358,22.965]){
    pole(x,16.471,46.162,48.364,.109,oak,8);
    for(let j=0;j<6;j++)pole(x+Math.cos(j*1.04),16.471+Math.sin(j*1.04),47.928,49.663+.45*Math.cos(j*2),1.153,green,8);
  }
  for(const f of [segment([25.341,.936],[.625,.936]),segment([.625,.936],[.625,21.671]),segment([25.341,21.671],[25.341,.936])]){
    f.panel(0,f.width,45.315,46.652,0,glass);
    f.ledge(0,f.width,46.612,46.675,-.049,.046,metal);
    for(let x=.162;x<f.width;x+=1.412)f.ledge(x,x+.041,45.143,46.622,-.042,.04,metal);
  }
  B(1.801,36.552,105.108,6.913,47.647,105.455,metal);
  B(1.988,38.742,105.45,6.701,45.516,105.763,light);
  pole(4.33,42.128,105.74,106.013,2.145,aluminium,36);
  pole(4.33,42.128,106.012,106.034,1.974,coal,36);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    rod(v(4.33,42.128,106.051),v(4.33+1.953*Math.cos(a),42.128+1.953*Math.sin(a),106.051),.111,ash,6);
  }
  pole(4.33,42.128,106.032,106.29,.466,metal,20);
}
export function thousandFinish(){
  // North and east retail sills align across the shallow survey notches.
  // block() takes world coordinates even inside a place() callback.
  for(let i=0;i<10;i++){
    const x=1299.895+2.985*i,y=139.128+.0246*i;
    block(x,y-.39,x+2.988,y+.106);
  }
  for(let i=0;i<16;i++){
    const x=1330.196-.02857*i,y=83.894+3.4675*i;
    block(x-.446,y,x+.034,y+3.48);
  }
  place(v(1300.35,83.65),v(.999966,.00824),()=>{
    const east=segment([29.85,55.48],[29.85,0]),north=segment([0,55.48],[29.85,55.48]);
    bayStores(east);
    joseph(north);
    const side=segment([29.85,0],[25.511,0]);
    curtain(side,0,side.width);
    side.ledge(0,1.66,.06,12.041,-.192,.111,coal);
    side.ledge(.244,1.474,1.216,2.621,.107,.134,white);
    letters(side,'SANOMED',.859,2.283,1.106,.223,.137,red);
    letters(side,'CLINIC',.859,2.108,.897,.113,.137,coal);
    B(25.405,-.018,.061,25.642,.954,12.014,metal);
    B(-.187,51.914,.068,.097,55.488,11.987,coal);
    terrace();
  });
}
