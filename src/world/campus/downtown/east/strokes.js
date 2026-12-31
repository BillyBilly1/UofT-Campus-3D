// Architectural inscriptions under 25 mm: true shallow engraved strokes.
// These paths have rounded joins where needed and retain sharp inner
// corners after the engine converts city coordinates to Float32.
import {tri} from './construction.js';
const strokes={
 A:'008fF0 34C4',B:'000fBfFDFBB808 B8F6F2B000',
 C:'FCBf4f0B0440B0F4',D:'000fAfFBF4A000',E:'Ff0f00F0 08B8',F:'Ff0f00 08B8',
 G:'FCBf4f0B0440B0F3F888',H:'000f F0Ff 08F8',I:'10E0 8f80 1fEf',
 J:'3fFf CFC4703003',K:'000f Ff07 68F0',L:'0f00F0',M:'000f86FfF0',
 N:'000fF0Ff',O:'4f0B0330B0F4FCBf4f',P:'000fCfFCF9B707',Q:'4f0B0330B0F4FCBf4f 64F0',
 R:'000fCfFCF9B707 77F0',S:'FDBf3f0D09C6F4F1C03003',T:'0fFf 808f',
 U:'0f0430B0F3Ff',V:'0f80Ff',W:'0f3089C0Ff',X:'0fF0 Ff00',
 Y:'0f87Ff 8780',Z:'0fFf00F0',
 '0':'4f0B0330B0F4FCBf4f','1':'3A8f80 20E0','2':'0C5fBfFCFA00F0',
 '3':'0D4fBfFDF9B858 B8F5F2B03003','4':'C0Cf0454F4','5':'Ff0f08B8F5F2B04002',
 '6':'FCBf4f0A0330B0F3F5B808','7':'0fF040','8':'4f0C0B3988B9F9FCCf4f 88060330B0F3F6B888',
 '9':'F7B7080B0D3fBfFCF5B05003','-':'08F8','/':'00Ff'
};
export function inscription(f,text,x,d,z,width,height,ink,weight=.057){
 const pitch=width/text.length;
 const sw=Math.min(height*weight,pitch*.13);
 for(let i=0;i<text.length;i++){
  const g=strokes[text[i]];
  if(!g)continue;
  const x0=x+(i-text.length/2+.172)*pitch;
  for(const path of g.split(' ')){
    let prev;
    for(let j=0;j<path.length;j+=2){
      const u=x0+parseInt(path[j],16)*.656*pitch/15,v=z+(parseInt(path[j+1],16)/15-.5)*height;
      if(prev){
        const [a,b]=prev;
        const h=Math.hypot(u-a,v-b);
        if(h<=.00047)continue;
        const dx=(v-b)*.5*sw/h,dz=-(u-a)*.5*sw/h;
        const mid=f.p((u+a)/2,d-.001,(v+b)/2);
        const A=f.p(a+dx,d,b+dz),B=f.p(u+dx,d,v+dz),
          C=f.p(u-dx,d,v-dz),D=f.p(a-dx,d,b-dz);
        tri(A,B,mid,ink);tri(mid,B,C,ink);tri(C,D,mid,ink);tri(mid,D,A,ink);
      }
      prev=[u,v];
    }
  }
 }
}
