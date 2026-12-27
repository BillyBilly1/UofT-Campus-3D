import { lettering } from '../yonge-letters.js';
const label = lettering(fallbackRun,false);
import {dominionFront,dominionReturn} from './dominion.js';
import {mechanical,service} from './lanes.js';
import {frontage,returning} from './interiors.js';
import {walton} from './walton.js';
// Measured stationing of the party walls is in plan.js. Distances here
// follow the frontage from left to right, facing the building. Tenant
// boundaries inside larger lots are inferred from the POIs and photographs.
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,face,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,awning,canopy,label as fallbackRun,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain} from '../axis-north/fabric.js';
import {arch,opening} from '../bloor/detail.js';
import {blocks} from './plan.js';
const navyBlue=new M(0x20304f,.48);
const white=new M(0xfff7ec,1.63), yellow=new M(0xffc430,1.67), lime=new M(0x8cbf39,1.43),
  orange=new M(0xe97228,.29), cyan=new M(0x1395a0,.31),blue=new M(0x235479,.46),pink=new M(0xeb8fbc,.34),alum=new M(0xb6b3b5,.398),
  calico=new M(0xd7b779,.0212),winebrick=new M(0x69382e,.0215),honey=new M(0xab6b52,.0215),warm=new M(0xbb8154,.0216),
  matt=new M(0x323535,.0214),newred=new M(0xe4232f,1.47),char=new M(0x272128,.432);
