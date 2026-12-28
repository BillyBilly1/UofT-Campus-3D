// Dominion Meteorological Building. The broad horizontal beds, narrow
// rubble courses and smooth hoodstones are distinct in the ERA close-up.
// All openings below are in the axes of the four survey lines.
import { M,B,v,rod,tri,quad,panel,glazing,pair,zinc,lead,brass,rail,emitter,boxGarden,inscription,place,X } from './fittings.js';
import { portal } from './observatory-carving.js';
import { arch,shaft } from '../circle-north-stone.js';
import { boxSection } from '../quad/core/sport.js';
import { runs } from '../quad/core/joinery.js';

const sand=new M(0xbbaa8a,.0212),ash=new M(0xc3b292,.0212),
  bed=new M(0x786b56,.0212),sill=new M(0xa18e70,.0212),mould=new M(0xb09975,.0212),
  cut=new M(0x8d7a5f,.0212),bead=new M(0xd1be96,.0212),
  trim=new M(0xd9d2bb,.0218),dark=new M(0x625e51,.0218),brick=new M(0xc79663,.0231),
  plinth=new M(0x914d36,.0231),glass=glazing(-6),day=new M(0x45423c,.0218),
  felt=new M(0x343338,.28),wood=new M(0x865438,.0218),oak=new M(0xb47b4d,.0218),
  blind=new M(0xc3b7a1,.17),light=new M(0xffe6c3,1.483),burn=new M(0xe6cba4,1.329),
  bronze=new M(0x463831,.44),pewter=new M(0x736b5d,.42),shadow=new M(0x584930,.0212),
  slate=new M(0x575354,.34),copper=new M(0x43635b,.43),amber=new M(0xe3bd87,1.72);
const stone=[0xb8a58a,0xbdac90,0xc5b295,0xb59c82,0xa99072,0xbba58a,0xaf9c83,0xa79277,0xb29e84,0xc7b697].map(c=>new M(c,.0227));
const sizes=[.486,.284,.627,.554,.363,.896,.312,.733,.615,.417,.443,.753,.587,.539,.368,.754,.502];
const beds=[.161,.178,.226,.132,.143,.196,.135,.114,.214,.186,.122,.135,.161,.155,.252,.167,.117];
const ring=(a,b,w,m)=>rod(a,b,w,m,6);

