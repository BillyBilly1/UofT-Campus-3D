// Kensington Natural Bakery closed 31 Dec 2025. BIA's photograph shows
// the mint wall, a broad yellow laminate return and high chalkboards.
// Model the retained fit-out, not merchandise for sale.
import {B,v,rod,lead,ash,oak,brass,zinc,panel,pair} from '../bloor/detail.js';
import {typeLine} from './shop-type.js';
import {frame,colour,metal,ebony,bone,disc,loop,bar} from './shop-millwork.js';
export function formerBakery(p){
  const {a,b,mid:x,axis:door,deep,head:h,windows}=p;
  const mint=colour(0x7bbbad),yellow=colour(0xe1a821),chalk=colour(0x34403e),patina=colour(0x384a3b);
  // Painted board and trimmed lintel. Fastener marks below the old sign.
  B(a+.041,-.14,h,b-.043,.196,p.h,patina);
  B(a+.083,-.154,h+.128,b-.071,-.14,p.h-.113,colour(0x4e5940));
  B(a+.03,-.201,h,b-.032,.116,h+.108,metal);
  typeLine('460',door,-.191,h+.33,.628,.227,bone,3,.037);
  for(const u of [a+.196,x-.55,b-.219])for(const z of [h+.217,p.h-.183])disc(u,-.163,z,.017,zinc,7);
  B(a+.086,deep-.14,.182,b-.085,deep-.029,h,mint);
  B(a+.086,.349,.182,a+.139,deep-.121,h,mint);
  B(a+.144,deep-.229,.316,b-.091,deep-.132,1.085,yellow);
  for(const [u,t] of [[a+.829,1.171],[x+.53,2.511]]){
    B(u-t/2,deep-.235,1.622,u+t/2,deep-.133,2.69,chalk);
    frame(u-t/2,u+t/2,deep-.266,1.622,2.69,.024,oak);
    for(let i=0;i<3;i++)panel(u-t*.45, u+t*(.19+.07*i),deep-.243,2.104+i*.08,2.112+i*.08,lead);
  }
  const clock=a+1.638;
  disc(clock,deep-.178,2.398,.171,bone,20);loop(clock,deep-.193,2.398,.187,.021,brass,22);
  for(const [u,z]of [[.087,.04],[-.024,.121]])rod(v(clock,deep-.203,2.398),v(clock+u,deep-.203,2.398+z),.008,metal,4);
  const [l,r]=windows[0];
  B(l+.15,1.926,.186,r-.137,2.663,1.024,yellow);
  B(l+.196,.76,.186,l+.743,2.126,.796,yellow);
  for(const [x,y,u,t,z]of [[l+.09,1.89,r-.099,2.684,1.024],[l+.151,.738,l+.786,1.893,.796]]){
    B(x,y,z,u,t,z+.047,zinc);
    B(x,y-.009,z+.009,u,y+.008,z+.037,lead);
    B(x+.011,y+.009,z+.047,u-.012,t-.01,z+.054,bone);
  }
  for(const u of [l+.31,r-.354]){
    B(u-.138,2.003,1.079,u+.138,2.356,1.09,ash);
    for(const s of pair)bar(u+.103*s,2.188,1.089,.386,.008,zinc,5);
  }
  for(const z of [1.308,1.513])B(l+.17,2.019,z,r-.218,2.331,z+.021,lead);
  // Unlit ceiling battens and the printed notice, no invented sale date.
  for(const u of [l+.219,r-.321,door]){
    B(u-.128,1.17,h-.094,u+.139,2.704,h+.025,zinc);
    for(const s of pair)rod(v(u+.056*s,1.211,h-.12),v(u+.056*s,2.671,h-.12),.022,bone,7);
  }
  B(door-.16,p.d-.041,1.321,door+.156,p.d-.028,1.687,bone);
  typeLine('CLOSED',door,p.d-.046,1.592,.241,.045,ebony,0,.006);
  for(let j=0;j<4;j++)panel(door-.117,door+.103,p.d-.048,1.386+.032*j,1.395+.032*j,lead);
}
