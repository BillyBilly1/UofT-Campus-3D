// North loading lane. SpotHero's view past the Rolltation entrance
// locates the signs, the yellow guard post and two parking indicators.
// The gate at the end and what is hidden beyond the crest are estimates.
import { B, M, v, pole, segment, letters, rod, emitter, quad } from '../../park-east/common.js';
import { bayDrive as g,garageLevel as grade } from '../../../../../simulation/campus/quad-wellesley.js';
import { grain,precast,aluminium,rubber } from './bay-office.js';
const grey=new M(0x787677,.0214),asphalt=new M(0x474546,.0222),patch=new M(0x585356,.0222),
  yellow=new M(0xdca923,.31),red=new M(0xa1362c,.31),green=new M(0x73cf7a,1.56),
  board=new M(0x262732,.34),chalk=new M(0xdfd6bb,.34),lamp=new M(0xffe4b7,1.57);
const x=g.east,y=g.south,w=g.width,b=x-g.length,z=grade(g.length),cap=1.108;
const at=(d,u,h=0)=>v(x-d,y+u,grade(d)+h);
const east=d=>segment([x-d,y+w],[x-d,y]);
function drive(){
  const lengths=[-.041,0,2.714,g.cover,18.971,20.582,g.length];
  for(let i=1;i<lengths.length;i++){
    const a=lengths[i-1],d=lengths[i];
    quad(at(d,0),at(a,0),at(a,w),at(d,w),asphalt);
    for(const s of [.262,w-.549]){
      quad(at(d,s,.143),at(a,s,.143),at(a,s+.289,.143),at(d,s+.289,.143),grey);
      const k=s<1?s+.289:s;
      quad(at(d,k,-.035),at(a,k,-.035),at(a,k,.144),at(d,k,.144),grain);
      quad(at(d,k,.144),at(a,k,.144),at(a,k,-.035),at(d,k,-.035),grain);
    }
    for(const s of [1.41,3.462,5.813])quad(at(d,s,.004),at(a,s,.004),at(a,s+.022,.004),at(d,s+.022,.004),patch);
  }
  for(const d of [.164,15.082,20.427]){
    for(let k=0;k<8;k++){
      const a=d+k*.022,t=a+.012;
      quad(at(t,.561,.009),at(a,.561,.009),at(a,w-.563,.009),at(t,w-.563,.009),rubber);
    }
  }
  for(const u of [0,w-.374]){
    B(b,y+u,z-.13,x,y+u+.374,cap,grain);
    B(b-.01,y+u-.021,cap-.041,x+.02,y+u+.396,cap+.033,precast);
    for(let i=0;i<6;i++){
      const d=1.612+i*3.315,t=grade(d),s=u===0?.375:w-.375;
      B(x-d-.217,y+s-.037,t+.613,x-d+.219,y+s+.031,t+.824,aluminium);
      B(x-d-.172,y+s-.043,t+.639,x-d+.171,y+s+.041,t+.802,lamp);
      if(i%2===1)emitter(v(x-d,y+s+(u===0?.154:-.154),t+.769),2.71,10,0xffdb9f);
      B(x-d-.609,y+u-.004,t-.107,x-d-.595,y+u+.379,cap-.043,grey);
    }
  }
  B(b-.08,y,z-.14,x-g.gate,y+w,cap,grey);
  B(b,y,.126,x-g.cover,y+w,cap,precast);
  const f=east(g.gate);
  f.panel(.321,w-.321,z+.021,.119,.038,board);
  for(let j=0;j<27;j++){
    const h=z+.061+j*.104;
    f.ledge(.389,w-.394,h,h+.042,.023,.098,grey);
  }
  for(const u of [1.715,5.743])B(b+.343,y+u-.041,.079,x-g.cover-.17,y+u+.042,.133,lamp);
}
function signals(){
  const f=east(g.cover);
  f.ledge(1.836,5.618,.345,1.684,-.109,.072,board);
  letters(f,'PARKING',3.713,1.262,2.164,.236,.083,chalk);
  letters(f,'56 WELLESLEY ST W',3.723,.866,3.34,.184,.086,chalk);
  f.panel(2.438,4.892,.496,.763,.082,red);
  for(const u of [.561,w-.561]){
    rod(f.at(u,.653,-.039),f.at(u,.653,.101),.154,board,12);
    rod(f.at(u,.653,.086),f.at(u,.653,.134),.116,green,12);
  }
  for(const u of [1.288,w-1.287])rod(f.at(u,.264,.234),f.at(u,.836,.234),.017,aluminium,5);
  for(let j=0;j<27;j++){
    const u=1.079+j*.195;
    f.ledge(u,u+.198,.157,.321,.167,.311,j%2?rubber:yellow);
  }
  const north=segment([x,y+w],[b,y+w]);
  north.ledge(.611,2.471,.122,1.308,-.068,.072,board);
  letters(north,'PARKING',1.544,.937,1.261,.155,.088,chalk);
  for(let i=0;i<4;i++)north.panel(.796,2.246,.324+i*.141,.362+i*.141,.083,chalk);
  const p=segment([x-.638,y+w+.021],[x-.638,y+w-1.183]);
  B(x-.869,y+w-.301,.321,x-.601,y+w-.048,2.758,board);
  p.ledge(.01,1.197,.749,2.788,-.178,.014,board);
  letters(p,'56',.602,2.228,.549,.366,.03,chalk);
  letters(p,'WELLESLEY',.603,2.049,1.015,.117,.031,chalk);
  letters(p,'P',.603,1.113,.57,.637,.035,chalk);
  for(const u of [x-.433,x-1.081]){
    pole(u,y-.121,.14,1.169,.083,yellow,8);
    pole(u,y-.121,1.159,1.19,.098,yellow,8);
  }
}
export function bayGarage(){drive();signals();}
