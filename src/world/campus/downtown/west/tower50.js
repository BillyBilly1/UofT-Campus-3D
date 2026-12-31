// Gallery Towers, 50 Stephanie Street. Exterior photographs in the ERA
// October 2025 survey, pp 20–24, locate each column of windows, spandrels,
// light concrete fins and solid balcony guards. The lower wall follows
// A201.S and MP476. The stepped tower and central projecting canopy have
// different planes. The proposed infill has not been built in this scene.
import {
  M,B,X,Y,Z,v,pi,tau,quad,tri,face,panel,place,group,span,emitter,
  rod,rodZ,beam,plate,slab,rim,frame,rect,div,mix,text,flasher,rainpipe,
  tube,onyx,highGlass,black,clear,zinc,lead,alloy,ash,stone,shell,cream,sill,
  iron,brass,snow,ivory,warmWall,lamp,rubber,oak,cedar,walnut,pine,airUnit,
} from './craft.js';
import {centre50,east50,tower50Bottom,tower50Top,portal50,screen50} from './tower50-plan.js';
import {courtyard50,parkade} from './tower50-lot.js';
import {yard50} from './tower50-yard.js';

const cement=new M(0xcac5b9,.0214),ivoryRib=new M(0xdedacf,.0214),
  quartz=new M(0xbab5a9,.0212),dusty=new M(0xb8b3a8,.0214),
  balustrade=new M(0xb4b1ad,.0214),band=new M(0xc9c6bf,.0214),
  white=new M(0xe2e1da,.294),putty=new M(0xbab9b4,.256),
  taupe=new M(0x94867b,.0214),chalk=new M(0xe3dfd4,.0214),
  spandrel=new M(0x8b7569,.391),weather=new M(0xae927b,.368),
  cover=new M(0xb29d8c,.418),gasket=new M(0x332d2c,.31),
  bronze=new M(0x65544a,.399),seal=new M(0x463b36,.393),
  matte=new M(0x43403c,.269),rib=new M(0x86786d,.0214),
  lowGlass=new M(0x8799a3,-8),darkGlass=new M(0x73888d,-7),
  high=new M(0x9aafbe,-7),blue=new M(0x72aabd,-8),
  greyGlass=new M(0x7b949d,-8),glass=new M(0x8ea1b0,-7),
  wall=new M(0x383331,.37924),shadow=new M(0x252b2d,.3791),
  drape=new M(0xb2aaa0,.0218),blind=new M(0xa39b89,.351),
  stripe=new M(0x77554f,.389),desk=new M(0x65554a,.0218),
  teal=new M(0x427f88,.397),mica=new M(0x8c837d,.0214),
  primer=new M(0xa58e78,.341),red=new M(0x7a3925,.0215),
  membrane=new M(0xc4c1b5,.0213),darkSeal=new M(0x605755,.0213),
  blueDoor=new M(0x59717e,.397),tan=new M(0xb69970,.0218);
const wainscot=[spandrel,weather,cover,primer];
const tints=[lowGlass,high,darkGlass,glass,greyGlass,glass];
const floors=23,base=3.4,roof=63.9,storey=(roof-base)/floors;
const minZ=.158;

