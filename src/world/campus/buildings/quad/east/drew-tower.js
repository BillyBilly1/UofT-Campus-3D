// George Drew Building. End walls follow the 2025 massing. The
// continuous blind pink concrete returns are visible from Bay and Yonge.
// North and south window rhythm based on oblique views. The two fitted
// rooms use the IO fit-out photos, not a surveyed assignment of floors.
import { B,M,v,X,Y,Z,face,quad,panel,plate,rod,span,group,glazing,grille,
  ash,oak,zinc,lead,emitter } from '../../axis-north/fabric.js';
import { elevation,elevations,roomLight,sash,study,room,coping } from './assembly.js';
import { pink,edge } from './drew-entry.js';
import { drew15 } from './drew-site.js';
import { label } from '../../yonge-mid/finishes.js';
import { steelDoor,services } from './st-luke-craft.js';
import { exposedAggregate } from '../../../../../engine/materials/masonry.js';
import { casting,granite,bevel,pitch,shutter,stone,cap } from './drew-concrete.js';

const flint=new M(0x937765,exposedAggregate),joint=new M(0x725f54,.0214);
const black=new M(0x232428,.391),bronze=new M(0x423932,.443),alum=new M(0xa5a49e,.457);
const glass=glazing(-7),opal=new M(0xe8e4d7,.0212),screen=new M(0x181d24,.364);
const grey=new M(0x766960,.0212),tile=new M(0xc8bfb0,.0214),veneer=new M(0x996141,.0218);
const panelLight=new M(0xfff3d0,1.175),walnut=new M(0x614938,.0218);
const eastSide=[[1501.53,-258.24],[1505.08,-258.15],[1506.03,-257.39],[1507.41,-250.03],
  [1507.65,-241.47],[1507.3,-234.31],[1505.95,-226.71],[1505.52,-226.27],[1501.16,-226.3]];
const westSide=[[1466.78,-226.5],[1463.97,-226.51],[1462.06,-227.2],[1460.19,-240.48],
  [1460.79,-240.51],[1460.91,-238.48],[1466.53,-238.48]];
const shaft=[[1466.53,-238.48],[1460.91,-238.48],[1460.79,-240.51],[1459.21,-240.44],
  [1458.64,-238.4],[1457.94,-238.43],[1457.9,-246.54],[1459.38,-257.26],[1460.27,-258.43],
  [1467.06,-258.49]];
