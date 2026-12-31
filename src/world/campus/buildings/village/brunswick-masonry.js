// Lower Brunswick's timberwork, projecting bays and sleeping verandas.
// An elevation is read from p.p[i] to p.p[i+1], in survey order.
// 'A' round-headed entrance, 'D' timber porch, 'd' service door, 'P'
// sleeping porch, 'B' two-storey canted bay, 'T' triplet, 'W' paired
// sash, 's' single, 'r' arched, 'n' stair, '-' uninterrupted masonry.
// Slashes separate floors. Explicit runs are assigned to individual
// measured edges, including the short returns of the existing polygonal bays.
import {M,Front,quad,tri,v,rod,metal,limestone,bronze,zinc,ash,reveal,brass,light,aluminium,shift} from '../park-east/common.js';
import {opening} from '../survey/lab-fittings.js';
const maroon=new M(0x66382e,.18), green=new M(0x325854,.22), dark=new M(0x51443f,.18);
const enamel=new M(0xd7ccaf,.22), blind=new M(0xc1ad97,.0218);
export const brick=rgb=>new M(rgb,.0215), tile=rgb=>new M(rgb,.15);
export const red=brick(0x924d38), rose=brick(0xa45a48), brown=brick(0x814737), rust=brick(0x995846),
  buff=brick(0xbe8b57), gold=brick(0xb27849), clay=brick(0xa36845), oatmeal=brick(0xbcb099),
  grey=brick(0x8b8177), white=brick(0xd1c6ab), liver=brick(0x75463e), soot=brick(0x544946);
export const lead=tile(0x525159), slate=tile(0x484c52), pewter=tile(0x696669), cedar=tile(0x785d54),
  oxide=tile(0x865e4b), tin=tile(0x969695), pitch=tile(0x403e40), graphite=tile(0x545356);
