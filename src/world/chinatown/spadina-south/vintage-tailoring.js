// Short rail pieces at 35/37. The outlines and fabric cuts are
// interpretations, not a product catalogue. The cloth is hollow at
// the collar and folds over the hanger instead of a solid block.
import {M,v,rod,quad,roundel,tin,oak,cream} from './kit.js';
const inlay=new M(0x443533,.109),stitch=new M(0xd5c7af,.19),
  pearl=new M(0xe8daca,.317),flax=new M(0xc3945b,.18);
function outline(a,b,m){
  for(let i=1;i<a.length;i++)quad(a[i-1],a[i],b[i],b[i-1],m);
}
export function tailored(x,y,z,width,len,m,style){
  const h=width*.5,n=12,short=style===1||style===3;
  const drape=style===3,coat=style===2;
  const twist=drape?-.029:short?.015:coat?-.022:.019;
  function ring(f,w,d,r,low=0){
    const row=[];
    for(let j=0;j<=n;j++){
      const a=(j%n)*Math.PI*2/n,p=Math.cos(a),q=Math.sin(a);
      const spread=d+r*Math.cos(4*a)+.009*Math.sin(3*a);
      const t=low*Math.sin(a)+.011*f*Math.sin(3*a);
      row.push(v(x+h*w*p+twist*f,y+spread*q,z-f*len+t));
    }
    return row;
  }
  const drop=(short?.182:.204)/len;
  const neck=ring(.081/len,.339,.039,.001,.027);
  const shoulder=ring(drop,.965,.053,.004);
  const chest=ring(drop+.134,.862,.073,.007);
  const waist=ring(.602,drape?.749:coat?.813:.867,.067,.009);
  const lower=ring(.951,drape?1.108:coat?.974:.935,.08,.018,.014);
  const hem=ring(1,drape?1.117:coat?.978:.939,.084,.019,.016);
  for(const [top,bottom]of [[neck,shoulder],[shoulder,chest],[chest,waist],[waist,lower],[lower,hem]])
    outline(bottom,top,m);
  outline(hem,ring(.972,drape?1.079:.884,.069,.016),m);
  outline(ring(.104/len,.28,.028,0,.022),neck,short?cream:m);
  outline(ring(.193/len,.244,.024,0),ring(.104/len,.28,.028,0,.022),inlay);
  for(const s of [-1,1]){
    const a=v(x,y,z-.064),b=v(x+s*h*.835,y,z-.177);
    rod(a,b,.009,oak,5);
    const elbow=v(x+s*h*1.002,y-.012,z-(short?.272:len*.487));
    const end=v(x+s*(h+.041)+twist*.45,y-.051,z-(short?.342:len*.816));
    rod(v(x+s*h*.78,y,z-.181),elbow,.058,m,7,.041);
    rod(elbow,end,.043,m,7,short?.054:.036);
    rod(end,end.add(v(.003,-.003,-.028)),short?.056:.038,short?cream:m,7,short?.056:.035);
    if(!short){
      const u=x+s*h;
      const lapel=[v(x+s*.043,y-.026,z-.095),v(x+s*.118,y-.06,z-.164),
        v(x+s*.111,y-.069,z-.214),v(x+s*.011,y-.088,z-.428)];
      if(s>0)lapel.reverse();
      quad(...lapel,coat?flax:inlay);
      const a0=v(x+s*.049,y-.081,z-len*.68),b0=v(u-s*.041,y-.049,z-len*.671);
      rod(a0,b0,.011,coat?flax:m,5);
      roundel(end.x,end.y-.04,end.z+.014,.009,pearl,6);
    }
  }
  // Curved hook over the rail, with an exposed gap at the back.
  let p=v(x,y,z-.08);
  for(let i=0;i<=6;i++){
    const t=i*Math.PI/6,next=v(x,y-.029*Math.cos(t),z-.006+.035*Math.sin(t));
    rod(p,next,.0057,tin,5);p=next;
  }
  if(short){
    if(drape){
      for(let i=0;i<3;i++){
        const t=z-len*.43-i*.034;
        rod(v(x-h*.754,y-.053,t),v(x+.013,y-.084,t-.019),.008,stitch,5);
        rod(v(x+.013,y-.084,t-.019),v(x+h*.729,y-.052,t+.001),.008,stitch,5);
      }
    }else{
      // Sewn patch pocket with a narrow rolled top, on one side only.
      const l=x+.029,r=x+.107,a=z-.251,b=a-.089;
      quad(v(l,y-.084,b),v(r,y-.073,b),v(r,y-.071,a),v(l,y-.081,a),m);
      rod(v(l,y-.086,a),v(r,y-.075,a),.005,stitch,5);
    }
  }else{
    for(let i=0;i<(coat?2:4);i++){
      const f=(.448+i*.093)/len;
      roundel(x+twist*f,y-.085,z-len*f,.01,coat?inlay:pearl,6);
    }
  }
}
