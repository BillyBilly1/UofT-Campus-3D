import {bedfordPaving,arthurVerge,arthurWalk} from '../../streets/bedford-paving.js';
import {bedfordLast} from '../../../../simulation/campus/bedford-road.js';
// Additional rings above the St George station and the Annex street ends.
// 2025 City of Toronto 3D Massing (OGL Toronto), 2024 orthophotography,
// paths and seats © OpenStreetMap contributors (ODbL). References and
// limits in docs/bloor-middle-north.md.
import {
  B, M, Y, v, rod, tri, quad, plate, perimeter, span, place, lights, crown,
  group, panel, door, glazing, lightbox, roofUnit, inscription, pair, iron, zinc, ash,
  lead, pale, stone, brick, brown, cream, green, white, black, oak, lamp, slate,
} from './fittings.js';
import { junctions } from '../../../../simulation/campus/bloor-road.js';
import { shrubs } from '../park-west/music-yard.js';
import { southParked } from '../assets.js';
import { block } from '../../../../engine/geometry/context.js';

const tar=new M(0x5b5957,.0213), path=new M(0xafaba2,.0214), grass=new M(0x6a813f,.0217),
  cinder=new M(0x705d52,.0213), walnut=new M(0x8b5840,.0215), terracotta=new M(0x91432e,.0215),
  buff=new M(0xbd9875,.0215), graphite=new M(0x414748,.0214), ochre=new M(0xc9a664,.0214);

const blocks=[
  [356899,50.43,'50 Prince Arthur',[[619.56,793.86],[631.98,793.83],[631.99,799.7],[637.97,799.68],[638.0,813.22],[631.67,813.24],[631.69,818.71],[594.87,818.8],[594.86,813.3],[589.49,813.31],[589.45,799.45],[595.03,799.44],[595.02,793.86]]],
  [356906,29.02,'145 St George',[[528.25,789.42],[528.23,802.07],[522.66,802.06],[522.66,804.01],[483.17,803.96],[483.2,785.43],[523.59,785.2],[523.59,789.41]]],
  [356911,9.19,'Prince Arthur low wing',[[541.17,822.15],[540.45,786.26],[560.76,786.28],[560.73,822.17]]],
  [356959,8.84,'180 St George',[[413.59,789.03],[411.53,789.04],[411.5,782.48],[420.5,782.43],[420.13,784.36],[435.82,784.01],[436.74,783.18],[438.21,782.91],[440.07,783.85],[440.98,785.82],[440.74,787.39],[439.32,788.75],[439.37,796.6],[413.63,796.75]]],
  [356979,10.15,'22 Madison',[[187.41,793.17],[187.43,792.34],[184.31,792.28],[184.29,793.2],[172.09,792.99],[172.22,785.3],[184.24,785.51],[184.23,785.92],[186.27,785.95],[186.33,782.43],[205.64,782.58],[205.58,785.92],[206.15,785.93],[206.03,792.96]]],
  [356989,10.75,'25 Madison rear wing',[[265.57,787.58],[261.54,787.65],[261.44,781.49],[267.41,781.39],[267.34,777.31],[262.99,777.39],[262.85,769.18],[266.56,769.11],[266.46,763.33],[273.28,763.21],[273.37,768.45],[277.6,768.37],[277.73,775.5],[271.87,775.6],[271.93,779.16],[275.64,779.09],[275.78,787.61],[271.86,787.68],[271.95,793.1],[265.67,793.21]]],
  [357026,9.77,'Madison north of 22',[[184.12,794.56],[204.64,794.67],[206.16,796.51],[206.16,800.87],[206.54,800.87],[206.55,808.53],[187.11,807.92],[186.97,797.98],[183.87,797.73]]],
  [357105,9.57,'Huron west',[[304.24,804.35],[304.28,806.54],[302.72,808.05],[283.71,808.33],[283.55,797.2],[292.83,797.06],[293.08,794.89],[300.12,794.94],[300.05,797.19],[301.46,797.15],[301.58,802.37],[303.11,802.51]]],
  [357140,8.01,'Bedford lane',[[678.41,715.84],[707.93,716.31],[707.81,723.53],[678.29,723.06]]],
  [357338,7.42,'Huron north of 492',[[284.81,792.85],[282.1,792.88],[282.05,787.73],[284.82,787.7],[284.81,787.07],[303.56,786.87],[303.63,793.74],[284.83,793.93]]],
  [359553,10.46,'15 Bedford',[[675.86,757.6],[675.89,748.99],[674.62,748.99],[674.78,741.95],[687.62,741.79],[687.61,751.13],[685.96,751.15],[685.93,756.32],[685.54,756.23],[685.56,757.49]]],
  [359555,10.5,'Bedford NE corner',[[673.38,805.51],[673.45,802.94],[674.72,801.74],[675.46,801.75],[675.38,800.79],[674.48,800.7],[673.06,799.31],[673.15,797.48],[674.48,796.28],[675.25,796.28],[675.73,785.13],[681.52,785.35],[682.8,783.7],[684.86,783.74],[686.38,784.36],[686.67,785.44],[687.44,785.47],[687.46,787.31],[688.14,787.98],[688.15,789.82],[687.42,790.52],[687.36,800.63],[686.48,800.65],[686.44,806.47],[674.63,806.77]]],
  [359580,32.89,'55 Prince Arthur',[[599.69,756.34],[599.69,728.0],[604.09,728.0],[604.09,729.96],[608.68,729.96],[609.17,729.02],[614.33,729.01],[614.84,728.12],[619.37,728.11],[619.88,729.05],[624.61,729.03],[625.12,728.09],[629.58,728.13],[630.09,729.04],[634.67,729.04],[635.2,728.13],[638.18,728.15],[638.18,726.27],[653.57,726.29],[653.54,730.37],[652.73,730.35],[652.8,736.71],[653.56,736.73],[653.57,740.41],[652.74,740.4],[652.77,741.11],[653.57,741.11],[653.58,744.71],[652.71,744.93],[652.76,750.51],[653.11,750.51],[653.11,751.17],[653.55,751.18],[653.55,754.83],[652.02,756.41],[648.29,756.36],[648.26,755.93],[647.64,755.93],[647.65,755.57],[640.95,755.58],[640.94,756.36],[637.32,756.37],[637.32,755.57],[636.62,755.56],[636.64,756.37],[632.98,756.36],[632.96,755.55],[625.33,755.59],[625.36,756.39],[621.69,756.35],[621.67,755.53],[620.99,755.54],[620.99,756.36],[617.35,756.37],[617.35,755.57],[616.62,755.57],[616.62,756.38],[612.98,756.4],[612.98,755.52],[612.33,755.53],[612.33,756.38],[608.67,756.4],[608.66,755.5],[603.73,755.52],[603.73,756.35]]],
  [359871,14.64,'84 Prince Arthur',[[387.83,789.86],[387.78,779.66],[398.21,779.68],[398.25,789.81]]],
  [359872,9.31,'88 Prince Arthur',[[387.41,796.99],[378.79,797.01],[378.79,794.19],[379.55,794.19],[379.54,790.68],[374.51,790.69],[374.51,791.04],[373.48,791.04],[373.48,791.7],[370.77,791.7],[370.77,789.3],[366.11,789.31],[366.1,782.97],[370.74,782.96],[370.74,781.86],[387.38,781.83]]],
  [359873,8.83,'94 Prince Arthur',[[338.09,796.27],[338.1,783.46],[344.36,783.46],[344.36,783.02],[347.98,783.02],[347.98,783.47],[348.6,783.47],[348.6,786.09],[354.11,786.09],[354.03,788.79],[360.56,788.92],[360.56,797.63],[353.6,797.62],[353.6,797.22],[348.29,797.22],[348.29,796.66],[343.81,796.66],[343.81,797.62],[338.75,797.62],[338.76,796.27]]],
  [359893,9.75,'27 Madison',[[232.96,791.75],[233.03,789.81],[234.0,788.93],[233.78,783.01],[238.0,782.85],[238.09,783.59],[238.65,783.62],[240.15,782.09],[242.28,782.21],[244.03,783.64],[254.04,783.67],[254.02,788.14],[249.72,788.12],[249.69,793.43],[243.08,793.4],[243.08,793.02],[234.69,793.25],[234.77,792.64],[233.84,792.62]]],
  [359896,10.69,'Madison north of 27',[[232.45,807.62],[232.14,802.2],[232.47,802.2],[232.47,800.46],[233.43,800.46],[233.43,796.86],[232.6,796.86],[233.1,794.22],[234.94,793.76],[235.9,794.41],[243.14,794.41],[243.13,793.47],[249.07,793.46],[249.07,794.42],[255.0,794.41],[255.0,797.72],[254.41,797.72],[254.41,801.8],[255.23,801.8],[254.98,807.52],[248.65,807.53],[248.65,808.36],[243.24,808.37],[243.24,807.39],[240.88,807.39],[240.88,808.48],[238.06,808.49],[238.06,807.62]]],
];