function fan(f,l,r,h,skin){
  const c=(l+r)/2, w=(r-l)/2+.038;
  const point=(j,d)=>f.at(c+(w+d)*Math.cos(j*Math.PI/11),h+(.17+d)*Math.sin(j*Math.PI/11),.076);
  for(let i=0;i<11;i++){
    quad(point(i+.973,0),point(i+.973,.144),point(i+.028,.144),point(i+.028,0),i===5?limestone:skin);
  }
}
function windowLight(f,l,r,lo,hi,kind,skin,simple=false){
  const n=kind==='T'?3:kind==='W'?2:1;
  const frame=kind==='n'?bronze:enamel;
  reveal(f,l,r,lo,hi,{plane:-.154,divisions:n,transom:kind==='n'?.52:.704,depth:simple?.638:1.124,frame,sill:false,blind:false});
  f.ledge(l-.064,r+.064,lo-.085,lo+.016,-.165,.103,limestone);
  if(simple)return;
  const span=r-l;
  if(kind==='r')fan(f,l,r,hi,skin);
  else f.ledge(l-.092,r+.092,hi,hi+.141,-.177,.07,light);
  for(const x of [l,r])f.ledge(x-.039,x+.039,lo,hi,-.178,-.074,frame);
  for(let i=0;i<n;i++){
    const x=l+span*(i+.5)/n;
    f.panel(x-.019,x+.019,hi-(hi-lo)*.296,hi,-.093,frame);
  }
  if(span>.78){
    f.panel(l+.025,l+span*.261,lo,hi-.046,-.436,blind);
    f.panel(r-span*.168,r-.035,lo,hi-.046,-.453,blind);
    f.ledge(l+.118,r-.135,lo+.161,lo+.202,-1.232,-.891,dark);
  }
}
function porch(f,a,b,z,h,frame,d,up){
  const front=d-.103, left=a+.108,right=b-.108;
  f.ledge(a,b,z,z+.166,-.062,d,ash);
  f.ledge(a-.048,b+.048,h-.143,h,0,d+.133,frame);
  for(const x of [left,right]){
    f.ledge(x-.077,x+.077,z+.16,h-.117,d-.17,d,frame);
    f.ledge(x-.102,x+.102,z+.16,z+.688,d-.199,d+.028,frame);
    for(const y of [z+.681,h-.292,h-.185])f.ledge(x-.14,x+.14,y,y+.071,d-.237,d+.07,enamel);
    const t=x===left?.36:-.36;
    rod(f.at(x,h-.603,front),f.at(x+t,h-.14,front),.048,frame,5);
  }
  if(up){
    for(let x=left+.168;x<right-.07;x+=.164)f.ledge(x-.02,x+.02,z+.181,z+1.016,d-.156,d-.105,enamel);
    f.ledge(left,right,z+.997,z+1.066,d-.197,d-.073,frame);
  }else{
    f.ledge(a,b,.058,z+.029,0,d+.124,ash);
    if(z>.19)f.ledge(a+.011,b-.011,.031,.184,.061,d+.329,light);
  }
  quad(f.at(b+.103,h,d+.197),f.at(a-.103,h,d+.197),f.at(a-.103,h+.331,-.036),f.at(b+.103,h+.331,-.036),slate);
}
function door(f,l,r,z,h,arched,side){
  const w=r-l, frame=arched?maroon:green;
  const win=h-.42;
  reveal(f,l,r,win,h,{divisions:w>1.15?3:2,plane:-.146,depth:.58,frame,blind:false,sill:false});
  if(arched)fan(f,l,r,h,buff);
  f.ledge(l,r,win-.08,win,-.192,-.038,enamel);
  for(const x of [l,r])f.ledge(x-.054,x+.054,z,h,-.166,.065,frame);
  const low=z+.947;
  f.panel(l,r,z,low,-.122,frame);
  for(const d of [.245,.741]){
    const x=l+d*w;
    f.ledge(x-.18*w,x+.18*w,z+.113,low-.147,-.128,-.087,dark);
  }
  reveal(f,l+.023,r-.023,low,win-.08,{plane:-.138,divisions:side?1:2,depth:.802,frame,blind:false});
  f.ledge(l+.105,l+.153,z+.884,z+1.026,-.133,-.041,brass);
  f.ledge(l-.053,r+.053,z-.141,z+.009,-.154,.141,light);
}
// A recessed triangular bay is registered on the wall line. Its two
// angled cheeks and the front light own the aperture between them.
function bay(f,l,r,z,h,skin){
  const x=Math.min(.646,(r-l)*.216);
  const corners=[f.at(l,0),f.at(l+x,0,.666),f.at(r-x,0,.666),f.at(r,0)];
  for(let j=0;j<3;j++){
    const g=new Front(corners[j],corners[j+1]),w=g.width;
    const a=Math.min(.179,w*.174);
    const lo=z+.916,hi=h-.5;
    opening(g,0,w,z,h,a,w-a,lo,hi,skin);
    windowLight(g,a,w-a,lo,hi,w>1.61?'W':'s',skin);
    g.ledge(0,w,z+.162,z+.267,-.027,.062,limestone);
    g.ledge(-.014,w+.014,h-.184,h-.082,-.061,.116,enamel);
  }
  quad(f.at(l,h),f.at(r,h),f.at(r-x,h,.666),f.at(l+x,h,.666),zinc);
}
const weight={A:1.73,D:1.92,P:2.36,d:1.38,W:2.3,T:3.02,B:3.327,s:1.67,n:1.17,r:1.64,'-':1.108};
export function courses(f,base,top,levels,skin,runs,frame=green,simple=false){
  const w=f.width, bands=runs?runs.split('/'):[];
  if(!runs || w<.54){
    f.panel(0,w,base,top,0,skin);
    return;
  }
  const floors=[0,...levels,top];
  for(let j=0;j<floors.length-1;j++){
    const z=Math.max(base,floors[j]),h=Math.min(floors[j+1],top),line=bands[j]||'';
    if(h<=z)continue;
    if(!line||h-z<1.95){f.panel(0,w,z,h,0,skin);continue;}
    const pitch=w/[...line].reduce((a,b)=>a+weight[b],0);
    let x=0;
    for(const k of line){
      const a=x,b=x+=pitch*weight[k],span=b-a;
      if(span<.553||k==='-'){f.panel(a,b,z,h,0,skin);continue;}
      if(k==='B'&&span>1.692){
        f.panel(a,a+.093,z,h,0,skin);
        f.panel(b-.093,b,z,h,0,skin);
        bay(f,a+.093,b-.093,z,h,skin);continue;
      }
      const d='DAdP'.includes(k)&&span>(k==='d'?.878:1.1)&&h-z>2.513;
      const width=Math.min(span*(d?.722:k==='n'?.39:.666),d?1.167:k==='T'?2.541:k==='W'||k==='B'?1.78:k==='n'?.676:.99);
      const l=(a+b-width)/2,r=l+width;
      const lo=d?z+(k==='d'?.133:.376):z+(h-z)*(k==='n'?.372:j?.203:.294);
      const hi=d?Math.min(lo+2.58,h-.303):Math.min(h-.302,lo+1.954);
      opening(f,a,b,z,h,l,r,lo,hi,skin);
      if(!d)windowLight(f,l,r,lo,hi,k,skin,simple);
      else{
        door(f,l,r,lo,hi,k==='A',k==='d');
        if(k==='D'||k==='P')porch(f,a+.018,b-.018,lo-.148,h-.273,frame,k==='D'?.852:.951,k==='P');
      }
    }
  }
  if(!simple&&w>.732){
    if(base<.1)f.ledge(0,w,.083,.186,-.029,.061,ash);
    // Corbelled eaves and alternating cut stone at exposed ends.
    if(w>2.06){
      for(let x=.117;x<w-.05;x+=.381){
        f.ledge(x-.057,x+.057,top-.143,top-.036,-.064,.084,skin);
      }
      if(base<.1){
        for(const x of [.017,w-.229])for(const y of [.197,.418,.639]){
          f.ledge(x,x+.203,y,y+.201,-.016,.032,ash);
        }
      }
    }
    for(const s of levels)if(s>base+.232&&s<top-.12)f.ledge(0,w,s-.086,s-.033,-.026,.041,clay);
  }
}
export const pine=green, ivory=enamel, wine=maroon, ebony=dark;

