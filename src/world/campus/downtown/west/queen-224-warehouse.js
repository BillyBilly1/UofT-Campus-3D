// 232, west side toward the planted walk. #184 275.9–286.2.
// The New Tribe stair starts in the east-hand recess. The long logs
// over the patio are well below the three-leaf upstairs window.
import {B,M,v,X,Y,Z,pi,tau,div,place,rod,rodZ,beam,tube,frame,panel,
  lead,zinc,alloy,onyx,black,clear,brass,cedar,pine,walnut,ash,ice,snow,ivory,
  highGlass,quad,tri,fittedDoor,rainpipe,text} from './craft.js';
import {sideGlazing,paleLight,glassLight,ink,smoked} from './queen-joinery.js';
import {inscription} from './letter.js';
const brown=new M(0x704f43,.0218),oak=new M(0x957059,.0218),cedarEnd=new M(0xa88266,.0218),
  graphite=new M(0x363336,.0218),grout=new M(0x241e22,.0213),brick=new M(0x773c31,.0215),
  cold=new M(0x54392f,.0215),metal=new M(0x2f2e30,.383),porch=new M(0x443735,.0213),
  beamPost=new M(0x4d362b,.0218),leaf=new M(0x4b6e35,.0217),olive=new M(0x757946,.0217),
  marquee=new M(0x751c1b,.384),lamp=new M(0xffdb93,1.655),warm=new M(0xff932e,1.514),
  cloudy=new M(0x53616e,-7.47),copper=new M(0xc27849,.482),umber=new M(0x856759,.0212);
