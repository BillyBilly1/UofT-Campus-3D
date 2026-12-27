// 442–444. Upper balconies are within the building line, unlike the
// narrow steel decks of the Victorian shops. Photos and limits in
// docs/bloor-slanted.md. Positive y runs north into the block.
import {B,v,quad,rod,tri,panel,glazing,zinc,ash,lead,cream,oak,brass} from '../bloor/detail.js';
import {colour,disc,bar,loop} from './shop-millwork.js';
const dark=colour(0x302e32,.0215),grey=colour(0x514e52,.0215),
  still=colour(0x222327,.33),steel=colour(0x343339,.4),stone=colour(0x928e87,.0214),
  wall=colour(0x635851,.37913),linen=colour(0xb1a48f,.32),pearl=colour(0xccc5bc,.35);
function flats(a,b,s,t,d,bay,upper){
  // Clear room depth behind the sliding doors; rails in front of doors.
  panel(a,b,d+2.411,s,t,wall);
  B(a,d+.023,s-.056,b,d+2.476,s+.008,oak);
  B(a,d+.017,t,b,d+2.495,t+.052,cream);
  for(const x of [a,b-.047])B(x,d,s,x+.047,d+2.414,t,grey);
  const widths=bay===0?[0,.206,.27,.49,.745,1]:[0,.143,.327,.483,.688,.842,1];
  for(let i=0;i+1<widths.length;i++){
    const l=a+(b-a)*widths[i],r=a+(b-a)*widths[i+1];
    if((!i&&bay===0)||(!upper&&i===1&&bay===0)){
      B(l,d-.016,s,r,d+.265,t,bay?dark:grey);continue;
    }
    const y=d+i%2*.052;
    panel(l,r,y,s,t,glazing(-7));
    for(const x of [l,r-.043])B(x,y-.074,s,x+.043,y+.037,t,i%2?steel:zinc);
    if(upper&&i===2){
      B(r-.129,d-.121,s+.926,r-.091,d-.031,s+1.157,brass);
      B(l+.11,d+.32,s+.031,r-.127,d+.686,s+.461,lead);
    }else if(!upper||i>=3){
      const lo=s+(upper?.451:.097)+((i*3+bay)%4)*.215;
      panel(l+.026,r-.031,y+.102,lo,t-.029,i%2?linen:pearl);
      B(l+.029,y+.079,lo-.024,r-.026,y+.122,lo+.013,zinc);
      for(const x of [l+.029,r-.038])B(x,y+.127,s,x+.009,y+.149,t,cream);
    }
  }
  for(const z of [s+.037,t-.063])B(a,d-.068,z,b,d+.134,z+.053,steel);
  B(a,d+.427,t-.076,b,d+.481,t-.038,lead);
}
export function slantedUpper(w,z,h){
  const mid=w*.493;
  for(const [a,b] of [[0,.342],[mid-.134,mid+.136],[w-.345,w]]){
    B(a,-.007,z,b,1.934,h,dark);
    for(let k=0;k<68;k++){
      const t=z+.031+k*.086;
      B(a+.004,-.016,t,b-.008,.023,t+.079,k%7?dark:grey);
    }
  }
  for(let bay=0;bay<2;bay++){
    const a=bay?mid+.136:.342,b=bay?w-.345:mid-.134;
    B(a,.002,z,b,1.948,4.253,dark);
    B(a,.003,6.474,b,1.904,6.773,steel);
    B(a,.004,h-.479,b,1.919,h,dark);
    for(const u of [4.254,6.756]){
      B(a,-.103,u-.073,b,1.917,u+.009,lead);
      B(a,-.107,u-.044,b,.136,u+.012,steel);
      B(a,.069,u+.01,b,1.674,u+.032,stone);
    }
    flats(a,b,4.284,6.474,1.225,bay,false);
    flats(a,b,6.796,h-.479,1.483,bay,true);
    // Only the top storey carries a close-set black balustrade.
    for(const t of [6.84,7.79])B(a,.012,t,b,.072,t+.044,still);
    for(let i=0;i<=42;i++){
      const x=a+.039+(b-a-.078)*i/42;
      B(x-.012,.024,6.775,x+.012,.054,7.804,steel);
      if(i%7===0){
        B(x-.024,.007,6.787,x+.024,.065,7.856,still);
        B(x-.041,-.004,6.768,x+.041,.118,6.806,still);
      }
    }
    for(const x of [a+.261,b-.272]){
      rod(v(x,-.143,6.916),v(x,.781,6.422),.026,steel,6);
      B(x-.045,-.147,6.856,x+.045,.031,6.931,steel);
    }
    if(bay)for(let j=0;j<3;j++){
      const width=(b-a)/3;
      const pt=k=>v(a+width*(j+k/10),.404,6.397-.322*Math.sin(k*.314159));
      for(let i=0;i<10;i++){
        rod(pt(i),pt(i+1),.008,lead,4);
        const c=pt(i+.45);
        bar(c.x,.404,c.z-.057,.058,.011,still,5);
        disc(c.x,.387,c.z-.062,.019,cream,7);
      }
    }
  }
  B(.002,-.046,h-.034,w-.002,.227,h+.028,zinc);
  B(.003,-.067,h+.016,w-.002,.219,h+.046,lead);
}
// Original abstract painted-brick treatment. Colour fields, the dark
// vertical opening and the yellow foreground are laid out from the old
// east view. No photograph or traced artwork is used as a wall plane.
const palette=[0xf3ad5e,0xcd635e,0xbc4675,0x8e427c,0x454a93,0x335ca1,0x37438d,0x383474,0x272b65]
  .map(c=>colour(c,.0215));
