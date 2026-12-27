// 420 Yonge, Barbara Ann Scott Ice Trail. Spring condition, dry splash pad.
// The actual sunken north court is represented at the promenade level.
import {v,B,M,rod,span,place,tri,quad,oak,pewter,lead,lamp,ink,stone,iron,concrete,linen,ash,zinc,glazing,emitter,perimeter,panel,door,plate} from '../axis-north/fabric.js';
import {pavilion,basin,lawns,walks,seats,treeSites} from './court.js';
const walk=new M(0xc8c2b6,.0215),trail=new M(0xd5d4ca,.0214),seam=new M(0x918a82,.0216);
const maple=new M(0xc48b54,.0213),cedar=new M(0x995328,.0214),grass=new M(0x778d53,.023);
const splash=new M(0x94b0a9,.0212),sedge=new M(0x85713e,.023),mulch=new M(0x65543d,.0215);
function hut(){
  plate(pavilion,.247,concrete);
  const height=(x,y)=>4.38-.084*(x-1481)+.057*(y+553);
  const out=(i,d)=>{const [x,y]=pavilion[i%6],u=x+1.27*(x-1481)/5,t=y+1.27*(y+553)/6;
    return v(u,t,height(u,t)+d)};
  const peak=v(1481,-553,4.38);
  perimeter(pavilion,(w,i)=>{
    const a=pavilion[i],b=pavilion[(i+1)%6],z=height(...a),h=height(...b);
    const n=Math.round(w/1.43);
    for(let j=0;j<n;j++){
      const l=w*j/n,r=w*(j+1)/n,p=z+(h-z)*j/n,q=z+(h-z)*(j+1)/n;
      const opaque=(i===2||i===3&&j<3||i===4&&j>1);
      quad(v(l,.025,.21),v(r,.025,.21),v(r,.025,q),v(l,.025,p),opaque?ash:glazing());
      B(l-.042,-.071,.211,l+.042,.128,p,opaque?stone:iron);
      if(opaque) {
        for(let k=l+.14;k<r;k+=.156)B(k,-.044,.243,k+.077,.027,p+(k-l)*(q-p)/(r-l),i===2?concrete:cedar);
      }else {
        B(l,-.071,2.52,r,.106,2.607,iron);
        if((i===0||i===1)&&j===2)door((l+r)/2,-.038,.236,r-l-.038,2.314,iron);
        else B(l,-.029,.221,r,.149,.379,zinc);
      }
    }
    rod(v(0,.126,z-.12),v(w,.126,h-.12),.137,cedar,6);
  });
  for(let i=0;i<6;i++){
    const m=out(i,.17),o=out(i+1,.17),u=out(i,-.11),t=out(i+1,-.11);
    tri(peak.add(v(0,0,.17)),m,o,pewter);
    tri(peak.add(v(0,0,-.11)),t,u,maple);
    quad(u,t,o,m,zinc);
    rod(m,o,.049,lead,7);
  }
  // Continuous glulam rafters across the raked ceiling.
  for(let i=0;i<=34;i++){
    const t=i/34;
    const sample=(l,r,k)=>l.add(r.sub(l).scale(k));
    const a=sample(out(5,-.178),out(0,-.178),t),b=sample(out(3,-.178),out(2,-.178),t);
    rod(a,b,.074,i%5?oak:maple,5);
    if(i===8||i===22)rod(sample(a,b,.21),sample(a,b,.74),.052,lamp,6);
  }
  span(pavilion[0],pavilion[1],w=>{
    B(.14,3.23,.22,w,3.52,3.59,stone);
    for(let i=0;i<7;i++){
      const x=.24+i*.764;
      B(x,3.055,.337,x+.716,3.22,2.379,i===3?cedar:oak);
      for(let j=0;j<3;j++)B(x+.124,3.046,2.187-.068*j,x+.566,3.061,2.209-.068*j,iron);
      B(x+.618,3.011,1.063,x+.657,3.057,1.284,lead);
    }
    for(const u of [.18,3.81]){
      B(u,1.298,.64,u+1.91,1.674,.712,maple);
      for(const j of [u+.22,u+1.66])B(j,1.31,.21,j+.092,1.661,.651,iron);
    }
  });
  emitter(v(1478.8,-553.86,2.95),8.5,41,0xffd7a3);
}
function loop(){
  // Follow the west bend, then sweep back around the fountain to the pavilion.
  const controls=[[1457,-532.4],[1466,-533.1],[1472,-536.8],[1474,-541],[1471.2,-551],[1470.8,-563],[1469,-572.3],[1463,-579.5],[1455,-582.1],[1447,-580.6],[1439.6,-572.1],[1436.4,-560.7],[1437.2,-551.7],[1441.5,-542.6],[1449,-536.1]];
  const count=controls.length;
  function point(t){
    const i=Math.floor(t),u=t-i;
    const [a,b,c,d]=[-1,0,1,2].map(j=>v(...controls[(i+j+count)%count],.222));
    return b.add(c.sub(a).scale(.5*u)).add(a.scale(2).sub(b.scale(5)).add(c.scale(4)).sub(d).scale(.5*u*u))
      .add(d.sub(a).add(b.sub(c).scale(3)).scale(.5*u*u*u));
  }
  const at=(t,s)=>{
    const diff=point(t+.001).sub(point(t-.001));
    return point(t).add(v(-diff.y,diff.x,0).scale(s/diff.len()));
  };
  for(let i=0;i<count*6;i++){
    const t=i/6,u=(i+1)/6;
    for(const [a,b,m] of [[-2.72,-2.52,seam],[-2.52,2.52,trail],[2.52,2.72,seam]])
      quad(at(t,a),at(u,a),at(u,b),at(t,b),m);
    if(!(i%3))rod(at(t,-2.62),at(t,2.62),.013,seam,5);
  }
}
export function court(){
  B(1415,-593,.153,1492,-499,.192,walk);
  B(1492,-567.29,.154,1514,-477.4,.192,walk);
  for(const [i,p] of walks.entries())for(let j=1;j<p.length;j++){
    span(p[j-1],p[j],w=>{
      const d=[1.44,1.82,1.16,1.25,.91,.91,.94,1.75,1.32,1.16][i];
      const h=.194+i*.0011;
      B(0,-d,.16,w,d,h,linen);
      for(let x=0;x<w;x+=2.49)B(x,-d,h,x+.023,d,h+.003,seam);
    });
  }
  for(const [i,p] of lawns.entries()){
    plate(p,.213,i===5?mulch:grass);
    perimeter(p,w=>{
      B(0,-.071,.162,w,.059,.223,stone);
      if(i===5||i===6)for(let j=.25;j<w;j+=.459)rod(v(j,.33,.21),v(j,.33,.42+.14*Math.sin(j)),.23,sedge,6,.18);
    });
  }
  loop();
  plate(basin,.226,splash);
  perimeter(basin,w=>B(0,-.082,.199,w,.04,.237,pewter));
  for(const [x,y] of [[1459.18,-558.71],[1459.05,-563.84],[1462.92,-565.83]]){
    rod(v(x,y,.218),v(x,y,.243),.292,zinc,14);
    for(let i=0;i<7;i++){
      const a=x+.181*Math.sin(i*.8976),b=y+.181*Math.cos(i*.8976);
      rod(v(a,b,.24),v(a,b,.249),.042,ink,6);
    }
  }
  for(const [x,y,a,back] of seats)place(v(x,y,0),v(Math.cos(a),Math.sin(a),0),()=>{
    for(const s of [-.77,.77]){
      B(s-.05,-.195,.175,s+.05,.204,.616,iron);
      if(back)rod(v(s,.181,.501),v(s,.297,1.11),.036,iron,6);
    }
    for(let j=0;j<6;j++){
      B(-1,-.275+j*.095,.59,1,-.2+j*.095,.663,oak);
      if(back&&j<4)B(-1,.185+.017*j,.77+j*.094,1,.234+.017*j,.844+j*.094,maple);
    }
  });
  for(const [x,y] of treeSites)rod(v(x,y,.193),v(x,y,.236),.53,mulch,9);
  for(const [x,y,a] of [[1438,-576,.25],[1447,-536,1.34],[1473,-533,2.18],[1487,-563,-.79],[1461,-586,-1.12],[1427,-555,0],[1497,-541,2.11]]){
    const p=v(x,y,5.35),q=p.add(v(1.18*Math.cos(a),1.18*Math.sin(a),0));
    rod(v(x,y,.198),p,.091,iron,8,.061);rod(p,q,.089,iron,7);
    rod(q,v(q.x,q.y,5.21),.214,lamp,8,.199);
    emitter(v(q.x,q.y,5.07),10,49,0xffdfbd);
  }
  hut();
}