// The two access aisles use the striping already laid down with the York
// Club and St George station models. The street entrance is on St George.
function parked(x,y,h,turn){
  const colours=[0x2b3942,0xdcd8ce,0xadafae,0x343336,0x535656,0x363333,0x6a2924];
  const seed=Math.floor(3*x+y*7);
  southParked(v(x,y,h),turn+(seed%3===1?0:Math.PI)+.011*Math.sin(seed),colours[seed%7]);
  const dx=turn?1:2.27,dy=turn?2.27:1;
  block(x-dx,y-dy,x+dx,y+dy);
}
function fence(a,b,high=1.51,mat=iron){
  span(a,b,w=>{
    const count=Math.ceil(w/2.218),step=w/count;
    for(let i=0;i<=count;i++){
      const u=i*step;
      B(u-.044,-.045,.112,u+.042,.046,high+.064,mat);
      B(u-.058,-.058,high+.061,u+.058,.058,high+.102,zinc);
      if(i===count)continue;
      for(const z of [.293,high-.089]) B(u,-.033,z,u+step,.031,z+.066,mat);
      for(let j=1;j<14;j++){
        const x=u+j*step/14;
        B(x-.013,-.014,.249,x+.013,.014,high+.024,mat);
      }
    }
  });
}
function pole(x,y){
  rod(v(x,y,.13),v(x,y,1.097),.151,ash,8,.12);
  rod(v(x,y,.96),v(x,y,5.166),.076,iron,8,.057);
  B(x-.471,y-.182,5.137,x+.486,y+.193,5.314,iron);
  B(x-.409,y-.147,5.112,x+.399,y+.143,5.137,lamp);
}
function walk(pathPoints,width,finish=path,h=.18){
  for(let i=1;i<pathPoints.length;i++)span(pathPoints[i-1],pathPoints[i],w=>{
    const y=width*.5,top=h+.003*(i%2);
    B(-.214,-y,.081,w+.214,y,top,finish);
    for(let s=.93;s<w-.19;s+=1.412)B(s,-y,top-.015,s+.022,y,top+.003,ash);
    for(const t of [-y,y-.094]) B(-.118,t,.109,w+.118,t+.094,top+.008,stone);
  });
}
function bench(x,y,rad){
  place(v(x,y),v(Math.cos(rad),Math.sin(rad)),()=>{
    const ironwork=new M(0x34483e,.367);
    B(-.984,-.499,.099,.978,.493,.195,stone);
    for(let j=0;j<9;j++){
      const t=j*.064;
      B(-.883,t-.295,.558,.887,t-.241,.601,ironwork);
      B(-.884,.238+.182*t,.614+t,.885,.279+.182*t,.658+t,ironwork);
    }
    for(const a of [-.757,.757]){
      for(const y of [-.216,.199]){
        B(a-.077,y-.087,.181,a+.076,y+.093,.237,lead);
        B(a-.039,y-.045,.217,a+.042,y+.04,.578,ironwork);
      }
      B(a-.047,-.284,.501,a+.047,.293,.569,iron);
      rod(v(a,.246,.534),v(a,.354,1.179),.035,iron,6);
      rod(v(a,-.183,.58),v(a,-.183,.828),.026,ironwork,6);
      rod(v(a,-.184,.827),v(a,.279,.827),.027,ironwork,6);
    }
  });
  const a=Math.abs(Math.sin(rad)),b=Math.abs(Math.cos(rad)),dx=.9*b+.269*a,dy=.9*a+.269*b;
  block(x-dx,y-dy,x+dx,y+dy);
}
function parkette(){
  group('Bloor-Bedford Parkette / ten seats, paths and TTC side parking');
  // OSM 72654470-73. A narrow strip of the old parking apron at the
  // southwest corner now sits below the path to the circular benches.
  B(601.63,642.97,.05,633.07,672.129,.164,grass);
  walk([[604.89,641.98],[615.61,666.39],[610.04,669.11],[608.53,670.79],[603.98,670.85]],2.38);
  walk([[615.61,666.39],[621.79,664.06],[629.36,645.32],[629.48,641.98]],2.5,path,.173);
  plate([[610.7,668],[611.76,664.34],[616.37,661.72],[620.09,661.9],[624.49,664.892],[626.11,669.821],[611.87,670.096]],.176,path);
  for(const [x,y]of [[611.53,667],[612.91,664.97],[616.78,662.81],[619.6,662.92],[623.04,665.31],[624.53,667.65]])
    bench(x,y,Math.atan2(y-669.47,x-618.03)-Math.PI/2);
  for(const [x,y,r]of [[610.66,659.84,1.167],[608.29,653.97,1.171],[628.62,651.73,-1.186],[626.1,658.69,-1.186]])bench(x,y,r);
  shrubs(612.8,620.43,649.89,.155,.39);
  shrubs(606.91,611.26,671.363,.14,.69);
  shrubs(625.48,632.67,671.462,.14,.84);
  fence([603.81,671.784],[632.951,671.892]);
  for(const y of [645.011,646.013,647.011,648.02,649.024]){
    for(const x of [601.398,602.131])rod(v(x,y,.143),v(x,y,.97),.022,zinc,7);
    rod(v(601.397,y,.962),v(602.139,y,.962),.022,zinc,7);
  }
  B(623.99,643.047,.132,624.092,643.153,1.32,iron);
  B(626.01,643.047,.132,626.112,643.153,1.32,iron);
  B(623.94,643.021,.747,626.16,643.159,1.308,green);
  inscription('BLOOR BEDFORD',624.075,642.995,1.019,1.952,.17,white);
  inscription('PARKETTE',624.567,642.995,.835,.967,.109,white);
  // Existing east and west rows are striped on the Bedford station apron.
  for(const j of [2,4,5,8,9])parked(606.997,668.493+2.642*j,.154,0);
  for(const j of [0,1,3,5,6])parked(630.178,674.367+2.578*j,.151,0);
  for(let i=0;i<8;i++){
    const t=672.42+2.554*i;
    B(611.65,t,.142,616.84,t+.074,.161,cream);
    if(i<7&&i!==2)parked(614.24,t+1.244,.153,0);
  }
  pole(616.62,691.88);
}
function yorkCourt(){
  group('York Club / east parking and service court');
  // Eastward continuation of the enclosure visible along Bloor.
  B(537.487,644.358,.043,564.988,644.752,2.219,new M(0x934c38,.0215));
  B(537.595,644.307,2.215,565.048,644.818,2.312,brick);
  for(let i=1;i<5;i++){
    const x=537.12+i*6.823;
    B(x-.237,644.217,.114,x+.251,644.912,2.406,terracotta);
    B(x-.286,644.171,2.396,x+.299,644.969,2.49,brick);
  }
  // Individual coping joints, soldier course and the two small notices
  // on the east pilaster are visible from Devonshire (#170, 844 s).
  for(let j=0;j<57;j++){
    const x=537.563+j*.481;
    panel(x,x+.014,644.297,2.219,2.31,brown);
    for(let k=0;k<5;k++)panel(x+k*.096,x+k*.096+.012,644.349,1.976,2.199,brown);
  }
  B(537.501,644.327,1.93,564.982,644.761,1.978,brick);
  for(let j=0;j<4;j++){
    const x=537.144+(j+1)*6.823;
    for(let k=0;k<9;k++)panel(x-.223,x+.209,644.209,.259+k*.217,.277+k*.217,brown);
  }
  for(const x of [562.938,563.754]){
    B(x,644.316,1.473,x+.469,644.366,1.977,white);
    for(let k=0;k<3;k++)panel(x+.068,x+.413,644.308,1.59+k*.106,1.621+k*.106,k===2?brick:iron);
  }
  panel(564.136,564.651,644.206,2.211,2.283,white);
  fence([565.017,644.526],[567.99,644.572],1.784);
  block(537.46,644.275,567.99,644.853);
  shrubs(539.61,546.88,643.772,.158,.661);
  shrubs(552.314,563.894,643.772,.158,.743);
  for(const j of [0,2,4,6,8,9,10,11,13,16,17])parked(540.551,647.724+2.786*j,.131,0);
  for(const j of [1,2,5,7,8,10,13,15,17])parked(560.313,647.724+2.786*j,.131,0);
  for(const j of [0,1,5,7,10,13,14,15])parked(514.298+j*2.779,704.452,.131,Math.PI/2);
  pole(554.337,706.91);
  B(517.46,688.06,.109,529.046,696.284,3.487,walnut);
  B(517.237,687.951,3.473,529.252,696.423,3.652,terracotta);
  for(let i=0;i<3;i++){
    const y=688.547+i*2.446;
    B(529.03,y,.14,529.116,y+2.231,2.865,graphite);
    for(let k=0;k<12;k++)B(529.11,y,.214+k*.217,529.142,y+2.232,.242+k*.217,zinc);
  }
  // The small enclosed outdoor yard between the two parking compounds.
  B(522.389,708.153,.09,547.2,717.81,.151,path);
  B(527.16,709.27,.123,543.031,716.913,.156,grass);
  fence([521.953,707.743],[547.477,707.743],1.971);
  fence([522.177,718.158],[547.45,718.158],1.917);
  shrubs(522.247,528.185,708.866,.145,.882);
  B(523.713,718.361,.031,542.514,757.26,.143,tar);
  B(529.036,756.92,.058,534.107,765.806,.142,tar);
  for(let j=0;j<13;j++){
    const y=721.038+j*2.705;
    for(const x of [526.587,539.679]){
      B(x-2.578,y-.039,.141,x+2.578,y+.041,.151,cream);
      if(j<12&&(j+Math.floor(x))%4!==0)parked(x,y+1.345,.148,0);
    }
  }
}

