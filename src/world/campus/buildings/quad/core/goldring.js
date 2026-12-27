// Patkau / MJMA Goldring Centre, 100 Devonshire Place.
// The horizontal screen faces Varsity Stadium. The two glazed corner
// lobbies have a vertical inner wall behind the inclined cable glass.
// The rear is an independent section with a pair of horizontal cuts.
import { B, M, v, X, Y, Z, rod, mix, quad, tri, segment, group, faces, rectangle, letters, emitter, plate, reveal } from '../../park-east/common.js';
import { iron, lead, zinc, sides, cutWall } from './joinery.js';
import { fit } from './fittings.js';
import { graphite, black, nickel, lacquer, blade, strip, silver, enamel, darkJoint,
  glass, vision, guardGlass, active, cool, ivory, track, stone, floor, grip, ash, rubber,
  positiveX, boxSection, shade, conditioning } from './sport.js';
import { goldEntries } from '../../../../../simulation/campus/quad-core.js';
const back=new M(0x47484a,.0214), slate=new M(0x585656,.0213),chalk=new M(0xe7e4dd,.0214),
  receiver=new M(0xe9d8b4,.0218),cloud=new M(0xf1ddbd,1.227),cobalt=new M(0x243957,.31),
  led=new M(0x79afc7,1.28),panel=new M(0x666360,.39), grit=new M(0x949185,.0214);
