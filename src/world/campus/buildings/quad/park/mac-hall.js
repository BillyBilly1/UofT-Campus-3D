// Macdonald Block has paired bronze-clad uprights through both levels.
// The deeper recess at the western link receives the Whitney bridge.
// There are no shop fronts at the three perimeter gardens.
import { M,B,v,rod,quad,segment,group,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { lobbySeats } from './mac-arcade.js';
const mullion=new M(0x2a2927,.38),brass=new M(0x665443,.54), trim=new M(0x898680,.51),
  dark=new M(0x252525,.36),silver=new M(0xaba399,.48),
  glass=new M(0xa0b0ad,-6),vision=new M(0x919f9a,-7),
  sky=new M(0x888b81,.0214),wall=new M(0x887f70,.0214),chalk=new M(0xd9d0bc,.0214),
  floor=new M(0xb2a99a,.0216),beam=new M(0x6e675b,.0216),
  lining=new M(0x9c7753,.0218),seat=new M(0x6b553d,.0218),lit=new M(0xffedc5,1.38),
  deep=new M(0x484644,.53),sand=new M(0xc3baad,.0216),bound=new M(0x4e4b47,.27);
const middle=4.341,top=8.124;
function screen(f,x,rise,z,width){
  const a=x-width*.5,b=x+width*.5;
  f.ledge(a,b,z+.274,z+rise,-3.374,-3.276,lining);
  for(let i=0;i<17;i++){
    const u=a+width*(i+.5)/17;
    f.ledge(u-.031,u+.033,z+.289,z+rise-.01,-3.321,-3.199,seat);
  }
  f.ledge(a-.081,b+.079,z+.023,z+.313,-3.543,-3.069,wall);
  f.ledge(a-.084,b+.082,z+rise-.033,z+rise+.188,-3.511,-3.167,wood);
}
const wood=new M(0x705844,.0218);
function interior(f,l,r,z,door,back=4.78){
  const mid=(l+r)/2,d=back;
  f.ledge(l,r,z-.178,z-.026,-d-.083,-.058,floor);
  f.ledge(l,r,middle-.344,middle+.167,-d-.073,-.049,wall);
  f.ledge(l,r,top-.196,top+.314,-d-.064,-.019,chalk);
  f.panel(l,r,z-.126,top,-d,wall);
  f.panel(l,r,z+.352,middle-.677,.191-d,door?deep:sky);
  f.ledge(l+.057,r-.052,z+.116,z+.322,.116-d,.233-d,beam);
  for(const v of [l+.273,r-.274]){
    f.ledge(v-.219,v+.217,z-.026,top,-d-.017,1.139-d,sand);
    f.ledge(v-.226,v+.225,z-.049,z+.149,-d-.011,1.147-d,beam);
  }
  if(door){
    for(const u of [mid-1.257,mid+1.263]){
      f.ledge(u-.029,u+.029,z-.042,z+2.391,-2.914,-2.732,silver);
      f.ledge(u-.029,u+.029,z+2.168,z+2.297,-2.912,-.153,trim);
    }
    f.ledge(l+.192,r-.172,z-.015,z+.033,-3.388,-.124,beam);
    f.panel(mid-1.246,mid+1.248,z,2.703,-2.854,glass);
  }
  for(const h of [middle-.404,top-.239]){
    const a=l+.178,b=r-.186;
    for(const t of [-1.863,-3.482]){
      f.ledge(a,b,h-.026,h+.039,t-.091,t+.109,dark);
      f.ledge(a+.113,b-.122,h-.047,h-.009,t-.067,t+.072,lit);
    }
  }
}
function surface(f,l,r,z,blind,isDoor){
  const x=(l+r)/2;
  for(const [a,b] of [[l,x],[x,r]]){
    f.panel(a,b,z,middle-.114,-.131,glass);
    f.panel(a,b,middle+.103,top-.141,-.138,vision);
    f.ledge(a-.024,a+.021,z,top-.123,-.217,-.063,mullion);
  }
  for(const h of [z+.143,z+2.381,middle-.423,middle+.084,top-.264]){
    f.ledge(l,r,h,h+.068,-.209,-.034,mullion);
    f.panel(l,r,h+.008,h+.026,-.029,brass);
  }
  if(blind){
    f.ledge(l+.124,r-.119,7.681,7.822,-.627,-.411,brass);
    for(let i=0;i<17;i++){
      const h=7.699-i*.099;
      f.ledge(l+.123,r-.118,h-.063,h+.012,-.56,-.451,sky);
    }
    f.ledge(l+.119,r-.116,5.979,6.031,-.622,-.372,trim);
  }
  if(isDoor){
    f.ledge(l+.022,r-.018,z+2.33,z+2.68,-.258,.157,deep);
    for(const u of [l+.184,x,r-.175]){
      f.ledge(u-.047,u+.049,z-.022,z+2.449,-.203,-.016,silver);
      f.ledge(u-.037,u+.032,z+.817,z+1.352,-.04,.111,brass);
    }
    for(const h of [z+.863,z+1.407])f.panel(l+.1,r-.104,h,h+.077,-.074,chalk);
    f.ledge(l,r,z+.022,z+.158,-.193,.068,trim);
    for(const u of [x-.125,x+.125])rod(f.at(u,z+.836,.099),f.at(u,z+1.464,.099),.018,silver,7);
  }
  f.ledge(l-.109,l+.11,z-.041,top+.113,-.267,.081,mullion);
  for(const t of [l-.096,l+.068]){
    f.ledge(t,t+.031,z+.034,top+.087,.073,.134,brass);
    f.panel(t+.008,t+.018,z+.032,top+.099,.139,trim);
  }
}
function hall(a,b,n,base,queue,blinds,seating,link=-1,inside=false){
  const f=segment(a,b),d=f.width/n;
  f.ledge(0,f.width,.114,base,-.956,.089,beam);
  f.ledge(0,f.width,base-.119,base+.027,-.241,.166,sand);
  f.ledge(0,f.width,top-.248,8.768,-.434,.153,dark);
  f.ledge(0,f.width,8.557,8.727,-.25,.169,bound);
  f.ledge(0,f.width,8.661,8.753,-.278,.214,trim);
  for(let i=0;i<n;i++){
    const l=i*d,r=l+d,x=(l+r)*.5;
    if(i===link||i===link+1&&link!==-1){
      f.ledge(l,r,.168,3.56,-3.738,-2.596,beam);
      f.panel(l,r,.198,3.553,-.18,glass);
      f.ledge(l,r,3.582,3.922,-3.758,.078,dark);
      f.panel(l,r,3.93,7.42,-2.581,deep);
      f.ledge(l,r,7.296,8.679,-3.016,.106,bound);
      if(i===link) {
        // The skew bridge ends in a separate lining within the
        // two structural bays. Close only the shoulders of the opening.
        f.ledge(l-.013,l+.513,3.49,7.584,-.671,-.041,dark);
        f.ledge(l+.514,l+.658,3.484,7.591,-.386,.146,brass);
      }else{
        f.ledge(r-1.313,r+.01,3.501,7.587,-.651,-.039,dark);
        f.ledge(r-1.416,r-1.312,3.486,7.612,-.411,.117,brass);
        for(let k=0;k<4;k++)f.ledge(r-1.159+k*.244,r-1.139+k*.244,3.527,7.593,-.054,.052,mullion);
      }
      for(let j=0;j<6;j++)f.ledge(l+.011,r-.012,7.317+j*.131,7.388+j*.131,.087,.148,mullion);
      for(const u of [l,l+d*.5,r])f.ledge(u-.054,u+.057,.177,3.679,-.241,.042,mullion);
      for(const h of [.289,2.786,3.484])f.ledge(l,r,h,h+.084,-.211,.083,brass);
      if(i===link)f.ledge(l-.106,l+.168,3.338,7.609,-2.716,.116,brass);
      if(i===link+1)f.ledge(r-.109,r+.173,3.419,7.56,-2.721,.117,brass);
      continue;
    }
    const door=queue.includes(i);
    surface(f,l,r,base,blinds.includes(i),door);
    // A deep recessed intermediate band masks the floor edge.
    f.ledge(l+.109,r-.092,middle-.51,middle+.157,-.336,-.033,dark);
    for(const y of [middle-.392,middle+.074])f.ledge(l+.092,r-.097,y,y+.031,-.096,.011,brass);
    interior(f,l,r,base,door);
    if(seating.includes(i))lobbySeats(f,x,.238,base-.023,middle,d*.803);
    if(blinds.includes(i-1))screen(f,x,2.694,base,d*.744);
    if(i%4===1&&!inside){
      emitter(f.at(x,middle-.582,-2.976),4.889,17,0xffdfbe);
      f.ledge(l+.668,r-.629,middle+1.423,middle+1.573,-3.581,-1.748,lining);
      for(const k of [l+.811,r-.779])f.ledge(k-.058,k+.057,middle+.144,middle+1.464,-3.53,-3.417,brass);
    }
  }
  f.ledge(f.width-.114,f.width+.101,base-.079,top+.153,-.204,.056,mullion);
  if(!inside) {
    const q=f.at(0,0,-.113),s=f.at(f.width,0,.117);
    block(Math.min(q.x,s.x),Math.min(q.y,s.y),Math.max(q.x,s.x),Math.max(q.y,s.y));
  }
}

export function galleries(){
  // South side is the back of the two large halls along the future
  // Grosvenor court. No evidence for a marquee here or beside Whitney.
  hall([1291.764,-141.411],[1199.29,-142.824],33,.337,[],[2,3,6,11,12,13,18,19,25,26,27,29],[4,10,14,20,23,30]);
  hall([1291.621,-129.681],[1291.764,-141.411],4,.402,[],[2,3],[1]);
  hall([1177.286,-105.876],[1177.071,-51.673],19,.286,[],[1,8,9,11,14,16],[2,6,12],7);
  hall([1245.458,-32.279],[1269.274,-31.979],9,.292,[],[2,3,6],[1,4,7]);
  // Opposite sides of the planted courtyard. The garden openings are
  // glazed and are protected by the outer building's physical outline.
  group('麦克唐纳楼内院玻璃回廊 · Macdonald courtyard galleries');
  hall([1221.603,-103.753],[1257.831,-103.287],14,.334,[3,10],[0,1,10,11,12],[2,4,7,9],-1,true);
  hall([1257.831,-103.287],[1257.514,-67.917],14,.334,[6,7],[1,2,12],[4,11],-1,true);
  hall([1257.514,-67.917],[1221.398,-68.196],14,.334,[2,9],[2,6,11,12],[5,10],-1,true);
  hall([1221.398,-68.196],[1221.603,-103.753],13,.334,[8],[2,3,11],[1,5,10],-1,true);
}
