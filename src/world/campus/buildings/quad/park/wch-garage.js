// Impark underground ramp. The L-shaped canopy appears in the municipal
// set as T139919, separately from the two full-height hospital ranges.
import { M, B, rod, v, segment, letters, aluminium, zinc, metal, ash, charcoal, lamp,
  emitter, plate, rectangle, faces, light } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { stair, stairRails, parkStairs } from './entries.js';
import { curtain, stone, strip, slats, silver, warm, clear, lining, seam,
  limestone, white, ceiling, lacquer, lightbox } from './wch-shell.js';
const safety=new M(0xd8a128,.36),direction=new M(0x224735,.31),stop=new M(0xc42e29,.33),
  rate=new M(0x148583,.31),back=new M(0x514e49,.37),grey=new M(0xa19688,.29),
  directory=new M(0x1f4c64,.347),steel=new M(0xacafa6,.46),
  asphalt=new M(0x5e5e5e,.0222),running=new M(0x878681,.0214);
const y=-304.342;
const facade=segment([1297.36,y],[1261.08,y]);
const toU=x=>1297.36-x;
function parkingArrow(f,u,z,r,enter,d) {
  const disc=(size,s,m)=>rod(f.at(u,z,s-.012),f.at(u,z,s),size,m,16);
  disc(r,d,white);
  disc(r*.883,d+.014,enter?direction:stop);
  if(enter) {
    f.line(u+.018,z+r*.672,u+.018,z-r*.459,d+.027,-.032,white);
    f.line(u+r*.534,z+r*.112,u,z-r*.571,d+.029,-.031,white);
    f.line(u,z-r*.563,u-r*.512,z+r*.094,d+.029,-.03,white);
  }else f.panel(u-r*.713,u+r*.717,z-.031,z+.031,d+.024,white);
}
function shutter(x,enter) {
  const f=facade,u=toU(x);
  const a=u-1.878,b=u+1.878,z=.173,t=2.593;
  f.panel(a,b,z,t,-.596,charcoal);
  for(const x of [a,b])f.ledge(x-.091,x+.091,z,t,-.668,.002,seam);
  f.ledge(a,b,t-.046,t+.07,-.627,.044,zinc);
  f.ledge(a,b,z,z+.044,-.671,.04,zinc);
  for(let j=1;j<4;j++)f.panel(a+j*.941-.012,a+j*.941+.013,z,t,-.582,metal);
  for(let i=1;i<12;i++)f.panel(a,b,z+.201*i,z+.016+.201*i,-.579,metal);
  f.ledge(a-.091,b+.091,t,t+.466,-.035,.084,back);
  f.ledge(a-.048,b+.048,t-.038,t+.002,-.068,.107,aluminium);
  if(enter) {
    letters(f,'ENTRANCE',u+1.109,t+.166,1.283,.158,.105,white);
    parkingArrow(f,u+.186,t+.231,.176,true,.119);
    letters(f,'6 8  2.1 M CLEARANCE',u-.967,t+.177,1.56,.114,.123,white);
    for(const x of [u-.327,u-.516,u-.603])f.panel(x,x+.014,t+.263,t+.332,.128,white);
    f.panel(u-.729,u-.712,t+.139,t+.322,.127,white);
  }else{
    letters(f,'ONE WAY TRAFFIC',u+.862,t+.173,1.794,.145,.113,white);
    parkingArrow(f,u-.199,t+.229,.171,false,.131);
    letters(f,'DO NOT ENTER',u-1.168,t+.17,1.276,.132,.114,white);
    f.ledge(u-.239,u-.149,t+.467,t+.552,-.02,.145,metal);
    rod(f.at(u-.194,t+.493,.135),f.at(u-.195,t+.493,.184),.035,charcoal,7);
  }
}
function bollard(x,Y,wide=false) {
  const r=wide?.123:.094;
  B(x-r-.056,Y-r-.051,.172,x+r+.056,Y+r+.049,.198,zinc);
  rod(v(x,Y,.189),v(x,Y,1.438),r,steel,10);
  rod(v(x,Y,1.423),v(x,Y,1.451),r+.006,silver,10);
  block(x-r,Y-r,x+r,Y+r);
}
function rates() {
  const f=facade,u=toU(1273.111);
  f.ledge(u-.404,u+.403,1.129,2.856,-.037,.15,white);
  f.panel(u-.394,u+.394,1.318,2.673,.159,rate);
  letters(f,'IM PARK',u-.172,2.736,.343,.052,.173,metal);
  letters(f,'WCH',u+.248,2.717,.204,.081,.172,directory);
  letters(f,'MONDAY TO FRIDAY',u,2.513,.692,.063,.176,white);
  letters(f,'SATURDAY  SUNDAY',u,1.966,.704,.066,.174,white);
  for(const z of [2.424,2.332,2.246,1.854,1.766]) {
    f.panel(u-.356,u-.198,z,z+.014,.172,white);
    for(const [a,b] of [[-.122,-.044],[.018,.102],[.112,.316]])f.panel(u+a,u+b,z,z+.013,.172,white);
  }
  for(const z of [1.596,2.121])f.panel(u-.36,u+.36,z,z+.008,.171,white);
  const p=toU(1277.849);
  f.ledge(p-.034,p+.042,3.453,4.344,-.036,1.036,back);
  for(const z of [3.529,4.268])rod(f.at(p,z,0),f.at(p,z,.321),.035,metal,7);
  const sign=segment([1277.812,y-1.035],[1277.812,y-.289]);
  for(const g of [sign,segment([1277.893,y-.289],[1277.893,y-1.035])]) {
    rod(g.at(.371,4.001,.002),g.at(.371,4.002,.03),.246,white,16);
    rod(g.at(.371,4.002,.032),g.at(.371,4.002,.055),.224,direction,16);
    letters(g,'P',.362,3.877,.227,.256,.064,white);
    letters(g,'PARKING',.364,3.556,.559,.074,.054,white);
  }
}
function serviceDoor(p,vent) {
  const f=facade,u=toU(p.x),h=p.base+p.rise*p.count;
  f.ledge(u-.673,u+.673,h-.047,h+2.504,.009,.079,back);
  f.ledge(u-.604,u+.604,h,h+2.455,.075,.122,grey);
  f.ledge(u-.581,u-.532,h+.819,h+1.259,.122,.219,zinc);
  f.panel(u-.158,u+.157,h+1.226,h+1.7,.137,back);
  letters(f,'NO',u,h+1.555,.184,.084,.153,white);
  letters(f,'ENTRY',u,h+1.344,.253,.068,.154,white);
  if(vent)for(let j=0;j<6;j++)f.ledge(u-.499,u+.503,h+2.023+j*.057,h+2.057+j*.057,.11,.149,metal);
  stair(p,running,safety);
  stairRails(p,aluminium,.85,vent?[1]:[-1,1]);
}
function soffit() {
  const p=[[1253.815,-307.244],[1253.815,-299.94],[1261.088,-299.94],
    [1261.088,-304.36],[1283.423,-304.36],[1283.423,-307.244]];
  plate(p,6.2,ceiling);
  plate(p,5.433,silver,true);
  faces(p,(f,i)=>{
    f.panel(0,f.width,5.433,6.199,0,i===5?back:silver);
    f.ledge(0,f.width,6.176,6.228,-.092,.035,aluminium);
    for(let u=1.48;u<f.width;u+=1.48)f.panel(u,u+.017,5.441,6.17,.012,zinc);
  });
  const sign=segment([1283.423,-307.244],[1253.815,-307.244]);
  sign.ledge(1.737,15.031,5.435,6.193,-.023,.087,directory);
  letters(sign,'WOMENS COLLEGE HOSPITAL',8.401,5.647,12.615,.358,.12,white);
  sign.panel(12.147,12.187,5.949,6.035,.123,white);
  B(1254.671,-306.742,.136,1255.284,-306.052,5.527,lining);
  block(1254.671,-306.742,1255.284,-306.052);
  B(1261.03,-305.234,.123,1261.676,-304.188,5.497,limestone);
  for(let j=1;j<20;j++) {
    const x=1253.814+j*1.48;
    B(x,-307.206,5.421,x+.018,j<=4?-299.96:-304.347,5.438,zinc);
    if(j%2===0) {
      rod(v(x-.342,-305.743,5.391),v(x-.342,-305.743,5.439),.109,lamp,8);
    }
  }
  for(const t of [-305.872,-304.385,-302.925,-301.436])
    B(1253.838,t,5.418,t>y?1261.086:1283.401,t+.017,5.448,zinc);
  emitter(v(1274.425,-305.692,5.145),9.84,22,0xffe0c7);
}
export function garage() {
  // The wing is highest on the west, so the inner canopy edge returns
  // towards the glazed podium for the last 7.27 metres.
  const f=facade;
  B(1253.282,-310.487,.099,1297.732,y+.407,.172,running);
  B(1268.231,-310.481,.172,1277.961,-303.725,.18,asphalt);
  B(1268.431,y,.155,1277.767,y+.628,.166,running);
  stone(f,0,f.width,3.046,3.506,limestone,1.72,.486);
  stone(f,0,20.057,.135,3.046);
  stone(f,23.813,24.688,.149,3.046);
  stone(f,28.444,f.width,.122,3.046);
  stone(f,0,19.846,3.497,5.671);
  strip(f,19.846,27.71,3.526,5.686,4,[1,2],true);
  stone(f,27.71,f.width,3.501,5.691);
  // A tall pair of rectangular slots in the stone above the canopy.
  stone(f,0,14.919,5.663,10.933);
  strip(f,14.919,19.84,5.704,10.934,3,[1],true);
  stone(f,19.84,22.019,5.672,10.935);
  strip(f,22.019,27.666,5.709,10.932,3,[],true);
  stone(f,27.666,f.width,5.679,10.935);
  for(const [a,b] of [[14.919,19.84],[22.019,27.666]])
    f.ledge(a,b,7.903,8.044,-.235,.027,zinc);
  soffit();
  shutter(1270.794,false);
  shutter(1275.425,true);
  rates();
  for(const x of [1268.282,1272.821,1273.536,1277.881])
    bollard(x,-304.895);
  for(const x of [1274.846,1275.925])bollard(x,-306.282,true);
  B(1274.864,-306.346,1.216,1275.358,-306.114,1.309,zinc);
  B(1275.297,-306.48,1.142,1275.407,-306.135,1.472,steel);
  serviceDoor(parkStairs.wchServiceW,false);
  serviceDoor(parkStairs.wchServiceE,true);
  const west=toU(1264.837);
  f.ledge(west-.867,west+.871,.256,2.645,.008,.067,grey);
  for(const p of [west-.79,west,west+.79])f.ledge(p-.028,p+.03,.316,2.652,.058,.109,zinc);
  slats(f,west-.744,west+.742,1.941,2.449,2);
  f.ledge(west+.921,west+1.231,1.391,1.821,.013,.104,directory);
  B(1261.154,y+.637,.163,1297.356,y+1.96,.286,lining);
  block(1261.113,y+.032,1297.355,-227.569);
}
