// Fixed outlines under the SIL Open Font License. See assets/Lettering-OFL.txt
// and docs/bloor-shop-work.md for the exact upstream revision and weights.
import {v,tri,quad} from '../bloor/detail.js';
import {cuts} from './shop-cuts.js';

// Center including the overshoot and accent. Advance widths remain
// proportional. Round faces and their counters have real metal returns.
export function typeLine(text,x,y,z,w,h,face,index=1,depth=.032,edge=face,slant=0,tracking=0,rise=0){
  if(!text.trim())return;
  const font=cuts[index],run=[];
  let l=Infinity,r=-Infinity,t=-Infinity,b=Infinity,u=0;
  for(const c of text){
    const glyph=font[c];
    if(!glyph)throw Error('No Annex type for '+c+' in '+text);
    const [advance,...groups]=glyph;
    for(const [xy,indices,ends]of groups){
      run.push({xy,indices,ends,u});
      for(let j=0;j<xy.length;j+=2){
        l=Math.min(l,u+xy[j]);r=Math.max(r,u+xy[j]);
        b=Math.min(b,xy[j+1]);t=Math.max(t,xy[j+1]);
      }
    }
    u+=advance+tracking*font.H[0];
  }
  if(!run.length||t<=b||r<=l)return;
  const dx=w/(r-l),dz=h/(t-b);
  for(const {xy,indices,ends,u} of run){
    const front=[],rear=[];
    for(let i=0;i<xy.length;i+=2){
      const zz=(xy[i+1]-(t+b)/2)*dz,xx=x+(u+xy[i]-(l+r)/2)*dx+zz*slant;
      const height=z+zz+(xx-x)*rise;
      front.push(v(xx,y,height));
      if(depth>0)rear.push(v(xx,y+depth,height));
    }
    for(let j=0;j<indices.length;j+=3)
      tri(front[indices[j]],front[indices[j+1]],front[indices[j+2]],face);
    if(depth>0){
      let start=0;
      for(const end of ends){
        for(let j=start;j<end;j++){
          const k=j+1===end?start:j+1;
          quad(front[j],front[k],rear[k],rear[j],edge);
        }
        start=end;
      }
    }
  }
}
