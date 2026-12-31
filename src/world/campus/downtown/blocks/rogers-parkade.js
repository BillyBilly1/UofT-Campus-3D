// Bay/Dundas Parkade. City 11747–11751 run 20.42 m into the block.
// Operator clearance 6'11", EXIT on the north and PARK on the south.
// Lane hardware is indicative. No unsourced tariff or operating hours.
import {M,plate,quad,pole,rod,emitter,ink,white,steel,iron,zinc,black} from '../geometry.js';
import {raised} from '../architecture/sign.js';
import {lettering,wire,satin,louvre,light,ceramic,led} from './parts.js';
import {line,pt,box,paving,slab,footprint,parapet,fin,concrete,brushed,slate,grey,ceiling,soffit} from './rogers-site.js';
import {bayWall,bayService,schoolXY,bayDividers,rampBars} from './rogers-plan.js';

const ochre=new M(0xe6ad31,.161),amber=new M(0xf5c543,.138),jet=new M(0x161b21,.293),
  deep=new M(0x122635,.287),red=new M(0xc8372c,.182),blue=new M(0x245896,.287),
  rubber=new M(0x262325,.222),yellow=new M(0xffd12d,1.016),rate=new M(0x1e2630,.332),
  screens=new M(0x6189b5,1.041),redLight=new M(0xf5432b,1.153),lime=new M(0x65bb85,1.053),
  whiteLed=new M(0xfff6e6,1.108),floor=.116;

