import {typeLine} from './shop-type.js';
import {plant,register,counter,lamp} from './shop-room.js';
// Hariri Pontarini's B.streets. Dimensions from OSM 41320206 and
// its parts, plus City OIDs 139631…139667. Five shops and the recessed
// residential entrance follow CBRE's November 2025 strata plan.
import { B,X,Y,Z,v,place,group,quad,panel,rod,glazing,zinc,ash,lead,cream,brass,curtain,emitter,face } from '../bloor/detail.js';
import { mat,title,ink,white,lit,roundel,wine,shopfront } from './counter.js';
const grey=mat(0x515052,.0215),precast=mat(0xe3dfd7,.0214),pine=mat(0x95603e,.0218);
const finishes=[0x36434e,0x535353,0x474849,0x4a5158,0x3d4853,0x524940].map((c,i)=>mat(c,.37911+.00005*i));
function bay(a,b,y,z,h,m,kind,j){
  const sill=z+(kind==='patio'?.19:.536),top=h-.158,trim=m===grey?ink:zinc;
  const deep=kind==='patio'?1.48:.197;
  B(a,y,z,b,y+deep+.151,sill,m);
  B(a,y,top,b,y+deep+.151,h,m);
  B(a,y,sill,a+.19,y+deep+.2,top,m);
  B(b-.19,y,sill,b,y+deep+.2,top,m);
  panel(a+.19,b-.19,y+deep,sill,top,glazing(-7));
  panel(a+.19,b-.19,y+deep+.84,sill,top,finishes[j%6]);
  B(a+.19,y+deep-.07,top-.54,b-.19,y+deep+.083,top-.478,trim);
  for(let x=a+.206;x<b-.196;x+=(b-a-.399)/3)
    B(x-.021,y+deep-.077,sill,x+.021,y+deep+.045,top,trim);
  if(kind==='patio'||kind==='deck'){
    const edge=kind==='deck'?y-.81:y;
    if(kind==='deck')B(a,edge,z,b,y+.113,z+.152,precast);
    panel(a+.17,b-.17,edge+.09,z+.19,z+1.192,glazing(-8));
    B(a+.15,edge+.059,z+1.183,b-.16,edge+.128,z+1.241,trim);
    for(const t of [a+.189,b-.189,(a+b)/2])B(t-.016,edge+.067,z+.171,t+.016,edge+.125,z+1.208,trim);
  }
}
function terraces(){
  // Piecewise street edge. Short piers alternate between 3, 4 and 5
  // storeys. Above the dark podium the white shell steps back a second time.
  const parts=[[0,8.77,4,6],[8.77,14.41,5,8],[14.41,20.6,4,7],[20.6,26.16,4,8],
    [26.16,33.83,3,5],[33.83,42.77,5,7],[42.77,49.4,4,8],[49.4,56.43,3,6],
    [56.43,64.82,4,7],[64.82,71.81,5,8],[71.81,81.37,4,6]];
  for(const [a,b,brick,set] of parts){
    const count=b-a>8.5?3:2,span=(b-a)/count;
    let prev=.982;
    for(let j=1;j<9;j++){
      const y=j<brick?.982:j<set?2.146:5.81;
      const m=j<4?grey:precast;
      const lo=4.34+(j-1)*3.226;
      if(y>prev+.01){
        B(a,prev,lo-.014,b,y+.326,lo+.092,lead);
        panel(a,b,prev+.041,lo+.087,lo+1.128,glazing(-8));
        B(a,prev+.01,lo+1.112,b,prev+.074,lo+1.164,zinc);
        for(let x=a+.04;x<b;x+=1.26)B(x,prev+.01,lo+.079,x+.032,prev+.075,lo+1.118,zinc);
      }
      for(let k=0;k<count;k++){
        const type=(j<brick&&k===count-1)||(j===6&&k===0)?'patio':j>=4&&k===0&&set===8?'deck':'window';
        bay(a+k*span,a+(k+1)*span,y,lo,lo+3.226,m,type,j*5+k+Math.round(a));
      }
      for(const x of [a,b-.057])B(x,.98+.001*(x%5)+Math.max(0,y-.98),lo,x+.057,6.24,lo+3.226,m);
      prev=y;
    }
  }
}
export function bathurstSouth(){
  group('Bloor Annex / 771–787 Bathurst · B.streets Condos');
  place(v(-484.71,587.601),Y.scale(-1),()=>{
    const width=81.37,depth=25.38;
    const stores=[
      [0,12.1,787,'PANAGO','pizza',0x24546e,.32],
      [12.1,23.52,785,'MALLO','coffee',0x3a413b,.62],
      [23.52,34.71,783,'B.STREETS','lobby',0x805539,.53],
      [34.71,52.76,779,'A DIFFERENT BOOKLIST','books',0x3f3d38,.2],
      [52.76,67.67,775,'MASSAGE ADDICT','spa',0x435345,.65],
      [67.67,81.37,771,'CL SALON','spa',0x393733,.27],
    ];
    for(const [a,b,no,name,kind,colour,door] of stores){
      const y=no===783?1.19:.345;
      place(v(0,y),X,()=>shopfront(a+.18,b-.18,{name,kind,colour,accent:0xf8f2e9,detail:no===783?'wood':'',door},no,4.31));
      B(a,-.016,.13,a+.163,1.569,4.4,grey);
      B(b-.163,-.016,.13,b,1.569,4.4,grey);
      for(let i=a+4.71;i<b-.51;i+=4.715)B(i,.089,.158,i+.218,.44,3.51,grey);
      if(no===783){
        B(a,-.897,3.849,b,1.91,4.324,pine);
        title('B.STREETS',.5*(a+b),-.914,4.087,4.013,.28,lit);
        for(let j=0;j<14;j++)B(a+.1,-.78+j*.174,3.796,b-.1,-.731+j*.174,3.851,pine);
        B(a,.065,.155,b,1.744,.182,ash);
      }
    }
    B(0,.035,4.263,width,depth,4.348,grey);
    terraces();
    // End strips and private balconies rise above the neighbouring shops.
    for(const x of [.017,width-.017]){
      const dir=x<1?-1:1;
      place(v(x,dir<0?depth:0),Y.scale(dir),()=>{
        const a=dir<0?0:6,b=dir<0?depth-6:depth;
        panel(a,b,0,.143,13.998,grey);
        for(let j=0;j<8;j++){
          const z=4.34+j*3.226;
          if(j<3)continue;
          for(let k=0;k<2;k++){
            const l=(dir<0?9.142:5.89)+k*5.124;
            bay(l,l+5.124,0,z,z+3.226,precast,'window',k+j);
          }
          const l=dir<0?0:16.138;
          if(j<6)B(l,.02,z,l+9.142,.12,z+3.226,precast);
        }
        for(let j=0;j<6;j++)B(a+2+j*2.72,-.049,.174,a+2.04+j*2.72,.068,13.987,zinc);
        if(dir===-1){
          B(19.41,.029,.15,25.24,.173,4.39,grey);
          B(19.41,.031,4.34,24.393,.17,14.026,grey);
          B(19.41,.031,14.01,23.179,.16,20.446,precast);
        }else{
          B(.011,.026,.142,6.053,.18,4.39,grey);B(.989,.043,4.34,6.06,.13,13.999,grey);
          B(2.153,.031,14.01,6.03,.17,20.446,precast);
        }
      });
    }
    place(v(width,25.38),X.scale(-1),()=>curtain(0,width,0,.176,19.22,29,6,[],1.88));
    place(v(width,16.19),X.scale(-1),()=>curtain(0,width,0,19.214,30.17,24,3,[],1.79));
    B(.024,16.023,19.22,width-.03,25.38,19.391,ash);
    B(.033,5.801,30.141,width-.026,16.192,30.354,precast);
    B(.15,6.017,30.355,width-.149,16.034,30.441,lead);
    B(17.62,9.06,30.42,24.17,13.323,31.569,zinc);
    for(let i=0;i<7;i++)B(17.75,8.999,30.486+i*.134,24.039,9.034,30.54+i*.134,lead);
  });
}
export function eastShops(){
  // The separate 3-storey row begins at the south wall of the diner.
  // Its first bay, 795, and the corner room are modelled in south20.js.
  const f=mat(0x98563f,.0215);
  for(const [a,b,no,name,kind,colour,door] of [
    [20.24,25.98,793,'AKI DONBURI','noodle',0x302822,.71],
    [25.98,31.62,791,'THE BARBER SHOP','spa',0x222624,.31],
  ]){
    B(a,-.189,.153,a+.167,.291,3.861,f);
    shopfront(a+.17,b-.04,{name,kind,colour,accent:0xf9eed6,detail:no===793?'lantern':'',door},no,3.841);
    if(no===791)for(let j=0;j<10;j++)rod(v(a+.421,-.373,1.39+j*.103),v(a+.421,-.373,1.498+j*.103),.076,[wine,white,ink][j%3],7);
  }
}
