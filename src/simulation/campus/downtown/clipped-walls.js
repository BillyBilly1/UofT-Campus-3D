// Projected silhouettes have already been offset by the physical body radius.
import { DistrictIndex } from './spatial.js';
export function clippedWalls(records){
  const source=new DistrictIndex();
  for(const [l,b,r,t,data] of records)
    source.put(l/1000,b/1000,r/1000,t/1000,{l,b,r,t,data});
  return (x,y)=>intersectsSection(source,x,y);
}
function edges({data}){
  let i=0;
  const rows=new Map();
  function next(){
    let a=0,s=0,n;
    do{
      n=data.charCodeAt(i++)-63;
      a|=(n&31)<<s;
      s+=5;
    }while(n>=32);
    return (a&1)?~(a>>>1):a>>>1;
  }
  function span(x,y,u,v){
    if(y===v)return;
    // Horizontal ray with a half-open vertex rule. All rings of the
    // same polygon use parity together, preserving every interior void.
    const bottom=Math.min(y,v),top=Math.max(y,v);
    const a=y<v?x:u,k=(u-x)/(v-y);
    for(let cell=Math.floor(bottom/1000);cell<=Math.floor(top/1000);cell++){
      let row=rows.get(cell);
      if(!row)rows.set(cell,row=[]);
      row.push(bottom,top,a,k);
    }
  }
  while(i<data.length){
    const n=next(),a=next(),b=next();
    let x=a,y=b;
    for(let j=1;j<n;j++){
      const u=x+next(),v=y+next();
      span(x,y,u,v);
      x=u;y=v;
    }
    span(x,y,a,b);
  }
  return rows;
}
export function intersectsSection(source,x,y){
  const items=source.near(x,y);
  const a=x*1000,b=y*1000;
  for(let i=0;i<items.length;i++){
    const q=items[i];
    if(a<q.l||b<q.b||a>q.r||b>q.t)continue;
    const row=(q.rows??=edges(q)).get(Math.floor(y));
    if(!row)continue;
    let hit=false;
    for(let j=0;j<row.length;j+=4){
      if(b>=row[j]&&b<row[j+1]&&a<row[j+2]+row[j+3]*(b-row[j]))hit=!hit;
    }
    if(hit)return true;
  }
  return false;
}