// Walls meet the side of each dressed stone return. Different lengths
// of rubble run through the same bed on either side of the window.
export function miramichi(l,r,y,z,h,open,edge=0){
  for(let j=0;z<h-.009;j++){
    const t=h-z<.244?h:Math.min(z+beds[j%beds.length],h);
    let a=l,b=r;
    if(edge&&t>12.59){
      const shrink=Math.min(.986,(t-12.59)/(h-12.59));
      a+=edge*shrink;b-=edge*shrink;
    }
    runs(a,b,z,t,open,(x,end)=>{
      // Keep the joint bed close to the outer face when rolled into the tower.
      for(let q=x;q<end-.001;q+=.517)panel(q,Math.min(end,q+.517),y,z,t,bed);
      for(let k=3*j;k<3*j+120&&x<end-.046;k++){
        let u=x+sizes[k%sizes.length]*(x===a&&j%2?.583:1);
        if(u>end-.19)u=end;
        const d=y-.047-((k+4*j)%7)*.006;
        const m=stone[(k+2*j+Math.floor(k/6))%stone.length];
        const w=u-x;
        const a0=v(x+.004,y,z+.003),b0=v(u-.005,y,z+.003),c0=v(u-.006,y,t-.004),d0=v(x+.005,y,t-.004);
        const A=v(x+Math.min(.026,w*.05),d+.012,z+.016),B0=v(u-.017,d,z+.011);
        const C=v(u-Math.min(.026,w*.04),d+.005,t-.017),D=v(x+.021,d-.006,t-.013);
        quad(A,B0,C,D,m);
        quad(a0,A,D,d0,m);quad(B0,b0,c0,C,m);
        quad(a0,b0,B0,A,cut);quad(D,C,c0,d0,m);
        x=u;
      }
    });
    z=t;
  }
}
// The steel rehabilitation sashes sit behind deep buff stone reveals.
// A leaded circle unites the two halves of the upper light.
function leaf(x,y,z,h,r,lit,roll=.3){
  const a=x-r,b=x+r,f=y+.154,d=y+2.702;
  panel(a,b,d,z,h,lit?burn:day);
  B(a-.042,y+.005,z,b+.042,d,z+.051,wood);
  B(a-.042,y+.01,h-.061,b+.042,d,h+.024,lit?burn:day);
  for(const t of pair){
    const q=x+t*r;
    B(q,y-.119,z,q+t*.177,y+.397,h,mould);
    B(q,y+.382,z,q+t*.08,d,h,brick);
    B(q,y+.363,z,q+t*.084,d,z+.224,plinth);
    B(q-t*.012,f-.092,z,q-t*.077,f+.023,h,trim);
    B(q,f-.067,z,q-t*.016,f+.072,h,dark);
  }
  panel(a+.069,b-.069,f,z+.037,h-.038,glass);
  if(roll>0){
    const k=h-(h-z)*roll;
    panel(a,b,f+.111,k,h-.057,lit&&roll>.41?burn:blind);
    B(a+.035,f+.098,k-.021,b-.036,f+.139,k+.013,dark);
  }
  B(a-.033,y-.203,z-.174,b+.046,y+.263,z-.035,cut);
  B(a-.06,y-.254,z-.062,b+.066,y+.29,z+.032,ash);
  B(a+.013,y+.25,z+.018,b-.023,y+.534,z+.088,oak);
  B(a+.041,y+.61,z+.105,b-.083,y+1.431,z+.189,wood);
  B(a+.064,y+.664,z+.168,a+.144,y+1.342,z+.496,bronze);
  for(let j=0;j<3;j++){
    const u=x-.121+j*.106;
    B(u,y+.716,z+.185,u+.086,y+.973,z+(j===0?.495:.441),j===0?pewter:j===1?plinth:wood);
  }
  if(lit)B(x-.289,y+1.148,h-.138,x+.296,y+1.205,h-.08,light);
}
function dressed(x,z,h,r,upper,lit,roll){
  const a=x-r,b=x+r;
  leaf(x,0,z,h,r,lit,roll);
  const bar=z+(h-z)*(upper?.583:.326);
  B(a+.043,.049,bar-.053,b-.046,.167,bar+.038,trim);
  B(a+.042,.038,bar-.054,b-.045,.075,bar-.038,dark);
  for(const k of [z+.067,h-.083])B(a,.04,k-.034,b,.157,k+.032,trim);
  B(a-.271,-.135,h-.036,b+.273,.21,h+.242,mould);
  if(!upper){
    // At grade the transom is a stone lintel with a separate rectangular
    // light above, a second stepped lintel and a drip on the front edge.
    B(a-.28,-.152,h-.789,b+.278,.061,h-.597,sill);
    B(a,-.191,h-.789,b,.127,h-.746,ash);
    B(a+.031,.003,h-.822,b-.03,.118,h-.779,trim);
    B(a+.034,.013,h-.621,b-.034,.119,h-.54,trim);
    B(a-.219,-.181,h-.039,b+.222,-.069,h+.034,sand);
  }else{
    const mid=h-.276;
    for(const dir of pair){
      const x0=x+r*dir;
      const at=(u,d,t)=>v(x0-dir*u,d,h-t);
      tri(at(0,-.149,0),at(.271,-.149,0),at(0,-.149,.303),sand);
      tri(at(0,-.149,.303),at(.271,-.149,0),at(0,-.149,0),sand);
      for(const j of [0,.057]){
        const p=t=>at((.308-j)*Math.sin(t),-.158-j,.338*Math.cos(t));
        for(let i=0;i<7;i++)ring(p(i*Math.PI/14),p((i+1)*Math.PI/14),.026,j?sill:sand);
      }
      const a0=v(x0-dir*.071,.04,h-.353),b0=v(x0-dir*.334,.04,h-.084);
      ring(a0,b0,.027,trim);
    }
    const pt=t=>v(x+.133*Math.cos(t),.061,mid+.134*Math.sin(t));
    for(let j=0;j<18;j++)ring(pt(j*Math.PI/9),pt((j+1)*Math.PI/9),.016,trim);
    B(x-.017,.042,bar,x+.016,.109,mid-.12,trim);
    B(x-.023,.046,mid+.126,x+.023,.122,h,trim);
  }
}
function couple(x,y,z,h,r,d){
  const a=x-r,b=x+r;
  leaf(x,y,z,h,r,false,.071);
  B(a+.051,y+.04,z+.645,b-.051,y+.154,z+.729,trim);
  for(let k=0;k<18;k++){
    const pt=(j,t)=>v(x+r*Math.cos(j*Math.PI/18),y+t,h+d*Math.sin(j*Math.PI/18));
    const P=pt(k,0),Q=pt(k+1,0);
    tri(v(x,y+.154,h),pt(k,.154),pt(k+1,.154),glass);
    quad(P,Q,pt(k+1,.159),pt(k,.159),cut);
    if(k!==8&&k!==9)quad(P,v(P.x,P.y,h+d),v(Q.x,Q.y,h+d),Q,mould);
  }
  arch(x,y-.231,h,r,d,.155,.327,sill,13);
  arch(x,y-.252,h,r+.176,d+.176,.043,.196,ash,15);
  arch(x,y+.04,h,r-.051,d-.049,.059,.132,trim,16);
  panel(a,b,y+1.147,h-.005,h+d,day);
}
function arcade(row,y,z,h,r,d,pitch){
  const w=(row-1)*pitch*.5+r;
  for(let j=0;j<row;j++){
    const x=(j-(row-1)/2)*pitch;
    couple(x,y,z,h,r,d);
    for(const t of pair){
      const a=x+t*r;
      B(a,y-.216,z,a+.268*t,y+.056,h+.037,sill);
      B(a,y-.202,h,a+.289*t,y+.082,h+d+.279,sand);
    }
    B(x-r,y-.184,h+d,x+r,y+.084,h+d+.276,mould);
    for(const t of pair){
      const q=x+t*r;
      tri(v(q,y-.189,h+d),v(q-.301*t,y-.189,h+d+.267),v(q+.264*t,y-.189,h+d+.267),sand);
      tri(v(q+.264*t,y-.189,h+d+.267),v(q-.301*t,y-.189,h+d+.267),v(q,y-.189,h+d),sand);
    }
  }
  for(let i=0;i<=row;i++){
    const x=(i-row/2)*pitch;
    shaft(x,y-.311,z-.014,h-.013,row===2?.061:.094,sand);
    for(const b of [h-.227,h-.179,z+.103,z+.147])rod(v(x,y-.311,b),v(x,y-.311,b+.025),row===2?.079:.119,cut,9);
    for(const t of pair){
      ring(v(x-.038*t,y-.399,h-.188),v(x-.103*t,y-.431,h-.098),.021,bead);
      ring(v(x-.103*t,y-.428,h-.101),v(x-.067*t,y-.438,h-.072),.016,sand);
    }
  }
  B(-w-.257,y-.369,z-.128,w+.257,y+.066,z+.006,cut);
  B(-w-.296,y-.416,z-.059,w+.296,y+.097,z+.018,ash);
  for(let j=-w-.205;j<w+.245;j+=.081){
    const a=v(j,y-.378,z-.063),b=v(j+.069,y-.378,z-.063),c=v(j+.033,y-.402,z-.128);
    tri(b,a,c,bead);
  }
}
function lintelBand(a,b,z,h,r){
  B(a-r-.231,-.169,z-.193,b+r+.239,.087,z-.056,sill);
  B(a-r-.277,-.216,z-.094,b+r+.263,.085,z-.046,mould);
  for(let j=0;j<3;j++){
    const x=a+(j+.5)*(b-a)/3;
    for(const k of [z+.36,z+1.168,h-.612]){
      B(x-.298,-.137,k,x+.298,.013,k+.273,mould);
      B(x-.284,-.169,k+.189,x+.299,-.132,k+.241,sand);
    }
  }
}
const northBays=[4.288,6.324,8.367,10.413],westBays=[1.663,4.169,7.487,10.814,14.273,16.901];
const northBlinds=[[.28,.074,.17,.327],[.027,.236,.128,.148],[.036,.111,.218,.234],[.294,.352,.077,.218]];
const windows=(p)=>p.flatMap(x=>[[x-.679,x+.679,2.071,5.448],[x-.732,x+.732,7.178,9.863]]);
function cornice(a,b){
  B(a,-.181,10.624,b,.179,10.923,sill);
  B(a,-.236,10.909,b,.128,11.081,sand);
  B(a,-.271,11.061,b,.117,11.336,mould);
  const n=Math.round((b-a)/.526);
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*(b-a)/n;
    B(x-.098,-.394,10.952,x+.101,-.183,11.318,sill);
    B(x-.116,-.409,11.209,x+.121,-.132,11.363,ash);
    B(x-.067,-.424,11.041,x+.069,-.382,11.188,cut);
  }
  for(const [z,d,h,m] of [[11.337,.443,.088,sand],[11.425,.411,.081,copper],[11.504,.495,.076,lead],
    [11.574,.564,.115,bronze],[11.687,.592,.074,copper],[11.758,.527,.095,bronze]])B(a,-d,z,b,.44,z+h,m);
}
function northGable(){
  const openings=[[-1.134,1.134,1.56,4.917]];
  for(const x of [-1.142,0,1.142])openings.push([x-.367,x+.367,7.582,9.585]);
  for(const x of [-.412,.412])openings.push([x-.281,x+.281,12.117,13.439]);
  miramichi(-3.159,3.159,-.195,.13,10.053,openings);
  miramichi(-2.91,2.91,-.205,10.048,14.967,openings,2.78);
  for(const t of pair){
    const X=x=>x*t;
    B(X(2.81),-.177,.128,X(3.151),.038,10.047,cut);
    B(X(2.668),-.176,10.04,X(2.921),.038,12.574,sill);
    for(let i=0;i<26;i++){
      const z=.294+i*.394;
      const x=i>=24?2.888:3.129;
      B(X(x-(i%2?.318:.173)),-.334,z,X(x+.064),.026,z+.385,i%3?sand:mould);
    }
    B(X(2.547),-.287,12.367,X(3.044),.099,12.707,sill);
    B(X(2.501),-.351,12.666,X(3.067),.116,12.827,ash);
    B(X(2.73),-.357,12.113,X(3.04),.041,12.409,mould);
    const a=v(X(2.646),-.337,12.742),b=v(X(.26),-.337,14.857);
    boxSection(a,b,.178,.397,sill);
    boxSection(a.add(v(0,-.026,.117)),b.add(v(0,-.026,.117)),.065,.475,bronze);
    const E=v(X(2.853),-.341,12.622);
    rod(E,E.add(v(0,-.083,0)),.124,mould,15);
    rod(E.add(v(0,-.08,0)),E.add(v(0,-.126,0)),.078,sill,15);
    for(const z of [9.918,10.121])B(X(2.72),-.359,z,X(3.182),.063,z+.136,ash);
    cornice(Math.min(X(2.919),X(13.61)),Math.max(X(2.919),X(13.61)));
  }
  B(-.398,-.342,14.591,.394,.08,15.023,ash);
  B(-.424,-.381,14.962,.424,.112,15.064,mould);
  tri(v(-.431,-.387,15.039),v(.432,-.387,15.039),v(0,-.387,15.301),bronze);
  arcade(3,-.269,7.582,9.126,.367,.459,1.142);
  arcade(2,-.236,12.117,13.098,.281,.341,.824);
}
function stairs(){
  for(let j=0;j<9;j++){
    const y=-3.928+j*.374,h=.33+.156*j;
    B(-1.924,y,.088,1.924,.016,h-.043,cut);
    for(const a of [-1.879,-.63,.624])B(a,y-.012,h-.048,a+1.243,y+.427,h,sand);
    B(-1.87,y-.029,h-.038,1.861,y+.022,h-.009,ash);
  }
  B(-1.926,-.94,.107,1.924,.271,1.566,bed);
  for(let j=0;j<6;j++)B(-1.908+j*.636,-.937,1.544,-1.278+j*.636,.142,1.578,sand);
  for(const dir of pair){
    const X=u=>dir*u;
    B(X(1.789),-4.094,.153,X(2.248),-.254,.962,sill);
    for(let j=0;j<9;j++){
      const y=-4.013+j*.376,h=.919+.155*j;
      B(X(1.797),y,.148,X(2.244),-.358,h,sill);
      B(X(1.803),y-.016,.362,X(2.249),y+.346,h-.019,mould);
    }
    const p=v(X(2.022),-4.027,1.047),q=v(X(2.022),-.744,2.364);
    boxSection(p,q,.241,.501,ash);boxSection(p.add(v(0,.014,.083)),q.add(v(0,.014,.083)),.133,.538,mould);
    B(X(1.766),-4.16,.128,X(2.289),-3.908,.933,mould);
    B(X(1.738),-4.226,.746,X(2.317),-3.903,.823,sill);
    B(X(1.738),-4.218,1.024,X(2.301),-3.891,1.103,ash);
    for(const t of pair){
      boxSection(v(X(2.024+t*.277),-4.08,1.095),v(X(2.024),-4.082,1.186),.054,.291,sand);
      boxSection(v(X(2.024+t*.089),-4.225,.918),v(X(2.024),-4.226,.965),.023,.028,cut);
    }
    for(const j of [0,3,6,8]){
      const h=.337+j*.156,y=-3.727+j*.374;
      rod(v(X(1.672),y,h-.014),v(X(1.672),y,h+.942),.027,bronze,9);
      rod(v(X(1.672),y,h-.006),v(X(1.672),y,h+.067),.066,metalTrim,10,.042);
      rod(v(X(1.672),y,h+.823),v(X(1.672),y,h+.898),.044,metalTrim,8);
    }
    const a=v(X(1.672),-3.888,1.217),b=v(X(1.672),-.722,2.533);
    boxSection(a,b,.061,.084,bronze);boxSection(a.add(v(0,0,.041)),b.add(v(0,0,.041)),.023,.091,pewter);
    ring(a,a.add(v(0,-.093,-.098)),.038,bronze);
  }
}
const metalTrim=new M(0x605240,.41);
function north(){
  for(const dir of pair){
    const bays=northBays.map(k=>k*dir);
    const a=Math.min(3.151*dir,13.504*dir),b=Math.max(3.151*dir,13.504*dir);
    const x=bays[0],u=bays[3];
    miramichi(a,b,0,.108,11.072,windows(bays));
    for(let i=0;i<4;i++){
      dressed(bays[i],2.071,5.448,.679,false,dir===-1?i<2:i===2,northBlinds[dir<0?0:1][i]);
      dressed(bays[i],7.178,9.863,.732,true,dir===1?i===3:i>=2,northBlinds[dir<0?2:3][i]);
    }
    lintelBand(Math.min(x,u),Math.max(x,u),2.071,5.448,.682);
    lintelBand(Math.min(x,u),Math.max(x,u),7.178,9.863,.735);
    B(a,-.11,1.54,b,.171,1.72,sill);
    B(a,-.154,1.71,b,.191,1.744,ash);
    B(Math.min(2.901*dir,3.164*dir),-.028,9.862,Math.max(2.901*dir,3.164*dir),.247,11.24,sand);
  }
  northGable();
  portal();
  stairs();
}
function rear(){
  // The old round opening and two sidelights remain visible from the
  // glazed link. The wall is now inside the link, unlike the side bays.
  const bays=[-10.856,-8.303,-5.976,-3.976,3.981,5.952,8.314,10.826];
  const slots=windows(bays);
  slots.push([-.843,.843,.154,4.379],[-2.164,-1.348,1.119,3.266],
    [1.348,2.164,1.119,3.266],[-1.068,1.068,6.734,9.877]);
  miramichi(-13.683,13.683,0,.112,11.633,slots);
  for(const [j,x] of bays.entries()){
    dressed(x,2.071,5.448,.679,false,j===2||j===5,.217);
    dressed(x,7.178,9.863,.732,true,j===1||j===6,.071);
  }
  B(-.841,.071,.14,.841,.213,2.614,wood);
  rod(v(0,.061,1.869),v(0,.017,1.869),.231,brass,22);
  rod(v(0,.021,1.869),v(0,.01,1.869),.196,lead,22);
  ring(v(.618,-.049,1.082),v(.618,-.049,1.663),.025,zinc);
  B(-.937,-.184,2.584,.937,.299,2.779,sand);
  couple(0,-.036,2.759,3.536,.843,.843);
  for(const s of pair){
    couple(s*1.756,-.047,2.093,2.858,.408,.408);
    leaf(s*1.756,0,1.119,2.054,.408,false,.012);
    B(s*.844,-.139,.121,s*1.072,.132,2.681,sill);
    for(const h of [2.86,8.536]){
      rod(v(1.216*s,-.374,h-.35),v(1.216*s,-.374,h+.32),.054,amber,9);
      emitter(v(1.216*s,-.49,h),3.266,13,0xffdeaf);
    }
  }
  couple(0,0,6.734,8.809,1.068,1.068);
  cornice(-13.698,13.702);
}
function side(w,east){
  // The round tower interrupts Devonshire: the windows at its two
  // shoulders have different axes from those on the side lane.
  const bays=east?[1.623,4.094,w-4.163,w-1.664]:westBays;
  const openings=windows(bays);
  miramichi(0,w,.007,.093,11.824,openings);
  B(.012,-.121,1.517,w,.104,1.699,sill);
  B(.014,-.164,1.698,w,.118,1.746,sand);
  cornice(-.137,w+.116);
  for(const [j,x] of bays.entries()){
    dressed(x,2.071,5.448,.679,false,j===0||j===3,east?.27:.226);
    dressed(x,7.178,9.863,.732,true,j===1||j===4,j===2?.414:.061);
  }
  for(const x of [.288,w-.289]){
    rod(v(x,-.178,.185),v(x,-.178,11.356),.075,bronze,9);
    for(const z of [1.173,3.354,6.115,8.46,10.674])rod(v(x,-.178,z),v(x,-.178,z+.051),.098,pewter,9);
    B(x-.105,-.286,10.906,x+.123,-.049,11.352,bronze);
    B(x-.144,-.31,11.284,x+.146,-.018,11.417,copper);
  }
}
export function elevation(w,i){
  if(i===2)return north();
  if(i===0)return rear();
  side(w,i===1);
}

