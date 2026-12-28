// The curved building is set behind two rows of ribbed concrete tubs,
// parallel benches and a shallow flight. Keep both central walking lines
// clear of rails. Side planters follow the actual angle of the approach.
import { frostFlight,landing } from '../../../../../simulation/campus/civic-stairs.js';
import { block } from '../../../../../engine/geometry/context.js';
import { M,B,v,Z,quad,rod,segment,metal,ash,aluminium,light,letters,emitter } from '../../park-east/common.js';
import { oval } from '../../../core/shapes.js';
import { flight } from '../../park-east/flight.js';
import { hedge } from '../../design.js';
import { fit } from './manufactured.js';
import { ribbed } from './frost-court.js';
import { stone,face,granite } from './frost-sills.js';

const deck=new M(0xbcb4a7,.0214),wood=new M(0x744e37,.0218),black=new M(0x292b2d,.33),
  green=new M(0x577872,.35),grey=new M(0x787067,.0214),lamp=new M(0xf2e7cb,1.521),
  rust=new M(0x774936,.38),white=new M(0xe9eae2,-1.272);
const p=frostFlight;
export const Court=segment([p.x-13*p.dy,p.y+13*p.dx],[p.x+13*p.dy,p.y-13*p.dx]);
const c=Court.width/2;
function positions(callback) {
  for (const s of [-1,1])for(const [dx,d] of [
    [1.89,11.28],[5.12,11.28],[7.71,11.28],[3.71,8.34],[6.68,7.82],
  ])callback(Court.at(c+s*dx,.178,d));
}
function bench(fine){
  for(const s of [-1,1]){
    const x=.672*s;
    rod(v(x,-.186,.009),v(x,-.186,.423),.043,black,6);
    rod(v(x,.202,.009),v(x,.206,.442),.043,black,6);
    rod(v(x,-.236,.416),v(x,.267,.416),.041,black,6);
    rod(v(x,.211,.412),v(x,.359,.96),.039,black,6);
    if(!fine)continue;
    const u=x*1.191;
    rod(v(u,.274,.612),v(u,-.123,.623),.026,black,7);
    rod(v(u,-.123,.623),v(u,-.208,.55),.026,black,7);
    rod(v(u,-.208,.55),v(u,-.187,.421),.026,black,7);
    for(const t of [-.187,.206])B(x-.065,t-.069,.003,x+.073,t+.073,.037,black);
  }
  if(fine) {
    for(let j=0;j<5;j++)B(-.911,-.247+j*.104,.406,.911,-.158+j*.104,.45,wood);
    for(let j=0;j<3;j++)B(-.902,.25+j*.029,.638+j*.107,.9,.276+j*.029,.729+j*.107,wood);
  }else{
    B(-.906,-.211,.387,.906,.227,.443,wood);
    B(-.899,.274,.61,.899,.311,.923,wood);
  }
}
export function southOrders() {
  positions(q=>fit(ribbed,q,0,1.259,.899,55));
  for(const s of [-1,1]){
    const angle=Math.atan2(Court.n.y,Court.n.x)+(s<0?Math.PI:0);
    fit(bench,Court.at(c+s*7.594,.179,5.856),angle,1,1,55);
  }
}
function lamppost(q) {
  rod(q,q.add(Z.scale(.777)),.116,black,8,.079);
  rod(q.add(Z.scale(.742)),q.add(Z.scale(3.714)),.067,black,8,.047);
  for(const [z,r,h] of [[.074,.16,.106],[.66,.116,.093],[3.449,.098,.067],[3.597,.141,.146]]){
    rod(q.add(Z.scale(z)),q.add(Z.scale(z+h)),r,black,8);
  }
  oval(q.add(Z.scale(3.938)),v(.184,.184,.266),lamp,11,7);
  rod(q.add(Z.scale(4.164)),q.add(Z.scale(4.276)),.057,black,7,.027);
  emitter(q.add(Z.scale(3.799)),5.313,19,0xffebbf);
  block(q.x-.138,q.y-.138,q.x+.138,q.y+.138);
}
function plaque() {
  const f=Court,x=c+10.362;
  f.ledge(x-1.284,x+1.289,.114,.717,7.822,8.374,grey);
  f.ledge(x-1.264,x+1.275,.662,.767,7.812,8.384,face);
  f.ledge(x-1.279,x+1.284,.754,1.764,7.936,8.246,black);
  letters(f,'FROST BUILDING SOUTH',x-.242,1.507,1.768,.113,8.265,white);
  letters(f,'EDIFICE FROST SUD',x-.234,1.309,1.747,.109,8.263,white);
  letters(f,'7 QUEENS PARK CRES E',x-.239,1.073,1.681,.088,8.262,white);
  for(const [a,h] of [[.777,.269],[.986,.38],[1.121,.259]]){
    rod(f.at(x+a,1.133,8.273),f.at(x+a,1.133+h,8.273),.037,white,5);
    rod(f.at(x+a,1.137+h,8.27),f.at(x+a,1.137+h,8.287),.081,white,8);
  }
  const q=f.at(x,0,8.121);
  block(q.x-.828,q.y-.855,q.x+.839,q.y+.85);
}
export function forecourt() {
  const f=Court,z=landing(p);
  f.ledge(c-8.36,c+8.36,.03,.177,.11,23.67,deck);
  for(let d=3.28;d<=23.4;d+=1.442)f.ledge(c-8.35,c+8.35,.177,.186,d,d+.016,ash);
  for(let x=c-7;x<c+8;x+=1.76)f.ledge(x,x+.014,.177,.187,2.95,23.56,ash);
  flight(f,c,p,deck,[-5.029,-1.813,-1.487,1.487,1.813,5.029]);
  positions(q=>block(q.x-.54,q.y-.541,q.x+.544,q.y+.546));
  for(const s of [-1,1]) {
    const q=f.at(c+s*7.594,0,5.856);
    block(q.x-.557,q.y-.575,q.x+.581,q.y+.577);
    lamppost(f.at(c+s*8.186,.168,4.016));
    for(const [d,t] of [[4.39,5.86],[6.49,6.34],[6.49,4.1]]){
      const a=f.at(c+s*t,.179,d);
      rod(a,a.add(Z.scale(.351)),.119,metal,8);
      rod(a.add(Z.scale(.351)),a.add(Z.scale(.544)),.127,light,8);
      rod(a.add(Z.scale(.544)),a.add(Z.scale(.581)),.133,metal,8);
      block(a.x-.13,a.y-.13,a.x+.13,a.y+.13);
    }
    const l=s>0?c+5.222:c-14.615,r=s>0?c+14.615:c-5.222;
    f.ledge(l,r,.109,z,-2.801,1.573,stone);
    f.ledge(l,r,z-.066,z+.028,1.339,1.64,face);
    for(const y of [z+.227,z+1.041])
      rod(f.at(l,y,1.473),f.at(r,y,1.473),.025,black,6);
    for(let i=0;i<=45;i++){
      const x=l+(r-l)*i/45;
      const w=i%9===0?.028:.014;
      f.ledge(x-w,x+w,z,z+1.057,1.44,1.495,black);
    }
    f.ledge(l,r,.074,.367,1.614,2.978,grey);
    hedge(f.at(l,.321,2.272),f.at(r,.321,2.272),.976,.63,0x456135,6);
  }
  const cover=f.at(c+3.191,.183,12.116);
  rod(cover,cover.add(Z.scale(.017)),.361,rust,13);
  for(let j=-2;j<=2;j++)rod(cover.add(v(-.195,j*.087,.024)),cover.add(v(.199,j*.087,.024)),.012,metal,5);
  plaque();
}
