import {raised} from '../architecture/sign.js';
// Bay and Dundas. The two long glazed openings on the north side
// have a 100 mm reveal in f4438, 4443 and 4458–61. The three western
// ones break at different survey heights (f4462–64). Fascia and sign
// layouts follow the two corners in the TMU and 2025 NW views.
import {M,plate,quad,tri,rod,pole,emitter,ink,white,iron,steel,black,zinc} from '../geometry.js';
import {vision,clear,safety,ceramic,lettering,led,light,louvre,satin,wire} from './parts.js';
import {bayWall,cutCorner,roofLine,bayService,schoolXY,columns} from './rogers-plan.js';
import {line,box,pt,paving,slab,footprint,limestone,sand,curtainBlack,
  acid,opal,fin,slate,grey,brushed,parapet,concrete,soffit,ceiling,recess} from './rogers-site.js';
import {buy,cornerScreen,marks,redLetters,tireBlade} from './rogers-signs.js';

const fog=new M(0x838d8e,.47),jet=new M(0x131b20,.219),bond=new M(0x989c9b,.511),
  whiteLight=new M(0xf3f4e8,1.073),red=new M(0xc32227,.172),
  charcoal=new M(0x333d43,.293),pewter=new M(0x4c595e,.401),pine=new M(0x284842,.394),
  smoked=new M(0x344b50,-7.61),cool=new M(0x93b6b0,-7.593),silver=new M(0xced3cd,.517),
  champagne=new M(0xe1d4bb,.426),tray=new M(0x65777e,.415),shade=new M(0x2a3d43,.392),
  masonry=new M(0x988a76,.0216),cork=new M(0xb28965,.0218),lumen=new M(0xf5deae,1.134),
  screen=new M(0x506571,.281),accent=new M(0xf3c224,.134);
const h=3.657,k=13.259,brow=14.478;
const north=(l,r,d=0)=>line([r,d],[l,d]);
const west=(a,b)=>line([bayWall(a),a],[bayWall(b),b]);
function sheet(f,a,b,z,t,n,m=brushed){
 const dx=(b-a)/n;
 f.wall(a,b,.021,z,t,shade);
 for(let i=0;i<n;i++){
   const l=a+dx*i,r=a+(i+1)*dx;
   f.rail(l+.011,r-.011,-.017,.043,z+.011,t-.01,m);
   f.rail(l+.011,r-.011,-.022,-.012,t-.034,t-.011,silver);
 }
}
// Each horizontal glass line follows its own floor. The two rows of
// storefronts do not have the same backing height as the car park.
function lightwell(f,n,head,type,phase){
 const w=f.width,dx=w/n,base=head===6.096?12.039:k;
 const tone=type===0?fog:type===1?silver:pewter;
 const upright=type===2?curtainBlack:silver;
 f.wall(0,w,2.804,h-.074,k+.092,type===0?slate:shade);
 f.cap(0,w,-.117,2.923,h+.015,slate);
 f.cap(w,0,-.107,2.878,k-.006,ceiling);
 for(const z of [head,head+(base-head)*.651]){
   f.box(.003,.424,z-.16,w-.003,2.95,z,concrete);
   f.rail(0,w,.193,.611,z-.503,z+.014,tone);
 }
 for(const end of [0,w]){
   f.box(end-.041,-.054,h,end+.041,2.82,k,slate);
 }
 const rows=[h,head,head+(base-head)*.364,head+(base-head)*.72,base];
 for(let j=0;j<=n;j++){
   const x=j*dx;
   f.rail(x-.035,x+.035,-.151,.153,h-.045,base+.093,upright);
   f.rail(x-.017,x+.017,-.162,-.126,h+.028,base+.061,silver);
   if(j%4===phase){
     f.box(x-.193,.749,h,x+.193,1.142,k,concrete);
     f.rail(x-.226,x+.226,.502,.823,h+.102,k-.096,trimFor(type));
   }
   if(j===n)break;
   const a=x+.021,b=x+dx-.021;
   for(let i=0;i<4;i++){
     const z=rows[i],t=rows[i+1];
     f.wall(a,b,.003,z-.009,t+.009,i===0?vision:i===1&&type===2?smoked:cool);
     if(i&&type===1){
       f.rail(a-.004,b+.004,.167,.246,z+.006,t-.019,
         (j+i)%5===2?coolBacking:greenBacking);
     }
     f.rail(a-.025,b+.021,-.138,.095,z-.032,z+.034,upright);
     if(i!==0)f.rail(a,b,.058,.127,z+.051,z+.219,type===0?tray:slate);
   }
   if((j+phase)%3===1){
     light(f,a,b,1.278,head-.712);
     light(f,a,b,1.402,base-.606);
   }
   if(type===0){
     for(let t=0;t<3;t++){
       const z=h+.158+t*.547;
       f.box(a+.063,.934,z,b-.059,1.422,z+.063,fin);
       const l=(a+b)*.5;
       f.rail(l-.405,l+.411,.751,.923,z+.081,z+.436,(j+2*t)%5===1?red:(j+t)%3===2?wire:silver);
       f.rail(l-.371,l-.181,.738,.764,z+.122,z+.321,ceramic);
     }
   }else if(type===1&&j%4!==phase){
     f.rail(a+.036,b-.026,.513,.802,h+.09,head-.809,curtainBlack);
     f.rail(a+.097,b-.088,.502,.548,h+.161,head-.875,[screen,pewter,smoked][j%3]);
     f.rail(a+.095,a+.232,.496,.549,head-1.043,head-.901,lumen);
   }else if(type===2){
     f.box(a,.62,h+.314,b,1.051,head-.086,slate);
     if(j%3===0)louvre(f,a+.026,b-.023,.32,head+.47,base-1.39,.136,tray);
   }
 }
 f.rail(0,w,-.139,.116,base-.077,base+.072,silver);
 if(base<k){
   // The return under the university fascia is a continuous vent, with
   // deeper boxed mullions at the two display room ends.
   louvre(f,.014,w-.014,-.047,base+.048,k-.051,.11,charcoal,night);
   for(let j=0;j<=n;j+=2){
     const x=j*dx;
     f.box(x-.043,-.207,base-.113,x+.043,.145,k+.019,silver);
   }
   for(const z of [base+.046,k-.069])f.rail(.001,w-.001,-.186,.071,z,z+.052,brushed);
 }
 f.rail(0,w,-.144,.109,h-.081,h+.036,wire);
 for(const z of [h+.096,head-.157,base-.231])f.rail(0,w,-.179,-.104,z,z+.047,silver);
}
function trimFor(i){return i===2?pewter:i===1?brushed:parapet}
function blade(f,a,b,z,t,n,m){
 const dx=(b-a)/n;
 f.rail(a,b,-.129,.081,z,t,night);
 for(let i=0;i<n;i++){
   const u=a+dx*i;
   f.rail(u+.009,u+dx-.009,-.16,-.112,z+.012,t-.012,m);
 }
 for(const x of [a,b])f.rail(x-.029,x+.029,-.221,.087,z-.041,t+.026,silver);
}
const night=new M(0x191f25,.38),coolBacking=new M(0x95b7b1,.412),
  greenBacking=new M(0x9ac4b9,.434);
