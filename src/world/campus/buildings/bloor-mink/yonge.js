import {garment,folds,shoe,spots,camel,plum,blush} from './merchandise.js';
import { cibc, twoEastOffices, rbc } from './branches.js';
import { B, M, X, Y, Z, v, pair, place, group, panel, quad, rod, face, perimeter, rect,
  crown, sign, iron, sand, glazing, black, zinc, snow, charcoal, bronze, ash, glowing,
  condenser, vitrine, brass, ruby, smoke, lead, rail, lamp, stone, oak, cream, lights, casework,
  fascia, subway, jersey, table, cobalt, buff, pale, shade, ribbon, blade } from './fittings.js';
const anodized=new M(0x70594c,.41), blue=new M(0x315c7c,.373), 
  blonde=new M(0xc3b79d,.0216), silver=new M(0xc4c4c1,.413), gold=new M(0xfbd467,1.49);
function oven(x,y,m){
  B(x-.37,y,.187,x+.37,y+.64,1.98,m);
  B(x-.344,y-.067,.228,x+.344,y+.12,.831,m);
  B(x-.344,y-.068,.865,x+.344,y+.12,1.946,m);
  for(const z of [.69,1.021])rod(v(x+.042,y-.124,z),v(x+.283,y-.124,z),.024,zinc,5);
  sign('SMEG',x,y-.093,1.764,.411,.086,zinc);
  for(const t of [x-.315,x+.311]){
    B(t-.028,y-.079,.262,t+.028,y-.041,1.922,m);
    for(const z of [.348,1.627])B(t-.024,y-.094,z,t+.023,y-.052,z+.143,zinc);
  }
  for(let j=0;j<7;j++)B(x-.272,y-.079,.249+j*.039,x+.271,y-.064,.261+j*.039,iron);
  for(const z of [.687,1.029])for(const u of [x+.053,x+.267])rod(v(u,y-.127,z),v(u,y-.033,z),.023,zinc,5);
}
export function twoWest(){
  group('央街西北角 · Two Bloor West / Smeg and lululemon');
  const plan=[[1506.39,638.99],[1545.41,639.05],[1544.54,678.37],[1505.82,678.12]];
  perimeter(plan,(w,i)=>{
    if(!i){
      vitrine(0,10.76,4.739,5,[2],zinc,6.94,buff,.179,.14,1);
      vitrine(0,10.76,10.021,5,-1,iron,5.61,snow,4.75);
      fascia(1.63,8.14,3.06,3.88,black,'SMEG',snow,.507,.471);
      for(let j=0;j<3;j++)for(let k=0;k<2;k++)rod(v(2.33+j*.25,-.54,3.343+k*.267),v(2.33+j*.25,-.583,3.343+k*.267),.104,glowing,8);
      [snow,ruby,cobalt,sand].forEach((m,i)=>oven([1.62,3.15,7.43,9.12][i],1.34,m));
      for(let j=0;j<4;j++)place(v(1.51+j*2.48,1.58,4.763),X,()=>oven(0,0,[ruby,blue,cream,snow][j]));
      // The ribbed screen covers part of the lower shop. The red roundel sits above it.
      B(10.76,-.139,.149,24.85,1.122,4.74,silver);
      for(let j=0;j<107;j++)B(10.78+j*.131,-.186,.247,10.82+j*.131,-.131,4.685,zinc);
      vitrine(10.76,29.83,10.02,9,-1,zinc,5.22,sand,4.756);
      B(13.11,-.16,4.73,23.19,.109,10.02,smoke);
      rod(v(18.19,-.158,7.32),v(18.19,-.286,7.32),1.81,ruby,36);
      for(const s of pair){
        const at=t=>v(18.19+s*(.53-.16*Math.cos(t*5.67)+.188*t),-.301,7.45+1.13*Math.cos(t*3.79));
        for(let j=0;j<12;j++)rod(at(j/12),at((j+1)/12),.071,snow,5);
      }
      vitrine(24.85,32.02,4.721,3,[0,1],iron,6.12,snow);
      rail(30.47,1.5,2.57);
      fascia(24.79,32.12,3.16,4.15,black,'LULULEMON',glowing,.474,.419);
      vitrine(29.83,32.02,10.02,1,-1,zinc,4.32,snow,4.74);
      vitrine(32.02,w,10.036,3,[1],silver,5.79,buff,.179,.14,2);
      B(31.79,-2.46,6.323,w+.97,.176,6.664,silver);
      sign('2 BLOOR WEST',35.57,-.334,4.974,5.077,.413,gold);
      B(24.887,1.691,4.767,29.528,3.078,5.087,blonde);
      for(let j=0;j<5;j++){
        const x=25.43+j*.912;
        garment(x,2.43,5.087,[ruby,black,snow,blue,silver][j],j<2?'tee':'down',1.121);
        shoe(x,1.939,5.088,j%2?snow:lead,'sport');
      }
      for(let k=0;k<4;k++){
        const z=.613+k*.483;
        B(25.381,4.641,z,31.615,5.711,z+.071,oak);
        for(let j=0;j<10;j++)folds(25.749+j*.603,4.873,z+.072,[ruby,bronze,snow]);
      }
      spots(25.023,29.375,1.261,9.818,6);
    }else if(i===1){
      cibc(w);
    }else{
      vitrine(0,w,5.761,Math.ceil(w/2.521),[1,5,11],iron,4.73,buff,.179,.14,i===1?1:i===3?2:0);
      if(i===3){
        // Mayfair Mews. Service vestibules rather than extra Bloor shops.
        const dx=w/Math.ceil(w/2.521);
        for(const j of [1,5,11]){
          const x=dx*(j+.5);
          for(const s of pair){
            const l=x+s*(dx*.5-.089);
            B(l-.062,.97,.191,l+.062,3.667,3.238,zinc);
            B(l-.116,-.131,.224,l+.116,.067,3.33,iron);
            for(const t of [.417,2.78])B(l-.138,-.154,t,l+.138,.114,t+.072,sand);
            const b=l+s*.26;
            rod(v(b,-.269,.18),v(b,-.269,.956),.067,zinc,10);
            rod(v(b,-.269,.878),v(b,-.269,.916),.072,snow,10);
          }
          B(x-dx*.5,-.221,3.234,x+dx*.5,3.571,3.358,iron);
          B(x-.628,1.331,3.207,x+.628,1.447,3.239,lamp);
          B(x-dx*.5,3.292,.194,x+dx*.5,3.44,3.287,iron);
          B(x-.581,3.197,.219,x+.582,3.271,2.612,silver);
          for(let k=0;k<10;k++)B(x-.478,3.171,.386+k*.048,x+.474,3.209,.41+k*.048,iron);
          B(x+.37,3.097,1.174,x+.413,3.216,1.409,iron);
        }
        for(let k=0;k<Math.round(w/.496);k++){
          const x=.082+k*.496;
          B(x,4.788,.293,x+.454,4.855,5.136,k%6?stone:sand);
        }
        for(let j=1;j<15;j++){
          const x=j*dx;
          B(x-.114,1.28,.199,x+.114,1.74,5.593,zinc);
          B(x-.135,1.236,.194,x+.135,1.789,.533,iron);
        }
      }
      lights(0,w,5.76,10.084,Math.ceil(w/2.22),iron);
    }
    B(0,-.192,10.01,w,.731,10.329,zinc);
    lights(0,w,10.32,14.929,20,iron);
    for(let j=0;j<=20;j++)B(w*j/20-.061,-.282,10.128,w*j/20+.061,.21,14.898,silver);
    ribbon(w,14.9,142.78,32,5,4,anodized,iron,1.13,.296,.194);
    for(let j=0;j<=5;j++){
      const u=j*w/5;
      B(u-.314,-.392,14.88,u+.314,.064,142.76,blonde);
      B(u-.224,-.431,14.88,u+.224,-.358,142.796,snow);
    }
    B(-.31,-.428,69.67,w+.31,.361,76.60,blonde);
    for(let k=0;k<51;k++)panel(k*w/51+.126,(k+1)*w/51-.149,-.451,70.141,76.182,iron);
    B(-.31,-.428,142.73,w+.31,.363,146.51,anodized);
    for(let k=0;k<41;k++)panel(k*w/41+.071,(k+1)*w/41-.049,-.444,143.11,146.22,lead);
  });
  crown(plan,146.51);for(let j=0;j<4;j++)condenser(1515+j*4.34,661,146.54,2.82);
}
export function twoEast(){
  group('央街东北角 · 2 Bloor East / RBC and Bloor–Yonge entrance');
  const office=[[1570.21,658.96],[1604.62,659.41],[1603.95,709.06],[1569.54,708.61]];
  perimeter(office,(w,i)=>{
    vitrine(0,w,7.49,Math.round(w/2.54),i===3?[7,17]:3,iron,4.56,blonde);
    if(i===3){
      for(const x of [20.91,44.06]){
        fascia(x-2.791,x+2.75,3.083,3.88,black,'SUBWAY',glowing,.41,.369);
        subway(x-.72,-.596,4.548);
      }
    }
    twoEastOffices(w,i);
    B(-.5,-.4,128.179,w+.5,.641,133.908,blonde);
    for(let j=1;j<17;j++)panel(w*j/17,w*j/17+.036,-.41,128.22,133.91,ash);
  });
  crown(office,133.91,stone);
  B(1565.6,688.17,2.92,1569.66,699.42,3.13,zinc);
  for(let j=0;j<5;j++)B(1565.62,688.19+j*2.681,.15,1565.81,688.38+j*2.681,2.99,iron);
  const front=[[1570.4,644.59],[1604.81,645.04],[1604.62,659.41],[1570.21,658.96]];
  perimeter(front,(w,i)=>{
    if(i===2)return;
    rbc(w,i);
  });
  crown(front,7.503);
}
function steelBlue(){return new M(0x7f8e98,.34)}
// 20 Bloor East. The old department store photographs show one stretch
// with flush service pairs between the awnings. Preserve the display
// cases on both sides. No former tenant branding on the closed store.
function stoneReturn(a,b,pairAt,reverse){
  const wall=new M(0xa6a097,.0212),slab=new M(0xa9a297,.0212),edge=new M(0x686258,.0212);
  const door=new M(0xc7c0ae,.38),l=pairAt-.953,r=pairAt+.953;
  B(a,.173,.072,b,.41,5.574,edge);
  const cuts=[.16,2.597,3.955,5.54];
  for(let j=0;j<3;j++){
    const z=cuts[j]+.009,h=cuts[j+1]-.014;
    const ranges=j||!pairAt?[[a,b]]:[[a,l],[r,b]];
    for(const [x1,x2]of ranges)B(x1+.012,-.035,z,x2-.012,.211,h,j===1?slab:j===2?blonde:wall);
  }
  if(!pairAt)return;
  B(l-.031,.118,.161,r+.031,.23,2.62,iron);
  B(l-.038,-.105,.151,r+.032,.167,.218,zinc);
  for(const s of pair){
    const u=pairAt+.468*s;
    B(u-.456,.074,.221,u+.456,.14,2.547,door);
    const jamb=u+.446*s;
    for(const z of [.411,1.201,2.246])rod(v(jamb,.061,z),v(jamb,.061,z+.103),.011,zinc,7);
    B(u-.407,.068,.231,u+.407,.079,.336,silver);
    B(u-.436,.043,2.379,u+.429,.077,2.401,zinc);
  }
  const handle=pairAt+(reverse?.122:-.122);
  B(handle-.046,.038,.989,handle+.048,.081,1.23,zinc);
  rod(v(handle,.019,1.074),v(handle,.063,1.074),.018,lead,8);
  rod(v(handle,.019,1.074),v(handle+(reverse?.134:-.134),.019,1.073),.018,iron,9);
  B(l-.062,-.056,2.587,r+.067,.13,2.626,stone);
  B(l,-.034,.173,l+.033,.184,2.586,ash);
  B(r-.026,-.035,.173,r,.182,2.586,ash);
  const x=reverse?l-.318:r+.326;
  B(x-.105,-.235,2.977,x+.101,.021,3.089,steelBlue());
  rod(v(x,-.183,3.033),v(x,-.391,2.927),.036,iron,8,.078);
  rod(v(x,-.391,2.927),v(x,-.407,2.919),.061,cream,8);
}
export function hudson(){
  group('布洛尔东街二十号 · Former department store and subway doors');
  const p=[[1604.64,661.01],[1616.64,661.09],[1616.68,651.84],[1624.88,643.86],[1682.8,644.63],[1682.53,689.93],[1604.21,689.15]];
  const slateBlue=new M(0x43586a,.283),panelA=new M(0xa1998b,.0212),panelB=new M(0xbdb4a5,.0214);
  perimeter(p,(w,i)=>{
    if(i===2){
      vitrine(0,w,5.54,5,[1,2,3],iron,6.23,sand);
      fascia(.11,w-.11,3.12,4.13,smoke,'20 BLOOR EAST',snow,.29,.336);
      subway(w*.5,-.553,4.49);
      for(let j=0;j<9;j++){
        B(2.59,2.84+j*.287,.189,8.54,3.127+j*.287,.354+j*.151,stone);
        B(2.59,2.84+j*.287,.324+j*.151,8.54,2.872+j*.287,.359+j*.151,blonde);
      }
      for(const a of [2.613,5.61,8.47])rod(v(a,2.73,1.079),v(a,5.321,2.529),.038,zinc,6);
      B(-.12,-1.192,5.11,w+.1,.316,5.37,blonde);
    }else if(i===3){
      for(let j=0;j<10;j++){
        const a=j*w/10,b=(j+1)*w/10;
        if(j>=3&&j<=6){
          stoneReturn(a,b,j===3?a+3.765:j===6?a+1.847:0,j===6);
          continue;
        }
        vitrine(a,b,5.54,2,-1,iron,2.37,smoke);
        panel(a+.104,b-.104,.522,.77,4.34,j%3===1?ash:lead);
        B(a-.22,-.169,.186,a+.22,.41,5.76,blonde);
        if(j<3||j>7){
          shade(a+.16,b-.151,3.54,1.21,1.31,black);
          for(let k=0;k<6;k++)rod(v(a+.29+k*.896,-1.32,3.56),v(a+.29+k*.896,0,4.76),.024,zinc,4);
        }
      }
    }else if(i===0){
      vitrine(0,w,5.54,5,[2],iron,3.86,pale);
      lights(0,w,5.54,18.26,6,iron);
      B(0,0,18.26,w,.41,22.46,blonde);
      return;
    }else B(0,.06,.14,w,.54,5.56,stone);
    B(0,.013,5.54,w,.276,22.47,ash);
    if(i===3){
      // Large vertical joints align with the full-height blank wall.
      const levels=[5.54,7.543,9.492,11.423,13.352,15.279,17.174,18.986,20.824,22.456];
      const granite=[0x938e86,0x938f88,0x969086,0x908a82].map(c=>new M(c,.0212));
      for(let j=0;j<10;j++){
        const a=w*j/10,b=w*(j+1)/10;
        for(let k=0;k<9;k++){
          const z=levels[k]+.016,h=levels[k+1]-.012;
          B(a+.015,-.036,z,b-.014,.034,h,k<6?granite[(j+3*k)%4]:panelB);
          if(k<6&&k%2===0)B(a+.023,-.039,z+.917,b-.021,-.033,z+.927,panelA);
        }
        B(a+.008,-.079,5.481,b-.008,.033,5.593,blonde);
        B(a+.008,-.098,22.387,b-.009,.262,22.487,stone);
      }
      return;
    }
    const count=Math.ceil(w/2.55);
    for(let j=0;j<9;j++)for(let k=0;k<count;k++){
      const u=k*w/count,a=5.54+j*1.881;
      panel(u+.009,u+w/count-.012,-.009,a+.023,a+1.874,j<5?panelA:panelB);
      if(j===4)B(u,-.055,a,u+w/count,.046,a+.041,stone);
    }
    B(0,-.089,22.28,w,.34,22.48,blonde);
    for(let j=0;j<count;j++){
      const a=j*w/count;
      B(a,-.088,5.488,a+w/count,.134,5.693,blonde);
      for(let k=0;k<5;k++)for(let m=0;m<3;m++){
        const x=a+.047+(m*.293+.07*(k%2))*w/count;
        const z=5.83+k*1.879;
        panel(x,x+w/count*.231,-.021,z,z+1.481,(k+j+m*7)%4===0?stone:panelA);
      }
    }
    // Projecting banner armature on the chamfer. The 2023 leasing photo
    // confirms the mount; the temporary campaign itself is not reproduced.
    if(i===2){
      for(const x of [1.831,w-1.831])B(x,-.251,6.193,x+.097,.043,21.749,iron);
      for(const z of [6.19,21.79])B(1.471,-.34,z,w-1.541,-.124,z+.173,zinc);
      B(1.827,-.325,6.31,w-1.701,-.245,21.821,slateBlue);
      for(let k=0;k<11;k++){
        const x=1.879+k*(w-3.74)/11;
        panel(x,x+(w-3.74)/11-.04,-.341,6.43,11.56+.941*Math.cos(k*.48),[cobalt,blue,smoke,silver][k%4]);
      }
      for(let k=0;k<11;k++) {
        const l=1.879+k*(w-3.74)/11,r=l+(w-3.74)/11-.04;
        const z=12.76+1.144*Math.sin(k*.52);
        panel(l,r,-.344,z,20.84-.98*Math.cos(k*.69),[silver,blue,brass,blonde,cobalt][(k*7)%5]);
      }
      for(let j=0;j<4;j++){
        const x=2.307+j*2.134;
        B(x,-.741,21.93,x+.132,.113,22.04,iron);
        B(x-.13,-.827,21.647,x+.26,-.57,22.047,iron);
        B(x-.1,-.776,21.61,x+.229,-.603,21.661,lamp);
      }
    }
  });
  crown(p,22.48,stone);
  const upper=[[1623.99,658.3],[1633.41,649.14],[1682.8,649.81],[1682.61,689.91],[1623.57,689.41]];
  perimeter(upper,(w)=>{
    B(0,0,22.43,w,.52,27.01,panelB);
    for(let j=0;j<w-.62;j+=1.62)panel(j,j+.023,-.008,22.51,26.99,ash);
  });
  crown(upper,27.01);for(let k=0;k<5;k++)condenser(1637+k*5.6,671.5,27.02,3.77);
}
export function xerox(){
  group('布洛尔东街三十三号 · Xerox Centre / Café Landwer and TTC');
  const ground=[[1618.2,536.18],[1662.42,537],[1662.11,574.18],[1670.47,574.24],[1670.31,608.34],[1633.14,608.56],[1633.98,574.91],[1618.19,574.5]];
  perimeter(ground,(w,i)=>{
    if(i!==4){
      if(w<9)B(0,0,.152,w,.61,9.42,iron);
      else{
        vitrine(0,w,4.672,Math.round(w/2.51),[3,8],zinc,4.59,ash);
        lights(0,w,4.672,9.42,Math.ceil(w/2.56),iron);
        if(!i){subway(8.56,-.37,3.79);sign('SUBWAY',11.86,-.169,3.56,3.48,.34,snow)}
      }
      return;
    }
    vitrine(0,7.81,4.552,4,1,zinc,4.276,cream);
    fascia(.07,7.8,3.491,4.476,ruby,'LENSCRAFTERS',snow,.285,.314);
    optical();
    vitrine(7.81,17.82,4.552,5,1,bronze,6.38,oak);
    for(let j=0;j<4;j++)table(8.97+j*2.392,1.673+j%2);
    landwer();
    fascia(7.81,17.82,3.51,4.606,black,'CAFE LANDWER',gold,.34,.434,1.31);
    lights(0,17.82,4.55,9.42,8,iron);
    for(let i=0;i<2;i++){
      B(8.73+i*4.43,-.292,4.64,8.835+i*4.43,.114,9.42,iron);
      rod(v(9.37+i*4.32,1.54,2.872),v(9.37+i*4.32,1.54,3.42),.031,black,5);
      rod(v(9.37+i*4.32,1.54,2.61),v(9.37+i*4.32,1.54,2.873),.178,lamp,9,.042);
    }
    vitrine(17.82,23.81,9.421,3,1,silver,6.41,cream);
    B(22.23,-.207,.091,23.96,.414,9.51,silver);
    B(17.81,-.234,2.835,22.34,.441,3.193,silver);
    sign('33',23.07,-.27,3.557,1.092,.473,snow);
    sign('BLOOR',23.07,-.27,3.245,1.013,.189,black);
    sign('SUBWAY',23.07,-.27,2.878,1.152,.124,snow);
    subway(18.42,-1.337,3.13);
    B(18.927,-.259,2.866,22.223,-.219,3.171,black);
    sign('SUBWAY',20.122,-.311,2.913,1.979,.206,snow);
    for(const s of pair)rod(v(21.661,-.312,2.881),v(21.661+s*.161,-.312,3.074),.023,snow,5);
    rod(v(21.661,-.312,2.889),v(21.661,-.312,3.141),.023,snow,5);
    for(const x of [19.712,21.907])B(x-.046,-.233,.236,x+.046,.218,2.867,zinc);
    for(let k=0;k<6;k++){
      const y=1.33+k*.745;
      B(18.05,y,3.18,18.35,y+.156,8.71,pale);
      B(18.31,y,8.37,22.26,y+.156,8.67,pale);
      rod(v(18.35,y,7.69),v(19.22,y,8.38),.161,cream,6);
      B(18.373,y+.17,8.41,22.24,y+.21,8.5,lamp);
    }
    vitrine(23.81,w,9.42,6,2,iron,4.79,ash);
    for(let k=0;k<5;k++)B(24.72+k*2.77,.723,.118,24.99+k*2.77,1.18,9.41,black);
  });
  crown(ground,9.421,iron);
  const p=[[1633.45,542.54],[1662.4,542.95],[1661.8,575.19],[1666.42,575.28],[1665.66,607.96],[1637.11,607.43],[1637.65,570.79],[1633.08,570.73]];
  perimeter(p,(w,i)=>{
    ribbon(w,9.42,67.4,16,Math.max(1,Math.round(w/4.58)),3,steelBlue(),iron,.82,.244,.22);
    B(0,0,67.4,w,.42,70.9,smoke);
    if(i%2===0)for(let x=.11;x<w-.24;x+=.524)B(x,-.04,67.75,x+.19,.122,70.51,iron);
  });
  crown(p,70.91);condenser(1649,568,70.94,3.54);
}
function spectacle(x,y,z,m){
  for(const s of pair){
    const at=t=>v(x+s*.053+.042*Math.cos(t*Math.PI/5),y,z+.031*Math.sin(t*Math.PI/5));
    for(let j=0;j<10;j++)rod(at(j),at(j+1),.0043,m,4);
    rod(v(x+s*.095,y,z+.011),v(x+s*.094,y+.112,z+.015),.004,m,4);
  }
  rod(v(x-.017,y,z+.009),v(x+.017,y,z+.009),.004,m,4);
}
function optical(){
  for(const [a,b]of [[.268,1.931],[4.216,7.468]]){
    B(a,2.802,.219,b,3.321,3.416,iron);
    B(a+.066,2.731,.446,b-.067,2.884,3.327,cream);
    for(let k=0;k<7;k++){
      const z=.784+k*.29;
      B(a+.093,2.49,z,b-.089,2.776,z+.037,silver);
      B(a+.117,2.531,z-.033,b-.131,2.593,z,lamp);
      for(let x=a+.28;x<b-.214;x+=.337)spectacle(x,2.567,z+.073,k%2?black:bronze);
    }
    for(let x=a+.327;x<b-.092;x+=.71){
      B(x-.169,1.032,.198,x+.168,1.471,1.218,blonde);
      B(x-.186,.987,1.217,x+.182,1.472,1.297,zinc);
      for(let j=0;j<3;j++){
        B(x-.014,1.237,1.298,x+.014,1.269,1.777,black);
        B(x-.081,1.103,1.319+j*.2,x+.081,1.24,1.337+j*.2,brass);
        spectacle(x,1.156,1.371+j*.2,j%2?iron:bronze);
      }
    }
    spots(a+.148,b-.146,.752,4.378,4);
  }
}
function landwer(){
  B(8.109,4.112,.201,17.462,5.617,1.155,oak);
  B(8.056,3.991,1.143,17.51,5.686,1.246,cream);
  for(let j=0;j<48;j++)B(8.199+.19*j,4.07,.293,8.252+.19*j,4.132,1.101,bronze);
  B(8.732,4.199,1.261,10.273,5.012,1.984,iron);
  for(let j=0;j<6;j++){
    const x=8.899+j*.221;
    rod(v(x,4.363,1.984),v(x,4.363,2.144),.073,cream,8,.053);
  }
  B(11.052,5.334,1.876,17.311,5.689,3.83,bronze);
  for(let j=0;j<4;j++){
    const x=11.191+j*1.501;
    B(x,5.279,2.019,x+1.416,5.391,3.646,black);
    for(let k=0;k<9;k++)panel(x+.134,x+1.222-.194*(k%3),5.256,2.175+k*.154,2.211+k*.154,k%4===0?gold:snow);
  }
  for(let k=0;k<3;k++){
    const z=1.276+.26*k;
    B(12.683,4.127,z,17.319,4.902,z+.053,brass);
    for(let i=0;i<13;i++){
      const x=12.928+i*.339;
      rod(v(x,4.357,z+.156),v(x,4.662,z+.155),.099,k===1?bronze:camel,8,.127);
      rod(v(x-.064,4.452,z+.251),v(x+.072,4.485,z+.255),.012,snow,4);
    }
  }
  panel(12.681,17.337,4.063,1.249,2.227,glazing(-8));
  B(12.674,4.034,2.212,17.329,4.929,2.248,glazing(-8));
  for(const x of [8.252,10.621,12.349,15.843,17.339]){
    rod(v(x,2.393,2.769),v(x,2.393,4.374),.017,brass,5);
    rod(v(x,2.393,2.682),v(x,2.393,2.837),.237,gold,10,.113);
    rod(v(x,2.393,2.613),v(x,2.393,2.695),.163,lamp,10,.223);
  }
  for(const x of [8.942,13.71,16.22]){
    const y=x>15?2.661:1.651;
    rod(v(x+.191,y,1.014),v(x+.191,y,1.046),.136,cream,11);
    rod(v(x-.192,y-.041,1.013),v(x-.192,y-.041,1.171),.052,snow,8,.061);
  }
}
