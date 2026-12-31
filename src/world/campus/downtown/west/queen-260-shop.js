// 184, eastbound 147.8–181.6. The chamfer is a glazed display, not
// another entrance. A second operator entrance is set into the stone
// return near the east end. The vestibule remains open to the first doors.
import {M,B,X,Y,Z,v,div,quad,rod,rodZ,place,span,beam,frame,panel,slab,
  text,fittedDoor,emitter,zinc,snow,ash,iron,lead,alloy,ivory,cream,walnut,onyx} from './craft.js';
import {front260,shutters,booth} from './queen-260-plan.js';
import {silver,lightAlloy,bright,drugName,mainName,promotions,redFace,carmine,ink,
  burgundy,redReturn,blush,signGlass} from './queen-260-signs.js';
import {parkBlade} from './queen-260-garage.js';
import {curtain,westSpan,frosted,hall,view,aqua,slate,grey,black,reflect} from './queen-260-walls.js';
import {shopLight,whiteMetal,glassLight,paleLight,cork,linen} from './queen-joinery.js';

const dark=new M(0x23262e,.328),red=new M(0xdc2637,.434),
  panelRed=new M(0xb32135,.472),glaze=new M(0x6e919d,-7.47),
  fan=new M(0x364949,.441),under=new M(0xa3a39d,.0214),
  wall=new M(0x6c6865,.0214),blackTile=new M(0x514c48,.0212),
  stone=new M(0x858286,.0212),soot=new M(0x5c595b,.0212),
  paper=new M(0xf2ede7,.247),green=new M(0x286049,.389),
  lift=new M(0x858783,.653),soles=new M(0x4e413b,.0212),strip=new M(0x211e20,.37914),
  lint=new M(0xddcec6,.0218),smoke=new M(0x4f4849,.0219),floor=new M(0xadaca8,.0214),
  screen=new M(0x6682a1,1.536),rose=new M(0xbf6d81,.346);
const retail=[0xd2bfa4,0xf3e5d6,0x343136,0xd7ded6,0xc8d4db,0x73422f,
  0x29334d,0x313039,0xcdab9a,0xdfd8c7,0xb7b8b4,0xd78985].map(m=>new M(m,.344));