function jambs(){
  for(const [i,a,b] of [[0,bayService[1],bayService[0]],[1,bayService[3],bayService[2]],[2,bayService[2],bayService[1]]]){
    // Render into the driveway. Positive frame depth faces the rooms.
    const f=line(b,a);
    f.wall(0,f.width,.011,.029,3.69,i===2?slate:grey);
    const n=i===2?5:14;
    for(let j=0;j<n;j++){
      const x=f.width*j/n,y=f.width*(j+1)/n;
      f.rail(x+.009,y-.009,-.024,.036,.241,3.621,i===2?ink:concrete);
      f.rail(x,y,-.039,.043,.096,.362,slate);
      f.rail(x,y,-.047,.017,1.032,1.248,i===2?brushed:blue);
    }
    if(i===2){
      louvre(f,.45,7.35,-.092,.53,2.974,.101,wire,jet);
      for(const x of [2.227,5.578])f.rail(x-.133,x+.133,-.17,.119,.169,3.573,steel);
    }else{
      for(let j=0;j<5;j++){
        const x=.536+4.194*j;
        f.rail(x,x+.38,-.224,.05,.091,3.661,concrete);
        f.rail(x+.024,x+.356,-.241,-.199,.322,1.183,ochre);
        for(let k=0;k<3;k++)f.rail(x+.024,x+.356,-.255,-.221,.483+.248*k,.582+.248*k,jet);
      }
      const z=2.834-i*.132;
      for(let k=0;k<3;k++)rod(f.p(0,-.152-.063*k,z+.144*k),f.p(f.width,-.152-.063*k,z+.144*k),.044,k===2?red:steel,7);
    }
  }
  plate([footprint(bayService)],3.594,soffit,true);
  for(let j=0;j<7;j++){
    const x=1.03+3.095*j;
    box(x-.163,66.197,3.123,x+.163,74.028,3.651,concrete);
    for(const y of [67.861,72.048]){
      box(x-.123,y-.626,2.947,x+.123,y+.626,3.15,wire);
      box(x-.09,y-.595,2.926,x+.09,y+.595,2.955,whiteLed);
    }
    if(j%2===0)emitter(pt(x,70,2.826),4.152,16,0xffe8bf);
  }
}
function gate(){
  const f=line(bayService[0],bayService[3]),w=f.width;
  f.box(-.244,-.134,2.784,w+.219,.504,3.737,jet);
  f.box(-.206,-.193,2.738,w+.188,-.067,2.824,brushed);
  for(let j=0;j<2;j++){
    const a=j*w*.5,b=(j+1)*w*.5;
    f.rail(a+.026,b-.025,-.184,-.116,2.861,3.651,j===1?blue:deep);
    const word=j?'PARK':'EXIT';
    if(j)lettering(f,word,a+2.097,-.229,3.054,1.883,.414,whiteLed);
    else raised(f,word,a+1.71,-.238,3.037,1.592,.423,whiteLed,'bold',.062);
    const u=j?a+.721:b-.746;
    f.rail(u-.248,u+.248,-.243,-.158,2.987,3.547,black);
    if(j){
      f.rail(u-.046,u+.046,-.259,-.233,3.112,3.452,lime);
      for(const s of [-1,1])
        rod(f.p(u,-.278,3.068),f.p(u+.172*s,-.278,3.244),.042,lime,7);
    }else for(const s of [-1,1]){
      rod(f.p(u-s*.138,-.271,3.112),f.p(u+s*.138,-.271,3.424),.042,redLight,7);
    }
  }
  for(const x of [4.352,7.302]){
    rod(f.p(x,-.302,2.253),f.p(x,-.298,3.773),.012,steel,7);
    f.rail(x-.064,x+.064,-.415,.038,3.665,3.784,satin);
  }
  f.box(4.06,-.373,2.228,7.53,-.217,2.497,ochre);
  f.box(4.127,-.385,2.267,7.444,-.323,2.461,amber);
  lettering(f,"2.1 M   6'11",5.816,-.407,2.285,1.474,.156,black);
  for(const a of [4.21,6.768])for(let i=0;i<3;i++){
    const x=a+i*.206;
    quad(f.p(x,-.39,2.236),f.p(x+.103,-.39,2.236),f.p(x+.201,-.39,2.484),f.p(x+.098,-.39,2.484),jet);
  }
  // The rate board is on the south reveal and therefore seen head-on
  // on the northbound approach. Display the hour divisions only.
  const r=line([.473,73.987],[2.472,73.974]);
  r.rail(.083,1.339,-.131,-.029,.393,2.487,jet);
  r.rail(.124,1.3,-.152,-.107,.438,2.427,white);
  r.rail(.127,1.288,-.168,-.143,2.065,2.409,deep);
  raised(r,'PARKING',.707,-.185,2.152,.929,.139,white,'medium',.017);
  for(let i=0;i<7;i++){
    const z=.519+i*.212;
    for(const [x,b]of [[.209,.746],[.963,1.203]])r.rail(x,b,-.163,-.132,z,z+.051,slate);
    r.rail(.209,.615,-.163,-.132,z+.067,z+.086,grey);
    r.rail(.189,1.226,-.173,-.153,z+.148,z+.156,fin);
  }
  const u=line([bayWall(59),59],[bayWall(66.271),66.271]);
  u.rail(5.565,7.249,-.371,.119,3.693,5.31,blue);
  raised(u,'P',6.413,-.514,3.944,.872,1.078,white,'medium',.177);
}
function ticket(){
  for(const [l,b,r,t]of bayDividers){
    box(l,b,floor-.059,r,t,floor+.176,concrete);
    box(l+.021,b-.019,floor+.159,r-.021,t+.018,floor+.184,ochre);
    for(const x of [l+.191,r-.19]){
      const p=schoolXY(x,(b+t)/2);
      pole(...p,floor+.149,floor+1.172,.078,ochre,10);
      for(const z of [.611,.859])pole(...p,z,z+.116,.081,jet,10);
    }
  }
  for(const [i,u]of rampBars.entries()){
    const a=i?70.073:66.392;
    const f=line([u,a],[u,a+3.671]);
    f.box(.061,-.19,floor,.419,.22,1.204,steel);
    f.rail(.074,.407,-.213,-.163,1.025,1.281,blue);
    f.box(.283,-.062,.942,3.58,.041,1.074,white);
    for(let j=0;j<8;j++)f.box(.47+.391*j,-.067,.935,.689+.391*j,.046,1.079,red);
    f.rail(.067,.408,-.219,-.179,1.318,1.47,ink);
    f.rail(.101,.378,-.229,-.202,1.344,1.417,redLight);
  }
  for(const x of [6.139,8.449]){
    box(x-.171,69.9,.212,x+.19,70.288,1.34,wire);
    box(x-.268,69.894,1.299,x+.233,70.296,1.875,jet);
    for(const s of [-1,1]){
      const a=70.107+s*.226;
      box(x-.142,a-.019,1.491,x+.144,a+.019,1.748,screens);
      box(x-.115,a-.028,1.397,x+.069,a+.027,1.422,steel);
    }
  }
  for(let i=0;i<2;i++){
    const d=68.145+3.865*i;
    for(const u of [1.968,14.852]){
      const s=i?1:-1;
      paving(u-.571,d-.079,u+.522,d+.079,.124,white);
      for(const side of [-1,1]){
        const x=u+s*.206;
        const wing=[pt(x,d+side*.304,.1245),pt(x,d+side*.453,.1245),
            pt(u+s*.684,d,.1245),pt(u+s*.479,d,.1245)];
        // d increases southwards. Use upward normals for both wings.
        quad(...(side*s>0?wing:wing.reverse()),white);
      }
    }
  }
  for(let i=0;i<5;i++)paving(12.35+i*1.013,70.039,13.009+i*1.013,70.146,.122,amber);
}
export function bayParkade(){jambs();gate();ticket()}