const top=11.931;
const aperture=[[498.745,11.893],[509.748,1.121],[527.973,1.121],[542.81,3.484],[555.915,3.484],[561.782,11.893]];
const pos=(y,z,d=0)=>v(571.627-(y-496.949)*.00339+d,y,z);
const skin=(y,z,d=0)=>pos(y,z,d+.008-(top-z)*.1573);
function fascia(a,b,y,z,d,m,dist=.047){
  const p=skin(a,y,d),q=skin(b,z,d);
  boxSection(p,q,dist,dist,m);
}
function stadium(){
  const head=segment([571.395,564.65],[571.627,496.949]);
  // Horizontal strip of offices within the deep black sunscreen.
  shade(head,0,head.width,14.924,17.782,.158);
  shade(head,0,head.width,11.907,13.665,.158);
  shade(head,head.width-9.141,head.width,13.661,14.933,.151);
  head.ledge(0,head.width,17.699,17.961,-.23,.197,graphite);
  head.ledge(.01,head.width,17.945,18.014,-.318,.222,zinc);
  const e=segment([571.614,512.77],[571.627,496.949]);
  shade(e,0,e.width,17.822,20.192,.159);
  e.ledge(0,e.width,20.13,20.321,-.305,.218,iron);
  const room=segment([571.407,564.611],[571.596,506.082]);
  const frames=[0,3.044,6.053,9.069,12.084,15.11,18.125,21.137,24.16,27.168,30.181,33.195,
    36.217,39.233,42.247,45.267,48.292,51.29,54.313,57.326,room.width];
  room.panel(0,room.width,13.652,14.966,-.119,vision);
  room.ledge(0,room.width,13.426,13.651,-2.413,.122,panel);
  room.ledge(0,room.width,14.922,15.011,-2.414,.106,strip);
  room.panel(0,room.width,13.643,14.94,-2.419,back);
  for(const [i,u] of frames.entries()){
    room.ledge(u-.036,u+.039,13.613,14.957,-.261,.14,graphite);
    if(!i)continue;
    const a=frames[i-1];
    if(u-a<1.44)continue;
    room.ledge(u-.091,u-.034,13.615,14.941,-2.398,-.258,ivory);
    room.ledge(a+.187,u-.152,13.657,13.937,-1.468,-.863,nickel);
    room.ledge(a+.089,u-.116,13.935,14.001,-1.503,-.82,receiver);
    if([1,2,7,8,11,15,18].includes(i))room.ledge(a+.033,u-.045,14.437,14.921,-.356,-.28,stone);
    if([3,7,9,11,15,16,18].includes(i)){
      room.ledge(a+.753,a+1.376,14.023,14.524,-1.118,-1.061,graphite);
      room.ledge(a+.883,a+1.271,14.092,14.404,-1.066,-1.048,rubber);
    }
    room.ledge(a+.491,u-.477,14.849,14.926,-2.09,-1.914,i%3===2?active:cool);
  }
  for(const u of [2.358,10.188,22.671,31.626,40.647,51.813])emitter(room.at(u,14.487,-1.426),4.306,27,0xffedc5);
  for(const [s,b] of [[496.95,498.745],[561.782,564.641]]){
    const f=segment([pos(b,0).x,b],[pos(s,0).x,s]);
    shade(f,0,f.width,.193,11.962,.155);
  }
  // The bottom edge has two horizontal landings and a single rising
  // diagonal. The horizontal cables continue over each joint in the glass.
  const bays=[6,10,8,7,3];
  for(let j=0;j<5;j++){
    const [a,l]=aperture[j],[b,h]=aperture[j+1];
    const n=bays[j];
    for(let i=0;i<n;i++){
      const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n,z=l+(h-l)*i/n,k=l+(h-l)*(i+1)/n;
      const bottom=skin(s,z),end=skin(t,k),high=skin(s,top),last=skin(t,top);
      positiveX(bottom,end,last,high,glass);
      if(i||j)rod(bottom,high,.019,lead,5);
      for(let c=0;c<10;c++){
        const bar=1.583+c*1.025;
        if(bar<=Math.min(z,k))continue;
        const w0=z<=bar?s:s+(t-s)*(bar-z)/(k-z),w1=k<=bar?t:s+(t-s)*(bar-z)/(k-z);
        if(w1-w0>.03)fascia(w0,w1,bar,bar,.021,nickel,.026);
        if(z+.054<bar){
          const p=skin(s,bar,.027);
          rod(p,p.add(v(.039,0,0)),.041,iron,6);
          rod(p.add(v(.029,0,0)),p.add(v(.047,0,0)),.023,silver,6);
        }
      }
    }
    const left=skin(a,l),right=skin(b,h);
    const line=(d,z,m,th,w)=>boxSection(left.add(v(d,0,z)),right.add(v(d,0,z)),th,w,m);
    line(-.039,-.135,black,.343,.344);
    line(.129,-.185,graphite,.149,.168);
    line(.207,-.12,nickel,.042,.039);
    const u=v(567.986,a,l-.253),t=v(567.986,b,h-.253);
    quad(left.add(v(0,0,-.213)),u,t,right.add(v(0,0,-.213)),graphite);
    for(let i=1;i<bays[j];i++){
      const p=mix(left,right,i/bays[j]).add(v(-.091,0,-.261));
      const q=mix(u,t,i/bays[j]);
      boxSection(p,q,.041,.033,strip);
    }
    if(j===0||j===4)continue;
    const ledge=segment([567.982,b],[567.982,a]);
    const y0=.231;
    positiveX(v(567.982,a,y0),v(567.982,b,y0),t,u,vision);
    for(let i=0;i<=bays[j];i++){
      const p=mix(u,t,i/bays[j]);
      rod(v(p.x,p.y,y0),p,.027,graphite,6);
    }
    ledge.ledge(0,ledge.width,.119,.246,-.3,.063,nickel);
    ledge.panel(0,ledge.width,.212,Math.max(l,h),-4.345,ivory);
  }
  // White diagonal members are fully behind the optical surface and
  // continue to the soffit. Their spacing follows the 54 m clear span.
  const nodes=[507.008,513.719,520.518,527.351,534.071,540.811,547.557,554.298];
  for(const [i,y] of [509.615,516.913,523.921,530.616,537.292,543.963,550.737].entries()){
    for(const a of [nodes[i]+.146,nodes[i+1]-.146]) {
      const low=1.347+Math.max(0,Math.min(2.357,(y-527.973)*.159));
      const p=skin(y,low,-.722),q=v(569.993,a,12.28);
      rod(p,q,.191,enamel,11);
      const tangent=q.sub(p).unit();
      for(const f of [0,.993]){
        const a=mix(p,q,f);
        rod(a,a.add(tangent.scale(.132)),.217,silver,11);
      }
    }
  }
  // Above the buried competition court only the upper perimeter and
  // clerestory are visible. The opaque lower ground remains at street level.
  B(562.093,508.212,3.002,568.126,555.54,3.287,chalk);
  B(561.556,509.193,.18,562.201,555.43,6.512,ivory);
  B(561.641,508.254,3.272,567.393,555.661,3.407,rubber);
  B(567.391,509.753,3.376,567.507,555.697,4.519,ivory);
  B(567.481,509.753,4.517,567.623,555.697,4.573,nickel);
  for(const y of [511.491,518.059,524.316,535.727,543.419,549.981,553.327]){
    B(565.187,y-.076,6.295,568.113,y+.071,6.428,cool);
    emitter(v(567.622,y,5.927),5.143,37,0xffe9c7);
    emitter(v(567.683,y,11.241),6.322,49,0xecf6fb);
  }
  for(const y of [514.782,521.469,528.133,534.881,541.612,548.435]){
    rod(v(568.63,y,3.261),v(568.63,y,6.679),.097,enamel,8);
    B(566.919,y-.791,4.56,567.506,y+.792,5.116,receiver);
  }
  // Set-in electronic screen over the lower stair.
  B(568.431,526.261,4.239,568.667,531.174,6.125,graphite);
  B(568.663,526.351,4.34,568.696,531.071,6.017,cobalt);
  const sign=segment([568.701,531.13],[568.701,526.29]);
  letters(sign,'VARSITY BLUES',2.42,5.336,3.781,.371,.052,white);
  for(const z of [4.792,5.722])sign.ledge(.251,4.578,z,z+.038,.02,.049,led);
  conditioning();
}
const white=new M(0xe9eee8,.32);
// The diagonal corners of the glass are open, walkable, triangular
// porches. Their vertically glazed returns stand behind the black soffit.
function corner(index) {
  const h=goldEntries[index],outside=h.n;
  const {lo,hi,z0,z1}=h;
  const f=segment([h.x,outside>0?hi:lo],[h.x,outside>0?lo:hi]),w=f.width,
    c=outside>0?hi-h.y:h.y-lo,a=c-h.half,b=c+h.half;
  const z=.186,cap=2.722;
  const slope=u=>z0+(z1-z0)*(outside>0?1-u/w:u/w);
  const p0=f.at(0,z),p1=f.at(w,z),t0=f.at(0,slope(0)),t1=f.at(w,slope(w));
  const n=Math.ceil(w/1.374);
  const parts=[0,a,b,w,...Array.from({length:n-1},(_,i)=>w*(i+1)/n).filter(u=>u<a-.256||u>b+.256)].sort((a,b)=>a-b);
  for(let i=0;i<parts.length-1;i++){
    const s=parts[i],t=parts[i+1],h0=slope(s),h1=slope(t),door=s===a&&t===b;
    const k=door?cap:z;
    quad(f.at(t,k),f.at(s,k),f.at(s,h0),f.at(t,h1),glass);
    f.ledge(s-.039,s+.04,z,h0,-.156,.066,graphite);
    if(!door){
      f.ledge(s,t,.166,.317,-.096,.043,graphite);
      if(Math.min(h0,h1)>cap)f.ledge(s,t,cap-.019,cap+.044,-.085,.042,black);
    }
  }
  f.ledge(w-.041,w+.041,z,slope(w),-.142,.057,graphite);
  const stops=[a,a+(b-a)*.242,c,b-(b-a)*.242,b];
  for(let k=0;k<4;k++){
    const l=stops[k]+.044,r=stops[k+1]-.046;
    f.panel(l,r,.324,2.569,.024,glass);
    for(const u of [l-.043,r+.047])f.ledge(u-.044,u+.045,.187,cap,-.087,.098,graphite);
    f.ledge(l,r,.177,.386,-.058,.094,lead);
    f.ledge(l,r,2.567,cap,-.067,.092,graphite);
    if(k===1||k===2){
      const x=k===1?r-.09:l+.09;
      for(const h of [1.091,1.628])rod(f.at(x,h,.056),f.at(x,h,.193),.023,nickel,6);
      rod(f.at(x,1.076,.193),f.at(x,1.651,.193),.024,silver,8);
      f.ledge(l,r,1.238,1.271,.014,.058,ivory);
    }else f.ledge(l+.061,r-.062,.981,1.292,.03,.073,cobalt);
  }
  f.ledge(a-.021,b+.026,.165,.193,-.566,.209,nickel);
  f.ledge(a-.061,b+.061,2.712,2.862,-.17,.241,iron);
  f.ledge(a+.345,b-.345,2.683,2.716,.128,.211,cool);
  if(index===0){
    f.ledge(a+.119,b-.126,3.163,4.051,.02,.121,cobalt);
    letters(f,'GOLDRING CENTRE',c,3.744,b-a-.576,.205,.14,white);
    letters(f,'100 DEVONSHIRE PLACE',c,3.393,b-a-.707,.129,.146,white);
  }
  f.ledge(0,w,.115,.18,-5.193,h.depth+.16,stone);
  f.panel(0,w,.15,11.952,-5.34,chalk);
  for(const i of [0,w]){
    const p=f.at(i,.223),q=f.at(i,.211,-5.389);
    const g=i?segment([q.x,q.y],[p.x,p.y]):segment([p.x,p.y],[q.x,q.y]);
    g.panel(0,g.width,.117,11.934,0,ivory);
    g.ledge(0,g.width,.134,.354,-.083,.064,nickel);
    for(let j=1;j<6;j++){
      const x=j*g.width/6;
      g.ledge(x-.014,x+.016,.275,11.937,-.017,.023,nickel);
    }
    for(const z of [2.981,6.864,10.691])g.ledge(0,g.width,z,z+.033,-.019,.018,lead);
  }
  f.ledge(.011,w,11.835,11.986,-5.341,.03,ivory);
  for(const u of [c-1.364,c+1.364]) {
    f.ledge(u-.059,u+.059,5.563,5.667,-3.658,-.318,cool);
    for(const d of [-3.531,-.495])railIn(f,u,5.625,u,11.905,d,.013,nickel);
  }
  const k=outside>0?.134:-.183;
  const exterior=(p,t)=>outside>0?skin(p.y,t,k):v(537.877,p.y,t);
  const a0=exterior(p0,t0.z),a1=exterior(p1,t1.z);
  quad(a0,a1,t1,t0,graphite);
  for(const [outer,inner] of [[a0,t0],[a1,t1]]){
    const side=outer===a0?segment([outer.x,outer.y],[inner.x,inner.y]):
      segment([inner.x,inner.y],[outer.x,outer.y]);
    side.panel(0,side.width,.152,outer.z,0,graphite);
    for(let u=.15;u<side.width;u+=.782)side.ledge(u-.018,u+.018,.151,outer.z,-.119,.038,strip);
  }
  for(let i=0;i<n;i++){
    const u=(i+.55)/n;
    const p=mix(t0,t1,u),q=mix(a0,a1,u);
    boxSection(p,q,.048,.048,lead);
    const lamp=mix(p,q,.563);
    rod(lamp.add(v(0,0,-.081)),lamp,.094,active,9);
  }
  // The lit angular admissions desk and the high frosted glass wall
  // occupy the southern lobby. The short wings have ticket readers.
  if(index===0||index===1){
    const h=segment([f.at(.18,0,-4.651).x,f.at(.18,0,-4.651).y],[f.at(w-.138,0,-4.651).x,f.at(w-.138,0,-4.651).y]);
    for(let i=0;i<11;i++){
      const a=i*h.width/11;
      h.ledge(a,a+h.width/11-.032,.348,7.72,-.107,.033,cloud);
      h.ledge(a-.021,a+.021,.231,7.714,-.071,.083,silver);
    }
    for(const z of [2.784,5.382])h.ledge(0,h.width,z-.021,z+.019,-.012,.08,nickel);
    h.ledge(.756,4.994,.186,1.17,1.276,2.201,graphite);
    h.ledge(.662,5.128,1.166,1.255,1.154,2.269,receiver);
    for(const x of [1.533,2.91,4.114]){
      h.ledge(x-.066,x+.063,1.229,1.468,1.52,1.631,zinc);
      h.ledge(x-.291,x+.289,1.361,1.718,1.597,1.685,black);
      h.ledge(x-.223,x+.224,1.432,1.639,1.685,1.699,slate);
    }
    h.ledge(.76,4.981,3.274,3.352,1.612,1.938,white);
    for(const x of [1.119,4.406])railIn(h,x,3.338,x,7.982,1.674,.019,iron);
  }else{
    for(const u of [c-.873,c,c+.875]){
      f.ledge(u-.134,u+.134,.174,1.225,-2.774,-2.067,lead);
      f.ledge(u-.147,u+.149,1.221,1.273,-2.82,-2.039,zinc);
      f.ledge(u-.09,u+.09,1.278,1.302,-2.283,-2.109,led);
    }
  }
  emitter(f.at(c,3.251,-1.711),5.242,39,0xffecc8);
  emitter(f.at(c,2.707,.389),3.683,27,0xfff3df);
  for(const u of [c-1.98,c+1.98]){
    const h=Math.min(5.994,slope(u)-.127);
    railIn(f,u,z,u,h,-.074,.044,silver);
  }
}
function railIn(f,x,z,u,h,d,r,m){rod(f.at(x,z,d),f.at(u,h,d),r,m,6);}
function west(){
  // Student Lane looks straight into this elevation. Copper-toned slats
  // turn down around the two punched windows and the shallow light well.
  const f=segment([538.032,496.851],[538.002,564.912]);
  shade(f,0,f.width,15.143,17.807,.123);
  shade(f,.02,20.242,17.774,20.212,.135);
  shade(f,0,7.519,13.958,15.145,.121);
  shade(f,60.974,f.width,13.958,15.145,.121);
  shade(f,0,f.width,11.841,13.969,.12);
  shade(f,0,2.422,.171,11.852,.12);
  shade(f,62.656,f.width,.14,11.873,.12);
  const windows=[[7.518,60.982,13.943,15.141],[8.931,56.483,9.097,11.868],[14.378,56.48,5.813,7.214]];
  for(const [a,b,l,t] of windows){
    const n=Math.ceil((b-a)/1.531);
    reveal(f,a,b,l,t,{plane:-.053,frame:graphite,divisions:n,depth:3.109,transom:.748,tint:0x8a8d81,blind:false});
    for(const z of [l,t])f.ledge(a-.094,b+.093,z-.044,z+.048,-.215,.149,strip);
    for(let x=a+.61;x<b-.358;x+=3.071){
      f.ledge(x-.207,x+.362,t-.134,t-.084,-2.661,-.685,cool);
      f.ledge(x-.493,x+.306,l+.037,l+.34,-1.864,-1.491,panel);
    }
  }
  shade(f,8.931,56.49,7.194,9.125,.125);
  shade(f,14.367,56.496,3.373,5.845,.129);
  shade(f,8.931,14.384,.191,7.247,.134);
  f.panel(17.371,55.394,.201,3.382,-1.648,vision);
  f.panel(17.371,55.394,.149,3.384,-3.557,ivory);
  for(let x=17.399;x<55.36;x+=1.427)f.ledge(x-.033,x+.037,.158,3.377,-1.774,-1.578,lead);
  f.ledge(14.36,56.522,3.163,3.372,-1.734,.116,black);
  for(const [u,b] of [[14.343,17.405],[53.118,56.542]]) {
    f.ledge(u,b,.121,3.372,-.412,.143,lead);
    for(let h=.276;h<3.314;h+=.128)f.ledge(u+.071,b-.071,h,h+.044,.131,.187,zinc);
  }
  // Clipped lower edge of the tilted northern vestibule, with aligned
  // slats on the solid half rather than a dark rectangle over the door.
  const patch=(a,b,l,t,h)=>{
    const p=f.at(a,l,.069),q=f.at(b,t,.069),r=f.at(b,h,.069),s=f.at(a,h,.069);
    quad(q,p,s,r,blade);
    for(let z=Math.min(l,t)+.133;z<h-.053;z+=.132){
      const x=a+(b-a)*Math.max(0,Math.min(1,(z-l)/(t-l)));
      if(l<t&&x>a+.006)f.ledge(a,x,z,z+.05,.064,.157,strip);
      if(l>t&&x<b-.006)f.ledge(x,b,z,z+.05,.064,.157,strip);
    }
    boxSection(p,q,.174,.248,black);
  };
  patch(56.48,62.67,3.476,11.873,11.901);
  patch(2.421,8.931,11.873,.217,11.901);
  f.ledge(0,f.width,17.778,17.959,-.314,.188,graphite);
  f.ledge(0,20.241,20.149,20.311,-.344,.191,black);
}

