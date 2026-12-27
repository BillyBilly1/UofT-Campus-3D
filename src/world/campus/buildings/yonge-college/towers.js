import {returning} from './interiors.js';
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,face,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
import {arch} from '../bloor/detail.js';
import {blocks,rect,archPiers} from './plan.js';
import {historic,retail,shops} from './fronts.js';
const pink=new M(0xa46a5b,.0215),apricot=new M(0xbf9181,.0215),black=new M(0x26282a,.351),imprint=new M(0x39383e,.0214),
 steel=new M(0xbccad1,.458),ruby=new M(0xea2819,1.472),yellow=new M(0xe7b023,.389),white=new M(0xe9edeb,1.621),
 navy=new M(0x313d4b,.49),clad=new M(0x779399,.46),ivory=new M(0xdedace,.0212),beige=new M(0xbbb1a0,.0212),copper=new M(0xac643b,.46);
function capped(r,z,h,m){
 perimeter(r,w=>B(0,0,z,w,.41,h,m));
 crown(r,h,zinc);
}
// The Ellington. The west half of the south-east corner is continuously
// curved. Only the glazed corner stacks and the station have a wraparound.
function ellington(){
 group('7 Carlton • College Station southeast and The Ellington');
 const r=blocks.ellington;
 perimeter(r,(w,i)=>{
   if(i===0)retail(w,4.471,shops.ellington);
   else if(i===5){
     returning(0,5.85,4.471,"BOYD'S",charcoal,ink,lamp,3,1,.463);
     returning(5.85,12.98,4.471,'ROLLTATION',iron,fern,chalk,4,0,.416);
     B(12.98,.13,.081,18.9,1.031,4.482,black);
     for(let j=0;j<3;j++)door(13.99+j*1.928,.032,.195,1.878,2.639,zinc);
     B(12.949,-.25,2.973,18.94,.247,3.811,ink);
     label('COLLEGE',15.936,-.27,3.165,4.685,.467,white);
     canopy(12.73,19.03,.05,3.973,1.558,lead);
     place(v(17.857,-1.991,0),Y,()=>{
       for(let j of [3.76,4.21])B(.13,-.053,j,2.147,.071,j+.076,iron);
       for(let j of pair){
         place(v(.83,0,0),X.scale(j),()=>{
           B(-.822,-.084,3.653,.822,.061,4.34,ruby);
           B(-.469,-.087,3.423,.469,.056,4.451,ruby);
           label('TTC',0,-.103,3.799,1.324,.493,white);
         });
       }
     });
     returning(18.9,w,4.471,'SCOTIABANK',black,red,chalk,4,2,.417);
     emitter(v(15.72,-1.649,3.65),8,47,0xffdfbc);
   }else if(i>=6){
     pane(0,w,.217,3.353,1,black);
     B(0,-.132,3.353,w,.273,4.471,black);
     B(0,0,.125,w,.45,.247,ink);
   }else{
     panel(0,w,0,.111,4.51,pink);
     if(w>6)grille(.5,4,-.159,.251,3.29);
   }
   const h=i===5||i===4||i===3?10.374:10.37;
   if(i===0||i>=6||i===5){
     const count=Math.max(1,Math.floor(w/3.294));
     for(let j=0;j<2;j++){
       const z=4.47+j*2.95;
       B(0,0,z,w,.421,z+.723,pink);
       B(0,0,z+2.732,w,.411,z+2.95,apricot);
       for(let k=0;k<count;k++){
         const d=w/count,a=k*d,b=a+d,t=i>=6?.059:d*.091;
         B(a,0,z+.723,a+t,.466,z+2.732,pink);B(b-t,0,z+.723,b,.441,z+2.732,pink);
         pane(a+t,b-t,z+.723,z+2.732,i>=6?1:2,ink,-.044,k);
       }
     }
     for(let x=.82;x<w-.76;x+=2.26)if(i===0?x<11.36:i===5?x>19.07:true)awning(x-.861,x+.864,-.017,3.391,.739,fern);
   }else panel(0,w,0,4.47,h,pink);
 });
 crown(r,10.45,steel);
 const upper=[[1576.94,-423.86],[1578.56,-476.36],[1596.91,-475.74],[1595.28,-433.9],[1590.28,-423.96],[1582.33,-421.21],[1580.31,-420.69],[1578.63,-420.91],[1577.47,-422.04]];
 perimeter(upper,(w,i)=>{
   const round=i>=5,n=Math.max(1,Math.round(w/4.59));
   for(let j=0;j<15;j++){
     const z=10.442+j*2.871;
     B(0,-.061,z,w,.43,z+.569,round?lead:j===13?apricot:pink);
     B(0,-.107,z+.011,w,.45,z+.091,i===1?ash:steel);
     for(let k=0;k<n;k++){
       const a=k*w/n,b=(k+1)*w/n,d=round?.045:i===1?.884:i===0&&k%4===2?.192:.597;
       B(a,0,z+.569,a+d,.452,z+2.871,pink);
       B(b-d,0,z+.569,b,.45,z+2.871,pink);
       pane(a+d,b-d,z+.569,z+2.871,round?1:3,black,-.022,j);
       if(!round&&i===0&&k%4===2)B(a,-.153,z,b,.163,z+.57,lead);
     }
   }
   B(0,-.168,53.34,w,.79,53.877,ink);
 });
 crown(upper,53.88);
 capped([[1580.53,-436.58],[1582.83,-447.7],[1583.28,-462.59],[1591.16,-462.38],[1593.44,-435.6],[1585.52,-432.9]],53.87,57.8,lead);
 plant(1585.38,-471.92,53.89,4,3.16,1.84);
}
const charcoal=ink;
function ridge(id){
 const tall=id==='office',r=blocks[id],h=tall?66.7:58.28,z=tall?5.4:4.63;
 group(tall?'415 Yonge • office and shops':'423 Yonge • McGill Parkette apartments');
 perimeter(r,(w,i)=>{
   if(i===0)retail(w,z,shops[id]);
   else if(tall&&i===3){
     returning(0,10.61,z,'PRINTLAND',black,ink,white,5,1,.46);
     curtain(10.61,w,.131,.08,z,12,1,[2,5]);
   }else curtain(0,w,.096,.083,z,Math.floor(w/2.053),1,[2],4.02);
   if(tall){
     const n=i===0?15:14,d=w/n;
     if(i===0)for(let k=0;k<=5;k++){
       const q=w*k/5;
       B(q-.159,-.614,.175,q+.159,.23,z+.83,ivory);
       B(q-.224,-.696,z-.031,q+.224,.421,z+.59,ivory);
       if(k<5)B(q,-.697,z+.406,q+w/5,.132,z+.624,ivory);
     }
     for(let k=0;k<n;k++){
       const u=k*d;
       B(u-.165,-.193,z,u+.166,.62,h,beige);
       B(u-.201,-.289,z,u+.195,-.134,h-.211,ivory);
       if(i!==0&&k%3===1){
         B(u-.29,-.614,.175,u+.282,.23,z+.83,ivory);
         B(u-.407,-.716,z,u+2*d+.395,.22,z+.486,ivory);
       }
     }
     for(let j=0;j<18;j++){
       const y=z+j*(h-z)/18,dy=(h-z)/18;
       B(0,0,y,w,.56,y+.954,beige);
       for(let k=0;k<n;k++){
         const u=k*d;
         pane(u+.162,u+d-.162,y+.954,y+dy,1,lead,.159,j);
       }
     }
     B(0,-.23,h-.976,w,.521,h,ivory);
   }else{
     const n=Math.round(w/3.935),d=w/n;
     for(let j=0;j<18;j++){
       const y=z+j*(h-z)/18,dy=(h-z)/18;
       B(0,0,y,w,.543,y+.719,j%6===0?beige:linen);
       for(let k=0;k<n;k++){
         const u=k*d,bal=(i===0||i===2)&&(k%4===0||k%4===1);
         B(u,0,y+.719,u+.398,.511,y+dy,beige);
         pane(u+.398,u+d,y+.719,y+dy,3,iron,.05,k+j);
         if(bal){
           B(u,-1.264,y,u+d,.394,y+.155,ivory);
           B(u,-1.237,y+.154,u+d,-1.141,y+.989,j%3===2?ice:ash);
           B(u,-1.25,y+.98,u+d,-1.115,y+1.039,ink);
           if(k%4===0)B(u,-1.177,y,u+.087,.29,y+dy,stone);
           else B(u+d-.062,-1.159,y,u+d,.178,y+1.038,steel);
         }
       }
     }
   }
 });
 crown(r,h);
 const roof=tall?rect(1591.1,-611.06,1611.76,-586.89):rect(1590.32,-550.04,1600.84,-524.73);
 capped(roof,h,tall?73.07:63.3,tall?ivory:linen);
 for(let j=0;j<3;j++)plant(tall?1592.52:1590.93,(tall?-609:-547)+6.717*j,tall?73.07:63.3,5.163,4.528,1.187,steel);
}
function park(){
 group('McGill Street Arch • west gate and paths');
 const [a,b]=archPiers;
 span(a,b,w=>{
   const mid=w/2;
   for(let x of [0,w]){
     B(x-.62,-.6,.133,x+.62,.596,4.815,stone);
     for(let j=0;j<9;j++)B(x-.657,-.638,.32+j*.466,x+.652,.637,.721+j*.466,j%2?beige:linen);
     for(let z of [.28,3.894,4.314,4.667])B(x-.746,-.704,z,x+.746,.709,z+.199,ivory);
     rod(v(x,0,4.87),v(x,0,5.48),.694,stone,4,.128);
   }
   arch(mid,.512,3.675,3.444,.511,1.038,beige,29);
   arch(mid,-.547,3.675,3.422,.147,.109,ivory,29);
   arch(mid,-.552,3.675,3.92,.135,.143,ivory,29);
   B(mid-.249,-.753,6.851,mid+.244,.742,7.89,stone);
   B(mid-1.51,-.641,6.45,mid+1.51,.531,7.105,beige);
   label('MCGILL',mid,-.666,6.576,2.581,.371,ink);
   emitter(v(mid,-.613,6.03),8,28,0xffd5a1);
 });
 for(let j=0;j<17;j++)for(let k=0;k<7;k++)B(1582.3+j*2.528,-583.8+k*2.074,.169,1584.818+j*2.528,-581.737+k*2.074,.197,k%2?beige:linen);
 for(let j=0;j<2;j++){
   const y=-577.82+j*3.243;
   B(1613.28,y,.183,1613.91,y+2.14,.481,concrete);
   for(let k=0;k<5;k++)B(1613.28+k*.132,y,.479,1613.401+k*.132,y+2.14,.559,oak);
 }
}
function distant(id,h,levels){
 const r=blocks[id];
 group(({met:'21 Carlton • The Met',library:'TMU Library',podium:'TMU Podium',hall:'Jorgenson Hall',panda:'20 Edward • Panda',podiumEast:'Yonge-Dundas service wing'})[id]);
 if(id==='met'||id==='panda'){
   const panda=id==='panda',z=panda?16.99:14.58;
   perimeter(r,(w,i)=>{
     if(w<4){panel(0,w,0,.19,z,slate);return}
     curtain(0,w,.099,.069,z,Math.ceil(w/2.614),3,[2,3],3.71);
     for(let j=0;j<4;j++)B(0,-.276,j*z/3,w,.101,j*z/3+.393,panda?chalk:steel);
   });
   crown(r,z+.43);
   const upper=panda?rect(1466.42,-892.3,1521.37,-863.38):
    [[1623.8,-447.31],[1626.09,-462.98],[1631.36,-469.91],[1641.26,-470.11],[1648.88,-465.14],[1651.31,-458.21],[1650.04,-447.81],[1646.19,-439.95],[1642.47,-437.94],[1627.18,-433.73],[1624.04,-436.66]];
   perimeter(upper,(w,i)=>{
     const n=Math.max(2,Math.ceil(w/2.184)),dy=(h-z)/levels;
     for(let j=0;j<levels;j++){
       const low=z+j*dy;
       B(0,0,low,w,.39,low+.66,panda?navy:clad);
       pane(0,w,low+.66,low+dy,n,panda?black:steel,.086,j,1.179,.657);
       if(panda&&i%2===1)for(let k=0;k<n;k+=2)B(w*k/n,-.168,low,w*k/n+.228,.321,low+dy,navy);
       else{
         B(0,-1.047,low,w,.416,low+.172,panda?steel:chalk);
         panel(0,w,-1.042,low+.172,low+1.133,glazing(-7));
         B(0,-1.088,low+1.131,w,-.962,low+1.193,lead);
         for(let k=0;k<n;k++)B(k*w/n,-1.057,low,k*w/n+.037,-.968,low+1.183,zinc);
       }
     }
   });
   crown(upper,h,steel);
   capped(panda?rect(1476,-883,1516,-869):rect(1631.37,-466.82,1647.82,-444.55),h,h+(panda?4.32:5.1),clad);
 }else{
   perimeter(r,(w,i)=>{
     const n=Math.max(2,Math.round(w/(id==='library'?7.02:3.29))),dy=h/levels;
     for(let j=0;j<levels;j++){
       const z=j*dy;
       if(j===0){curtain(0,w,.39,.067,dy,n*2,1,[2,3]);continue}
       if(id==='library'){
         B(0,-.209,z,w,.438,z+dy-.56,beige);
         B(0,-.287,z,w,.327,z+.157,ivory);
         pane(0,w,z+dy-.56,z+dy,n,iron,.071,j);
         for(let k=1;k<n;k++)B(w*k/n-.329,-.339,z,w*k/n+.224,.28,z+dy,linen);
       }else{
         B(0,-.09,z,w,.38,z+dy*.39,id==='podiumEast'?concrete:beige);
         pane(0,w,z+dy*.39,z+dy,n*2,lead,.111,j);
         for(let k=0;k<n;k++)B(k*w/n-.095,-.181,z,k*w/n+.119,.311,z+dy,id==='hall'?beige:concrete);
       }
     }
   });
   crown(r,h,concrete);
   plant(r[0][0]+3.182,r[0][1]+5.388,h,9.63,4.2,2.38);
 }
}
export function towers(){
 ellington();
 ridge('office');ridge('college');park();
 for(const [name,h,l] of [['hall',44.91,15],['podium',20.71,5],['library',55.8,10],['met',122.21,36],['panda',96.1,26],['podiumEast',37.9,7]])distant(name,h,l);
}