function sliding(a,b,d,inner=false){
  // Fixed side lights, paired moving glass and the secondary set.
  const mid=(a+b)/2,step=(b-a)/4,low=inner?.253:.237,h=2.542;
  frame(a,b,d,low,3.188,.068,.144,lightAlloy);
  B(a+.039,d-.062,2.496,b-.046,d+.168,2.701,headerMetal);
  B(mid-.22,d-.127,2.526,mid+.211,d+.039,2.608,dark);
  B(mid-.091,d-.135,2.556,mid+.099,d-.071,2.576,glaze);
  for(let i=0;i<=4;i++){
    const x=a+step*i,off=i===1||i===2?d+.134:d+.029;
    if(i!==4){
      const l=x+.022,r=l+step-.048;
      frame(l,r,off,low+.016,h,.054,.109,lightAlloy);
      panel(l+.047,r-.047,off+.064,low+.161,2.501,glaze);
      B(l+.044,off+.012,low+.074,r-.04,off+.086,low+.187,slate);
      B(l+.048,off+.003,1.081,r-.05,off+.084,1.151,silver);
      B(l+.037,d+.051,2.679,r-.032,d+.097,3.239,dark);
      panel(l+.031,r-.031,d+.043,2.698,3.193,glaze);
      if(i===0||i===3){
        panel(l+.231,r-.182,off+.026,1.611,2.269,strip);
        if(!inner)text(i?'EXIT':'ENTER',x+.56,off+.011,2.101,.394,.097,paper);
        for(let k=0;k<5;k++)panel(l+.281,r-.221-.037*(k%3),off+.017,1.679+k*.058,1.692+k*.058,under);
      }else for(let k=0;k<6;k++){
        const u=l+.202+.117*k;
        B(u,off+.056,1.482,u+.083,off+.06,1.511,i===1?ivory:softRed);
      }
    }
    if(i>0&&i<4)B(x-.026,d+.009,2.668,x+.034,d+.145,3.209,alloy);
  }
}
const headerMetal=new M(0xa5a7a9,.512),softRed=new M(0xbd4446,.321);
function principal(){
  const [l,r,t]=shutters;
  // Two offsets in this portal. The automatic sliding doors are under
  // the cantilever and there is over three metres of vestibule behind.
  B(14.241,.043,.106,l,t+3.869,3.799,wall);
  B(14.263,-.058,.111,14.613,.218,4.581,lightAlloy);
  B(14.622,.024,.184,l+.014,.235,3.578,soot);
  B(r,.04,.129,22.723,t+3.877,3.729,wall);
  B(22.348,-.028,.129,22.713,.428,4.574,headerMetal);
  B(r+.071,.008,.174,22.313,.066,.747,soot);
  B(14.605,.031,3.119,22.351,.466,3.722,slate);
  B(l,-.042,.147,r,t,.235,under);
  B(l,.017,.227,r,.047,.247,alloy);
  B(l+.006,t-.061,.232,r-.009,t+.093,.256,slate);
  B(l+.017,t,.238,r-.034,t+3.172,.25,blackTile);
  B(l+.096,t+.296,.249,r-.093,t+2.217,.267,dark);
  for(let j=0;j<18;j++){
    const y=t+.327+.097*j;
    B(l+.153,y,.261,r-.146,y+.013,.272,smoke);
  }
  B(l-.052,.287,3.176,r+.06,3.864,3.473,under);
  sliding(l,r,t);
  sliding(l,r,t+2.985,true);
  for(let x of [l+.118,r-.132]){
    B(x-.055,.712,2.441,x+.061,.812,3.242,zinc);
    B(x-.087,.677,2.951,x+.07,.863,3.187,steel);
    B(x-.024,.713,.293,x+.039,.765,2.685,headerMetal);
    B(x-.036,.652,.409,x+.042,.698,2.459,black);
  }
  for(let x of [16.064,18.619]){
    shopLight(x,1.264,3.179,1.452,.242);
    shopLight(x,2.754,3.178,1.451,.251);
  }
  // Recessed door button, small poster frame, stainless kick rail.
  B(14.917,-.051,1.129,15.079,.047,1.393,silver);
  rod(v(15.003,-.051,1.269),v(15.003,-.073,1.269),.059,alloy,12);
  for(let i=0;i<4;i++)for(let j=0;j<5;j++){
    const x=div(i,4,r+.061,22.362),u=div(i+1,4,r+.061,22.362);
    const z=div(j,5,.168,3.109),h=div(j+1,5,.168,3.109);
    B(x+.005,-.008,z+.006,u-.006,.078,h-.006,[soot,stone,grey,stone,wall][(i+3*j)%5]);
  }
  promotions(19.954,22.172,-.032,.783,2.864);
  const a=14.658,b=22.023;
  B(a,-1.814,2.879,b,.376,3.216,headerMetal);
  B(a+.011,-1.845,2.889,b-.009,-1.8,3.249,redFace);
  B(a-.008,-1.818,2.893,a+.039,.022,3.246,carmine);
  B(b-.029,-1.81,2.891,b+.009,.022,3.243,carmine);
  B(a-.018,-1.862,3.233,b+.021,.045,3.265,redReturn);
  B(a-.017,-1.849,2.868,b+.018,-1.794,2.889,redReturn);
  for(let i=0;i<6;i++){
    const x=div(i,6,a,b),u=div(i+1,6,a,b);
    B(x+.009,-1.798,2.861,u-.008,.096,2.88,under);
    B(x-.009,-1.796,2.857,x+.011,.047,2.88,slate);
  }
  B(a+.053,-1.783,3.247,b-.047,-.032,3.28,grey);
  mainName();
  emitter(v(17.261,.706,2.831),3.557,.583,0xffe2b5);
}
const steel=new M(0x53555b,.424);
function sprinkler(x){
  rod(v(x,.075,.981),v(x,-.154,.981),.082,walnut,14);
  rod(v(x,-.148,.981),v(x,-.178,.981),.11,lead,14);
  rod(v(x,-.176,.981),v(x,-.222,.941),.083,red,13);
  rod(v(x,-.221,.942),v(x,-.248,.938),.038,red,6);
  for(let i=0;i<8;i++){
    const h=.873-i*.019;
    B(x+.026,-.175,h,x+.035,-.158,h+.023,alloy);
  }
}
function upperEntrance(){
  const [l,r,y]=booth;
  B(30.127,.037,.084,l,4.679,4.578,wall);
  B(30.158,-.039,.117,l+.013,.371,4.586,lightAlloy);
  B(r,.053,.097,34.996,5.099,4.573,wall);
  B(34.871,.073,.107,35.677,.997,4.537,wall);
  for(let i=0;i<5;i++)for(let j=0;j<9;j++){
    const x=div(i,5,r,35.403),u=div(i+1,5,r,35.403),z=div(j,9,.116,4.569),h=div(j+1,9,.116,4.569);
    B(x+.004,.042,z+.005,u-.004,.083,h-.005,j===0||j===1?soot:j===2&&i%2?wall:stone);
  }
  for(let j=0;j<9;j++){
    const z=div(j,9,.116,4.569),h=div(j+1,9,.116,4.569);
    B(r-.012,.068,z+.005,r+.15,y,h-.006,j<3?soot:stone);
  }
  for(let x of [33.39,33.876])sprinkler(x);
  B(34.021,.018,.903,34.21,.054,1.031,alloy);
  B(l,-.059,.132,r,y+.139,.249,soot);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const a=div(i,4,l,r),b=div(i+1,4,l,r);
    B(a+.004,y*j/3,.241,b-.005,y*(j+1)/3-.009,.254,j===1?stone:wall);
  }
  B(l,.012,3.67,r,y+.077,4.56,headerMetal);
  B(l,.071,3.523,r,y+.132,3.667,slate);
  B(l,.116,3.489,r,4.733,3.535,dark);
  rodZ(31.755,.693,3.452,3.513,.098,alloy,12);
  rodZ(31.755,.693,3.447,3.456,.081,paleLight,12);
  B(l+.009,y-.047,.239,r-.014,y+.141,.273,alloy);
  fittedDoor(l+.084,r-.082,y,.253,2.745,whiteMetal,glaze,true,false);
  for(let x of [l+.053,r-.051])B(x-.051,y-.017,.248,x+.051,y+.212,3.502,slate);
  curtain(l+.069,r-.068,y+.012,2.746,3.522,1,[],signGlass);
  text('260',(l+r)*.5,y+.038,3.04,.521,.165,snow);
  // Grey tiled lobby, directional screen and elevators evidenced by
  // the exit photographs. Geometry is intentionally visible through glass.
  B(l,1.149,.199,r,5.074,.263,soles);
  B(l,4.713,.26,r,4.969,3.492,smoke);
  B(l+.297,4.632,.254,r-.308,4.744,3.304,strip);
  for(let x of [l+.271,r-.268])B(x-.09,4.563,.256,x+.094,4.807,3.303,paper);
  B(l+.167,4.559,3.138,r-.172,4.807,3.31,ivory);
  B(31.351,4.558,.92,32.138,4.722,2.277,dark);
  panel(31.38,32.101,4.543,.956,2.237,screen);
  for(let j=0;j<5;j++)B(31.433,4.528,1.09+j*.207,32.029,4.556,1.177+j*.207,j%2?paper:grey);
  place(v(r,4.788),Y.scale(-1),()=>{
    for(let i=0;i<12;i++)B(.044,-.061,.277+.269*i,3.524,.091,.539+.269*i,i%2?soot:stone);
    frame(.994,2.178,-.149,.256,2.631,.093,.166,lift);
    B(1.104,-.138,.257,2.099,.015,2.548,lift);
    B(1.585,-.144,.264,1.605,-.123,2.572,lead);
  });
  for(let j=0;j<5;j++){
    const x=div(j,5,l+.066,r-.063);
    B(x,4.545,.261,x+.015,4.577,3.18,lift);
    B(x,1.151,.26,x+.009,4.65,.267,soot);
  }
  for(let j=0;j<8;j++){
    const u=1.246+j*.434;
    B(l+.02,u,.256,r-.023,u+.009,.27,soot);
  }
  // Office directory as seen from the garage lift. The upper white
  // plaque is the Super.com tenant. The lower one carries Jobber.
  const royal=new M(0x395c92,.316),direction=new M(0x8eaac7,1.17);
  B(31.351,4.474,.913,32.121,4.557,2.107,royal);
  B(31.39,4.462,1.909,32.082,4.491,2.065,paper);
  B(31.392,4.457,1.737,32.082,4.489,1.885,whiteMetal);
  text('SUPER.COM',31.758,4.442,1.983,.426,.068,dark);
  text('JOBBER',31.763,4.436,1.809,.381,.064,dark);
  B(31.454,4.431,1.959,31.491,4.459,2.021,redFace);
  B(31.487,4.428,1.958,31.511,4.457,1.988,royal);
  B(31.479,4.427,1.779,31.536,4.456,1.842,green);
  B(31.393,4.452,1.042,32.08,4.486,1.703,direction);
  for(let j=0;j<5;j++){
    const x=31.446+.122*j;
    B(x,4.431,1.133,x+.089,4.462,1.321+.256*Math.cos(j*.782),j%2?royal:lift);
    for(let i=0;i<3;i++)B(x+.013,4.415,1.191+.082*i,x+.063,4.435,1.211+.082*i,paper);
  }
  B(31.396,4.449,.951,32.081,4.491,1.013,paper);
  place(v(r,4.788),Y.scale(-1),()=>{
    frame(2.622,3.487,-.111,.254,2.329,.047,.087,whiteMetal);
    B(2.686,-.149,.297,3.411,-.088,2.301,headerMetal);
    B(2.717,-.199,1.309,2.875,-.118,1.363,lead);
    frame(1.033,2.166,-.213,.256,2.621,.071,.146,silver);
    B(1.074,-.216,.272,2.102,-.194,2.563,lift);
    B(1.585,-.228,.261,1.604,-.175,2.57,slate);
    B(1.378,-.239,2.412,1.916,-.201,2.501,dark);
    B(2.251,-.166,1.389,2.486,-.099,1.782,dark);
    B(2.277,-.144,.923,2.434,-.063,1.28,silver);
    for(let k=0;k<3;k++)rod(v(2.355,-.133,1.034+.089*k),v(2.355,-.184,1.034+.089*k),.026,k?ink:red,9);
    text('260',2.369,-.173,1.574,.173,.087,paper);
  });
  for(let u of [1.663,3.828]){
    shopLight(31.725,u,3.502,.979,.237);
    for(let y of [u-.076,u+.038])rod(v(31.319,y,3.389),v(32.107,y,3.389),.031,glassLight,8);
  }
  B(l,1.575,3.112,l+.229,1.798,3.311,under);
  rod(v(l+.171,1.636,3.176),v(l+.263,1.431,3.031),.071,lightAlloy,8);
  rod(v(l+.262,1.434,3.031),v(l+.285,1.396,3.018),.049,black,8);
  emitter(v(31.773,2.831,2.927),2.827,.596,0xffe7b9);
}
function perfumery(x,y,w,n,j) {
  B(x,y,.279,x+w,y+.416,.394,dark);
  for(const u of [x+.018,x+w-.018])for(const t of [y+.018,y+.393])
    B(u-.017,t-.016,.331,u+.016,t+.017,1.918,black);
  for(let k=0;k<4;k++){
    const h=.407+k*.399;
    B(x,y,h-.029,x+w,y+.414,h,dark);
    B(x+.026,y+.017,h,x+w-.027,y+.391,h+.011,slate);
    if(k<3)B(x+.044,y+.114,h+.333,x+w-.061,y+.154,h+.348,paleLight);
    const l=n+(k%2);
    for(let i=0;i<l;i++){
      let t=(k*29+i*13+j*17+7*k*i),m=retail[t%retail.length];
      if(t%11===8||t%17===3)continue;
      const u=div(i+.5,l,x,x+w),b=h+.013;
      const a=w/l*(.271+.019*(t%8)),d=.177+.013*(t%7),s=(.081+(t%9)*.023);
      if(t%7===1){
        rodZ(u,y+.204,b,b+s*.739,a*.731,m,7);
        rodZ(u,y+.204,b+s*.738,b+s,a*.44,alloy,7);
      }else{
        B(u-a,y+.067,b,u+a,y+d+.061,b+s,m);
        if(t%4===1)panel(u-a*.784,u+a*.738,y+.065,b+.049,b+.069,paper);
      }
      if(k!==3&&t%3===1)B(u-.047,y-.008,b-.034,u+.042,y+.007,b+.013,linen);
    }
  }
}
function shopFront(){
  for(const [a,b]of [[7.095,14.298],[22.698,30.167]]){
    B(a,.021,.085,b,.421,.274,zinc);
    curtain(a,b,.106,.25,3.659,4,[2.785],glaze);
    for(let j=0;j<4;j++)B(div(j,4,a,b),.221,2.808,div(j+1,4,a,b),.305,3.636,frosted);
  }
  place(v(7.068,.921),X,()=>{
    for(let i=0;i<3;i++)perfumery(.417+1.487*i,0,1.287,6,4+i);
    B(4.846,.079,.258,6.114,.261,2.093,dark);
    panel(4.91,6.052,.067,.352,2.01,blush);
    for(const [s,z,w,h]of [['SPRING',1.66,.829,.095],['BEAUTY MINGLE',1.475,.917,.104]]){
      text(s,5.481,.046,z,w,h,ink);
    }
    for(let j=0;j<4;j++)panel(5.104,5.869,.061,.882+.091*j,.904+.09*j,smoke);
  });
  span(...front260,w=>{
    for(let j=0;j<4;j++){
      const a=.502+1.883*j;
      perfumery(a,.763,1.516,6+j%2,j);
    }
    B(2.413,3.348,.263,w-1.959,3.921,2.429,strip);
    for(let i=0;i<6;i++){
      const a=2.514+i*.619;
      B(a,3.299,.679,a+.528,3.351,2.288,i%3===1?rose:linen);
      B(a+.171,3.268,1.067,a+.371,3.302,1.73,i%2?dark:ink);
      B(a+.225,3.267,1.717,a+.306,3.298,1.811,alloy);
    }
    for(let i=0;i<8;i++){
      const x=div(i+.5,8,.65,w-.65);
      rodZ(x,1.126,3.467,3.695,.064,lead,7);
      rodZ(x,1.126,3.458,3.468,.052,paleLight,7);
    }
  });
  B(22.711,1.639,.217,30.126,2.273,1.078,cork);
  B(22.697,1.589,1.031,30.144,2.311,1.102,under);
  B(24.916,.681,.217,25.892,1.546,1.957,dark);
  B(24.897,.656,1.813,25.929,1.611,2.402,carmine);
  text('ATM',25.411,.636,2.117,.711,.236,paper);
  B(25.067,.623,1.779,25.847,.685,1.879,whiteMetal);
  text('FINANCIAL',25.523,.608,1.833,.552,.066,dark);
  B(25.276,.586,1.663,25.483,.638,1.716,new M(0x5ace71,1.68));
  B(25.107,.626,1.197,25.697,.694,1.609,screen);
  B(25.124,.588,1.067,25.679,.713,1.128,headerMetal);
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    B(25.188+.111*i,.573,1.076+j*.032,25.241+.111*i,.624,1.097+j*.032,slate);
  }
  for(let [u,w,h,c,caption]of [[23.617,1.077,1.727,carmine,'REWARDS'],
    [27.349,.91,.889,blush,'SPRING'],[29.17,1.641,1.689,new M(0x297384,.234),'THINK PHARMACIST']]){
    const b=u-w*.5,r=u+w*.5;
    B(b,.534,.383,r,.617,.383+h,lead);
    panel(b+.033,r-.031,.523,.421,.35+h,c);
    text(caption,u,.498,.598,w*.851,.087,bright);
    if(u>28){
      B(b+.024,.498,.373,r-.027,.535,.463,panelRed);
      B(b+.053,.511,1.608,r-.038,.529,1.95,new M(0x6198a4,.291));
      const x=(b+r)/2;
      B(x-.227,.49,1.044,x+.217,.516,1.181,whiteMetal);
      B(x-.071,.492,.901,x+.072,.516,1.328,whiteMetal);
    }else for(let j=0;j<3;j++)panel(b+.111,r-.171,.506,.778+j*.067,.791+j*.067,ivory);
  }
  // Independent green medical cross in the transom above the east display.
  B(29.313,.15,2.917,30.032,.206,3.599,paper);
  B(29.591,.136,3.016,29.731,.17,3.507,green);
  B(29.416,.131,3.19,29.927,.175,3.342,green);
  parkBlade(7.132,-.108,3.411,.817);
}
function retailRoom(){
  const inside=[[.441,6.349],[6.251,.471],[14.837,.423],[15.091,.521],[19.784,.529],
    [22.109,.426],[30.294,.428],[30.295,18.693],[.393,18.691]];
  slab(inside,.177,.27,stone,floor);
  slab(inside,3.657,3.791,under,wall,under);
  B(7.413,6.319,.267,30.437,17.933,3.716,hall);
  B(4.679,8.432,.259,7.719,17.633,3.692,hall);
  B(.327,11.338,.245,5.239,17.879,3.687,hall);
  B(9.177,3.729,.239,13.869,6.478,2.547,strip);
  B(22.676,4.691,.248,29.997,6.538,2.649,hall);
  for(let i=0;i<13;i++){
    const x=22.816+i*.53;
    B(x,4.586,1.339,x+.418,4.746,2.305,retail[(31*i)%12]);
  }
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
    const x=6.83+i*3.791,y=1.166+j*2.326;
    if((i===3||i===4)&&j<2||i===0&&j===0)continue;
    shopLight(x,y,3.672,1.898,.161);
  }
  for(let x of [4.328,11.393,24.278,28.576])emitter(v(x,x<6?4.609:1.837,3.161),3.717,.404,0xffeaca);
}
function receiving(){
  // Local x now runs south from the north end of the Beverley wall.
  westSpan(()=>{
    const l=6.301,r=9.613;
    B(.006,-.059,.101,.543,.778,4.397,silver);
    B(5.924,-.033,.107,l,.771,4.502,lightAlloy);
    B(r,-.027,.138,10.023,.817,4.403,lightAlloy);
    B(l,-.006,3.609,r,.672,4.446,headerMetal);
    B(l+.006,.306,.082,r-.008,.963,3.721,slate);
    for(let i=0;i<15;i++){
      const z=div(i,15,.243,3.62),h=div(i+1,15,.243,3.62);
      B(l+.058,.262,z+.006,r-.054,.349,h-.005,lightAlloy);
      B(l+.058,.244,z+.008,r-.054,.294,z+.025,headerMetal);
    }
    for(let x of [l+.657,l+1.624,l+2.637]){
      frame(x-.229,x+.227,.201,1.298,1.484,.019,.091,alloy);
      panel(x-.211,x+.212,.21,1.311,1.469,under);
      if(x===l+1.624)B(x-.036,.191,1.342,x+.031,.217,1.434,zinc);
    }
    for(let x of [l+.797,l+2.281]){
      B(x-.422,.174,1.793,x+.421,.264,2.334,slate);
      B(x-.418,.167,2.168,x+.416,.213,2.334,burgundy);
      text('SHOPPERS',x,.149,2.247,.672,.079,snow);
      text(x<l+1?'RECEIVING':'POST OFFICE',x,.164,2.044,.677,.087,snow);
      text(x<l+1?'PLEASE RING':'RECEIVING',x,.164,1.91,.613,.052,paper);
    }
    B(l,.015,.122,r,.463,.239,under);
    B(9.997,-.009,.084,10.283,.749,4.393,smoke);
    frame(10.277,11.497,.074,.257,3.473,.074,.134,slate);
    B(10.321,.119,.209,11.464,.569,3.366,headerMetal);
    B(11.181,.04,1.238,11.382,.137,1.316,alloy);
    B(11.203,.055,1.448,11.337,.136,1.596,slate);
    B(11.491,-.016,.079,11.842,.946,4.543,silver);
    // Residue of the former west display. The three current windows
    // are frosted and the central blank bay is separately branded.
    B(11.873,-.181,.142,18.767,.079,3.674,slate);
    frame(11.894,18.739,-.224,.236,3.688,.072,.142,ink);
    B(11.969,-.21,2.792,18.687,-.166,3.602,lightAlloy);
    drugName(12.131,18.474,-.211,3.194,.293);
    for(let j=0;j<4;j++){
      const a=div(j,4,11.98,18.665),b=div(j+1,4,11.98,18.665);
      B(a+.017,-.208,.296,b-.016,-.145,2.721,frosted);
      B(a+.021,-.217,1.401,b-.016,-.198,1.418,headerMetal);
    }
    B(18.764,.017,.113,24.153,.621,.272,slate);
    curtain(18.773,24.159,.083,.26,3.647,3,[2.833],aqua);
    B(18.766,.254,.214,24.176,.346,3.615,frosted);
    parkBlade(6.066,-.007,3.373,.814);
  });
}
export function pharmacyShop(){
  retailRoom();shopFront();principal();upperEntrance();receiving();
}