// South end seen above the temporary Turner gate. The high strip
// terminates here, and only the recessed service doors remain at grade.
function ends(){
  const south=segment([571.626,496.947],[538.034,496.851]);
  const w=south.width;
  shade(south,0,w,3.547,13.49,.167);
  shade(south,0,w,13.462,20.227,.165);
  shade(south,0,14.422,.141,3.584,.149);
  shade(south,19.172,w,.141,3.584,.149);
  for(const i of [0,1]){
    const u=14.433+2.368*i;
    south.ledge(u,u+2.362,.141,3.571,-.4,-.217,graphite);
    south.ledge(u+.075,u+2.286,.221,3.425,-.226,-.166,blade);
    for(let j=0;j<9;j++)south.ledge(u+.077,u+2.282,.474+j*.34,.49+j*.34,-.177,-.129,lead);
    south.ledge(u+.892,u+1.314,1.35,1.439,-.199,-.091,zinc);
    south.ledge(u-.064,u+.071,.116,3.58,-.328,.013,black);
  }
  south.ledge(19.118,19.217,.13,3.621,-.424,.00,black);
  south.ledge(14.21,19.451,3.469,3.656,-.343,.672,graphite);
  south.ledge(15.46,18.17,3.443,3.489,.37,.528,cool);
  for(const x of [14.209,19.39])rod(south.at(x,.15,.608),south.at(x,1.043,.608),.087,zinc,10);
  for(const u of [0,3.071,6.129,9.176,12.238,15.288,18.356,21.391,24.443,27.493,30.554,w])
    south.ledge(u-.029,u+.038,.121,20.293,-.102,.206,black);
  south.ledge(0,w,20.166,20.322,-.321,.225,black);
  // Construction interface. At the north the original volume steps back
  // to a lower plant terrace behind the partly completed timber floors.
  const north=segment([538.011,564.933],[571.395,564.641]);
  shade(north,0,north.width,7.647,17.762,.116);
  north.ledge(0,north.width,17.745,17.931,-.259,.14,graphite);
  north.ledge(0,north.width,.131,7.816,-.33,.016,back);
}

