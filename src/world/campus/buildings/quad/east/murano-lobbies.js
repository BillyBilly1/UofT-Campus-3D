// 37 Grosvenor and 38 Grenville: the doors line up with the
// residential cores, not the two ends of the wedge-shaped west shop.
// Their projecting canopies and the low planting strips use the same
// coordinates as simulation/campus/quad-east.
import { B,M,v,X,Y,Z,quad,face,rod,panel,span,plate,rect,group,emitter,ash,lead,iron,zinc,cream } from '../../axis-north/fabric.js';
import { label,ivory } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { mounted } from './grenville-letters.js';
import { planter,cashier } from './bay-interiors.js';
import { lobbyDoors,doorway37,doorway38,canopy37,canopy38,northPiers,southPiers,lowBeds,entranceCanes } from './murano-site.js';
import { pier,glassArt,glassLine,pearl,stone,steel,silver,shadow,dark,lit,glass,white,black,chalk } from './murano-skin.js';
const porcelain=new M(0xb8afa0,.0216),mat=new M(0x444646,.0212),tread=new M(0x847d6d,.0216);
const coffee=new M(0x513b2b,.0218),timber=new M(0x99724c,.0218),concealed=new M(0xffd68e,1.34);
const linen=new M(0xb9ae98,.0212),pillow=new M(0xe6d8bd,.0212),wire=new M(0x67665d,.439);
const bronze=new M(0x98815d,.437),soil=new M(0x54463a,.0217),leaf=new M(0x526642,.416);
const smallLeaf=new M(0x7b9246,.412),russet=new M(0x964c3c,.417),bough=new M(0x405a40,.419);
const coral=new M(0xb87641,.414),buff=new M(0xd8ad7b,.418),oak=new M(0x8a5c37,.0218);
const burgundy=new M(0x762f32,.457),welt=new M(0x504039,.412),hide=new M(0x352e29,.415);
function oxbloodPot(fine){
  rod(v(0,0,0),v(0,0,.197),.092,burgundy,9,.136);
  rod(v(0,0,.192),v(0,0,.214),.142,burgundy,10);
  rod(v(0,0,.214),v(0,0,.223),.119,soil,8);
  if(!fine){
    rod(v(0,0,.248),v(0,0,.442),.239,leaf,7,.122);
    return;
  }
  for(const [x,y,z] of [[-.312,.022,.451],[.304,.129,.423],[.214,-.143,.396],
    [.036,-.262,.46],[-.167,-.16,.432],[-.169,.192,.367],[.012,.21,.62],[-.038,-.179,.656]]){
    const q=v(.52*x,.49*y,z),k=v(x,y,z-.111);
    rod(v(0,0,.181),q,.008,leaf,5);
    const a=v(.51*x-y*.278,.513*y+x*.274,z-.084),b=v(.51*x+y*.287,.51*y-x*.271,z-.077);
    quad(v(.169*x,.146*y,z-.051),a,k,q,leaf);
    quad(q,k,b,v(.169*x,.146*y,z-.051),smallLeaf);
  }
}
function loungeChair(x,d){
  for(const u of [x-.356,x+.353]){
    for(const y of [d-.3,d+.281])B(u-.017,y,.206,u+.016,y+.037,.868,wire);
    B(u-.024,d-.334,.864,u+.026,d+.332,.908,welt);
    B(u-.022,d-.296,.241,u+.019,d+.34,.277,silver);
  }
  B(x-.337,d-.308,.446,x+.325,d+.323,.605,hide);
  B(x-.326,d+.227,.57,x+.329,d+.351,1.119,hide);
  B(x-.278,d+.171,.703,x+.29,d+.242,1.075,welt);
}
function lobbyArtifact(fine){
  rod(v(0,0,0),v(0,0,.108),.104,bronze,7,.156);
  rod(v(0,0,.107),v(0,0,.418),.152,porcelain,8,.055);
  if(fine){
    rod(v(0,0,.411),v(0,0,.457),.061,bronze,7,.092);
    rod(v(0,0,.453),v(0,0,.461),.063,coffee,7);
  }
}
function display(fit,u,y){
  // Lit oak shelves along the long wall visible through both lobbies.
  B(u,y,.212,u+6.477,y+.236,4.624,coffee);
  for(let j=0;j<=6;j++){
    const x=u+j*1.078;
    B(x-.041,y-.436,.227,x+.043,y+.043,4.611,oak);
  }
  for(let j=0;j<6;j++){
    const z=.511+j*.667;
    B(u,y-.435,z,u+6.473,y+.017,z+.07,timber);
    B(u,y-.407,z-.017,u+6.439,y-.369,z+.003,concealed);
  }
  for(const [x,z,scale]of [[.533,4,.86],[1.436,1,1.014],[2.631,3,.89],[3.72,2,1.165],
    [4.816,1,.887],[5.978,4,.871],[1.691,4,.748],[4.522,3,.956],[5.591,1,.773],[.623,2,1.138]])
    fit(lobbyArtifact,u+x,y-.187,.584+z*.667,scale,scale,32);
  for(const [x,z]of [[.349,1],[1.313,2],[2.333,1],[3.431,4],[4.651,2],[5.731,3]]){
    for(const [j,m]of [cream,linen,timber,dark].entries()){
      const a=u+x+j*.108,h=.582+z*.667;
      B(a,y-.311,h,a+.102,y-.011,h+.321+j*.027,m);
      B(a+.017,y-.321,h+.127,a+.087,y-.303,h+.15,bronze);
    }
  }
}
function lobbyInside(fit,w,c,north){
  const left=north?0:3.31,right=north?w-3.249:w;
  B(.038,.091,.154,w,8.233,.217,porcelain);
  B(.008,.079,5.294,w,8.357,5.512,white);
  B(.03,8.114,.183,w,8.348,5.415,shadow);
  B(left+.038,.068,.22,left+.177,8.147,5.33,coffee);
  B(right-.151,.094,.192,right+.012,8.211,5.372,coffee);
  const side=north?w-3.199:.02;
  B(side+.051,3.171,.208,side+3.073,3.469,4.872,timber);
  B(side+.183,3.06,.327,side+2.939,3.199,2.891,black);
  for(let j=0;j<6;j++){
    const h=.393+j*.391;
    for(let k=0;k<6;k++){
      const a=side+.267+k*.431;
      B(a,3.026,h,a+.416,3.074,h+.363,steel);
      B(a+.291,2.981,h+.123,a+.353,3.038,h+.189,silver);
      B(a+.062,3.003,h+.239,a+.226,3.035,h+.278,pillow);
    }
  }
  B(side+.197,1.331,.343,side+1.64,1.81,.782,oak);
  B(side+.13,1.261,.714,side+1.687,1.906,.832,porcelain);
  B(side+.347,.497,4.217,side+2.669,.561,4.248,concealed);
  B(side+.213,2.798,3.119,side+2.992,3.22,3.306,oak);
  B(side+.271,2.833,3.074,side+2.897,2.978,3.127,lit);
  emitter(v(side+1.414,2.064,2.736),3.793,17,0xffdfb2,2);
  const u=north?.818:w-7.174;
  display(fit,u,4.972);
  B(c-2.156,7.856,.19,c+2.187,8.11,4.841,linen);
  for(const side of [-1,1]){
    const a=c+side*.774;
    B(a-.572,7.761,.156,a+.582,7.887,2.771,bronze);
    B(a-.512,7.738,.184,a+.514,7.802,2.634,steel);
    B(a-.034,7.711,.183,a+.041,7.773,2.661,shadow);
    B(a-.093,7.682,2.951,a+.096,7.783,3.084,lit);
  }
  const d=north?8.735:11.623;
  B(d-1.237,3.669,.213,d+1.347,4.632,1.122,timber);
  B(d-1.271,3.601,1.097,d+1.409,4.734,1.229,pillow);
  B(d-.891,3.633,.422,d+.877,3.678,.861,coffee);
  label('MURANO',d,3.611,.528,1.313,.178,concealed);
  cashier(d+.315,3.99,1.235);
  B(u+1.999,1.431,.307,u+4.528,2.275,.694,linen);
  B(u+1.943,2.147,.649,u+4.563,2.376,1.202,linen);
  for(const x of [u+1.917,u+4.421])B(x,1.49,.486,x+.162,2.312,.942,pillow);
  for(const x of [u+2.424,u+3.607]){
    B(x-.401,2.006,.661,x+.325,2.162,.983,coffee);
    B(x-.373,1.989,.664,x+.031,2.149,1.078,pillow);
  }
  B(u+2.434,.504,.283,u+4.14,1.105,.556,dark);
  B(u+2.413,.482,.542,u+4.16,1.121,.61,timber);
  fit(oxbloodPot,u+3.154,.821,.616,1.064,1.016,31);
  const q=north?c-2.436:c+2.338;
  loungeChair(q,2.259);
  B(q-.512,1.039,.288,q+.478,1.739,.519,coffee);
  B(q-.563,1.005,.498,q+.534,1.774,.559,welt);
  fit(oxbloodPot,q+.057,1.277,.565,.936,.833,32);
  for(const x of [c-1.856,c+1.851]){
    B(x-.052,2.808,.215,x+.057,7.873,.229,dark);
    B(x-.042,2.809,.226,x-.008,7.874,.232,bronze);
    B(x-.031,3.231,5.237,x+.061,7.862,5.3,concealed);
  }
  for(const x of [c-1.718,c+1.728]){
    B(x-.034,7.73,.194,x+.044,7.836,3.454,oak);
    B(x-.027,7.714,.459,x+.033,7.78,3.37,concealed);
  }
  B(c-.179,7.692,1.181,c+.172,7.743,1.776,wire);
  for(const h of [1.322,1.541])rod(v(c,7.666,h),v(c,7.722,h),.039,lit,9);
  emitter(v(c,6.011,3.397),4.556,24,0xffcf95,2);
  for(const x of [u+2.311,u+4.126,c-.934,c+.916]){
    B(x-.137,.891,5.192,x+.138,1.189,5.318,pearl);
    B(x-.091,.919,5.176,x+.112,1.141,5.193,lit);
  }
  B(c-1.67,-.26,.215,c+1.711,2.779,.24,mat);
  for(let j=0;j<11;j++)B(c-1.651,-.19+.247*j,.24,c+1.675,-.169+.247*j,.248,steel);
  emitter(v(u+3.117,3.846,3.553),6.321,28,0xffc98e,2);
  emitter(v(c,1.412,3.647),6.881,39,0xffe9ba,2);
}
function vestibule(l,r,d){
  const c=(l+r)/2;
  B(l-.098,d-.061,.136,r+.085,.161,.223,tread);
  B(l-.061,d-.077,2.477,r+.082,.163,2.642,pearl);
  for(const x of [l,r]){
    B(x-.048,d-.087,.206,x+.052,.097,2.643,pearl);
    face(v(x,d,.217),Y.scale(-d),Z.scale(2.271),glass);
    B(x-.019,d,.393,x+.031,.133,.455,silver);
  }
  for(const y of [d,.941]){
    glassLine(l,r,2,.223,2.514,y,pearl);
    B(c-.01,y-.066,.218,c+.07,y+.204,2.507,pearl);
    for(const u of [c-.12,c+.142]){
      rod(v(u,y-.114,.947),v(u,y-.114,1.761),.023,steel,7);
      for(const z of [1.024,1.713])rod(v(u,y-.096,z),v(u,y-.012,z),.021,zinc,7);
    }
    B(l-.019,y-.061,.191,r+.021,y+.078,.326,steel);
  }
  for(const x of [l-.41,r+.396]){
    glassLine(x-.341,x+.349,1,.217,2.571,.017,pearl);
    B(x-.078,-.138,1.211,x+.078,-.034,1.376,steel);
    B(x-.038,-.16,1.277,x+.061,-.132,1.339,lit);
  }
}
function entrance(w,fit,north){
  const [l,r,d]=north?lobbyDoors.north:lobbyDoors.south,c=(l+r)/2;
  const piers=north?northPiers:southPiers;
  const joint=4.749;
  glassLine(0,l-.747,north?6:3,.208,joint,.026);
  glassLine(r+.747,w,north?3:6,.213,joint,.026);
  glassLine(l-.75,r+.751,3,2.571,joint,.025);
  B(0,-.046,2.555,l-.679,.119,2.634,pearl);
  B(r+.686,-.044,2.554,w,.118,2.636,pearl);
  glassArt(fit,0,w,north?'120415322450':'014320254140',north?'2-10110-1012':'20112-102-12',joint,11.656,-.071);
  B(0,-.061,11.61,w,.479,12.652,steel);
  B(0,-.118,11.593,w,.113,11.728,silver);
  B(0,-1.383,12.411,w,.562,12.703,pearl);
  for(const x of piers)pier(x,-.635,12.621,.702);
  // Clear-glass box projects between the central piers. The two
  // outer spotlights are flush with the lower skin of each canopy.
  vestibule(l,r,d);
  const h=north?3:3.6,reach=north?3.61:3.51;
  B(c-3.148,-reach,h-.436,c+3.146,.381,h,pearl);
  B(c-3.134,-reach+.031,h-.471,c+3.131,-.063,h-.412,steel);
  B(l-.152,d-.17,2.577,r+.154,.166,h-.218,steel);
  for(const x of [c-2.193,c-.648,c+.639,c+2.192]){
    B(x-.143,-reach+.761,h-.477,x+.129,-reach+1.071,h-.46,white);
    B(x-.112,-reach+.807,h-.488,x+.112,-reach+1.046,h-.473,lit);
  }
  for(const x of [c-1.573,c+1.569]){
    B(x-.012,-reach-.007,h-.442,x+.014,.109,h+.007,shadow);
    B(x-.009,-reach,h-.481,x+.016,.04,h-.438,shadow);
  }
  mounted(north?'37':'38',c+2.814,-reach-.076,h-.249,.567,.473,silver,.109,.433,.068,steel);
  const buzzer=north?c-1.332:c+1.319;
  B(buzzer-.084,-2.284,.159,buzzer+.096,-2.052,1.326,steel);
  B(buzzer-.118,-2.333,1.125,buzzer+.127,-2.121,1.494,pearl);
  B(buzzer-.073,-2.352,1.237,buzzer+.069,-2.317,1.417,dark);
  B(c-2.314,-1.329,.217,c-1.832,-.813,.921,stone);
  B(c-2.349,-1.362,.906,c-1.79,-.779,.998,shadow);
  B(c-2.266,-1.264,.993,c-1.878,-.868,1.011,iron);
  emitter(v(c,-reach+.92,h-.497),5.682,22,0xffecd0,2);
  lobbyInside(fit,w,c,north);
}
function yew(fine){
  rod(v(0,0,.011),v(0,0,1.462),.047,timber,6,.027);
  for(const [z,r]of [[.134,.447],[.463,.389],[.724,.323],[1.02,.249],[1.36,.13]]){
    rod(v(0,0,z),v(0,0,z+.628),r,bough,9,.041);
    if(!fine)continue;
    for(const [u,t]of [[.72,-.66],[-.79,-.59],[-.012,-1],[.993,.117],[-.953,.258],[.035,.995]]){
      const a=v(.091*u,.091*t,z+.319),b=v(u*r,t*r,z+.043),d=v(-t*.123,u*.123,.091);
      const e=b.add(v(.044*u,.041*t,.219));
      quad(a,b.add(d),e,b.sub(d),leaf);
      quad(a,b.sub(d),b.add(v(0,0,-.016)),b.add(d),bough);
    }
  }
}
function bedding(fine){
  rod(v(0,0,.017),v(0,0,.223),.137,leaf,6,.252);
  rod(v(0,0,.207),v(0,0,.369),.237,bough,6,.091);
  if(!fine)return;
  for(const [x,y,z]of [[-.317,-.127,.298],[.144,-.236,.367],[.213,.132,.248],[-.229,.218,.319],
    [.044,.208,.46],[-.083,-.269,.406],[.283,-.053,.331],[-.268,.029,.391]]){
    const p=v(-x*.215,-y*.223,.058),q=v(x*.814,y*.691,z-.117),r=v(x,y,z),w=v(-.321*y,.39*x,.021);
    quad(p,q.add(w),r,q.sub(w),smallLeaf);
    quad(q.add(w),q.add(v(0,0,-.037)),q.sub(w),r,leaf);
  }
}
function groundGarden(){
  for(const [x,y,u,t]of lowBeds){
      B(x,y,.141,u,t,.389,stone);
      B(x+.083,y+.073,.383,u-.091,t-.074,.419,soil);
      for(const r of [x,u-.133])B(r,y,.382,r+.126,t,.477,chalk);
  }
  elevation([1370,-306],[1393,-306],(w,fit)=>{
    for(const [x,y,u,t]of lowBeds){
      const n=Math.floor((u-x)/.493);
      const near=y< -260?y+.383:t-.367;
      const back=y< -260?t-.409:y+.393;
      for(let j=0;j<n;j++){
        const a=x+(u-x)*(j+.5)/n;
        fit(bedding,a-1370,306+near,.41,.97,.877,28);
        fit(bedding,a-1370,306+back,.41,.941,.86,28);
      }
      for(let j=0;j<n-1;j++)fit(bedding,x+(u-x)*(j+1)/n-1370,306+near+(y< -260?.295:-.291),.418,1,1.155,28);
    }
    // The tall evergreens frame the western corner of each court.
    for(const [x,y,w,h]of [[1372.346,-225.469,1.147,1.231],[1374.687,-225.929,1.137,1.061],
      [1382.831,-225.976,.781,.906],[1386.27,-225.537,.876,.918],[1390.571,-225.411,1.103,.913],
      [1373.072,-301.791,1.222,.947],[1375.332,-302.319,.744,.83],[1383.037,-302.03,1.124,1.311],
      [1385.322,-302.112,.782,1.091],[1391.114,-301.574,.937,.844]])
      fit(yew,x-1370,y+306,.422,w,h,41);
    for(const [x,y,z]of [[1372.842,-225.409,.417],[1373.973,-225.284,.417],[1372.895,-226.348,.419],
      [1374.193,-226.511,.416],[1382.397,-301.761,.419],[1383.652,-302.618,.419]])
      fit(bedding,x-1370,y+306,z,1.532,1.413,28);
  });
}
function planters(){
  groundGarden();
  for(const [i,[x,y,r]]of entranceCanes.entries()){
    rod(v(x,y,.183),v(x,y,.763),r*.682,mat,14,r);
    rod(v(x,y,.71),v(x,y,.784),r+.027,black,14);
    rod(v(x,y,.761),v(x,y,.795),r-.043,soil,14);
    for(const [k,a]of [.132,.953,1.69,2.357,3.143,3.986,4.54,5.314,6.03].entries()){
      const c=Math.cos(a),s=Math.sin(a),height=i>1?1.223:.863;
      const start=v(x,y,.764),mid=v(x+.273*c,y+.273*s,.789+height*.441);
      const tip=v(x+.528*c,y+.528*s,.813+height*(k%2?.759:1.045));
      rod(start,mid,.017,leaf,5);
      const w=v(-s*.085,c*.085,0);
      quad(start,mid.add(w),tip,mid.sub(w),i>1?bough:russet);
      const drape=v(x+.511*c,y+.51*s,.693);
      quad(mid,mid.add(w),drape,drape.sub(w),smallLeaf);
    }
  }
}
export function muranoLobbies(){
  group('格罗夫纳街三十七号入口 · 37 Grosvenor canopy and reading room');
  elevation(...doorway37,(w,fit)=>entrance(w,fit,true));
  group('格伦维尔街三十八号入口 · 38 Grenville canopy and lounge');
  elevation(...doorway38,(w,fit)=>entrance(w,fit,false));
  planters();
}
