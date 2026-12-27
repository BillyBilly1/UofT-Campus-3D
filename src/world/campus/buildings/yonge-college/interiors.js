// Party-wall measurements belong to plan.js. Visual depths, door returns,
// finishes and display layouts are estimates, not public interior surveys.
// Modules use local metres. Glazing remains between the visitor and the fitout.
import {v,B,M,rod,place,quad,brass,chalk,oak,pewter,lead,lamp,ink,red,cream,wine,ice,stone,iron,concrete,linen,ash,fern,zinc,pair,label,glazing,emitter,grille,panel,door} from '../axis-north/fabric.js';
const white=new M(0xf8f8ef,1.41),lemon=new M(0xf8bf22,.33),orange=new M(0xc86931,.29),
 rose=new M(0xe592a3,.28),aqua=new M(0x43849f,.34),aubergine=new M(0x472b40,.32),maple=new M(0xc69362,.0216),lime=new M(0x72903c,.39),
 umber=new M(0x4b3330,.0215),plaster=new M(0xc3bcaa,.0213),pale=new M(0xe6dac6,.0213);
const hues=[wine,lemon,fern,chalk,orange,ice,ink,red,aqua,rose,oak,cream];
// Clear width of the door module, recess depth, kick plate, room depth,
// interior and counter finishes. Shared civic numbers keep distinct leases.
const layout={
 'PRINTLAND':[1.32,.418,.526,4.411,pale,aqua],
 'PASTABLE':[1.21,.522,.61,4.628,cream,oak],
 'COTTI COFFEE':[1.17,.336,.52,4.219,plaster,red],
 IKKOUSHA:[1.03,.593,.616,4.794,umber,wine],
 SCOTIABANK:[2.18,1.04,.37,6.2,pale,red],
 'TIGER SUGAR':[1.19,.44,.26,4.61,umber,brass],
 'LEBANON EXPRESS':[1.28,.27,.59,4.98,cream,wine],
 'CELLPHONE 2GO':[.94,.14,.87,3.78,zinc,aqua],
 'COLLEGE CURRENCY':[1.01,.53,.61,3.9,concrete,lemon],
 'HERO DUMPLING':[1.39,.49,.4,5.12,oak,red],
 'CANNA CABANA':[1.32,.41,.62,4.26,fern,maple],
 POPEYES:[2.01,.96,.47,6.31,pale,orange],
 '401 GAMES':[1.95,1.22,.39,7.88,ink,lime],
 'INDIAN STUDIO KITCHEN':[1.11,.84,.71,4.34,maple,wine],
 'AMATO GYRO':[1.14,.31,.33,3.96,stone,red],
 'RADIANT PHARMACY':[1.43,.37,.53,5.62,pale,aqua],
 'GLOBAL GIFTS':[1.05,.69,.27,4.57,oak,lemon],
 '423':[2.37,1.17,.24,6.19,stone,brass],
 BARONESS:[1.49,.39,.38,5.2,pale,oak],
 BARBURRITO:[1.21,.57,.69,5.64,stone,wine],
 'LUCKY DONKATSU':[1.27,.22,.57,4.28,ink,maple],
 'NAILS ON YONGE':[1.24,.38,.42,4.98,pale,rose],
 '415':[2.36,1.26,.31,5.65,concrete,ice],
 'SWEET & NATURAL':[1.12,.49,.46,4.79,cream,lime],
 'SHAIR DENTAL':[1.34,.74,.28,4.61,pale,aqua],
 FUSETTES:[1.55,.38,.62,4.85,umber,brass],
 DALDONGNAE:[1.04,.6,.52,5.39,umber,oak],
 'BODY AND SPIRIT':[1.22,.37,.34,4.88,fern,cream],
 ZANZIBAR:[1.73,.93,.47,5.36,ink,wine],
 "SHELBY'S":[1.34,.38,.46,5.03,iron,lemon],
 'PITA AND HUMMUS':[1.17,.41,.32,4.47,plaster,red],
 'FIREFLY BURGER':[1.28,.66,.46,4.73,ink,orange],
 'RAVEN GALLERY':[1.04,.51,.24,4.22,ink,brass],
 'ONE PLANT':[1.11,.36,.76,4.65,fern,linen],
 'FIVE GUYS':[2.18,1.15,.37,6.53,pale,red],
 'SUPER EATER':[1.21,.36,.24,4.43,ink,red],
 'CRAZY GROTTO':[1.02,.51,.29,3.62,aubergine,rose],
 'CANADA GIFTS':[1.05,.25,.34,3.88,cream,red],
 PINOCHO:[.89,.28,.61,4.41,pale,oak],
 'SHAWARMA ROYALE':[1.09,.64,.64,4.78,umber,brass],
 'KODAK LENS':[1.41,.43,.53,5.41,plaster,lemon],
 'CONGEE QUEEN':[2.49,.89,.41,6.48,umber,brass],
 "MCDONALD'S":[2.11,.49,.24,7.34,concrete,lemon],
 'SALAD KING':[1.85,.58,.36,5.68,ink,red],
 OKYO:[1.53,.33,.25,6.17,maple,ice],
 'H MART':[1.97,.78,.25,6.01,cream,red],
 'YONGE ST WAREHOUSE':[1.54,.41,.67,6.29,umber,oak],
 JOLLIBEE:[1.87,.72,.35,6.46,pale,red],
 ROUNDABOUT:[1.31,.52,.51,4.39,umber,brass],
 AHMETZADE:[1.38,.76,.65,5.09,cream,brass],
 "DAVE'S HOT CHICKEN":[1.66,.38,.44,5.66,plaster,red],
 'HEALTHY PLANET':[2.42,.83,.26,6.26,plaster,lime],
 BMV:[2.18,.87,.34,5.96,pale,red],ALMADINA:[1.22,.32,.59,4.5,stone,orange],
 "BARBERIAN'S":[1.53,.98,.71,6.31,umber,wine],
 'CHUNG CHUN':[1.18,.34,.42,4.41,cream,lemon],COCO:[1.14,.36,.38,4.22,pale,orange],
 'CONG CA PHE':[1.24,.43,.54,5.11,fern,red],
 "BOYD'S":[1.27,.39,.42,4.45,plaster,iron],ROLLTATION:[1.23,.46,.52,4.42,pale,fern],
};
function stem(x,y,z,h,r,m,t=r){rod(v(x,y,z),v(x,y,h),r,m,8,t)}
function disk(x,y,z,r,m){rod(v(x,y,z),v(x,y-.035,z),r,m,12)}
function counter(l,r,y,m,top=stone,h=1.08){
 B(l+.044,y+.053,.206,r-.044,y+.732,h,m);
 B(l,y,h,r,y+.757,h+.067,top);
 B(l+.031,y+.036,.23,r-.031,y+.061,.31,iron);
}
function table(x,y,m,c=maple,stools=2){
 stem(x,y,.198,.91,.055,iron);stem(x,y,.19,.224,.21,zinc);stem(x,y,.89,.953,.445,c);
 for(let i=0;i<stools;i++){
   const a=x+.707*(i?1:-1);
   stem(a,y,.21,.593,.056,iron);stem(a,y,.587,.675,.223,m);
   B(a-.197,y+.171,.624,a+.197,y+.243,1.054,m);
 }
}
function shade(x,y,z,m,r=.206){
 stem(x,y,2.61,z,.015,iron);
 stem(x,y,2.361,2.631,r,m,.052);stem(x,y,2.327,2.363,r*.72,lamp);
}
function goods(a,b,y,z,n,k,m,seed=0,dy=.357){
 for(let i=0;i<k;i++){
   const h=z+dy*i;
   B(a,y,h,b,y+.436,h+.042,m);
   for(let j=0;j<n;j++){
     const x=a+(b-a)*(j+.5)/n,r=(b-a)*.427/n,q=(j+i*5+seed)%hues.length;
     B(x-r,y+.044,h+.044,x+r,y+.346,h+dy*(.72+.061*(q%4)),hues[q]);
     if(q%3!==0)panel(x-r*.81,x+r*.6,y+.035,h+dy*.39,h+dy*.51,q%2?chalk:cream);
   }
 }
}
function till(x,y,h=1.147){
 B(x-.19,y,h,x+.19,y+.272,h+.061,iron);
 B(x-.057,y+.124,h,x+.057,y+.207,h+.42,zinc);
 B(x-.27,y+.035,h+.18,x+.27,y+.119,h+.498,ink);
 panel(x-.239,x+.237,y+.021,h+.22,h+.468,ice);
}
function cold(l,r,y,m,levels=3){
 B(l,y,.211,r,y+.739,.62,m);
 panel(l,r,y+.71,.62,1.64,zinc);
 goods(l+.022,r-.022,y+.148,.636,Math.max(4,Math.round((r-l)*4)),levels,pewter,7,.96/levels);
 panel(l,r,y+.057,.609,1.648,glazing());
 const n=Math.ceil((r-l)/1.37);
 for(let i=0;i<=n;i++){
   const x=l+(r-l)*i/n;
   B(x-.022,y+.027,.571,x+.022,y+.732,1.656,iron);
 }
 B(l,y,1.635,r,y+.778,1.699,pewter);
 B(l,y+.046,1.599,r,y+.107,1.636,white);
}
function screen(x,y,z,w,m,light=white){
 B(x-w*.5,y,z,x+w*.5,y+.119,z+.769,m);
 const r=w*.14;
 disk(x-w*.254,y-.014,z+.391,Math.min(.261,r),orange);
 disk(x-w*.245,y-.052,z+.403,Math.min(.176,r*.77),cream);
 for(let i=0;i<4;i++)panel(x-w*.024,x+w*(.41-i*.038),y-.029,z+.598-i*.129,z+.639-i*.129,i?light:lemon);
}
function spit(x,y,m){
 B(x-.367,y,.934,x+.367,y+.35,2.278,iron);
 for(let j=0;j<3;j++)B(x-.279+j*.229,y-.034,1.136,x-.19+j*.229,y+.027,2.119,orange);
 stem(x,y-.261,.964,2.302,.031,zinc);
 for(let j=0;j<7;j++)stem(x,y-.261,1.201+j*.121,1.317+j*.121,.129+j*.018,j%3?m:maple,.151+j*.017);
}
function drinks(a,b,y,m,h=1.15,n=7){
 for(let j=0;j<n;j++){
   const x=a+(b-a)*(j+.5)/n,t=h+.187+.041*(j%3);
   stem(x,y,h,t,.063,j%3?m:cream,.084);stem(x,y,t,t+.023,.092,pewter);
   if(j%3)stem(x,y,t+.013,t+.144,.011,red);
 }
}
function striped(l,r,y,z,h,m,p=.156){
 for(let x=l;x<r-.041;x+=p)B(x,y,z,x+p*.52,y+.052,h,m);
}
function cases(id,l,r,h,m,entry,n){
 // The leases of these bays could not be verified. Leave the glass, grilles,
 // paper screens and recessed doors visible without asserting a new tenant.
 const w=(r-l)/n,top=h-.793;
 B(l,-.041,top,r,.462,h,id==='433'?oak:id==='401'?lead:m);
 B(l,.063,.151,r,3.74,.205,concrete);
 panel(l,r,3.73,.194,top,ink);
 for(let i=0;i<n;i++){
   const a=l+w*i,b=a+w,x=(a+b)/2;
   B(a-.04,-.05,.19,a+.04,.312,top,m);
   if(i===entry){
     doorway(a,b,.49,top,id,m);
     B(a,.91,.197,b,1.08,top,iron);
   }else{
     panel(a,b,.123,.329,top,glazing());
     B(a,.047,.153,b,.284,.347,zinc);
     if(id==='403'){
       grille(a,b,.34,.379,2.679,zinc);
       B(a,.248,2.652,b,.535,top,lead);
     }else if(id==='405A'){
       for(let j=0;j<3;j++)B(a+w*j/3,.179,.39,a+w*(j+1)/3-.042,.243,top-.19,j===1?cream:linen);
     }else if(id==='399'){
       panel(a,b,.361,.34,top,ink);
       B(a,.251,.343,b,.326,1.102,ash);
       striped(a,b,.197,1.144,top,lead,.104);
     }else if(id==='401'){
       panel(a,b,.37,.347,top,linen);B(a,.017,top-.599,b,.181,top-.527,lead);
       panel(x-.339,x+.34,.171,1.31,1.917,chalk);
     }else{
       B(a,.214,.371,b,1.081,.694,oak);panel(a,b,1.07,.682,top,umber);
       for(let j=0;j<9;j++)B(a,.467,top-.144-j*.106,b,.582,top-.057-j*.106,maple);
     }
   }
 }
}
function doorway(a,b,y,h,id,m){
 const w=b-a,x=(a+b)/2,z=Math.min(h-.24,2.67);
 for(const t of [a,b]){
   B(t-.042,.061,.17,t+.043,y+.122,h,m);
   B(t-.049,-.049,.162,t+.049,.124,h,m);
 }
 B(a,.026,.173,b,y+.17,.208,zinc);
 B(a,-.024,h-.073,b,y+.147,h,m);
 if(w>1.65)door(x,y,.208,w-.068,z-.208,m);
 else{
   panel(a,b,y,.218,z,glazing());
   B(a,y-.044,.218,b,y+.068,.396,m);
   for(const t of [a+.074,b-.074])B(t-.036,y-.075,.209,t+.036,y+.046,z,m);
   const dx=x+w*.241;
   for(const k of [.947,1.519])B(dx-.021,y-.167,k,dx+.021,y,k+.044,pewter);
   stem(dx,y-.156,.91,1.596,.023,pewter);
   B(a+.092,y-.087,z-.171,x+.072,y+.024,z-.092,zinc);
 }
 B(a,y-.083,z-.091,b,y+.069,h-.053,lead);
 if(id){
   const s=id.split(' ')[0],height=Math.min(.202,h-z-.065);
   label(s,x,y-.109,z+(h-z-height)*.48,Math.min(w-.142,1.18),height,chalk);
 }
}
// Fixtures run away from the door, leaving the first 1.2 m of circulation
// clear. The deeper service walls are offset independently on either side.
function fit(n,l,r,a,b,d,h,m,c){
 const x=(a+b)/2,w=b-a,L=l+.171,R=r-.171,W=R-L,X=(L+R)/2;
 const p=(u)=>a+u*w,t=(u)=>L+u*W;
 const rear=d-.823,front=(h-.94);
 const line=(u,q,y,z,m)=>B(u,y,z,q,y+.119,z+.044,m);
 const stools=(u,q,initi,finish)=>{
   for(let j=u;j<q;j+=.598){
     stem(j,.963,.198,.759,.046,iron);
     stem(j,.963,.738,.807,.219,finish);
   }
   B(u-.24,.372,1.057,q+.24,.754,1.131,initi);
 };
 const panels=(u,k,y,z,colour)=>{
   const v=Math.min((R-u)/k,1.51);
   for(let j=0;j<k;j++)screen(u+(j+.5)*v,y,z,v-.053,j%2?ink:colour);
 };
 const kettles=(u,y,z,j)=>{
   for(let i=0;i<j;i++){
     const x=u+.298*i;
     stem(x,y,z,z+.362,.122,i%2?iron:pewter);
     stem(x,y,z+.36,z+.398,.136,ink);
     B(x-.02,y-.188,z+.075,x+.023,y,z+.174,zinc);
   }
 };
 switch(n){
 case 'PRINTLAND':
   counter(a,b,1.493,m,ash);
   for(let i=0;i<4;i++){const u=p((i+.5)/4);B(u-.343,1.654,1.15,u+.321,2.141,1.443,iron);B(u-.234,1.625,1.234,u+.238,1.691,1.266,pale)}
   goods(L,R,d-.581,.449,13,4,iron,3);break;
 case 'PASTABLE':
   counter(L,R,rear,maple,stone);goods(L,R,d-.431,1.266,8,3,oak,1);
   shade(x,1.211,h,brass);break;
 case 'COTTI COFFEE':
   counter(L,R,rear-.56,chalk,red);kettles(L+.376,rear-.239,1.15,5);panels(L,3,rear-.051,1.967,red);
   break;
 case 'IKKOUSHA':
   stools(a+.32,b-.13,maple,red);counter(L,R,rear,ink,oak);panels(L,3,rear-.043,1.924,wine);break;
 case 'SCOTIABANK':case 'COLLEGE CURRENCY':case '423':case '415':case 'SHAIR DENTAL':
   if(n==='SCOTIABANK'){
     panel(L,R,d-.11,1.41,2.379,red);
     for(const u of [L+.7,L+2.12,R-.69]){
       B(u-.554,2.271,.199,u+.554,2.771,2.417,red);
       B(u-.43,2.169,.327,u+.43,2.32,1.937,zinc);
       panel(u-.32,u+.32,2.16,1.221,1.743,ink);
       panel(u-.277,u+.268,2.148,1.28,1.676,aqua);
       B(u-.333,2.023,1.016,u+.331,2.179,1.102,pewter);
     }
   }else if(n==='COLLEGE CURRENCY'){
     counter(a,b,1.253,iron,zinc);panel(a,b,1.462,1.148,2.608,glazing());
     B(a,.339,1.301,b,.421,2.504,ink);
     for(let i=0;i<5;i++){
       const z=2.239-.196*i;
       for(let j=0;j<3;j++)panel(a+.1+j*w*.317,a+w*(.27+j*.317),.327,z,z+.05,j?lime:lemon);
     }
   }else{
     counter(a,b,1.936,plaster,c);till(x,2.128);
     if(n==='SHAIR DENTAL'){
       for(let j=0;j<5;j++)panel(L,R,.184,.801+.128*j,.904+.128*j,ice);
       for(let u=L+.35;u<R;u+=.92)B(u-.349,3.38,.356,u+.349,4.025,.73,aqua);
     }else{
       door(X,rear,.19,1.859,2.537,zinc);
       striped(L,t(.28),d-.192,.19,front,c,.181);
       for(let i=0;i<6;i++)line(a+.18,b-.18,1.967,.324+i*.111,stone);
       for(let i=0;i<3;i++)shade(p(.27+.231*i),2.233,h,c,.17);
     }
   }
   break;
 case 'TIGER SUGAR':case 'BARONESS':case 'PINOCHO':case 'FUSETTES':case 'COCO':case 'SWEET & NATURAL':case 'CONG CA PHE':
   counter(L,t(.76),rear,m,c);kettles(L+.176,rear+.167,1.152,n==='PINOCHO'?3:5);
   if(n==='FUSETTES'||n==='SWEET & NATURAL'){
     cold(a,b,1,c,2);shade(x,1.219,h,n==='FUSETTES'?brass:cream);
     if(n==='FUSETTES')goods(L,R,d-.49,1.91,9,2,brass,4);
   }else if(n==='CONG CA PHE'){
     for(let j=0;j<3;j++){const u=L+1.233+j*2.79;table(u,1.41,j===1?fern:red,oak);shade(u,1.42,h,fern,.319)}
   }else if(n==='BARONESS'){
     for(let i=0;i<2;i++){
       const u=p(.24+.49*i);table(u,1.61,oak,pale);shade(u,1.63,h,brass,.181);
     }
     striped(a,b,d-.1,1.301,front,oak);
   }else{
     counter(a,b,.784,n==='TIGER SUGAR'?ink:c,maple);drinks(a,b,.932,c);
     striped(a,b,.806,.342,.982,n==='TIGER SUGAR'?brass:oak,.111);
     panels(L,n==='PINOCHO'?1:3,rear-.13,1.914,c);
   }
   break;
 case 'LEBANON EXPRESS':case 'AMATO GYRO':case 'SHAWARMA ROYALE':case "SHELBY'S":case 'PITA AND HUMMUS':case 'ALMADINA':
   counter(a,b,1.104,m,zinc);
   for(let i=0;i<4;i++){
     const u=p(.03+.241*i);B(u,1.248,1.15,u+w*.22,1.532,1.208,[fern,orange,cream,red][i]);
   }
   panel(a,b,1.163,1.143,1.655,glazing());line(a,b,1.149,1.636,zinc);
   for(let i=0;i<(w>2.6?2:1);i++)spit(x-.44*i+(w>2.6?.27:0),rear,i?oak:orange);
   B(a-.02,rear-.61,2.334,b+.02,d-.09,2.696,pewter);
   for(let j=0;j<3;j++)line(a,b,rear-.618,2.377+.104*j,iron);
   if(n==="SHELBY'S")stools(L+.31,L+1.371,lemon,ink);
   if(n==='LEBANON EXPRESS')panels(L,2,2.207,2.195,wine);
   if(n==='SHAWARMA ROYALE')shade(x,1.437,h,brass,.243);
   break;
 case 'HERO DUMPLING':case 'LUCKY DONKATSU':case 'INDIAN STUDIO KITCHEN':case 'BARBURRITO':case 'CHUNG CHUN':case 'ROLLTATION':case 'FIREFLY BURGER':
   counter(L,R,rear-.531,c,zinc);panels(L,w>3?3:2,rear-.021,1.956,c);
   if(n==='HERO DUMPLING'){
     for(let i=0;i<3;i++)for(let j=0;j<=i;j++)stem(a+.313+.536*i,rear-.341,1.152+j*.146,1.29+j*.146,.238,maple);
     table(x,1.39,wine,oak);
   }else if(n==='CHUNG CHUN'||n==='BARBURRITO'||n==='ROLLTATION'){
     cold(a,b,1.176,c,2);
     for(let i=0;i<2;i++)shade(p(.26+.48*i),1.508,h,c);
   }else{
     stools(a+.329,b-.16,maple,c);
     if(n==='LUCKY DONKATSU')for(let i=0;i<5;i++){
       const t=a+w*i/5;
       B(t,.266,2.037,t+w/5-.034,.297,2.697,ink);
       disk(t+w/10,.241,2.371,.121,cream);
     }
     if(n==='INDIAN STUDIO KITCHEN')goods(a,b,d-.473,1.263,7,2,maple,2,.291);
   }
   break;
 case 'FIVE GUYS':case "MCDONALD'S":case 'JOLLIBEE':case "DAVE'S HOT CHICKEN":case 'POPEYES':
   counter(t(.12),t(.94),rear-.71,n==='FIVE GUYS'?chalk:maple,zinc);
   for(const i of [.27,.73])till(t(i),rear-.58);
   panels(t(.12),Math.round(W*.57),rear-.104,1.966,c);
   if(n==='FIVE GUYS'){
     for(let i=0;i<3;i++)for(let u=L+.296*(i%2);u<R-.29;u+=.592)
       panel(u,u+.296,d-.132,.547+i*.296,.843+i*.296,red);
     for(const i of [.13,.31,.78,.924]){table(t(i),1.567,red,oak);shade(t(i),1.561,h,red)}
     B(L,.173,.407,R,.204,.638,chalk);
     for(let u=L;u<R-.211;u+=.394)panel(u,u+.197,.158,.409,.633,red);
   }else if(n==="MCDONALD'S"){
     for(let i=0;i<3;i++){
       const u=R-1.3-1.078*i;B(u-.171,2.52,.189,u+.171,2.84,1.232,iron);
       B(u-.367,2.479,.741,u+.367,2.75,2.314,cream);
       screen(u,2.418,1.34,.651,ink);
     }
     stools(L+.366,t(.279),oak,lemon);striped(L,t(.28),d-.175,1.23,front,maple);
   }else if(n==='JOLLIBEE'){
     for(let i=0;i<2;i++){
       const u=p(.287+i*.46);table(u,1.321,red);shade(u,1.324,h,lemon);
       B(u-.814,2.066,.419,u+.803,2.289,1.272,red);
     }
   }else if(n==='POPEYES'){
     for(let i=0;i<4;i++){table(p(.14+.233*i),1.521,i%2?orange:oak);shade(p(.14+.233*i),1.526,h,orange)}
   }else{
     stools(a+.342,b-.14,ink,red);
     for(let i=0;i<7;i++){
       const u=L+.45+i*.811;
       disk(u,d-.163,1.612+.142*Math.cos(i),.33,i%2?rose:red);
     }
   }
   break;
 case '401 GAMES':case 'GLOBAL GIFTS':case 'CANADA GIFTS':case 'HEALTHY PLANET':case 'H MART':case 'SUPER EATER':case 'RADIANT PHARMACY':case 'BMV':
   if(n==='401 GAMES'||n==='BMV'){
     for(let j=0;j<3;j++){
       const u=p(.058+.306*j),y=j===1?1.26:.747;
       B(u,y+.436,.191,u+w*.28,y+.504,1.927,ink);
       goods(u,u+w*.28,y,.277,n==='BMV'?14:7,4,m,j*3,.401);
     }
     goods(L,R,d-.473,.54,23,4,zinc,6,.452);
     counter(R-2.146,R,2.283,m,zinc);till(R-.584,2.443);
   }else if(n==='H MART'||n==='SUPER EATER'){
     cold(a,b,.738,c);goods(L,R,d-.532,.256,12,5,zinc,3);
     for(let i=0;i<3;i++)B(a,.681,1.801+.18*i,b,.714,1.871+.18*i,i===1?lemon:c);
   }else if(n==='HEALTHY PLANET'||n==='RADIANT PHARMACY'){
     const count=n==='HEALTHY PLANET'?4:2;
     for(let i=0;i<count;i++){
       const u=p((i+.51)/count),r=Math.min(.82,w*.433/count);
       B(u-r,1.103,.217,u+r,2.716,1.352,pale);
       goods(u-r,u+r,.691,.337,6,3,c,i+1,.337);
       B(u-r,1.184,1.353,u+r,1.272,1.711,c);
     }
     counter(L,R,rear-.538,pale,c);till(X,rear-.313);
   }else{
     goods(a,b,.587,.335,7,5,oak,1,.351);
     for(let i=0;i<4;i++){
       const u=p(.21+i*.181);B(u-.169,1.221,2.22,u+.163,1.299,2.571,i%2?red:cream);
       stem(u,1.25,2.569,h,.016,zinc);
     }
   }
   break;
 case 'NAILS ON YONGE':
   goods(L,R,d-.447,1.214,18,4,rose,9,.216);
   for(let i=0;i<3;i++){
     const u=p(.17+.334*i);
     counter(u-.496,u+.443,1.102,cream,rose,.81);
     stem(u,2.127,.203,.633,.21,plaster);
     rod(v(u+.261,1.416,.88),v(u+.343,1.444,1.31),.021,zinc,5);
     B(u,1.381,1.285,u+.41,1.495,1.343,white);
   }
   break;
 case 'KODAK LENS':
   for(const [u,q] of [[L,L+1.25],[a,b]]){
     counter(u,q,.787,plaster,lemon,.74);
     for(let j=0;j<4;j++){
       const z=.882+j*.328;B(u,.884,z,q,1.247,z+.035,zinc);
       for(let t=u+.242;t<q-.193;t+=.477){
         for(const k of pair)disk(t+.088*k,.911,z+.134,.076,j%2?umber:ink);
         B(t-.061,.893,z+.143,t+.073,.946,z+.171,brass);
       }
     }
   }
   break;
 case 'CELLPHONE 2GO':case "BOYD'S":
   counter(a,b,.645,zinc,ink,.891);goods(a,b,1.228,1.052,4,4,zinc,5,.271);
   if(n==="BOYD'S")goods(L,R,d-.57,.545,11,4,oak,4);
   break;
 case 'BODY AND SPIRIT':case 'CANNA CABANA':case 'ONE PLANT':
   counter(a,b,1.261,oak,cream);
   for(let i=0;i<6;i++)panel(L,R,.207,.43+.214*i,.621+.214*i,i%3?m:c);
   if(n==='ONE PLANT')striped(a,b,.259,.231,2.443,oak,.168);
   else goods(L,R,d-.497,.437,9,4,zinc,n==='BODY AND SPIRIT'?2:5);
   break;
 case 'ZANZIBAR':
   panel(a,b,.316,.32,front,wine);
   for(let i=0;i<12;i++){const u=p(i/12);B(u,.221,.206,u+w*.034,.309,front,umber)}
   for(const u of [L+.199,L+1.434]){stem(u,1.179,.22,1.261,.045,brass);stem(u,1.179,.198,.283,.191,brass)}
   break;
 case 'RAVEN GALLERY':case 'CRAZY GROTTO':case 'OKYO':case 'ROUNDABOUT':
   if(n==='ROUNDABOUT'){
     door(X,2.8,.214,1.887,2.321,oak);
     disk(x,.524,1.683,.627,brass);disk(x,.478,1.683,.541,ink);
     for(let i=0;i<12;i++)disk(x+.438*Math.sin(i*.524),.44,1.683+.438*Math.cos(i*.524),.031,cream);
     rod(v(x-.267,.421,1.71),v(x,.421,1.692),.027,brass,5);
     rod(v(x,.421,1.692),v(x+.139,.421,1.998),.026,brass,5);
   }else{
     const count=n==='OKYO'?6:3;
     for(let i=0;i<count;i++){
       const u=p((i+.5)/count),r=w*.383/count,z=.77+.242*(i%3);
       B(u-r,.928,.217,u+r,1.524,z,m);
       stem(u,1.211,z,z+.394,.172,i%2?c:pewter,.058);
       B(u-r,1.932,1.084,u+r,2.051,2.321,brass);
       panel(u-r*.88,u+r*.88,1.922,1.138,2.269,hues[i*2]);shade(u,1.246,h,c,.119);
     }
   }
   break;
 case 'DALDONGNAE':case 'CONGEE QUEEN':case "BARBERIAN'S":case 'YONGE ST WAREHOUSE':case 'SALAD KING':
   if(n==='DALDONGNAE'){
     table(x,1.32,oak,iron,1);stem(x,1.32,1.813,h,.088,brass);
     stem(x,1.32,1.593,1.844,.321,brass,.119);stem(x,1.32,.941,.983,.274,zinc);
   }else if(n==='CONGEE QUEEN'){
     for(const u of [L+1.33,L+3.64,R-1.37,R-3.74]){
       table(u,1.373,oak,stone);shade(u,1.383,h,red,.254);
       for(let i=-2;i<=2;i++)for(const j of pair){
         rod(v(u+i*.432,2.531,1.964),v(u+i*.432+j*.214,2.531,2.627),.023,brass,4);
         rod(v(u+i*.432,2.531,1.964),v(u+i*.432+j*.214,2.531,1.307),.023,brass,4);
       }
     }
   }else if(n==='SALAD KING'){
     for(let i=0;i<14;i++)B(a,1.243+.274*i,.204,b,1.521+.274*i,.338+i*.177,concrete);
     for(const u of [a,b])rod(v(u,1.249,1.249),v(u,4.939,3.583),.046,zinc,6);
   }else{
     counter(L,R,rear-.736,umber,maple);goods(L,R,d-.471,1.28,15,3,oak,8,.422);
     for(let u=a+1;u<b-.582;u+=2.227){table(u,1.28,c,oak);shade(u,1.281,h,brass)}
   }
   break;
 case 'AHMETZADE':
   counter(a,b,.58,cream,brass,.866);
   panel(a,b,.669,.91,1.537,glazing());line(a,b,.627,1.55,brass);
   for(let i=0;i<3;i++){
     const u=p((i+.5)/3),r=w*.154;
     B(u-r,.782,.943,u+r,1.252,1.017,brass);
     for(let j=0;j<5;j++)for(let k=0;k<2;k++){
       const x=u-r+.067+j*r*.37,y=.79+.221*k;
       B(x,y,1.018,x+r*.306,y+.184,1.091,(i+j)%2?maple:lemon);
       stem(x+.048,y+.081,1.091,1.113,.036,lime);
     }
     shade(u,.989,h,brass,.157);
   }
   break;
 }
}
export function frontage(a,b,h,id,n,m,count,j){
 const l=a+.145,r=b-.145,top=h-.843;
 B(a,-.067,.129,l,.396,h,m);B(r,-.067,.13,b,.398,h,m);
 if(!n){cases(id,l,r,h,m,j,count);return}
 const [width,y,s,d,wall,c]=layout[n];
 const doorWidth=Math.min(width,r-l-.762*(count-1)),pitch=(r-l-doorWidth)/(count-1);
 const u=l+j*pitch,t=u+doorWidth,k=(u-l)>(r-t),A=(k?l:t)+.122,C=(k?u:r)-.122;
 B(l,.086,.144,r,d,.198,stone);
 B(l,.147,top+.011,r,d,top+.117,wall);
 B(l,-.038,top,r,.427,h,m);
 panel(l,r,d,.194,top+.076,wall);
 for(const x of [l,r])B(x-.029,.07,.204,x+.029,d,top,wall);
 doorway(u,t,y,top,id,m);
 for(let i=0;i<count;i++)if(i!==j){
   const q=l+i*pitch+(i>j?doorWidth-pitch:0),p=q+pitch;
   panel(q,p,.125,s,top,glazing());
   B(q,.012,.141,p,.26,s,wall);B(q,-.067,s-.035,p,.24,s+.047,m);
   B(q-.034,.003,s,q+.034,.19,top,m);
   if(top>3.026||['BARONESS','FUSETTES'].includes(n))
     B(q,.052,top-.517,p,.184,top-.453,m);
   if(n==='FUSETTES'||n==='BARONESS')B((q+p)/2-.019,.031,s,(q+p)/2+.019,.166,top,brass);
   if(i%2===0)B(q+.144,.647,top-.038,p-.132,.746,top+.043,['SCOTIABANK','KODAK LENS','RADIANT PHARMACY','401 GAMES'].includes(n)?white:lamp);
 }
 fit(n,l,r,A,C,d,top,wall,c);
 emitter(v((l+r)/2,1.423,top-.356),Math.min(6.5,(r-l)*.77),22,c===aqua||n==='401 GAMES'?0xd7e7ff:0xffdfad);
}
export function returning(a,b,h,n,m,c,fg,count,j,letter){
 frontage(a,b,h,'',n,m,count,j);
 B(a+.066,-.203,h-.952,b-.066,.106,h-.046,c);
 label(n,(a+b)/2,-.232,h-.52-letter*.5,b-a-.42,letter,fg);
}