import { martelPanels, martelCrossings } from '../../streets/martel-walk.js';
import { mask, outside } from '../../streets/axis/joins.js';
function martelPavement(){
  // Match the overlap allowances in walk(), including the 214 mm ends.
  const cuts=martelCrossings.map(([[x,y],[a,b],width])=>{
    const len=Math.hypot(a-x,b-y),dx=(a-x)/len,dy=(b-y)/len,r=width/2;
    const p=(d,t)=>v(x+dx*d-dy*t,y+dy*d+dx*t);
    return mask([p(-.214,-r),p(len+.214,-r),p(len+.214,r),p(-.214,r)]);
  });
  const material={soil:grass,walk:path,apron:new M(0x9e9184,.0216),sill:ash};
  martelPanels((loop,part)=>outside(loop.map(p=>v(...p)),material[part],cuts));
}
function paulMartel(){
  group('Paul Martel Park / Madison Avenue');
  martelPavement();
  B(186.67,689.54,.093,209.57,727.544,.153,grass);
  walk([[190.81,705.32],[196.43,704.94]],1.186,cinder,.164);
  walk([[197.36,696.16],[194.65,694.02],[191.73,694.03],[190.31,695.56],[189.36,699.72],[190.81,705.32],
    [190.26,712.51],[192.19,717.5],[194.26,718.69],[201.01,715.9]],1.047,cinder,.168);
  walk([[210.89,722.03],[208.26,721.41],[201.82,717.32],[201.01,715.9],[198.15,710.88],[196.43,704.94],
    [196.09,703.76],[196.25,697.13],[197.36,696.16],[199.06,694.65],[204.51,694.68],[214.14,694.5]],1.526,stone);
  walk([[191.35,721.67],[194.26,718.69]],1.08,cinder,.163);
  for(const [a,b]of [[[209.51,727.53],[186.58,727.61]],[[186.58,727.61],[186.94,689.51]]])
    span(a,b,w=>{
      for(let j=0;j<w;j+=.223)B(j,0,.127,j+.217,.103,1.936+.053*Math.cos(j*23.7),j%1>.539?walnut:oak);
      for(const z of [.45,1.551]) B(0,-.07,z,w,.159,z+.134,brown);
    });
  for(const [x,y,l,h]of [[187.52,693.15,4.23,.56],[187.97,710.94,1.66,.633],[192.29,702.26,2.29,.812],
    [192.46,708.53,3.86,.716],[202.71,710.68,5.8,.72],[198.83,691.738,5.571,.688],[202.48,724.01,5.67,1.103]])
    for(let j=0;j<3;j++)shrubs(x+.196*j,x+l-j*.213,y+j*.59,.151,h-.118*j);
  for(const [x,y,a]of [[199.231,709.78,-1.241],[194.973,701.407,1.601],[203.17,693.381,3.15]])bench(x,y,a);
  place(v(209.435,697.515),Y,()=>{
    lightbox('PAUL MARTEL PARK',0,0,.639,2.19,.41,green,white);
    for(const x of [-.916,.916])B(x-.052,.045,.144,x+.048,.174,.934,iron);
  });
  B(184.76,682.97,.053,214.152,688.377,.154,tar);
  span([173.1,675.91],[185.68,685.89],w=>B(0,-2.75,.063,w,2.64,.145,tar));
  B(170.33,677.788,.048,184.142,684.716,.143,tar);
  for(const x of [173.05,175.885,181.553])parked(x,680.54,.145,Math.PI/2);
  walk([[210.47,721.79],[214.166,721.911]],1.504);
  shrubs(187.67,193.098,726.71,.163,.744);
}

