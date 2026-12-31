// 555 Davenport / Barker's Bread bakery, former George Brown B building.
// City report 27851, pp.6–8, CLRA Nov 2022 pp.10–11 and Cushman &
// Wakefield floor plans. Four levels including the half-sunken ground
// floor. Do not display the historic college sign on this vacant frontage.
import { B,v,M,X,Y,Z,face,tri,panel,quad,rod,pipe,line,arc,ellipse,ring,plate,span,place,group,
  cream,lead,iron,zinc,ink,brass,oak,stone,lamp,glazing,paint,wall,glass,band,chalk,chimney,
  concrete,sill,gravel,soil,roofBrown,gable,shingles,redbrick,timber,moss,bark,ochre,
  opening,shrub,species,border,porch,light,setts,cornerLots,block,turf,tar,section,courses,ridge,
  casement,lift,stacks,handle,doorWing,stairs,porcelain,mahogany,honey,soot,bedrock,slate,
  seam,pier,flax,pewter,planks,yardRail } from './park-detail.js';
import { vehicle } from '../spadina-north/parking.js';
const brown=new M(0x835338,.0215), barley=new M(0xa98061,.0216), dark=new M(0x44352d,.38),
  crown=new M(0x967054,.0215), caulk=new M(0x696058,.197), sandstone=new M(0xa49171,.0216),
  blue=new M(0x195886,.236), canvas=new M(0xc4b999,.0214);
