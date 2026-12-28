// Lettering measured from restaurant and Bay retail photographs. Strokes
// use a cap height of 9. Lower-case ascenders and the ampersand have
// their own outlines. These files describe mounted channel geometry.
import { v,Y,quad,iron } from '../../axis-north/fabric.js';
const paths={
  '1':'174940 2070','3':'0819698897766555 35758493827150201102','5':'990905658493827160201101',
  '7':'09996720','8':'29698776652515061729 2575948371602011021325',
  B:'00096988776505 0565849382716000',J:'99928160301102',W:'0920447099',Y:'094599 4540',
  b:'0900 05166685938271601102',e:'0494876626150211306081',g:'9892816111 9768280714236395',
  h:'0900 041636658590',p:'0800 07186887958473632305',r:'0006 05266685',t:'3911307081 0666',
  u:'0602113060819296',v:'064096',Z:'09990090',y:'084498 44211000',
  A:'004990 2373',C:'978869391806031130608192',D:'0009497887969382715000',
  E:'99090090 0575',F:'000999 0575',G:'9788693918060311306081929454',
  H:'0009 9099 0595',I:'0900',K:'0009 0399 4590',L:'090090',M:'0009449990',
  N:'00099099',O:'3969788796938261301103061839',P:'000969889796856405',
  R:'000969889796856405 5490',S:'97886939180706157493928160301102',
  T:'0999 4940',U:'0902113060819299',V:'094099',
  a:'152666859490 9374140311206081',c:'95662615040211206081',
  d:'9990 942614021130608192',i:'0600 0908',l:'0900',m:'0006 0516364540 4556769590',
  n:'0006 052666859490',o:'26668594928160301102041526',s:'956626150435839281603011',
  "'":'0907','&':'901718395978771503021130507295',
  '四':'0900909909 39362514 69657484','南':'0898 4946 0006969080 2635 7665 2474 2272 4440',
  '村':'2920 0747 2603 2644 5595 898070 5362',
  '台':'490686 6894 1310808313','北':'3930 0636 0032 69619091 6598',
  '牛':'2805 2686 0393 4940','肉':'0007979080 493615 4585 442211 4371',
  '麵':'2905 0939 0737 0535 241301 1321 5999 7866 5056969050 7670 8680 7484 7282',
  '一':'0595','火':'49463100 455390 1725 9785','堂':'4946 1827 8877 05079795 2575732325 1272 4340 0090',
};
const widths={I:.22,i:.17,l:.17,"'":.18,M:1.5,m:1.39,n:.893,o:.894,c:.871,s:.833};
export function trace(x,y,z,r,t,definition,paint,gauge,depth=.029,skin=iron){
  for(const points of definition.split(' ')){
    const at=k=>v(x+Number(points[k])*r/9,y,z+Number(points[k+1])*t/9);
    for(let i=2;i<points.length;i+=2){
      const p=at(i-2),q=at(i),f=q.sub(p),length=f.len();
      if(length<.0001)continue;
      const back=Y.scale(depth),tail=f.scale(gauge*.476/length);
      const d=v(f.z,0,-f.x).scale(gauge*.5/length);
      const a=p.add(d).sub(tail),b=q.add(d).add(tail),c=q.sub(d).add(tail),e=p.sub(d).sub(tail);
      quad(a,b,c,e,paint);
      if(!depth)continue;
      quad(a,a.add(back),b.add(back),b,skin);
      quad(b,b.add(back),c.add(back),c,skin);
      quad(c,c.add(back),e.add(back),e,skin);
      quad(e,e.add(back),a.add(back),a,skin);
    }
  }
}
export function mounted(word,x,y,z,w,h,m,gauge=.145,space=.259,depth=.048,skin=iron){
  const advance=c=>c===' '?.427:(widths[c]??1)+space;
  const span=[...word].reduce((sum,c)=>sum+advance(c),-space);
  const sx=(w-h*gauge)/span,pen=h*gauge,tx=x-.5*w+pen*.5;
  let u=tx;
  for(const c of word){
    if(paths[c]){
      const origin=(c==='i'||c==='l'||c==='I'||c==="'")?u+sx*advance(c)/4:u;
      trace(origin,y,z+pen*.5,sx*(widths[c]??1),h-pen,paths[c],m,pen,depth,skin);
    }
    u+=sx*advance(c);
  }
}

// Raised lettering on the two faces of a vertically hung flag.
export function upward(word,x,y,z,width,height,paint){
  const advance=c=>c===' '?.586:(widths[c]??1)+.378;
  const step=height/[...word].reduce((u,c)=>u+advance(c),0);
  for(const c of word){
    const glyph=paths[c],h=(widths[c]??1)*step;
    if(glyph)trace(x-width/2,y,z+(c==='I'?step*.37:0),width,h,
      glyph.replace(/(\d)(\d)/g,(_,a,b)=>String(9-Number(b))+a),paint,.015,.015);
    z+=step*advance(c);
  }
}
