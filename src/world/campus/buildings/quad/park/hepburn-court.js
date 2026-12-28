import { B,M,v,Z,segment,group,quad,rod,letters,aluminium,metal,light,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { hedge } from '../../design.js';
import { flank,cap,satin,deep,nickel,carbon,joint,bronze } from './mac-stone.js';
const floor=new M(0xc2bbb1,.0216),granite=new M(0x9d968d,.0216),
  soil=new M(0x493729,.0217), lawn=new M(0x697d4a,.0217),strip=new M(0x51544a,.0214),
  stone=new M(0x978e85,.0216),blue=new M(0x256392,.45), enamel=new M(0x25565b,.46),
  red=new M(0xbb2d23,.41),white=new M(0xf7f1dc,.32), tile=new M(0xb4aea5,.0214),mist=new M(0x49554d,.37);
// The bright trees on either side of 80 Grosvenor are young flowering
// trees. The longer row beside the ramp is already in leaf in May.
export const hepburnTrees=[[1171.16,-184.516,.386],[1171.354,-190.39,.354],
  [1197.557,-198.025,.42],[1180.32,-198.626,.37],[1169.323,-166.531,.541],
  [1169.591,-161.041,.578],[1169.138,-156.734,.516],[1168.331,-133.42,.676]];
function gutter(a,b,z,y){
  B(a,y-.064,z-.043,b,y+.069,z,deep);
  for(let i=0;i<8;i++)B(a,y-.058+i*.014,z-.011,b,y-.051+i*.014,z+.008,satin);
}
function slab(x,y,u,t,h,width,length){
  B(x,y,.102,u,t,h,floor);
  for(let i=x+width;i<u-.112;i+=width)B(i,y,h-.013,i+.015,t,h+.004,granite);
  for(let j=y+length;j<t-.1;j+=length)B(x,j,h-.013,u,j+.014,h+.005,granite);
}
function bollard(x,y){
  const a=v(x,y,.18);
  rod(a,a.add(Z.scale(.079)),.117,deep,11);
  rod(a.add(Z.scale(.062)),a.add(Z.scale(.913)),.103,satin,12);
  rod(a.add(Z.scale(.812)),a.add(Z.scale(.857)),.106,red,11);
  rod(a.add(Z.scale(.894)),a.add(Z.scale(.943)),.102,aluminium,11,.082);
  block(x-.11,y-.114,x+.106,y+.109);
}
function lamp(x,y){
  const a=v(x,y,.189);
  rod(a,a.add(Z.scale(.323)),.112,carbon,9);
  rod(a.add(Z.scale(.321)),a.add(Z.scale(4.332)),.071,metal,8);
  B(x-.468,y-.117,4.491,x+.089,y+.101,4.633,metal);
  B(x-.426,y-.093,4.463,x-.076,y+.09,4.49,new M(0xffedbe,1.26));
  block(x-.083,y-.086,x+.091,y+.094);
  emitter(v(x-.281,y,4.337),4.814,33,0xffe8cf);
}
function hydrant(x,y){
  rod(v(x,y,.124),v(x,y,.304),.208,mist,11);
  rod(v(x,y,.282),v(x,y,.901),.116,enamel,12);
  for(const h of [.412,.855])rod(v(x,y,h),v(x,y,h+.048),.16,enamel,12);
  rod(v(x,y,.891),v(x,y,.991),.125,enamel,11,.055);
  for(let i=0;i<8;i++){
    const p=v(x+.131*Math.cos(i*.786),y+.131*Math.sin(i*.786),.897);
    rod(p,p.add(Z.scale(.031)),.014,aluminium,6);
  }
  rod(v(x-.238,y,.678),v(x+.24,y,.678),.075,enamel,8);
  rod(v(x,y-.245,.632),v(x,y-.075,.632),.105,enamel,8);
  rod(v(x,y,1.032),v(x,y,1.496),.117,new M(0xa53728,.379),11);
  for(const z of [1.073,1.214,1.359])rod(v(x,y,z),v(x,y,z+.079),.121,carbon,12);
  rod(v(x,y,.916),v(x,y,1.104),.037,metal,7);
  block(x-.178,y-.167,x+.176,y+.179);
}
function blade(){
  const x=1177.673,y=-203.831;
  const at=h=>v(x+.071*(h-.21),y,h);
  const f=segment([1178.715,-203.843],[1177.002,-203.916]);
  rod(at(.158),at(3.989),.041,nickel,7);
  rod(at(.159),at(.418),.067,metal,7);
  f.ledge(.119,1.447,3.557,3.857,-.021,.039,blue);
  f.ledge(.144,1.423,3.858,3.893,-.024,.041,white);
  f.ledge(.172,1.391,3.893,3.929,-.024,.046,blue);
  letters(f,'GROSVENOR ST',.785,3.632,1.086,.123,.051,white);
  for(const h of [2.532,3.011]){
    f.ledge(.663,1.029,h,h+.456,-.014,.049,white);
    f.panel(.694,.997,h+.032,h+.416,.057,blue);
  }
  letters(f,'P',.843,3.098,.169,.228,.061,white);
  for(const [a,b] of [[.786,.823],[.879,.94]]){
    f.ledge(a,b,1.196,2.493,-.142,-.066,metal);
    f.ledge(a-.052,b+.049,1.859,2.471,-.049,.079,deep);
  }
  block(x-.091,y-.081,x+.157,y+.089);
}
function planting(){
  // The May recording places the paired slim light fittings west of
  // the ramp and a low lawn directly in front of the open colonnade.
  B(1165.112,-192.691,.086,1174.787,-115.247,.178,lawn);
  B(1179.576,-199.59,.159,1199.689,-193.181,.184,lawn);
  B(1165.273,-198.72,.05,1168.111,-192.808,.196,soil);
  for(const x of [1170.724,1174.047,1177.317])bollard(x,-199.886);
  for(const x of [1182.216,1186.777,1190.917])bollard(x,-200.14);
  // Reflecting back across the twin rows from Surrey, the dark objects
  // on the verge are the slender light bases, not extra gatehouses.
  for(const y of [-187.814,-175.628,-163.34,-151.353,-139.034])lamp(1166.773,y);
  for(const [x,y] of hepburnTrees){
    rod(v(x,y,.182),v(x,y,.218),.543,soil,10);
    block(x-.093,y-.104,x+.097,y+.109);
  }
  for(const [x,y,u,t] of [[1165.399,-164.776,1165.19,-151.44],
    [1166.411,-134.54,1165.823,-120.04],[1201.073,-174.92,1201.329,-148.13]]){
    hedge(v(x,y,.178),v(u,t,.179),1.259,.743,0x587449,12);
    block(x-.41,y-.181,u+.408,t+.2);
  }
}
export function grosvenorSouth(){
  group('格罗夫纳街八十号南院 · 80 Grosvenor south court');
  slab(1165.257,-200.186,1200.638,-192.076,.176,1.82,1.804);
  slab(1166.217,-204.118,1201.83,-199.991,.184,1.68,1.921);
  slab(1199.885,-200.473,1204.673,-143.119,.185,1.581,1.738);
  slab(1174.155,-192.764,1200.234,-186.752,.186,1.587,1.477);
  slab(1172.946,-186.3,1175.382,-106.283,.182,1.211,1.628);
  gutter(1167.279,1198.817,.186,-199.663);
  gutter(1175.1,1199.93,.187,-192.662);
  planting();
  blade();
  hydrant(1188.339,-203.548);
}