const frames=[[.552,2.404],[3.932,6.089],[7.34,9.369],[10.714,12.529]];
function pierCap(x,z){
  B(x-.227,-.113,2.822,x+.227,.015,z,brown);
  B(x-.255,-.169,z-.051,x+.252,.051,z+.139,barley);
  for(const u of [-.171,0,.171])B(x+u-.041,-.157,z-.623,x+u+.041,.021,z-.043,crown);
}
function factoryLights(w,h,stations,entry=-1,r,i){
  for(const [n,x] of stations.entries()){
    const a=n?(x+stations[n-1])*.5:0,b=n<stations.length-1?(x+stations[n+1])*.5:w;
    let f=.018;
    for(const [j,[z,t]]of frames.entries()){
      const top=j===3?h:(t+frames[j+1][0])*.5;
      if(!j&&n===entry){
        const l=x-1.133,u=x+1.133;
        opening(a,b,f,top,l,u,.188,2.732,stone,pewter,2,null,2.801,soot);
        for(const p of [l+.087,x+.058]){
          B(p,.036,.198,p+.973,.132,.968,pewter);
          B(p,.032,2.266,p+.981,.121,2.338,lead);
          B(p+.033,.03,1.156,p+.928,.119,1.221,pewter);
        }
        for(const p of [x-.131,x+.131])handle(p,-.022,1.156,iron);
        B(l-.398,-.584,2.782,u+.39,.096,2.917,lead);
        B(l-.398,-.629,2.881,u+.39,.086,2.986,concrete);
        B(a+.118,-.093,1.448,l-.124,.013,1.797,lead);
        line('175',(a+l)*.5,-.104,1.616,l-a-.416,.164,cream,1);
        B(l-.053,-.143,.123,u+.064,.257,.189,sill);
        porch(r,i,358489).path(x,2.373,.104);
      }else{
        const width=j===0?1.347:j===1?1.965:1.72;
        casement(a,b,f,top,x,width,z,t,brown,j?pewter:lead,2,j===1?.74:0,j===2?.56:.133,.94);
        if(j===0)B(x-.756,-.079,2.41,x+.759,.009,2.474,barley);
        if(j===1){
          for(const k of [-1,1])B(x+k*.986-.053,-.049,z,x+k*.986+.052,.042,t+.041,crown);
          B(x-.874,.266,4.071,x+.618,.292,4.116,lead);
        }
      }
      f=top;
    }
    if(n&&n!==entry&&n!==entry+1)pierCap(a,h-.242);
  }
  if(entry<0)B(0,-.065,.012,w,.034,.409,bedrock);
  B(0,-.079,2.839,w,.038,3.008,barley);
  B(0,-.082,9.756,w,.014,9.859,crown);
  if(entry>=0){
    // The limestone dado stops on either side of the opening.
    const x=stations[entry];
    for(const [a,b]of[[0,x-1.11],[x+1.11,w]])B(a,-.127,.037,b,-.066,.416,stone);
  }
}
function works(h,r){
  courses(r,h,brown,(w,i)=>{
    switch(i){
      case 0: factoryLights(w,h,[2.059,6.297,10.51,14.69,18.894,23.291,27.543,31.842],5,r,i);break;
      case 1:
        stacks(w,h,brown,pewter,[2.717,6.359,10.349,14.213,17.513],frames,1.531);
        for(const z of [2.994,6.596,9.932])B(.011,-.069,z,w,.045,z+.127,barley);
        break;
      case 2:stacks(w,h,brown,lead,[2.744],[[4.129,6.044],[10.615,12.214]],1.214);break;
      case 3:
        // Rear parking entrance in the 2010 municipal sign survey.
        panel(0,w,0,.014,3.085,brown);
        for(const x of [1.083,2.242]){
          B(x,-.102,.19,x+1.141,.026,2.615,pewter);
          B(x+.103,-.136,1.082,x+.994,-.099,2.482,ink);
          panel(x+.154,x+.966,-.142,1.154,2.422,glass);
          B(x+.101,-.157,1.307,x+1.033,-.125,1.371,pewter);
        }
        B(.677,-.202,2.654,3.941,.025,2.823,iron);
        for(const x of [7.284,15.611]){
          planks(x-1.694,x+1.694,-.079,.127,2.934,lead,.212);
          for(const u of [x-1.462,x-.45,x+.513])B(u,-.112,1.63,u+.862,-.077,1.929,ink);
        }
        for(const u of [-.16,4.068]){
          pipe(u,-.364,.141,1.337,.06,lead,7);
          for(const z of [.361,.633,.906])B(u-.061,-.448,z,u+.056,.001,z+.046,iron);
        }
        for(let j=0;j<6;j++)pipe(4.721+j*2.588,-.341,.152,1.113,.091,paint.yellow,7);
        for(const [j,x]of [2.009,6.047,9.779,13.466,17.559].entries()){
          const a=j?x-1.911:0,b=j===4?w:[6.047,9.779,13.466,17.559][j]-1.911;
          for(let n=1;n<=3;n++){
            const [z,t]=frames[n];
            casement(a,b,[0,3.078,6.501,10.094][n],[0,6.501,10.094,h][n],
              x,1.993,z,t,brown,pewter,2,0,.357,.762);
          }
        }
        break;
      case 4:stacks(w,h,brown,lead,[2.951,6.808,11.341,16.677],frames,1.465);break;
      case 5:stacks(w,h,brown,dark,[3.111,9.155,15.918,19.91],frames,1.61);break;
      case 6:factoryLights(w,h,[2.702,6.604,10.31,13.962,17.722,21.44,25.243,28.819]);break;
      case 7:factoryLights(w,h,[1.888,5.563]);break;
    }
    B(-.011,-.129,h-.417,w+.011,.077,h-.338,barley);
    B(-.026,-.113,h-.099,w+.024,.132,h+.036,sill);
    return true;
  },concrete);
  // Roof plant has a distinct higher western lift over the long roof
  // monitor. These are not duplicate ground polygons.
  B(-52.602,1830.52,h-.09,-28.603,1840.926,15.279,lead);
  B(-52.753,1830.391,15.271,-28.49,1841.029,15.497,concrete);
  B(-52.509,1830.721,15.384,-48.219,1838.681,16.89,bedrock);
  B(-52.612,1830.691,16.827,-48.118,1838.791,16.957,zinc);
  for(let i=0;i<14;i++)B(-47.957+i*1.384,1830.442,h+.043,-47.863+i*1.384,1840.992,15.617,lead);
  for(let j=0;j<5;j++){
    const x=-42.699+j*3.417;
    B(x,1844.771,h,x+2.013,1846.484,h+.736,pewter);
    pipe(x+1.073,1845.589,h+.716,h+.779,.552,iron,10);
  }
  B(-28.846,1824.336,h,-26.399,1827.789,16.841,brown);
  B(-29.034,1824.225,16.827,-26.321,1827.944,16.947,sill);
  B(-63.038,1815.257,.096,-58.898,1853.238,.151,concrete);
  for(let y=1816.156;y<1853;y+=2.079)B(-62.921,y,.147,-59.373,y+.012,.155,caulk);
  plate([[-62.96,1849.917],[-19.997,1849.999],[-20.087,1854.051],[-38.814,1853.566],[-62.998,1855.149]],.157,canvas);
  B(-63.191,1794.121,.061,-19.613,1815.922,.154,tar);
  B(-45.113,1809.011,.146,-37.334,1816.235,.169,concrete);
  for(const x of [-42.231,-41.77,-41.31])pipe(x,1815.632,.15,.873,.056,paint.yellow);
  for(let j=0;j<=12;j++){
    const x=-55.358+j*2.84;
    B(x,1794.653,.147,x+.084,1800.094,.16,cream);
    if(j<12)B(x+.492,1795.227,.153,x+2.407,1795.384,.263,pier);
  }
  for(const [x,m]of[[-53.924,0x384351],[-51.112,0xe4e3df],[-39.721,0x575750],[-25.563,0xa1aba5]])
    vehicle(x,1797.501,1,m);
  for(let j=0;j<=4;j++)B(-59.34+j*2.81,1809.948,.149,-59.259+j*2.81,1815.244,.16,cream);
}
// North-side houses are a unified postwar development. C12213824,
// C1775623 and C4982886 document the stepped grade, recessed garages,
// white clapboard gables, asymmetrical picture windows and entry rails.
const units=[
  // OID, Davenport, first street edge, last street edge, eaves, garage height, frame, roof, leaf
  [356328,574,0,0,8.432,2.449,dark,slate,ink],
  [356333,576,0,0,8.818,2.416,porcelain,slate,wall.brown],
  [356335,578,0,0,8.585,2.517,cream,roofBrown,moss],
  [356332,580,1,3,8.197,2.369,porcelain,slate,porcelain],
  [356314,582,1,1,8.809,2.559,porcelain,shingles,porcelain],
  [356321,584,0,0,7.379,2.128,porcelain,shingles,porcelain],
];
function picture(a,b,f,t,x,z,h,m,trim,w,short=false){
  casement(a,b,f,t,x,w,z,h,m,trim,1,0,.083,1.24);
  for(const s of [-1,1]){
    const u=x+s*w*(short?.145:.253);
    B(u-.037,.027,z,u+.037,.171,h,trim);
    B(s<0?x-w/2:u,.036,z+.603,s<0?u:x+w/2,.141,z+.667,trim);
  }
  B(x-w/2-.103,-.138,z-.104,x+w/2+.101,.045,z,sill);
  B(x-w/2-.146,-.058,h,x+w/2+.15,.026,h+.143,m);
}
function elevatedEntry(id,r,i,no,w,a,b,t,z,leaf,m){
  const x=a+(b-a)*.494,p=porch(r,i,id),front=no===574?1.308:1.216;
  const openingWidth=no===584?1.786:no===582?1.574:1.307;
  const l=x-openingWidth/2,u=x+openingWidth/2;
  doorWing(a,b,t,x,openingWidth,z,z+2.214,m,porcelain,leaf,dark);
  if(no===584){
    // One white six-panel leaf between two diamond-patterned sidelights.
    for(const k of [-.65,-.203,.203,.65]){
      const c=x+k;
      B(c-.146,-.012,z+.956,c+.146,.037,z+2.114,porcelain);
      panel(c-.107,c+.107,-.02,z+1.023,z+2.058,ink);
      panel(c-.101,c+.101,-.024,z+1.028,z+2.046,glass);
      for(const s of [-1,1])for(const dir of [-1,1])rod(v(c,-.044,z+1.542+s*.19),v(c+dir*.082,-.044,z+1.542),.009,brass,4);
    }
    for(const k of [.718,1.082]){
      B(u+.124,-.109,z+k,u+.582,.018,z+k+.186,soot);
      B(u+.09,-.142,z+k+.181,u+.613,.041,z+k+.223,iron);
    }
    B(u+.132,-.056,z+1.558,u+.532,.019,z+1.803,porcelain);
    line('584',u+.332,-.063,z+1.683,.322,.139,ink);
  }else if(no===582||no===580){
    B(x-.027,-.014,z,x+.027,.083,z+2.121,porcelain);
    for(const c of [x-.344,x+.344]){
      B(c-.27,.008,z+.983,c+.27,.019,z+1.838,porcelain);
      arc(c,-.02,z+1.767,.197,.142,.026,dark,9);
    }
  }else if(no===574){
    B(u+.066,-.036,z+1.348,u+.492,.024,z+1.546,chalk);
    line('574',u+.278,-.042,z+1.447,.334,.121,ink);
    light(x,-.46,z+2.381,.078);
  }
  const n=Math.round((z-.152)/.183),d=front+(n-1)*.287;

  stairs(id,r,i,x,1.582,n,z,front,stone,[1,-1],iron);
  for(const s of [-1,1]){
    const k=x+s*.991;
    pipe(k,-front+.119,z,z+2.347,.046,dark,6);
    B(k-.114,-front-.018,.107,k+.123,.05,z,bedrock);
  }
  B(x-1.214,-front-.179,z+2.295,x+1.216,.063,z+2.413,porcelain);
  B(x-1.233,-front-.219,z+2.411,x+1.233,.054,z+2.496,dark);
  B(x-.997,-front,.113,x+.997,.019,z-.068,stone);
  const north=(x0,y0)=>v(x0,y0);
  const pathStart=north(x-.85,-d+.12);
  if(no===574||no===576||no===582){
    const s=pathStart;
    B(s.x-1.033,s.y-1.018,.082,s.x-.128,s.y+1.68,.682,soil);
    if(no!==582)p.bed(s.x-.397,s.y+.492,species.Spirea,1.081,1.267,.681);
  }
}
function walkup(id,no,first,last,h,z,trim,roof,leaf){
  section(id,(_,r)=>{
    const m=no===584?wall.ox:no===574?wall.rust:wall.brick;
    const split=h-.159-(h-z)*.453;
    courses(r,h,m,(w,i)=>{
      if(i===first){
        const a=first===last?w*.625:w,u=a*.526,y=2.118;
        opening(0,a,.029,z+.169,.403,a-.354,.169,z-.162,m,porcelain,1,null,.683,soot);
        planks(.429,a-.383,.011,.169,z-.159,porcelain,.377);
        for(let j=0;j<5;j++)B(.448+j*(a-.917)/5,.003,.22,.477+j*(a-.917)/5,.015,z-.229,cream);
        picture(0,a,z+.168,split,u,z+.712,split-.549,m,trim,3.212);
        picture(0,a,split,h,u,split+.48,h-.419,m,trim,3.108);
        if(no===574)planks(u-1.532,u+.717,-.017,z+.777,split-.608,honey,.29);
        gable(a*.516,-.091,h,a+.338,1.647,3.473,porcelain,roof,porcelain,false);
        for(let j=1;j<11;j++){
          const n=j*.14,d=(a+.28)*.5*(1-n/1.647);
          panel(a*.516-d,a*.516+d,-.104,h+n,h+n+.017,pewter);
        }
        for(let j=0;j<4;j++)panel(a*.516-.113,a*.516+.111,-.116,h+.796+j*.076,h+.841+j*.076,lead);
        const p=porch(r,i,id),center=a*.493;
        // The garage apron is wider than the pedestrian stairs and
        // meets the slanted Davenport walk at different depths.
        const A=p.at(.226,0),C=p.at(a-.076,0);

        const foot=x=>{
          const k=road.find(q=>q[0]>x),j=road.indexOf(k),q=road[j-1];
          return q[1]+(x-q[0])*(k[1]-q[1])/(k[0]-q[0])+7.604;
        };
        const axis=C.sub(A).unit();
        const back=v(-axis.y,axis.x);
        const lift=x=>{
          const k=v(x,foot(x)).sub(A);
          return v(.226+k.x*axis.x+k.y*axis.y,k.x*back.x+k.y*back.y,.163);
        };
        quad(lift(A.x),lift(C.x),v(a-.076,0,.174),v(.226,0,.174),concrete);
        for(const x of [A.x+.053,C.x-.058]){
          const q=lift(x);
          B(q.x-.05,q.y+.033,.112,q.x+.05,0,.208,seam);
        }
        for(const x of [A.x+.644,C.x-.443]){
          const q=lift(x); B(q.x,q.y+.556,.121,q.x+.048,0,.166,flax);
        }
        if(first!==last)return true;
      }
      if(i===last){
        const a=first===last?w*.625:0;
        elevatedEntry(id,r,i,no,w,a,w,split,z+.132,leaf,m);
        const size=no===574?1.055:1.814;
        picture(a,w,split,h,(a+w)*.5,split+.517,h-.48,m,trim,size,true);
        return true;
      }
      if(w>13){
        stacks(w,h,m,trim,[3.223,8.704,13.619],[[z+.711,split-.632],[split+.716,h-.644]],1.031);
        return true;
      }
      if(w>5.914){
        stacks(w,h,m,trim,[1.838,5.887],[[z+.749,split-.656],[split+.512,h-.572]],1.58);
        return true;
      }
      return false;
    },roof);
    const [x,y]=r[first];
    ridge(x+.04,x+8.514,y+.296,y+15.698,h,1.747,2.55,roof);
    chimney(x+6.496,y+9.937,h+.057,h+1.833,.551,brown);
  });
}
const road=[[-209.09,1898.92],[-178.33,1889.08],[-155.64,1881.98],[-129.07,1874.33],[-108.53,1869.14],[-80.57,1863.48]];
export function davenportHill(){
  section(358489,works);
  for(const p of units)walkup(...p);
}