function pilaster(u,depth=.227,r=.103){
  B(u-r,-depth,base-.056,u+r,.467,roof-.115,cement);
  B(u-r+.014,-depth-.017,base-.065,u+r-.021,-depth+.013,roof-.117,chalk);
  for(let j=1;j<floors;j++){
    const z=base+j*storey;
    B(u-r-.003,-depth-.019,z-.016,u+r,-depth+.019,z+.016,quartz);
  }
}
// Ribbed cream concrete between two narrow banks. Limited vertical shadow
// stripes are structural relief, including where they meet service doors.
function concrete(x,u,z,h,fluted=false,m=cement){
  if(u-x<.001||h-z<.001)return;
  B(x,.025,z,u,.391,h,m);
  if(fluted){
    for(let i=0,n=Math.floor((u-x)/.115);i<n;i++){
      const t=div(i+.5,n,x,u);
      B(t-.031,-.037,z+.024,t+.03,.021,h-.015,ivoryRib);
    }
  }
  for(let j=1;j<8;j++){
    const t=base+3*j*storey;
    if(t>z&&t<h)panel(x,u,fluted?-.041:-.003,t-.018,t+.011,dusty);
  }
}
function transomUnit(a,b,z,h,index){
  const length=Math.min(b-a-.101,.638),x=b-length-.041;
  B(x-.014,-.31,z+.024,b-.033,.249,z+.366,putty);
  B(x-.037,-.334,z+.313,b-.017,-.166,z+.367,white);
  for(let j=0;j<5;j++){
    const h=z+.068+j*.046;
    panel(x+.07,b-.136,-.322,h,h+.029,matte);
  }
  B(x+.04,-.34,z+.056,x+.068,-.319,z+.284,ash);
  if(index%2){
    B(x+.025,-.311,z+.004,x+.096,.043,z+.036,lead);
    beam(v(x+.051,-.271,z+.034),v(x+.051,.056,z-.333),.032,.028,lead,X);
  }
}
// South-facing apartments have a transom across the entire ribbon and
// a second set of half-width awning lights near the bottom of each sash.
function ribbonWall(a,b,index,kind=0){
  const w=b-a,n=w<1.95?1:2,low=w<1.65?1:2;
  const lc=a+.031,rc=b-.033;
  for(let j=0;j<=n;j++){
    const x=div(j,n,lc,rc);
    B(x-.029,-.009,base-.046,x+.031,.181,roof-.045,seal);
    B(x-.013,-.026,base-.049,x+.013,.011,roof-.049,bronze);
  }
  const width=w/n;
  for(let j=0;j<floors;j++){
    const id=(j+1)*79+index*113,H=base+j*storey,
      sill=H+.639,trans=sill+.379,head=H+2.025,t=H+storey;
    const backing=(id%8===0||id%6===0)?warmWall:id%3?wall:shadow;
    B(a+.005,.048,H-.618,b-.001,.327,sill,wainscot[(index*5+(j%7===0?1:0))%4]);
    B(a+.016,-.014,H-.618,b-.012,.057,H-.583,seal);
    panel(a+.028,b-.027,.04,H-.583,H-.56,mica);
    panel(a+.023,b-.022,.039,sill-.091,sill-.042,gasket);
    B(a+.023,-.077,sill-.051,b-.021,.222,sill+.025,bronze);
    B(a+.027,.004,trans-.029,b-.021,.15,trans+.023,seal);
    B(a+.027,-.039,head-.027,b-.019,.22,head+.041,gasket);
    if(j===floors-1)B(a+.007,.036,head+.029,b-.015,.319,t-.018,cover);
    for(let k=0;k<n;k++){
      const x=div(k,n,lc,rc),u=div(k+1,n,lc,rc),c=(x+u)/2;
      const s=(id+k*7+5*j)%19;
      const m=s===0?blue:tints[(index*7+j+2*k)%tints.length];
      panel(x+.014,u-.017,.079,trans+.012,head-.011,m);
      panel(x+.014,u-.018,.08,sill+.013,trans-.017,k?lowGlass:greyGlass);
      if(low===2||k===0){
        B(c-.023,.012,sill+.017,c+.023,.119,trans+.011,seal);
        B(c-.018,.006,H-.568,c+.019,.062,sill-.021,seal);
      }
      if(s<5||s===10){
        const dz=s===10?.139:s===1?.702:.041;
        B(x+.108,.243,sill+.092,u-.087,.272,head-dz,s===4?teal:s===2?blind:drape);
        for(let i=1;i<4;i++){
          const v0=div(i,4,x+.11,u-.1);
          panel(v0-.013,v0+.016,.236,sill+.103,head-dz,s===4?lowGlass:blind);
        }
      }else if(s%3===0){
        B(x+.147,.461,sill+.048,u-.184,.827,sill+.367,desk);
        B(x+.131,.416,head-.316,x+.522,.458,head-.264,lamp);
      }
      // Two units beneath the west bank's left leaves in the ERA west
      // elevation. Keep these tied to the photographed sill courses.
      if(index===17&&k===0&&(j===7||j===9))transomUnit(x,u,sill,trans,id+k);
      else if(index===18&&j===14&&k===0)transomUnit(x,x+.697,sill,trans,1);
      else if(index!==17&&index!==18&&(s===7&&j%3===1||s===14&&j%4===2)&&w>1.41)
        transomUnit(x,u,sill,trans,id+k);
    }
    // Recessed return, sill and the differently lit room behind each opening.
    panel(a+.016,b-.013,1.156,sill-.01,head+.069,backing);
    B(a+.017,.156,sill-.021,b-.014,1.176,sill+.018,mica);
    B(a+.048,.145,head-.01,b-.058,1.164,head+.037,dusty);
    if(kind===1&&j%3===2){
      const x=a+.149+(j%2)*.35;
      B(x,.702,sill+.044,x+.383,1.154,sill+.722,cedar);
    }
  }
  for(let s of [lc,rc])B(s-.018,.104,base-.021,s+.018,1.183,roof-.164,seal);
}
function balcony(x,u,d,open,seed){
  // Four projecting corners continue around the return. Inboard stacks
  // have a single solid guard and a deeper set-back door instead.
  const m=u-x,r=open<0?x+.115:u-.115;
  if(open===0||open>0)B(x-.014,-.043,base-.109,x+.165,d+.092,roof-.06,ivoryRib);
  if(open===0||open<0)B(u-.166,-.038,base-.107,u+.02,d+.091,roof-.064,ivoryRib);
  for(let j=0;j<floors;j++){
    const h=base+j*storey,t=h+storey;
    const id=seed+11*j;
    B(x-.017,-.086,h-.192,u+.023,d+.163,h,band);
    B(x-.009,-.093,h-.162,u+.004,-.038,h-.061,ivoryRib);
    B(x+.018,-.063,h-.024,u-.014,.095,h+.871,balustrade);
    B(x+.007,-.082,h+.838,u-.003,.117,h+.894,dusty);
    if(open!==0){
      B(r-.081,.032,h-.016,r+.083,d+.018,h+.871,balustrade);
      B(r-.106,.011,h+.844,r+.103,d+.025,h+.899,dusty);
    }
    const a=x+.219,b=u-.219,c=(a+b)*.5+(open===0?.19:0);
    B(x,d+.062,h-.081,u,d+.36,h+.203,cement);
    B(x+.019,d+.057,h+2.147,u-.019,d+.384,t-.093,quartz);
    B(x,d+.048,h+.192,a,d+.367,h+2.167,dusty);
    B(b,d+.043,h+.192,u,d+.361,h+2.169,dusty);
    frame(a,b,d+.031,h+.18,h+2.165,.057,.137,bronze);
    B(c-.033,d+.024,h+.208,c+.037,d+.176,h+2.152,seal);
    panel(a+.046,c-.012,d+.132,h+.212,h+2.147,id%4?lowGlass:glass);
    panel(c+.013,b-.047,d+.106,h+.214,h+2.143,id%3?darkGlass:greyGlass);
    B(a+.057,d+.02,h+1.659,c-.014,d+.109,h+1.708,seal);
    panel(a,b,d+.673,h+.196,h+2.215,id%5?shadow:wall);
    if(id%4===0){
      B(c+.101,d+.239,h+.322,b-.132,d+.287,h+2.108,drape);
    }else if(id%7===1){
      B(a+.071,d-.457,h+.029,a+.726,d-.033,h+.912,putty);
      B(a+.063,d-.482,h+.864,a+.761,d-.011,h+.956,white);
    }
    if(id%4===2)B(x+.308,d-.7,t-.222,x+.592,d-.426,t-.178,white);
  }
}
// Local frontage axis points from the left jamb towards the right jamb.
function folded(x,a,b){
  B(x-.077,a,base-.173,x+.105,b,roof-.036,cement);
  for(let j=3;j<floors;j+=3){
    const z=base+j*storey;
    B(x-.081,a+.058,z-.021,x+.112,b-.044,z+.019,dusty);
  }
}
function longFace(){
  folded(26.048,-22.465,-19.045);
  folded(33.006,-26.071,-22.446);
  place(v(0,-16.941),X,()=>{
    balcony(0,2.644,3.136,-1,6);
    pilaster(2.644);ribbonWall(2.713,5.912,1,1);
    B(5.876,-.111,base-.054,6.042,1.551,roof-.049,ivoryRib);
  });
  place(v(0,-15.575),X,()=>{
    ribbonWall(5.976,7.644,2);
    concrete(7.637,10.596,base-.042,roof-.035,false,taupe);
    ribbonWall(10.586,12.327,3);
    pilaster(12.349,.131,.078);
    ribbonWall(12.407,15.76,4,1);
    B(15.673,-1.411,base-.209,15.894,.293,roof-.014,ivoryRib);
  });
  place(v(0,-16.945),X,()=>{
    ribbonWall(15.838,19.121,5);
    B(18.977,-2.293,base-.121,19.178,.497,roof-.011,ivoryRib);
  });
  // The successive south setbacks are 2.12, 3.40 and 3.606 metres.
  for(let [a,b,y,d,k]of [[19.098,26.048,-19.065,2.12,1],[26.048,33.006,-22.465,3.4,2],[33.006,40.181,-26.071,3.704,3]]){
    place(v(0,y),X,()=>{
      const c=k===3?36.597:k===2?29.591:22.837;
      ribbonWall(a+.096,c-.067,5+k,1);
      pilaster(a,.193,.103);pilaster(c,.155,.081);
      balcony(c,b,d,k===3?1:0,k+11);
      if(k===1||k===2)B(b-.091,-.013,base-.017,b+.119,d+.129,roof-.021,quartz);
    });
  }
  place(v(0,-22.367),X,()=>{
    ribbonWall(40.176,41.797,9);
    concrete(41.795,44.834,base-.124,roof-.053,false,taupe);
    ribbonWall(44.831,46.689,10);
    B(46.529,-.826,base-.123,46.736,.205,roof-.084,ivoryRib);
  });
  place(v(0,-23.092),X,()=>{
    pilaster(46.635,.151);ribbonWall(46.733,50.221,11,1);
    B(50.099,-.853,base-.177,50.353,.258,roof-.039,ivoryRib);
  });
  place(v(0,-23.842),X,()=>balcony(50.237,53.183,2.741,1,19));
}


