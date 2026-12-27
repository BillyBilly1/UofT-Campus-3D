import {bordenSide} from './seekers.js';
// Local x runs west on Bloor and south on Borden. See docs/bloor-simit.md
// for evidence dates and the separation of the two entrances at 509.
import {B,v,X,Y,Z,place,panel,quad,tri,rod,glazing,lead,zinc,ash} from '../bloor/detail.js';
import {colour,frame,bar,disc,loop,metal,ebony,bone,walnut,glass,luminous,jade} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {schedule} from './shop-plans.js';
import {shell,counter,lamp,register} from './shop-room.js';
import {dining} from './shop-dining.js';
import {cafe} from './counter.js';
import {retail} from './shop-displays.js';
import {cafeWindow,service} from './returns.js';
const slate=colour(0x393b42,.0215),dark=colour(0x202126,.438),seams=colour(0x53555a),
  tan=colour(0x82624d,.0215),grout=colour(0xa38a72),limestone=colour(0xcbbaa3,.0212),
  terracotta=colour(0xbe7152,.0215),ivory=colour(0xe8d8ae,.0215),buff=colour(0xc6b68f),
  lining=colour(0x8e8d83,.0218),shade=colour(0x637678,.0218),tile=colour(0x44474f,.0214),
  brassPaint=colour(0xf0cea1,1.34),blue=colour(0x536c79,.47),glassDoor=glazing(-6);
