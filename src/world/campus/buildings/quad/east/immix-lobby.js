// Grosvenor and St Luke. Ground-plan door positions are taken from the
// fire-hall submission, the completed corner and canopy from TUDA 2025.
// The City of Letters text is not a string of randomised characters.
// Only the legible end of a column is transcribed. The rest is shown by
// its physical metal grid and fasteners until a close record is available.
import { B,M,v,X,Y,Z,tri,quad,rod,panel,span,face,plate,rect,group,glazing,emitter,ash,lead,zinc,iron,cream,oak,brass } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { grosvenor,loading,upperStreet,southLine,twoDoors } from './immix-site.js';
const block=new M(0x444246,.0231),brick=new M(0x595659,.0231),joint=new M(0x313237,.0216);
const steel=new M(0xBBBBB1,.47),post=new M(0x292c33,.46),black=new M(0x181a20,.438);
const screen=new M(0x332f32,.426),silver=new M(0x848789,.471),edge=new M(0x636366,.424);
const shade=new M(0x4a4946,.0216),sand=new M(0xb5a898,.0214),liner=new M(0xc8c0ac,.0214);
const metal=new M(0xa49e91,.45),wood=new M(0x786047,.0218),creamLine=new M(0xe0dacf,.411);
const stone=new M(0x625f5d,.0216),marble=new M(0xd6d2c8,.0216),fabric=new M(0x75685e,.0218);
const under=new M(0x1e2327,.0218),sea=new M(0x39454c,.0218),blush=new M(0x88747e,.0218);
const clear=glazing(-8),glass=glazing(-7),aqua=new M(0x87b8b7,-8),opaque=new M(0xb3beb7,.413);
const heat=new M(0xf7dfbf,1.372),glow=new M(0xf9dd9c,1.596),line=new M(0xeaf4e6,1.447);
const oxide=new M(0x924735,.418),light=new M(0xb9a677,1.146),canopyEdge=new M(0x8bb4b1,.421);
const ne=[1551.32,-220.82];
function meshStrip(fine){
  // Reference strip 0.88 x 1.056 m. Horizontal angle irons and the
  // steel cladding strips behind the individually pinned alphabet.
  for(let j=0;j<=6;j++){
    const z=.173*j;
    panel(.002,.878,.016,z,z+.012,edge);
    if(fine){
      face(v(0,-.009,z+.01),X.scale(.878),Y.scale(.039),edge);
      for(let i=0;i<5;i++){
        const x=.086+.176*i;
        panel(x-.014,x+.012,-.019,z-.009,z+.018,metal);
      }
    }
  }
  for(let i=0;i<6;i++){
    const x=.176*i;
    panel(x-.007,x+.007,.022,0,1.043,silver);
    if(fine)face(v(x,-.027,.007),Y.scale(.064),Z.scale(1.028),post);
  }
}
function letters(fit,a,b,z,t,turn=0){
  B(a,-.141,z,b,.058,t,black);
  B(a-.039,-.197,t-.069,b+.044,.159,t+.018,edge);
  B(a-.031,-.182,z-.036,b+.037,.117,z+.043,screen);
  const n=Math.round((b-a)/.88),rows=Math.max(1,Math.round((t-z)/1.05));
  for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
    fit(meshStrip,a+i*(b-a)/n,-.182,z+j*(t-z)/rows,(b-a)/n/.88,(t-z)/rows/1.042,39);
  }
  if(turn===0)return;
  const strip=turn>0?'PLACEDONTHISTHEIMMIXBUILDINGIN2023':'THATTHEYARENOTRANDOM';
  for(let j=0;j<strip.length;j++){
    const x=turn>0?a+.111:b-.113,h=z+.096+(strip.length-1-j)*.169;
    label(strip[j],x,-.214,h,.099,.111,steel);
  }
}
function jamb(x,depth=.261){
  B(x-.047,-.019,.167,x+.054,depth,12.238,post);
  B(x-.029,-.069,.161,x+.036,.109,12.211,black);
  B(x-.018,-.073,.193,x+.017,.013,12.193,edge);
}
function office(l,r,depth){
  B(l+.008,.028,6.247,r-.014,depth,6.563,shade);
  B(l+.007,.023,6.207,r-.019,.388,6.829,steel);
  B(l+.011,depth-.021,6.303,r-.008,depth+.174,12.184,sand);
  B(l,.044,12.095,r,depth,12.257,shade);
  B(l+.164,1.167,11.963,r-.161,1.268,12.141,heat);
  B(l+.328,2.276,6.472,r-.167,3.019,7.396,wood);
  B(l+.218,2.144,7.356,r-.137,3.18,7.447,marble);
  B(l+.421,2.438,7.447,l+.486,2.657,7.716,silver);
  B(l+.301,2.379,7.631,l+.814,2.443,8.004,black);
  B(l+.332,2.361,7.654,l+.774,2.402,7.971,edge);
  B(r-.599,depth-.221,6.513,r-.217,depth-.099,10.776,liner);
  for(const h of [7.185,7.762,8.39,9.081,9.711,10.412])B(r-.626,depth-.284,h,r-.189,depth-.119,h+.043,sand);
}
function pane(l,r,n,retail=false){
  jamb(l);jamb(r);
  B(l,.026,.161,r,.317,.284,shade);
  const dz=retail?3.328:6.235;
  for(let i=0;i<n;i++){
    const x=l+(r-l)*i/n,t=l+(r-l)*(i+1)/n;
    if(i)jamb(x,.147);
    panel(x,t,.039,.263,dz,clear);
    panel(x,t,.081,dz,12.211,glass);
    for(const h of [.282,2.592,4.378,6.392,9.483,11.323,12.177])B(x,-.021,h-.031,t,.124,h+.031,post);
    if(!retail)office(x,t,4.047);
  }
  if(retail){
    B(l,.046,3.367,r,.233,4.371,post);
    B(l,.074,4.378,r,6.497,4.633,liner);
    // Keep the ceiling below the 11.13 m underside of the pool.
    B(l,.098,10.939,r,6.421,11.108,stone);
    for(let j=0;j<5;j++){
      const u=.626+j*1.023;
      B(l+.142,u,10.874,r-.143,u+.112,10.964,heat);
      B(l+.081,u-.043,7.876,r-.112,u+.199,8.142,edge);
    }
  }
}
function door([l,r,d],id){
  const c=(l+r)*.5,solo=r-l<1.5,h=id===7?3.369:2.616;
  B(l,.034,.116,r,d+.361,.236,stone);
  B(l,-.03,h,r,d+.173,h+.693,black);
  B(l+.028,-.063,h+.071,r-.031,.116,h+.633,post);
  if(id===1)label(String(id),c,-.081,h+.346,.416,.379,line);
  for(const x of [l,r]){
    B(x-.102,-.086,.156,x+.089,d+.179,h+.689,black);
    B(x-.038,-.093,.186,x+.041,.041,h+.701,edge);
    jamb(x,.159);
  }
  for(const u of [l+.194,r-.193])rod(v(u,d*.54,h-.114),v(u,d*.54,h-.034),.064,glow,9);
  B(l,d-.049,.196,r,d+.044,.342,black);
  B(l,d-.069,h-.147,r,d+.098,h-.038,post);
  for(const [a,b]of solo?[[l,r]]:[[l,c],[c,r]]){
    panel(a,b,d,.321,h-.124,clear);
    for(const x of [a,b])B(x-.033,d-.087,.234,x+.031,d+.031,h-.061,black);
    const x=a===l?b-.142:a+.144;
    rod(v(x,d-.162,.687),v(x,d-.162,h-.634),.025,steel,8);
    for(const z of [.718,h-.683])rod(v(x,d-.131,z),v(x,d+.034,z),.018,steel,6);
  }
  panel(l,r,.031,h+.646,12.199,glass);
  B(c-.028,-.037,h+.689,c+.034,.134,12.286,post);
  for(const z of [4.493,6.339,9.466,11.366])B(l,-.032,z,r,.211,z+.056,black);
  B(l,.049,6.251,r,5.711,6.502,shade);
  B(l,4.335,6.49,r,4.688,12.118,sand);
  B(l+.093,.071,11.974,r-.089,2.773,12.088,metal);
  if(id===7){
    for(const x of [l-.107,r+.105]){
      B(x-.161,-.353,.205,x+.162,.141,4.433,black);
      B(x-.176,-.362,1.026,x+.181,-.193,1.591,edge);
      B(x-.116,-.383,1.251,x+.128,-.348,1.527,black);
      B(x-.101,-.392,1.308,x+.11,-.357,1.467,metal);
      for(const h of [1.138,1.201])B(x-.124,-.389,h,x+.129,-.314,h+.024,steel);
    }
    B(l-.226,-.298,4.069,r+.249,.157,4.448,black);
    label('7 GROSVENOR',c,-.316,4.247,2.443,.177,steel);
    B(c-.864,-2.821,3.523,c+.862,-2.711,3.868,post);
    label('IMMIX',c,-2.84,3.699,1.34,.192,steel);
    B(c-.314,-.289,3.167,c+.314,-.077,3.649,black);
    label('7',c,-.309,3.399,.239,.273,line);
  }
}
function awning(){
  const start=13.927,end=33.643,y=-2.793;
  B(start,y,3.523,end,y+.179,3.913,black);
  B(start,y-.017,3.536,end,y+.07,3.594,canopyEdge);
  B(start,-.193,3.626,end,.155,3.887,post);
  for(let j=0;j<14;j++){
    const x=start+(end-start)*j/14,u=start+(end-start)*(j+1)/14;
    B(x-.031,y+.063,3.614,x+.031,.131,3.819,edge);
    face(v(x,y+.036,3.672),X.scale(u-x-.012),Y.scale(-y+.023),aqua);
    face(v(x,y+.036,3.659),Y.scale(-y+.023),X.scale(u-x-.012),aqua);
    for(const d of [-.976,-2.181]){
      rod(v(x,d,3.626),v(x,d,3.749),.048,silver,9);
      rod(v(x,d,3.611),v(x,d,3.637),.031,line,9);
    }
  }
  B(end-.079,y+.033,3.591,end+.053,.134,3.917,post);
}
function lamp(fine){
  const point=(t,z,r=.371)=>v(Math.cos(t*Math.PI/3)*r,Math.sin(t*Math.PI/3)*r,z);
  for(let i=0;i<6;i++){
    rod(point(i,.226),point(i+1,.226),.011,black,4);
    rod(point(i,1.143),point(i+1,1.143),.011,black,4);
    rod(point(i,.226),point(i,1.143),.008,black,4);
    if(i%2===0){
      rod(point(i,.201,.143),point(i,2.217,.219),.007,post,4);
      rod(point(i,.048,.139),point(i,.268,.142),.046,black,8);
      rod(point(i,-.044,.138),point(i,.07,.14),.049,glow,9);
    }
    if(fine){
      rod(point(i,1.143),point(i,1.466,.164),.007,post,4);
      rod(point(i,1.466,.164),point(i,2.291,.058),.006,post,4);
    }
  }
}
function inside(fit){
  const x=18.122,r=34.112;
  B(x,.049,.113,r,11.368,.236,stone);
  B(x,.119,6.056,r,11.492,6.381,marble);
  B(x,.211,.156,x+.211,11.218,6.286,liner);
  B(x,10.836,.213,r,11.313,6.239,liner);
  for(let i=0;i<10;i++){
    const u=x+.126+i*1.593;
    B(u,10.748,.335,u+.074,10.869,6.11,creamLine);
    B(u,.491,.231,u+.017,10.851,.249,sand);
  }
  for(const z of [.468,1.869,4.917,5.916])B(x+.174,10.729,z,r-.06,10.875,z+.051,creamLine);
  B(19.057,10.538,1.54,25.681,10.761,5.257,blush);
  B(19.348,7.732,.197,25.881,8.746,1.32,marble);
  B(19.27,7.661,1.288,25.953,8.936,1.429,creamLine);
  B(19.364,7.621,.206,25.847,7.923,.339,black);
  for(const x of [20.581,23.616]){
    B(x,8.118,1.373,x+.128,8.298,1.703,lead);
    B(x-.357,8.011,1.619,x+.474,8.138,2.101,black);
  }
  B(25.961,9.567,.225,27.354,10.987,6.237,post);
  for(const [x,y]of [[25.998,5.438],[30.189,3.104]]){
    B(x-.478,y-.466,.226,x+.482,y+.481,6.281,marble);
    B(x-.506,y-.493,.224,x+.516,y+.51,.716,black);
  }
  for(const [x,y]of [[22.114,4.531],[25.281,8.022],[28.043,2.931],[29.31,7.117],[31.683,4.336]]){
    fit(lamp,x,y,3.812,1,1,46);
    emitter(v(x,y,3.573),4.831,46,0xffd09d,1);
  }
  for(const [x,y]of [[29.213,7.128],[31.216,6.696]]){
    rod(v(x,y,.225),v(x,y,.679),.671,post,16);
    rod(v(x,y,.657),v(x,y,.723),.693,creamLine,16);
    rod(v(x-.278,y+.09,.713),v(x-.278,y+.09,.994),.108,brass,10);
    B(x-.192,y-.364,.717,x+.162,y-.138,.738,under);
  }
  for(let j=0;j<6;j++){
    const a=27.872+j*.813;
    B(a,8.109,.24,a+.781,9.129,.718,fabric);
    B(a,8.733,.713,a+.789,9.252,1.348,fabric);
    B(a,8.174,.68,a+.779,8.809,.826,sand);
  }
  for(const x of [28.187,30.473,32.546]){
    B(x-.447,4.751,.336,x+.448,5.701,.746,sea);
    B(x-.442,4.731,.714,x+.449,5.032,1.214,sea);
    for(const s of [-1,1]){
      B(x+s*.374-.089,4.969,.672,x+s*.374+.093,5.701,1.043,sea);
      B(x+s*.358-.023,4.898,.231,x+s*.359+.019,5.488,.429,post);
    }
  }
  B(28.051,10.58,5.068,33.26,10.751,5.213,black);
  for(let j=0;j<58;j++){
    const x=28.072+j*.087;
    B(x,10.53,2.951,x+.067,10.671,5.112,under);
  }
}
function hallway(){
  B(10.937,.117,.133,18.147,8.467,.228,liner);
  B(10.989,.198,6.189,18.179,8.561,6.277,liner);
  B(11.04,8.283,.218,18.159,8.624,6.363,stone);
  B(11.089,.187,.171,11.39,8.512,6.35,post);
  for(const x of [12.138,13.451]){
    B(x-.416,8.122,.256,x+.482,8.316,2.847,edge);
    B(x-.338,8.069,.29,x+.411,8.225,2.793,silver);
    B(x+.036,8.053,.258,x+.059,8.19,2.838,lead);
  }
  for(let j=0;j<13;j++){
    const y=2.614+j*.283;
    B(15.887,y,.21,17.747,y+.301,.391+j*.171,stone);
    B(15.862,y-.016,.353+j*.171,17.778,y+.327,.41+j*.171,liner);
  }
  rod(v(15.824,2.616,1.433),v(15.824,6.348,3.517),.038,metal,7);
  for(let i=0;i<5;i++){
    const y=2.631+i*.901;
    rod(v(15.827,y,.469+i*.512),v(15.827,y,1.433+i*.517),.019,metal,7);
  }
  B(14.826,1.054,6.08,14.919,7.972,6.213,heat);
  emitter(v(14.446,3.08,4.175),4.319,38,0xffdeaf,2);
}
function front(w,fit){
  inside(fit);
  hallway();
  for(const [a,b]of [[0,.443],[3.811,4.382],[7.891,8.552],[10.179,10.972],[14.313,14.956],
    [17.703,18.496],[20.855,21.487],[24.103,25.025],[27.759,28.806],[30.628,31.719]]){
    B(a,.047,.179,b,.369,12.316,block);
    B(a-.022,-.046,.202,b+.019,.317,.433,joint);
    B(a-.018,-.072,12.081,b+.021,.537,12.301,joint);
  }
  for(const [l,r,n,retail]of [[.438,3.827,2,true],[4.381,7.896,2,true],[11.017,14.347,2,false],
    [18.493,20.855,2,false],[25.012,27.774,2,false],[28.792,30.656,1,false],[31.718,w,1,false]]){
    pane(l,r,n,retail);
  }
  door(twoDoors.retail,0);door(twoDoors.sales,1);door(twoDoors.lobby,7);
  for(const [a,b]of [[8.486,8.769],[9.924,10.247],[14.921,15.103],[17.589,17.781]]){
    B(a,.047,.124,b,.537,12.397,block);
  }
  awning();
  B(-.019,-.123,12.217,w+.087,.643,12.423,black);
}
function corner(){
  span(upperStreet[1],upperStreet[2],w=>B(-.048,.018,.137,w+.019,.393,12.414,black));
  span(upperStreet[3],upperStreet[4],w=>B(-.067,.014,.137,w+.077,.613,12.447,block));
  elevation(upperStreet[4],upperStreet[5],(w,fit)=>{
    B(-.05,.012,.171,w+.018,.372,12.334,brick);
    B(-.026,-.098,.188,w+.023,.431,.421,joint);
    letters(fit,.059,w-.076,4.047,12.158,-1);
    B(.273,-.192,3.208,.539,.011,3.328,steel);
    B(.263,-.279,3.181,.396,-.171,3.263,post);
    B(.234,-.069,1.611,.517,.11,2.154,bronze);
  });
}
const bronze=new M(0x5d4e3f,.438);
export function immixLobby(){
  group('格罗夫纳街七号入口 · 7 Grosvenor lobby');
  elevation(...grosvenor,front);
  corner();
}
function serviceDoor(x,r,h,style){
  const t=h+.23,b=.172,c=(x+r)*.5,rollers=style==='garage'||style==='bay';
  B(x-.097,.131,.101,r+.095,1.331,.198,stone);
  B(x,.043,t,r,2.491,t+.138,edge);
  for(const a of [x,r]){
    B(a-.118,.063,b,a+.124,.866,t,edge);
    B(a-.071,-.134,b,a+.083,.214,t+.094,black);
    B(a-.041,-.162,b,a+.032,.129,t-.009,post);
    B(a-.097,-.162,.129,a+.107,.244,.539,rim);
  }
  const d=rollers?.341:.112;
  B(x+.064,d,.181,r-.057,d+.077,t,post);
  if(rollers){
    const count=style==='garage'?11:14;
    B(x+.041,d-.156,.163,r-.044,d+.013,.245,black);
    for(let k=0;k<count;k++){
      const u=.229+(t-.229)*k/count,h=(t-.229)/count;
      B(x+.114,d-.086,u+.008,r-.123,d+.04,u+h-.012,stone);
      B(x+.103,d-.118,u+h-.031,r-.119,d-.012,u+h-.009,edge);
      if(k===3||k===4)for(let j=0;j<5;j++){
        const w=(r-x-.613)/5,m=x+.318+w*j;
        B(m,d-.167,u+.037,m+w-.046,d+.009,u+h-.041,post);
        panel(m+.044,m+w-.084,d-.177,u+.069,u+h-.074,glass);
      }
    }
    B(x-.079,-.212,t-.173,r+.081,.174,t+.126,black);
    B(c-.921,-.277,t-.203,c+.831,-.122,t-.112,oxide);
    label(style==='garage'?'PARKING':'LOADING',c,-.281,t-.021,1.427,.132,steel);
    B(x-.376,-.211,1.018,x-.184,.041,1.491,edge);
    B(x-.34,-.241,1.153,x-.206,-.161,1.403,black);
    rod(v(x-.284,-.22,1.096),v(x-.284,-.251,1.096),.031,light,7);
    B(r+.182,-.169,2.481,r+.343,.036,2.936,post);
    for(const [z,m]of [[2.611,brass],[2.783,oxide]])rod(v(r+.264,-.158,z),v(r+.264,-.222,z),.072,m,9);
  }else{
    B(x+.118,.037,.246,r-.109,.136,t-.068,joint);
    B(x+.186,-.007,.324,r-.184,.176,.593,edge);
    if(style==='fire'){
      B(x+.254,-.008,1.443,r-.267,.073,2.072,edge);
      panel(x+.302,r-.297,-.021,1.492,2.022,glass);
    }else for(let j=0;j<8;j++){
      const z=1.31+j*.058;
      B(x+.289,-.014,z,r-.308,.052,z+.039,post);
    }
    B(r-.328,-.081,1.038,r-.173,.084,1.116,metal);
    B(c-.126,-.031,2.089,c+.128,.045,2.221,oxide);
  }
  B(c-.491,-.257,t+.313,c+.483,.083,t+.414,post);
  B(c-.472,-.264,t+.29,c+.464,-.072,t+.328,heat);
  emitter(v(c,-.368,t-.099),1.917,9.8,0xffd79a,2);
}
const rim=new M(0x6c6b6c,.42);
function lane(w,fit){
  // The western waiting-room windows stop at the loading bays.
  for(const [x,r]of [[0,1.194],[2.546,3.283],[4.681,5.471],[7.208,7.978],[9.78,10.528],[11.491,12.33]]){
    B(x,.024,.117,r,.376,12.401,block);
    B(x-.022,-.064,.147,r+.024,.429,.36,joint);
  }
  letters(fit,.074,1.182,4.052,12.139,1);
  for(const [l,r]of [[1.192,2.563],[3.279,4.687],[5.463,7.224],[7.968,9.791],[10.522,11.493]]){
    pane(l,r,1);
    for(let j=0;j<10;j++){
      const x=l+.081+(r-l-.132)*j/10;
      B(x,.476,.326,x+.114,.601,6.251,liner);
      B(x+.081,.432,.342,x+.089,.573,6.24,sand);
    }
    B(l,.403,5.718,r,.65,6.315,opaque);
    B(l,.381,5.667,r,.657,5.754,edge);
  }
  B(12.233,.028,5.698,w,.375,12.423,block);
  B(12.271,-.09,5.581,w+.018,.439,5.812,post);
  letters(fit,12.417,w-.137,5.733,12.103);
  B(0,-.157,12.19,w+.061,.649,12.439,black);
  const roll=[[12.739,19.881,4.694,'bay'],[20.921,22.377,2.243,'fire'],[26.922,28.374,2.346,'utility'],
    [30.046,33.612,4.016,'bay'],[36.589,37.98,2.488,'fire'],[39.261,45.654,3.617,'garage']];
  let a=12.218;
  for(const [x,r,h,style]of roll){
    B(a,.038,.126,x,.474,5.711,block);
    B(a,-.007,.177,x,.491,.457,joint);
    B(x,.043,h+.217,r,.461,5.716,block);
    serviceDoor(x,r,h,style);
    a=r;
  }
  B(a,.023,.133,w+.018,.491,5.708,block);
  for(const [x,r,z,t]of [[22.948,26.511,1.067,4.681],[34.102,36.242,2.596,4.741],[38.276,38.971,1.927,3.714]]){
    B(x,-.053,z,r,.164,t,post);
    for(let k=0;k<21;k++){
      const h=z+(t-z)*(k+.5)/21;
      B(x+.058,-.106,h,r-.058,.071,h+.042,edge);
    }
    B((x+r)/2-.03,-.136,z,(x+r)/2+.028,.096,t,black);
  }
  for(const x of [12.444,20.357,22.584,28.719,34.029,38.677,46.289]){
    rod(v(x,-.106,.187),v(x,-.108,5.574),.044,zinc,7);
    for(const z of [1.038,2.712,4.354])B(x-.071,-.151,z,x+.078,.038,z+.052,iron);
  }
  for(const h of [5.071,5.173])rod(v(20.303,-.089,h),v(38.699,-.088,h),.027,silver,7);
}
function party(w){
  const end=29.606;
  // Fire separation over the one-storey strip south of 480.
  B(0,.021,.111,end,.281,12.364,shade);
  B(0,-.015,5.473,end,.317,5.966,stone);
  for(const x of [.288,4.183,7.913,11.847,15.439,19.128,22.775,26.258,29.137]){
    B(x-.042,-.036,.277,x+.044,.206,12.229,edge);
    for(const z of [6.067,9.306,12.144])B(x-.079,-.05,z,x+.078,.26,z+.087,silver);
  }
  B(-.037,-.068,12.147,end+.04,.493,12.443,post);
  B(end-.417,-.042,.158,end+.083,.354,12.297,block);
  B(end,.071,.146,w,.291,5.219,brick);
}
export function immixLane(){
  group('圣路加巷装卸区与字母屏 · St Luke Lane and City of Letters');
  elevation(...loading,lane);
  span(southLine[0],southLine[1],party);
}