function paintedStrip(a,b,h,n){
  B(a,.003,.122,b,.235,h,dark);
  const count=Math.ceil((b-a)/.413),scale=(b-a)/count;
  for(let j=0;j<62;j++){
    const s=.153+(h-.223)*j/62,t=s+(h-.223)/62;
    for(let i=0;i<count+j%2;i++){
      const l=Math.max(a,a+(i-j%2*.5)*scale),r=Math.min(b,a+(i+1-j%2*.5)*scale);
      const wave=.41*Math.sin(l*1.064+s*.71)+.594*Math.sin(l*.52-s*1.03);
      const k=Math.min(8,Math.max(0,Math.floor(.95*s+wave-.876+n*.205)));
      B(l+.002,-.015-(i%4)*.0007,s+.003,r-.002,.009,t-.003,palette[k]);
    }
  }
}
function cut(a,b,h){
  let z=.142;
  for(const [s,t]of [[3.831,5.442],[7.036,8.988]]){
    if(a>12&&z<1)parkDoor(a,b,s);
    else B(a,-.017,z,b,.211,s,dark);
    B(a-.042,-.127,s-.085,b+.045,.264,s+.014,lead);
    panel(a,b,.191,s,t,glazing(-7));panel(a,b,1.611,s,t,wall);
    for(const x of [a,(a+b)*.5,b-.035])B(x,-.004,s,x+.035,.229,t,steel);
    for(const x of [a,b-.036])B(x,.129,s,x+.036,1.624,t,dark);
    B(a,.196,s-.068,b,1.621,s,dark);
    B(a,.187,t,b,1.624,t+.044,grey);
    panel(a+.04,b-.033,.322,s+.147,t-.054,linen);
    z=t;
  }
  B(a,-.006,z,b,.191,h,dark);
}
export function slantedEast(d,h){
  paintedStrip(0,7.441,h,0);
  paintedStrip(9.584,13.047,h,1);
  paintedStrip(14.351,d,h,2);
  for(const [a,b]of [[7.441,7.932],[9.106,9.584]])B(a,-.022,.115,b,.241,h,dark);
  cut(7.932,9.106,h);cut(13.047,14.351,h);
  B(0,-.044,h-.066,d,.219,h+.039,steel);
  // Original geometric interpretation of the skyline and pollinators.
  // Colour and extent checked against the 2022 photo in bloor-howland-park.md.
  const sun=colour(0xf6ba49,.0215),plum=colour(0x5c264f,.0215),night=colour(0x211f3a,.0215);
  for(let i=0;i<127;i++){
    const x=.145+(i*2.9471)%7.19,s=2.769+Math.sin(i*6.719)*1.331+3.827*(i%7)/7;
    disc(x,-.026,s,.009+.005*(i%5),i%4?pearl:sun,5);
  }
  for(let i=0;i<28;i++){
    const x=.113+i*.261,s=.747+.494*Math.cos(i*3.376);
    panel(x,x+.271,-.029-i*.00013,.134,s,night);
    for(let j=0;j<5;j++){
      const px=x+.069*j;
      tri(v(px,-.039,s-.114),v(px+.067*Math.sin(i+j*5),-.042,s+.065+((i*3+j)%4)*.093),v(px+.078,-.041,s-.12),plum);
    }
  }
  parkColour(sun,plum,night);
}

