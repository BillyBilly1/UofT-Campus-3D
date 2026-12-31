// City of Toronto, Kensington Market HCD vol. 2, pp.102, 104 and 105.
// Retain the shop extensions at their surveyed edges and use the same
// measured thresholds as the stairs, grade and interaction system. The
// depth behind the photographed glass and individual stock are inferred.
import { B,v,X,Y,Z,quad,section,panel,roofPanel,pole,rod,roundel,letters,
  glass,windowGlass,iron,zinc,tin,cream,cast,oak,bronze,slate,daylight } from './kit.js';
import { paint,redOak,milk,brass,black,gunmetal,sill,chamber,surround,mould } from './joinery.js';
import { orange,lemon,ruby,prussian,sea,kiwi,sage,deep,grape } from './display.js';
import { pass,white,felt,stucco } from './market-row-detail.js';
import { rowDoors } from './market-row-site.js';
import { block } from '../../../engine/geometry/context.js';
const ocean=paint(0x286989,.0215), indigo=paint(0x1b4962,.0218),
  pale=paint(0xe8e5d9,.0214), moss=paint(0x3b582f,.37),
  silver=paint(0x958779,.0218), edge=paint(0x665644,.0218),
  soil=paint(0x443325,.0217), screen=paint(0x4d5656,.219),
  peat=paint(0x332629,.0218), blush=paint(0x9b4734,.0215),
  saffron=paint(0xd2913d,.0218), wheat=paint(0xdbbb84,.0218);