function slats(a,b,y,z,h,s,n,m,vertical=false){
  B(a,y+.041,z,b,y+.141,h,grout);
  for(let i=0;i<n;i++){
    const l=div(i,n,vertical?a:z,vertical?b:h),r=div(i+1,n,vertical?a:z,vertical?b:h);
    if(vertical)B(l+s,y,z,r-s,y+.046,h,m);
    else B(a,y,l+s,b,y+.043,r-s,m);
  }
}
function fence(a,b,y,top,n,green){
  for(let j=0;j<=n;j++){
    const x=div(j,n,a,b);
    B(x-.047,y-.004,.24,x+.048,y+.107,top,beamPost);
    if(green&&j>0&&j<n){
      B(x-.31,y-.101,top,x+.32,y+.223,top+.143,ink);
      B(x-.335,y-.131,top+.136,x+.342,y+.247,top+.198,onyx);
      for(let k=0;k<15;k++){
        const u=x+.293*Math.sin(12.94*k+j),at=v(u,y+.052,top+.195);
        const p=at.add(v(.032*Math.sin(k),.059*Math.cos(k*2.038),.078+.067*Math.cos(k*4.2)));
        rod(at,p,.046,olive,5,.021);
        for(let l=0;l<4;l++){
          const a=l*pi/2+k*.614,q=p.add(v(.092*Math.cos(a),.094*Math.sin(a),.081));
          rod(p,q,.029,l%2?leaf:olive,5,.005);
        }
      }
    }
  }
  const p=(top-.353)/10;
  for(let j=0;j<10;j++)B(a,y-.047,.34+j*p,b,y+.009,.347+j*p+p*.68,j%3?oak:cedarEnd);
  B(a-.039,y-.063,top-.043,b+.03,y+.141,top,cedarEnd);
}
function deck(){
  B(-2.199,-.993,.103,-.003,13.917,.324,beamPost);
  for(let i=0;i<86;i++){
    const y=div(i,86,-.993,13.917);
    B(-2.198,y,.322,.011,y+.168,.343,walnut);
  }
  fence(-2.13,.029,-.913,1.494,2,false);
  place(v(-2.127,0),Y.scale(-1),()=>fence(-13.814,.931,-.009,1.501,8,true));
  place(v(0,13.848),X.scale(-1),()=>fence(.014,2.117,-.014,1.487,2,false));
  for(const y of [-.946,3.661,8.884,13.844]){
    B(-2.197,y-.059,.295,-2.067,y+.066,3.447,beamPost);
    B(-2.196,y-.061,3.316,.097,y+.063,3.446,brown);
    beam(v(-2.126,y,2.864),v(-1.624,y,3.392),.061,.073,beamPost,Y);
  }
  B(-2.212,-1.033,3.235,-2.062,13.919,3.484,brown);
  for(let j=0;j<6;j++){
    const y=.351+j*2.342;
    B(-1.651,y-.504,1.013,-.788,y+.497,1.086,oak);
    rodZ(-1.223,y,.331,1.015,.065,metal,8);
    rodZ(-1.223,y,.337,.376,.277,lead,11);
    for(let sign of [-1,1]){
      const t=y+.757*sign;
      rodZ(-1.272,t,.341,.808,.026,black,8);
      rodZ(-1.272,t,.335,.379,.172,lead,8);
      rodZ(-1.272,t,.796,.856,.201,walnut,11);
    }
  }
  // Festoon with soft catenary below the upper trim.
  const p=k=>v(-.139,-1.01+k*.601,3.938-.236*Math.abs(Math.sin(k*.492)));
  for(let i=0;i<24;i++){
    rod(p(i),p(i+1),.009,black,5);
    const a=p(i);
    rod(a,a.sub(Z.scale(.074)),.021,black,6);
    rod(a.sub(Z.scale(.067)),a.sub(Z.scale(.133)),.026,lamp,7,.038);
    rod(a.sub(Z.scale(.131)),a.sub(Z.scale(.16)),.037,warm,7,.012);
    if(i%6===0)rod(a,v(.075,a.y,4.01),.017,metal,6);
  }
  rod(p(24),v(.038,p(24).y,3.982),.015,metal,6);
}
const dotMap={
  W:['10001','10001','10101','10101','01010'],A:['01110','10001','11111','10001','10001'],
  R:['11110','10001','11110','10100','10010'],E:['11111','10000','11110','10000','11111'],
  H:['10001','10001','11111','10001','10001'],O:['01110','10001','10001','10001','01110'],
  U:['10001','10001','10001','10001','01110'],S:['01111','10000','01110','00001','11110']
};
function electric(){
  B(.682,-.169,3.409,6.229,.064,3.47,stem);
  B(.614,-.186,3.436,6.268,-.137,3.497,metal);
  for(let [i,char]of Array.from('WAREHOUSE').entries()){
    const x=1+i*.611;
    for(let j=0;j<4;j++)text(char,x,-.09-j*.027,3.785,.489,.553,j===3?marquee:metal);
    for(let [j,row]of dotMap[char].entries())for(let [k,c]of Array.from(row).entries())if(+c){
      const u=x+(k-2)*.097,z=4.003-j*.107;
      rod(v(u,-.15,z),v(u,-.197,z),.036,marquee,10);
      rod(v(u,-.188,z),v(u,-.211,z),.028,copper,9);
      rod(v(u,-.203,z),v(u,-.229,z),.024,(i+j+k)%9?lamp:warm,7,.013);
    }
  }
  // Projecting two-sided disc at the west corner.
  for(let k of [3.139,3.536])B(.122,-.478,k-.041,.208,.071,k+.048,black);
  rod(v(.082,-.563,3.451),v(.248,-.563,3.451),.309,metal,26);
  B(.058,-.92,2.958,.278,-.203,3.17,ink);
  for(const k of [-1,1])place(v(.166+.083*k,-.563),Y.scale(k),()=>{
    rod(v(0,0,3.451),v(0,-.013,3.451),.29,ink,26);
    B(-.336,-.038,2.971,.338,-.019,3.156,snow);
    text('EAT',-.214,-.042,3.06,.173,.112,ink);
    text('DRINK',.134,-.042,3.06,.334,.111,ink);
    const bolt=[[-.079,3.129],[-.121,3.052],[-.092,3.052],[-.119,2.991],[-.048,3.071],[-.081,3.071],[-.046,3.129]];
    const v0=i=>v(bolt[i][0],-.047,bolt[i][1]);
    for(const [a,b,c] of [[0,1,2],[2,3,4],[2,4,5],[0,2,5],[0,5,6]])tri(v0(a),v0(b),v0(c),ink);
    for(const d of [-1,1]){
      beam(v(-.034*d,-.026,3.34),v(.183*d,-.026,3.483),.046,.048,snow,Y);
      B(.019*d-.009,-.059,3.429,.019*d+.009,-.016,3.621,ivory);
      B(.134*d-.024,-.051,3.422,.134*d+.026,-.03,3.523,ivory);
    }
    B(-.051,-.037,3.377,.057,-.018,3.471,ice);
  });
}
const stem=new M(0x433838,.343);
function stairPorch(){
  B(5.973,1.151,.158,8.928,1.776,3.283,graphite);
  B(6.098,-.03,.236,8.351,.702,.244,ink);
  for(let j=0;j<26;j++)B(6.114,.003+j*.026,.242,8.323,.014+j*.026,.247,graphite);
  B(5.958,.026,.176,6.059,1.239,3.173,graphite);
  B(8.407,.027,.186,8.948,1.237,3.238,coal);
  B(5.992,.023,2.925,8.778,1.328,3.173,ink);
  B(6.017,.994,.194,7.183,1.207,2.749,black);
  fittedDoor(6.014,7.198,1.021,.237,2.769,onyx,cloudy,false);
  B(7.221,.892,.229,8.149,1.252,2.688,ink);
  B(7.277,.879,.263,8.067,.979,2.638,smoked);
  for(const [i,char]of Array.from('TATTOO').entries())text(char,7.341,.799,1.995-i*.268,.217,.203,umber);
  const x=7.872,z=2.235;
  for(const r of [.497,.466,.327,.303])tube(Array.from({length:37},(_,i)=>v(x+r*Math.cos(tau*i/36),.819,z+r*Math.sin(tau*i/36))),.012,r>.4?metal:umber,6);
  for(let j=0;j<4;j++){
    const u=x+.29*Math.cos(j*pi/2),h=z+.29*Math.sin(j*pi/2);
    rod(v(u,.807,h),v(u,.974,h),.019,metal,7);
  }
  // The arc and crosspiece are legible at 286.2. The middle of the
  // badge falls in shadow. Leave the backing open behind its ribs.
  for(const s of [-1,1]){
    tube([[.021,.279],[.098,.214],[.133,.081],[.084,.027],[.081,-.091],[.171,-.211]]
      .map(([u,k])=>v(x+u*s,.801,z+k)),.024,metal,6);
    rod(v(x+s*.034,.801,z+.21),v(x+s*.062,.802,z-.222),.012,umber,6);
    B(x+s*.144-.011,.807,z+.081,x+s*.144+.011,.841,z+.217,umber);
  }
  B(x-.214,.781,z+.065,x+.214,.817,z+.096,metal);
  const words='NEW TRIBE BODY PIERCING';
  for(let [i,s]of Array.from(words).entries()){
    if(s===' ')continue;
    const a=div(i,words.length-1,-1.45,3.09);
    inscription(s,v(x+.393*Math.sin(a),.804,z+.395*Math.cos(a)),
      v(Math.cos(a),0,-Math.sin(a)),v(Math.sin(a),0,Math.cos(a)),.088,.096,umber);
  }
  for(const x of [6.469,7.864])rodZ(x,.53,2.911,2.937,.062,paleLight,9);
  B(7.113,-.105,3.374,8.519,.033,4.063,ink);
  frame(7.133,8.496,-.13,3.393,4.048,.011,.033,snow);
  text('TATTOO   PIERCING',7.813,-.132,3.813,1.187,.084,snow);
  text('WALK INS WELCOME',7.824,-.133,3.656,1.047,.077,ice);
}
const coal=new M(0x292525,.0215);
function front(){
  slats(.009,.431,.001,.086,3.08,.01,18,graphite);
  slats(1.646,2.228,-.002,.091,3.066,.009,18,graphite);
  slats(5.632,6.035,-.004,.097,3.062,.009,18,graphite);
  for(let [a,b,h]of [[.431,1.647,.659],[2.228,5.639,.613]]){
    slats(a,b,.006,.104,h,.009,3,graphite);
    sideGlazing(a,b,.149,h,3.069,onyx,a<1?1:3,2.367,cloudy);
    frame(a,b,.006,h-.031,3.067,.044,.172,black);
    B(a-.014,-.029,h-.047,b+.014,.181,h,metal);
  }
  for(let i=0;i<10;i++)B(2.245,-.018,.637+i*.076,5.611,.018,.682+i*.076,i===1||i===8?cedarEnd:oak);
  for(let x of [2.287,3.944,5.538])B(x-.022,-.05,.622,x+.023,.056,1.463,beamPost);
  B(2.229,-.051,1.391,5.626,.092,1.454,cedarEnd);
  B(.429,.033,3.038,6.024,.17,3.091,metal);
  slats(.005,8.955,-.038,3.067,4.531,.006,166,brown,true);
  B(-.021,-.079,4.489,8.963,.251,4.559,metal);
  B(.005,.044,3.11,8.937,6.179,4.827,grout);
  B(.006,.012,4.546,8.939,.331,4.759,brick);
  B(0,.003,4.727,.411,.376,8.118,brick);
  B(8.584,.005,4.737,8.938,.463,8.104,brick);
  B(.238,.003,7.316,8.655,.337,8.055,brick);
  sideGlazing(.373,8.595,.119,4.717,7.322,metal,5,0,cloudy);
  frame(.356,8.616,.023,4.688,7.361,.078,.089,black);
  B(.32,-.048,4.647,8.673,.277,4.738,stem);
  B(.511,.467,7.326,8.52,1.217,7.779,ink);
  B(1.378,2.763,4.18,8.727,6.631,7.843,porch);
  for(let i=0;i<4;i++){
    const a=1.161+2.031*i;
    B(a-.45,.77,4.359,a+.44,1.317,5.061,graphite);
    B(a-.418,.779,5.057,a+.486,1.298,5.098,brown);
  }
  stairPorch();electric();
}
function flank(){
  // The west wall faces the pedestrian link. Positive x runs south.
  B(-35.777,.123,.107,-21.514,.409,7.816,cold);
  B(-21.669,.008,3.947,-3.611,.366,8.049,brick);
  B(-3.639,.019,4.101,1.04,.313,4.817,brick);
  B(-3.741,.005,7.328,1.041,.364,8.019,brick);
  for(const [a,b]of [[-3.657,-3.162],[-2.204,-2.059],[-.686,-.566],[.633,1.039]])
    B(a,.011,4.793,b,.287,7.334,brick);
  for(const [a,b]of [[-3.172,-2.202],[-2.062,-.68],[-.586,.656]]){
    sideGlazing(a,b,.077,4.804,7.358,metal,1,0,cloudy);
    B(a-.057,-.064,4.724,b+.061,.214,4.803,stem);
    B(a-.041,-.025,7.312,b+.036,.158,7.396,brick);
  }
  for(const [j,x]of [-2.944,-2.429,-1.742,-1.096,-.273,.344].entries())text('TATTOO'[j],x,.016,6.221,.39,.478,marquee);
  slats(-21.647,1.043,-.019,3.058,4.507,.006,408,brown,true);
  B(-21.762,-.089,4.452,1.074,.314,4.558,metal);
  B(-14.182,-.24,4.027,.989,.126,4.447,black);
  B(-14.176,-.294,4.38,1.006,.136,4.478,alloy);
  for(const x of [-11.601,-6.701,-1.373])text('QUEEN STREET WEST',x,-.25,4.249,1.943,.127,whiteMetal);
  let l=-21.563;
  for(const [a,b,n]of [[-20.48,-16.612,3],[-15.835,-12.932,3],[-11.989,-8.771,3],[-8.271,-5.273,3],
    [-4.748,-1.866,2],[-1.179,.495,2]]){
    slats(l,a,.012,.084,3.133,.007,18,graphite);
    slats(a,b,.023,.103,.773,.008,4,graphite);
    sideGlazing(a,b,.172,.737,3.142,metal,n,2.347,cloudy);
    frame(a-.013,b+.012,.041,.693,3.118,.061,.164,black);
    B(a-.04,-.044,.68,b+.057,.341,.746,metal);
    l=b;
  }
  slats(l,1.041,.016,.112,3.147,.007,18,graphite);
  slats(-36.404,-21.534,.016,.095,3.161,.01,21,graphite);
  B(-36.402,.013,3.121,-21.548,.199,5.17,brick);
  B(-36.406,.012,4.913,-34.465,.225,7.887,cold);
  B(-36.391,-.079,.15,-21.669,.17,.421,cold);
  for(const [x,w]of [[-32.804,1.957],[-27.679,1.389],[-24.683,1.507]]){
    B(x,-.035,.14,x+w,.048,2.259,lead);
    B(x+.077,-.073,.211,x+w-.091,-.011,2.191,metal);
    B(x-.091,-.196,2.259,x+w+.103,.133,2.341,tin);
    for(let i=0;i<6;i++)B(x+.14,-.099,.393+i*.094,x+w-.207,-.062,.442+i*.094,lead);
  }
  rainpipe(-30.502,-.091,.351,7.952,.049,zinc);
  for(let j=0;j<4;j++){
    const x=-22.943-j*3.914;
    B(x-.273,-.072,3.57,x+.275,.011,3.898,iron);
    B(x-.22,-.081,3.631,x+.24,-.026,3.785,ash);
  }
}
const whiteMetal=new M(0xe5e3de,.392),tin=new M(0x80797b,.411),iron=new M(0x29282a,.421);
export function warehouse(){
  place(v(0,-1.042),X,front);
  place(v(0,0),Y.scale(-1),flank);
  deck();
  B(.143,21.524,.105,8.939,36.407,7.891,cold);
  B(3.387,5.017,.169,8.946,21.787,7.872,ink);
  B(.096,1.833,3.381,3.514,21.565,4.61,porch);
  B(.211,2.574,4.575,3.476,21.558,7.805,cold);
  B(.137,-.862,.057,6.107,21.651,.34,porch);
  B(5.417,.917,.222,6.119,5.077,3.153,ink);
  for(let j=0;j<8;j++){
    const y=.298+j*2.531;
    B(1.673,y-.542,.341,2.099,y+.523,1.13,ink);
    B(1.611,y-.618,1.126,2.262,y+.584,1.191,walnut);
    rodZ(1.935,y,2.149,3.448,.011,black,5);
    rodZ(1.935,y,2.013,2.18,.189,metal,10,.043);
    rodZ(1.935,y,1.991,2.026,.145,warm,8);
  }
  place(v(8.95,36.405),X.scale(-1),()=>{
    B(.032,-.051,.146,8.915,.12,.36,porch);
    B(.036,-.052,3.196,8.954,.147,3.321,beamPost);
    frame(1.324,3.731,-.114,.118,2.624,.084,.162,metal);
    for(const [a,b]of [[1.389,2.508],[2.527,3.664]]){
      B(a,-.064,.195,b,.003,2.594,graphite);
      B(a+.179,-.085,.961,a+.267,-.049,1.131,lead);
    }
    B(1.15,-.388,2.618,3.895,.167,2.759,metal);
    for(const x of [2.317,6.237]){
      B(x-.821,-.085,4.398,x+.824,.003,6.031,ink);
      panel(x-.73,x+.737,-.091,4.508,5.943,cloudy);
      frame(x-.834,x+.841,-.13,4.351,6.108,.091,.211,metal);
      B(x-.038,-.146,4.431,x+.04,.129,6.055,metal);
      B(x-.88,-.16,4.299,x+.899,.189,4.402,cold);
    }
    B(5.25,-.091,1.843,7.143,.211,2.867,ink);
    for(let j=0;j<9;j++)B(5.282,-.124,1.944+j*.099,7.093,-.068,1.972+j*.099,lead);
    rainpipe(4.384,-.081,.273,7.883,.061,lead);
  });
}