function parkDoor(a,b,h){
  // Eastern service door under the second upper sash. Only its upper part
  // appears in the BIA image. Keep this an opaque, closed service door.
  const mid=(a+b)/2;
  B(a,-.018,.126,a+.091,.289,2.746,dark);
  B(b-.099,-.017,.126,b,.287,2.746,dark);
  B(a,-.022,2.716,b,.242,h,dark);
  B(a,.184,.181,b,.321,2.745,steel);
  B(a+.131,.166,.246,b-.143,.217,2.634,nightDoor);
  B(a-.012,-.044,.137,b+.012,.195,.231,lead);
  B(a+.167,.146,.286,b-.16,.168,.483,zinc);
  for(const z of [.599,1.43,2.208])B(b-.132,.113,z,b-.073,.19,z+.102,steel);
  bar(a+.264,.088,1.123,.281,.019,zinc,7);
  for(const z of [1.158,1.362])rod(v(a+.264,.086,z),v(a+.264,.177,z),.018,zinc,6);
  // Coloured paper fragments on the rear of the opening. No invented copy.
  for(let i=0;i<26;i++){
    const u=a+.217+(i*.218)%.721,z=.818+(i*.367)%1.572;
    panel(u,u+.076+.026*(i%3),.143-i*.0008,z,z+.109,palette[i%9]);
  }
  B(mid-.248,-.217,2.628,mid+.229,.097,2.748,zinc);
  B(mid-.194,-.222,2.607,mid+.181,-.007,2.675,pearl);
  rod(v(b-.191,-.073,2.762),v(b-.192,-.071,3.336),.026,zinc,7);
  rod(v(b-.192,-.071,3.336),v(b+.594,-.072,3.335),.027,zinc,7);
  B(b+.512,-.108,2.433,b+1.017,-.022,3.212,pearl);
  for(let i=0;i<5;i++)panel(b+.558,b+.947-(i%2)*.087,-.113,3.092-.124*i,3.111-.124*i,i<2?palette[1]:steel);
  // Window AC and bracket on the other return. Keep two panes visible.
  B(8.007,-.293,3.866,8.638,.287,4.217,ash);
  for(let k=0;k<11;k++)B(8.039,-.306,3.893+k*.027,8.609,-.279,3.901+k*.027,zinc);
  for(const u of [8.102,8.537])rod(v(u,-.034,3.564),v(u,-.236,3.868),.016,lead,6);
}
const nightDoor=colour(0x25212c,.38);