// Scene barriers use untransformed world coordinates, unlike litSection.
// None of these enclosures crosses the five registered flight axes.
function enclosure(no,l,r,a,b){
  const {ax,ay,u,c,s}=rowDoors[no],corners=[];
  for(const t of [a,b])for(const q of [l,r])
    corners.push([ax+c*(q-u)-s*t,ay+s*(q-u)+c*t]);
  const x=corners.map(v=>v[0]),y=corners.map(v=>v[1]);
  block(Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y));
}
// A sash with a curved wooden head. The wall above the opening starts
// at the actual extrados, leaving the glazed segment fully transparent.
function narrow(w,b,t,width,spring,sillZ,rise,shade){
  const x=w/2,l=x-width/2,r=x+width/2;
  panel(0,w,0,b,sillZ,ocean);
  panel(0,l,0,sillZ,t,ocean);panel(r,w,0,sillZ,t,ocean);
  const at=(j,y,d)=>v(l+width*j/10,y,spring+rise*j*(10-j)/25+d);
  for(let j=0;j<10;j++){
    const a=at(j,0,0),q=at(j+1,0,0),p=at(j,-.062,0),k=at(j+1,-.062,0);
    quad(a,q,v(q.x,0,t),v(a.x,0,t),ocean);
    quad(p,k,at(j+1,-.062,.066),at(j,-.062,.066),pale);
    quad(k,p,at(j,.151,0),at(j+1,.151,0),white);
    quad(at(j,-.062,.066),at(j+1,-.062,.066),at(j+1,.01,.066),at(j,.01,.066),milk);
    quad(v(a.x,.112,spring),v(q.x,.112,spring),at(j+1,.112,0),at(j,.112,0),windowGlass);
  }
  for(const q of [l,r])mould(q-.039,q+.039,-.063,.155,sillZ,spring+.034,pale);
  panel(l,r,.112,sillZ,spring,windowGlass);
  sill(l,r,sillZ,white,.136);
  const high=sillZ+(spring-sillZ)*.49;
  mould(l,r,.055,.133,high-.037,high+.027,milk);
  if(shade){
    const z=spring-(spring-sillZ)*shade;
    panel(l+.022,r-.022,.181,z,spring+rise,cream);
    for(let u=spring-.08;u>z;u-=.075)panel(l+.023,r-.023,.167,u,u+.019,cast);
    B(l+.03,.154,z-.018,r-.026,.193,z+.009,pale);
  }
}
function blueBay(a,b,f,t,n){
  // On the HCD plate the central sash is just under half the width
  // of the blue face. The side windows are narrower again.
  const d=1.017,z=n?4.021:1.063,top=n?6.324:3.386;
  const path=[[a,0],[a+.987,-d],[b-.982,-d],[b,0]];
  chamber(a,b,z,top+.204,0,1.988,redOak,n?stucco:peat,indigo,pale);
  for(let i=0;i<3;i++)section(v(...path[i]),v(...path[i+1]),w=>{
    narrow(w,f,t,i===1?1.033:.729,top,z,i===1?.141:.098,n?i===1?.453:.913:0);
    if(!n){
      panel(w*.5-.214,w*.5+.216,.237,top-.504,top-.326,deep);
      panel(w*.5-.198,w*.5+.191,.233,top-.481,top-.445,cream);
    }
    B(-.016,-.072,t-.127,w+.014,.046,t-.043,n?pale:indigo);
  });
  for(const [h,down,m]of[[f,true,indigo],[z,false,oak],[top+.204,true,pale],[t,false,felt]]){
    const q=path.map(p=>v(...p,h));
    quad(...(down?q.reverse():q),m);
  }
  if(!n){
    const c=(a+b)/2;
    B(c-.951,.461,z,c+.832,1.084,z+.542,redOak);
    B(c-.972,.436,z+.524,c+.854,1.118,z+.607,cast);
    for(const [u,h,k]of [[-.641,.224,sea],[-.48,.159,tin],[-.317,.304,brass],[.112,.251,ruby],[.364,.201,milk]]){
      pole(c+u,.68,z+.609,z+.608+h,.053,k,7);
      pole(c+u,.68,z+.606+h,z+.645+h,.029,iron,5);
    }
    surround(c-.476,c+.493,z+.711,z+1.93,1.767,1.89,redOak,.051);
    panel(c-.456,c+.466,1.81,z+.726,z+1.914,screen);
  }else{
    for(const u of [a+.235,b-.526])B(u,.216,z+.06,u+.291,.317,top,pale);
    B(a+.422,.4,z+.036,a+1.914,1.083,z+.684,oak);
  }
}
function barge(l,r,z,rise,length,m,trim){
  const c=(l+r)/2,p=v(l-.087,-.171,z-.081),q=v(c,-.171,z+rise+.184),u=v(r+.086,-.171,z-.081);
  const d=Y.scale(length+.171),lower=Z.scale(-.183);
  for(const [a,b]of[[p,q],[q,u]]){
    quad(a,b,b.add(d),a.add(d),felt);
    quad(a.add(lower),b.add(lower),b,a,trim);
    quad(b.add(lower),a.add(lower),a.add(lower).add(d),b.add(lower).add(d),pale);
    rod(a,b,.04,zinc,6);rod(a.add(lower),b.add(lower),.042,trim,6);
  }
  const A=v(l,length,z),C=v(c,length,z+rise),D=v(r,length,z);
  quad(A,C,D,D,m);
}
function peak(w,h){
  const x=w*.5,half=.587,rise=3.517,base=h-.032;
  const p=v(0,0,base),q=v(w,0,base),u=v(x,0,base+rise);
  const limit=base+rise*(1-half/x),l=v(x-half,0,limit),r=v(x+half,0,limit);
  quad(p,v(l.x,0,base),l,l,ocean);
  quad(v(r.x,0,base),q,r,r,ocean);
  quad(l,r,u,u,ocean);
  section(v(l.x,0),v(r.x,0),a=>{
    const b=base+.156,t=limit-.383;
    narrow(a,base,limit,.801,t,b,.109,.927);
    chamber(a*.5-.401,a*.5+.401,b,t+.109,0,1.084,redOak,indigo,cream,pale);
  });
  barge(0,w,base,rise,5.169,ocean,pale);
  const ledge=base+2.769;
  B(x-.38,-.06,ledge,x+.38,.063,ledge+.135,cast);
  B(x-.461,-.114,ledge-.077,x+.461,.074,ledge+.017,pale);
  for(const s of [-1,1]){
    const k=x+s*(x-.434);
    for(const [width,deep,z,thick,m] of [[.34,.473,.086,.126,pale],[.285,.329,.213,.18,cast],[.226,.226,.493,.308,white]]){
      B(k-width/2,-.053,base-z,k+width/2,deep,base-z+thick,m);
    }
    rod(v(k,.612,base-.638),v(k,-.011,base-.074),.076,cast,5);
  }
}
function roofReturn(a,b,h){
  // Small transverse ridge vanishes into the deeper projecting gable.
  const ridge=v(0,2.09,h+1.036),eave=v(-.122,-.194,h-.031),behind=v(-.128,4.146,h);
  const d=X.scale(a+1.531);
  quad(eave,eave.add(d),ridge.add(d),ridge,felt);
  quad(ridge,ridge.add(d),behind.add(d),behind,felt);
  quad(eave,ridge,behind,behind,ocean);
  quad(eave.add(d),behind.add(d),ridge.add(d),ridge.add(d),ocean);
  B(0,-.232,h-.191,a+.248,.077,h-.029,indigo);
  B(-.056,-.273,h-.088,a+.343,.088,h+.008,cast);
  for(const x of [.146,a-.167]){
    B(x-.068,-.214,h-.319,x+.062,.079,h-.119,pale);
    rod(v(x,-.163,h-.214),v(x,.016,h-.428),.044,indigo,4);
  }
  // Close the soffit under the attic and the decorative supports.
  roofPanel(a-.211,b+.092,.121,-1.065,h-.037,indigo);
  for(const x of [a-.21,b+.032])B(x,-1.092,h-.086,x+.091,.016,h+.022,cast);
}
export function blueHouse(w,h){
  const a=2.426,b=w;
  pass(0,a,0,3.691,'2',ocean,indigo,3.34);
  section(v(0,0),v(a,0),l=>{
    narrow(l,3.691,h,1.047,6.104,4.069,.129,.669);
    chamber(l*.5-.524,l*.5+.524,4.069,6.246,0,1.554,oak,indigo,stucco,pale);
  });
  blueBay(a,b,.018,3.716,0);blueBay(a,b,3.716,h,1);
  section(v(a-.191,-1.018),v(b+.063,-1.018),l=>peak(l,h));
  roofReturn(a,b,h);
  // Blue door has two recessed lower panels beneath the glazed head.
  B(.541,.304,.853,1.403,.352,1.605,indigo);
  for(const x of [.616,1.019])mould(x,x+.329,.288,.341,.91,1.558,ocean);
  B(.532,.302,2.739,1.413,.354,2.838,indigo);
  B(1.739,-.091,1.654,2.118,-.012,1.874,iron);
  B(1.816,-.283,2.274,1.923,.064,3.324,gunmetal);
  for(const z of [2.333,3.121])pole(1.87,-.323,z,z+.102,.149,tin,9);
  pole(1.87,-.326,2.432,3.135,.099,pale,12);
  for(const [k,m]of[[0,ruby],[1,prussian],[2,ruby],[3,prussian]]){
    const point=j=>v(1.87+.102*Math.sin(j*.282),-.326-.102*Math.cos(j*.282),2.534+k*.151-j*.022);
    for(let j=-4;j<4;j++)rod(point(j),point(j+1),.023,m,4);
  }
  B(1.933,-2.954,.365,2.053,-1.003,.45,redOak);
  B(1.939,-2.954,1.041,2.051,-1.003,1.123,oak);
  for(let j=0;j<16;j++)B(1.956,-2.912+j*.12,.401,2.009,-2.853+j*.12,1.072,edge);
  for(const y of [-2.701,-1.347])B(1.917,y,.767,2.058,y+.071,.859,iron);
  enclosure('2',1.973,w-.169,-3.021,-.054);
}
// 4 Kensington. The left attic is blind clapboard, unlike the adjoining
// red gable. A long raised planter turns into the rail at the timber gate.
export function whiteGable(h){
  const l=-.048,r=3.287,x=(l+r)/2,rise=2.441;
  const start=v(l,0,h),end=v(r,0,h),top=v(x,0,h+rise);
  quad(start,end,top,top,milk);
  for(let z=.126;z<rise-.217;z+=.119){
    const d=(rise-z)*(x-l)/rise;
    panel(x-d,x+d,-.013,h+z,h+z+.015,cast);
  }
  barge(l,r,h,rise,4.619,milk,pale);
  for(const t of [.137,2.826]){
    B(t-.157,-.116,h-.15,t+.155,.072,h+.024,cast);
    B(t-.097,-.19,h-.23,t+.09,.069,h-.144,edge);
  }
  B(0,-.105,h-.097,4.944,.084,h+.033,cast);
  // The paired houses retain a cross-gable behind the two street peaks.
  const d=X.scale(6.618),u=v(1.553,-.046,h+.012),a=v(1.553,1.96,h+1.316),b=v(1.553,4.18,h+.014);
  quad(u,u.add(d),a.add(d),a,felt);
  quad(a,a.add(d),b.add(d),b,felt);
  rod(a,a.add(d),.078,zinc,5);
  for(let j=1;j<12;j++){
    const p=u.add(a.sub(u).scale(j/12));
    rod(p,p.add(d),.014,screen,3);
  }
  for(let i=0;i<5;i++){
    const z=h-.238-i*.133;
    panel(.052,2.782,-.011,z,z+.011,cast);
    panel(2.832,4.927,-.013,z,z+.011,cast);
  }
}
function shrub(x,y,z,r,h,m,low=false){
  // Paired sprays with pointed leaves, on individual planted stems.
  for(const [dx,dy,t]of[[.63,.12,.82],[-.57,.18,.71],[.16,-.41,1],[-.17,-.38,.68]]){
    const tip=v(x+r*dx,y+r*dy,z+h*t),root=v(x,y,z);
    rod(root,tip,.012,moss,4);
    for(const q of [.33,.543,.757,.971]){
      const p=root.add(tip.sub(root).scale(q));
      for(const s of [-1,1]){
        // Under the shop window the shoots are pruned and alternate
        // round the stem. Short blades leave a view across the sill.
        if(low){
          const turn=q*11.83+dx*2.5+dy*3.12+(s<0?Math.PI:0);
          const u=Math.cos(turn),w=Math.sin(turn),len=.062+.14*r+.019*t;
          const left=p.add(v(.49*len*u-.023*w,.49*len*w+.023*u,.031));
          const right=p.add(v(.53*len*u+.027*w,.53*len*w-.027*u,.033));
          const tip=p.add(v(len*u,len*w,.045+.019*t));
          const rib=p.add(v(.51*len*u,.51*len*w,.048));
          const back=p.add(v(.49*len*u,.49*len*w,.026));
          quad(left,p,rib,tip,m);quad(right,tip,rib,p,q>.6?kiwi:moss);
          quad(left,tip,back,p,moss);quad(right,p,back,tip,m);
          continue;
        }
        const mid=p.add(v(s*r*.254,-r*.081,h*.064));
        const a=mid.add(v(-s*r*.077,-r*.051,h*.082)),b=mid.add(v(s*r*.112,r*.047,-h*.059));
        const end=mid.add(v(s*r*.282,-r*.155,h*.114));
        // Cupped leaves. The upper and lower surfaces meet at the rim,
        // with two offset ribs rather than coincident reversed quads.
        const fold=mid.add(v(0,-.029,.014)),base=mid.add(v(0,.022,-.006));
        const light=s===1?moss:sage;
        quad(b,end,fold,p,m);quad(fold,end,a,p,light);
        quad(a,end,base,p,m);quad(base,end,b,p,light);
      }
    }
  }
}
export function courtyard(){
  // The two independent caps have a 13 mm joint. The outer one
  // clears the 2.741 m post collar even below the top course.
  for(const [a,b] of [[.075,1.337],[1.376,2.709]]){
    B(a,-2.769,.125,b,-2.066,.742,edge);
    for(let j=0;j<4;j++){
      const z=.166+j*.138;
      B(a,-2.824,z,b,-2.764,z+.128,silver);
    }
    B(a-.012,-2.836,.714,b+.014,-2.023,.775,cast);
    B(a+.036,-2.799,.773,b-.032,-2.081,.786,peat);
    roofPanel(a+.044,b-.042,-2.782,-2.087,.788,soil);
  }
  for(const [x,y,h,r,m]of[[.453,-2.434,.633,.352,sage],[1.102,-2.326,.373,.312,moss],
    [1.954,-2.427,.458,.414,kiwi],[2.398,-2.317,.494,.193,sage]])shrub(x,y,.786,r,h,m,true);
  for(const [x,y,z]of[[.626,-1.492,.14],[1.922,-1.384,.14],[2.427,-.694,.14]]){
    pole(x,y,z,z+.373,.22,redOak,8);shrub(x,y,z+.351,x<1?.305:x>2?.23:.361,x>2?.618:x>1?.457:.692,x<1?sage:moss,true);
  }
  // Gate uprights are outside the step cheeks and the two clear door
  // widths. A lintel and pitched reach frame the passage overhead.
  for(const x of [2.813,4.615]){
    for(const y of [-2.821,-1.601]){
      // Preserve each foot and cap, including the boundary box. Rebate
      // the tall centre of the post away from the sightline to the door.
      const hand=x<3?-1:1;
      B(x-.068,y-.063,.122,x+.074,y+.077,.398,edge);
      B(x-.049+hand*.019,y-.047,.366,x+.051+hand*.019,y+.059,2.457,edge);
      B(x-.072,y-.073,.364,x+.078,y+.079,.436,silver);
      B(x-.09,y-.098,2.237,x+.099,y+.091,2.581,silver);
      B(x-.058,y-.084,2.201,x+.065,y+.074,2.263,iron);
    }
    B(x-.079,-3.117,2.483,x+.081,-1.327,2.622,edge);
  }
  for(const y of [-2.882,-2.338,-1.539])B(2.63,y-.074,2.61,4.767,y+.081,2.731,silver);
  for(const x of [2.671,3.241,3.92,4.616])B(x,-3.033,2.711,x+.115,-1.339,2.822,edge);
  for(let j=0;j<16;j++){
    const y=-3.097+j*.181;
    B(4.674,y,.148,4.753,y+.158,1.283,silver);
  }
  for(const z of [.247,1.249])B(4.625,-3.126,z,4.79,-.267,z+.091,edge);
  enclosure('4',.068,2.887,-2.874,-.201);
  enclosure('4',4.581,4.782,-3.108,-.033);
  for(const [x,t,m]of[[.533,1.021,sage],[1.387,1.19,moss],[3.91,.81,sage],[4.49,.921,kiwi]]){
    pole(x,-1.052,3.447,3.773,.166,redOak,8);
    shrub(x,-1.063,3.771,.269,t,m);
  }
  for(const y of [-.823,-.263]){
    B(.204,y-.096,3.484,.536,y+.092,3.891,redOak);
    B(.219,y-.122,3.859,.559,y+.11,3.928,edge);
  }
  // Keep the Hi roundel in front of a fabric edge, but draw both
  // halves of the blind clear of the planted counter and recess.
  B(.196,.463,2.838,2.661,.591,2.934,oak);
  for(const [a,s,n]of [[.239,1,5],[2.587,-1,3]]){
    for(let i=0;i<n;i++){
      const q=a+s*.083*i,y=.443+(i%2)*.051;
      pole(q,.521,2.731,2.868,.017,brass,5);
      B(q-.048,y,.696+i*.008,q+.049,y+.081,2.769,i%2?milk:cream);
    }
  }
  // Work counter on turned legs in front of an open, staggered cabinet.
  // The crockery and lighting are inferred. Leave both gate posts in place.
  for(const x of [.698,2.104])for(const y of [1.038,1.566])
    pole(x,y,.618,1.034,.044,redOak,7);
  B(.591,.975,.979,2.256,1.653,1.064,oak);
  B(.572,.932,1.058,2.274,1.667,1.106,cream);
  const bowls=(x,y,z,r,m,n)=>{
    for(let k=0;k<n;k++){
      const h=z+k*.046;
      rod(v(x,y,h),v(x,y,h+.113),r*.52,m,10,r);
      pole(x,y,h+.111,h+.124,r*1.035,cream,10);
    }
    pole(x,y,z+.124+(n-1)*.046,z+.128+(n-1)*.046,r*.87,edge,10);
  };
  bowls(.924,1.292,1.106,.177,prussian,3);
  bowls(1.359,1.362,1.106,.143,blush,1);
  pole(1.847,1.258,1.106,1.152,.203,brass,9);
  rod(v(1.847,1.258,1.151),v(1.847,1.258,1.389),.112,sea,9,.149);
  rod(v(1.847,1.258,1.387),v(1.847,1.258,1.527),.149,sea,9,.058);
  pole(1.847,1.258,1.524,1.619,.061,brass,9);
  for(const x of [.417,1.257,2.394])B(x,2.281,.619,x+.063,2.593,2.476,redOak);
  for(const [l,r,h] of [[.382,2.48,.947],[.384,1.317,1.476],[1.305,2.471,1.819],[.382,2.478,2.391]]){
    B(l,2.068,h-.055,r,2.612,h,oak);
    B(l+.047,2.119,h-.079,r-.046,2.206,h-.051,daylight);
  }
  bowls(.813,2.292,.947,.196,sea,3);
  bowls(2.069,2.313,1.819,.158,saffron,4);
  bowls(1.615,2.274,1.819,.136,indigo,2);
  for(const [u,z,h,m]of [[.66,1.476,.42,wheat],[.978,1.476,.622,deep],
    [1.589,.947,.547,cream],[1.908,.947,.404,blush],[2.189,.947,.267,kiwi]]){
    pole(u,2.324,z,z+h*.66,.101,m,8);
    rod(v(u,2.324,z+h*.66-.0015),v(u,2.324,z+h*.83+.0015),.1,m,8,.045);
    pole(u,2.324,z+h*.83,z+h,.046,m,8);
    pole(u,2.324,z+h-.003,z+h+.023,.053,brass,8);
  }
  for(const [x,h] of [[1.213,2.498],[1.961,2.227]]){
    pole(x,1.571,h+.149,3.193,.016,black,6);
    rod(v(x,1.571,h),v(x,1.571,h+.153),.164,brass,9,.047);
    pole(x,1.571,h-.025,h+.005,.133,daylight,9);
  }
  B(.116,-.112,2.927,2.806,.018,3.137,edge);
  B(.108,-.085,.433,2.762,.114,.537,white);
}
// The basement openings are separate, recessed rooms, not a dark
// pattern painted over a continuous kick plate.
function basement(a,b,s,frame,depth){
  const z=.225,t=s-.144,x=(a+b)/2;
  chamber(a,b,z,t,-.023,depth,slate,black,gunmetal,cast);
  panel(a,b,.16,z,t,windowGlass);
  surround(a+.031,b-.031,z+.038,t-.041,-.048,.181,frame,.041);
  B(x-.033,-.038,z,x+.039,.211,t,frame);
  B(a,-.068,.115,b,.171,z,slate);
  B(a,-.083,t,b,.174,s,frame);
  for(const u of [a+.113,x+.115]){
    B(u,.559,z+.032,u+(b-a)*.5-.169,.577,t-.043,screen);
    B(u,.552,z+.077,u+(b-a)*.5-.179,.572,z+.093,zinc);
  }
}
function shopGlass(l,r,z,h,trim,side,inside,n){
  const a=l+.137,b=r-.141;
  for(const [p,q] of [[l,a],[b,r]])B(p,-.032,.074,q,.152,h,side);
  chamber(a,b,z,h,-.014,2.827,oak,inside,inside,milk);
  panel(a,b,.117,z,h,glass);
  surround(a+.046,b-.041,z+.037,h-.034,-.039,.162,trim,.046);
  for(let j=1;j<n;j++){
    const x=a+(b-a)*j/n;
    B(x-.029,-.013,z,x+.031,.164,h,trim);
  }
  B(l-.013,-.156,z-.091,r+.013,.178,z+.023,trim);
  B(a+.119,.779,h-.057,b-.124,.855,h-.006,daylight);
}
// A narrow timber board carries the metal sign. The upper structure
// still has its original red jack arches and endpoint stone voussoirs.
export function tibetFascia(l,r,x){
  for(let p=l+.069;p<r-.08;p+=.143){
    B(p,-.109,3.108,Math.min(r,p+.127),-.087,3.931,p<l+.763?wheat:saffron);
  }
  B(l,-.176,3.899,r,.109,4.024,edge);
  B(l-.019,-.218,3.986,r+.012,.014,4.116,iron);
  B(l-.024,-.228,4.101,r+.014,.029,4.151,cast);
  pole(x,-.197,3.655,3.774,.052,milk,7);
  rod(v(x,-.207,3.692),v(x,-.21,3.817),.106,milk,7,.022);
  roundel(x,-.226,3.814,.043,cream,8);
  for(const p of [l+.238,r-.246]){
    B(p-.064,-.17,2.394,p+.062,.011,2.679,iron);
    B(p-.036,-.181,2.438,p+.038,-.132,2.558,daylight);
    B(p-.091,-.184,2.622,p+.103,-.028,2.698,cast);
  }
  for(const c of [5.991,7.877,9.064]){
    const top=6.352,edgeL=c-.419;
    for(let j=0;j<7;j++){
      const point=(u,h)=>v(c+(u/7-.5)*(.902+h*.426),-.086,top+h+.065*(1-(u/3.5-1)**2));
      quad(point(j+.034,0),point(j+.966,0),point(j+.966,.176),point(j+.034,.176),
        j===0||j===6?cream:j===3?cast:blush);
    }
    for(const p of [edgeL-.048,c+.407])mould(p,p+.055,-.084,.047,4.115,top,pale);
  }
}
export function tibetUpper(l,r,h,red){
  for(const [a,b,x]of [[l,6.923,5.991],[6.923,8.458,7.877],[8.458,r,9.064]]){
    const u=x-.419,q=x+.419,z=x<6.1?4.046:4.014,t=6.352;
    panel(a,u,0,3.603,h,red);panel(q,b,0,3.603,h,red);
    panel(u,q,0,3.603,z,red);panel(u,q,0,t,h,red);
    chamber(u,q,z,t,-.002,1.256,oak,screen,cream,pale);
    panel(u,q,.124,z,t,windowGlass);
    surround(u+.026,q-.026,z+.044,t-.024,.039,.15,milk,.043);
    B(u,.034,z+1.052,q,.145,z+1.096,milk);
    if(x===7.877)panel(u+.081,q-.074,.243,z+.037,t,cream);
    else for(const p of [u+.081,q-.21])B(p,.337,z+.049,p+.123,.387,t,pale);
    sill(u,q,z,milk);
  }
}
function bottle(x,y,z,r,h,m){
  rod(v(x,y,z),v(x,y,z+h*.62),r*.751,m,7,r);
  rod(v(x,y,z+h*.61),v(x,y,z+h*.81),r,m,7,r*.39);
  pole(x,y,z+h*.794,z+h,.401*r,brass,6);
}
function weave(l,r,y,b,t,m,accent){
  B(l,y,b,r,y+.048,t,m);
  for(const z of [b+.088,b+.128,t-.154,t-.104])panel(l,r,y-.007,z,z+.024,accent);
  const d=(r-l)*.5;
  for(let i=0;i<4;i++){
    const x=l+d*(i+.5)*.5,k=(b+t)*.5,p=s=>v(x+d*s,y-.014,k);
    quad(p(-.247),v(x,y-.014,k-.114),p(.247),v(x,y-.014,k+.114),accent);
  }
  for(let x=l+.028;x<r-.017;x+=.052)panel(x,x+.021,y,b-.044,b+.031,cream);
}
export function villageWindow(w,clad){
  const l=6.83,r=w,s=.986;
  shopGlass(l,r,s,3.162,redOak,clad,peat,2);
  basement(l+.619,r-.406,s,iron,1.337);
  for(const [a,b] of [[l,l+.619],[r-.406,r]]){
    B(a,-.043,.079,b,.127,s,blush);
    for(let z=.223;z<s-.048;z+=.107)panel(a,b,-.049,z,z+.014,cast);
  }
  B(l+.116,-.015,2.779,r-.033,.123,2.836,redOak);
  // Full window: hanging bags and woven pieces over open shelves of
  // vessels, folded fabric, small boxes, beads and stacked singing bowls.
  for(const y of [.597,1.667])rod(v(l+.107,y,2.723),v(r-.119,y,2.723),.019,brass,6);
  for(const p of [7.167,7.826,8.419,9.204,9.742])B(p-.019,1.591,s,p+.017,1.759,2.731,redOak);
  for(const [x,b,t,m,d]of[[7.133,1.897,2.562,prussian,.248],[7.737,2.124,2.503,deep,.301],
    [8.798,1.975,2.643,grape,.326],[9.47,1.836,2.514,sea,.218]]){
    weave(x-d,x+d,1.634,b,t,m,brass);
    for(const j of [-1,1])rod(v(x+d*j*.661,1.657,t),v(x+d*j*.661,1.657,2.711),.009,bronze,4);
  }
  const c=8.708;
  for(const j of [-1,1])rod(v(c,.59,2.716),v(c+j*.171,.59,2.327),.013,oak,4);
  weave(c-.226,c+.213,.536,1.934,2.323,sea,lemon);
  for(const x of [7.489,9.233,9.426]){
    const t=x<8?1.864:2.151;
    pole(x,.497,t,2.716,.008,brass,4);
    for(let z=t;z<2.604;z+=.069)pole(x,.498,z,z+.046,.023,x===9.233?ruby:brass,6);
    roundel(x,.469,t-.04,.07,x<8?bronze:sea,10);
  }
  for(const [x,end,t,y]of[[7.097,7.938,1.336,1.042],[8.191,9.752,1.482,.877],[7.877,9.836,1.787,1.471]]){
    B(x,y-.154,t-.038,end,y+.291,t,oak);
    for(const p of [x+.033,end-.037])B(p-.026,y-.148,s,p+.024,y-.097,t,brass);
  }
  for(const [x,y,z,r,h,m]of[[7.201,.505,s,.097,.329,lemon],[7.534,.613,s,.114,.251,sea],
    [7.341,1.087,1.336,.087,.316,brass],[7.691,1.084,1.336,.107,.377,ruby],[8.324,1.492,1.787,.066,.188,grape],
    [8.366,.866,1.482,.076,.181,sea],[8.556,.89,1.482,.083,.305,bronze],[8.796,.797,1.482,.071,.191,pale],
    [9.213,.536,s,.133,.432,brass],[9.676,.637,s,.143,.31,prussian],[9.487,1.466,1.787,.071,.243,sage]])
    bottle(x,y,z,r,h,m);
  for(const [x,y,z,r,count]of[[7.832,.436,s,.167,3],[9.208,.776,1.482,.135,2],[8.492,.426,s,.182,4]]){
    for(let k=0;k<count;k++){
      const low=z+k*.064;
      rod(v(x,y,low),v(x,y,low+.069),r*.697,brass,9,r);
      pole(x,y,low+.064,low+.071,r*.828,deep,9);
    }
  }
  for(const [x,y,z,m]of[[7.182,1.037,1.336,saffron],[9.574,.861,1.482,redOak]]){
    B(x-.133,y-.115,z,x+.138,y+.114,z+.137,m);
    B(x-.154,y-.129,z+.13,x+.147,y+.126,z+.169,brass);
    panel(x-.028,x+.034,y-.122,z+.077,z+.142,black);
  }
  for(const [i,m]of [sea,deep,grape,orange,prussian,wheat].entries()){
    const z=s+i*.057;
    B(8.859,.947,z,9.252,1.332,z+.054,m);
    panel(8.939,8.994,.941,z,z+.054,cream);
  }
}
function coat(x,y,top,l,r,h,m){
  const a=x-l,b=x+r;
  for(const s of [-1,1]){
    const p=v(x+s*.051,y,top+.023),q=v(x+s*.277,y,top-.114);
    rod(p,q,.012,brass,5);
    rod(v(x+s*.186,y,top-.105),v(x+s*.282,y-.084,top-h*.582),.084,m,7,.066);
  }
  pole(x,y,top+.009,2.921,.009,zinc,5);
  B(a,y-.073,top-h,b,y+.104,top-.059,m);
  B(a+.041,y-.113,top-h+.052,a+.144,y-.067,top-h+.169,milk);
  panel(x-.014,x+.019,y-.081,top-h+.085,top-.183,redOak);
  for(let z=top-.266;z>top-h+.121;z-=.182)roundel(x-.021,y-.097,z,.017,brass,6);
}
export function catwalkWindow(w){
  const l=1.799,r=w;
  shopGlass(l,r,1.334,3.314,milk,iron,peat,2);
  basement(l+.064,w-.095,1.334,iron,1.887);
  for(const [a,b]of[[l+.036,l+.677],[l+.692,l+1.274],[l+2.516,r-.08]]){
    for(const [x,u]of[[a,b],[b,a]])rod(v(x,-.131,.318),v(u,-.131,1.163),.021,iron,5);
    for(const x of [a,b])B(x-.022,-.173,.187,x+.021,-.105,1.237,iron);
  }
  // The mesh guards stand in front of the window. There are two
  // separate panes; handles and display rails sit behind this plane.
  for(let k=1;k<9;k++){
    const x=l+.102+(w-l-.223)*k/9;
    B(x-.014,-.095,1.325,x+.014,-.063,3.312,milk);
  }
  for(let z=1.577;z<3.283;z+=.303)B(l+.094,-.107,z,w-.103,-.063,z+.025,milk);
  rod(v(1.986,.736,2.92),v(w-.187,.736,2.92),.027,tin,7);
  rod(v(2.106,1.637,2.693),v(w-.223,1.637,2.693),.019,iron,5);
  coat(2.284,.736,2.746,.174,.204,1.041,ruby);
  coat(2.711,.736,2.634,.161,.193,.896,lemon);
  coat(3.295,1.651,2.576,.217,.191,1.166,kiwi);
  coat(3.856,.736,2.817,.193,.224,.944,prussian);
  coat(4.363,.736,2.755,.163,.176,1.153,sea);
  coat(4.789,.736,2.576,.149,.174,.884,grape);
  for(const [x,m]of[[2.421,oak],[4.263,redOak]]){
    B(x-.302,.412,1.337,x+.291,.719,1.536,m);
    for(const t of [-.185,.183])B(x+t-.024,.403,1.339,x+t+.027,.728,1.546,brass);
    rod(v(x-.09,.431,1.541),v(x+.084,.431,1.541),.022,iron,5);
  }
}
