// 55 Dundas, the three storeys of academic accommodation above the retail
// podium. Each pattern is read from the corner in the direction of its
// frame. Narrow wedge pairs and the wider tapered sections share a rail but
// have different upper bearings. The western half behind the sign, the
// blind backs of offices and the obscured parts of the Bay run are estimates.
import {M,frame,white,steel,ink,iron,zinc,quad,tri,rod} from '../geometry.js';
import {raised} from '../architecture/sign.js';
import {lettering,vision,ceramic,satin,wire} from './parts.js';
import {roofLine} from './rogers-plan.js';
import {line,slab,box,concrete,curtainBlack,brushed,slate,grey,roof,
  acid,opal,parapet,ceiling,soffit,fin,limestone,sand} from './rogers-site.js';

const buff=new M(0xd5b77a,.232),honey=new M(0xc9a56b,.226),
   alabaster=new M(0xf0e9d9,.232),chalk=new M(0xe3dcd2,.235),
   steelBlue=new M(0x465a62,-7.521),sandStone=new M(0xb9a48b,.204),
   shadow=new M(0x333334,.225),floor=new M(0x706b63,.213),
   pale=new M(0xcecebf,.217),desk=new M(0xb4906a,.213),
   tint=new M(0x35434b,.452),jet=new M(0x111b25,.324);
export const northUpper=()=>line(roofLine[1],roofLine[0]);
export const westUpper=()=>line(roofLine[0],roofLine[3]);
export const eastUpper=()=>line(roofLine[2],roofLine[1]);
export const southUpper=()=>line(roofLine[3],roofLine[2]);
function bay(f,a,b,z,t,k,side,corner,continuation){
 const w=b-a,m=(a+b)/2;
 // The sealing plane is behind the window. Deep reveals, gasket, two-pane
 // split and return of the suspended ceiling stay visible obliquely.
 f.wall(a,b,2.75,z,t,side?grey:floor);
 f.cap(a,b,.023,2.752,z+.067,slate);
 f.cap(b,a,.023,2.752,t-.053,ceiling);
 for(const x of continuation?[b]:[a,b]){
   f.rail(x-.028,x+.028,-.017,.196,z,t,ink);
   f.box(x-.017,.184,z+.029,x+.018,2.761,t-.027,side?concrete:sandStone);
 }
 const l=a+.035,r=b-.035,br=z+.09,sp=t-.105;
 const split=br+(sp-br)*(k===2?.364:.408);
 f.rail(l,r,-.015,.236,z,br,curtainBlack);
 f.rail(l,r,-.019,.211,sp,t,jet);
 f.rail(l,r,.042,.203,split-.039,split+.039,curtainBlack);
 f.wall(l-.009,r+.009,.097,br,split-.036,steelBlue);
 f.wall(l-.009,r+.009,.097,split+.036,sp,vision);
 if(corner||t-z<3)return;
 // Partly drawn roller blinds and the leading edge of a perimeter desk.
 f.box(l,.226,sp-.103,r,.375,sp-.019,fin);
 if(side)f.wall(l+.009,r-.009,.274,sp-(k===2?.98:.52),sp-.081,pale);
 f.box(l,.78,z+.797,r,1.539,z+.869,desk);
 f.rail(m-w*.238,m+w*.238,1.242,1.366,z+.865,z+1.377,shadow);
 f.cap(l+.157,r-.168,1.09,1.328,t-.064,white);
}
const seams={a:[.09,.38],b:[.51,.1],c:[.27,.64],d:[.38,.17],
 A:[.4,.9],B:[.79,.54],C:[.46,.71],D:[.82,.21]};
function wedge(f,a,b,z,t,code){
 const [base,top]=seams[code],w=b-a;
 const bot=a+base*w,head=a+top*w;
 const m=code==='b'||code==='D'?honey:buff;
 const n=code==='c'||code==='B'?chalk:alabaster;
 const s=code.toUpperCase()===code;
 // The bevel provides a physical diagonal joint in the composite panel.
 const A=f.p(a,-.025,z),B=f.p(bot,-.038,z),C=f.p(head,-.038,t),D=f.p(a,-.025,t);
 const E=f.p(b,-.025,z),F=f.p(b,-.025,t);
 quad(A,B,C,D,s?n:m);
 quad(B,E,F,C,s?m:n);
}
function course(f,l,r,z,t,run,k){
 const n=run.length,pitch=(r-l)/n;
 f.rail(l,r,-.046,.233,z-.025,z+.033,iron);
 for(let i=0;i<n;i++){
   const code=run[i],a=l+i*pitch,b=l+(i+1)*pitch;
   if(code==='x'||code==='o'||code==='v'){
     bay(f,a,b,z+.018,t-.011,k,code==='o',code==='v',i>0&&'xov'.includes(run[i-1]));
   }else{
     f.wall(a,b,.02,z-.013,t+.013,iron);
     wedge(f,a+.006,b-.006,z+.037,t-.009,code);
   }
 }
}