function brick(a,b,z,h,m){
  if(b-a<.001||h-z<.001)return;
  B(a,0,z,b,.219,h,m);
  const joint=m===slate?seams:m===ivory?buff:grout;
  for(let j=Math.ceil(z/.082);j*.082+.007<h;j++){
    const u=j*.082;
    panel(a,b,-.002,u,u+.005,joint);
    for(let i=Math.ceil(a/.216+(j%2)*.5);;i++){
      const x=i*.216-(j%2)*.108;
      if(x+.008>=b)break;
      panel(x,x+.006,-.003,u+.005,Math.min(h,u+.082),joint);
      if(x+.215<b&&u+.082<h&&(i*13+j*7)%31===5)panel(x+.008,x+.213,-.004,u+.006,u+.081,joint);
    }
  }
}
function windows(w,z,h,s,t,bays,m){
  brick(0,w,z,s,m);brick(0,w,t,h,m);
  let last=0;
  for(const [i,[x,width,n,drop]]of bays.entries()){
    const a=x-width/2,b=x+width/2;
    brick(last,a,s,t,m);last=b;
    B(a-.041,-.082,s-.059,b+.041,.242,s+.018,dark);
    B(a-.042,-.029,t,b+.042,.234,t+.052,metal);
    frame(a,b,.079,s,t,.053,dark,.11);
    for(let j=0;j<n;j++){
      const l=a+.044+j*(width-.088)/n,r=l+(width-.088)/n;
      panel(l,r,.146,s+.029,t-.031,glass);
      if(j)B(l-.037,.067,s+.028,l+.037,.184,t-.027,ebony);
      if(m!==tan){
        const u=m===slate?s+1.13:t-.717;
        B(l,.096,u,r,.174,u+.046,dark);
        if(m===slate&&n===1)B(x-.024,.097,s+.035,x+.024,.18,u,dark);
      }
      if(drop){
        B(l,.277,t-drop,r,.317,t,i%2?shade:lining);
        B(l,.257,t-drop-.03,r,.338,t-drop+.005,zinc);
        for(let k=1;k*.057<drop;k++)panel(l,r,.272,t-.057*k,t-.057*k+.005,dark);
      }
    }
  }
  brick(last,w,s,t,m);
  B(.041,.225,z-.054,w-.024,4.37,z+.016,walnut);
  B(.014,4.317,z,w-.025,4.46,h-.118,metal);
  for(const u of [.053,w-.17])B(u,.219,z,u+.108,4.36,h-.128,lining);
  B(.02,.226,h-.274,w-.014,4.391,h-.191,lining);
  if(m===tan){
    for(const x of [6.07,10.19]){
      B(x-1.28,1.34,z+.722,x+1.28,2.618,z+.846,walnut);
      B(x-1.207,1.416,z+.847,x+1.207,2.541,z+.858,jade);
      for(const a of [-1.16,1.16])for(const y of [1.47,2.53])bar(x+a,y,z,.73,.085,walnut);
      for(let j=0;j<3;j++)lamp(x-.794+j*.794,1.917,h-.274,h-z-2.485,'bell',jade);
    }
  }else{
    for(const [x] of bays){
      B(x-.481,1.004,z+.798,x+.482,1.661,z+.86,walnut);
      for(const u of [x-.43,x+.385])B(u,1.034,z,u+.045,1.609,z+.807,metal);
      B(x-.262,1.382,z+.934,x+.244,1.447,z+1.295,dark);
      B(x-.044,1.396,z+.856,x+.01,1.428,z+.987,zinc);
    }
  }
}
// The two low flues frame the hood. The tallest stack is set back behind
// the west rake. The hidden roof terminates before the surveyed flat deck.
function hood(w,h){
  const x=w/2,s=h+1.408,t=h+3.827,a=x-1.671,b=x+1.671;
  const left=v(a,.553,s),right=v(b,.553,s),peak=v(x,.553,t),depth=Y.scale(4.144);
  for(const [y,u,d] of [[-.201,h,1],[6.72,h,-1]]){
    const p=v(0,y,u),q=v(w,y,u),r=v(w,3.25,s),o=v(0,3.25,s);
    if(d>0)quad(p,q,r,o,tile);else quad(q,p,o,r,tile);
    for(let j=1;j<22;j++){
      const v0=j/22,v1=v0+.004;
      const at=f=>p.add(o.sub(p).scale(f)).add(Z.scale(.009));
      quad(at(v0),at(v0).add(X.scale(w)),at(v1).add(X.scale(w)),at(v1),seams);
    }
  }
  tri(v(0,-.2,h),v(0,3.25,s),v(0,6.72,h),slate);
  tri(v(w,6.72,h),v(w,3.25,s),v(w,-.2,h),slate);
  for(const [l,r]of [[a,x-1.298],[x+1.298,b]])B(l,.566,h,r,4.685,s,slate);
  B(a,.556,s-.084,b,4.684,s,slate);
  B(a,4.527,h,b,4.683,s,dark);
  tri(left,right,peak,slate);tri(right.add(depth),left.add(depth),peak.add(depth),slate);
  for(const [p,q]of [[left,peak],[peak,right]]){
    quad(p,q,q.add(depth),p.add(depth),tile);
    for(const y of [-.064,.054])rod(p.add(Y.scale(y)),q.add(Y.scale(y)),y<0?.115:.154,dark,4);
  }
  B(a-.032,.439,s-.064,b+.032,.623,s+.054,dark);
  // Project the lower edges of the narrow grey boards. The black
  // outer rake sits in front of a second, lighter recessed trim.
  const board=colour(0x797e88,.0218),lip=colour(0x494c53,.0218);
  for(let j=0;j<18;j++){
    const u=j/18,v0=(j+1)/18;
    const l=a+1.671*u,r=b-1.671*u,z=s+u*(t-s),z1=s+v0*(t-s);
    quad(v(l,.512,z),v(r,.512,z),v(b-1.671*v0,.536,z1),v(a+1.671*v0,.536,z1),board);
    if(j)panel(l,r,.511,z,z+.012,lip);
  }
  for(const [p,q]of [[v(a+.152,.426,s+.016),v(x,.426,t-.205)],[v(x,.426,t-.205),v(b-.152,.426,s+.016)]])
    rod(p,q,.047,lip,4);
  frame(x-1.308,x+1.308,.501,h+.065,s-.041,.08,dark);
  panel(x-1.261,x+1.261,.543,h+.105,s-.09,glass);
  for(const u of [x-.867,x,x+.867]){
    const bottom=h+(u===x?.688:.334);
    B(u-.427,.716,bottom,u+.427,.737,s-.065,shade);
    for(let j=1;bottom+j*.052<s-.065;j++)panel(u-.416,u+.416,.709,bottom+j*.052,bottom+j*.052+.006,seams);
  }
  for(const u of [x-.436,x+.436])B(u-.041,.49,h+.073,u+.041,.562,s,dark);
  for(const [u,y,z,m]of [[.83,3.16,h+2.19,slate],[w-.97,3.175,h+2.223,slate],[w-.369,5.07,h+2.76,tan]]){
    B(u-.21,y-.269,h,u+.21,y+.269,z,m);
    for(let j=1;h+.086*j<z;j++){
      const l=h+.086*j;
      panel(u-.21,u+.21,y-.272,l,l+.007,m===tan?grout:seams);
      panel(u-.102+.199*(j%2),u-.094+.199*(j%2),y-.273,l-.081,l,m===tan?grout:seams);
    }
    B(u-.237,y-.295,z-.082,u+.237,y+.295,z+.022,metal);
    if(m===slate)bar(u,y,z,.204,.097,lead,9);
  }
  B(0,-.193,h-.194,w,.221,h+.028,dark);
  B(0,-.324,h-.054,w,.21,h+.071,metal);
}
function bakery(w,z,unit){
  const p=schedule(0,w,unit,501,z);
  Object.assign(p,{sign:dark,sash:dark,windows:[[2.19,5.572],[5.623,6.472]],d:1.132});
  shell(p);dining(p);
  for(const [a,b]of [[0,.509],[2.142,2.229],[5.568,6.473],[7.513,w]]){
    B(a,-.062,.147,b,.226,z,dark);
    for(let j=1;j<=7;j++)panel(a,b,-.065,j*.485,j*.485+.01,seams);
  }
  B(0,-.023,2.853,w,.244,z,dark);
  B(.482,-.155,2.866,5.62,.183,z-.019,ebony);
  type('Ahmetzade',3.11,-.186,3.573,4.572,.671,brassPaint,4,.039,metal,0,.017);
  B(2.193,.013,.154,5.621,.245,.301,metal);
  frame(2.182,5.617,.027,.295,2.872,.064,ebony);
  panel(2.238,5.587,.079,.338,2.839,glassDoor);
  B(3.831,.028,.32,3.875,.112,2.845,dark);
  for(const [x,d]of [[1.329,1.132],[6.993,.153]]){
    const l=x-.52,r=x+.52;
    frame(l,r,d-.061,.161,2.853,.072,dark);
    panel(l+.032,r-.033,d,.188,2.812,glassDoor);
    B(l,d-.063,2.326,r,d+.044,2.398,metal);
    B(l,d-.068,.175,r,d+.024,.314,metal);
    bar(r-.177,d-.123,.893,.488,.016,zinc,8);
    for(const u of [.931,1.347])rod(v(r-.177,d-.123,u),v(r-.177,d-.024,u),.013,zinc,6);
  }
  for(const [a,b]of [[.497,.809],[1.849,2.165]])B(a,.019,.162,b,1.176,2.856,dark);
  B(.489,.013,2.834,2.166,1.183,2.918,ebony);
  B(.536,-.049,.121,2.116,1.16,.188,ash);
  for(const x of [6.468,7.512])B(x,.144,.164,x+.049,2.164,2.832,metal);
  B(6.452,2.149,.169,7.574,2.236,2.851,lining);
  for(let j=0;j<6;j++)B(6.518,.55+j*.261,.181,7.51,.811+j*.261,.313+j*.152,ash);
  const hot=colour(0xeb4240,1.52);
  loop(3.419,.062,.718,.271,.017,hot,26,.577);
  type('OPEN',3.418,.051,.718,.404,.109,hot,4,.012);
  for(const [a,b]of [[.203,.397],[2.113,2.322]]){
    B(a,-.098,1.074,b,-.063,1.358,bone);
    for(let k=0;k<5;k++)panel(a+.024,b-.023,-.102,1.127+.039*k,1.133+.039*k,k===4?jade:lead);
  }
  B(7.638,-.146,.943,7.982,.114,1.096,ebony);
  B(7.624,-.166,1.082,7.993,.016,1.119,metal);
  for(const a of [7.688,7.943])bar(a,-.121,.176,.482,.032,lead);
  rod(v(7.688,-.121,.632),v(7.944,-.121,.632),.044,lead,7);
  disc(7.842,-.189,.606,.056,metal,12);
  type('501',1.33,1.046,2.585,.411,.17,bone);
}
const enamel=colour(0xcfccd0,.357),cherry=colour(0xbd2826,.44),yellow=colour(0xffd354,1.38);
function octagon(x,z,m){
  const at=(r,i,y)=>v(x+r*Math.cos((i+.5)*Math.PI/4),y,z+r*Math.sin((i+.5)*Math.PI/4));
  for(let i=0;i<8;i++){
    quad(at(.551,i,-.115),at(.551,i+1,-.115),at(.469,i+1,-.115),at(.469,i,-.115),limestone);
    quad(at(.551,i,-.115),at(.551,i,-.006),at(.551,i+1,-.006),at(.551,i+1,-.115),buff);
    quad(at(.47,i,-.113),at(.47,i+1,-.113),at(.47,i+1,-.012),at(.47,i,-.012),zinc);
    tri(v(x,-.016,z),at(.481,i,-.016),at(.481,i+1,-.016),m);
  }
}
function bulk(w,z,h,unit){
  // East silver doors are visible in the Simit-Chi photograph. The west
  // jamb and span of the old billboard use the 2008 view as a constraint.
  const centre=unit.door*w,start=centre-2.063,end=centre+2.063,upperDoor=w-1.011;
  const p=schedule(0,w-1.684,unit,503,z);
  Object.assign(p,{sign:cherry,sash:metal,frame:'alloy',axis:centre,d:.124,windows:[[end+.334,upperDoor-1.01]]});
  shell(p);retail(p);
  for(const [a,b]of [[0,start],[end,end+.331],[upperDoor-1.006,upperDoor-.566],[upperDoor+.566,w]]){
    B(a,-.032,.135,b,.253,3.127,enamel);
    for(let j=1;j<5;j++)panel(a,b,-.035,.11+j*.631,.12+j*.631,lead);
  }
  for(let j=0;j<4;j++){
    const a=start+1.0315*j,b=a+1.0315,d=j===1||j===2?.072:.174;
    frame(a,b,d-.069,.179,2.569,.059,enamel);
    B(a,d-.062,1.229,b,d+.041,1.307,enamel);
    panel(a+.041,b-.04,d,.214,2.532,glassDoor);
    const x=a+.514;
    if(j){
      panel(x-.129,x+.129,d-.017,1.432,1.801,bone);
      for(let i=0;i<6;i++)panel(x-.098,x+.093-.026*(i%2),d-.02,1.494+.047*i,1.504+.047*i,i===5?cherry:lead);
    }
    disc(x,d-.016,2.022,.082,jade,12);
    tri(v(x-.062,d-.024,2.013),v(x+.063,d-.024,2.013),v(x,d-.024,2.077),bone);
  }
  B(start,-.041,2.518,end,.241,2.649,enamel);
  B(centre-.133,-.122,2.534,centre+.133,.016,2.627,metal);
  frame(start,end,.026,2.649,3.051,.058,zinc);
  panel(start+.042,end-.041,.088,2.671,3.022,glass);
  B(end,.02,.146,upperDoor-.893,.243,.441,metal);
  for(let j=0;j<5;j++){
    const dx=(upperDoor-end-1.323)/5;
    const a=end+.326+dx*j,b=a+dx;
    frame(a,b,.018,.422,3.058,.053,zinc);
    panel(a+.026,b-.022,.078,.456,3.032,glass);
    B(a,.013,2.537,b,.131,2.581,metal);
  }
  // 507 access is separate from the sliding doors.
  frame(upperDoor-.567,upperDoor+.567,.257,.149,3.074,.08,ebony);
  panel(upperDoor-.526,upperDoor+.529,.324,.193,3.004,glassDoor);
  B(upperDoor-.523,.246,2.408,upperDoor+.527,.342,2.468,dark);
  for(const x of [upperDoor-.611,upperDoor+.56])B(x,.151,.147,x+.053,3.659,3.047,metal);
  for(let j=0;j<11;j++)B(upperDoor-.563,.494+.28*j,.139,upperDoor+.558,.774+.28*j,.186+.176*j,ash);
  B(upperDoor-.609,3.569,.149,upperDoor+.581,3.661,3.092,lining);
  B(0,-.046,3.036,w,.314,z,enamel);
  for(let k=1;k<9;k++)panel(w*k/9,w*k/9+.014,-.048,3.039,z,zinc);
  B(5.613,-.162,3.043,13.174,.071,z-.005,cherry);
  type('Bulk Barn',9.396,-.195,3.458,6.419,.595,yellow,0,.054);
  type('507',upperDoor,-.079,3.477,.557,.234,metal);
  windows(w,z,h,4.116,5.574,[[8.964,5.884,5,0]],tan);
  for(const [u,m]of [[1.326,terracotta],[2.903,dark],[w-1.301,lining]])octagon(u,4.928,m);
  B(5.236,-.217,6.136,12.835,.083,7.155,ebony);
  frame(5.219,12.853,-.253,6.118,7.174,.045,limestone);
  type('ANNEX BILLIARDS',9.029,-.272,6.641,6.899,.419,bone,1,.043);
  for(let j=0;j<5;j++)B(5.429+j*1.793,-.079,7.142,5.487+j*1.793,.027,h-.063,metal);
  B(0,-.066,h-.061,w,.279,h+.059,lead);
}
export function simit(no,w,z,h,unit){
  if(no===503)return bulk(w,z,h,unit);
  bakery(w,z+.423,unit);
  windows(w,z+.423,h,4.516,6.531,[[1.401,.994,1,.439],[4.098,1.994,2,.248],[6.848,1.041,1,.734]],slate);
  for(const [x,d]of [[1.401,1.244],[4.098,2.284],[6.848,1.296]])
    B(x-d/2,-.119,4.395,x+d/2,.246,4.507,slate);
  type('501',w-.261,-.047,4.417,.292,.116,zinc);
  hood(w,h);
}
function folding(a,b,n){
  frame(a,b,.035,.168,2.976,.079,dark,.148);
  panel(a+.039,b-.043,.139,.206,2.936,glass);
  for(let j=1;j<n;j++){
    const x=a+j*(b-a)/n;
    B(x-.023,.063,.229,x+.023,.177,2.946,metal);
  }
  for(let k=1;k<5;k++){
    const h=.194+k*.545;
    B(a+.054,.051,h-.026,b-.046,.174,h+.026,ebony);
    for(const u of [a+.164,b-.164])B(u-.049,.036,h-.063,u+.046,.055,h+.063,zinc);
  }
  for(const x of [a+.059,b-.068])B(x,.233,2.934,x+.03,3.031,2.978,lead);
}
function blade(x){
  B(x-.047,-1.52,5.436,x+.047,.08,5.511,dark);
  rod(v(x,-1.458,5.472),v(x,-.023,5.937),.023,metal,7);
  for(const y of [-1.222,-.589])bar(x,y,5.061,.418,.014,metal);
  for(const s of [-1,1])place(v(x,-.898,4.637),Y.scale(s),()=>{
    disc(0,-.046,0,.689,dark,34,.894);
    disc(0,-.051,0,.621,blue,34,.839);
    disc(0,-.055,0,.573,walnut,29,.806);
    disc(0,-.062,0,.517,cherry,31,.819);
    B(-.797,-.065,-.104,.797,-.012,.109,dark);
    type('WILDHEARTS',0,-.074,.009,1.502,.174,bone,0,.009);
    type('CAFE',0,-.081,-.263,.441,.109,bone,0,.012);
  });
}
export function wildhearts(d,h,m){
  const start=17.951,width=d-start;
  // Leave the restaurant return and service bay beside it in place.
  cafeWindow(.056,8.37,colour(0x263042),'MEZCALERO');
  service(8.37,start,m,true,'509');
  bordenSide(start,h);
  B(.03,-.128,3.776,start,.081,3.878,lead);
  bar(1.07,-.138,.231,h-.231,.047,zinc);
  for(let z=1;z<h;z+=2.39)B(.99,-.206,z,1.152,.017,z+.047,lead);
  // Borden rear unit. Seven slender lights in a single tier over two
  // overhead-door openings. The entrance is in the north opening.
  const cut=5.592;
  place(v(start,0),X,()=>{
    windows(width,cut,h,5.946,7.876,[
      [.476,.755,1,0],[2.147,.791,1,1.247],[3.237,.791,1,1.772],[4.327,.791,1,.113],
      [6.132,.787,1,.332],[7.212,.787,1,0],[8.292,.787,1,.908]
    ],terracotta);
    // The post-renovation blinds stop at different heights. The lower
    // panes retain the older pale aluminium dividers on Borden.
    const aluminium=colour(0xa39583,.39);
    for(const x of [2.147,3.237,4.327,6.132,7.212,8.292]){
      const z=x<5?6.627:6.994;
      B(x-.35,.052,z,x+.35,.123,z+.041,x===3.237?dark:aluminium);
      if(x===2.147||x===4.327||x===7.212)B(x-.021,.061,5.993,x+.021,.128,z,aluminium);
    }
    B(.011,-.095,h-.063,width,.239,h+.058,lead);
  });
  brick(start,d,2.976,cut,ivory);
  for(const [a,b]of [[start,19.665],[23.585,23.796],[27.872,d]])brick(a,b,.164,2.976,ivory);
  folding(19.665,22.653,3);
  folding(23.796,27.872,4);
  frame(22.653,23.585,.097,.172,2.976,.064,dark,.111);
  panel(22.698,23.538,.17,.194,2.949,glassDoor);
  B(22.689,.124,2.443,23.529,.191,2.511,dark);
  B(22.696,.092,.173,23.546,.198,.329,ebony);
  bar(23.416,.059,.846,.664,.022,zinc);
  B(22.658,-.08,.121,23.586,.244,.186,ash);
  blade(22.848);
  for(const x of [23.598,28.288]){
    rod(v(x,0,3.744),v(x,-.173,3.694),.067,dark,8);
    bar(x,-.169,3.626,.107,.079,dark,10,.051);
    bar(x,-.169,3.622,.009,.072,luminous,10);
  }
  const p=schedule(start,d,{name:'WILDHEARTS CAFE',door:.469,colour:0x263536},509,cut);
  Object.assign(p,{head:3.759,sign:metal,sash:dark,frame:'alloy'});
  shell(p);
  for(const x of [20.512,25.132,27.416])cafe(x,1.237,.18);
  counter(19.57,26.775,4.313,1.097,walnut,bone,'slat');
  register(22.013,4.379,1.102);
  for(const x of [20.049,24.433,26.027]){
    B(x-.348,4.467,1.097,x+.348,4.972,1.527,zinc);
    B(x-.32,4.334,1.439,x+.29,4.542,1.548,ebony);
    for(const u of [x-.179,x+.132]){
      bar(u,4.408,1.344,.114,.043,metal);
      bar(u,4.389,1.103,.131,.058,bone,10,.073);
    }
  }
}