function estonianCentre(){
  group('9 Madison / KESKUS construction and Tartu rear court');
  // The heritage house at 11 Madison belongs to the cross-street survey.
  // The hall had a frame and a partly enclosed west wall by spring 2026.
  // Tie the apron to the east sidewalk on Madison (Bloor approach).
  // The parking bay and the lane share one L-shaped surface and edge.
  const {x:mid,r}=junctions.find(j=>j.north==='Madison Ave'),edge=mid+r+2.08;
  const row=[
    v(edge,683.68,.199),v(226.884,684.11,.149),v(247.36,684.11,.149),
    v(247.36,672.686,.149),v(263.352,672.686,.149),v(263.352,688.076,.149),
    v(250.49,688.076,.149),v(250.49,688.284,.149),v(226.884,688.284,.149),v(edge,688.72,.199),
  ];
  const [a,b,c,d,e,f,g,h,i,j]=row,k=v(c.x,f.y,f.z);
  quad(a,b,i,j,tar);
  quad(b,c,k,i,tar);
  quad(i,k,g,h,tar);
  quad(d,e,f,k,tar);
  for(let n=1;n<row.length;n++){
    const u=row[n-1],t=row[n];
    quad(v(u.x,u.y,.054),v(t.x,t.y,.054),t,u,tar);
  }
  for(let j=0;j<5;j++){
    const y=673.26+j*2.558;
    B(257.95,y,.139,263.02,y+.081,.159,cream);
    if(j!==3)parked(260.423,y+1.26,.153,0);
  }
  const ring=[[231.07,689.88],[265.42,689.89],[265.3,717.44],[255.15,717.44],[255.15,719.97],[246.75,719.97],
    [246.75,714.38],[237.648,708.81],[240.74,701.18],[231.07,699.73]];
  const membrane=new M(0xbeae94,.0214),wrap=new M(0xd3d6c8,.0214);
  B(230.104,689.12,.091,265.74,719.88,.175,path);
  crown(ring,13.337,zinc);
  perimeter(ring,(w,i)=>{
    const cut=[5,6,7,8,9].includes(i);
    const n=Math.ceil(w/(cut?1.714:3.39));
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n;
      B(a,-.083,.154,a+.153,.174,13.336,iron);
      for(let k=0;k<3;k++){
        const z=.175+k*4.385;
        B(a,-.071,z,b,.411,z+.239,stone);
        if(cut){
          if((k===1||k===2)&&i===7){
            panel(a+.15,b,.018,z+.23,z+4.39,wrap);
            for(const s of pair)rod(v(a,.019,z+(s<0?.3:4.38)),v(b,.022,z+(s>0?.3:4.38)),.032,iron,5);
          }else{
            lights(a+.15,b,z+.225,z+4.412,1,iron,.017,1.017);
            B(a,.053,z+2.73,b,.18,z+2.811,zinc);
          }
        }else{
          panel(a+.15,b,.012,z+.22,z+4.392,(k+j)%4?membrane:wrap);
          for(let p=a+.45;p<b;p+=.688) B(p,-.057,z+.227,p+.044,.02,z+4.38,zinc);
        }
      }
    }
  });
  for(const [x,y]of [[247.49,694.56],[259.54,704.723],[253.06,708.68]])roofUnit(x,y,13.373,3.92,2.52,1.515);
  place(v(228.503,689.335),Y.scale(-1),()=>{
    // Face the site boundary west, towards Madison.
    for(let j=0;j<12;j++){
      const a=-2.394*j;
      B(a-2.39,.024,.169,a,.156,2.237,j%3===1?graphite:iron);
      B(a-.066,-.029,.138,a+.017,.178,2.364,zinc);
      if(j===3||j===7)lightbox('KESKUS',a-1.184,-.032,.973,1.97,.592,white,black);
    }
  });
  for(const [x,y]of [[233.6,709.58],[237.16,713.23],[240.35,716.14]]){
    B(x,y,.197,x+2.44,y+1.633,1.394,cream);
    for(let i=0;i<4;i++)B(x+.039+i*.763,y-.048,.211,x+.131+i*.763,y+1.674,1.431,oak);
  }
  // Preserve the tower crane and older stone church east of this parcel.
  B(266.24,686.43,.072,307.01,717.506,.136,ash);
  for(let j=0;j<13;j++){
    const y=686.29+j*2.403;
    B(306.948,y,.112,307.109,y+2.399,2.381,j%4?iron:graphite);
    B(306.91,y,.101,307.182,y+.089,2.52,zinc);
  }
  for(const x of [279.17,286.12,292.05]){
    B(x,698.15,.144,x+2.386,704.12,2.675,graphite);
    for(let i=0;i<23;i++)B(x+2.376,698.15+i*.26,.32,x+2.44,698.225+i*.26,2.552,iron);
    B(x-.064,698.06,2.524,x+2.471,704.19,2.74,zinc);
  }
}

