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
  B(0,.048,.077,w,d-.14,.186,ash);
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
  for(let j=0;j<13;j++)B(1,5.31+j*.311,.18,5.41,5.632+j*.311,.34+j*.16,ash);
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
  B(89.43,686.94,.11,113.21,702.31,.173,ash);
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
