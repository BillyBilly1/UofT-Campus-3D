// 525 Bay. Polished cladding at ground level and honed stone spandrels.
// The two projecting storeys have a separate folded bronze frame.
import {M,quad,v,tri,span,rod,strip,bay,between} from './construction.js';
export const tile=new M(0xcbbaaa,.0214),polished=new M(0xcabbac,.51),
  shell=new M(0xd9c9b9,.0217),warmGrey=new M(0xa39080,.0214),
  darkSand=new M(0x918171,.0213),cap=new M(0xe0d9ce,.0214),
  plaster=new M(0xc9bfb0,.389),joint=new M(0x94867a,.39),
  lighter=new M(0xd0cbc4,.412),slate=new M(0x59585b,.328),
  brassTrim=new M(0x9a8672,.476),blueTrim=new M(0x71858d,.475),
  glass=new M(0x82a499,-7.722),recess=new M(0x6e9892,-7.471),
  film=new M(0x608484,-7.789),clear=new M(0xa6b8b0,-8.013),
  curtainSheer=new M(0xb4b39d,.34),greyLining=new M(0x7f887b,.399),
  sun=new M(0xead3a3,.774),warmLamp=new M(0xffdda8,1.471),
  trim=new M(0x39484b,.458),light=new M(0xc8c8bc,.471),
  interior=new M(0x405150,.388),shade=new M(0x293531,.352),
  red=new M(0x9e232f,.374),ruby=new M(0x7c1d28,.467),
  cherry=new M(0x722e34,.428),pink=new M(0xec5558,1.096),
  pine=new M(0x385238,.352),sage=new M(0x57704d,.284);


export function globe(x,y,h,r,material){
  const cap=(u,t)=>v(x+r*Math.sin(t)*Math.cos(u),y+r*Math.sin(t)*Math.sin(u),h+r*Math.cos(t));
  for(let j=0;j<10;j++){
    const a=j*Math.PI*.2,b=a+Math.PI*.2;
    for(let k=0;k<6;k++){
      const c=k*Math.PI/6,d=c+Math.PI/6;
      if(!k)tri(cap(a,c),cap(a,d),cap(b,d),material);
      else if(k===5)tri(cap(a,c),cap(a,d),cap(b,c),material);
      else quad(cap(a,c),cap(a,d),cap(b,d),cap(b,c),material);
    }
  }
}
// Raised channel lettering. The diagonals are proud of the mounting
// bracket, with the red return extending all the way to the face.
export function emblem(x,y,h,w,d){
  const r=w*.5;
  const arm=(a,b,c,e,t)=>{
    const p=v(x+r*a,y,h+r*b),q=v(x+r*c,y,h+r*e);
    const u=v(r*t,y-y,0);
    const out=v(0,d,0),p1=p.add(u),q1=q.add(u);
    quad(p,p1,q1,q,pink);quad(p.add(out),q.add(out),q1.add(out),p1.add(out),ruby);
    quad(p,q,q.add(out),p.add(out),cherry);quad(p1,p1.add(out),q1.add(out),q1,ruby);
    quad(p,p.add(out),p1.add(out),p1,ruby);quad(q,q1,q1.add(out),q.add(out),ruby);
  };
  arm(-1,-.59,-.38,.91,.206);
  arm(-.205,-.687,-.768,.641,.356);
  arm(-.02,-.335,.463,.945,.207);
  arm(.677,-.684,.002,.902,.348);
  arm(-.962,-.691,-.771,-.272,.219);
}