// Two open returns frame the north walk. Granite posts have a tapered
// shoulder and rounded caps, with the dark house number facing out.
const granite=new M(0xc1b9b4,.023),gate=new M(0x201f21,.36),gateHead=new M(0x343232,.42),
  yew=new M(0x374332,.19),juniper=new M(0x465532,.23),bud=new M(0x748353,.17);
function pier(x,number){
  const f=(z,r)=>[
    v(x-r,611.715-r,z),v(x+r,611.715-r,z),v(x+r,611.715+r,z),v(x-r,611.715+r,z)];
  const w=number?.256:.173,h=number?2.004:1.879;
  B(x-w,611.715-w,.078,x+w,611.715+w,h-.101,granite);
  const low=f(h-.123,w),high=f(h+.068,w*.876);
  for(let j=0;j<4;j++){
    const k=(j+1)%4;
    quad(low[j],low[k],high[k],high[j],granite);
  }
  B(x-w*.91,611.715-w*.91,h+.061,x+w*.91,611.715+w*.91,h+.127,granite);
  for(let j=0;j<6;j++){
    const a=j*Math.PI/12,b=(j+1)*Math.PI/12;
    const p=u=>v(x,611.715,h+.127+w*.885*Math.sin(u));
    rod(p(a),p(b),w*.912*Math.cos(a),granite,14,Math.max(.003,w*.912*Math.cos(b)));
  }
  if(number)place(v(x,611.715+w),X.scale(-1),()=>inscription('315',-.16,-.013,1.565,.326,.161,gate));
}
function openLeaf(x,dir){
  const y=611.489;
  for(let j=0;j<17;j++){
    const u=j/16;
    const b=y-u*1.803;
    const q=1.901+.329*(1-u)**3;
    B(x-.013,b-.014,.298,x+.013,b+.014,q,gate);
    rod(v(x,b,q-.025),v(x,b,q+.064),.034,gateHead,6,.004);
    if(j>0)boxSection(v(x,b,q-.093),v(x,b+1.803/16,1.808+.329*(1-u+1/16)**3),.056,.041,gate);
  }
  for(const h of [.362,1.457])B(x-.023,y-1.84,h,x+.022,y+.026,h+.048,gate);
  for(const r of [.768,1.578])rod(v(x+dir*.163,y+.114,r),v(x,y,r),.039,gateHead,8);
  B(x-.031,y-1.837,.224,x+.033,y-1.784,1.991,gate);
  rod(v(x,y-1.811,1.974),v(x,y-1.811,2.081),.063,gateHead,8,.016);
}
export function gates(){
  for(const [a,b,n] of [[542.535,554.437,4],[558.869,575.662,5]]){
    rail(a,b,611.713,.205,1.69,gate);
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*i/n;
      pier(x,x>554&&x<560);
    }
    for(let j=0;j<Math.ceil((b-a)/.146);j++){
      const x=a+(b-a)*j/Math.ceil((b-a)/.146);
      rod(v(x,611.718,1.704),v(x,611.718,1.834),.026,gateHead,5,.002);
      B(x-.02,611.695,1.663,x+.02,611.736,1.708,gateHead);
    }
    B(a,611.697,1.476,b,611.737,1.513,gate);
    boxGarden(a,b,609.64,sill);
    B(a+.061,609.412,.324,b-.088,610.253,.962,yew);
    const nhedge=Math.floor((b-a)/.32);
    for(let j=0;j<nhedge;j++){
      const x=a+(j+.5)*(b-a)/nhedge;
      const h=1.303+.081*Math.sin(j*1.187);
      rod(v(x,609.78,.843),v(x,609.76,h),.573,j%4?yew:juniper,8,.372);
      for(const s of pair){
        const t=609.79+.303*s;
        rod(v(x,t,.918),v(x+.036*s,t+.071*s,h-.108),.248,j%3?juniper:yew,7,.172);
        rod(v(x,t,h-.271),v(x+.049,t-.083,h+.089),.142,j%4?yew:bud,6,.106);
      }
    }
  }
  openLeaf(554.802,-1);openLeaf(558.527,1);
  // A long black sign is carried by two separate metal posts behind
  // the iron railing. Its lettering clears the line of the spearheads.
  place(v(571.399,611.271),X.scale(-1),()=>{
    for(const x of [.223,5.462])B(x-.04,-.049,.173,x+.041,.052,2.43,gate);
    B(0,-.116,2.044,5.703,.038,2.533,gate);
    B(-.013,-.13,2.52,5.715,.041,2.552,gateHead);
    inscription('MUNK SCHOOL OF GLOBAL AFFAIRS',.205,-.128,2.196,5.302,.178,trim);
  });
}