export function princeArthurStreet(){
  group('Prince Arthur Avenue / Huron, St George and Bedford');
  // Madison now has a continuous measured profile from the Bloor tie
  // at 750.66 through Lowther. Leave its 15 m transition and both walks
  // to the Annex generator. Keep the grass returns under the outer slabs.
  B(169.488,749.72,-.084,214.75,828.13,.082,grass);
  arthurVerge(grass);
  bedfordPaving();
  B(318.117,765.779,.094,719.23,775.497,.177,tar);
  const arms=[[318.36,3.85,748.55],[460.03,6.32,745.16],[664.19,4.37,bedfordLast]];
  for(const [x,r,y]of arms){
    B(x-r,y,.048,x+r,827.884,.186,tar);
    for(const s of pair){
      for(const [lo,hi]of x===318.36&&s<0?[[y,827.851]]:[[y,765.783],[775.527,827.851]]){
        const a=x+s*r,b=a+s*2.079;
        B(a,lo,.101,b,hi,.198,path);
        B(a,lo,.118,a+s*.187,hi,.231,stone);
        for(let p=lo+1.94;p<hi;p+=1.94)B(a,p,.189,b,p+.021,.202,ash);
      }
    }
    for(let p=y+1;p<825;p+=4.327)if(p<763||p>776)B(x-.053,p,.169,x+.052,p+2.15,.197,ochre);
  }
  for(const [l,r]of [[322.21,453.71],[466.35,659.82],[668.56,718.86]]){
    for(const y of [763.538,775.496]){
      // The TTC alley opening traverses the full width of this walk.
      const ttc=l===466.35&&y===763.538;
      const course=(a,b,z,m)=>ttc?arthurWalk(a,b,y,z,m):B(a,y,z===.202?.132:.193,b,y+2.234,z,m);
      course(l,r,.202,path);
      for(let x=l+1.84;x<r;x+=1.84)course(x,x+.018,.207,ash);
      for(let x=l+6.76;x<r;x+=35.913)pole(x,y+.512);
    }
    if(r-l>90){
      for(let i=0;i<Math.floor((r-l-15)/6.13);i++){
        if(i%3===2||i%7===5||i%11===3)continue;
        const x=l+10.975+i*6.13;
        if(Math.abs(x-532.1)>6&&Math.abs(x-593.1)>5)parked(x,774.354,.18,0);
      }
    }
  }
  for(const [x,y,l]of [[360.51,781.43,4.28],[420.644,781.98,11.173],[494.173,782.28,24.18],
    [540.86,784.239,8.192],[569.39,783.46,9.14],[598.91,791.53,12.47],[643.26,789.822,7.1]])
    shrubs(x,x+l,y,.102,.942);
  // Parking and planting in the gap behind the Huron church.
  B(325.47,699.78,.094,357.128,718.82,.141,tar);
  for(let j=0;j<11;j++){
    const x=326.578+2.635*j;
    B(x,700.86,.129,x+.066,706.177,.156,cream);
    if(j<10&&j!==7&&j!==2)parked(x+1.301,703.492,.151,Math.PI/2);
  }
  B(357.3,694.091,.071,410.108,728.766,.148,grass);
  walk([[361.54,721.54],[374.02,710.47],[399.51,700.65],[413.82,699.89]],1.629);
  shrubs(371.26,385.14,697.52,.166,.675);
  shrubs(365.56,371.355,725.314,.166,1.289);
  fence([357.317,699.68],[357.378,719.48]);
}