function atDundas(){
 for(const [a,b,n] of [[4.153,7.24,2],[47.12,49.987,2],[86.89,90.394,2]]){
   const f=north(a,b);
   for(const [z,t] of [[h,6.096],[6.096,9.071],[9.071,12.039],[12.039,k]])sheet(f,0,f.width,z,t,n,brushed);
 }
 const tire=north(7.24,47.12,.1);
 lightwell(tire,26,6.096,0,2);
 blade(tire,1.41,36.693,6.227,9.051,20,fog);
 redLetters(tire,3.08,35.881,6.692,1.849);
 const tireEnd=north(4.153,7.24);
 tireBlade(tireEnd,.045,tireEnd.width-.046,7.081,2.647);
 marks(tireEnd,1.536,-.306,4.012,2.931);

 const retail=north(49.987,86.89,.1);
 lightwell(retail,24,6.096,1,1);
 for(const x of [1.372,8.61,15.738,20.91,27.34,34.07])
   retail.box(x-.081,-.324,9.405,x+.081,.182,11.919,brushed);
 // One tilted outline up high and separate channel letters suspended
 // above the paired door pockets (u=51.917..61.822).
 const store=86.89-(51.917+61.822)/2;
 buy(retail,store,-.514,9.101,7.535);
 retail.rail(store-3.114,store+3.114,-.325,-.201,4.365,5.238,night);
 raised(retail,'BEST BUY',store,-.409,4.459,5.851,.653,accent,'black',.093);
 for(const b of [store-2.778,store+2.778]){
   rod(retail.p(b,-.284,5.201),retail.p(b,.021,6.108),.023,brushed,9);
 }
 const bladeLeft=86.89-82.858;
 const bladeEnd=86.89-70.558;
 retail.rail(bladeLeft-.214,bladeEnd+.427,-.217,-.114,3.83,5.432,night);
 raised(retail,'CF',bladeLeft+.642,-.319,4.113,1.377,.998,led,'black',.094);
 raised(retail,'Toronto Eaton Centre',bladeLeft+7.007,-.308,4.175,10.833,.833,whiteLight,'medium',.099);
 const at=north(70.558,82.858);
 for(const x of [.095,3.061,6.144,9.246,12.192]){
   // The CF lightbox is carried on rear struts. Avoid passing
   // canopy cables through the faces of the applied letters.
   at.box(x-.057,-.083,3.712,x+.057,.115,5.661,brushed);
   at.box(x-.033,-1.657,3.628,x+.033,.116,3.805,steel);
 }
 for(let j=0;j<4;j++)at.cap(j*3.074+.016,(j+1)*3.074-.012,-1.589,.103,3.783,safety);
 at.box(-.026,-1.682,3.617,12.32,-1.532,3.803,brushed);
 at.box(-.014,-1.611,3.611,12.297,-1.562,3.661,lumen);
 const hood=north(51.588,62.186);
 hood.box(-.103,-1.403,3.416,hood.width+.127,-1.228,3.631,brushed);
 hood.box(.074,-1.417,3.447,hood.width-.077,-1.391,3.52,whiteLight);
 for(let i=0;i<8;i++){
   const x=hood.width*i/8,b=hood.width*(i+1)/8;
   hood.cap(x+.016,b-.018,-1.281,.141,3.591,safety);
   hood.box(x-.026,-1.338,3.473,x+.026,.211,3.596,steel);
 }
 for(const x of [.338,hood.width-.354]){
   rod(hood.p(x,.043,6.237),hood.p(x,-1.247,3.657),.029,satin,10);
   hood.box(x-.058,-1.336,3.531,x+.058,-1.126,3.723,wire);
   hood.box(x-.079,-.137,6.082,x+.079,.121,6.373,brushed);
 }
 for(const x of [store-3.464,store+3.464])
   retail.rail(x-.092,x+.092,-.127,.324,3.635,5.939,brushed);
 // Separate shallow fascia below the academic skin.
 const fascia=north(-.92,89.938);
 fascia.rail(0,fascia.width,-.914,.051,k,brow,champagne);
 for(let i=0;i<64;i++){
   const x=fascia.width*i/64;
   fascia.rail(x+.004,x+fascia.width/64-.004,-.926,-.907,k+.038,brow-.041,i<31?limestone:sand);
 }
 for(const z of [k,brow-.041])fascia.rail(0,fascia.width,-.968,-.891,z,z+.042,brushed);
 raised(fascia,'TED ROGERS SCHOOL OF MANAGEMENT',21.277,-1.021,k+.281,38.714,.734,whiteLight,'medium',.137);
 raised(fascia,'TORONTO METROPOLITAN UNIVERSITY',68.892,-1.023,k+.28,40.699,.735,whiteLight,'medium',.137);
}
function atBay(){
 for(const [a,b,n] of [[4.343,7.85,2],[17.75,19.94,2],[36.86,39.6,2],[53.01,54.08,1]]){
   const f=west(a,b);
   for(const [z,t] of [[h,7.315],[7.315,10.41],[10.41,k]])sheet(f,0,f.width,z,t,n,brushed);
 }
 for(const [a,b,n,j] of [[7.85,17.75,7,0],[19.94,36.86,11,0],[39.6,53.01,9,2]]){
   const r=line([bayWall(a)+.1,a],[bayWall(b)+.1,b]);
   lightwell(r,n,7.315,j,n%3);
 }
 const first=west(4.343,7.85);
 tireBlade(first,.044,first.width-.067,7.158,2.991);
 marks(first,1.741,-.317,4.09,3.237);
 const ct=west(7.919,36.718);
 blade(ct,.043,ct.width-.013,7.476,10.106,19,bond);
 redLetters(ct,1.071,27.731,7.949,1.748);

 const full=line([-.006,-.914],[bayWall(74.931),74.931]);
 full.rail(.013,full.width,-.914,.047,k,brow,champagne);
 const dx=full.width/54;
 for(let i=0;i<54;i++)full.rail((i+.006)*dx,(i+.994)*dx,-.926,-.909,k+.039,brow-.038,i<37?sand:fin);
 for(const z of [k,brow-.042])full.rail(.009,full.width,-.966,-.884,z,z+.042,brushed);
 raised(full,'TED ROGERS SCHOOL OF MANAGEMENT',19.975,-1.053,k+.242,37.256,.747,whiteLight,'medium',.145);
}
function corner(){
 const f=line(cutCorner[1],cutCorner[0]);
 sheet(f,0,f.width,h,k,4,slate);
 cornerScreen();
 const half=[[0,0],cutCorner[1],cutCorner[0]];
 slab(half,k-.172,k,concrete,soffit);
 f.box(.041,.007,k-.429,f.width-.042,.326,k-.123,brushed);
 for(let i=0;i<5;i++){
   const x=(i+.5)*f.width/5;
   f.box(x-.036,-.396,10.72,x+.036,.122,k-.213,wire);
 }
 for(let j=0;j<4;j++){
   const z=10.782+j*.491;
   f.rail(.051,f.width-.061,-.155,.014,z,z+.424,smoked);
 }
}
export function bigStores(){
 corner();
 atDundas();
 atBay();
}

