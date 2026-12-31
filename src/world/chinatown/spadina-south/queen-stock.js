// Case fittings for the 328A apparel and 395 record shops. No assumptions
// about current merchandise: use distinct cut and storage geometry.
import {v,quad,B,rod,pole,roundel,panel,tin,zinc,cream,slate,oak,iron} from './kit.js';
import {milk,brass,black,paint} from './joinery.js';
const pale=paint(0xafc5cf),thread=paint(0xc9a778),selvedge=paint(0x5e738b),
  amber=paint(0xd49b54),vinyl=paint(0x292326),clay=paint(0xae5740),
  spruce=paint(0x415a5e),pink=paint(0xe88483),gold=paint(0xc5b73c);
function stack(a,b,m){
  for(let i=0;i<4;i++)quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i],m);
}
function box(x,y,z,w,d){
  return [v(x-w,y,z),v(x+w,y,z),v(x+w,y+d,z),v(x-w,y+d,z)];
}
export function jeans(p,j,m){
  // Tapered cuff, flared hem and cropped jeans on separate clip hangers.
  const shape=j===0?0:j===2?1:2;
  const W=[.184,.168,.197][shape],a=[.556,.681,.931][shape],tilt=[.086,-.066,.031][shape],
    crotch=[1.372,1.426,1.477][shape],waist=[1.738,1.698,1.714][shape];
  const seat=box(p+tilt*.138,.733,crotch,W+.022,.118),belt=box(p,.711,waist,W,.141);
  stack(seat,belt,m);
  quad(...belt,m);quad(...seat.slice().reverse(),m);
  B(p-W,.693,waist-.029,p+W,.858,waist+.024,selvedge);
  roundel(p,.687,waist-.009,.018,brass,7);
  rod(v(p,.693,waist-.046),v(p+tilt*.108,.718,crotch+.034),.005,thread,4);
  for(const s of [-1,1]){
    const mid=p+s*(W*.529)+tilt*.138;
    const fold=box(mid,.737,crotch+.014,W*.471,.108);
    const knee=box(mid+s*.019+tilt*.446,.751,.59*(a+crotch)-.114,shape===1?.071:.083,.098);
    const e=p+s*[.121,.153,.129][shape]+tilt;
    const half=[.066,.128,.106][shape],z=a+(s<0?.026:0);
    const ankle=box(e,.713,z,half,.133);
    stack(ankle,knee,m);
    stack(knee,fold,m);
    quad(...ankle.slice().reverse(),m);
    const i=s<0?0:1;
    rod(ankle[i],knee[i],.006,shape===0?pale:thread,4);
    rod(knee[i],fold[i],.005,thread,4);
    if(shape===0){
      B(e-half-.007,.695,z-.017,e+half+.007,.853,z+.068,pale);
      panel(e-half,e+half,.689,z+.046,z+.054,thread);
    }else if(shape===2){
      for(let k=0;k<9;k++){
        const q=e-half+.015+k*.023;
        rod(v(q,.713,z+.018),v(q+.004,.718,z-.014-(k%3)*.011),.005,k%2?cream:pale,4);
      }
    }
    const pin=p+s*W*.696;
    B(pin-.024,.677,waist-.073,pin+.024,.851,waist+.052,tin);
    rod(v(pin,.784,waist+.031),v(p,.783,1.898),.014,brass,6);
    rod(v(p+s*W*.301,.707,waist-.047),v(p+s*W*.889,.715,waist-.143),.006,thread,4);
  }
  pole(p,.784,1.871,1.927,.028,brass,6);
}
const sleeves=[vinyl,pale,clay,gold,cream,spruce,pink,slate];
export function flipBins(l,r){
  const pitch=.464;
  let j=0;
  for(let p=l+.243;p<r-.18;p+=pitch,j++){
    B(p-.198,.579,.911,p+.196,1.019,.993,oak);
    for(const x of [p-.179,p+.182])B(x-.009,.59,.99,x+.009,1.009,1.124,oak);
    const count=[4,3,2,3,5,2][j%6],delta=[.095,.042,-.045,.112,.011][j%5];
    for(let i=0;i<count;i++){
      const y=.637+i*.068+(delta<0?.076:0),x=p+(i%3-1)*.009;
      const z=1.263+.014*i-.017*((j+1)%4),w=.149;
      const base=box(x,y,.988,w,.017),top=box(x+.007,y+delta,z,w,.017);
      const m=sleeves[(j*3+i+Math.floor(j/3))%sleeves.length];
      stack(base,top,m);quad(...top,m);
      if(i===0){
        const ink=m===vinyl||m===spruce||m===slate?milk:iron;
        function cover(u,h){return v(x+u+.007*h,y+delta*h-.007,.988+(z-.988)*h);}
        function motif(u,d,v,w){quad(cover(u,v),cover(d,v),cover(d,w),cover(u,w),ink);}
        switch(j%4){
          case 0:motif(-.121,.089,.665,.791);motif(-.121,.041,.836,.883);break;
          case 1:quad(cover(-.121,.15),cover(.123,.404),cover(-.041,.858),cover(-.118,.921),ink);break;
          case 2:for(let k=0;k<3;k++)motif(-.103+.063*k,-.057+.063*k,.19,.753+.057*k);break;
          default:motif(-.095,.094,.412,.799);break;
        }
      }
    }
    if(j%3!==1){
      B(p-.117,.987,.979,p+.117,1.01,1.346,zinc);
      panel(p-.118,p+.116,.981,1.304,1.362,j%2?amber:milk);
    }
    panel(p-.039,p+.046,.549,.707,.777,tin);
  }
}