function terrace(a,b,z,depth,greenTiles=false){
  const rail=greenTiles?green:zinc;
  B(a,-depth,z-.137,b,.095,z+.052,pale);
  panel(a,b,-depth+.021,z+.09,z+1.054,glazing(-8));
  B(a,-depth-.03,z+1.041,b,-depth+.05,z+1.101,rail);
  for(const x of [a+.044,b-.044]){
    B(x-.035,-depth-.027,z+.017,x+.035,-depth+.05,z+1.06,rail);
    B(x-.033,-depth+.017,z+1.038,x+.033,.024,z+1.102,rail);
  }
  const n=Math.ceil((b-a)/1.612);
  for(let j=1;j<n;j++)panel(a+(b-a)*j/n-.021,a+(b-a)*j/n+.021,-depth-.013,z+.04,z+1.082,rail);
}

// 55 has individual balconies and staggered bay windows. Across the street
// the long ribbons of railings belong to the brown brick rental building.
function highrise(id,h,ring){
  const south=id===359580,tiled=id===356906;
  const count=south?11:tiled?11:18,base=south?3.632:tiled?3.071:3.516;
  const edge=south?walnut:tiled?green:brown,clad=tiled?buff:south?terracotta:walnut;
  crown(ring,h,edge);
  perimeter(ring,(w,i)=>{
    const [x,y]=ring[i],[xx,yy]=ring[(i+1)%ring.length],front=xx-x>.87*w,back=xx-x<-.87*w;
    const street=tiled?y-yy>.91*w:south?back:front;
    const side=Math.abs(y-yy)>.72*w;
    const narrow=south?w<2.02:w<4.6;
    if(narrow){
      panel(0,w,0,.021,h,clad);
      for(let k=0;k<count-1;k++){
        const z=base+k*(h-base)/(count-1);
        panel(0,w,-.013,z-.117,z+.066,edge);
      }
      return;
    }
    const columns=Math.max(1,Math.round(w/(tiled?3.812:south?4.437:4.005)));
    const bays=w/columns;
    for(let j=0;j<columns;j++){
      const a=j*bays,b=a+bays;
      const entry=street&&(id===356899?x<600&&j===columns-1:w>8&&j===Math.floor(columns/2));
      const pillar=Math.min(.68,bays*(side?.224:south?.093:.106));
      B(a,-.019,.051,a+pillar,.337,h,clad);
      if(entry&&bays>2.5){
        const mid=(a+pillar+b)/2;
        B(a+pillar,.036,.071,b,2.151,.171,stone);
        B(a+pillar,2.143,.143,b,2.246,base,lead);
        B(a+pillar,-.106,2.738,b,.326,base,clad);
        door(mid,.348,.175,2.088,2.578,iron);
        for(const [l,r]of [[a+pillar,mid-1.044],[mid+1.044,b]])panel(l,r,.374,.172,2.8,glazing(-6));
        B(a-.063,-2.217,2.685,b+.077,.44,2.817,tiled?green:lead);
        B(a-.078,-2.239,2.808,b+.077,-2.156,3.017,tiled?green:edge);
        for(const k of [a+.061,b-.061])rod(v(k,-2.072,.149),v(k,-2.072,2.776),.054,zinc,7);
      }else{
        const l=a+pillar,lo=side?.994:.602;
        panel(l,b,0,.061,lo,clad);
        lights(l,b,lo,base-.364,3,iron,.004,1.578);
        panel(l,b,0,base-.364,base,clad);
        if(tiled)for(let p=l+.1;p<b-.07;p+=.334)panel(p,p+.061,-.018,.101,lo,green);
      }
      for(let k=1;k<count;k++){
        const z=base+(k-1)*(h-base)/(count-1),hi=base+k*(h-base)/(count-1);
        const balcony=south?front&&w>=4.16&&xx<638.38:tiled?!side&&j%3!==0:!side;
        const l=a+pillar,r=b-.17;
        panel(l,b,0,z,z+(balcony?.233:.736),clad);
        panel(r,b,0,z,hi,clad);
        panel(l,r,0,hi-.374,hi,edge);
        lights(l,r,z+(balcony?.233:.736),hi-.374,south?3:2,iron,.046,.877);
        if((j*5+k*9+i)%7<3){
          const low=hi-.607-.132*((i+k+j)%5);
          panel(l+.07,r-.072,.39,low,hi-.37,(j+k)%2?pale:ash);
        }
        if(balcony)terrace(a+.02,b-.02,z,south?1.047:tiled?1.146:1.498,tiled);
      }
    }
    if(tiled)for(let k=0;k<count-1;k++){
      const z=base+k*(h-base)/(count-1);
      B(.022,-.11,z-.289,w-.027,.082,z-.107,green);
    }
  });
  if(tiled){
    walk([[469.474,794.91],[483.201,794.88]],2.243);
    place(v(483.159,794.775),Y.scale(-1),()=>{
      inscription('145 ST GEORGE',-1.494,-2.261,2.859,2.818,.139,pale);
      for(const l of [-8.21,2.865]){
        B(l,-1.092,.092,l+5.095,-.337,.674,buff);
        B(l-.021,-1.107,.622,l+5.108,-.297,.719,pale);
        shrubs(l+.222,l+4.883,-.643,.708,.521);
      }
    });
    roofUnit(487.771,797.552,h,5.63,2.758,1.747);
    roofUnit(498.13,798.882,h,4.044,2.453,1.605);
  }else if(south){
    // Terrace at the four townhouse doors.
    place(v(647.429,756.787),v(-1,0),()=>{
      for(let i=0;i<4;i++){
        const x=5.077+i*9.137;
        B(x-2.48,-2.964,.103,x+2.482,.103,.318,path);
        B(x-2.521,-2.966,.313,x-2.203,.111,1.047,walnut);
        B(x-2.521,-2.987,1.036,x-2.187,.109,1.128,pale);
        B(x-2.413,-2.956,.289,x-.571,-2.633,.904,walnut);
        shrubs(x-.047,x+2.126,-3.118,.124,.572);
        door(x,-.016,.313,1.437,2.389,lead);
        B(x-.836,-.641,2.687,x+.822,.213,2.825,lead);
      }
    });
    B(612.395,734.641,h-.118,641.963,748.887,h+.894,cream);
    B(619.116,735.361,h+.731,629.089,746.833,h+2.841,walnut);
    roofUnit(634.275,737.015,h+.894,4.917,3.411,1.116);
    for(const x of [602.91,603.916,605.124,611.318])roofUnit(x,732.512,h,1.016,1.135,.895);
  }else{
    // 360159 (mechanical penthouse). 360160 is the narrow projecting
    // porte-cochère. The old massing height there overlaps several floors.
    B(606.652,802.611,h-.099,627.948,809.39,58.939,brown);
    B(606.524,802.524,58.831,628.123,809.552,59.404,pale);
    for(let k=0;k<21;k++)panel(618.929,626.93,802.563,53.457+k*.18,53.528+k*.18,iron);
    roofUnit(620.531,804.014,59.41,4.227,3.669,1.271);
    B(613.603,783.174,3.018,619.543,794.084,3.431,cream);
    for(const x of [613.836,619.256])for(const y of [783.514,791.117])B(x-.106,y-.107,.127,x+.106,y+.114,3.028,lead);
    B(566.829,784.088,.089,645.096,790.332,.157,tar);
    B(565.24,784.873,.081,571.293,824.256,.153,tar);
    B(639.398,776.118,.067,645.605,789.996,.168,tar);
    B(613.037,777.981,.134,620.145,784.112,.184,path);
    B(613.6,790.313,.127,619.61,794.072,.182,path);
    for(const u of [588.1,591.3,594.5,597.7,600.9,604.1])shrubs(u,u+2.83,789.171,.15,.673);
    B(614.189,779.727,.181,618.878,782.249,.786,brown);
    B(614.132,779.674,.758,618.921,782.279,.873,cream);
    inscription('50',615.867,779.689,.274,1.286,.382,white);
  }
}

