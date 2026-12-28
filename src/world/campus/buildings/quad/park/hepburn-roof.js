// The rectangular north penthouse is set inside an access walk. A
// roof ladder descends its south wall. No second rooftop box appears
// in the 2024 or 2025 overhead despite the old air-handling footprint.
import { M,B,v,segment,faces,plate,rod,group,metal,aluminium,rectangle,quad } from '../../park-east/common.js';
import { pale,flank,joint,nickel,deep,satin,carbon,limestone } from './mac-stone.js';
const body=new M(0x686867,.36),screen=new M(0x414441,.37),
 seam=new M(0xb3afa6,.0219),felt=new M(0xd1cbc0,.0219),strip=new M(0xb4b4ab,.0219),
 cap=new M(0xdbd4c3,.0219),weld=new M(0x9d9e99,.0219),steel=new M(0xb2b5b1,.55);
export const hepburnDeck=48.174;
const z=hepburnDeck,top=53.817;
const motor=[[1179.923,-129.47],[1179.981,-116.344],[1192.562,-116.206],[1192.867,-129.262]];
function vent(f,i){
  f.ledge(-.022,f.width+.014,z-.333,z+.438,-.364,.143,flank);
  f.ledge(.001,f.width-.003,z+.398,top-.09,-.191,-.011,carbon);
  const n=i===1?11:10;
  for(let j=0;j<n;j++){
    const x=j*f.width/n,w=f.width/n;
    f.ledge(x,x+.045,z+.412,top-.131,-.031,.046,nickel);
    const outlet=i===1||i===0&&j>6||i===3&&(j===0||j===1);
    if(!outlet)f.ledge(x+.058,x+w-.027,z+.591,top-.181,-.018,.014,body);
    else{
      for(let k=0;k<23;k++){
        const y=z+.654+.201*k;
        f.ledge(x+.067,x+w-.053,y,y+.094,-.014,.063,screen);
      }
    }
  }
  f.ledge(0,f.width,z+.397,z+.629,-.226,.054,deep);
  f.ledge(-.029,f.width+.029,top-.169,top,-.258,.124,limestone);
  f.ledge(-.062,f.width+.041,top-.038,top+.074,-.299,.146,steel);
  if(i===2){
    f.ledge(6.178,7.736,z+.273,z+2.612,.017,.101,nickel);
    f.ledge(6.269,7.652,z+.322,z+2.475,.089,.133,body);
    rod(f.at(7.439,z+1.136,.177),f.at(7.439,z+1.429,.177),.024,steel,6);
    for(let j=0;j<2;j++)f.ledge(6.167,7.834,z+.028,z+.313-.151*j,.034+.42*j,.521+.42*j,flank);
    f.ledge(6.797,7.189,z+2.846,z+3.109,.019,.217,metal);
  }
  if(i!==3)return;
  // Six hoop sections above the first ten rungs, then turn onto the top.
  const x=6.597;
  for(const u of [x-.359,x+.358]){
    rod(f.at(u,z+.042,.338),f.at(u,top+.916,.338),.032,steel,7);
    rod(f.at(u,top+.916,.338),f.at(u,top+.916,-.326),.031,steel,7);
    rod(f.at(u,top+.916,-.326),f.at(u,top+.073,-.326),.032,steel,7);
    for(const h of [z+.587,z+2.462,z+4.151,top-.219])rod(f.at(u,h,.071),f.at(u,h,.334),.03,nickel,6);
  }
  for(let j=0;j<18;j++){
    const y=z+.272+j*.311;
    rod(f.at(x-.344,y,.346),f.at(x+.344,y,.346),.029,steel,6);
  }
  const at=(t,h)=>f.at(x+.471*Math.cos(t),h,.193+.797*Math.sin(t));
  for(let j=0;j<6;j++){
    const h=z+2.277+j*.706;
    for(let i=0;i<10;i++)rod(at(i*Math.PI/10,h),at((i+1)*Math.PI/10,h),.014,nickel,5);
  }
  for(let i=1;i<=5;i++)rod(at(i*Math.PI/6,z+2.272),at(i*Math.PI/6,z+5.833),.011,nickel,5);
  for(let j=0;j<7;j++)f.ledge(x-.692,x+.691,z+.023,z+.067,.192+.481*j,.634+.481*j,seam);
}
function pads(f){
  const at=(x,d,y)=>f.at(x,y,-d);
  const d0=6.127,d1=76.482;
  f.ledge(3.412,21.596,z-.011,z+.042,-d1,-d0,strip);
  f.ledge(3.848,21.169,z+.024,z+.052,-d1+.428,-d0-.421,cap);
  for(const u of [3.529,21.368]){
    for(let k=0;k<76;k++)f.ledge(u-.122,u+.123,z+.032,z+.061,-d0-.914*k-.853,-d0-.914*k-.027,body);
  }
  for(let j=0;j<26;j++){
    const x=.363+j*.949;
    f.ledge(x,x+.021,z-.013,z+.013,-85.944,-.619,seam);
    if(x>3.876&&x<21.062)f.ledge(x,x+.021,z+.041,z+.059,-75.918,-6.882,weld);
  }
  for(let j=0;j<4;j++){
    const d=7.748+j*17.298;
    f.ledge(4.038,21.099,z+.041,z+.059,-d-.02,-d,weld);
  }
  for(const x of [3.188,21.878]){
    for(let j=0;j<29;j++){
      const d=7.251+j*2.601;
      if(d>41.697&&d<45.427)continue;
      rod(at(x,d,z-.017),at(x,d,z+.103),.161,joint,8);
      rod(at(x,d,z+.083),at(x,d,z+.249),.069,satin,7);
      rod(at(x,d,z+.222),at(x,d,z+.278),.111,metal,7);
    }
    for(const d of [42.175,44.317])for(const offset of [-.717,-.359,0,.359,.717]){
      const q=x+offset;
      f.ledge(q-.151,q+.129,z+.029,z+.159,-d-.117,-d+.11,seam);
      rod(at(q,d,z+.158),at(q,d,z+.417),.061,metal,7);
      rod(at(q,d,z+.386),at(q,d,z+.451),.093,steel,7);
    }
  }
  for(const x of [10.39,11.879,13.531,15.139]){
    for(const d of [6.419,77.228]) {
      f.ledge(x-.432,x+.44,z+.038,z+.145,-d-.51,-d+.531,weld);
      for(const m of [-.297,.273]){
        rod(at(x,d+m,z+.121),at(x,d+m,z+.361),.124,nickel,7);
        rod(at(x,d+m,z+.338),at(x,d+m,z+.424),.158,steel,7);
      }
    }
  }
}
export function hepburnRoof(plan){
  group('赫本楼检修梯和北机房 · Hepburn ladder and north plant');
  plate(plan,z,felt);
  const end=segment(plan[3],plan[0]);
  pads(end);
  plate(motor,top-.091,felt);
  faces(motor,vent);
  B(1180.412,-128.919,top-.116,1192.278,-116.685,top-.037,seam);
  B(1180.611,-128.729,top-.063,1192.102,-116.901,top-.019,cap);
  for(let j=0;j<12;j++)B(1180.801,-128.381+j*.955,top-.038,1191.934,-128.365+j*.955,top-.009,seam);
  B(1184.892,-127.939,top-.026,1186.384,-126.918,top+.173,body);
  B(1184.833,-127.997,top+.129,1186.472,-126.861,top+.224,steel);
}