// Upper wall of the record shop. Full sleeves have physical edges and a
// small supporting lip. The handwritten index tabs, boxed sets, inset
// singles and the two discs are not all on the same vertical plane.
export function wallAlbums(l,r,z,level){
  const width=r-l, cols=Math.max(1,Math.floor(width/.406));
  const rise=[.326,.32,.297,.25,.334,.322,.31];
  const sequence=level===2?[5,7,0,1,2,6,3,7,1,5,4,0,2]:
    level===1?[3,2,5,0,1,6,4,5,7,3,1,2]:[1,4,7,3,0,6,4,2,3,5,0];
  const step=width/cols;
  for(let j=0;j<cols;j++){
    const index=(j+level*4)%rise.length;
    const x=l+step*(j+.5),h=rise[index],a=z+.054;
    const y=[1.439,1.525,1.429,1.576,1.413,1.505,1.431][index];
    if((level===1&&j===4)||(level===2&&j===cols-3&&cols>=4)){
      // Two table stands with brass spindles through the records.
      const rad=level===1?.159:.116,p=a+rad+.068;
      B(x-.093,y-.042,a,x+.097,y+.132,a+.026,slate);
      pole(x,y+.061,a+.026,p+.017,.016,brass,6);
      rod(v(x,y-.035,p),v(x,y+.075,p),.016,zinc,7);
      rod(v(x,y+.017,p),v(x,y,p),rad,vinyl,21);
      roundel(x,y-.006,p,rad*.452,level===1?pink:gold,13);
      roundel(x,y-.023,p,.011,cream,6);
      continue;
    }
    if((j===2&&level===2)||(j===cols-2&&level===1&&cols>4)){
      for(let q=0;q<7;q++){
        const w=.151-(q%3)*.011,low=a+q*.023;
        B(x-w,y+.013*(q%4),low,x+w,1.746,low+.022,sleeves[(q+j)%8]);
      }
      B(x-.061,y-.008,a,x+.057,y+.028,a+.091,brass);
      panel(x-.05,x+.048,y-.009,a+.023,a+.081,milk);
      continue;
    }
    const color=sleeves[sequence[j%sequence.length]],ink=[vinyl,spruce,slate,clay].includes(color)?milk:iron;
    const slope=[.057,.125,.088,.069,.156,.09,.146][index];
    const width=h*.475,thick=[.018,.009,.041,.013,.019,.064,.015][index];
    const b=box(x,y,a,width,thick),t=box(x,y+slope,a+h,width,thick);
    stack(b,t,color);quad(...t,color);
    B(x-width-.011,y-.029,a,x+width+.012,y+.024,a+.019,oak);
    const point=(u,f)=>v(x+width*u,y+slope*f-.004,a+h*f);
    const stamp=(u,v,w,t)=>quad(point(u,v),point(w,v),point(w,t),point(u,t),ink);
    if(index===0||index===4){
      for(let k=0;k<3;k++)stamp(-.846,.608+k*.092,.714-k*.345,.673+k*.092);
    }else if(index===1||index===5){
      quad(point(-.813,.291),point(.819,.093),point(.581,.817),point(-.223,.765),ink);
      stamp(-.871,.86,.415,.914);
    }else{
      for(let k=0;k<5;k++)stamp(-.846+k*.341,.23+(k%3)*.11,-.644+k*.341,.91-k*.047);
    }
  }
}
