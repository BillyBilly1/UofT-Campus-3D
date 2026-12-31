// Joinery for the angled returns and short lengths of masonry along Harbord.
// Coordinates run towards the viewer's left. Windows are cuts, including the
// little side lights where a projecting bay turns back into a recessed door.
import { M, reveal, door, letters, cream, metal, light, brass, rod, lamp, tri, quad, bronze, zinc } from '../park-east/common.js';
export const buff=new M(0xac825d,.0215), ox=new M(0x733b34,.0215), clay=new M(0xaa5b42,.0215),
  brick=new M(0x915040,.0215), sand=new M(0xc2aa87,.0216), plum=new M(0x592f35,.24),
  sage=new M(0x4d6257,.31), tea=new M(0x254340,.26), red=new M(0xc04135,.28),
  ochre=new M(0xbf8637,.27), ivory=new M(0xe6ddc9,.27), oak=new M(0x875039,.22),
  pearl=new M(0xc7c0ad,.0214), iron=new M(0x333335,.27), slate=new M(0x4a4749,.17);

export function drip(f,z,m=metal){
  f.ledge(0,f.width,z-.183,z-.041,-.08,.114,m);
  f.ledge(-.02,f.width+.02,z-.041,z+.044,-.095,.19,zinc);
}
export function stack(f,x,z,h,m=zinc){
  rod(f.at(x,z,.092),f.at(x,h-.23,.092),.055,m,7);
  rod(f.at(x,h-.23,.092),f.at(x,h,.21),.054,m,7);
  for(let u=z+.54;u<h-.21;u+=1.92) f.ledge(x-.081,x+.081,u,u+.039,-.033,.154,bronze);
}
// A single course, with explicit rough openings [left, right, lights].
export function lights(f,a,b,z,h,m,openings,sill,lintel,frame=ivory,depth=1.14,ratio=.58){
  let x=a;
  for(const [l,r,n=1] of openings){
    if(l<x||r>b||r-l<.23||lintel<=sill+.21||lintel>h||z>sill)continue;
    f.panel(x,l,z,h,0,m);
    f.panel(l,r,z,sill,0,m);f.panel(l,r,lintel,h,0,m);
    reveal(f,l,r,sill,lintel,{plane:-.14,depth,frame,divisions:n,transom:ratio});
    f.ledge(l-.077,r+.077,sill-.114,sill-.019,-.023,.123,light);
    f.ledge(l-.052,r+.052,lintel,lintel+.137,-.031,.062,m===brick?buff:sand);
    x=r;
  }
  f.panel(x,b,z,h,0,m);
}
export function entry(f,a,b,z,h,m,paint,no){
  const c=(a+b)/2,r=Math.min((b-a)*.419,.619);
  f.panel(a,c-r,z,h,0,m);f.panel(c+r,b,z,h,0,m);
  f.panel(c-r,c+r,2.73,h,0,m);
  reveal(f,c-r,c+r,z,2.73,{plane:-.33,depth:1.13,frame:paint,transom:.801,blind:false,tint:0x735337});
  f.ledge(c-r,c+r,z,.84,-.34,-.242,paint);
  for(const s of [-1,1]){
    f.ledge(c+s*r-.067,c+s*r+.067,z,2.77,-.345,.064,paint);
    f.panel(c+s*r*.5-r*.326,c+s*r*.5+r*.326,.24,.71,-.216,oak);
  }
  rod(f.at(c+.69*r,.99,-.19),f.at(c+.69*r,1.28,-.19),.023,brass,7);
  f.ledge(c-r-.126,c+r+.126,2.771,2.88,-.039,.275,paint);
  if(no)letters(f,String(no),c,2.385,.486,.148,-.185,ivory);
}
export function counter(f,a,b,z,head,m,n){
  f.panel(a,b,z,.369,0,m);f.ledge(a,b,.103,.226,-.01,.073,m);
  reveal(f,a,b,.369,head,{divisions:n,transom:.796,plane:-.143,depth:3.53,frame:m,blind:false,tint:0x634d40});
  f.ledge(a+.129,b-.129,.615,.978,-2.46,-1.97,oak);
  f.ledge(a+.094,b-.094,.966,1.047,-2.52,-1.902,cream);
  for(let x=a+.51;x<b-.17;x+=.97){
    rod(f.at(x,head-1.064,-1.316),f.at(x,head-.11,-1.316),.013,metal,5);
    f.ledge(x-.091,x+.091,head-1.174,head-.982,-1.398,-1.216,lamp);
  }
}
export function fascia(f,a,b,z,h,m,word,ink=ivory){
  f.ledge(a,b,z,h,-.066,.184,m);
  f.ledge(a,b,h-.038,h+.047,.042,.256,bronze);
  f.ledge(a,b,z-.018,z+.035,.042,.219,ink);
  if(word)letters(f,word,(a+b)*.5,(z+h)*.5,Math.min((b-a)*.785,word.length*.297),Math.min(.278,(h-z)*.505),.196,ink);
}
export function canopy(f,l,r,h,m,contrast=m){
  const count=Math.ceil((r-l)/.261);
  for(let i=0;i<count;i++){
    const a=l+i*(r-l)/count,b=l+(i+1)*(r-l)/count,c=i%2?m:contrast;
    quad(f.at(a,h,.205),f.at(b,h,.205),f.at(b,h-.425,1.04),f.at(a,h-.425,1.04),c);
    f.panel(a,b,h-.586,h-.423,1.04,c);
  }
  for(const x of [l,r]) rod(f.at(x,h-.728,.024),f.at(x,h-.438,1.03),.024,metal,6);
}
export function point(f,a,b,h,rise,run,brick,trim=ivory){
  const x=(a+b)/2, peak=h+rise;
  for(const d of [.067,-run]){
    const l=f.at(a,h,d),r=f.at(b,h,d),p=f.at(x,peak,d);
    if(d>0)tri(r,l,p,brick);else tri(l,r,p,brick);
    for(const pt of [l,r]) rod(pt,p,.092,trim,6);
  }
  for(const [u,k,v,t] of [[a,h,x,peak],[x,peak,b,h]]){
    quad(f.at(u,k,.21),f.at(u,k,-run),f.at(v,t,-run),f.at(v,t,.21),slate);
    rod(f.at(u,k,.206),f.at(v,t,.206),.079,trim,7);
    rod(f.at(u,k-.193,.158),f.at(v,t-.193,.158),.035,trim,6);
  }
  f.ledge(x-.28,x+.28,h+.163,h+rise*.548,.04,.088,metal);
  for(let z=h+.19;z<h+rise*.544;z+=.098)f.panel(x-.258,x+.258,z,z+.032,.113,trim);
  rod(f.at(x,peak-.367,.216),f.at(x,peak+.249,.216),.055,trim,7);
}
// Side additions have mostly solid party walls. The stations passed here
// are measurements on that return, independent of the main floor frontage.
export function returnWall(f,z,h,m,levels=[],stations=[],pipe){
  const w=f.width;
  let s=z;
  for(const [u,v] of levels){
    if(u<z||v>h-.17)continue;
    lights(f,0,w,s,v+.19,m,stations,u,v,bronze,.91);
    s=v+.19;
  }
  f.panel(0,w,s,h,0,m);
  if(z<.01)f.ledge(0,w,z,.363,-.042,.054,sand);
  if(pipe&&pipe<w-.064&&h-z>1.1)stack(f,pipe,z+.18,h);
  drip(f,h);
}
