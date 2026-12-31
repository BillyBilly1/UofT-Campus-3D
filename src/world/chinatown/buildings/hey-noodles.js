// 478 Dundas West, main floor. The basement is a separate business.
// Retain the yellow fascia documented in the University of Waterloo
// street-level image, November 2022, figure 3.24. No invented prices,
// operating hours or service claims on the take-out cards.
import {v,B,M,panel,letters,quad,roundel,iron,cream,tin} from '../spadina-south/kit.js';
const red=new M(0xc1352c,.29),paper=new M(0xf3e9d5,.2),green=new M(0x357065,.21),
  yolk=new M(0xe8b443,.2),blue=new M(0x428ada,1.53),open=new M(0xef473b,1.54);
export function heyWindow(l,r,y){
  const p=(l+r)/2;
  // The two halves of the existing 1.76 m glazed opening meet at p.
  // Keep notices clear of the centre pulls and below the upper rail.
  const x=p-.461;
  B(x-.326,y+.653,1.835,x+.321,y+.714,2.144,iron);
  for(const z of [1.857,2.123])B(x-.302,y+.644,z-.008,x+.302,y+.663,z+.009,blue);
  letters('OPEN',x,y+.639,1.987,.526,.184,open,1,.006);
  const a=x-.311,b=x+.306;
  panel(a,b,y+.696,.694,1.743,yolk);
  for(const [i,z] of [.888,1.201,1.511].entries()){
    const c=i===0?green:i===1?red:iron;
    roundel(a+.142,y+.69,z,.098,c,9);
    roundel(a+.142,y+.686,z,.075,paper,9);
    for(let j=0;j<3;j++)panel(a+.28,b-.037-j*.043,y+.684,z+.043-j*.046,z+.06-j*.046,c);
  }
  for(const [a,b,h,t,c] of [[p+.165,p+.785,1.698,2.139,green],[p+.199,p+.49,1.093,1.648,red],[p+.531,p+.773,1.266,1.625,green],[p+.307,p+.683,.694,1.034,iron]]){
    panel(a,b,y+.696,h,t,paper);
    panel(a+.006,b-.007,y+.688,t-.085,t-.004,c);
    for(let j=0;j<5;j++)panel(a+.017,b-.02-(j%3)*.028,y+.686,h+.045+j*(t-.131-h)/5,h+.058+j*(t-.131-h)/5,c);
  }
  B(p-.226,y+.658,2.790,p+.222,y+.718,3.034,paper);
  letters('478',p,y+.649,2.912,.357,.175,iron,1,.008);
  // Printed return panel on the jamb. The left surface faces the door.
  const q=r-.226;
  B(q-.009,y+.058,1.03,q+.015,y+.582,1.916,paper);
  B(q-.012,y+.068,1.784,q+.009,y+.573,1.913,red);
  for(let i=0;i<4;i++)B(q-.012,y+.079,1.17+i*.13,q+.004,y+.512-.021*i,1.194+i*.13,tin);
  for(let z=.286;z<2.93;z+=.222){
    quad(v(q,y-.023,z),v(q+.069,y-.023,z+.07),v(q+.069,y-.023,z+.151),v(q,y-.023,z+.081),cream);
  }
}
