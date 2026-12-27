import {frontage} from './interiors.js';
// Return at Walton. The upper lounge projects over the shared entrance.
// The tea shop and the coffee counter use narrower, offset window openings.
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,face,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
const gold=new M(0xffb83a,1.653),hot=new M(0xf4342f,1.62),white=new M(0xfffdfa,1.49),beige=new M(0xf0d59a,.38),maroon=new M(0x5c2328,.35),
  tomato=new M(0xb23732,.4),peach=new M(0xd9884a,.0218);
function lantern(x,y,z,r,m){
  rod(v(x,y,z),v(x,y,z+.422),r,m,14,r*.738);
  for(let j=0;j<7;j++)rod(v(x,y,z+.066*j),v(x,y,z+.066*j+.017),r*(1.065-.038*j),maroon,9);
  rod(v(x,y,z+.413),v(x,y,z+.966),.016,ink,6);
}
function bullseye(x,y,z,r,m){rod(v(x,y,z),v(x,y-.042,z),r,m,24)}
export function walton(id,a,b,h){
 const x=(a+b)/2,w=b-a;
 if(id==="OSMOW'S"){
   // East-facing bay and the counter behind it, clear of the Walton
   // tenant's return. The wall of the neighbouring unit is visible at depth.
   B(a,0,.121,a+.128,.582,h,ink);
   B(a+.136,.072,.196,a+2.827,.114,3.372,glazing());
   for(const k of [.176,1.303,2.785])B(a+k-.04,-.036,.186,a+k+.042,.21,3.23,iron);
   door(b-.844,.186,.195,1.577,2.631,ink);
   B(b-.051,-.073,.112,b+.061,.49,h,ink);
   B(a+.069,.19,.18,b-.08,1.338,.275,ash);
   B(a+.22,.161,.38,a+2.647,.78,.971,concrete);
   for(let k=.24;k<2.647;k+=.102)B(a+k,.113,.417,a+k+.046,.216,.942,oak);
   B(a+.17,.051,.981,a+2.738,.816,1.097,oak);
   for(let k=0;k<6;k++)rod(v(a+.441+k*.361,.377,1.112),v(a+.441+k*.361,.377,1.393),.092,k%2?chalk:red,7,.112);
   for(let k=0;k<4;k++){
     const u=.461+k*.62;
     B(a+u-.276,.289,1.978,a+u+.276,.326,2.682,lamp);
     for(let j=0;j<6;j++)panel(a+u-.181,a+u+.181,.228,2.341+j*.041,2.361+j*.041,ink);
     bullseye(a+u,.229,2.179,.128,jade);
   }
   B(a,-.173,2.82,b,.274,3.813,ink);
   B(a,-.22,2.802,b,.317,2.871,gold);
   label(id,x,-.206,3.061,w-.499,.568,gold,.194);
   B(a+.436,-.297,3.835,b-.231,.236,4.449,maroon);
   label('SHISHA PASHA',x+.08,-.318,4.013,w-.976,.292,beige);
   place(v(.279,-1.411,0),Y,()=>{
     B(.02,-.059,3.322,1.46,.064,4.351,maroon);
     for(let s of pair)place(v(.727,-s*.069,0),X.scale(s),()=>{
       label('SHISHA',0,-.017,3.949,1.226,.228,white);
       label('PASHA',0,-.017,3.541,.94,.238,gold);
     });
   });
   emitter(v(x,-.211,2.796),5.28,39,0xffce88);
   return true;
 }
 if(id==='PASTABLE'){
   frontage(a,b,h,'372',id,oak,3,0);
   for(let d=.06;d<w-.132;d+=.108)B(a+d,-.112,3.061,a+d+.076,.133,4.063,d%1<.385?oak:maroon);
   B(a+.096,-.182,3.171,b-.096,.04,3.89,beige);
   label(id,x,-.214,3.356,w-.673,.393,maroon,.172);
   for(let k=0;k<6;k++)B(a+w*.367+.392*k,-.038,.386,a+w*.367+.046+.392*k,.198,2.571,brass);
   B(a+w*.343,-.072,1.014,b-.168,.133,1.079,brass);
   B(a+w*.343,-.072,2.51,b-.168,.133,2.573,brass);
   B(a+w*.347,.241,.719,b-.133,.762,.853,oak);
   for(let k=0;k<5;k++){
     const u=a+w*.394+.453*k;
     rod(v(u,.39,.854),v(u,.39,1.278),.131,[peach,chalk,cream,wine,fern][k],9);
     rod(v(u,.39,1.27),v(u,.39,1.297),.135,brass,10);
   }
   emitter(v(x+.51,.163,2.49),4.137,24,0xffc090);
   return true;
 }
 if(id==='COTTI COFFEE'){
   frontage(a,b,h,'374',id,chalk,2,1);
   B(a,-.071,2.744,b,.16,h+.254,tomato);
   B(a+.123,-.106,2.898,b-.123,-.051,h+.104,cream);
   bullseye(a+.769,-.135,3.41,.395,tomato);
   label('C',a+.769,-.192,3.153,.493,.483,white);
   label('COTTI',x+.592,-.124,3.397,w-.914,.433,tomato,.073);
   label('COFFEE',x+.568,-.127,3.044,w-2.478,.237,tomato);
   B(a+.214,-.112,1.089,x,.391,1.261,tomato);
   for(let j=0;j<4;j++){
     const u=a+.427+j*.49;
     rod(v(u,.071,1.26),v(u,.071,1.543),.089,chalk,10,.126);
     rod(v(u,.071,1.521),v(u,.071,1.565),.13,red,10);
   }
   emitter(v(x,-.433,3.389),4.4,19,0xffe4d8);
   return true;
 }
 if(id==='IKKOUSHA'){
   frontage(a,b,h,'374A',id,charcoal,4,1);
   B(a,-.087,3.025,b,.184,3.938,ink);
   label(id,x,-.127,3.354,w-.78,.364,lamp);
   for(let i=0;i<6;i++){
     const u=a+.174+i*(w-.327)/6;
     B(u,-.266,2.514,u+(w-.517)/6,-.251,3.151,i%2?maroon:red);
     bullseye(u+.294,-.278,2.834,.132,chalk);
     bullseye(u+.294,-.325,2.834,.094,maroon);
   }
   for(let u of [a+.193,b-.216]){
     lantern(u,-.427,2.044,.191,hot);
     B(u-.123,-.477,2.977,u+.126,.141,3.061,ink);
   }
   emitter(v(x,-.633,2.95),4.664,35,0xffac7b);
   return true;
 }
 return false;
}
const charcoal=ink,jade=new M(0x659741,.343);