function backFace(){
  folded(33.008,-5.051,-1.982);
  folded(26.048,-2.013,2.021);
  // North is stepped in the opposite direction. The jog from the first
  // left wing is shorter than the equivalent return at the street.
  const at=(u,y,fn)=>place(v(u,y),v(-1,0),fn);
  at(53.588,-7.333,()=>balcony(0,3.352,3.276,-1,17));
  B(50.053,-10.712,base-.047,50.333,-7.724,roof-.044,ivoryRib);
  at(50.236,-7.777,()=>{
    ribbonWall(.053,3.537,23,1);
    pilaster(3.608);
    B(3.519,-.127,base-.221,3.707,1.031,roof-.047,ivoryRib);
  });
  at(46.631,-8.5,()=>{
    ribbonWall(0,1.81,24);
    concrete(1.804,4.956,base-.03,roof-.013,false,taupe);
    ribbonWall(4.951,6.463,26);
    B(6.358,-3.595,base-.126,6.618,.336,roof-.053,ivoryRib);
  });
  for(let [x,y,w,d,k]of [[40.181,-4.989,7.173,3.511,1],
      [33.008,-1.992,6.96,2.997,2],[26.048,2.021,6.95,2.021,3]]){
    at(x,y,()=>{
      const centre=k===3?3.345:k===1?3.54:3.484;
      pilaster(0,.188,.1);
      ribbonWall(.068,centre-.074,27+k,k===2?1:0);
      pilaster(centre,.157,.092);
      balcony(centre,w,d,k===3?1:0,14+k);
      if(k<3)B(w-.102,-.154,base-.063,w+.114,d+.273,roof-.074,ivoryRib);
    });
  }
  at(19.098,0,()=>{
    ribbonWall(.01,3.288,34);
    B(3.248,-.165,base-.193,3.446,1.388,roof-.087,ivoryRib);
  });
  at(15.756,-1.346,()=>{
    ribbonWall(.006,3.303,36);
    pilaster(3.378,.131,.076);
    ribbonWall(3.446,5.108,37);
    concrete(5.099,8.113,base-.202,roof-.029,false,taupe);
    ribbonWall(8.107,9.855,38);
    B(9.764,-1.412,base-.055,9.936,.331,roof-.123,ivoryRib);
  });
  at(5.941,0,()=>{
    ribbonWall(.053,3.213,39,1);
    pilaster(3.296);
    balcony(3.299,5.941,3.128,1,3);
  });
  // End elevations. The tall fluted centre strip has no window openings.
  for(let [x,y,s,width]of [[.407,-3.13,-1,10.674],[53.182,-21.102,1,10.493]]){
    place(v(x,y),v(0,s),()=>{
      pilaster(0,.159,.077);pilaster(width,.161,.077);
      ribbonWall(.064,2.513,s<0?17:41,1);
      concrete(2.50,width-2.463,base-.103,roof-.012,true);
      ribbonWall(width-2.474,width-.053,s<0?18:43,1);
    });
  }
}
function homeFront(w,units,k,h,behind=.247){
  const floor=minZ-.022,b=1.047,head=2.753,clearance=.173;
  B(0,.045,floor,w,.517,b,cement);
  B(-.029,-.011,head,w+.027,.536,h,ivoryRib);
  let t=0;
  for(let j=0;j<units;j++){
    const a=w*j/units+clearance,c=w*(j+1)/units-clearance;
    if(c<a+.066){B(t,.033,b,w,.458,head,cement);return;}
    B(t,.017,b,a,.414,head+.025,k%2?cement:quartz);
    frame(a,c,.092,b,head,.068,.137,seal);
    const count=Math.max(1,Math.round((c-a)/.913));
    for(let i=0;i<count;i++){
      const l=div(i,count,a+.054,c-.059),r=div(i+1,count,a+.055,c-.06);
      if(i)B(l-.031,.103,b+.041,l+.032,.218,head-.016,bronze);
      panel(l,r,.182,b+.056,head-.056,(i+j+k)%3?greyGlass:lowGlass);
      if((i+k+j)%4!==0){
        const u=(k+j+i)%3===1?.71:.213;
        B(l+.021,behind+.14,b+u,r-.021,behind+.172,head-.117,drape);
        for(let p=1;p<4;p++){
          const x=div(p,4,l,r);
          B(x-.017,behind+.106,b+u,x+.014,behind+.151,head-.121,blind);
        }
      }
    }
    B(a+.037,.084,b+.337,c-.028,.196,b+.381,seal);
    B(a+.038,.057,b-.071,c-.037,.268,b-.017,ivoryRib);
    panel(a,c,behind+1.472,b-.07,head+.028,(j+k)%2?wall:shadow);
    B(a+.066,behind+.81,b+.068,c-.056,behind+1.495,b+.264,oak);
    B(a+.173,behind+.436,head-.261,Math.min(c-.087,a+.81),behind+.769,head-.217,lamp);
    t=c;
  }
  B(t,.021,b,w,.431,head+.019,cement);
}
function serviceDoor(w,z,index) {
  const a=w*.5-.605,b=w*.5+.602;
  B(.036,.025,.174,a,.612,z,cement);B(b,.023,.149,w-.039,.569,z,dusty);
  B(a,.025,2.502,b,.519,z,dusty);
  B(a,.171,.18,b,.327,2.521,index===1?blueDoor:primer);
  frame(a,b,.112,.223,2.508,.073,.163,lead);
  B(a+.956,.081,1.115,a+1.102,.148,1.201,alloy);
  for(let i=0;i<9;i++)B(a+.209,.116,.548+i*.057,b-.154,.179,.577+i*.057,seal);
  B(w*.5-.167,-.105,2.761,w*.5+.16,.075,2.902,lead);
  B(w*.5-.121,-.101,2.744,w*.5+.133,-.022,2.77,lamp);
}
function grounded(){
  // Floor 1 includes the management office, service rooms and lobby.
  // Open bays line up with each actual break in the plan.
  const windows={
    2:1,4:4,7:1,10:2,12:2,14:2,16:1,22:1,24:3,26:1,
    31:1,33:2,34:4,36:1,
  };
  for(let i=0;i<tower50Bottom.length;i++){
    let a=tower50Bottom[i],b=tower50Bottom[(i+1)%tower50Bottom.length];
    span(b,a,w=>{
      if(i===28)lobby(w);
      else if(i===19||i===39){
        if(i===39){
          // Emergency exit aligned to the private return walk. The leaf
          // material is inferred where ERA 21 is obscured by a street tree.
          serviceDoor(1.61,3.357,1);
          concrete(1.603,2.599,minZ,3.368,true);
        }else place(v(0,0),X,()=>homeFront(2.594,1,i,3.336));
        place(v(w-2.548,0),X,()=>homeFront(2.548,1,i+1,3.332));
        if(i===19){
          concrete(2.584,w*.5-.868,minZ,3.338,true);
          concrete(w*.5+.866,w-2.536,minZ,3.334,true);
          place(v(w*.5-.867,0),X,()=>serviceDoor(1.734,3.336,2));
        }else concrete(2.584,w-2.536,minZ,3.327,true);
      }
      else if([9,11,29].includes(i))serviceDoor(w,3.391,1);
      else if(windows[i])homeFront(w,windows[i],i,3.368);
      else concrete(-.033,w+.035,minZ,3.396,w>2.719,w>3.8?quartz:cement);
      B(-.021,-.053,.162,w+.025,.169,.302,quartz);
    });
  }
  slab(tower50Bottom.slice().reverse(),2.901,3.316,dusty,quartz,band);
  slab(tower50Top,3.238,3.419,dusty,cement,band);
  // Narrow recesses visible under the balcony returns.
  B(.948,-12.651,.172,12.381,-4.461,3.042,wall);
  B(13.039,-14.272,.165,22.878,-3.699,3.013,shadow);
  B(23.327,-16.291,.169,33.89,-6.991,3.047,wall);
  B(37.476,-20.708,.146,50.671,-10.512,2.928,wall);
}


