import {aroundShaft,westStair} from './spadina-well.js';
// Spadina west and Bathurst main. Flat concrete fascia, extended deck,
 // separate brick piers, interior wash lights and TTC door strips.
import { X,Y,Z,v,B,place,group,panel,quad,face,rod,glazing,lead,ash,zinc,cream,brass,emitter,curtain } from '../bloor/detail.js';
import { carPark } from './lot259.js';
import { Wall } from '../design.js';
import { mat,lit,white,ink,title,roundel,wine,shopfront,room } from './counter.js';
import { upper,crest } from './masonry.js';
const red=mat(0xd5292d,1.46),sand=mat(0xb5a184,.0214),brick=mat(0x784735,.0215);
function destination(x,y,z,bathurst){
  const w=bathurst?5.66:5.13;
  B(x-w/2,y,z,x+w/2,y+.13,z+.612,ink);
  title(bathurst?'BATHURST':'SPADINA',x-.352,y-.014,z+.307,2.518,.282,lit);
  title('TTC',x-w/2+.395,y-.017,z+.296,.54,.194,red);
  for(const s of [-1,1]){
    const a=x-w/2+.395;
    rod(v(a+s*.21,y-.024,z+.127),v(a+s*.353,y-.024,z+.467),.016,red,4);
    B(a-.346,y-.021,z+.446,a+.344,y,z+.482,red);
  }
  const a=x+1.183;
  for(let i=bathurst?1:0;i<2;i++){
    roundel(a+i*.412,y-.011,z+.307,.186,mat(i?0x138440:0xd0a223,1.35),14);
    title(String(i+1),a+i*.412,y-.027,z+.307,.16,.24,lit);
  }
  for(let i=0;i<2;i++){
    const t=x+w/2-.17-i*.272;
    B(t-.113,y-.019,z+.14,t+.113,y,z+.46,lit);
    B(t-.078,y-.022,z+.211,t+.078,y,z+.358,ink);
  }
}
// The TTC identifies 6 Spadina Road as a stair and fare-gate
// entrance to Line 2. The visible flight stops behind the side wall.
// This is an enclosed stairwell, no new underground destination.
function spadinaHall(top){
  const {left:l,right:r,nose,end,run,rise,count}=westStair;
  const floor=.186-count*rise;
  B(l-.148,nose-.018,floor-.12,l,end+.058,.19,lead);
  B(r,nose-.018,floor-.12,r+.151,end+.058,.19,lead);
  B(l-.061,end,floor-.121,r+.062,end+.089,.18,lead);
  B(l,nose-.064,floor-.119,r,nose,.186,zinc);
  for(let j=0;j<count;j++){
    const p=nose+j*run,h=.186-rise*(j+1);
    B(l,p,floor-.12,r,p+run,h,ash);
    B(l+.032,p+.003,h-.014,r-.031,p+.044,h+.003,zinc);
    for(const x of [l+.133,r-.18])B(x,p+.049,h-.017,x+.052,p+run-.02,h+.002,cream);
  }
  B(l,nose+count*run,floor-.104,r,end,floor,ash);
  for(const x of [l+.022,r-.022]){
    for(let j=0;j<3;j++){
      const h=floor+.281+j*.273;
      B(x-.019,nose+(3-j)*.49,h,x+.019,end,h+.031,zinc);
    }
  }
  // Two parallel tactile strips and their inset support.
  B(l,5.078,.182,r,5.466,.199,sand);
  for(let j=0;j<5;j++)for(let i=0;i<16;i++){
    const x=l+.06+i*.26,y=5.093+j*.073;
    B(x,y,.194,x+.181,y+.032,.206,zinc);
  }
  B(.947,8.531,.181,5.427,8.682,1.287,lead);
  B(.915,8.401,1.259,5.493,8.714,1.34,zinc);
  B(.971,8.405,1.187,5.404,8.521,1.269,red);
  for(const x of [1.177,3.186,5.161]){
    rod(v(x,4.961,1.119),v(x,5.441,1.119),.039,zinc,6);
    const rail=depth=>1.119-(depth-5.439)*rise/run;
    rod(v(x,5.439,1.119),v(x,8.329,rail(8.329)),.039,zinc,6);
    for(const j of [2,5,8]){
      const y=nose+(j+.51)*run;
      const z=.186-(j+1)*rise;
      rod(v(x,y,z),v(x,y,rail(y)),.029,zinc,6);
      B(x-.061,y-.063,z,x+.059,y+.066,z+.052,lead);
    }
    rod(v(x,5.094,.184),v(x,5.094,1.118),.031,zinc,6);
    B(x-.093,4.984,.187,x+.093,5.223,.252,lead);
    if(x>5){
      B(x+.169,5.128,.176,x+.25,8.681,1.275,cream);
      B(x+.13,5.114,1.261,x+.279,8.698,1.315,zinc);
    }
  }
  for(const y of [5.29,5.44])B(1.094,y,.193,5.183,y+.029,.207,brass);
  // Steel nosing at the passage, hanging guide with the Line 2
  // route colour. Avoid any invented platform text or directional label.
  B(1.399,5.166,2.471,5.101,5.316,2.941,ink);
  for(const x of [1.819,4.551])B(x,5.183,2.934,x+.035,5.227,top+.01,zinc);
  roundel(1.831,5.148,2.702,.142,mat(0x138440,1.35),10);
  title('2',1.831,5.129,2.701,.129,.199,white);
  B(2.213,5.158,2.655,4.889,5.17,2.734,lit);
  // Left equipment wall, sleeve at the glass and the outer fare barrier.
  B(.373,1.437,.182,.684,4.104,top,lead);
  for(const y of [1.503,2.327,3.152]){
    B(.657,y,.399,.738,y+.799,2.865,cream);
    B(.723,y+.067,1.418,.768,y+.733,2.637,ink);
    B(.747,y+.094,1.478,.781,y+.702,2.592,ash);
  }
  B(.692,1.461,2.864,.841,4.071,2.966,lit);
  // Detail the equipment already on the left wall, without introducing
  // an assumed route map, text or another set of gates. Door reveals,
  // the wall-mounted fascia and hardware are interpreted.
  for(const [j,y]of [1.503,2.327,3.152].entries()){
    const p=y+.384;
    B(.728,y+.022,.207,.798,y+.766,.357,zinc);
    for(const h of [.883,1.262])B(.729,y+.039,h,.779,y+.732,h+.028,lead);
    for(const h of [.629,1.113,1.646,2.225])B(.733,y+.022,h,.811,y+.061,h+.097,zinc);
    B(.774,p-.232,1.671,.837,p+.228,2.263,zinc);
    B(.826,p-.206,1.712,.852,p+.204,2.204,ink);
    if(j===1){
      for(let i=0;i<5;i++)B(.849,p-.162,1.842+.061*i,.855,p+.13-.031*(i%2),1.861+.061*i,white);
      B(.81,p-.232,1.325,.909,p+.232,1.359,zinc);
    }else{
      for(let i=0;i<7;i++)B(.771,p-.211,.478+.044*i,.808,p+.205,.492+.044*i,ink);
      B(.763,p+.182,1.028,.882,p+.257,1.176,zinc);
    }
  }
  for(const x of [5.639,6.655,7.634,8.291]){
    B(x-.039,3.176,.184,x+.042,3.273,1.467,zinc);
    B(x-.061,3.15,.173,x+.064,3.317,.298,ink);
  }
  panel(5.642,8.295,3.208,.364,1.378,glazing(-7));
  B(5.609,3.151,1.37,8.317,3.273,1.434,lead);
  for(const x of [8.5245,9.7545,10.9845,12.2145]){
    // Card reader pedestals are fixed to the stainless turnstile cases.
    B(x-.113,3.188,1.146,x+.116,3.473,1.372,lead);
    B(x-.097,3.142,1.219,x+.097,3.204,1.416,ink);
    B(x-.074,3.133,1.337,x+.068,3.169,1.393,lit);
    B(x-.066,3.131,1.248,x+.065,3.18,1.315,mat(0x3ea48f,1.37));
  }
  // Service panels, hinge pins, contact pads and floor anchorage
  // belong to the fixed stainless cases. Preserve the stair opening.
  for(const x of [8.5245,9.7545,10.9845,12.2145]){
    B(x-.145,3.037,.208,x+.142,3.069,1.031,lead);
    B(x-.128,3.029,.283,x+.123,3.044,.982,zinc);
    for(const h of [.366,.892])B(x-.144,3.021,h,x-.109,3.045,h+.078,cream);
    for(let k=0;k<4;k++)B(x-.068,3.021,.411+.033*k,x+.072,3.034,.422+.033*k,ink);
    B(x-.089,3.015,.784,x+.086,3.037,.851,ink);
    B(x-.064,3.011,.801,x+.069,3.019,.819,cream);
    B(x-.166,3.004,.186,x+.171,4.348,.233,lead);
    rod(v(x,3.117,1.277),v(x,3.145,1.277),.027,ink,10);
    rod(v(x,3.116,1.277),v(x,3.119,1.277),.014,cream,10);
  }
  for(const x of [8.691,9.921,11.151]){
    B(x-.061,3.411,.394,x+.057,3.538,1.107,lead);
    B(x+.048,3.447,.403,x+.754,3.514,1.212,glazing(-7));
    B(x,3.422,1.17,x+.754,3.535,1.223,red);
  }
}
function station(bathurst){
  const w=bathurst?28.44:14.3,d=bathurst?21.74:15.45,h=bathurst?5.45:4.28;
  const door=bathurst?19.91:10.46;
  const f=new Wall(0,1);
  B(0,.04,h-.76,w,d,h,ash);
  B(0,-1.03,h-.881,w+.16,d,h-.03,sand);
  B(-.04,-1.113,h-.012,w+.2,.182,h+.067,lead);
  if(bathurst){
    for(let j=0;j<18;j++){
      const x=j*w/18,mid=x+w/36;
      for(const s of [0,1]){
        const edge=x+s*w/18;
        quad(v(mid,-1.04,h-.076),v(edge,-1.024,h-.399),v(mid,-1.04,h-.727),v(mid,-1.131,h-.406),sand);
      }
    }
  }
  const pier=bathurst?11.12:12.27;
  B(.018,.07,.11,.35,d,h-.64,brick);B(w-.309,.08,.11,w,d,h-.63,brick);
  B(.06,d-.311,.1,w-.06,d,h-.63,brick);
  if(bathurst)B(pier,-.156,.131,pier+5.98,1.27,h-.743,brick);
  else B(pier,-.24,.131,w,.34,h+.279,brick);
  if(bathurst)B(0,.048,.077,w,d-.14,.186,ash);
  else aroundShaft(B,0,.048,.077,w,d-.14,.186,ash,true);
  const top=h-.89;
  for(const [a,b] of (bathurst?[[.3,pier],[pier+5.98,door-1.83],[door+1.83,w-.31]]:[[.32,door-1.67],[door+1.67,pier]])){
    f.glass(a,b,.097,.213,top,Math.max(1,Math.round((b-a)/1.61)),.069,0xb7b1a5);
    B(a,.007,.953,b,.076,1.186,red);
    B(a,-.022,.915,b,.049,.955,white);
  }
  const span=bathurst?3.66:3.34;
  f.doors(door,.124,.182,span/3,2.28,0xc4c2bc,3);
  f.glass(door-span/2,door+span/2,.125,2.49,top,3,.044,0xd6d2c2);
  B(door-span/2,.053,1.036,door+span/2,.074,1.272,white);
  destination(door-.62,-.027,2.55,bathurst);
  for(let x=.7;x<w-.55;x+=1.92){
    B(x,.43,top-.063,x+.117,7.91,top,lit);
    if(x+1.33<w)B(x,4.43,.183,x+.28,4.83,top,zinc);
  }
  for(let j=0;j<4;j++){
    const x=door-2.1+j*1.23;
    B(x,3.06,.181,x+.329,4.31,1.108,zinc);
    B(x-.012,3.041,1.043,x+.351,4.33,1.158,ink);
    B(x+.041,3.053,1.158,x+.252,3.61,1.196,red);
  }
  if(bathurst){
    for(let j=0;j<13;j++)B(1,5.31+j*.311,.18,5.41,5.632+j*.311,.34+j*.16,ash);
  }else spadinaHall(top);
  B(.46,5,.203,.79,6.82,top,cream);
  emitter(v(door,.73,top-.19),6,11,0xffe0b8,2);
  const x0=bathurst?11.14:1.72;
  for(let j=0;j<6;j++){
    const a=x0+.675*j;
    rod(v(a,-1.68,.173),v(a,-1.68,.814),.023,zinc,6);
    rod(v(a,-1.68,.814),v(a+.26,-1.68,.918),.023,zinc,6);
    rod(v(a+.26,-1.68,.918),v(a+.49,-1.68,.814),.023,zinc,6);
    rod(v(a+.49,-1.68,.814),v(a+.49,-1.68,.172),.023,zinc,6);
  }
  if(bathurst){
    B(-59.83,11.33,.13,.01,d,4.71,brick);
    B(-60.02,10.34,4.68,.12,d+.2,5.31,sand);
    for(let j=0;j<13;j++){
      const x=-58.8+j*4.21;
      B(x,3.1,.14,x+.262,3.461,4.09,ash);
      B(x-1.18,2,4.012,x+3.14,12,4.267,lead);
      B(x-.61,3.25,3.91,x+2.49,3.47,4.015,lit);
    }
  }
}
function west(){
  group('Bloor Annex / 6 Spadina Road · Spadina Station west');
  carPark();
  aroundShaft(B,89.43,686.94,.11,113.21,702.31,.173,ash);
  place(v(104.83,687.24),Y,()=>station(false));
}
function bathurst(){
  group('Bloor Annex / 819 Bathurst Street · Bathurst Station');
  B(-485.71,704.7,.041,-456.43,736.84,.17,ash);
  place(v(-476.97,736.38),v(-.0633,-.998),()=>station(true));
  group('Bloor Annex / Bathurst station approaches · 807 and 800');
  place(v(-482.162,687.016),Y.scale(-1),()=>{
    B(.06,6.69,.142,13.49,29.99,7.356,brick);
    for(const x of [0,13.37])B(x,.09,.17,x+.131,6.72,7.331,brick);
    shopfront(.1,13.39,{name:'VIVE FITNESS',detail:'stripe',colour:0x33383d,accent:0xf4a54b,kind:'lobby',door:.31},807);
    upper(13.49,'rrr',3.864,7.33,1,brick);
    B(0,.05,7.33,13.49,29.83,7.41,ash);
  });
  place(v(-508.71,665.79),Y,()=>{
    B(.012,6.62,.115,34.74,15.69,18.34,brick);
    B(.06,.04,3.872,34.73,6.68,18.34,brick);
    for(const x of [.016,34.61])B(x,.09,.153,x+.14,6.71,3.964,brick);
    for(const [l,r,name,k] of [[.09,10.94,'800','lobby'],[11.05,23.8,'BATHURST','lobby'],[23.89,34.62,'800','lobby']])
      shopfront(l,r,{name,kind:k,colour:0x515553,accent:0xe4d7b8,door:.4,detail:'canopy'},800);
    place(v(0,-.17),X,()=>upper(34.74,'ddtddtddtddt',3.879,18.33,4,brick,'=',800));
    crest(34.74,18.29,brick,'#');
  });
}
export function stations(){
  west();
  bathurst();
}

// Reproduce the parent transform before selecting a nested group.
export { stations as previewGroup };