const paints={white,yellow,lime,orange,cyan,blue,pink,alum,ink,red,chalk,fern,oak,wine,brass,newred,cream,lamp,stone,char,clay};
// bay limits, civic ID, lettering, display, joinery, fascia, foreground,
// glass count/door index, composition and upper lettering
export const shops={
  ellington:[
    [11.45,'7 Carlton','SCOTIABANK','desk','char','ink','newred',6,2,'ribbon'],
    [16.56,'439A','TIGER SUGAR','coffee','ink','char','lamp',3,1,'script'],
    [22.46,'439','LEBANON EXPRESS','diner','red','red','white',4,2,'cove'],
    [25.16,'439','CELLPHONE 2GO','care','alum','blue','white',2,1,'blade'],
    [28.85,'437A','COLLEGE CURRENCY','desk','ink','yellow','ink',2,0,'rate'],
    [35.31,'437','HERO DUMPLING','diner','wine','cream','red',4,0,'lantern'],
    [40.02,'435B','CANNA CABANA','market','fern','white','fern',3,2,'wood'],
    [0,'435','POPEYES','diner','orange','orange','white',6,1,'p'],
  ],
  games:[[7.82,'433','','empty','char','oak','lamp',4,3,'shade'],[0,'431','401 GAMES','market','alum','char','white',7,5,'cards']],
  college:[
    [5.62,'429','INDIAN STUDIO KITCHEN','diner','wine','orange','white',3,1,'lantern'],
    [11.06,'429A','AMATO GYRO','diner','ink','red','white',3,0,'blade'],
    [17.69,'427','RADIANT PHARMACY','care','alum','white','blue',3,2,'cross'],
    [23.25,'425','GLOBAL GIFTS','fashion','ink','blue','yellow',4,3,'flag'],
    [34.48,'423','423','desk','alum','char','white',6,2,'glass'],
    [43.54,'421','BARONESS','coffee','oak','cream','ink',5,3,'cove'],
    [0,'419','BARBURRITO','diner','ink','red','white',4,0,'script'],
  ],
  office:[[6.58,'415B','LUCKY DONKATSU','diner','ink','ink','white',4,2,'wood'],
    [13.11,'415A','NAILS ON YONGE','care','alum','ink','pink',4,3,'ribbon'],
    [19.75,'415','415','desk','char','ink','white',3,1,'number'],
    [26.26,'411','SWEET & NATURAL','coffee','char','ink','white',3,0,'ribbon'],
    [0,'409','SHAIR DENTAL','desk','alum','ink','white',3,1,'ribbon']],
  fus:[[0,'407A','FUSETTES','coffee','oak','ink','lamp',4,1,'wood','LA FUZION']],
  stewart:[[5.09,'405A','','empty','ink','ink','lamp',3,0,'shade'],[10.36,'403','','empty','alum','char','lamp',3,2,'shade'],[0,'401','','empty','ink','char','lamp',3,1,'shade']],
  gerrard:[[0,'399','','empty','ink','char','cream',7,4,'shade']],
  bbq:[[3.64,'361','DALDONGNAE','diner','oak','char','lamp',2,1,'lantern','KOREAN BBQ'],[0,'361','BODY AND SPIRIT','market','fern','ink','white',3,1,'wood']],
  spirit:[[0,'359','ZANZIBAR','desk','ink','red','white',4,0,'neon']],
  shaw:[[0,'357',"SHELBY'S",'diner','ink','ink','yellow',4,2,'blade']],
  pita:[[4.03,'357','PITA AND HUMMUS','diner','red','red','white',2,1,'flag'],[0,'355','FIREFLY BURGER','diner','ink','oak','lamp',2,0,'wood']],
  snail:[[4.55,'333','RAVEN GALLERY','art','ink','char','white',3,0,'script'],[9.61,'333','ONE PLANT','market','alum','fern','white',3,2,'cove'],
    [23.45,'329','FIVE GUYS','diner','red','red','white',8,4,'checker'],
    [25.72,'329','BANH MI BOYS','stair','ink','ink','white',1,0,'stair'],
    [0,'329','','empty','char','ink','white',1,0,'shade']],
  eater:[[0,'376','SUPER EATER','market','char','ink','white',3,0,'blade']],
  ramen:[[4.71,'374','COTTI COFFEE','coffee','red','red','white',3,1,'cups'],[0,'374A','IKKOUSHA','diner','ink','chalk','red',3,2,'lantern']],
  walton:[[4.55,'372',"OSMOW'S",'diner','char','ink','yellow',3,2,'cove','SHISHA PASHA'],[0,'372','PASTABLE','diner','oak','wine','lamp',3,1,'wood']],
  gift:[[3.55,'368','CRAZY GROTTO','art','ink','wine','white',2,0,'blade'],[0,'370','CANADA GIFTS','fashion','red','white','red',3,2,'flag','THAI ON YONGE']],
  shawarma:[[1.15,'364A','','empty','ink','ink','chalk',1,0,'shade'],[3.09,'366','PINOCHO','coffee','oak','cream','ink',2,0,'cups'],[0,'366','SHAWARMA ROYALE','diner','char','wine','yellow',2,1,'script']],
  kodak:[[0,'364','KODAK LENS','care','char','yellow','red',5,1,'optics','TORONTO EYECARE']],
  congee:[[0,'362','CONGEE QUEEN','diner','char','char','yellow',7,3,'fish','BAR KARAOKE LOUNGE']],
  mac:[[0,'356',"MCDONALD'S",'diner','ink','char','white',8,3,'arches']],
  salad:[[10.29,'340','SALAD KING','diner','ink','ink','red',5,3,'salad','APERTURE ROOM'],[0,'346','OKYO','art','ink','oak','white',6,4,'ribbon']],
  mart:[[0,'338','H MART','market','ink','red','white',4,1,'mart']],
  warehouse:[[0,'336','YONGE ST WAREHOUSE','diner','oak','char','white',4,3,'pub']],
  jolly:[[0,'334','JOLLIBEE','diner','red','red','white',5,1,'bee']],
  escape:[[0,'332','ROUNDABOUT','art','ink','char','lamp',4,2,'blade']],
  baklava:[[0,'330','AHMETZADE','coffee','brass','wine','lamp',4,2,'script']],
  daves:[[0,'328',"DAVE'S HOT CHICKEN",'diner','red','cream','red',4,1,'daves']],
  planet:[[0,'322','HEALTHY PLANET','market','alum','blue','white',8,2,'leaf']],
};
const salt=new M(0xb9b7ad,.0212);
const bar=(x,y,z,r,m)=>rod(v(x,y+.035,z),v(x,y-.03,z),r,m,24);
function motif(t,x,y,z,r,m){
 for(let j=0;j<24;j++){
   const a=j*Math.PI/12,b=a+Math.PI/12;
   rod(v(x+Math.cos(a)*r,y,z+Math.sin(a)*r),v(x+Math.cos(b)*r,y,z+Math.sin(b)*r),t,m,5);
 }
}
function emblem(kind,x,w,a,b,n,m,c,fg,h,top){
 const z=h-.71,y=-.272;
 if(kind==='neon'){
   const trim=new M(0xff5258,1.68),gold=new M(0xffbf3e,1.51);
   const star=(u,t,r,d)=>{
     for(let i=0;i<10;i++){
       const pt=j=>v(u+r*(j%2?.422:1)*Math.sin(Math.PI*j/5),d,t+r*(j%2?.422:1)*Math.cos(Math.PI*j/5));
       rod(pt(i),pt(i+1),.021,r>.38?gold:trim,6);
     }
   };
   for(let u of [.178,w-.178])rod(v(u,-.161,h),v(u,-.161,11.27),.049,trim,6);
   for(let t of [11.23,11.12])B(0,-.229,t,w,-.143,t+.049,trim);
   for(let j=0;j<9;j++)star(.393+j*.833,j%2?8.33:10.664,j%2?.488:.361,-.287);
   B(.54,-.613,h+.088,1.965,-.309,10.878,wine);
   for(let u of [.629,1.861])B(u,-.645,h+.089,u+.042,-.55,10.88,trim);
   Array.from('ZANZIBAR').forEach((l,i)=>label(l,1.26,-.689,10.061-i*.767,.83,.591,gold));
   for(let x=.29;x<w;x+=.22)bar(x,-1.349,2.881,.048,gold);
   B(0,-1.336,2.773,w,.123,3.026,navyBlue);
   B(.085,-1.274,3.007,w-.088,-.039,4.307,wine);
   for(let j=0;j<8;j++)label('ZANZIBAR'[j],.661+j*.837,-1.331,3.139+j*.048,.917,.713,trim,.136);
   for(let k of [1.64,5.267])star(k,3.955,.366,-1.351);
   emitter(v(w/2,-1.96,3.472),8.24,64,0xff6c61);
   return;
 }
 if(kind==='shade')return;
 const projecting=['blade','flag','comic','coffee','lantern','bee','p','rate','cross'].includes(kind);
 if(['wood','cups','pub','salad'].includes(kind)){
   for(let j=a+.068;j<b-.067;j+=.146)B(j,-.114,h-.95,j+.092,.11,h+.029,kind==='wood'?oak:m);
 }
 if(kind==='cove')awning(a+.043,b-.043,.02,h-1.091,.76,c);
 if(kind==='glass'||kind==='number'||kind==='ribbon')canopy(a+.088,b-.088,.076,h-1.087,1.13,kind==='glass'?ice:ink);
 if(projecting){
    place(v(b-.125,-1.457,0),Y,()=>{
      for(let j of [h-.61,h+.31])B(0,-.045,j,1.671,.043,j+.074,ink);
      for(const side of pair){
        bar(.57,side*.067,h-.101,.538,c);
        place(v(.57,-side*.124,0),X.scale(side),()=>{
          if(kind==='cross'){
            B(-.103,-.028,h-.516,.103,.046,h+.315,fern);
            B(-.415,-.035,h-.199,.415,.052,h+.009,fern);
          }else label(kind==='rate'?'FX':kind==='comic'?'S':n[0],0,-.02,h-.355,.766,.526,fg);
        });
      }
    });
 }
 B(a+.092,-.204,h-.961,b-.092,.049,h-.021,c);
 if(kind==='daves'||kind==='checker')for(let j=a+.15;j<b-.29;j+=.43){
   for(let k=0;k<2;k++)B(j+.13*k,-.223,h-1.053+k*.11,j+.124+.13*k,-.202,h-.941+k*.11,kind==='daves'?red:white);
 }
 if(kind==='checker'){
   for(let k of [a+.53,b-.53]){
     B(k-.25,-.421,.183,k+.25,-.029,h-.61,red);
     Array.from('FIVE GUYS').forEach((l,i)=>label(l,k,-.432,h-1.415-i*.281,.39,.245,white));
   }
   B(a+.352,-1.14,h-1.29,b-.352,-.174,h-1.084,red);
   for(let j=a+.41;j<b-.39;j+=.44)bar(j,-1.156,h-1.174,.057,lamp);
 }
 if(kind==='cards'){
   label('401',x-3.915,y,z-.018,2.452,.672,lime,.157);
   label('GAMES.CA',x+1.286,y,z,7.381,.682,white,.086);
   B(a+.084,-.213,h-1.321,b-.084,-.046,h-.949,char);
   label('SPORTS CARDS   BOARD GAMES   TRADING CARDS',x,y,h-1.271,w-.55,.238,white);
   for(let i=0;i<5;i++)B(a+1.32+i*2.69,-.665,h+.022,a+1.59+i*2.69,.04,h+.142,alum);
   return;
 }
 if(kind==='fish'){
    for(let d of pair)for(let k=0;k<4;k++)for(let j=0;j<3;j++){
      const u=x+d*(w*.488-.478*k);
      for(let s=0;s<11;s++){
        const pt=i=>v(u+.253*Math.sin(i*.213),-.232,h-.16-j*.247+.256*Math.cos(i*.213));
        rod(pt(s),pt(s+1),.014,pewter,4);
      }
    }
 }
 if(kind==='arches'){
   B(b-2.391,-.329,h-1.28,b-.323,-.126,h+.87,red);
   for(const k of [-1,1])for(let i=0;i<14;i++){
     const p=i=>v(b-1.35+k*.389+.381*Math.cos(i*Math.PI/14),-.39,h-.86+1.386*Math.sin(i*Math.PI/14));
     rod(p(i),p(i+1),.102,yellow,6);
   }
 }
 if(kind==='bee'){
   B(a+.163,-.218,h-1.333,b-.116,-.023,h-.946,ink);
   label('CHICKEN BURGERS SPAGHETTI',x,-.243,h-1.284,w-.54,.274,white);
 }
 if(kind==='lantern')for(let i of pair){
   const u=x+i*(w*.5-.293);
   rod(v(u,-.477,h-.242),v(u,-.477,h-1.64),.018,ink,5);
   rod(v(u,-.491,h-1.869),v(u,-.491,h-1.216),.204,newred,12);
   for(let j=0;j<5;j++)rod(v(u,-.491,h-1.801+j*.122),v(u,-.491,h-1.766+j*.122),.215,wine,10);
 }
 if(kind==='optics'){
    for(const j of pair)motif(.037,x+2.95+j*.322,y,h-.481,.291,char);
    B(x+2.82,y-.041,h-.517,x+3.11,y,h-.437,char);
 }
 if(kind==='leaf'){
   bar(x,y-.012,h-.462,.443,yellow);
   for(let d of pair)rod(v(x-.23,-.357,h-.76),v(x+.294,-.357,h-.147),.143,d===1?lime:fern,7,.032);
   for(let d of pair)label(d<0?'HEALTHY':'PLANET',x+d*3.15,-.282,h-.821,5.054,.741,white);
 }else if(kind==='bee'){
   const u=b-1.11;
   bar(u,y-.023,h-.41,.474,white);bar(u,y-.12,h-.484,.395,red);
   for(const k of pair){bar(u+.151*k,y-.189,h-.436,.079,white);bar(u+.153*k,y-.211,h-.436,.041,ink);bar(u+k*.228,y-.211,h+.038,.192,white)}
   label(n,x-.77,y,z-.096,w-2.781,.742,fg,.113);
 }else{
   const large=['mart','fish','arches','checker','salad','daves','ribbon','number'].includes(kind);
   const sh=kind==='arches'?-1.26:kind==='optics'?-.83:0;
   label(n,x+sh,y,large?z-.086:z+.023,Math.min(w*.882+sh*1.63,kind==='fish'?8.48:18),large?.71:w<4?.393:.531,fg,kind==='script'?.164:0);
 }
 if(top){
   const u=kind==='fish'?b-2.1:x;
   B(u-Math.min(w*.45,2.77),-.292,h+.205,u+Math.min(w*.45,2.77),-.041,h+.84,m);
   label(top,u,-.317,h+.35,Math.min(w*.84,5.26),.343,white);
 }
}
// 329 Yonge. The street door leads directly to a red stair beside the
// burger counter. Only the upper storey has dining tables.
function upper329(a,b,h){
  const left=a+.12,right=b-.69,x=(left+right)/2;
  B(a,-.112,.146,left,6.41,h,char);
  B(right,-.15,.146,b,6.41,h,ink);
  B(left,5.83,.166,right,6.41,h,wine);
  B(left,-.062,.142,right,5.891,.213,lead);
  B(left,.086,h-.648,right,6.298,h,ink);
  for(let j=0;j<17;j++){
    const y=.84+j*.282,z=.212+(j+1)*.182;
    B(left,y,.21,right,y+.287,z,red);
    B(left,y-.019,z-.032,right,y+.061,z+.007,ink);
    B(left,y+.076,z,right,y+.096,z+.006,alum);
  }
  for(const u of [left+.081,right-.086]){
    rod(v(u,.544,1.012),v(u,5.534,4.211),.043,alum,8);
    for(let k=0;k<4;k++){
      const z=1.08+k*.856;
      rod(v(u,.66+k*1.336,z),v(u+(u<x?-.09:.09),.66+k*1.336,z),.023,alum,6);
    }
  }
  door(x,.162,.193,right-left-.021,2.448,alum);
  panel(left,right,.167,2.64,3.08,glazing());
  B(a,-.142,3.08,b,.58,h,cream);
  const c=v(x,-.196,3.847);
  const tip=j=>c.add(v(.791*Math.sin(j*Math.PI/5+.259),0,.741*Math.cos(j*Math.PI/5+.259)).scale(j%2?.613:1));
  for(let j=0;j<10;j++){
    const u=tip(j),t=tip(j+1);
    tri(c,t,u,newred);tri(c,u,t,newred);
    rod(u,t,.034,ink,6);
  }
  label('BANH MI',x,-.264,3.871,.791,.147,white);
  label('BOYS',x,-.268,3.657,.634,.157,white);
  [...'BANH MI BOYS'].forEach((l,k)=>{if(l!==' ')label(l,b-.339,-.176,2.849-k*.227,.295,.163,newred)});
  for(let j=0;j<3;j++){
    const u=a-6.21+j*2.451;
    B(u-.671,.817,h+.087,u+.671,1.689,h+.879,oak);
    B(u-.706,.76,h+.869,u+.704,1.741,h+.932,chalk);
    for(const d of pair)B(u+d*.87-.199,.848,h+.104,u+d*.87+.199,1.472,h+.621,red);
    rod(v(u,1.079,h+2.121),v(u,1.079,h+3.982),.019,lead,6);
    rod(v(u,1.079,h+2.092),v(u,1.079,h+2.364),.223,lamp,12,.053);
  }
  emitter(v(x,.463,2.786),4.12,36,0xffdbb7);
}
export function retail(w,h,rows){
 let a=0;
 for(const [limit,id,n,k,s,t,u,count,j,kind,top] of rows){
   const b=limit||w,x=(a+b)/2,m=paints[s],c=paints[t],fg=paints[u];
   if(id==='364A'){
     // The independent parcel is south of both 366 POIs. Approximate
     // the narrow separate access without adding a third business.
     B(a,-.047,.162,b,1.124,h,lead);
     B(a+.077,-.122,.215,b-.077,.081,2.611,iron);
     B(a+.148,-.147,1.278,b-.148,-.119,2.494,ink);
     B(a+.211,-.209,.982,a+.267,-.109,1.398,zinc);
     label(id,x,-.136,2.837,.837,.211,chalk);
     a=b;continue;
   }
   if(kind==='stair'){upper329(a,b,h);a=b;continue}
   if(walton(n,a,b,h)){a=b;continue}
   frontage(a,b,h,id,n,m,count,j);
   emblem(kind,x,b-a,a,b,n,m,c,fg,h,top);
   if(n)emitter(v(x,-.478,h-.511),5.12,k==='market'?37:29,['care','market','desk'].includes(k)?0xdde9ff:0xffd3a3);
   a=b;
 }
}
// No anonymous infill. Listed entries each describe one measured mass or
// historic party-wall subdivision, with individual window and trim surveys.
const details={
 games:[10.71,4.53,2,8,winebrick,stone,'gallery'],
 fus:[8.42,4.14,1,3,clay,salt,'flat'],
 stewart:[11.87,3.98,2,9,clay,warm,'round'],
 gerrard:[11.62,4.53,2,4,matt,ash,'screen'],
 montreal:[11.19,3.91,1,2,cream,stone,'dominion'],
 eater:[8.85,3.78,1,2,chalk,salt,'roof'],
 ramen:[8.94,3.79,1,4,chalk,ash,'roof'],
 walton:[8.35,3.94,1,4,slate,concrete,'sloped'],
 gift:[8.54,3.88,1,3,honey,calico,'flat'],
 shawarma:[8.74,3.79,1,2,clay,pewter,'project'],
 kodak:[8.67,4.061,1,4,chalk,concrete,'flat'],
 congee:[8.65,4.169,1,5,matt,brass,'wide'],
 mac:[8.763,4.47,1,6,alum,lead,'wide'],
 salad:[11.32,4.528,2,7,salt,stone,'gallery'],
 mart:[10.91,4.064,2,3,clay,cream,'flat'],
 warehouse:[10.97,3.891,2,3,winebrick,oak,'project'],
 jolly:[10.83,4.112,2,4,chalk,concrete,'wide'],
 escape:[10.99,4.133,2,3,honey,stone,'round'],
 baklava:[8.42,3.944,1,3,winebrick,cream,'flat'],
 daves:[8.48,3.992,1,3,cream,ash,'flat'],
 planet:[8.64,4.663,1,7,alum,pewter,'glass'],
 bbq:[9.52,4.33,1,3,winebrick,oak,'project'],
 spirit:[11.01,3.976,2,3,honey,cream,'flat'],
 shaw:[7.36,3.69,1,2,concrete,linen,'screen'],
 pita:[7.34,3.69,1,3,salt,clay,'screen'],
 snail:[13.24,4.78,2,7,alum,ink,'glass'],
 bmv:[8.34,4.24,1,8,chalk,alum,'glass'],
 books:[6.95,3.31,1,4,winebrick,cream,'flat'],
};
export function historic(w,h,z,l,n,m,t,kind){
 const pitch=w/n,dy=(h-z)/l;
 B(0,-.118,z-.032,w,.414,z+.145,t);
 if(kind==='screen'){
   B(0,0,z,w,.421,h,m);
   for(let i=0;i<n;i++){
     const a=i*pitch,u=a+pitch;
     B(a+.13,-.089,z+.321,u-.13,.047,h-.391,i%2?m:lead);
     for(const f of [a+.22,a+.48,u-.48,u-.22])B(f,-.133,z+.302,f+.034,.049,h-.376,t);
   }
 }else if(kind==='glass'||kind==='wide'){
   if(kind==='glass')curtain(0,w,.03,z,h,n,l,[],3.23);
   else{
     B(0,0,z,w,.566,z+.559,m);
     for(let i=0;i<l;i++){
       pane(.291,w-.291,z+dy*i+.559,z+(i+1)*dy-.691,n,iron,.012,i,3.033);
       for(let x of [0,w-.291])B(x,0,z,x+.291,.631,h,m);
       B(.291,0,z+(i+1)*dy-.691,w-.291,.421,z+(i+1)*dy+(i+1<l?.559:0),m);
     }
   }
 }else{
   for(let i=0;i<l;i++){
     const low=z+dy*i,high=low+dy,r=pitch*(kind==='round'?.295:kind==='gallery'?.379:.329);
     B(0,0,low,w,.531,low+.626,m);
     for(let j=0;j<n;j++){
       const x=pitch*(j+.5),a=x-r,b=x+r,bay=kind==='project'&&j===1;
       B(j*pitch,0,low+.626,a,.537,high,m);
       B(b,0,low+.626,(j+1)*pitch,.534,high,m);
       const d=bay?-.419:.009;
       if(bay)for(const s of pair)B(x+s*r-.061,d,low+.434,x+s*r+.064,.321,high-.253,t);
       opening(x,d,low+.626,high-.628,r*2,high,m,t,kind==='round',kind==='round'?1:kind==='gallery'?3:2,j*13+i*3);
       if(kind==='round'){
         for(const k of pair)B(x+r*k-.042,-.076,low+.39,x+r*k+.043,.078,high-.609-r,t);
         B(a-.161,-.15,low+.481,b+.161,.173,low+.589,calico);
         if(j%3===0){
           const u=j*pitch;
           B(u-.116,-.142,low,u+.116,.252,high,clay);
           for(let k=0;k<5;k++)B(u-.137,-.181,low+.166+.586*k,u+.137,-.121,low+.254+.586*k,warm);
         }
       }
     }
     if(kind==='round'||kind==='gallery'){
       B(0,-.134,high-.267,w,.273,high-.161,t);
       for(let j=.12;j<w;j+=.217)B(j,-.172,high-.395,j+.099,.066,high-.264,t);
     }
   }
 }
 if(kind==='roof'||kind==='sloped'){
   const a=v(0,-.148,h),b=v(w,-.148,h),c=v(w,1.885,h+2.456),d=v(0,1.885,h+2.456);
   quad(a,b,c,d,slate);tri(a,d,v(0,1.885,h),ink);tri(c,b,v(w,1.885,h),ink);
   B(0,1.803,h,w,2.01,h+2.453,slate);
   for(let j=.06;j<w;j+=.438)rod(v(j,-.176,h),v(j,1.863,h+2.468),.019,lead,5);
   for(let i=0;i<n;i+=2){
     const x=(i+1)*w/n;
     B(x-.661,-.148,h+.274,x+.661,1.68,h+1.731,slate);
     pane(x-.546,x+.546,h+.388,h+1.672,2,ink,-.469,i,.283);
     tri(v(x-.807,-.296,h+1.714),v(x+.807,-.296,h+1.714),v(x,-.296,h+2.214),t);
     for(let d of pair)rod(v(x+.808*d,-.343,h+1.715),v(x,-.343,h+2.246),.055,lead,5);
   }
 }
 B(-.017,-.141,h-.311,w+.017,.228,h-.107,t);
 B(-.046,-.216,h-.127,w+.046,.29,h+.012,lead);
 if(kind==='round'||kind==='roof')for(let i=.16;i<w-.153;i+=.391){
   B(i-.086,-.187,h-.482,i+.087,.121,h-.283,t);
   B(i-.119,-.217,h-.371,i+.12,.048,h-.271,t);
 }
}
function books(w,id){
 if(id==='bmv'){
   frontage(0,13.22,4.24,'','BMV',alum,7,3);
   B(.176,-.233,3.083,13.22,.179,4.884,chalk);
   label('BMV',6.58,-.244,3.635,5.676,1.09,newred);
   label('BOOKS MAGAZINES VIDEOS',6.58,-.25,3.219,6.101,.293,red);
   returning(13.22,w,4.24,'ALMADINA',ink,ink,orange,3,1,.499);
   B(.11,-.662,.185,.529,.129,8.326,red);
   place(v(.431,-1.514,0),Y,()=>{
     B(0,-.061,2.722,1.352,.16,7.721,red);
     Array.from('BMV').forEach((c,i)=>label(c,.713,-.092,6.241-i*1.477,1.092,1.138,white));
   });
   for(let i=0;i<6;i++){
     if(i===3)continue;
     const x=1.092+i*1.818;
     for(let j=0;j<23;j++)B(x-.872+j*.071,.559,.369,x-.812+j*.071,.771,.652+.042*(j%5),[wine,oak,red,blue,linen,fern][j%6]);
   }
 }else returning(0,w,3.31,"BARBERIAN'S",wine,ink,lamp,6,4,.43);
}
export function lowrise(){
 for(const [id,args] of Object.entries(details)){
   const r=blocks[id], [h,z,l,n,m,t,k]=args;
   const front=id==='bmv'?0:id==='books'?2:r[0][0]<1570?1:['bbq','spirit','shaw','pita'].includes(id)?3:0;
   if(id==='montreal')group('378 / 380 Yonge • Former Dominion Bank and Gerrard return');
   else group((shops[id]?.map(q=>q[1]).join(' / ')||id)+' Yonge • '+(shops[id]?.map(q=>q[2]).join(' • ')||id));
   perimeter(r,(w,index)=>{
     if(id==='montreal'&&index===1)return dominionFront(w);
     if(id==='montreal'&&index===2)return dominionReturn(w);
     if(index===front){
       if(shops[id])retail(w,z,shops[id]);else books(w,id);
       historic(w,...args);
       return;
     }
     const exposed=(index===0&&['walton','planet'].includes(id))||(index===2&&['salad','gift'].includes(id))||(index===1&&['gerrard','games'].includes(id));
     if(exposed){
       if(id==='walton'){
         returning(w-6,w,z,'CHUNG CHUN',red,yellow,ink,3,0,.41);
         returning(w-11,w-6,z,'COCO',orange,orange,white,3,1,.55);
         frontage(0,w-11,z,'403','',clay,4,1);
       }else if(id==='salad'){
         returning(w-9.4,w,z,'CONG CA PHE',fern,fern,white,5,2,.481);
         curtain(0,w-9.4,.073,.14,z,10,1,[3],3.25);
       }else if(id==='planet'){
         returning(0,w,z,'HEALTHY PLANET',alum,blue,white,9,6,.53);
       }else curtain(0,w,.081,.071,z,Math.max(2,Math.floor(w/2.25)),1,[],2.83);
       historic(w,h,z,l,Math.max(2,Math.floor(w/2.721)),m,t,k);
     }else{
       panel(0,w,.017,.12,h,m);
       const rear=id==='gerrard'?3:(front+2)%r.length;
       if((index===rear||id==='games'&&index===4)&&w>3.44)service(id,w,z,h,l,m);
     }
   });
   crown(r,h+.042,lead,.226);
   mechanical(id,r,front,h+.043);
 }
}