function lobby(w){
  // The 2025 ground plan shows the vestibule to the east of the office.
  // Preserve a real recess behind both layers of glazing.
  const tiles=[new M(0x827666,.0212),new M(0x6d6255,.0212),new M(0xb6ac97,.0212)];
  B(-.072,-1.74,.142,w+.119,6.731,.233,ivory);
  B(-.083,-.167,.201,.24,4.328,3.192,dusty);
  B(w-.256,-.136,.177,w+.079,5.583,3.197,dusty);
  B(.193,.023,2.739,w-.147,4.081,3.314,dusty);
  for(let [i,[a,b]]of [[.224,1.438],[1.438,2.479],[2.479,3.508],
      [3.508,4.56],[4.56,5.582],[5.582,w-.214]].entries()){
    frame(a,b,.045,.238,2.766,.044,.154,seal);
    if(i<2){
      B(a+.046,.071,.276,b-.049,.14,2.723,cream);
      B(a+.06,.011,.291,b-.052,.053,.796,bronze);
    }else{
      panel(a+.039,b-.041,.168,.286,2.719,i>2&&i<5?clear:lowGlass);
      B(a+.026,.068,2.179,b-.041,.167,2.239,seal);
      if(i===3||i===4){
        const x=i===3?b-.124:a+.124;
        B(a+.059,.058,.261,b-.061,.127,.412,lead);
        rodZ(x,-.061,1.041,1.443,.021,brass,7);
        for(let z of [1.059,1.412])rod(v(x,-.066,z),v(x,.136,z),.02,brass,7);
        B(a+.134,.068,1.434,b-.134,.081,1.469,white);
      }
    }
  }
  for(let j=0;j<4;j++){
    const a=2.298+j*1.071,b=a+1.071;
    frame(a,b,2.043,.213,2.824,.053,.099,bronze);
    panel(a+.042,b-.041,2.127,.238,2.724,greyGlass);
    B(a+.048,2.031,1.148,b-.048,2.182,1.232,alloy);
  }
  B(.214,5.358,.212,w-.118,5.653,3.195,tan);
  for(let j=0;j<3;j++){
    const x=.369+j*2.148;
    B(x,5.272,.239,x+1.533,5.449,2.587,bronze);
    for(let i=0;i<2;i++)B(x+.055+i*.716,5.222,.247,x+.76+i*.714,5.343,2.501,alloy);
    B(x+.551,5.213,2.639,x+1.021,5.298,2.783,seal);
  }
  for(let j=0;j<11;j++){
    const y=2.331+j*.251;
    const r=Math.sqrt(Math.max(0,2.092-(y-3.564)**2));
    for(let i=0;i<3;i++){
      const x=div(i,3,w*.526-r,w*.526+r),u=div(i+1,3,w*.526-r,w*.526+r);
      B(x,y,.227,u-.009,y+.242,.242,tiles[(j+i*2)%3]);
    }
  }
  B(.457,2.075,.191,1.119,4.728,1.235,desk);
  B(.341,2.012,1.177,1.246,4.793,1.296,matte);
  for(let y of [.313,1.716,3.693]){
    B(2.826,y,2.654,5.764,y+.236,2.764,white);
    B(2.967,y+.045,2.633,5.596,y+.189,2.673,lamp);
  }
  emitter(v(4.117,1.069,2.089),5.3,.827,0xffdeac);
  B(5.442,-.116,1.393,5.607,.019,1.853,zinc);
  B(5.492,-.128,1.601,5.565,-.111,1.741,seal);
  for(let i=0;i<4;i++)B(5.489,-.132,1.469+i*.028,5.564,-.116,1.482+i*.028,ash);
}
function passage(){
  // Low canopy. 2025 OID 141372 is a projection through several floors.
  // Treat it as an entrance assembly rather than an additional 44 m core.
  B(25.868,-27.912,3.005,33.125,-22.323,3.386,cement);
  B(25.864,-27.921,3.361,33.144,-22.237,3.427,band);
  rim(rect(25.867,-27.919,33.133,-22.271),3.397,3.499,.109,ivoryRib);
  for(let j=0;j<6;j++){
    const x=26.189+j*1.293;
    B(x,-27.927,3.191,x+.018,-27.915,3.342,quartz);
    B(x,-27.81,3.412,x+.019,-22.442,3.441,dusty);
    B(x,-27.847,2.966,x+.031,-22.369,3.016,quartz);
    if(j%2===0)for(let y of [-26.807,-23.687]){
      B(x+.187,y-.139,2.945,x+.542,y+.126,3.058,alloy);
      B(x+.217,y-.117,2.937,x+.509,y+.104,2.972,lamp);
    }
  }
  for(let [x,y] of portal50){
    B(x-.164,y-.164,.154,x+.166,y+.164,3.147,band);
    B(x-.203,y-.209,.134,x+.206,y+.208,.489,mica);
    B(x-.216,y-.213,2.804,x+.215,y+.216,3.081,dusty);
    B(x-.181,y-.198,.195,x+.183,y+.182,.764,bronze);
  }
  B(31.677,-27.994,3.118,32.889,-27.888,3.391,putty);
  text('50',32.288,-28.014,3.266,.407,.204,seal);
  const f=v(33.007,-26.412,3.786),a=v(33.004,-26.086,3.479);
  beam(a,f,.069,.096,lead,X);
  B(f.x-.19,f.y-.144,f.z-.103,f.x+.063,f.y+.139,f.z+.127,matte);
  B(f.x-.154,f.y-.151,f.z-.087,f.x+.029,f.y-.143,f.z+.086,lamp);
}
function penthouses(){
  slab(tower50Top,roof-.213,roof,ivoryRib,membrane,band);
  rim(tower50Top,roof-.098,roof+.224,.173,band);
  rim(tower50Top,roof+.201,roof+.279,.201,darkSeal);
  // Three separate mechanical rooms above individual concrete upstands.
  for(let [i,[x,y,u,t,h]] of [[2.884,-9.715,7.864,-6.945,67.3],
    [25.438,-13.015,33.007,-9.002,69.9],[45.257,-16.973,50.237,-14.202,67.3]].entries()){
    const c=(x+u)/2;
    B(x,y,roof-.051,u,t,roof+1.001,band);
    B(x+.028,y+.029,roof+.994,u-.026,t-.024,h,ivoryRib);
    B(x-.092,y-.093,h-.133,u+.094,t+.089,h+.06,darkSeal);
    B(x+.088,y+.077,h+.057,u-.087,t-.084,h+.097,membrane);
    B(x-.076,y-.05,roof+.943,u+.077,t+.068,roof+1.093,quartz);
    const isMain=i===1;
    if(!isMain){
      B(c-.91,y-.049,roof+1.523,c+1.229,y+.059,h-.489,matte);
      for(let k=0;k<9;k++){
        B(c-.876,y-.087,roof+1.558+k*.139,c+1.201,y-.039,roof+1.592+k*.139,lead);
      }
      const a=y+(t-y)*.54;
      B(u-.036,a-.574,roof+.263,u+.03,a+.584,h-.777,taupe);
      B(u+.027,a+.254,roof+1.131,u+.099,a+.436,roof+1.204,black);
    }else{
      B(c-1.059,y-.179,roof+.19,c+.057,y+.212,roof+2.643,alloy);
      B(c+.014,y-.073,roof+.153,c+.881,y+.286,roof+1.272,seal);
      for(let k=0;k<7;k++)B(c+.032,y-.09,roof+.203+k*.131,c+.858,y-.063,roof+.248+k*.131,zinc);
      rainpipe(u-.449,y-.132,roof+.148,h+.044,.054,lead);
    }
    for(let j=0;j<4;j++){
      let p=div(j+.5,4,x+.31,u-.271);
      B(p-.044,y-.329,roof-.018,p+.068,y+.099,roof+.193,mica);
    }
  }
  for(let [x,y,w,h]of [[32.177,-14.83,1.456,1.461],[43.742,-17.691,1.774,1.97]]){
    B(x,y,roof-.059,x+w,y+1.197,roof+h,red);
    B(x-.126,y-.124,roof+h-.091,x+w+.149,y+1.306,roof+h+.086,quartz);
    for(let j=0;j<3;j++){
      const p=div(j+.5,3,x,x+w);
      rodZ(p,y+.588,roof+h+.068,roof+h+.143,.16,lead,10);
      rodZ(p,y+.588,roof+h+.136,roof+h+.152,.137,onyx,10);
    }
  }
  for(let [x,y]of [[13.625,-9.854],[36.118,-11.769]]){
    airUnit(x,y,roof,2.944,1.616,.932,2,taupe);
    B(x+.582,y-.416,roof+.143,x+1.36,y+.19,roof+.571,alloy);
    B(x+.621,y-1.606,roof+.231,x+.996,y-.348,roof+.48,lead);
  }
  for(let [x,y,u]of [[8.657,-10.997,25.136],[27.758,-15.986,42.512]]){
    for(let j=0;j<19;j++){
      const t=div(j,18,x,u);
      B(t-.032,y-.104,roof-.024,t+.029,y+.084,roof+1.155,lead);
    }
    for(let h of [.217,.645,1.134])B(x,y-.034,roof+h,u,y+.043,roof+h+.042,lead);
    for(let z of [.03,.361])B(x,y-.54+z,roof+.026,u,y-.241+z,roof+.223,zinc);
  }
  for(let [x,y] of [[5.82,-13.6],[12.21,-5.761],[18.554,-9.175],[22.448,-15.814],[36.634,-21.114],[39.688,-8.935],[47.136,-18.961]])
    flasher(x,y,roof-.01,roof+.587,.072,lead);
}
export function galleryTowers(){
  group('Gallery Towers / parkade, west ramp and covered mouth');
  parkade();
  group('Gallery Towers / 50 Stephanie · forecourt, coloured screen and raised walk');
  courtyard50();
  group('Gallery Towers / perimeter walls, yard and Beverley emergency stair');
  yard50();
  group('Gallery Towers / recessed entrance canopy, lobby and ground-floor returns');
  place(v(...centre50),v(...east50),()=>{grounded();passage();});
  group('Gallery Towers / south window bands and three stepped balcony returns');
  place(v(...centre50),v(...east50),longFace);
  group('Gallery Towers / north flats and fluted east and west ends');
  place(v(...centre50),v(...east50),backFace);
  group('Gallery Towers / roof service railings and three penthouses');
  place(v(...centre50),v(...east50),penthouses);
}

