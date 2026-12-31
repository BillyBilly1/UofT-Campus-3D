// Daylilies, fine grasses and coneflowers near the museum and water
// feature. Only the low planting is drawn here. Survey trees are emitted
// by westTrees in the shared grove.
import {M,X,Y,Z,v,pi,tau,quad,tri,beam,mix} from './craft.js';
const moss=new M(0x54682d,.235),sage=new M(0x758836,.231),
  grass=new M(0x839a45,.249),fern=new M(0x678139,.246),
  olive=new M(0x6e6d38,.239),blades=[sage,grass,fern,moss,olive],
  gold=new M(0xe5b737,.287),warm=new M(0xd79129,.237),
  cream=new M(0xeee4ad,.257),berry=new M(0xb34d71,.27),
  mauve=new M(0xe09caf,.255),tea=new M(0x825a2e,.237),
  pollen=new M(0xd7bd86,.247),ruby=new M(0xd57787,.26);

function perennial(base,theta,scale,bloom){
  for(let j=0;j<8;j++){
    const a=theta+j*2.398,r=.327+.061*Math.cos(theta+1.33*j);
    const e=v(Math.cos(a),Math.sin(a)),s=Z.cross(e);
    const foot=base.add(e.scale(.065));
    const h=scale*(.266+.153*Math.cos(theta*3.421+j));
    const p=foot.add(e.scale(.079)).add(Z.scale(h*.701));
    const q=foot.add(e.scale(r*.604)).add(Z.scale(h));
    const t=foot.add(e.scale(r)).add(Z.scale(h*.442));
    const w=s.scale(.034),b=s.scale(.014);
    const c=blades[j%5];
    quad(foot.sub(b),foot.add(b),p.add(w),p.sub(w),c);
    quad(p.sub(w),p.add(w),q.add(b),q.sub(b),blades[(j+2)%5]);
    tri(q.sub(b),q.add(b),t,c);
    tri(t.add(Z.scale(.004)),q.add(b),q.sub(b),c);
  }
  if(!bloom)return;
  const d=v(Math.cos(theta),Math.sin(theta));
  const stem=base.add(d.scale(.067)).add(Z.scale(.241));
  const top=stem.add(Z.scale((.284+.116*Math.cos(theta))*scale)).add(d.scale(.083));
  beam(stem,top,.008,.008,fern,X);
  const n=bloom===3?9:6;
  for(let i=0;i<n;i++){
    const t=tau*i/n+theta,u=v(Math.cos(t),Math.sin(t)),s=Z.cross(u).scale(.024);
    const a=top.add(u.scale(.042)).add(Z.scale(bloom===3?.003:.05));
    const b=a.add(u.scale(.049)).sub(Z.scale(bloom===3?.052:.017));
    const c=bloom===3?[mauve,berry,ruby][i%3]:bloom===2?cream:i%2?gold:warm;
    tri(top,a.add(s),a.sub(s),c);
    tri(a.sub(s),b,a.add(s),c);
    tri(b.add(Z.scale(.003)),a.sub(s),a.add(s),c);
  }
  const p=top.add(Z.scale(.036));
  tri(top.add(X.scale(.024)),top.sub(Y.scale(.027)),p,bloom===3?tea:warm);
  tri(top.add(Y.scale(.019)),top.sub(X.scale(.029)),p,bloom===3?tea:warm);
}
function plumes(p,angle,height) {
  const axis=v(Math.cos(angle),Math.sin(angle)),s=Z.cross(axis);
  for(let j=-2;j<=2;j++){
    const h=height+.071*j*Math.sin(angle*2.741);
    const q=p.add(Z.scale(h)).add(axis.scale(.084)).add(s.scale(j*.053));
    const tip=q.add(axis.scale(.046)).add(Z.scale(.171));
    quad(p.sub(s.scale(.005)),p.add(s.scale(.005)),q.add(s.scale(.003)),q.sub(s.scale(.003)),olive);
    tri(q.sub(s.scale(.021)),q.add(s.scale(.021)),tip,pollen);
    tri(q.add(axis.scale(.027)),q.sub(axis.scale(.027)),tip,cream);
    for(let k=0;k<5;k++){
      const a=mix(q,tip,k/5);
      tri(a,a.add(s.scale(.038*(k%2?1:-1))).add(Z.scale(.054)),a.add(Z.scale(.041)),pollen);
    }
  }
}
import {perennialRows50,roots50} from './tower50-plan.js';
import {plate} from './craft.js';
export function beds(){
  const mulch=new M(0x614c3a,.0213);
  for(let ring of roots50)plate(ring,.223,mulch);
  // Each line is inside a measured bed or on the lawn-facing side of
  // a seat, leaving the pedestrian loops and entrances unobstructed.
  const sections=[
    [[541.292,-1108.058],[546.732,-1112.31],21,1],
    [[542.197,-1106.637],[546.512,-1109.577],16,2],
    [[545.142,-1105.468],[548.611,-1107.497],13,1],
    [[552.569,-1095.298],[555.132,-1093.883],11,1],
    [[558.51,-1091.479],[561.011,-1089.673],12,2],
    [[560.651,-1096.248],[565.352,-1092.731],19,1],
    [[611.272,-1121.072],[615.583,-1125.684],21,3],
    [[617.455,-1110.821],[617.822,-1109.543],8,3],
    [[618.643,-1108.963],[619.493,-1109.541],6,3],
    [[655.278,-1162.416],[657.591,-1162.761],11,2],
    [[647.976,-1146.714],[649.114,-1145.531],7,1],
    [[612.774,-1264.151],[613.089,-1268.183],14,0],
    [[627.652,-1277.099],[617.291,-1277.041],23,2],
    [[634.128,-1255.074],[638.086,-1255.147],16,0],
    // Gallery Towers, the two low planted strips visible in ERA 24.
    ...perennialRows50
  ];
  for(const [i,[[x,y],[u,t],n,kind]] of sections.entries()){
    for(let j=0;j<n;j++){
      const theta=Math.sin(17.2*i+j*1.643)*pi;
      const p=mix(v(x,y,.196),v(u,t,.196),j/n).add(v(.131*Math.cos(j*2.478),.149*Math.sin(j*1.416)));
      perennial(p,theta,(i>=14?.552:.93)+.217*Math.cos(2.997*j+.17*i),j%4?kind:0);
      if(i<3&&j%3===0)plumes(p,theta,.732+.129*Math.sin(j));
    }
  }
}
