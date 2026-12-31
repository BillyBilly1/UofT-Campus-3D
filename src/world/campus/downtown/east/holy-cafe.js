// The eastern gallery, chapel over the cafe and staggered east porch.
// The west-facing nave and both transepts are in separate modules.
import {
  M,v,B,quad,tri,span,pole,rod,tube,strip,slab,TAU,group,white,aluminium,nickel,
  brass,bronze,concrete,steel,warm,led,type,
} from './construction.js';
import {
  buff,light,weather,burnt,stone,cream,rock,flash,slate,lead,ivory,iron,chalk,paper,crimson,
  trim,inner,drip,rubble,end,bed,skin,panel,recess,lancet,sill,stainedWindow,
  archOrder,archPoint,ribbon,frame,feldspar,
} from './holy-work.js';
import { pier } from './holy-nave.js';
import {
  crossEast as E,south as S,ridge,edge,chancelEnd as D,naveWidth,plaza,
} from './holy-plan.js';
const shadow=new M(0x483f37,.326),dust=new M(0x827461,.0231),
  ochre=new M(0xa18453,.439),deep=new M(0x384250,.444),sand=new M(0xbeb2a1,.0212),
  pane=new M(0x7c8584,-7.47),calm=new M(0x697272,.427);
const width=44.928-E,low=7.838,peak=12.337,far=-20.593,centre=E+width/2;
function lancets(x,z,n,w,s,h,heights) {
  const line=w/n;
  for(let j=0;j<n;j++){
    const a=x-w*.5+j*line,u=a+line*.5;
    const k=heights[j],r=.423*line;
    skin(a,u-r,z,h);skin(u+r,a+line,z,h);
    recess(u,r,z,s+k,r*1.763,h,buff,0,.461,.031);
    lancet(u,z,s+k,r,r*1.763,1,0,118+j,{depth:.172,frame:feldspar});
    for(const t of [-1,1])B(u+t*r-.046,-.073,z,u+t*r+.045,.044,s+k,feldspar);
    ribbon(u,s+k,r,r*1.763,-.036,r+.078,r*1.763+.078,-.04,feldspar);
    for(let i=0;i<8;i++){
      const y=z+.073+(s+k-z-.164)*i/7;
      const q=v(u-r+.081,.109,y),p=v(u+r-.081,.109,y+.249);
      tube(q,p,.009,lead,4);tube(v(q.x,q.y,p.z),v(p.x,p.y,q.z),.009,lead,4);
    }
  }
  B(x-w*.5-.043,-.076,z-.097,x+w*.5+.043,.103,z+.013,sand);
}
function gable(w,z,t){
  const a=v(0,0,z),b=v(w,0,z),c=v(w*.5,0,t),d=v(0,.393,0);
  tri(a,b,c,buff);tri(b.add(d),a.add(d),c.add(d),inner);
  for(const p of [a,b]){
    tube(p,c,.042,slate,6);
    tube(p.add(v(0,.081,.069)),c.add(v(0,.081,.069)),.031,flash,6);
  }
}
function southCafe() {
  group('19 Trinity Square • Chapel, cafe and pointed east porch');
  span([E,far],[44.928,far],w=>{
    const x=w*.5,r=1.128;
    skin(0,x-r,.165,4.257);skin(x+r,w,.165,4.257);
    skin(x-r,x+r,.165,1.326);
    lancets(x,1.326,4,2*r,3.235,4.257,[0,.079,.091,.012]);
    sill(0,w,4.193,0,.713);
    // The upper four-light strip has raised central lancets. Carry the
    // brick backing around the heads all the way up into the gable.
    const g=u=>peak-Math.abs(u-x)*(peak-low)/x;
    const z0=g(x-r)-.112;
    for(const [l,q]of [[0,x-r],[x+r,w]]){
      skin(l,q,4.246,low);
      const p=l===0?q:l;
      tri(v(l,0,low),v(q,0,low),v(p,0,z0),buff);
      tri(v(q,.467,low),v(l,.467,low),v(p,.467,z0),inner);
      const a=v(l,0,Math.min(g(l),l===0?low:z0)),b=v(q,0,Math.min(g(q),q===w?low:z0));
      const c=v(p,0,g(p));
      tri(a,b,c,buff);
    }
    skin(x-r,x+r,4.248,5.696);
    lancets(x,5.696,4,r*2,7.985,z0,[0,.937,.944,.019]);
    const a=v(x-r,0,z0),b=v(x+r,0,z0),c=v(x,0,peak);
    tri(a,b,c,buff);tri(a,v(x,0,peak),v(x-r,0,g(x-r)),buff);
    tri(c,b,v(x+r,0,g(x+r)),buff);
    for(let j=0;j<5;j++){
      const h=8.596+j*.107;
      const R=.401-.061*j;
      quad(v(x-R,-.018,h),v(x+R,-.018,h),v(x+R-.042,-.018,h+.113),v(x-R+.042,-.018,h+.113),feldspar);
    }
    rod(v(x,-.023,8.783),v(x,-.041,8.783),.121,stone,8);
    rubble(0,w,.182,.554,-.021,113);
    B(1.11,-.071,.239,1.532,.012,.474,trim);
    B(w-1.043,-.093,.241,w-.576,.042,.596,lead);
    for(const p of [v(x,0,peak),v(x-.014,-.136,peak+.043)]) {
      tube(p,v(0,p.y,low),.041,flash,6);
      tube(p,v(w,p.y,low),.041,flash,6);
    }
    B(x-.043,-.106,peak-.123,x+.048,.042,peak+.639,stone);
    B(x-.239,-.102,peak+.314,x+.247,.036,peak+.415,stone);
  });
  span([E,S],[E,far],w=>{
    skin(0,w,.166,low);
    rubble(0,w,.151,.699,-.023,43);
    for(const h of [1.885,4.101])sill(0,w,h);
    pier(1.624,7.969,1,false);pier(w-.556,7.975,1,false);
    B(0,-.228,low-.114,w,.049,low+.031,flash);
    tube(v(w-.824,-.166,.212),v(w-.824,-.166,low),.076,iron,8);
  });
}
function porchSign(X){
  span([X,far],[X,-14.139],w=>{
    const gold=new M(0xc7984f,.493),metal=new M(0x414449,.438),
      edge=new M(0x2f3439,.369),face=new M(0x4d5156,.429);
    const z=4.263;
    B(.069,-.034,z-.179,w-.024,.168,z+.212,metal);
    B(.091,-.047,z-.164,w-.062,-.029,z+.187,face);
    for(const h of [z-.212,z+.197])B(.047,-.066,h,w-.008,.174,h+.044,edge);
    for(const u of [.102,w-.068]) B(u-.023,-.071,z-.195,u+.022,.158,z+.253,edge);
    for(const q of [.051,.882,.973]) {
      const x=q*w;
      B(x-.123,.016,z+.209,x+.114,.128,z+.273,metal);
      B(x-.082,.022,z+.233,x+.065,.144,z+.269,edge);
    }
    const height=z+.021;
    for(const [s,a,b,italic]of [
      ['The',.489,1.102,true],['CHURCH',1.216,2.547,false],['of the',2.65,3.564,true],
      ['HOLY TRINITY',3.673,5.525,false],['1847',5.615,6.11,false],
    ]){
      type(s,(a+b)/2,-.094,height,b-a,italic?.214:.179,gold,italic?1:2,.048,bronze,italic?.337:.023,italic?-.024:.012);
    }
    for(const k of [-1,1]){
      const u=k===1?w-.036:.073;
      B(u-.044,-.028,3.731,u+.034,.132,4.489,edge);
      B(u-.061,-.053,4.016,u+.057,.198,4.216,metal);
      const curve=t=>v(u-k*(.139+.119*Math.cos(t)),-.029,3.957+.108*Math.sin(t));
      for(let i=0;i<9;i++)tube(curve(.911+i*.518),curve(.911+(i+1)*.518),.021,metal,6);
      tube(v(u,-.018,3.766),v(u-.311*k,-.018,4.079),.022,edge,6);
      B(u-.067,.094,4.044,u+.061,k<0?2.119:.594,4.133,metal);
      if(k<0){
        tube(v(u,.146,4.122),v(u,2.021,4.596),.039,iron,6);
        tube(v(u,.062,3.761),v(u,.412,3.638),.062,edge,5);
      }else{
        tube(v(u,.112,3.782),v(w+.081,.069,3.693),.02,steel,6);
        B(u-.058,-.03,3.327,u+.076,.13,4.106,metal);
        B(u-.088,-.047,3.779,u+.082,.151,3.817,edge);
      }
    }
    B(.912,.051,z-.226,.949,.136,z-.116,metal);
    tube(v(.932,.089,z-.216),v(.932,.341,3.654),.017,iron,6);
    B(.866,.253,3.61,1.078,.368,3.679,trim);
    B(.874,.258,3.669,1.059,.365,3.694,warm);
  });
}
function notice(x,r,z) {
  const panelGrey=new M(0x53585c,.43),paper=new M(0xc1ac21,.318),
    red=new M(0x782528,.392);
  B(x-r+.019,.056,z+.192,x+r-.012,.193,z+.914,panelGrey);
  B(x-r+.036,.032,z+.203,x+r-.03,.061,z+.891,lead);
  B(x-r+.057,.022,z+.226,x+r-.048,.043,z+.864,paper);
  type('TRINITY SQUARE CAFE',x,.008,z+.784,2*r-.189,.073,red,3,.016,bronze);
  // Historical service sign, transcribed only where the dated reference
  // is legible. Fine contact line omitted rather than inventing a number.
  for(const [i,line]of [
    'OPEN MONDAY TO FRIDAY 11:30 TO 2:30 FOR LUNCH','HEALTHY AFFORDABLE MEALS',
    '& BAKED GOODS MADE ON SITE DAILY','BY THE STAFF & PARTICIPANTS',
    'OF TRINITY SQUARE, A REGISTERED CHARITY',
  ].entries()){
    const w=[.881,.459,.591,.49,.731][i];
    type(line,i?x-.34+w*.5:x,.012,z+[.707,.609,.549,.49,.429][i],w,.034,iron,2,0);
  }
  for(let j=0;j<4;j++) {
    const u=x-.39+j*.167;
    panel(u,u+.108+j*.011,.012,z+.303,z+.313,red);
  }
  for(const u of [x-r+.093,x+r-.084]){
    B(u-.019,.113,z,u+.022,.151,z+.248,nickel);
    B(u-.024,.142,z+.318,u+.025,.194,z+.937,steel);
  }
  for(const k of [-1,1]) {
    const a=x+k*r;
    B(a-.026,.09,z+.541,a+.026,.187,z+.703,trim);
  }
}
function cafeRoof(a,X,T,end0){
  const darkSlate=new M(0x4b4c51,.0228), ridge=new M(0x656669,.472),
    gable=new M(0x847966,.0215);
  const p=v(a-.043,far-.081,4.691),q=v(X+.103,far-.085,3.266),
    t=v(0,T-far+.194,0),drop=v(0,0,-.112);
  quad(p,q,q.add(t),p.add(t),darkSlate);
  quad(q.add(drop),p.add(drop),p.add(t).add(drop),q.add(t).add(drop),trim);
  quad(p.add(drop),q.add(drop),q,p,ridge);
  quad(q.add(drop),q.add(t).add(drop),q.add(t),q,ridge);
  const base=v(p.x,p.y,3.126);
  quad(base,v(q.x,q.y,3.126),q.add(drop),p.add(drop),gable);
  quad(base.add(t),p.add(t).add(drop),q.add(t).add(drop),v(q.x,q.y,3.126).add(t),weather);
  for(let i=0;i<11;i++){
    const a=p.add(q.sub(p).scale((i+1)/11));
    tube(a,a.add(t),.011,trim,5);
    if(i>0) for(let j=0;j<7;j++) {
      const b=a.add(t.scale((j+(i%2?.81:.33))/7));
      tube(b,b.sub(q.sub(p).scale(.091)),.005,lead,4);
    }
  }
  tube(p,q,.044,ridge,6);tube(q,q.add(t),.048,trim,6);
  const e=v(a-.038,T-.114,4.519),f=v(46.476,T-.114,2.767),v1=v(0,end0-T+.073,0);
  const back=f.add(v1);
  quad(e,f,back,e.add(v1),darkSlate);
  quad(f.add(drop),e.add(drop),e.add(drop).add(v1),back.add(drop),trim);
  quad(e.add(drop),f.add(drop),f,e,lead);
  quad(f.add(drop),back.add(drop),back,f,trim);
  const d=v(0,0,.028);
  for(let i=1;i<12;i++){
    const a=e.add(f.sub(e).scale(i/12));
    tube(a,a.add(v1),.011,trim,4);
  }
  tube(f,back,.072,trim,7);
  const r=v(a-.028,T+.483,4.057),s=v(46.542,T+.537,2.998);
  const mid=s.add(v(.036,-.221,.038));
  quad(e,r,s,f,ridge);quad(f,mid,r,e,lead);
  tube(s,r,.041,ridge,7);
  tube(e,f,.03,flash,6);
  quad(v(44.911,T-.141,2.474),v(46.373,T-.141,2.474),f,e,burnt);
}
function portal() {
  // The side-facing opening is reached by two risers while the south
  // opening leads under the same roof from the level mall approach.
  const X=46.896,T=-17.546,a=44.928,g=3.213;
  span([a,far],[X,far],w=>{
    const x=w*.5,r=.699;
    skin(0,x-r,.184,g,weather,0,.269);skin(x+r,w,.184,g,weather,0,.269);
    recess(x,r,plaza,2.267,.732,g,weather,0,.268,.139);
    for(const t of [0,w-.178])end(t,.269,0,plaza,g,weather);
  });
  span([X,far],[X,T],w=>{
    const R=.591;
    for(const [i,x] of [.881,2.211].entries()){
      const z=i===0?.901:.546;
      recess(x,R,z,2.424,.611,g,weather,0,.277,.169);
      if(!i) {
        skin(x-R,x+R,.172,z,weather,0,.267);
        B(x-R-.031,-.042,z-.093,x+R+.021,.277,z+.011,stone);
        notice(x,R,z);
      }
    }
    for(const [l,r]of [[0,.291],[1.471,1.621],[2.801,w]]) {
      B(l,0,.148,r,.269,g,weather);
      B(l-.008,-.027,.138,r+.023,.286,.352,rock);
    }
    B(0,-.113,g-.048,w,.519,g+.011,trim);
  });
  const h=plaza+.318;
  span([a,far],[a,T],w=>{
    skin(0,w,.157,low,weather);
    B(1.588,-.057,h,2.821,.021,2.912,lead);
    for(let j=0;j<6;j++)B(1.62+.193*j,-.082,h+.019,1.797+.193*j,-.039,2.873,darkDoor);
    B(1.674,-.109,1.351,1.718,-.062,1.567,brass);
    B(1.624,-.089,2.022,1.958,-.08,2.353,paper);
    B(1.474,-.21,2.827,2.99,.13,3.094,drip);
    B(1.896,-.224,2.818,2.613,-.042,2.876,warm);
  });
  for(const x of [a+.301,X-.289]) {
    const d=x<a+1?1:-1;
    for(const h of [.657,.912]){
      tube(v(x,far-.017,h),v(x,far+.422,h),.018,nickel,7);
      tube(v(x,far-.017,h),v(x+d*.231,far+.052,h),.021,nickel,6);
      tube(v(x+d*.231,far+.052,h),v(x+d*.231,far+.497,h),.021,nickel,6);
      tube(v(x+d*.231,far+.497,h),v(x,far+.433,h),.021,nickel,6);
    }
  }
  B(a-.021,far-.052,3.139,X+.048,T+.102,3.201,burnt);
  B(a-.034,far-.071,3.173,X+.056,far+.027,3.235,stone);
  B(a+.153,far+.437,.128,X-.024,far+1.513,plaza+.007,stone);
  B(45.024,-19.451,plaza-.026,46.508,-19.119,plaza+.159,stone);
  for(const x of [a+.542,X-.527]){
    pole(x,far+.53,plaza-.024,1.018,.022,nickel,7);
    pole(x,far+.53,plaza-.016,plaza+.047,.058,steel,8);
    tube(v(x,far+.532,1.012),v(x,far+.056,1.012),.021,nickel,7);
  }
  tube(v(X-.524,far+.53,1.014),v(X-.435,far+1.474,1.011),.026,nickel,7);
  tube(v(X-.435,far+1.474,1.011),v(X-.331,far+1.474,.438),.021,nickel,6);
  cafeRoof(a,X,T,-14.087);
  porchSign(X);
}
const darkDoor=new M(0x493a2d,.0218),postYellow=new M(0xe5ca45,.265);
function eastCafe() {
  const end0=-14.087,end1=-7.632;
  span([44.928,-17.546],[44.928,end0],w=>skin(0,w,.17,low,burnt));
  span([44.928,far],[44.928,end0],w=>{
    B(1.041,-.086,5.262,1.838,.043,6.602,stone);
    panel(1.121,1.767,-.092,5.358,6.539,tealGlass);
    B(1.331,-.121,5.361,1.371,-.088,6.541,cream);
    B(1.092,-.803,4.979,2.125,-.086,5.851,lead);
    B(1.128,-.812,5.018,2.092,-.797,5.816,trim);
    rod(v(1.654,-.817,5.366),v(1.654,-.846,5.366),.302,drip,14);
    for(let j=0;j<8;j++){
      const t=j*TAU/8;
      tube(v(1.654,-.863,5.366),v(1.654+.268*Math.cos(t),-.863,5.366+.268*Math.sin(t)),.015,steel,5);
    }
    for(let j=0;j<22;j++){
      const p=i=>v(1.654+.313*Math.cos(TAU*i/22),-.879,5.366+.313*Math.sin(TAU*i/22));
      tube(p(j),p(j+1),.013,nickel,6);
    }
    for(const h of [4.832,4.919])B(1.003,-.817,h,2.189,.032,h+.062,trim);
    for(let j=0;j<16;j++){
      const h=5.033+.049*j;
      panel(1.204,2.066,-.871,h,h+.011,steel);
      end(1.087,-.048,-.77,h,h+.011,iron);
      end(2.128,-.778,-.063,h,h+.013,iron);
    }
    for(const x of [1.157,2.066]){
      tube(v(x,-.724,4.841),v(x,-.067,4.628),.028,iron,6);
      B(x-.039,-.134,4.53,x+.032,.031,4.924,trim);
    }
    B(0,-.173,low-.149,w,.109,low+.009,trim);
    for(const p of [1.89,2.649])tube(v(p,-.143,5.571),v(p,-.143,7.869),.029,lead,6);
  });
  span([46.328,-17.546],[46.328,end0],w=>{
    skin(0,w,.168,2.568,dust);
    B(.044,-.083,2.503,w+.038,.067,2.709,trim);
    const cx=1.674,r=.233;
    const z=1.123,s=2.093,h=.332;
    panel(cx-r,cx+r,-.028,z,s,inner);
    panel(cx-r+.023,cx+r-.023,-.033,z+.063,s,tealGlass);
    for(const k of [-1,1])B(cx+k*r-.046,-.093,z,cx+k*r+.053,.002,s,feldspar);
    for(let j=0;j<12;j++){
      const q=k=>{const [a,b]=archPoint(r,h,k/12);return v(cx+a,-.033,s+b)};
      tri(q(j),v(cx,-.033,s-.05),q(j+1),tealGlass);
    }
    archOrder(cx,s,r,h,.002,.079,.073,-.017,feldspar);
    B(cx-.336,-.134,z-.082,cx+.327,.049,z+.013,stone);
    B(cx-.018,-.061,z,cx+.016,-.026,s+.006,lead);
    const ledge=[v(cx-.327,-.18,2.389),v(cx+.327,-.18,2.389),
      v(cx+.327,.032,2.567),v(cx-.327,.032,2.567)];
    quad(...ledge,slate);
    quad(...ledge.map(p=>p.sub(v(0,0,.037))).reverse(),trim);
    B(cx-.333,-.187,2.328,cx+.332,-.153,2.393,lead);
    for(const u of [cx-.213,cx+.213])tube(v(u,-.149,2.35),v(u,-.046,2.274),.026,lead,6);
    for(const s of [-1,1]){
      tube(v(cx,-.109,2.199),v(cx+s*.12,-.111,2.052),.017,stone,5);
      tube(v(cx+s*.119,-.111,2.052),v(cx+s*.117,-.109,2.22),.021,stone,5);
    }
    for(let j=0;j<15;j++){
      for(let k=0;k<8;k++){
        const a=.417*k-(j%2?.093:0),h=.376+.124*j;
        if((j*357+k*149)%5>=2||Math.abs(a-cx)<.486&&h>.948)continue;
        panel(a+.067,a+.274,-.007,h,h+.082,(k+j)%2?weather:burnt);
      }
    }
    B(0,-.041,.531,w,.009,.617,stone);
    B(0,-.073,.615,w,.019,.681,weather);
    const feed=w-.819;
    for(const u of [feed,feed+.174]){
      tube(v(u,-.092,.197),v(u,-.092,.743),.027,iron,7);
      tube(v(u,-.09,.749),v(u,-.011,.812),.026,trim,7);
    }
    rod(v(feed+.127,-.054,.697),v(feed+.127,-.198,.697),.079,lead,9);
    rod(v(feed+.127,-.183,.697),v(feed+.127,-.222,.697),.033,crimson,9);
    tube(v(feed+.196,-.147,.657),v(feed+.321,-.127,.582),.031,iron,6);
    B(cx-r,-.088,s-.063,cx+r,.021,s-.011,lead);
    tube(v(w-.286,-.128,.221),v(w-.286,-.128,2.439),.047,flash,8);
  });
  for(const y of [-17.545,end0])span([44.928,y],[46.328,y],w=>skin(0,w,.17,2.57,dust));
  tube(v(45.424,-17.608,1.486),v(46.178,-17.608,1.486),.023,nickel,7);
  tube(v(46.172,-17.608,1.487),v(46.459,-17.608,1.327),.024,nickel,7);
  tube(v(46.453,-17.608,1.327),v(46.547,-17.597,1.328),.022,nickel,6);
  for(const x of [45.578,46.077])tube(v(x,-17.601,1.484),v(x,-17.52,1.401),.024,nickel,6);
  B(44.951,-17.538,2.399,46.313,end0,2.704,burnt);
  tube(v(46.456,end0-.197,.436),v(46.435,end0-.197,2.814),.061,lead,7);
  tube(v(46.456,end0-.197,.436),v(46.628,end0-.252,.311),.064,lead,7);
  tube(v(46.628,end0-.252,.311),v(46.711,end0-.271,.302),.072,trim,8);
  // The small through-wall unit faces south on the short return, not
  // east on the long gable. The rain leader wraps behind the raised sign.
  span([44.928,end0],[46.894,end0],w=>{
    skin(0,w,.164,low);
    B(.514,-.154,5.916,1.263,.027,6.412,steel);
    B(.541,-.278,5.947,1.239,-.03,6.386,aluminium);
    B(.602,-.285,5.972,1.213,-.274,6.356,lead);
    for(let j=0;j<9;j++)panel(.626,1.192,-.29,5.991+j*.038,6.004+j*.038,trim);
    for(const x of [.537,1.168]){
      tube(v(x,-.019,5.732),v(x,-.24,5.942),.019,nickel,6);
      B(x-.053,-.317,5.89,x+.055,.027,5.941,flash);
    }
    tube(v(1.75,-.107,.268),v(1.75,-.107,7.955),.058,lead,8);
    for(let j=0;j<6;j++)B(1.673,-.173,.493+j*1.341,1.816,.02,.534+j*1.341,flash);
    B(0,-.203,low-.114,w,.042,low+.043,trim);
  });
  span([46.894,end0],[46.894,end1],w=>{
    skin(0,w,plaza-.054,low);
    rubble(0,w,.188,.653,-.013,35);
    gable(w,low,12.276);
    // Two low lancets seen well beyond the porch drain in the side view.
    for(const x of [1.521,4.65]) {
      const s=2.728,r=.189;
      stainedSlit(x,1.409,s,r);
      for(let j=0;j<12;j++){
        const p=i=>{const [u,t]=archPoint(r,.425,i/12);return v(x+u,-.141,s+t)};
        tri(p(j),v(x,-.141,s-.032),p(j+1),tealGlass);
      }
      archOrder(x,s,r,.425,.006,.146,.062,-.077,feldspar);
      for(const d of [-1,1])B(x+r*d-.034,-.144,1.404,x+r*d+.035,-.036,s,stone);
      B(x-r,-.171,2.051,x+r,-.138,2.088,cream);
    }
    sill(0,w,.874,0,.702);
    pier(w-.133,7.948,1,false);
    B(1.63,-.071,.273,2.094,.027,.58,trim);
    for(let j=0;j<4;j++)panel(1.658,2.039,-.074,.301+.057*j,.32+.057*j,lead);
    B(0,-.051,low-.131,w,.241,low-.038,stone);
  });
  span([46.894,end1],[42.697,end1],w=>skin(0,w,.146,low));
  span([42.697,end1],[42.697,-5.739],w=>skin(0,w,.149,low));
  B(E,-naveWidth,.179,40.171,-4.83,edge-.031,light);
  span([44.986,-7.631],[44.986,-4.789],w=>{
    skin(0,w,.131,7.431,weather);
    rubble(0,w,.163,.626,-.024,39);
    stainedSlit(1.489,1.863,4.521,.283);
    B(0,-.127,7.29,w,.013,7.436,flash);
  });
  span([44.986,-4.789],[D,-4.789],w=>skin(0,w,.168,7.427,burnt));
  for(const y of [-14.243,-7.287])tube(v(45.254,y,.192),v(45.254,y,7.882),.061,trim,7);
  for(const [u,s,t,w,d]of [
    [43.846,-15.096,13.859,.338,.731],
    [37.018,-13.506,16.314,.342,.391],
    [40.207,-7.795,16.391,.389,.411],
  ]){
    B(u-w,s-d,7.731,u+w,s+d,t-2.219,burnt);
    B(u-w+.064,s-d+.047,t-2.237,u+w-.066,s+d-.043,t-.431,light);
    for(const a of [-2.198,-2.118,-.574,-.422,-.303,-.196]){
      B(u-w,s-d,t+a,u+w,s+d,t+a+.071,weather);
    }
    B(u-w-.058,s-d-.037,t-.087,u+w+.062,s+d+.043,t,flash);
    for(const k of [-1,1])B(u-w*.613,s+d*(k*.388-.226),t,u+w*.613,s+d*(k*.388+.226),t+.007,trim);
  }
  portal();
}
const tealGlass=new M(0x707d7f,-7.47);
function stainedSlit(x,z,s,r){
  B(x-r-.042,-.118,z-.037,x+r+.059,.073,s+.014,light);
  panel(x-r,x+r,-.124,z,s,tealGlass);
  B(x-r-.076,-.174,z-.087,x+r+.074,.093,z+.014,stone);
  for(let j=0;j<4;j++)B(x-r+(j+.517)*r*.5-.017,-.142,z,x-r+(j+.517)*r*.5+.017,-.112,s,iron);
}
// Both octagonal caps on the east gable are visible in the orthophoto.
// The two rim heights have independent 2023 medians of 18.178 and 18.163.
function terminal(x,y,t) {
  const q=(i,r=.514)=>[x+r*Math.cos((i+.5)*TAU/8),y+r*Math.sin((i+.5)*TAU/8)];
  const outline=r=>Array.from({length:8},(_,i)=>q(i,r));
  const start=y<0?6.919:5.418;
  slab(outline(.539),start,13.914,light,buff,weather);
  slab(outline(.464),13.873,t-.519,burnt,light,weather);
  for(const [z,u,r,m]of [[7.511,7.637,.559,weather],[11.753,11.89,.564,stone],
    [13.79,13.928,.607,weather],[13.938,13.997,.567,cream],[t-.779,t-.703,.506,weather],
    [t-.593,t-.427,.536,stone],[t-.449,t-.214,.593,light],[t-.223,t-.088,.616,cream],
    [t-.094,t,.631,flash]])slab(outline(r),z,u,m,m,null);
  for(let i=0;i<8;i++) {
    const p=q(i,.47);
    tube(v(...p,14.014),v(...p,t-.577),.024,weather,5);
  }
}
function chancel(){
  group('Holy Trinity • chancel, east window and north vestry');
  const l=-4.784,r=4.865,step=40.162;
  span([D,l],[D,r],w=>{
    const x=w*.5,R=2.238,z=4.71,s=11.125;
    const e=ridge-Math.abs(l)*.579;
    skin(0,x-R,.157,e);skin(x+R,w,.154,e);
    stainedWindow(x,z,s,R,2.279,4,e,171);
    rubble(0,w,.172,.834,-.015,77);
    for(const h of [1.943,4.256])sill(0,w,h);
    gable(w,e,ridge);
    pier(.393,7.614,1,false);pier(w-.422,7.614,1,false);
    tube(v(w-.843,-.38,.194),v(w-.843,-.38,13.398),.05,drip,7);
    for(const [u,Z]of [[0,e+.322],[.5*w,ridge+.301]]) {
      const a=v(u,-.118,Z),b=v(u+w*.5,-.118,u?e+.313:ridge+.302);
      const t=v(0,0,-.457),d=v(0,.209,0);
      quad(a.add(t),b.add(t),b,a,buff);
      quad(a,b,b.add(d),a.add(d),flash);
      quad(b.add(d),b.add(t).add(d),a.add(t).add(d),a.add(d),weather);
      tube(a,b,.052,cream,6);
    }
    B(x-.063,-.184,ridge+.256,x+.062,.114,ridge+1.048,light);
    B(x-.247,-.188,ridge+.727,x+.248,.088,ridge+.819,stone);
  });
  terminal(44.897,-4.417,18.178);
  terminal(44.858,4.584,18.169);
  span([step,l],[D,l],w=>{
    skin(0,w,.139,14.146,buff);
    B(0,-.123,13.978,w,.069,14.167,flash);
  });
  span([D,r],[step,r],w=>{
    skin(0,w,.135,14.131,burnt);
    B(0,-.112,13.981,w,.091,14.161,flash);
  });
  span([44.935,r],[44.935,7.858],w=>{
    skin(0,w,.144,5.591);
    tri(v(0,0,5.591),v(w,0,5.591),v(0,0,7.244),buff);
    tube(v(.024,-.101,7.19),v(w,-.124,5.62),.044,flash,7);
    stainedSlit(1.392,1.681,4.001,.328);
  });
  span([44.935,7.858],[E,7.858],w=>{
    skin(0,w,.176,5.611);
    rubble(0,w,.16,.763,-.023,29);
    for(const x of [1.231,3.942,6.606])stainedSlit(x,1.724,4.017,.372);
    B(0,-.123,5.497,w,.071,5.624,flash);
    tube(v(3.024,-.109,.171),v(3.024,-.109,5.571),.049,lead,6);
  });
  span([step,naveWidth],[E,naveWidth],w=>{
    skin(0,w,5.539,edge,burnt);
    B(0,-.302,edge-.331,w,.133,edge-.056,trim);
    B(.095,-.328,edge-.106,w,.029,edge+.013,flash);
    for(const h of [6.654,9.003])sill(0,w,h,0,.858);
  });
  for(const sign of [-1,1]) {
    const a=sign>0?r:l;
    span([step,a],[step,sign*8.137],w=>{
      skin(0,w,5.441,edge);
      B(0,-.066,edge-.196,w,.151,edge+.013,flash);
      const h0=14.082;
      tri(v(0,0,edge),v(w,0,edge),v(0,0,h0),buff);
      tri(v(w,.176,edge),v(0,.176,edge),v(0,.176,h0),inner);
    });
  }
  const p=v(step,4.819,7.218),s=v(step,7.986,5.609),d=v(4.916,0,0);
  quad(p,p.add(d),s.add(d),s,slate);
  quad(s.add(v(0,0,-.116)),s.add(d).add(v(0,0,-.116)),s.add(d),s,trim);
  tube(p,s,.057,lead,6);
  tube(s,s.add(d),.033,flash,6);
}
export function eastern(){southCafe();eastCafe();chancel()}