function parkColour(gold,plum,night){
  const rust=colour(0xb45132),lime=colour(0xacc547),pine=colour(0x477547);
  const peach=colour(0xe59875),violet=colour(0xd06492),dew=colour(0xffe7a5);
  // All motifs have independent planar geometry. Use broad silhouettes
  // and a new geometric bee, without sampling the wall photograph.
  const petal=(x,y,z,a,len,w,m)=>{
    const q=(u,h)=>v(x+u*Math.cos(a)-h*Math.sin(a),y,z+u*Math.sin(a)+h*Math.cos(a));
    quad(q(0,0),q(len*.6,-w),q(len,0),q(len*.47,w),m);
  };
  // A break in the skyline and the narrow tower towards Bloor.
  panel(3.79,3.854,-.067,.213,2.831,night);
  tri(v(3.744,-.064,1.136),v(3.898,-.064,1.136),v(3.828,-.064,3.392),night);
  disc(3.82,-.074,2.214,.158,night,15,.477);
  panel(3.709,3.941,-.078,2.183,2.191,gold);
  for(let k=0;k<7;k++){
    const x=4.46+k*.41,z=1.156+.625*Math.sin(k*2.618)**2;
    panel(x,x+.281,-.051-k*.001,.15,z,night);
    panel(x+.064,x+.193,-.053-k*.001,z-.015,z+.093,night);
  }
  for(const [j,[x,z,r]] of [[.581,2.023,.469],[1.217,.654,.428],[1.723,2.384,.51],
     [2.703,1.67,.543],[6.889,.794,.411],[9.414,2.559,.341],[10.089,.718,.37],
     [11.605,1.912,.619],[12.593,.688,.369],[15.04,1.227,.472]].entries()){
    const a=x-.373+.196*(j%3);
    const y=-.083-j*.0027;
    quad(v(a,y,.206),v(a+.041,y,.206),v(x+.027,y,z),v(x-.023,y,z),gold);
    for(let k=0;k<14;k++){
      const theta=k*Math.PI/7;
      petal(x,y-.002-k*.00036,z,theta+.12*j,r*(.91+.124*Math.cos(j+k)),r*.17,k%3?gold:dew);
    }
    disc(x,y-.009,z,r*.244,rust,13,.84);
    disc(x,y-.011,z+.031,r*.139,peach,10,.75);
  }
  // Deep pink bloom at the north return.
  for(let k=0;k<17;k++){
    const theta=k*Math.PI*2/17;
    petal(18.38,-.041-k*.001,2.182,theta,1.916+.234*Math.cos(k*3),.619,k%2?plum:violet);
  }
  disc(18.38,-.059,2.182,.346,rust,18);
  for(let j=0;j<6;j++)petal(18.38,-.061-j*.001,2.182,1.571+(j-3)*.17,.853,.058,peach);
  // Transparent-looking gaps between overlapping gold and green scales.
  for(let k=0;k<8;k++){
    const x=16.302+.403*k,s=6.959-.207*k;
    const r=.637+.449*Math.sin((k+.23)*.413);
    disc(x,-.071+.0011*k,s,r,k%2?gold:rust,19,1.293);
    for(let q=0;q<6;q++){
      petal(x,-.08+k*.001-q*.00013,s,4.37+.183*q,r*1.26,.107,(k+q)%3?peach:lime);
    }
  }
  disc(16.139,-.091,6.877,1.043,pine,22,1.147);
  disc(15.997,-.094,6.803,.794,lime,19,1.029);
  disc(15.793,-.096,6.647,.419,night,24,1.241);
  loop(15.788,-.097,6.642,.452,.043,gold,22,1.216);
  disc(15.644,-.099,6.817,.127,dew,9);
  for(let j=0;j<5;j++){
    petal(16.821,-.098-j*.001,7.643,.239+j*.117,3.475-j*.348,.337,j%2?peach:rust);
    petal(16.932,-.105-j*.001,7.714,.256+j*.117,3.236-j*.341,.028,gold);
  }
  for(let i=0;i<99;i++){
    const a=.267*i,r=.0189*i;
    disc(3.781+Math.cos(a)*r,-.049,7.436+Math.sin(a)*r*.591,.013+.005*(i%3),i%3?pearl:gold,6);
  }
}
