// The glazed return behind the garage's entrance lane is a low,
// grey-walled service room visible left of the ramp in clip 25, 713 s.
import { M,B,v,Z,segment,quad,faces,rod,plate,group,metal } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { pale,deep,joint,flank,nickel,satin,carbon } from './mac-stone.js';
const plaster=new M(0x858487,.0214), g=new M(0x8b9aa2,-6),black=new M(0x242527,.39),
 glassbase=new M(0x4b5251,.36),light=new M(0xeac6a6,1.39),fix=new M(0xd1d3cc,.46),
 seal=new M(0x313433,.39),sand=new M(0xb0a89f,.0216),weld=new M(0xadaea6,.0219),grey=new M(0x555559,.0214),
 felt=new M(0x989b98,.0219),cement=new M(0x9f9b94,.0214);
const plan=[[1160.822,-25.782],[1160.57,-7.582],[1165.903,-7.523],[1166.194,-25.695]];
function front(f){
  const w=f.width;
  f.ledge(0,w,.101,.731,-.353,.027,plaster);
  f.ledge(0,w,2.292,3.227,-.349,.021,plaster);
  f.ledge(0,w,.729,.826,-.397,.108,nickel);
  f.ledge(-.014,.416,.622,2.441,-.39,.021,plaster);
  f.ledge(w-.441,w+.007,.616,2.453,-.409,.029,plaster);
  f.ledge(.352,w-.361,.613,.795,-3.655,-.137,glassbase);
  f.ledge(.308,w-.38,2.216,2.366,-3.772,-.131,deep);
  f.panel(.373,w-.381,.636,2.361,-3.781,glassbase);
  for(let j=0;j<3;j++) {
    const a=.365+j*(w-.734)/3,b=a+(w-.734)/3;
    f.panel(a,b,.742,2.381,-.149,g);
    f.ledge(a-.023,a+.024,.769,2.298,-.217,-.033,carbon);
    f.ledge(a-.014,a+.017,.81,2.263,-.039,-.028,nickel);
  }
  f.ledge(.392,w-.368,2.244,2.308,-.147,-.028,black);
  f.ledge(.376,w-.357,.805,.878,-.198,-.027,black);
  f.ledge(.346,w-.354,.798,1.142,-2.984,-2.37,carbon);
  f.ledge(w-.895,w-.612,1.13,1.52,-2.897,-2.712,nickel);
  for(const x of [w*.39,w*.681]){
    f.ledge(x-.253,x+.221,2.661,2.847,.014,.183,black);
    f.ledge(x-.211,x+.183,2.639,2.673,.033,.158,light);
  }
}
function screen(f){
  const end=f.width,turn=f.n.x>.9;
  if(f.n.y>.92)front(f);
  else if(turn){
    f.ledge(.012,2.638,.072,.842,-.279,.018,plaster);
    f.ledge(.024,2.614,2.308,3.241,-.277,.027,plaster);
    f.ledge(2.577,end,.049,3.248,-.259,.019,plaster);
    f.ledge(0,.361,.081,3.242,-.312,.016,plaster);
    f.ledge(.291,2.712,.798,.863,-.611,.087,carbon);
    f.panel(.307,2.642,.818,2.384,-.103,g);
    for(const x of [.41,1.469,2.577])f.ledge(x-.031,x+.026,.82,2.312,-.17,-.034,black);
    f.ledge(.322,2.643,2.227,2.342,-.236,.021,carbon);
    f.panel(.317,2.708,.676,2.333,-2.399,glassbase);
    f.ledge(4.216,5.662,.202,2.628,.014,.072,black);
    f.ledge(4.31,5.569,.246,2.549,.016,.084,nickel);
    rod(f.at(4.678,1.111,.101),f.at(4.678,1.342,.109),.023,fix,5);
  } else f.ledge(0,end,.059,3.237,-.274,.022,plaster);
  f.ledge(0,end,3.223,4.282,-.182,.051,seal);
  for(let i=0;i<end-.013;i+=.136)f.ledge(i,i+.047,3.223,4.281,.027,.109,black);
  f.ledge(-.011,end+.009,4.268,4.381,-.181,.13,nickel);
  f.ledge(.021,end-.016,3.134,3.246,-.087,.087,deep);
  if(f.n.y>.92) {
    const a=[f.at(.112,.102,.237),f.at(.112,2.024,.235),
      f.at(.414,2.513,.247),f.at(.414,3.236,.26)];
    for(let j=1;j<a.length;j++)rod(a[j-1],a[j],.043,black,7);
  }
}
function apron(){
  // Three separate ground panels preserve the full graded opening.
  const sidewalk=segment([1149.854,-7.214],[1160.175,-7.048]);
  sidewalk.ledge(-8.23,.014,.048,.163,-39.749,6.046,sand);
  sidewalk.ledge(10.3,17.56,.036,.168,-39.531,6.007,sand);
  sidewalk.ledge(-.022,10.351,.047,.164,1.604,6.038,sand);
  sidewalk.ledge(0,.413,.049,.153,-38.989,1.649,cement);
  sidewalk.ledge(9.879,10.353,.049,.153,-38.986,1.658,cement);
  for(let d=.537;d<38.521;d+=1.628){
    sidewalk.ledge(-8.169,-.028,.145,.172,-d,-d+.013,joint);
    sidewalk.ledge(10.322,16.203,.146,.174,-d,-d+.013,joint);
  }
  for(const u of [-5.98,-3.965,-1.99,11.347,13.329,15.373])
    sidewalk.ledge(u,u+.015,.141,.172,-38.562,1.694,joint);
  for(let i=0;i<4;i++){
    const u=10.579+i*1.377;
    const at=h=>sidewalk.at(u,h,.946);
    rod(at(.153),at(1.038),.119,satin,13);
    rod(at(1.026),at(1.084),.119,metal,13,.091);
    rod(at(.916),at(.968),.122,new M(0xb13d2c,.47),12);
    const q=at(0);
    block(q.x-.135,q.y-.134,q.x+.131,q.y+.139);
  }
  sidewalk.ledge(0,.421,.115,.245,.01,1.701,cement);
  sidewalk.ledge(9.847,10.323,.11,.261,.009,1.717,cement);
}
export function gatehouse(){
  group('韦尔斯利街装卸值班室 · Wellesley receiving office');
  apron();
  faces(plan,screen);
  block(1160.736,-25.641,1165.91,-7.558);
  plate(plan,4.205,felt);
  plate(plan,3.115,grey,true);
  for(let y=-25.471;y< -7.858;y+=1.226)B(1160.856,y,4.189,1165.837,y+.018,4.213,weld);
  B(1161.284,-16.615,4.19,1163.801,-13.854,4.343,metal);
  B(1161.477,-16.482,4.339,1163.682,-13.976,4.484,felt);
  for(let i=0;i<10;i++)B(1161.571,-16.277+.227*i,4.449,1163.564,-16.152+.227*i,4.529,nickel);
  rod(v(1164.763,-24.197,4.197),v(1164.763,-24.197,4.561),.128,carbon,8);
  rod(v(1164.763,-24.197,4.522),v(1164.763,-24.197,4.646),.224,nickel,8);
}
