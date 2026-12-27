import {emitter} from './fittings.js';
import {garment,shoe,spots,camel,blush,plum,jean,folds} from './merchandise.js';
import { ShapeUtils, Vector2 } from 'three';
import { scotiaBloor, scotiaYonge } from './branches.js';
// Survey 171485–95. The white edge isn't a flat band: the slab nose moves in
// depth and height. Widening the middle bay makes the pinched return above Yonge.
import { B, M, X, Y, Z, v, pair, place, group, panel, quad, rod, face, perimeter, rect,
  crown, sign, iron, sand, glazing, black, zinc, snow, charcoal, bronze, ash, glowing,
  condenser, vitrine, brass, ruby, smoke, lead, rail, lamp, stone, oak, cream, lights, casework, sneakers,
  fascia, subway, jersey, table, cobalt, buff, pale, shade } from './fittings.js';
const frit=new M(0xd8dee1,.389), blue=new M(0x7799b2,-7),steel=new M(0x4d637a,.479),
  shadeBlue=new M(0x334c63,.37),whiteRail=new M(0xbeced7,-8), orange=new M(0xe58435,1.918);
function balcony(a,b,z,f,deck){
  const u=a.x,d=b.x;
  const p=(point,h,extra=0)=>v(point.x,point.y+extra,z+point.z+h);
  const render=(lo,hi,mat,depth=0)=>quad(p(a,lo,depth),p(b,lo,depth),p(b,hi,depth),p(a,hi,depth),mat);
  render(0,.232,frit);
  render(.232,1.011,deck?whiteRail:frit,.039);
  render(1.011,1.092,snow);
  quad(p(a,.232),p(b,.232),v(d,.31,z+.232),v(u,.31,z+.232),ash);
  quad(p(b,0),p(a,0),v(u,.31,z),v(d,.31,z),smoke);
  if(deck||f%12===0)face(p(a,.212,.031),X.scale(.032),Z.scale(.82),zinc);
}
function residential(w,i){
  const z0=29.2, rise=3.11, peak=z0+71*rise;
  for(let j=0;j<71;j++) {
    const z=z0+j*rise;
    panel(0,w,1.43,z,z+rise,(j+2*i)%5===0?smoke:shadeBlue);
    panel(0,w,.232,z,z+rise,blue);
    B(-.021,.147,z,w+.021,1.56,z+.267,steel);
    if(j%4===2)panel(.5,w*.43,.78,z+2.29,z+2.91,ash);
    if(i%2===0){
      // The balcony stacks bracket an exposed glass slot. Successive floors
      // follow a different sweep around the corners of the tower.
      for(const s of pair){
        const right=s>0;
        const a=right?w*.531:-1.67,b=right?w+1.67:w*.469;
        const p=t=>{
          const k=right?t:1-t;
          const curve=.91*Math.sin(k*Math.PI*2.4+j*.069+i*.92);
          const radius=1.765-.04*Math.cos(j*.11);
          return v(a+(b-a)*t,-(radius+curve*Math.sin(k*Math.PI)+.36*Math.cos(k*11.52)),Math.sin(k*6.28+j*.124)*.186);
        };
        let q=p(0);
        for(let n=1;n<=12;n++){
          const r=p(n/12);
          balcony(q,r,z,j,j<5);
          q=r;
        }
        for(const x of [p(0),p(1)])face(v(x.x,x.y,z+x.z),Y.scale(.47-x.y),Z.scale(1.082),frit);
      }
    }else{
      // East and west have a tall central glass bay and much shorter returns.
      for(const x of [0,w-6.17]){
        const end=x===0;
        const p=t=>v(x+t*6.17,-1.82+.4*Math.sin(t*4.12+j*.073),.115*Math.cos(j*.19+t*3));
        for(let k=0;k<6;k++)balcony(p(k/6),p((k+1)/6),z,j,false);
        const u=p(end?1:0);
        face(v(u.x,u.y,z+u.z),Y.scale(.38-u.y),Z.scale(1.082),frit);
      }
      panel(w*.26,w*.75,.127,z+.26,z+.92,steel);
    }
  }
  for(let j=0;j<=16;j++){
    const a=j*w/16;
    B(a-.036,.105,z0,a+.036,.273,257.7,zinc);
  }
  B(0,0,peak,w,.59,257.7,steel);
  for(let j=0;j<16;j++)panel(j*w/16+.058,(j+1)*w/16-.058,-.039,peak+.21,257.37,shadeBlue);
  B(-.22,-.21,257.41,w+.22,.34,257.7,frit);
}
function firstCapital(){
  // Northeast corner of the podium, viewed looking south from Bloor. The
  // passage to the residential lobby separates Mango from the corner branch.
  const glassFins=(w)=>{
    B(0,-1.63,6.53,w,.441,6.65,zinc);
    face(v(0,-1.83,6.72),X.scale(w),Y.scale(2.15),glazing(-8));
    const n=Math.round(w/1.18);
    for(let j=0;j<=n;j++){
      const x=j*w/n;
      B(x-.032,-1.84,6.583,x+.028,.073,6.768,frit);
      B(x-.025,-.142,.235,x+.025,-.076,14.89,zinc);
      for(const h of [3,5,7,9,11,13])B(x-.066,-.164,h,x+.066,.161,h+.087,zinc);
      if(j%2===0)B(x-.069,-1.257,6.47,x+.069,-1.12,6.551,lamp);
    }
  };
  place(v(1631.62,605.91),v(-.9764,.216,0).unit(),()=>{
    const w=20.276;
    vitrine(0,w,6.55,8,[3,4],black,6.17,iron);
    vitrine(0,w,14.87,9,-1,iron,5.62,black,6.66);
    glassFins(w);
    B(5.4,-.302,3.05,14.88,.171,5.27,black);
    // The hooked end turns back on itself. Triangulate the boundary in
    // the XZ plane instead of assuming both bezier curves advance in X.
    const edge=[];
    const sweep=(a,b,c,d)=>{
      for(let j=0;j<16;j++){
        const t=j/16,q=1-t;
        const at=k=>a[k]*q*q*q+3*b[k]*q*q*t+3*c[k]*q*t*t+d[k]*t*t*t;
        edge.push(new Vector2(at(0),at(1)));
      }
    };
    sweep([7.68,4.96],[6.13,3.45],[6.94,3.06],[8.29,3.437]);
    edge.push(new Vector2(8.29,3.437),new Vector2(13.441,4.959));
    sweep([8.965,4.171],[7.62,3.936],[7.247,4.291],[7.68,4.96]);
    const outline=edge.map(pt=>v(pt.x,-.393,pt.y));
    for(const [a,b,c]of ShapeUtils.triangulateShape(edge,[]))
      quad(outline[a],outline[b],outline[c],outline[c],glowing);
    for(let j=0;j<outline.length;j++){
      const a=outline[j],b=outline[(j+1)%outline.length];
      quad(a,a.add(Y.scale(.102)),b.add(Y.scale(.102)),b,snow);
    }
    // Staggered footwear walls in both floors of the east retail unit.
    for(const a of [.77,13.05]){
      B(a,4.162,.182,a+6.197,4.876,4.641,bronze);
      for(let j=0;j<5;j++){
        const z=.699+j*.664;
        B(a+.157,3.711,z,a+6.147,4.339,z+.081,black);
        B(a+.157,3.681,z-.041,a+6.147,3.738,z+.015,lamp);
        for(let k=0;k<7;k++)shoe(a+.549+k*.852,3.966,z+.084,[snow,ruby,zinc,cream][(j+k)%4],'sport');
      }
    }
    B(12.848,.733,1.34,18.673,.922,3.358,black);
    sign('RUN',15.453,.648,1.721,4.038,1.292,new M(0xe53329,1.45),.244);
    for(let j=0;j<17;j++){
      B(1.141+j*1.174,4.188,7.03,1.192+j*1.174,4.351,14.721,smoke);
    }
    for(let j=0;j<5;j++){
      B(.721,3.833,7.26+j*1.369,19.732,4.084,7.399+j*1.369,black);
      for(let k=0;k<19;k++){
        const x=1.016+k*.983;
        B(x,3.837,7.404+j*1.369,x+.39,4.113,7.693+j*1.369,[ash,ruby,bronze][(j+k)%3]);
        B(x-.017,3.802,7.664+j*1.369,x+.406,4.123,7.726+j*1.369,black);
        shoe(x+.185,3.947,7.728+j*1.369,(j+k)%2?snow:ruby,'sport');
      }
    }
    for(let j=0;j<4;j++){
      casework(1.93+j*4.39,1.63+(j%2)*1.87,2.05,'shoes');
      casework(2+j*4.71,1.86,2.23,'shoes',6.686);
      B(1.31+j*4.86,.973,7.52,1.49+j*4.86,1.104,13.83,ruby);
    }
    sign('NIKE',10,1.57,10.72,5.44,1.14,glowing,.213);
  });
  place(v(1611.82,610.29),v(-.996,-.089).unit(),()=>{
    const w=19.714;
    vitrine(0,w,6.58,8,[3,4],black,5.81,stone);
    vitrine(0,w,14.95,8,-1,iron,4.91,bronze,6.69);
    glassFins(w);
    sign('MANGO',9.85,-.279,3.49,5.68,.75,glowing);
    for(const [j,m] of [bronze,snow,black,cream].entries()){
      const x=[1.77,4.81,14.19,17.74][j];
      rail(x,4.71,2.762);
      B(x-.69,1.11,.181,x+.69,2.08,.49,m===black?ash:buff);
      garment(x,1.588,.49,m,['coat','dress','shirt','dress'][j],1.26);
      shoe(x-.248,1.268,.49,j<2?plum:camel,j===0?'boot':'heel');
      spots(x-.876,x+.876,.882,6.379,3,brass);
      B(x-.977,1.311,6.714,x+.977,2.68,7.214,buff);
      garment(x,1.982,7.214,[blush,cream,jean,plum][j],'dress',1.43);
      for(const k of pair)rod(v(x+k*.833,1.499,7.213),v(x+k*.833,1.499,10.227),.037,brass,6);
      B(x-.93,1.421,10.18,x+.928,1.618,10.236,lamp);
      emitter(v(x,.891,9.676),5.138,53,0xffdda4,2);
    }
    for(let j=0;j<31;j++){
      const x=j*.63,y=3.842+.341*Math.sin(j*.707);
      B(x,y,6.76,x+.402,y+.251,14.67,j%4===0?ash:buff);
      if(j%4===0)B(x+.177,y-.087,10.181,x+.217,y,14.37,lamp);
    }
    sign('MANGO',9.826,1.307,10.467,5.426,.82,snow);
  });
  place(v(1592.2,608.53),X.scale(-1),()=>{
    vitrine(0,10.13,7.1,4,[1,2],zinc,7.17,bronze);
    lights(0,10.13,7.1,14.99,5,iron);
    fascia(0,10.13,5.21,5.94,black,'ONE BLOOR',glowing,.281,.279);
    for(let j=0;j<3;j++)B(.43+j*3.13,-.192,.117,.81+j*3.13,.274,14.91,zinc);
    for(let j=0;j<2;j++)table(1.72+6.93*j,2.67);
  });
  place(v(1582.08,608.53),v(-.783,.623).unit(),()=>vitrine(0,2.617,14.9,2,-1,iron,3.19,iron));
  place(v(1580.03,610.14),X.scale(-1),()=>{
    vitrine(0,13.63,6.51,6,[2,3],black,6.19,bronze,.179,.14,2);
    vitrine(0,13.63,14.91,6,-1,zinc,4.82,oak,6.62,.14,2);
    glassFins(13.63);
    scotiaBloor();
  });
}
function ballroom(){
  // The entrance is left of the amber stair. Its external stringer and the
  // orange inner drum are separate from the laminated glass at the street.
  const amber=new M(0xff680d,1.688), coral=new M(0xef470c,1.547),
    caramel=new M(0xcf5a28,.324),gold=new M(0xffc477,1.591);
  vitrine(39.11,47.18,6.59,3,0,black,5.683,bronze);
  const p=(i,r,z)=>v(44.297+r*Math.cos(i*.132-3.006),3.206+r*Math.sin(i*.132-3.006),z);
  for(let j=0;j<48;j++){
    const a=p(j,1.211,.204),b=p(j+1,1.211,.204);
    quad(a,b,b.add(Z.scale(6.162)),a.add(Z.scale(6.162)),j%8===1?coral:amber);
    if(j%3===0)rod(a,a.add(Z.scale(6.139)),.019,brass,5);
  }
  for(let i=0;i<33;i++){
    const z=.193+i*.158;
    const a=p(i,1.207,z),b=p(i,2.414,z),c=p(i+1,2.414,z),d=p(i+1,1.207,z);
    quad(a,b,c,d,cream);
    quad(a,b,b.sub(Z.scale(.161)),a.sub(Z.scale(.161)),bronze);
    const e=p(i,2.442,z-.281),f=p(i+1,2.442,z-.123);
    quad(e,f,f.add(Z.scale(1.32)),e.add(Z.scale(1.32)),i%6===3?coral:amber);
    const innerA=p(i,2.399,z-.281),innerB=p(i+1,2.399,z-.123);
    quad(innerB,innerA,innerA.add(Z.scale(1.32)),innerB.add(Z.scale(1.32)),caramel);
    for(const h of [.02,1.292])rod(e.add(Z.scale(h)),f.add(Z.scale(h)),.031,gold,6);
    rod(e.add(Z.scale(1.332)),f.add(Z.scale(1.332)),.052,brass,7);
    if(i%2===0)rod(e,e.add(Z.scale(1.318)),.022,brass,5);
  }
  // High marquee with bulb rails suspended behind the first curtain, lower
  // secondary illuminated wordmark fixed to the stair on the window side.
  for(const x of [39.588,42.132,44.598]){
    rod(v(x,.581,4.866),v(x,.581,6.478),.023,bronze,6);
    B(x-.117,.51,4.917,x+.118,.66,5.129,bronze);
  }
  amberReturn();
  B(39.343,.337,3.467,44.826,.593,5.025,bronze);
  sign('THE',39.927,.278,4.653,.911,.206,gold);
  sign('BALLROOM',42.047,.217,3.931,5.102,.688,glowing,.132);
  sign('BALLROOM',42.079,.214,3.931,5.102,.688,glowing,.132);
  sign('BOWL',43.739,.232,3.555,1.727,.257,glowing);
  for(let i=0;i<32;i++)for(const z of [3.491,4.951]){
    const x=39.459+.169*i;
    rod(v(x,.284,z),v(x,.228,z),.047,lamp,7);
  }
  for(const t of [39.362,44.778])for(let i=0;i<8;i++){
    const z=3.607+i*.169;
    rod(v(t,.274,z),v(t,.227,z),.046,glowing,6);
  }
  B(42.273,.585,1.283,46.543,.678,2.382,caramel);
  sign('BALLROOM',44.348,.427,1.677,3.874,.443,gold,.146);
  sign('BOWL',45.63,.384,1.351,1.059,.208,glowing);
  for(const x of [39.351,41.74,44.411,46.987]){
    B(x-.031,.261,3.117,x+.031,.291,6.283,black);
    for(const z of [3.144,4.331,5.719])B(x-.094,.068,z,x+.096,.249,z+.059,zinc);
  }
  for(const z of [3.161,5.588])B(39.217,.041,z,47.071,.198,z+.057,black);
  B(39.289,3.074,2.906,41.747,3.324,3.161,bronze);
  B(39.378,3.046,2.873,41.661,3.088,2.953,gold);
  for(const x of [40.41,43.531,46.022])emitter(v(x,.629,3.016),5.477,54,0xff9742,2);
}
function eastYonge(){
  place(v(1566.4,610.14),Y.scale(-1),()=>{
    vitrine(0,32.34,6.59,13,[6,7],black,4.89,stone,.179,.14,1);
    vitrine(0,32.34,14.97,13,-1,zinc,5.67,ash,6.66,.14,1);
    scotiaYonge();
    vitrine(32.34,39.11,6.59,3,[0,1],zinc,6.94,ash);
    B(32.34,.173,3.077,39.11,.691,4.017,bronze);
    sign('SUBWAY',36.58,.081,3.274,3.479,.42,glowing);
    subway(34.463,-.681,3.592);
    B(32.56,-1.113,4.537,38.99,-.483,5.487,snow);
    sign('ONE BLOOR',35.841,-1.161,4.837,4.141,.345,black);
    for(let j=0;j<9;j++) {
      B(33.014,1.39+j*.527,4.361,38.611,1.59+j*.527,4.49,lamp);
      B(32.49+j*.671,-.982,6.07,32.611+j*.671,-.862,6.213,lamp);
    }
    ballroom();
    vitrine(47.18,73.08,6.59,11,[3,7],black,5.47,oak);
    fascia(48.2,72.82,3.79,4.92,ruby,'CHICK FIL A',glowing,.33,.66);
    chickenCounter();
    for(const [j,x]of [48.861,51.618,53.251,57.964,60.39,62.916,67.569,69.487,71.883].entries())
      table(x,1.543+(j%2)*1.124);
    lights(32.34,73.08,6.59,14.98,19,iron);
    for(let j=0;j<36;j++){
      B(j*2.03,-1.41,6.37,j*2.03+.061,.29,6.56,frit);
      face(v(j*2.03,-1.37,6.47),X.scale(2.019),Y.scale(1.41),glazing(-8));
    }
  });
}
export function oneEast(){
  group('布洛尔东街一号 · One Bloor East / Nike, Mango and Yonge retail');
  firstCapital();eastYonge();
  const base=[[1566.4,537.06],[1617.88,534.31],[1618.57,571.91],[1631.61,572.44],[1631.62,605.91],[1611.82,610.29],[1592.2,608.53],[1582.08,608.53],[1580.03,610.14],[1566.4,610.14]];
  perimeter(base,(w,i)=>{
    if(i<4){
      B(0,.36,.147,w,.596,5.13,ash);
      for(let x=.12;x+3.44<w;x+=5.4){
        B(x,.047,.17,x+3.22,.396,4.19,iron);
        for(let j=0;j<12;j++)panel(x,x+3.22,.038,.39+j*.31,.441+j*.31,zinc);
      }
      lights(0,w,5.13,14.93,Math.ceil(w/2.4),iron);
    }
    B(0,-.164,14.69,w,.91,15.08,steel);
  });
  crown(base,15.09);
  const podium=[[1568,537.09],[1609.4,534.15],[1610.18,571.45],[1612,605.87],[1594.82,607.56],[1567.86,607.96]];
  perimeter(podium,(w,i)=>{
    lights(0,w,15.08,29.19,Math.ceil(w/1.64),steel);
    for(let j=0;j<4;j++){
      const z=15.08+3.406*j;
      const p=t=>v(w*t,-.98-1.54*(1+Math.cos(t*9.8+j*.45+i)),.202*Math.sin(t*9+j*.472));
      for(let k=0;k<26;k++)balcony(p(k/26),p((k+1)/26),z,j,false);
      B(0,.19,z,w,1.12,z+.256,steel);
    }
  });
  // Unlike a disconnected pair of straight slab runs, each corner has a continuous curved return.
  for(let i=0;i<podium.length;i++) {
    const prev=(i+podium.length-1)%podium.length;
    const a=v(...podium[prev]),b=v(...podium[i]),c=v(...podium[(i+1)%podium.length]);
    const e=b.sub(a).unit().cross(Z), f=c.sub(b).unit().cross(Z);
    for(let j=0;j<4;j++) {
      const corner=t=>{
        const depth=(1-t)*(.98+1.54*(1+Math.cos(9.8+j*.45+prev)))+t*(.98+1.54*(1+Math.cos(j*.45+i)));
        return b.add(e.scale(1-t).add(f.scale(t)).unit().scale(depth)).add(Z.scale(15.08+3.406*j+.202*((1-t)*Math.sin(9+j*.472)+t*Math.sin(j*.472))));
      };
      for(let k=0;k<8;k++) {
        const p=corner(k/8),q=corner((k+1)/8);
        quad(p,q,q.add(Z.scale(1.09)),p.add(Z.scale(1.09)),frit);
        quad(q,p,v(b.x,b.y,p.z),v(b.x,b.y,q.z),smoke);
      }
    }
  }
  crown(podium,29.2,steel);
  for(const x of [1574,1581,1597,1603])condenser(x,547,29.2,3.17);
  group('布洛尔东街一号波形阳台 · One Bloor East / undulating slab edges');
  const tower=rect(1579.25,572.74,1610.8,608.44);
  perimeter(tower,residential);crown(tower,257.7,steel);
  B(1583.9,577.01,257.72,1604.99,602.07,257.86,ash);
}
// The orange stair continues behind the marquee in the owner's photograph.
// A folded upper return and two glowing reveals stay behind the glass.
function amberReturn(){
  const saffronLight=new M(0xff831b,1.839),tangerine=new M(0xfd520b,1.537),
    apricot=new M(0xffbe4a,1.751),brassEdge=new M(0xf79b3b,.455);
  const at=(j,t,d=0)=>{
    const f=j/28,theta=-2.401+f*1.995;
    const x=44.188+2.658*Math.cos(theta);
    const y=3.59+2.55*Math.sin(theta)+d+t*.171;
    const z=4.395-2.399*f+.274*Math.sin(f*Math.PI)+t*1.931;
    return v(x,y,z);
  };
  for(let j=0;j<28;j++){
    const a=at(j,0),b=at(j+1,0),c=at(j+1,1),d=at(j,1);
    quad(a,b,c,d,j%4===2?tangerine:saffronLight);
    quad(at(j,1,.059),at(j+1,1,.059),at(j+1,0,.059),at(j,0,.059),tangerine);
    quad(d,c,at(j+1,1,.062),at(j,1,.062),brassEdge);
    quad(a,at(j,0,.06),at(j+1,0,.06),b,brassEdge);
    rod(a,b,.039,apricot,6);
    rod(d,c,.034,apricot,6);
    if(j%4===1)rod(a,d,.009,copperLine,5);
  }
  // Bulb canopy and small bowling pin in the lower window.
  for(const z of [3.306,5.936])B(39.32,.381,z,46.882,.517,z+.051,copperLine);
  for(const x of [39.391,41.727,46.919]){
    B(x-.046,.276,.207,x+.046,.368,5.932,brassEdge);
    B(x-.018,.251,.384,x+.017,.289,5.888,apricot);
  }
  for(let k=0;k<4;k++)for(let j=0;j<12;j++){
    const x=39.497+j*.629,y=-.986+k*.388;
    B(x-.108,y-.073,6.317,x+.108,y+.077,6.386,bronze);
    rod(v(x,y,6.243),v(x,y,6.348),.073,apricot,8,.057);
  }
  const pin=[[0,1.002],[.163,1.009],[.241,1.171],[.247,1.37],[.171,1.637],[.083,1.818],[.073,1.994],[.126,2.227],[.13,2.412],[.084,2.533],[0,2.571]];
  for(const s of pair){
    const p=j=>v(42.073+s*pin[j][0],.333,pin[j][1]);
    for(let j=1;j<pin.length;j++)rod(p(j-1),p(j),.023,apricot,6);
  }
  for(const z of [1.874,1.963])rod(v(41.992,.328,z),v(42.154,.328,z),.019,glowing,5);
  for(const u of [39.612,40.512,41.479]){
    B(u-.022,3.077,.203,u+.022,3.213,3.041,bronze);
    B(u-.013,3.044,.261,u+.014,3.086,3.018,saffronLight);
  }
  for(const x of [42.684,44.972,46.196]){
    emitter(v(x,.686,4.63),4.618,91,0xff861c,2);
    emitter(v(x,1.63,1.347),4.119,54,0xff9938,2);
  }
}
const copperLine=new M(0xbc672c,.497);
function chickenCounter(){
  const porcelain=new M(0xf5eee1,.32);
  // The dining tables are set apart from the counter and both entrances.
  for(const [l,r]of [[48.012,53.981],[56.979,63.182],[66.479,72.626]]){
    B(l,4.373,.192,r,5.142,1.258,bronze);
    B(l-.067,4.281,1.245,r+.061,5.181,1.347,porcelain);
    for(let i=0;i<16;i++)B(l+.117+i*.352,4.321,.272,l+.257+i*.352,4.388,1.211,oak);
    for(let j=0;j<3;j++){
      const x=l+(j+.5)*(r-l)/3;
      B(x-.877,4.983,2.174,x+.88,5.131,3.291,black);
      panel(x-.816,x+.812,4.976,2.238,3.209,porcelain);
      B(x-.774,4.958,2.996,x+.761,4.985,3.177,ruby);
      for(let k=0;k<6;k++)panel(x-.724,x+.637-.063*(k%3),4.939,2.298+k*.113,2.325+k*.113,bronze);
      B(x-.171,4.501,1.342,x+.144,4.783,1.63,iron);
      B(x-.297,4.463,1.503,x+.287,4.561,1.846,black);
      B(x-.199,4.454,1.551,x+.192,4.49,1.799,smoke);
      rod(v(x,3.961,3.673),v(x,3.961,6.433),.017,bronze,6);
      rod(v(x,3.961,3.428),v(x,3.961,3.734),.205,glowing,11,.133);
    }
    B(l+.219,3.632,3.981,r-.218,3.71,4.051,lamp);
    emitter(v((l+r)*.5,3.726,3.013),5.739,58,0xffdaa1,2);
  }
}
