// South side of Irwin Avenue, T137717, City of Toronto HCD Plan pp. 108–111.
// The two shop doors, the shared central clipped gable and the trellis sit
// on the same measured frontage as the two simpler pairs of Georgian houses.
import { gableFace,pitchedSkin } from './pitched-skin.js';
import { B,M,v,span,quad,panel,plate,tri,rod,group,zinc,brass } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { creeper } from './cottage-detail.js';
import { rainPipe,conduit,chimney } from './st-luke-craft.js';
import { cooler,exhaust } from './assembly.js';
import { irwinSouthLine,irwinSouthBack,irwinSouthEntries,irwinSouthBeds } from './irwin-south-site.js';
import { wall,openings,entryFlight,bed,ash,burnt,red,sand,dark,soft,cornice,paint,blue,plum,stone,foot,slate,felt,wire,clear,tint,gold,glow } from './irwin-south-detail.js';
const fascia=new M(0x494644,.396),chalk=new M(0xd5cabb,.0216),shale=new M(0x988776,.0216);
const level=e=>e.base+e.rise*e.count;
const louvre=new M(0xa1a39e,.421);
function ac(x,d,z){
  B(x-.234,d-.296,z,x+.247,d+.153,z+.506,soft);
  for(let i=0;i<8;i++)B(x-.208,d-.332,z+.044+i*.054,x+.219,d-.274,z+.084+i*.054,louvre);
  for(const s of [-1,1])rod(v(x+s*.182,d-.276,z),v(x+s*.182,d+.069,z-.341),.022,zinc,6);
}
function pitched(l,r,z,h,depth,m){
  quad(v(l,-.164,z),v(r,-.164,z),v(r,depth,h),v(l,depth,h),slate);
  quad(v(l,depth,h),v(r,depth,h),v(r,depth*2,z),v(l,depth*2,z),slate);
  for(const u of [l,r])tri(v(u,-.108,z-.017),v(u,depth*2,z-.021),v(u,depth,h),m);
  B(l,-.167,z-.173,r,.146,z+.011,cornice);
  B(l,depth-.092,h-.091,r,depth+.086,h+.034,dark);
}
function eastPair(a,b){
  const h=5.933,x=a.x;
  wall(0,10.562,.007,.119,.561,foot);
  openings(0,a.r,.013,.532,3.178,ash,soft,7,[[x,1.012,level(a),2.948,-1,dark],[3.891,1.239,1.208,2.712,3]]);
  openings(0,a.r,.014,3.178,h,ash,soft,7,[[2.511,1.039,3.638,5.509,1]]);
  B(x-.731,-.491,2.974,x+.746,.161,3.109,soft);
  for(let i=0;i<7;i++){
    const d=i*.096;
    B(x-.707,d-.624,3.048+d*.318,x+.712,d-.512,3.119+d*.318,soft);
  }
  for(const u of [x-.593,x+.593])rod(v(u,.041,2.646),v(u,-.472,3.056),.051,soft,6);
  B(.211,-.194,1.324,.427,.069,1.71,stone);
  conduit(.229,-.146,.421,-.143,1.588,.053);
  rod(v(.313,-.086,.313),v(.313,-.086,1.472),.031,zinc,6);
  rod(v(.313,-.086,1.626),v(.313,-.086,2.819),.018,dark,6);
  rainPipe(.168,.241,h);
  openings(b.l,b.r,.016,.533,3.184,burnt,dark,9,[[6.948,1.614,1.135,2.771,0],[b.x,1.012,level(b),2.869,-1]]);
  openings(b.l,b.r,.018,3.184,h,burnt,dark,9,[[6.571,1.01,3.633,5.286,1],[8.638,1.051,3.633,5.286,1]]);
  B(7.011,.146,2.313,7.582,.159,2.464,paint);
  label('OPEN',7.308,.132,2.344,.399,.071,glow);
  rod(v(7.779,-.066,.273),v(7.779,-.066,5.649),.031,soft,7);
  for(const u of [5.32,10.383])rainPipe(u,.217,h-.066);
  pitched(0,b.r,h,7.959,3.259,ash);
}
function centralPair(a,b){
  const l=a.l,r=b.r,x=15.683,g=3.733,h=6.993;
  wall(l,r,.022,.128,.809,foot);
  openings(l,13.783,.007,.793,g,red,dark,11,[[11.846,1.002,level(a),3.156,-1],[13.02,1.186,.967,3.136,0]]);
  openings(13.783,17.559,-.294,.791,g,burnt,dark,11,[[14.807,.862,1.142,3.214,0],[16.634,.877,1.145,3.191,1]]);
  wall(13.774,17.575,-.295,.117,.791,burnt);
  openings(17.559,r,.008,.791,g,burnt,wire,13,[[18.229,1.111,1.083,3.269,0],[b.x,.976,level(b),3.265,-1]]);
  B(l+.063,-.233,3.312,13.951,.042,3.517,dark);
  B(l+.033,-1.033,3.216,13.96,-.829,3.355,dark);
  quad(v(l,-1.016,3.333),v(13.99,-1.016,3.333),v(13.99,.061,3.597),v(l,.061,3.597),fascia);
  for(const u of [10.831,13.754]){
    rod(v(u,-.942,.253),v(u,-.942,3.227),.037,wire,7);
    rod(v(u,-.942,2.644),v(u,-.376,3.435),.021,wire,6);
  }
  B(17.651,-.116,3.287,20.361,.146,4.478,fascia);
  label('ELEVEN',12.923,.113,2.086,.892,.123,soft);
  B(10.951,-.097,2.253,11.257,.037,2.499,wire);
  label('11',11.112,-.126,2.326,.179,.118,gold);
  B(12.503,.106,2.576,13.304,.143,2.633,brass);
  for(const u of [12.612,13.173]){
    rod(v(u,.76,3.093),v(u,.76,2.827),.014,wire,6);
    rod(v(u,.76,2.814),v(u,.76,2.617),.052,brass,9,.173);
    rod(v(u,.76,2.615),v(u,.76,2.583),.159,glow,9,.054);
  }
  openings(l,13.783,.007,g,h,red,dark,11,[[12.043,1.64,4.122,6.111,2]]);
  openings(13.783,17.559,-.294,g,h,red,wire,13,[[14.786,.851,4.116,6.296,1],[16.618,.877,4.112,6.286,1]]);
  openings(17.559,r,.008,g,h,burnt,dark,13,[[19.01,2.117,4.433,6.282,0]]);
  B(17.647,-.106,6.302,20.377,.149,6.858,fascia);
  B(13.755,-.338,3.686,17.62,-.042,3.823,burnt);
  for(const u of [13.781,17.534])B(u-.061,-.298,.713,u+.067,.376,7.359,red);
  for(const u of [15.521,15.818])rainPipe(u,.243,6.997,-.425,-.287,cornice);
  rainPipe(20.551,.158,6.793);
  for(const [u,z,h]of [[13.652,.411,4.42],[13.944,1.061,5.934],[14.213,4.314,3.392],[14.319,6.733,2.596],[14.575,7.761,1.642]])
    creeper(u,-.358,z,h,u);
  // Lintels, corbelled brickwork, and the header courses of the paired bay.
  for(let i=0;i<3;i++)for(const h of [3.342,6.438])
    B(13.765,-.329-.018*i,h+.119*i,17.606,-.187,h+.119*i+.085,i%2?burnt:red);
  for(const u of [13.855,17.482]){
    B(u-.118,-.416,.837,u+.119,-.248,6.853,burnt);
    for(let k=0;k<5;k++)B(u-.121-k*.021,-.436-k*.019,6.705+k*.078,u+.124+k*.021,-.132,6.779+k*.078,red);
  }
  for(const u of [15.706,17.892]){
    B(u-.063,-.443,2.491,u+.067,-.323,2.769,dark);
    rod(v(u,-.556,2.562),v(u,-.556,2.773),.084,glow,8);
    rod(v(u,-.556,2.746),v(u,-.556,2.898),.125,wire,8,.033);
  }
  // Narrow service openings into the basements below the garden walls.
  for(const [u,w] of [[7.537,1.274],[14.684,.828],[16.732,.806],[18.065,.723]]){
    const y=u<10?-.079:-.367;
    B(u-w*.5,y,.281,u+w*.5,y+.086,.669,foot);
    panel(u-w*.5+.036,u+w*.5-.036,y-.006,.342,.61,wire);
    for(let i=0;i<6;i++)B(u-w*.42+i*w*.163,y-.057,.297,u-w*.42+i*w*.163+.026,y+.017,.667,dark);
  }
  // The paired houses frame one central gable. The short return plane at
  // the peak is visible from the street above the narrow dormer windows.
  pitched(l,r,h,8.812,3.168,burnt);
  const gable=8.99,cap=10.101;
  openings(13.789,17.576,-.291,h,gable,burnt,dark,11,[[14.836,.852,7.419,8.798,1],[16.621,.883,7.405,8.79,0]]);
  ac(14.833,-.272,7.448);
  quad(v(13.783,-.293,gable),v(17.574,-.293,gable),v(16.856,-.293,cap),v(14.516,-.293,cap),burnt);
  for(const s of [-1,1]){
    const u=x+s*1.941;
    gableFace(s,v(u,-.305,h),v(u,3.537,h),v(u,3.559,gable),v(u,-.305,gable),red);
    const hip=x+s*1.209;
    pitchedSkin(v(u,-.441,gable),v(hip,-.469,cap),v(hip,3.604,cap),v(u,3.604,gable),slate,cornice);
    pitchedSkin(v(hip,-.469,cap),v(x,1.043,11.621),v(x,3.604,11.621),v(hip,3.604,cap),slate);
    rod(v(hip,-.469,cap),v(x,1.043,11.621),.048,cornice,6);
    rod(v(u,-.453,gable-.044),v(x+s*1.123,-.46,cap+.093),.103,cornice,7);
    B(u-.077,-.369,h,u+.069,3.598,gable,burnt);
    gableFace(s,v(u,3.603,gable),v(x,3.602,gable),v(x,3.601,11.618),v(hip,3.602,cap),burnt);
  }
  tri(v(x-1.275,-.496,cap),v(x+1.274,-.496,cap),v(x,1.043,11.653),slate);
  B(x-1.246,-.479,cap-.106,x+1.258,-.22,cap+.042,cornice);
  B(11.544,.937,7.244,12.803,2.671,7.568,fascia);
  B(11.544,.949,8.141,12.803,2.671,8.317,fascia);
  for(const u of [11.564,12.749])B(u-.056,.931,7.44,u+.058,2.682,8.239,fascia);
  panel(11.539,12.841,2.662,7.431,8.222,dark);
  panel(11.605,12.743,.923,7.538,8.174,clear);
  B(12.113,.896,7.526,12.222,1.041,8.224,wire);
  B(11.408,.829,8.257,12.924,2.792,8.399,slate);
  for(const u of [l+.303,r-.591])chimney(u,3.223,8.429,.597,.926,1.632,burnt,1);
}
function blueBalcony(e){
  const {x,l,r}=e,z=6.384;
  openings(l,r,.012,.129,3.151,stone,soft,15,[[x,.978,level(e),2.787,-1],[24.062,2.018,.867,2.674,4]]);
  for(let j=1;j<12;j++){
    const h=.213+j*.247;
    for(const [a,b]of [[l,21.127],[22.19,22.973],[25.092,r]]){
      const m=a+(b-a)*(.37+.19*(j%2));
      B(a,-.044,h,m-.013,.089,h+.226,(j%3===0)?shale:chalk);
      B(m+.011,-.049,h,b,.089,h+.226,(j%4===0)?shale:stone);
    }
  }
  openings(l,r,.016,3.151,z,blue,soft,15,[[21.964,.935,3.946,5.793,1],[24.352,.937,3.946,5.793,1]],true);
  B(22.318,-.129,1.831,22.727,-.019,2.134,dark);
  label('15',22.51,-.157,1.912,.242,.139,soft);
  B(l-.051,-.846,6.183,r+.077,2.413,z+.151,soft);
  B(l-.053,-.885,6.235,r+.079,-.801,6.411,blue);
  openings(l,r,1.284,z+.147,9.077,blue,soft,15,[[22.26,1.413,6.761,8.654,2],[23.662,1.018,6.563,8.73,-1],[24.826,.774,6.763,8.654,1]],true);
  B(l-.041,1.155,9.066,r+.04,9.072,9.212,stone);
  B(l+.027,1.354,9.186,r-.028,8.994,9.245,felt);
  for(const side of [l,r]){
    B(side-.092,1.09,z+.043,side+.091,8.896,9.167,blue);
    B(side-.067,-.739,6.437,side+.078,-.599,9.222,soft);
    B(side-.061,-.781,7.377,side+.063,1.383,7.429,zinc);
  }
  span([r,8.904],[l,8.904],w=>{
    openings(0,w,.007,z,9.177,blue,soft,-1,[[1.429,1.012,7.097,8.412,1],[3.722,1.017,7.094,8.411,1]],true);
    rainPipe(.144,6.093,9.149);
  });
  for(let j=0;j<=5;j++){
    const u=l+(r-l)*j/5;
    B(u-.056,-.872,9.074,u+.053,1.481,9.213,soft);
    if(j<5)quad(v(u,-.836,9.211),v(u+(r-l)/5,-.836,9.211),v(u+(r-l)/5,1.411,9.253),v(u,1.411,9.253),clear);
  }
  B(l-.031,-.93,9.074,r+.021,-.798,9.246,soft);
  for(let i=0;i<=27;i++){
    const u=l+(r-l)*i/27;
    rod(v(u,-.696,6.439),v(u,-.696,7.452),i%9===0?.031:.014,zinc,6);
  }
  for(const h of [6.543,6.754,7.403])rod(v(l,-.708,h),v(r,-.708,h),.028,zinc,7);
  rainPipe(r-.117,.241,z);
}
function westPair(a,b){
  const h=5.856;
  openings(a.l,a.r,.021,.119,3.07,sand,wire,17,[[27.328,1.17,.973,2.651,0],[a.x,.919,level(a),2.798,-1]]);
  openings(a.l,a.r,.015,3.07,h,sand,dark,17,[[27.148,1.141,3.609,5.308,1],[29.274,1.096,3.651,5.308,1]]);
  for(const [u,z,h]of [[26.123,.122,5.593],[26.619,.619,3.567],[26.981,3.769,1.829],[27.827,1.946,3.538],[28.171,.411,4.312],[28.482,4.068,1.592],[29.073,4.761,.795],[29.886,3.111,2.422],[30.205,.693,4.971]])
    creeper(u,-.097,z,h,u);
  for(const [u,d] of [[26.989,-.341],[27.718,-.618],[28.462,-.374]]){
    rod(v(u,d,.29),v(u+.049,d,2.986),.063,cornice,8);
    for(let i=0;i<6;i++){
      const x=u+.191*(i-2.5),h=1.83+i*.206;
      rod(v(u,d,1.267),v(x,d-.207,h),.023,cornice,6);
      creeper(x,d-.156,h-.523,1.142,x);
    }
  }
  for(let j=0;j<6;j++){
    const u=29.115+j*.174;
    rod(v(u,-.37,.345),v(u,-.37,1.3),.017,wire,6);
  }
  B(29.031,-.397,1.246,30.107,-.359,1.321,wire);
  openings(b.l,b.r,.016,.105,3.07,plum,soft,19,[[31.801,1.173,.931,2.571,0],[b.x,1.074,level(b),2.626,-1,dark]],true);
  openings(b.l,b.r,.015,3.07,h,plum,soft,19,[[31.801,1.174,3.913,5.437,3],[33.938,1.161,3.913,5.437,3]],true);
  B(30.951,-.118,2.783,34.813,.101,3.482,wire);
  label('MAISON AKARI',32.883,-.164,2.998,3.541,.201,gold);
  B(31.158,-.127,.277,32.447,-.019,.926,soft);
  B(31.108,-.093,3.513,32.489,.061,3.934,soft);
  for(const u of [31.213,31.431,31.652,31.871,32.091,32.311]){
    B(u,-.117,3.536,u+.026,-.088,3.883,stone);
    B(u,-.146,.369,u+.026,-.094,.888,stone);
  }
  for(const u of [30.606,34.929])rainPipe(u,.259,h-.061);
  pitched(a.l,b.r,h,7.722,3.326,burnt);
}
function southYards(){
  const [a,b]=irwinSouthLine,chain=[b,...irwinSouthBack,a];
  const rear=([x,y])=>[x-.108,y-6.428];
  plate([rear(a),rear(b),...irwinSouthBack],5.849,felt);
  for(let i=0;i<chain.length-1;i++)span(chain[i],chain[i+1],w=>{
    const end=i===0||i===chain.length-2,side=i===0?6.409:0,right=i===chain.length-2?w-6.412:w;
    const m=i===0?plum:i===chain.length-2?ash:i%4===1?sand:burnt;
    if(i===0)wall(0,6.431,.012,.074,5.87,plum,true);
    if(i===chain.length-2){
      openings(right,w,.015,.113,3.017,ash,wire,-7,[[right+2.282,.919,.246,2.521,-1]]);
      openings(right,w,.012,3.017,5.942,ash,soft,-7,[[right+3.496,1.062,3.694,5.268,1]]);
      ac(right+3.546,-.196,3.714);
      rainPipe(w-.396,.249,5.901);
    }
    B(side,-.044,5.824,right,.343,6.032,foot);
    if(w<2.4||i%2===0&&!end){
      wall(side,right,.014,.077,5.846,m);return;
    }
    const n=Math.max(1,Math.floor((right-side)/2.19)),low=[],upper=[];
    for(let j=0;j<n;j++){
      const x=side+(right-side)*(j+.5)/n;
      low.push([x,1.026,j===0?.239:1.097,j===0?2.435:2.497,j===0?-1:1]);
      upper.push([x,1.003,3.527,5.219,i%3===0?3:1]);
    }
    openings(side,right,.016,.098,3.027,m,end?soft:wire,-1,low);
    openings(side,right,.013,3.027,5.852,m,end?soft:wire,-1,upper);
    rainPipe(side+.143,.226,5.877);
  });
  span(a,b,w=>{
    B(.01,6.319,5.728,w-.009,6.573,5.947,foot);
    B(10.57,6.292,5.797,20.69,6.588,6.997,red);
    B(20.643,6.313,5.826,25.799,8.895,6.41,blue);
    B(.007,.331,3.013,10.592,6.47,3.183,stone);
    B(10.562,.077,3.588,20.688,6.469,3.811,stone);
    B(20.699,.337,2.929,w-.013,6.445,3.08,stone);
    for(const [x,y] of [[3.064,12.337],[8.166,10.224],[31.219,9.312]])exhaust(x,y,5.855,.14,.678);
    for(const [x,y] of [[4.754,9.768],[7.918,13.097],[13.432,9.626],[18.425,11.461],[31.326,11.587]])cooler(x,y,5.882,.939,.782,.712,1);
    B(22.576,7.241,9.211,23.798,8.986,9.446,zinc);
    B(22.623,7.28,9.39,23.751,8.939,9.484,tint);
    exhaust(24.272,6.312,9.248,.151,.589);
    for(const [x,y]of [[2.793,12.313],[9.297,15.413],[17.053,8.846],[28.165,8.738]]){
      B(x-.489,y-.658,5.803,x+.483,y+.659,6.039,zinc);
      B(x-.453,y-.642,6.022,x+.445,y+.627,6.054,dark);
      panel(x-.389,x+.401,y-.673,5.924,6.019,louvre);
    }
    for(const [a,b,d]of [[1.324,4.958,10.431],[16.548,18.519,12.771],[29.441,32.131,12.17]])
      conduit(a,d,b,d,6.081,.053);
  });
}
export function irwinSouthRow(){
  group('欧文大道南排七至十九号 · 7–19 Irwin houses and salons');
  span(...irwinSouthLine,w=>{
    const [a,b,c,d,e,f,g]=irwinSouthEntries;
    B(-.038,-4.393,.083,w+.037,.424,.204,foot);
    eastPair(a,b);centralPair(c,d);blueBalcony(e);westPair(f,g);
    irwinSouthEntries.forEach(entryFlight);
    irwinSouthBeds.forEach(bed);
  });
  southYards();
}