export const roofLine=[[1467.06,-258.49],[1501.53,-258.24],[1501.16,-226.3],[1466.78,-226.5]];
const frame=sash([.497],black);
function workDesk(fine){
  panel(-.821,.797,.611,.065,.344,walnut);
  panel(-.217,.43,.756,.432,.76,screen);
  if(!fine)return;
  B(-.833,.462,.224,.821,1.123,.303,walnut);
  B(.029,.833,.312,.069,.898,.599,black);
  B(-.226,.782,.433,.423,.856,.763,screen);
  B(-.682,.978,.108,-.301,1.111,.642,black);
  for(const x of [-.711,.717])B(x,.561,.003,x+.057,.631,.232,black);
}
// Short filing cabinets along the shared records workroom. Runners,
// recessed pulls and folders switch with the window hardware.
function records(fine){
  panel(-.831,.813,.529,.021,.734,opal);
  panel(-.836,.816,.508,.685,.729,walnut);
  if(!fine)return;
  B(-.825,.557,.013,.806,1.079,.71,opal);
  B(-.838,.494,.719,.833,1.083,.763,walnut);
  for(const x of [-.746,.065])for(const h of [.083,.376]){
    B(x,.501,h,x+.679,.549,h+.271,alum);
    B(x+.171,.477,h+.18,x+.487,.514,h+.224,shutter);
  }
  for(const x of [-.592,-.491,-.39,-.289])B(x,.618,.763,x+.085,.956,1.123,bronze);
}
function flutes(fine){
  for(let j=0;j<7;j++){
    const x=(j+.5)/7;
    if(!fine){
      if(j===3)panel(x-.012,x+.012,-.021,0,1,flint);
      continue;
    }
    panel(x-.011,x+.013,-.025,0,1,flint);
    face(v(x-.016,-.026,0),v(.016,-.023,0),Z,edge);
    face(v(x,-.049,0),v(.019,.024,0),Z,flint);
  }
}
function endWall(w,fit,z,t,main=false){
  // The facing is ribbed aggregate, with individual panel joints at
  // floor level. No stock office windows on these curved surfaces.
  B(-.033,.019,z,w+.033,.293,t,pink);
  const n=Math.max(1,Math.round(w/1.218));
  for(let i=0;i<n;i++){
    const a=w*i/n,b=w*(i+1)/n;
    panel(a,b-.017,-.008,z,t,pink);
    panel(b-.017,b,-.011,z,t,joint);
    if(w/n>.653)for(let k=z;k<t-.01;k+=11.09){
      fit(flutes,a,0,k,(b-a),Math.min(11.09,t-k),39);
    }
  }
  for(let h=3.942;h<t-.05;h+=3.712)if(h>z){
    panel(0,w,-.053,h-.011,h+.011,joint);
    if(h<11||main)panel(0,w,-.055,h+.013,h+.031,edge);
  }
  if(z<1){
    B(-.022,-.048,.091,w+.023,.422,.349,flint);
    B(-.017,-.054,.339,w+.012,.211,.382,edge);
  }
  B(-.036,-.061,t-.18,w+.037,.133,t,edge);
}
function endCores(){
  for(const [p,t,base] of [[eastSide,73,.087],[westSide,78.39,.101],[shaft,91.67,.103]]){
    elevations(p,(w,i,fit)=>{
      if(i===p.length-1)return;
      const z=p===shaft&&i<6?8.697:p===westSide&&i>1?8.689:base;
      endWall(w,fit,z,t-.267,i===0);
    });
    coping(p,t-.267,pink,granite,.188);
  }
  // West core steps above the raised mechanical return. The east
  // concrete drum ends two storeys below the parapet.
  for(const [a,b,z,h]of [[eastSide[0],eastSide.at(-1),72.75,78.72],
    [shaft.at(-1),shaft[0],78.64,91.437],[westSide.at(-1),westSide[0],78.237,78.812]]){
    elevation(a,b,(w,fit)=>endWall(w,fit,z,h));
  }
  // Quarter-round splay at the east of the entrance.
  elevation([1462.06,-227.2],[1461.075,-230.314],(w,fit)=>endWall(w,fit,.11,8.755));
  for(const [a,b]of [[[1461.06,-230.291],[1461.09,-237.917]],[[1461.09,-237.917],[1460.29,-240.494]]]){
    elevation(a,b,(w,fit)=>endWall(w,fit,.109,8.794));
  }
}
function chair(fine){
  panel(-.216,.216,.013,.452,.826,opal);
  panel(-.134,.134,.126,.054,.446,shutter);
  if(!fine)return;
  B(-.218,.01,.432,.217,.414,.481,opal);
  B(-.219,.016,.459,.219,.069,.853,opal);
  for(const x of [-.193,.161])for(const y of [.053,.349])B(x,y,0,x+.035,y+.035,.432,shutter);
}
function hearing(fit,l,r,z,t,board){
  const d=board?5.961:7.201;
  B(l,.41,z-.019,r,d,z+.068,grey);
  B(l,.41,t-.11,r,d,t,opal);
  B(l,d-.132,z,r,d,t,board?opal:veneer);
  for(const x of [l,r])B(x-.057,.446,z,x+.053,d,t,opal);
  const c=(l+r)/2;
  B(c-1.191,d-.272,z+.923,c+1.19,d-.126,z+2.091,black);
  B(c-1.161,d-.29,z+.962,c+1.161,d-.21,z+2.065,screen);
  for(let y=.83;y<d-1;y+=1.741)for(let x=l+.449;x<r-.912;x+=1.827){
    B(x,y,t-.129,x+.656,y+.66,t-.101,panelLight);
    B(x-.276,y-.314,t-.119,x-.262,y+1.424,t-.102,alum);
  }
  if(board){
    B(c-.888,.829,z+.742,c+.894,d-1.114,z+.813,walnut);
    for(let i=0;i<4;i++){
      const y=1.289+i*.949;
      for(const s of [-1,1]){
        const x=c+s*1.101;
        B(x-.221,y-.258,z+.436,x+.231,y+.242,z+.51,black);
        B(x+s*.208-.033,y-.251,z+.455,x+s*.208+.033,y+.258,z+1.024,black);
        rod(v(x,y,z+.041),v(x,y,z+.464),.048,alum,7);
        B(c+s*.661,y,z+.817,c+s*.661+.187,y+.191,z+.827,opal);
      }
    }
    for(const y of [1.016,d-1.448])B(c-.608,y,z+.071,c+.613,y+.188,z+.753,pitch);
  }else{
    B(l+.841,.953,z+.723,r-.799,1.671,z+.798,walnut);
    B(l+.961,1.012,z+.175,r-.906,1.091,z+.748,walnut);
    for(let i=0;i<4;i++)for(let k=0;k<10;k++){
      const x=c+(k-4.5)*.611;
      fit(chair,x+(k<5?-.316:.316),2.157+i*1.046,z+.078,1,1,32);
    }
    for(const x of [c-2.13,c,c+2.12]){
      rod(v(x,1.107,z+.793),v(x,1.299,z+1.069),.017,pitch,6);
      B(x+.29,1.075,z+.804,x+.511,1.302,z+.815,opal);
    }
  }
}
function curtain(w,fit,north){
  const n=16,dx=w/n,top=78.7,bottom=4.46,dz=(top-bottom)/20;
  for(let i=0;i<=n;i++){
    const x=i*dx;
    B(x-.073,-.213,bottom-.065,x+.074,.431,top,black);
    B(x-.052,-.273,bottom-.071,x+.054,-.207,top,bronze);
    B(x-.061,-.296,bottom-.081,x-.038,-.25,top,alum);
    if(i%4===0)B(x-.133,-.351,bottom-.188,x+.119,-.266,top,bronze);
  }
  for(let j=0;j<20;j++){
    const z=bottom+j*dz,t=z+dz;
    B(-.018,.109,z,w+.018,.529,z+.592,black);
    panel(.004,w-.004,.099,z+.053,z+.536,bronze);
    B(-.013,-.019,t-.319,w+.013,.441,t,black);
    B(-.016,-.079,t-.356,w+.016,.079,t-.306,alum);
    const hall=north&&j===1,board=north&&(j===7||j===11);
    const from=board?7:6,to=board?10:11;
    if(hall||board)hearing(fit,dx*from,dx*to,z+.576,t-.289,board);
    for(let i=0;i<n;i++){
      const l=i*dx+.042,r=(i+1)*dx-.042;
      if((hall||board)&&i>=from&&i<to){
        panel(l,r,.177,z+.581,t-.311,glass);
        fit(frame,l,.173,z+.581,(r-l)/2,(dz-.89)/2,65);
      }else{
        roomLight(fit,l,r,z+.569,t-.311,{
          frame,glass,depth:2.414,set:.171,back:i%4===0?room:study,
          blind:[0,.291,.592,0,1.343,.39,0,.747][(i+3*j)%8],
          contents:(i===1||i===14||i===11&&j<6)?records:
            (i===6||i===9||j===14)?undefined:workDesk,
          contentsRange:33,frameRange:64,
        });
      }
    }
  }
}
function publicGlass(w){
  const {west,east,edge,door}=drew15;
  const l=1501.16-east,r=1501.16-west;
  const depth=edge-door;
  B(.012,.117,.129,w,7.796,.224,tile);
  B(.013,-.008,4.197,w+.002,7.79,4.497,granite);
  B(.033,7.725,.219,w,7.914,4.277,veneer);
  for(const [a,b,n,y]of [[.025,l,2,.145],[l,r,5,depth],[r,w-.019,15,.146]]){
    if(a!==l)B(a,-.029,.14,b,y+.171,.295,black);
    B(a,.017,3.672,b,y+.225,4.426,bronze);
    for(let i=0;i<n;i++){
      const x=a+i*(b-a)/n,u=a+(i+1)*(b-a)/n;
      panel(x,u,y,.226,3.745,glass);
      B(x-.044,y-.061,.234,x+.04,y+.099,3.791,black);
      B(x,y-.04,2.689,u,y+.046,2.768,black);
      if(a===l&&(i===1||i===2)){
        B(x,y-.072,1.226,u,y+.058,1.329,bronze);
        rod(v(l+2*(b-a)/n+(i===1?-.13:.13),y-.128,.822),
          v(l+2*(b-a)/n+(i===1?-.13:.13),y-.128,1.673),.026,alum,8);
      }
    }
  }
  for(const x of [l,r])B(x-.071,-.058,.175,x+.071,depth+.112,4.273,flint);
  B(l-.287,-1.106,3.43,r+.318,depth+.211,3.816,bronze);
  B(l-.221,-1.129,3.781,r+.227,-1.078,3.841,alum);
  label('15',l+.429,-1.138,3.497,.417,.244,panelLight);
  label('TRIBUNALS ONTARIO',l+3.37,-1.135,3.533,3.304,.163,opal);
  // Two successive door lines, a low service desk and its queue.
  B(l+.081,-.04,.169,r-.082,depth+.012,.223,tile);
  for(let i=0;i<5;i++){
    const a=l+i*(r-l)/5,b=l+(i+1)*(r-l)/5;
    panel(a,b,3.293,.234,3.514,glass);
    B(a-.047,3.211,.219,a+.041,3.343,3.552,black);
    B(a,3.241,1.231,b,3.336,1.281,alum);
    B(a,3.215,2.672,b,3.362,2.729,black);
  }
  B(l,3.212,3.468,r,3.546,4.223,granite);
  B(l+.327,5.473,.231,r-.318,6.131,1.176,veneer);
  B(l+.227,5.391,1.147,r-.221,6.244,1.233,opal);
  for(let i=0;i<3;i++){
    const x=l+1.214+i*1.538;
    B(x-.062,5.969,1.226,x+.064,6.096,1.621,shutter);
    B(x-.303,5.888,1.468,x+.317,6.031,1.85,black);
  }
  for(const x of [l+.224,r-.314]){
    B(x-.134,depth-.602,.231,x+.128,depth-.434,1.408,alum);
    B(x-.107,depth-.623,1.116,x+.112,depth-.597,1.369,black);
    B(x-.043,depth-.641,1.161,x+.067,depth-.623,1.262,panelLight);
  }
  for(const x of [4.44,6.51,10.225,15.512,21.761,26.247,31.19]){
    B(x-.413,2.002,4.119,x+.473,2.894,4.21,panelLight);
    B(x-.421,5.01,4.142,x+.511,5.931,4.219,panelLight);
  }
  for(let i=0;i<4;i++){
    const x=10.46+i*3.062;
    B(x,4.861,.206,x+2.881,5.487,1.039,veneer);
    B(x-.049,4.807,1.028,x+2.923,5.541,1.113,opal);
    B(x+.941,5.194,1.117,x+1.039,5.293,1.428,shutter);
    B(x+.627,5.124,1.326,x+1.418,5.227,1.818,black);
    label(String(i+1),x+1.341,4.848,.611,.243,.24,opal);
  }
  for(const x of [24.343,27.501,30.661]){
    B(x,2.281,.656,x+2.721,2.846,.749,oak);
    for(const u of [x+.193,x+2.432])B(u,2.34,.213,u+.088,2.801,.669,black);
    B(x,2.777,.739,x+2.719,2.878,1.128,veneer);
  }
  for(const x of [6,16,27])emitter(v(x,2.325,3.891),6.31,24,0xffdcc0,2);
}
function backGround(w){
  B(-.078,.044,.122,w+.04,.367,4.514,pink);
  for(const [x,r] of [[.761,3.76],[4.241,8.184],[25.872,32.913]]){
    B(x,-.046,.243,r,.094,4.142,granite);
    grille(x+.164,r-.151,-.078,.498,3.748,shutter);
  }
  steelDoor(11.023,1.247,2.674,.21,shutter,true);
  steelDoor(22.313,1.327,2.71,.213,bronze);
  services(9.557,1.248);
  B(9.948,-1.086,3.016,23.416,.157,3.214,flint);
  for(const x of [11.137,14.631,17.988,22.137])B(x-.173,-.858,2.962,x+.224,-.561,3.046,panelLight);
  for(let i=0;i<4;i++){
    const x=12.717+i*1.973;
    B(x,-.019,.457,x+1.58,.135,2.973,black);
    grille(x+.057,x+1.523,-.067,.59,2.899,bronze);
  }
}
export function drewTower(){
  group('乔治·德鲁楼双侧混凝土核心 · George Drew curved end walls');
  endCores();
  group('乔治·德鲁楼听证厅及办公室 · George Drew hearing rooms and offices');
  elevation(roofLine[2],roofLine[3],(w,fit)=>{curtain(w,fit,true);publicGlass(w);});
  elevation(roofLine[0],roofLine[1],(w,fit)=>{curtain(w,fit,false);backGround(w);});
  coping(roofLine,78.694,flint,granite,.186);
}