// The long middle ribbon is interrupted at face 12128. Window indices
// between oblique photographs are provisional, especially at the west end.
const upperN=[
 ['','dBAoCaBxoDaAxDcABxoCaABaxaDdxooAdaxCAxoB','ADCxaBDxaCxAbDoa','xAb'],
 ['acDxboC','aCoxCaDBaxCadobaoxBdxACoxaDAxBAxCodbxAdb','','Axb'],
 ['vAbCaoD','boDxCaxBDxoBaxCodaxCAxCaxbCdxabxCDoabxba','AxaDobDxCaxbAoxB','boa']
];
const upperW=[
 'BdxAbaCxocaAdxoBaDbxacBxoCdxAbxCAoxB',
 'cBaxAobaoxCDxbaDxCaxAdboaoxDAcbABxoC',
 'axbDxoCaBxoCAxdoxCaxBAcxobCaAdoxaDbo'
];
function projectedSign(f,l,r){
 // The municipal model has a 610 mm projection, with glass returns on
 // two ends. The replacement university lockup is the 2025 configuration.
 const z=20.421,t=26.517;
 f.wall(l,r,.021,z,t+.166,tint);
 f.cap(l,r,-.623,.063,t,satin);
 f.cap(r,l,-.614,.055,z,ink);
 f.rail(l,r,-.625,.054,z,z+.097,curtainBlack);
 f.rail(l,r,-.624,.054,t-.109,t,wire);
 for(const x of [l,r])f.box(x-.052,-.614,z,x+.052,.072,t,jet);
 f.wall(l,r,-.581,z+.09,t-.105,steelBlue);
 for(let i=0;i<=16;i++){
   const x=l+(r-l)*i/16;
   f.rail(x-.027,x+.027,-.628,-.549,z+.077,t-.099,jet);
   if(i<16)f.box(x+.021,-.445,z+.119,x+.078,-.038,t-.114,slate);
 }
 for(let j=1;j<4;j++){
   const h=z+(t-z)*j/4;
   f.rail(l,r,-.619,-.571,h-.017,h+.017,curtainBlack);
 }
 raised(f,'TMU',l+8.692,-.734,z+1.728,9.23,2.768,white,'black',.128);
 f.box(l+13.972,-.697,z+1.559,l+14.044,-.638,z+4.54,white);
 for(const [s,w,h] of [['TED ROGERS',7.012,3.958],['SCHOOL OF',6.507,2.981],['MANAGEMENT',7.475,2.03]]){
   raised(f,s,l+14.703+w/2,-.743,z+h-.303,w,.729,white,'bold',.119);
 }
}
const levels=[16.575,20.421,26.68,roof];
function plinth(f,a,b,run){
 f.rail(a,b,-.024,.113,14.47,14.967,wire);
 for(let i=0;i<6;i++)f.rail(a,b,-.048,.017,14.497+i*.079,14.519+i*.079,ink);
 course(f,a,b,14.967,levels[0],run,0);
}
function north(f){
 const a=f.width-90.381,b=f.width-29.757,c=f.width-4.61;
 const edges=[0,a,b,c,f.width];
 plinth(f,a,f.width,'aBcdaDCAbdDcabDaAcaBbdACdCcDbadaBDcCaBDbdAdcAcBdAbAcAbaCDca');
 for(let k=0;k<3;k++){
   const z=levels[k],t=levels[k+1];
   for(const [i,run] of upperN[k].entries()){
     if(!run)continue;
     course(f,edges[i],edges[i+1],i===0&&k===1?22.502:z,t,run,k);
   }
 }
 projectedSign(f,b,c);
}
function west(f){
 plinth(f,0,54.08,'aBcdcdADBcadDBdDcBaBadAcdBCacBdbDACb');
 for(let k=0;k<3;k++){
   const z=levels[k],t=levels[k+1];
   course(f,0,54.08,z,t,upperW[k],k);
 }
 // Last twenty metres are a different finish above the loading doors.
 f.wall(54.08,f.width,0,14.459,roof+.012,slate);
 for(let j=0;j<12;j++){
   const a=54.08+(f.width-54.08)*j/12,b=54.08+(f.width-54.08)*(j+1)/12;
   f.rail(a+.011,b-.011,-.04,.199,14.504,roof-.041,fin);
 }
 for(const z of levels)f.rail(54.08,f.width,-.073,.134,z-.039,z+.049,iron);
}
function east(f){
 const a=f.width-21.268;
 // Read the corner-to-stair schedule backwards along this return.
 for(const [i,s] of ['AbDxAxoBaxBadc','vCaxbaxDcABxAc'].entries()){
   course(f,a,f.width,i===0?22.502:levels[2],levels[i+2],Array.from(s).reverse().join(''),i+1);
 }
}
export function upperSchool(){
 north(northUpper());
 west(westUpper());
 east(eastUpper());
}

