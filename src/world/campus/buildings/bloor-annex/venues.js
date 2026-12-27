import {zabardast} from './shop-529.js';
import {typeLine as type} from './shop-type.js';
import {card,register,counter,bottle,lamp,plant} from './shop-room.js';
import {bar,globe,loop,frame,disc,paints,metal,luminous,bone} from './shop-millwork.js';
import { B,X,Y,Z,v,place,group,quad,tri,face,rod,panel,glazing,cream,zinc,ash,lead,brass,charcoal,oak,curtain,pair,door,emitter } from '../bloor/detail.js';
import { mat,title,ink,white,lit,roundel,wine,room,shopfront } from './counter.js';
import { Wall } from '../design.js';
const gold=mat(0xffdc31,1.73),brick=mat(0x987752,.0215),stone=mat(0xbeada1,.0212);
// New abstract programme covers, independent of any film photograph or poster.
function makePoster(x,y,z,w,h,base,shape,id=0){
  const u=x+.5*w,t=z+.55*h,letter=id%2?gold:lit;
  B(x,y,z,x+w,y+.063,z+h,ink);
  frame(x+.016,x+w-.016,y-.014,z+.018,z+h-.018,.019,zinc,.028);
  panel(x+.048,x+w-.048,y-.008,z+.042,z+h-.042,base);
  const point=(a,b)=>v(x+a*w,y-.022,z+b*h);
  switch(id){
    case 0:
      for(let i=0;i<13;i++){
        const a=i*Math.PI*2/13,r=i%2?.32:.226;
        const p=(t,s)=>v(u+w*s*Math.cos(t),y-.017,z+h*.603+w*s*Math.sin(t));
        tri(p(a,.063),p(a-.148,r),p(a+.153,r),shape);
      }
      break;
    case 1:
      for(let i=0;i<8;i++)quad(point(.16,.246+.063*i),point(.819,.34+.062*i),point(.83,.382+.062*i),point(.16,.267+.063*i),paints[2+i]);
      break;
    case 2:
      for(let i=0;i<6;i++)loop(u,y-.02,t,.333*w-i*.043,.014,shape,23,1.31);
      break;
    case 3:
      disc(u,y-.023,t+.126,.203,shape,23);
      for(let i=0;i<7;i++)panel(x+w*(.121+i*.103),x+w*(.21+i*.103),y-.028,z+.278*h,z+(.361+.083*(i%3))*h,paints[4+i]);
      break;
    case 4:
      for(let i=0;i<3;i++)tri(point(.131,.29+i*.201),point(.73,.246+i*.187),point(.819,.437+i*.168),paints[i+2]);
      break;
    case 5:
      for(let i=0;i<5;i++)quad(point(.188+i*.122,.229),point(.269+i*.123,.229),point(.341+i*.123,.788),point(.278+i*.124,.732),paints[i+5]);
      break;
  }
  type(id%2?'HOT DOCS':'CINEMA',u,y-.042,z+h*.891,w*.658,.104,letter,1,.021);
  for(let i=0;i<4;i++)panel(x+w*.18,x+w*(.838-.071*(i%3)),y-.018,z+h*(.083+i*.033),z+h*(.091+i*.033),bone);
  B(x+.063,y-.043,z+h-.06,x+w-.067,y-.016,z+h-.038,lit);
  for(const side of pair)for(const sign of pair)disc(u+side*(w/2-.024),y-.034,z+h*.5+sign*(h*.5-.031),.009,ink,7);
}
function apron(){
  // Fan-shaped terrazzo bands at the four ticket doors.
  const tones=[mat(0xb36251,.0214),mat(0xcb9b68,.0214),mat(0x7f372a,.0214),mat(0xd3ac7c,.0214)];
  const a=5.391,b=9.853,r=(b-a)/20;
  B(a,-.321,.165,b,.931,.193,tones[1]);
  for(let row=0;row<4;row++){
    for(let i=0;i<10-(row%2);i++){
      const x=a+r+r*(row%2)+2*r*i,y=.047+.209*row;
      for(let k=0;k<4;k++)for(let j=0;j<9;j++){
        const p=(d,t)=>v(x+d*Math.cos(t*Math.PI/9),y-d*Math.sin(t*Math.PI/9),.194+.0015*row);
        const d=r*(1-k*.25),m=tones[(row+k)%4];
        quad(p(d,j+1),p(d,j),p(d-r*.25,j),p(d-r*.25,j+1),m);
      }
    }
  }
  for(const y of [-.288,-.194,.752])B(a,y,.193,b,y+.014,.203,brass);
}
function kiosk(a,b,idx){
  const x=(a+b)/2,d=idx?.821:.47,first=idx?a+.122:b-1.031,start=idx?a+1.187:a+.075,end=idx?b-.089:b-1.147;
  const f=new Wall(0,1),wall=idx?lead:ink;
  room(a+.035,b-.027,'gallery',3.39,first+.46,wine);
  B(a,.01,.164,b,.341,.247,wall);
  f.glass(start,end,.123,.297,2.772,idx?2:1,.044,0x3c3c3b);
  f.doors(first+.451,d,.182,.896,2.264,0x272626,1);
  f.glass(first-.044,first+.946,d,2.495,2.766,1,.041,0x282a2b);
  for(const u of [a+.077,b-.076,idx?start-.073:end+.052])B(u-.051,-.061,.143,u+.051,d+.112,2.792,wall);
  B(start,-.058,.131,end,.33,.303,wall);
  B(start,-.084,.273,end,.301,.312,zinc);
  B(a,-.139,2.745,b,.41,3.61,wall);
  B(a,-.157,2.742,b,.132,2.781,wine);
  type(idx?'CINEMA':'HOT DOCS',x,-.197,3.036,idx?2.129:2.45,.291,lit,0,.061,zinc);
  type(idx?'504':'508',first+.449,d-.084,2.622,.298,.118,bone,1,.033);
  if(idx){
    makePoster(start+.209,.419,.508,.893,1.958,mat(0x153e56),white,2);
    makePoster(end-1.18,.53,.695,.983,1.489,mat(0xb9532e),cream,3);
    B(start+.073,.316,.417,end-.051,.699,.486,zinc);
    for(const t of [start+.104,end-.078])B(t,.334,.213,t+.032,.693,.451,ink);
    lamp(x,.477,2.792,.217,'spot',white);
  }else{
    // Projector, film reels and programme rack in the western bay.
    B(start+.175,.632,.227,end-.161,1.181,.98,walnutStock);
    B(start+.093,.575,.94,end-.091,1.239,1.018,oak);
    const u=(start+end)*.5-.123;
    B(u-.333,.718,1.023,u+.277,1.038,1.647,lead);
    rod(v(u+.266,.866,1.383),v(u+.657,.866,1.383),.112,ink,12,.182);
    for(const side of pair){
      const c=u+.297*side;
      rod(v(c,.65,1.794),v(c,.773,1.794),.286,metal,23);
      loop(c,.627,1.794,.263,.021,zinc,24);
      for(let i=0;i<5;i++){
        const t=i*Math.PI*2/5;
        disc(c+.148*Math.cos(t),.626,1.794+.148*Math.sin(t),.073,cream,11);
      }
    }
    for(let j=0;j<4;j++){
      const t=start+.166+j*.16;
      B(t,.61,1.018,t+.137,.752,1.312,paints[1+2*j]);card(t+.065,.576,1.026);
    }
  }
  for(const u of [start+.12,end-.169])lamp(u,.788,2.688,.286,'spot',gold);
}
const walnutStock=mat(0x603725,.0218);
function cinema(){
  const w=15.22,x=w/2,d=38.39;
  // Hot Docs. The masonry is a thin entrance range, with a long
  // auditorium and a much lower service wing, not the 14 m high OID
  // returned by LiDAR over the blade and the curved projecting marquee.
  B(.018,.01,3.745,w-.018,d,13.017,brick);
  B(.02,7,.135,w-.02,d,3.755,brick);
  B(.07,d,0.12,w-.07,d+8.16,7.226,brick);
  B(.029,.016,13.017,w-.029,d,13.182,lead);
  B(.18,.18,13.183,w-.18,d-.18,13.24,ash);
  B(1.17,d-7,13.2,5.59,d-3.73,14.33,zinc);
  for(let k=0;k<7;k++)B(1.26,d-7.04,13.38+.117*k,5.43,d-6.96,13.439+.117*k,lead);
  for(const l of [0,w-.24])B(l,0,.135,l+.24,7,3.76,lead);
  for(const u of [0,3.52,11.65,w-.3]){
    B(u,-.129,3.96,u+.29,.145,12.868,brick);
    for(let z=4.167;z<12.73;z+=.665)B(u,-.156,z,u+.296,.016,z+.091,mat(0xa78c62,.0212));
  }
  for(const u of [1.412,5.489,9.715,13.73]){
    const upper=u>3&&u<12,lo=upper?9.82:4.33;
    for(const z of [lo,lo+1.481]) B(u-.534,-.206,z,u+.534,.024,z+.122,stone);
    B(u-.453,-.145,lo+.117,u+.453,.013,lo+1.49,ink);
    panel(u-.355,u+.355,-.151,lo+.196,lo+1.41,glazing(-7));
    B(u-.406,-.17,lo+.966,u+.406,-.141,lo+1.017,lead);
  }
  // Ticket lobby and two flanking storefronts without assigning an
  // unverified replacement to the former Ghazale or ACME units.
  const f=new Wall(0,1);
  kiosk(.22,4.03,0);kiosk(11.139,15.06,1);
  room(4.062,11.06,'lobby',3.52,7.61,wine);
  counter(4.362,5.869,2.181,1.119,wine,zinc,'slat');
  register(4.971,2.402,1.119);
  for(let i=0;i<6;i++)bottle(9.047+i*.249,3.58,1.091,.289,paints[i]);
  for(const u of [6.17,7.654,9.116])lamp(u,1.591,3.444,.609,'orb',white);
  for(let i=0;i<6;i++)makePoster(4.463+i*1.04,6.007,1.194,.802,1.37,paints[1+i],cream,i);
  for(const u of [4.144,5.29,9.947,11.064])B(u-.091,-.184,.15,u+.091,1.44,3.581,ink);
  for(const [i,t]of [4.286,10.022].entries())makePoster(t,-.147,.608,.933,1.85,i?lead:wine,white,i);
  apron();
  for(const u of [6.49,8.71])door(u,.943,.181,2.19,2.31,ink);
  f.glass(5.38,9.89,.94,2.49,3.51,4,.054,0x303234);
  B(5.31,-.24,.131,9.92,1.42,.192,zinc);
  title('506',x,.845,2.993,.553,.207,lit);
  for(const u of [5.613,9.58])B(u-.055,-.109,.157,u+.055,1.01,3.64,ink);
  for(const u of [5.6,7.6,9.4])emitter(v(u,-.801,3.162),4,11,0xffd395,2);
  // The surveyed canopy is circular in plan. The front centre is 3.43 m
  // south of the glass line. Vertical blade is dark with a yellow return.
  const edge=(i,z)=>v(x+7.6*Math.sin(i*.0549),-.407-2.963*Math.cos(i*.0549),z);
  for(let i=-28;i<28;i++){
    for(const [a,b,m] of [[3.221,3.286,zinc],[3.286,3.815,wine],[3.815,3.924,zinc],[3.924,4.05,ink]])
      quad(edge(i,a),edge(i+1,a),edge(i+1,b),edge(i,b),m);
    for(const z of [3.221,4.05]){
      const p=edge(i,z),q=edge(i+1,z),a=v(p.x,.036,z),b=v(q.x,.036,z);
      if(z===4.05)quad(p,q,b,a,lead);else quad(a,b,q,p,mat(0x7b2922));
    }
    if(i%2===0){const p=edge(i,3.202);B(p.x-.066,p.y+.14,3.193,p.x+.066,p.y+.213,3.23,lit);}
  }
  // Coped columns, edge flashing and a painted west return. Colour
  // blocking on the return is an original abstraction of the mural.
  for(const u of [.097,3.593,11.729,14.989]){
    B(u-.051,-.155,4.094,u+.167,-.106,12.816,brick);
    for(const t of [u-.061,u+.166])B(t,-.162,4.117,t+.018,-.103,12.774,mat(0x816340,.0212));
    for(const z of [4.11,7.261,12.695])B(u-.117,-.194,z,u+.233,.011,z+.094,stone);
  }
  for(const [z,h,m] of [[12.628,.041,stone],[12.846,.076,lead],[13.055,.095,zinc]])
    B(.01,-.109,z,w-.01,.051,z+h,m);
  place(v(.012,17.82,0),Y.scale(-1),()=>{
    for(let i=0;i<8;i++){
      const a=i*2.088,b=a+2.089;
      const hi=12.486-.319*(i%2);
      const fill=mat([0x296071,0xd69934,0xd46341,0x394052][i%4]);
      quad(v(a,-.022,8.131),v(b,-.022,8.141),v(b,-.022,hi),v(a,-.022,hi-.313),fill);
      roundel(a+1.006,-.036,10.621+.808*Math.sin(i),.857,i%2?white:ink,15);
      roundel(a+1.126,-.045,10.697+.79*Math.sin(i),.516,fill,15);
    }
  });
  B(5.33,-.174,2.614,9.919,.369,3.133,wine);
  type('TED ROGERS CINEMA',7.614,-.223,2.876,3.947,.217,lit,1,.049,lead);
  for(let j=0;j<19;j++)B(5.43+j*.238,-.204,3.014,5.482+j*.238,-.165,3.076,lit);
  const y=-2.68;
  B(x-.18,y,4.01,x+.18,.14,14.206,ink);
  B(x-.21,y-.108,4.022,x+.21,y+.02,14.24,gold);
  for(const side of pair)place(v(x+side*.185,y/2,4.011),Y.scale(side),()=>{
    for(const u of [-1.31,1.31])B(u-.036,-.037,0,u+.036,0,10.17,gold);
    for(const z of [.041,10.168])B(-1.31,-.043,z-.052,1.31,.012,z+.051,gold);
    for(const [s,h] of [['HOT',9.15],['DOCS',8.38],['TED',6.846],['ROGERS',6.088],['CINEMA',1.23]])
      type(s,0,-.022,h,Math.min(2.31,s.length*.504),s.length>5?.449:.568,lit,1,.035,lead);
    for(let i=0;i<6;i++)B(-.073,-.044,2.31+i*.51,.073,.018,2.591+i*.51,white);
  });
  // narrow front reads up the street even when viewed head-on
  [...'HOT DOCS CINEMA'].forEach((s,j)=>type(s,x,y-.146,13.78-j*.644,.342,.465,ink,0,.039,metal));
}
function lee(){
  const w=14.51;
  const brick=mat(0x6a362c,.0215),ivory=mat(0xcebf9a,.0212);
  B(.017,.02,3.141,w-.017,30.51,10.743,brick);
  B(.033,6.618,.148,w-.033,30.5,3.149,brick);
  B(0,.031,.141,.25,6.62,3.15,brick);
  B(w-.25,.031,.14,w,6.62,3.15,brick);
  // The close-set attic lights are set into a masonry upstand. Keep
  // the rear parapet and the rooftop plant at their existing elevations.
  const copper=mat(0x305b48,.416),cap=mat(0xb29471,.0212);
  B(.016,.016,10.74,w-.018,.554,13.642,brick);
  for(const a of [.019,w-.37])B(a,.518,10.723,a+.357,2.965,13.441,brick);
  let start=0;
  for(const u of [3.006,7.244,11.537]){
    const l=u-.316,r=u+.316;
    B(start,-.067,8.692,l,.024,10.743,brick);
    B(l,-.067,8.692,r,.029,10.089,brick);
    B(l,-.067,10.691,r,.029,10.743,brick);
    B(l-.034,-.085,10.064,r+.034,-.023,10.112,cap);
    for(const x of [l,r])B(x-.031,-.082,10.11,x+.031,.035,10.699,ivory);
    panel(l,r,-.019,10.113,10.694,glazing(-7));
    B(l+.024,-.007,10.109,r-.024,.01,10.722,ink);
    for(const dx of [-.093,.093])B(u+dx-.014,-.037,10.089,u+dx+.014,.017,10.693,lead);
    start=r;
  }
  B(start,-.067,8.692,w,.024,10.743,brick);
  for(const [z,d,h,c]of [[10.699,.131,.107,ivory],[10.806,.242,.25,cap],[11.056,.265,.063,ivory],
    [11.118,.074,.128,lead],[11.684,.127,.089,copper],[11.778,.169,.118,brick],[11.896,.229,.148,lead],
    [12.044,.312,.187,copper],[12.229,.426,.097,ivory],[12.517,.523,.173,cap],[12.69,.612,.071,ivory]])
    B(-.005,-d,z,w+.005,.126,z+h,c);
  for(let j=0;j<29;j++)B(.126+j*.493,-.459,12.326,.28+j*.493,-.063,12.519,cap);
  for(const [l,r]of [[.261,4.014],[4.271,10.243],[10.512,w-.265]]){
    B(l-.061,-.067,11.269,r+.061,.046,11.642,lead);
    B(l,-.089,11.31,r,.017,11.601,copper);
  }
  for(const [a,b,t]of [[.025,w-.025,13.603],[4.414,10.073,14.007],[6.27,8.241,14.312]]){
    B(a,-.016,12.783,b,.527,t,brick);
    B(a,-.073,t,b,.538,t+.142,copper);
  }
  B(.021,.04,10.75,w-.025,30.43,10.865,lead);
  B(.16,.19,10.831,w-.16,30.31,10.98,ash);
  B(2.15,5.53,10.91,6.236,9.74,12.15,lead);
  for(let i=0;i<6;i++)B(2.29,5.51,11.148+i*.124,6.14,5.59,11.219+i*.124,zinc);
  room(.23,3.74,'lobby',3.132,1.72,wine);
  room(10.34,14.28,'lobby',3.164,12.241,wine);
  for(const [a,b] of [[.16,1.28],[3.499,4.442],[9.78,11.21],[13.641,w-.15]])B(a,-.035,.16,b,.41,3.194,brick);
  for(const x of [2.36,12.386])door(x,.25,.185,2.267,2.753,wine);
  const f=new Wall(0,1);
  f.glass(4.45,8.32,.21,1.039,3.044,3,.066,0xdad9c9);
  f.doors(9.032,.214,.178,1.35,2.243,0xe6deda,1);
  B(4.416,.02,.151,8.39,.55,1.041,ink);
  for(const t of [4.15,10.07])B(t-.112,-.142,5.287,t+.137,.03,8.533,ivory);
  B(3.781,-.211,8.39,10.471,.117,8.68,ivory);
  for(let i=0;i<10;i++)B(3.95+i*.662,-.158,8.23,4.141+i*.662,.04,8.39,ivory);
  // Original geometric street-art study in the mural's colour bands.
  // No image plane or traced illustrations. Keep clear of both sets of doors.
  const hues=[0x275583,0x893965,0x138e8c,0xffc132,0xd4562e,0x537737,0xef686d,0xfce6a9].map(c=>mat(c));
  let t=573;
  const noise=()=>((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296);
  const choose=()=>hues[Math.floor(noise()*8)];
  for(const [a,b,l,h,c] of [
    [.15,w-.15,3.193,5.45,0xe9aa45],[.22,4,5.45,7.86,0xf1d78f],
    [10.22,14.19,5.45,7.81,0xf0d78e],[4.32,9.92,7.32,8.19,0xf5d88d],
    [.16,1.28,.16,3.193,0x334758],[3.499,4.442,.16,3.193,0x31455f],
    [9.78,11.21,.16,3.193,0x3f414b],[13.641,w-.15,.16,3.193,0x304458],[4.416,8.39,.16,1.041,0x293750]
  ]){
    panel(a,b,-.048,l,h,mat(c));
    const width=b-a,height=h-l;
    // Uneven overlapping cut-paper patches rimmed with black, then
    // wandering ribbons of paint. Keep all strokes inside each pier.
    for(let i=0;i<width*height*4.3;i++){
      const rx=Math.min(.08+.46*noise(),width*.47),rz=Math.min(.15+.55*noise(),height*.46);
      const x=a+rx+noise()*(width-2*rx),z=l+rz+noise()*(height-2*rz);
      const y=-.051-i*.0004,paint=choose(),n=5+Math.floor(noise()*7);
      const shape=Array.from({length:n},(_,j)=>{
        const theta=Math.PI*2*j/n,r=.38+.62*noise();
        return [rx*r*Math.cos(theta),rz*r*Math.sin(theta)];
      });
      for(const [r,yp,m] of [[1,y,ink],[.84,y-.00018,paint]]){
        const corner=j=>v(x+r*shape[j%n][0],yp,z+r*shape[j%n][1]);
        for(let j=0;j<n;j++)tri(v(x,yp,z),corner(j),corner(j+1),m);
      }
    }
    for(let j=0;j<height*3;j++){
      const phase=noise()*6.28,k=2+noise()*6;
      const line=x=>l+.09+(height-.18)*(.48+.28*Math.sin(x*k+phase)+.19*Math.cos(x*5+phase*4));
      const n=Math.ceil(width/.096),paint=choose();
      for(let i=0;i<n;i++){
        const x=a+i*width/n,u=a+(i+1)*width/n;
        for(const [r,y,m] of [[.066,-.116,ink],[.039,-.119,paint]]){
          const p=(xx,d)=>v(xx,y-.006*j,line(xx)+r*d);
          quad(p(x,-1),p(u,-1),p(u,1),p(x,1),m);
        }
      }
    }
  }
  for(const z of [3.951,4.035])B(.15,-.229,z,w-.15,-.19,z+.031,ink);
  for(const x of [2.64,7.13,11.828]){
    B(x-.397,-.386,4.936,x+.397,-.17,5.071,lead);
    B(x-.335,-.348,4.908,x+.335,-.219,4.936,lit);
  }
  B(4.19,-.261,5.461,10.036,.06,7.32,ink);
  B(4.23,-.269,6.067,9.991,-.26,6.85,wine);
  type("LEE’S",5.172,-.319,6.43,1.42,.44,white,1,.05,ink);
  type('PALACE',7.85,-.328,6.464,3.403,.947,lit,0,.059,ink,.291);
  zabardast();
  emitter(v(7.01,-.62,3.42),4.3,8,0xffcf8c,2);
}
export function venues(){
  group('Bloor Annex / 506 Hot Docs Ted Rogers Cinema');
  place(v(-433.139,640.321),X,cinema);
  group("Bloor Annex / 529 Lee's Palace and Zabardast Biryanis");
  place(v(-347.565,619.764),X.scale(-1),lee);
}
