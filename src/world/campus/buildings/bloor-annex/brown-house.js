// Brown's oblique view separates the office wing from the deeper stair
// tower on the west. See docs/bloor-brown.md for the setback estimates.
import {M,B,v,rod,quad,panel,glazing,cream,zinc,ash,lead,oak} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
const tile=new M(0xd6d3c5,.0215), bone=new M(0xe3e0d4,.0212), mortar=new M(0xa6a397,.0212);
const shell=new M(0xb1a794,.0214),silver=new M(0x9e9e98,.416),ink=new M(0x2a2a2a,.39);
const low=new M(0x454039,.37913), lit=new M(0x746e5d,.37922), shutter=new M(0xb3ad9d,.0219);
const greens=[0x547276,0x58777a,0x6c8988,0x637f81,0x718b8a,0x4d7075].map(c=>new M(c,.383));
// A single opening is shared by a suite. Subdivisions line up with
// mullions. Set the partitions behind the reveals, clear of the glass.
function band(a,b,y,z,t,n,k,edge=false){
  const dx=(b-a)/n,d=y+2.79,split=z+(t-z)*(edge?.242:.28);
  B(a,y+.026,z-.041,b,d,z,ash);
  B(a,y+.011,t,b,d,t+.044,bone);
  B(a-.029,y,z,a+.035,d,t,ink);
  B(b-.035,y,z,b+.029,d,t,ink);
  panel(a,b,y+.071,z,t,glazing(-7));
  const divs=k===4?[1,4,10,16]:k%2?[4,8,10,15]:[3,7,12,14];
  const blinds=[
    '222111212000111222','011222200012001121','221102210000012222',
    '210011112001021122','11222211011111201022'
  ][k];
  // Half dropped venetian blinds cast a shadow into the room.
  for(let j=0;j<n;j++){
    const l=a+dx*j,r=l+dx,x=(l+r)*.5;
    const blind=+blinds[j%blinds.length];
    panel(l,r,d,z,t,(j+k)%4===0?lit:low);
    if(divs.includes(j))B(l-.026,y+.153,z,l+.033,d,t,bone);
    if(blind){
      const bottom=blind===2?split+.039:z+(t-z)*(.548+.064*((j+2*k)%4));
      B(l+.029,y+.268,bottom,r-.029,y+.303,t-.032,blind===2?shutter:mortar);
      B(l+.029,y+.249,bottom-.018,r-.029,y+.31,bottom+.025,silver);
      for(let u=t-.113;u>bottom;u-=.098)panel(l+.04,r-.04,y+.264,u,u+.009,bone);
    }
    if(j%3===k%3){
      B(l+.096,y+.713,z+.267,r-.071,y+1.338,z+.321,oak);
      B(x-.199,y+.85,z+.436,x+.208,y+.928,z+.689,ink);
      B(x-.044,y+.858,z+.32,x+.043,y+.95,z+.47,lead);
      B(l+.089,y+1.117,t-.088,r-.114,y+1.262,t-.015,lit);
      for(let q=0;q<3;q++)B(l+.14+.054*q,y+.976,z+.329,l+.185+.054*q,y+1.18,z+.625+q*.022,[ash,cream,lead][q]);
    }
    if((k===1&&j===9)||(k===3&&j===4)){
      const p=v(l+.046,y+.041,z+.049),q=v(r-.046,y+.041,z+.049);
      const s=v(l+.046,y-.111,split-.025),u=v(r-.046,y-.111,split-.025);
      quad(p,q,u,s,glazing(-6));
      for(const [g,h]of [[p,s],[q,u],[s,u]])rod(g,h,.018,silver,4);
    }
  }
  for(let j=0;j<=n;j++){
    const x=a+j*dx;
    B(x-.024,y-.027,z,x+.024,y+.105,t,silver);
    B(x-.012,y-.036,z,x+.012,y-.026,t,edge?bone:ash);
  }
  for(const u of [z,split,t])B(a,y-.014,u-.021,b,y+.089,u+.021,silver);
}
function courses(w,z,t){
  B(0,0,z,w,.301,t,tile);
  for(let u=z+.111;u<t-.034;u+=.116)panel(.006,w-.005,-.003,u,u+.007,mortar);
  for(let i=1;i<22;i++){
    const x=w*i/22;
    B(x-.004,-.009,z,x+.004,.002,t,mortar);
  }
}
function crown(a,b,z,h,n){
  const step=(b-a)/n,base=z+1.003,top=h-.784;
  for(let j=0;j<n;j++){
    const l=a+step*j;
    const col=greens[(j*5+Math.floor(j/3))%6];
    B(l,-.002,z,l+step,.231,base,j===0?bone:col);
    B(l,-.002,top,l+step,.236,h-.081,greens[(j*3+1)%6]);
    panel(l+.021,l+step-.02,-.013,z+.028,base-.013,glazing(-6));
    panel(l+.017,l+step-.016,-.013,top+.034,h-.124,glazing(-6));
  }
  band(a,b,.026,base,top,n,4,true);
  for(let j=0;j<=n;j++){
    const x=a+j*step;
    B(x-.021,-.081,z-.036,x+.021,.065,h-.044,bone);
    B(x-.008,-.085,z,x+.008,-.077,h-.041,silver);
  }
  for(const u of [z,base,top])B(a,-.069,u-.03,b,.047,u+.028,bone);
  B(a,-.247,h-.154,b,.37,h+.068,lead);
  B(a,-.272,h-.043,b,.036,h+.048,ink);
}
export function brownFront(w,z,h){
  const tz=h-3.553,step=(tz-z)/4;
  let prev=z;
  for(let i=0;i<4;i++){
    const lo=z+i*step+.647,hi=lo+1.726,left=.979,right=w-1.058;
    courses(w,prev,lo);
    B(0,0,lo,left,.596,hi,tile);
    B(right,0,lo,w,.596,hi,tile);
    B(left,.012,lo-.033,right,.349,lo+.039,lead);
    B(left-.046,-.072,lo-.071,right+.044,.352,lo,ash);
    B(left,.019,hi-.045,right,.351,hi,ink);
    band(left+.009,right-.009,.262,lo+.031,hi-.039,18,i);
    prev=hi;
  }
  courses(w,prev,tz);
  B(0,-.083,tz-.201,w,.28,tz-.037,bone);
  crown(0,w,tz,h,20);
}
// Tangent runs from the rear towards Bloor. The block next to Spadina
// has a long blank party wall, narrow stair lights, and a glazed corner.
export function brownWest(d,h){
  const tz=h-3.553,cut=d-5.577,wing=9.646;
  B(wing,0,.092,d,.296,tz,shell);
  B(wing,0,tz,cut,.275,h,shell);
  for(let i=0;i<5;i++){
    const u=wing+(cut-wing)*i/5;
    B(u-.024,-.03,.155,u+.024,.034,h,ash);
  }
  for(let z=.615;z<tz;z+=.431)panel(wing,d,-.006,z,z+.013,mortar);
  for(let i=0;i<4;i++){
    const z=4.72+i*3.208;
    B(wing+4.108,-.048,z,wing+4.705,.03,z+.72,ink);
    panel(wing+4.156,wing+4.66,-.057,z+.042,z+.662,glazing(-6));
  }
  for(const x of [wing+.604,cut-.722]){
    rod(v(x,-.116,.221),v(x,-.116,h-.249),.064,ash,7);
    for(let z=.953;z<h-.37;z+=2.752)B(x-.131,-.186,z,x+.124,.033,z+.054,lead);
  }
  B(0,0,.132,wing,.41,3.918,ash);
  const step=(tz-3.918)/4;
  for(let i=0;i<4;i++){
    const z=3.918+step*i;
    B(0,0,z,wing,.31,z+.82,tile);
    B(0,0,z+.82,.419,.436,z+step,tile);
    B(wing-.651,0,z+.82,wing,.432,z+step,tile);
    band(.419,wing-.651,.181,z+.82,z+step-.649,7,i);
    B(.416,0,z+step-.649,wing-.649,.33,z+step,tile);
  }
  crown(cut,d,tz,h,5);
  crown(0,wing,tz,h,8);
  B(wing,-.08,h-.18,cut,.237,h,lead);
}
// The central address is set twice, on the stone spandrel and on the
// transom behind the downlights. The right cheek is a retail sidelight.
export function brownLobby(p){
  const {a,b,h,d,head}=p,l=a+.662,r=b-.117,x=(l+r)/2;
  const granite=new M(0xb49d87,.0212),bronze=new M(0x48382d,.44),white=new M(0xffebca,1.387);
  const mat=new M(0x696863,.0213),glass=glazing(-7);
  Object.assign(p,{axis:x,l:x-.881,r:x+.881,sign:granite,shell:granite,sash:bronze,joinery:false,windows:[]});
  B(a,-.065,.115,l,d+.055,h,granite);
  B(r,-.054,.135,b,d+.046,.843,granite);
  B(r,-.092,.816,b+.006,d+.097,.896,ink);
  B(a,-.061,head,b,d+.053,h,granite);
  B(l,-.054,head-.057,r,d,head,bone);
  B(l,.014,.114,r,d+.131,.193,tile);
  B(l+.212,d-.579,.193,l+.876,d-.035,.203,mat);
  for(const t of [l+.286,x,r-.283]){
    rod(v(t,.48,head-.139),v(t,.48,head-.051),.093,lead,10,.124);
    rod(v(t,.48,head-.146),v(t,.48,head-.132),.084,white,10);
  }
  type('344',x-.051,-.118,(head+h)*.5,.959,.424,silver,0,.063,ash);
  panel(l,r,d,.224,head,glass);
  for(const u of [l,x-.894,x+.894,r,x]){
    B(u-.028,d-.057,.175,u+.028,d+.054,u===x?2.224:head,bronze);
  }
  for(const z of [.214,2.204,head-.08])B(l,d-.058,z,r,d+.063,z+.063,bronze);
  type('344',x,d-.023,2.615,.446,.177,white,0,.017);
  for(const s of [-1,1]){
    const u=x+s*.093;
    for(const z of [1.01,1.237])rod(v(u,d,z),v(u,d-.131,z),.013,zinc,6);
    rod(v(u,d-.133,1.001),v(u,d-.133,1.251),.019,silver,8);
  }
  for(const y of [0,.571,d])B(r-.047,y-.025,.885,r+.032,y+.036,head,bronze);
  quad(v(r,.019,.891),v(r,.019,head),v(r,d,head),v(r,d,.891),glass);
  B(l,.442,1.391,l+.047,1.152,2.517,lead);
  for(let i=0;i<14;i++)B(l+.045,.485,1.475+i*.066,l+.054,1.081-(i%3)*.067,1.49+i*.066,bone);
  const k=a+.345;
  rod(v(k,-.149,.162),v(k,-.149,.764),.084,zinc,9);
  rod(v(k,-.034,.746),v(k,-.31,.746),.196,silver,12,.155);
  rod(v(k,-.339,.746),v(k,-.311,.746),.137,ash,12);
  for(const s of [-1,1])rod(v(k,-.198,.746),v(k+s*.303,-.198,.746),.047,silver,7);
  B(k-.102,-.079,.977,k+.098,-.059,1.193,bone);
  B(k-.078,-.083,1.041,k+.079,-.078,1.088,new M(0xa5362f));
  B(l+.061,3.458,.187,r-.774,4.031,1.168,shell);
  B(l+.021,3.412,1.144,r-.719,4.097,1.213,lead);
  for(let j=0;j<5;j++)B(r-.226,2.164+j*.332,.718,r-.132,2.466+j*.332,1.68,silver);
}
// Eva's shares its pilasters with the row, but its two upper sashes
// have different frames, fixed lights and pairs of short lower vents.
export function evaUpper(w,z,h,m){
  const lo=z+.308,t=h-.483,top=lo+.568,glass=glazing(-7);
  const gold=new M(0xe8ba42),black=new M(0x3a3135,.41);
  const slots=[[w*.181,w*.397,bone],[w*.609,w*.816,black]];
  const left=slots[0][0],right=slots[1][1];
  B(0,-.006,z,w,.46,lo,m);B(0,-.006,t,w,.46,h,m);
  for(const [l,r]of [[0,left],[slots[0][1],slots[1][0]],[right,w]])B(l,-.006,lo,r,.453,t,m);
  for(const [a,b,frame]of slots){
    const c=(a+b)/2,trim=frame===bone?bone:gold;
    B(a-.069,-.107,lo-.076,b+.077,.308,lo,black);
    B(a-.073,-.056,t,b+.074,.263,t+.113,new M(0x76412d,.0215));
    B(a,.272,lo-.002,b,1.944,lo+.01,ash);
    B(a,.256,t,b,1.941,t+.039,bone);
    for(const u of [a,b]){
      B(u-.017,.263,lo,u+.017,1.942,t,tile);
      B(u-.033,.068,lo,u+.032,.289,t,frame);
    }
    panel(a,b,1.938,lo,t,low);
    panel(a,b,.184,lo,t,glass);
    B(a+.052,.36,top+.033,b-.044,.43,t-.028,frame===bone?new M(0x6d8087,.0219):shutter);
    for(const u of [lo,top,t])B(a-.027,.074,u-.029,b+.031,.244,u+.027,frame);
    for(const u of [a+.048,c,b-.048])B(u-.021,.05,lo+.027,u+.021,.196,top-.017,trim);
    for(const u of [lo+.056,top-.057])B(a+.037,.047,u-.018,b-.042,.185,u+.018,trim);
    B(a+.074,.688,lo+.121,b-.079,1.134,lo+.213,oak);
    if(frame===bone)type('TANNING',c,.296,top+.323,.75,.103,gold,0,.011);
  }
  B(0,-.107,h-.199,w,.171,h-.121,lead);
  B(0,-.168,h-.086,w,.229,h+.042,black);
  rod(v(0,-.08,z+.128),v(w,-.081,z+.123),.021,lead,7);
  for(const u of [.144,w-.546]){
    rod(v(u,-.073,z),v(u,-.074,h-.115),.035,black,7);
    for(const t of [z+.51,h-.47])B(u-.082,-.11,t,u+.084,.041,t+.037,ash);
  }
}