const meadow=new M(0x8c8057,.0217), sedum=new M(0x807550,.0217),
  membrane=new M(0x9a9b96,.0228), gravel=new M(0xbbb7ae,.0213);
function capUnit(x,y,z,w,h){
  const a=x-w/2,b=y-h/2;
  B(a-.137,b-.126,z-.029,a+w+.13,b+h+.115,z+.109,graphite);
  B(a,b,z+.108,a+w,b+h,z+.459,nickel);
  B(a-.097,b-.086,z+.434,a+w+.097,b+h+.066,z+.531,silver);
  for(let j=0;j<6;j++)B(a+.074,b+.085+j*(h-.116)/6,z+.527,a+w-.058,b+.106+j*(h-.116)/6,z+.559,lead);
}
// The 2025 ortho has two pale concrete maintenance paths in the green
// roof, a jog at its south lip and a membrane plant platform to the north.
function roof(){
  const outer=[[538.033,496.851],[537.972,517.13],[543.921,517.15],[543.839,554.98],
    [565.311,555.123],[565.402,512.75],[571.58,512.771],[571.62,496.95]];
  const low=[[571.39,564.19],[571.58,512.77],[565.4,512.75],[565.31,555.12],[543.84,554.98],
    [543.92,517.15],[537.97,517.13],[538.01,564.96],[571.39,564.632]];
  const turfed=[[539.045,497.708],[538.993,516.241],[544.849,516.242],[544.792,540.11],
    [564.467,540.128],[564.515,511.878],[570.71,511.89],[570.722,497.791],[558.05,497.768],
    [558.052,500.359],[551.583,500.354],[551.57,497.745]];
  plate(low,17.611,floor);plate(low,17.503,back,true);
  faces(low,(f,i)=>{
    if(i===2||i===3||i===4||i===5||i===1)return;
    f.ledge(0,f.width,17.574,17.927,-.316,.045,black);
    f.ledge(0,f.width,17.922,17.998,-.355,.188,lead);
    f.ledge(0,f.width,17.569,17.699,-.87,-.264,grit);
  });
  plate(outer,19.852,gravel);plate(outer,19.623,back,true);
  faces(outer,(f,i)=>{
    if(i>=1&&i<=5){
      shade(f,0,f.width,17.516,20.166,.042);
      f.ledge(0,f.width,17.563,17.734,-.113,.167,nickel);
    }
    f.ledge(-.016,f.width+.016,19.745,20.215,-.286,.091,graphite);
    f.ledge(-.023,f.width+.023,20.204,20.304,-.323,.186,lead);
    f.ledge(0,f.width,19.831,19.922,-.852,-.215,stone);
    for(let a=.187;a<f.width-.11;a+=1.62)f.ledge(a,a+.021,20.213,20.317,-.326,.193,zinc);
  });
  plate(turfed,19.943,meadow);
  faces(turfed,f=>{
    f.ledge(0,f.width,19.837,19.949,-.118,.034,sedum);
    f.ledge(0,f.width,19.914,19.971,.041,.091,nickel);
  });
  B(552.431,497.513,19.845,557.205,499.723,20.176,graphite);
  B(552.394,497.471,20.167,557.259,499.776,20.317,lead);
  for(let i=0;i<3;i++)capUnit(553.161+i*1.642,498.606,20.312,.982,1.383);
  B(544.524,540.239,19.801,564.819,554.342,19.912,membrane);
  for(let i=0;i<12;i++)B(544.681,540.549+1.164*i,19.91,564.662,540.571+1.164*i,19.929,grit);
  for(const x of [547.403,561.754])for(let j=0;j<15;j++) {
    const y=526.982+.906*j;
    B(x-.336,y-.309,19.935,x+.322,y+.345,19.996,stone);
  }
  for(let i=1;i<16;i++){
    const x=547.403+.897*i;
    B(x-.311,526.674,19.939,x+.326,527.331,20.009,stone);
  }
  for(const [x,y,w,h] of [[550.37,502.757,.783,.791],[556.97,501.829,.675,1.21],[554.703,518.992,1.374,1.421],
    [549.84,529.661,.55,2.956],[552.932,528.992,.662,1.286],[561.828,528.948,3.223,2.135],
    [545.928,542.176,3.659,1.184],[549.723,542.237,3.37,1.11],[562.78,542.338,1.001,1.342],
    [560.545,542.311,1.22,1.308],[560.629,545.07,1.423,1.524],[563.004,545.106,1.111,1.531]])
    capUnit(x,y,19.948,w,h);
  for(const [x,y] of [[545.256,505.334],[558.893,510.761],[558.946,514.867],[558.931,518.91],[558.927,522.996],[562.672,539.557]]){
    B(x-.231,y-.247,19.938,x+.238,y+.256,20.024,black);
    rod(v(x,y,19.966),v(x,y,20.4),.123,zinc,9);
    rod(v(x,y,20.412),v(x,y,20.487),.192,silver,11);
  }
  const pipes=[v(560.332,546.03,20.162),v(557.772,546.03,20.162),v(557.772,542.015,20.162),v(551.588,542.015,20.162)];
  for(let j=1;j<pipes.length;j++)for(const d of [-.096,.102])
    rod(pipes[j-1].add(v(d,d,0)),pipes[j].add(v(d,d,0)),.076,silver,8);
  B(547.834,560.04,17.554,551.59,563.932,17.966,black);
  B(547.778,559.994,17.958,551.654,563.978,18.075,nickel);
  for(const x of [566.416,568.736])capUnit(x,551.223,17.614,1.466,1.353);
  // Small restrained walkway between the plant units and crane tie-ins.
  for(const y of [540.11,546.891]){
    for(let i=0;i<10;i++)rod(v(544.751+i*2.197,y,19.91),v(544.751+i*2.197,y,20.978),.032,nickel,6);
    for(const z of [20.489,20.974])rod(v(544.742,y,z),v(564.568,y,z),.03,silver,7);
  }
}