// Each gable keeps its own span and ridge direction. The original house at
// 27 Madison and the newer infill to its rear use separate measured plans.
const profiles={
  356911:[0,3,0,stone],356959:[1,2,2.2,terracotta],356979:[1,2,2.1,brick],
  356989:[0,3,0,brown],357026:[1,2,2.35,brown],357105:[1,2,1.84,walnut],
  357140:[-1,2,0,walnut],357338:[1,2,1.42,terracotta],359553:[-1,2,2.55,brick],
  359555:[-1,2,2.4,buff],359871:[0,4,0,buff],359872:[0,2,2.08,brown],
  359873:[0,2,1.94,terracotta],359893:[-1,2,2.161,brick],359896:[-1,2,2.033,walnut],
};
function houses(id,h,ring){
  const [facing,n,rise,m]=profiles[id],eaves=h-rise;
  const walls=ring.map(([x,y],i)=>{
    const [u,t]=ring[(i+1)%ring.length],w=Math.hypot(x-u,y-t);
    return {i,w,out:facing?facing*(t-y)/w:(u-x)/w};
  });
  const primary=walls.filter(d=>d.out>.82).sort((a,b)=>b.w-a.w)[0].i;
  crown(ring,eaves,lead,.157);
  // The entrance paths meet the walk while remaining outside the curb.
  const [px,py]=ring[primary],[qx,qy]=ring[(primary+1)%ring.length];
  const div=Math.max(1,Math.round(walls[primary].w/2.822)),f=id%2?.5/div:1-.5/div;
  const cx=px+(qx-px)*f,cy=py+(qy-py)*f;
  if(id!==356989&&id!==357140){
    const endX=!facing?cx:cx<220?214.01:cx<263?225.89:cx<318?312.346:cx<460?451.533:670.822;
    const endY=facing?cy:777.89;
    if(Math.hypot(cx-endX,cy-endY)>2.6){
      walk([[cx+facing*2.31,cy-(facing?0:2.31)],[endX,endY]],1.276,path,.164);
      if(facing){
        place(v(endX-facing*1.995,cy),Y,()=>{
          shrubs(-3.162,-1.031,0,.101,.737);
          shrubs(1.012,3.235,0,.101,.666);
        });
      }else shrubs(cx-4.047,cx-1.123,cy-.997,.093,.877);
    }
  }
  perimeter(ring,(w,i)=>{
    const front=primary===i;
    if(w<1.896||(w<3.663&&!front))return panel(0,w,0,.036,eaves,m);
    const bays=Math.max(1,Math.round(w/(front?2.822:3.574)));
    const trim=id%2?cream:stone;
    B(-.016,-.062,.053,w+.016,.238,.454,stone);
    for(let k=0;k<n;k++){
      const z=.444+(eaves-.444)*k/n,top=.444+(eaves-.444)*(k+1)/n;
      for(let j=0;j<bays;j++){
        const a=j*w/bays,b=(j+1)*w/bays,t=(a+b)/2,l=a+(b-a)*.201,r=b-(b-a)*.201;
        const entry=front&&!k&&j===(id%2?0:bays-1);
        panel(a,l,0,z,top,m);
        panel(r,b,0,z,top,m);
        if(entry){
          B(l-.141,-.571,.142,r+.139,.274,.471,stone);
          B(l-.18,-.892,.152,r+.187,-.517,.301,stone);
          door(t,.109,.467,r-l,2.172,lead);
          panel(l,r,.171,.467,2.64,oak);
          panel(l,r,0,2.637,top,m);
          B(l-.29,-1.01,2.766,r+.28,.163,2.927,slate);
          for(const x of [l-.058,r+.058])B(x-.053,-.812,.149,x+.052,-.709,2.764,trim);
        }else{
          const high=top-.517;
          panel(l,r,0,z,z+.664,m);
          panel(l,r,0,high,top,m);
          lights(l,r,z+.664,high,front?2:1,id%3?lead:green,.035,.652);
          B(l-.085,-.118,z+.581,r+.082,.128,z+.672,trim);
          if(front)B(l-.115,-.079,high,r+.109,.092,high+.131,trim);
        }
      }
    }
    if(front){
      const t=(id%2?.5:bays-.5)*w/bays;
      B(t-.744,-2.379,.078,t+.745,-.885,.174,path);
      if(w>4.3){
        for(const post of [.167,w-.147])B(post-.066,-.132,.052,post+.065,.026,eaves,lead);
        B(.014,-.142,eaves-.187,w-.012,.088,eaves-.077,trim);
        for(let j=.095;j<w-.104;j+=.259)B(j,-.117,eaves-.312,j+.113,.053,eaves-.196,trim);
      }
    }
    if(!front||rise===0)return;
    const depth=Math.min(9.1,w*.813);
    const a=v(-.088,-.164,eaves),b=v(w+.088,-.164,eaves),p=v(w*.459,-.164,h),d=Y.scale(depth);
    tri(a,b,p,m);
    tri(b.add(d),a.add(d),p.add(d),m);
    quad(a,p,p.add(d),a.add(d),slate);
    quad(p,b,b.add(d),p.add(d),graphite);
    for(const x of [a,b])rod(x,p,.094,trim,5);
    rod(p,p.add(d),.086,lead,6);
    panel(p.x-.507,p.x+.507,-.173,eaves+.236,eaves+.92,iron);
    B(p.x-.033,-.219,eaves+.211,p.x+.031,-.159,eaves+.952,trim);
    B(p.x-.637,-.261,eaves+.157,p.x+.637,-.119,eaves+.232,trim);
    B(w*.761,depth*.566,eaves,w*.761+.57,depth*.566+.698,h+.244,walnut);
    B(w*.761-.085,depth*.566-.098,h+.223,w*.761+.655,depth*.566+.794,h+.384,stone);
  });
  if(id===356959){
    // 180 St George, Zeta Psi corner tower.
    const turret=Array.from({length:12},(_,k)=>{
      const a=Math.PI*k/6;
      return [438.127+2.532*Math.cos(a),785.87+2.532*Math.sin(a)];
    });
    perimeter(turret,(w,i)=>{
      if(i===1||i===3||i===5||i===7||i===9||i===11){
        if(i===1||i>=7)for(const z of [1.288,4.205]){
          panel(.167,w-.168,-.056,z,z+1.729,iron);
          panel(.202,w-.203,-.086,z+.084,z+1.661,glazing(-7));
          B(w*.5-.024,-.111,z,w*.5+.029,-.062,z+1.78,lead);
          B(.099,-.146,z-.088,w-.097,.034,z+.054,stone);
        }
        panel(.198,w-.198,-.18,7.368,8.795,lead);
        panel(.251,w-.25,-.197,7.384,8.793,glazing(-7));
        B(w*.5-.026,-.223,7.377,w*.5+.025,-.182,8.814,stone);
        B(.141,-.249,7.242,w-.138,-.021,7.393,cream);
      }
    });
    rod(v(438.127,785.87,eaves),v(438.127,785.87,9.192),2.514,terracotta,12);
    rod(v(438.127,785.87,9.172),v(438.127,785.87,12.082),2.748,brick,12,.169);
    rod(v(438.127,785.87,11.916),v(438.127,785.87,12.497),.176,green,8,.068);
  }
}
export function northBackdrop(){
  parkette();
  yorkCourt();
  paulMartel();
  estonianCentre();
  princeArthurStreet();
  for(const [id,h,name,ring]of blocks){
    group('Bloor north / '+name+' '+id);
    if(id===359580||id===356906||id===356899)highrise(id,h,ring);
    else houses(id,h,ring);
  }
}
export { northBackdrop as previewGroup };
