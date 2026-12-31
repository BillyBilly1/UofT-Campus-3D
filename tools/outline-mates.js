// Complete a split rectangular pane when the contact hit only one half.
// Work with consecutive original ABC, ACD triangles inside one group.
// No vertex is created, moved, or copied to a neighbouring opening.
export function rectangularMates({pages,words,length,size}, groups, selected, retained, limit) {
  if (limit <= 0) return [];
  const starts=new Set(groups.map(g=>g[1]));
  const page=i=>Math.floor(i/size), at=(i,k)=>pages[page(i)][(i%size)*12+k];
  const bits=(i,k)=>words[page(i)][(i%size)*12+k];
  const same=(a,b)=>at(a,0)===at(b,0) && at(a,1)===at(b,1) && at(a,2)===at(b,2);
  const candidate=new Map();
  for(const i of selected){
    for(const j of [i-3,i+3]){
      if(j<0 || j+2>=length || retained.has(j) || starts.has(Math.max(i,j))) continue;
      const a=Math.min(i,j),b=a+1,c=a+2,d=a+5;
      if(!same(a,a+3)||!same(c,a+4)||bits(j,11)||bits(i,11)||
         bits(i,8)!==bits(j,8)||bits(i,10)!==bits(j,10))continue;
      // Only upright walls, including those oblique to the local axes.
      // Shared corners are compared exactly in the original vertex buffer.
      const horizontal=at(a,2)===at(b,2);
      const p=horizontal?b:d, q=horizontal?d:b;
      if(at(a,2)!==at(p,2)||at(q,2)!==at(c,2)||
         at(a,0)!==at(q,0)||at(a,1)!==at(q,1)||at(c,0)!==at(p,0)||at(c,1)!==at(p,1))continue;
      const w=Math.hypot(at(a,0)-at(p,0),at(a,1)-at(p,1)), h=Math.abs(at(a,2)-at(q,2));
      if(w<.075 || h<.075 || w*h<.34)continue;
      candidate.set(j,w*h);
    }
  }
  return [...candidate.keys()].sort((a,b)=>candidate.get(b)-candidate.get(a)||a-b).slice(0,limit);
}