function plaza(){
  const joints=new M(0x847d74,.0214),paver=new M(0xbab4a8,.0214);
  // The rear lane has a narrow sunken light well on the long ground
  // slot. A slab cap returns around the two ends of the glass railing.
  B(536.414,514.276,.135,539.71,550.049,.178,lead);
  B(536.329,514.076,.164,536.734,550.351,.445,stone);
  for(const y of [514.076,549.991]){
    B(536.336,y,.163,539.592,y+.36,.445,stone);
    B(536.353,y+.077,.414,538.085,y+.122,1.233,guardGlass);
    B(536.323,y+.055,1.224,538.093,y+.148,1.255,nickel);
  }
  const bleacher=segment([536.493,514.18],[536.493,550.082]);
  for(let i=0;i<24;i++){
    const x=bleacher.width*i/24;
    bleacher.panel(x+.009,x+bleacher.width/24-.011,.427,1.223,0,guardGlass);
    bleacher.ledge(x-.017,x+.018,.386,1.244,-.044,.037,zinc);
    bleacher.ledge(x+.02,x+bleacher.width/24-.018,.448,.498,-.062,.056,lead);
  }
  bleacher.ledge(-.046,bleacher.width+.027,1.212,1.251,-.045,.063,silver);
  for(const y of [516.41,522.868,529.681,537.313,544.909]){
    B(536.191,y,.159,536.437,y+2.726,.631,stone);
    for(let j=0;j<3;j++)B(535.911+.163*j,y-.031,.623,536.056+.163*j,y+2.759,.678,receiver);
    B(536.711,y,.166,537.34,y+2.711,.387,ash);
    B(536.751,y+.062,.375,537.284,y+2.662,.416,sedum);
  }
  // The accessible east walk runs along the inner face of the barrier.
  B(568.067,496.898,.078,575.546,564.713,.158,joints);
  for(let i=0;i<4;i++)for(let j=0;j<42;j++){
    const x=568.067+i*1.864,y=496.918+j*1.614;
    B(x+.008,y+.008,.153,x+1.858,y+1.607,.178,paver);
  }
  for(let i=0;i<7;i++){
    const y=518.493+i*3.131;
    B(570.468,y,.174,571.18,y+3.102,.527,stone);
    B(570.414,y,.514,571.219,y+3.105,.619,chalk);
    B(570.452,y+.01,.614,570.559,y+3.093,1.298,guardGlass);
    B(570.413,y+.013,1.287,570.551,y+3.094,1.342,silver);
  }
  for(const y of [497.368,508.81]){
    B(571.96,y,.157,574.991,y+.671,.591,stone);
    B(571.888,y-.032,.569,575.076,y+.713,.668,chalk);
    for(const x of [572.367,574.611])B(x-.169,y-.043,.186,x+.14,y+.741,.563,ash);
  }
  // Short wall-mounted service sign at the staircase.
  const f=segment([571.767,498.502],[571.773,496.911]);
  f.ledge(.172,1.34,.631,2.655,.051,.176,cobalt);
  letters(f,'100',.742,2.316,.691,.303,.204,white);
  letters(f,'DEVONSHIRE',.742,2.025,.965,.117,.203,white);
  for(const z of [1.923,1.216,.919])f.ledge(.28,1.237,z,z+.021,.168,.2,white);
  f.ledge(.477,1.027,1.334,1.803,.169,.202,nickel);
}
export function goldring(){
  group('Goldring Centre / Devonshire inclined glazing');
  stadium();
  for(let i=0;i<goldEntries.length;i++)corner(i);
  group('戈德林中心后巷与遮阳屏 · Goldring Centre west light well and end screens');
  west();ends();plaza();
  group('戈德林中心绿化屋顶 · Goldring Centre planted roof and service terraces');
  roof();
}
