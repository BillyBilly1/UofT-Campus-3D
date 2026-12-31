// Nine ways crossing College, four legs of University / Queen's Park
// and the two contrasting brick lanes at Elizabeth. Cross-College bands
// are already clipped to the actual steelwork by college_paint.py.
import {v,M,plate,quad,two,rod} from '../geometry.js';
import {sections,sectionAt,armAt,armSections} from './college-profile.js';
import {mcCaulLink} from './college-cycle-link.js';
import {collegeZebras} from './college-zebras.js';

const warning=new M(0xc49b43,.104),stud=new M(0xd5b45a,.146),
  pale=new M(0x978b78,.0214),warm=new M(0xa69987,.0214),
  grout=new M(0x796f62,.0214),green=new M(0x65945d,.0214);
function tactile(s,north){
  // Follow the fan, including its slope. A horizontal rectangle at
  // the axis of the crossing would straddle the asphalt and hover.
  const y0=north?-386.43:-406.722;
  const p=(u,w,d=0)=>{
    const y=y0+u,[,l,r,,z]=armAt(y);
    return v((s<0?l:r)+s*w,y,z+d);
  };
  const n=north?15:19;
  for(let i=0;i<n;i++){
    const a=(i-n/2)*.091,b=a+.091;
    const q=[p(a,.223,.003),p(a,.885,.003),p(b,.885,.003),p(b,.223,.003)];
    quad(...(s<0?q.reverse():q),warning);
    for(let j=0;j<7;j++){
      const k=.263+j*.095,u=(a+b)*.5;
      rod(p(u,k,.002),p(u,k,.009),.021,stud,6,.014);
    }
  }
}
function avenue(mark){
  // w1131468683/7, w680230385/7. Each approach terminates on its
  // own island. Leave the nose clear for the signal shaft.
  for(const [x,slope,b,t] of [[937.3,-.01,-410.256,-387.128],[957.9,-.019,-410.41,-387.269]]){
    for(const y of [b,t]){
      const k=y===b?-1:1;
      const p=(d,q)=>v(x+(y+q+398)*slope+d,y+q,.172);
      function slab(l,a,r,h){quad(p(l,a),p(r,a),p(r,h),p(l,h),mark)}
      slab(-6.63,-1.808,6.63,-1.706);
      slab(-6.63,1.706,6.63,1.808);
      for(let j=0;j<12;j++){
        const u=-6.485+j*1.125;
        slab(u,-1.706,u+.514,1.706);
      }
      // An advance stop line belongs only on an entering carriageway.
      if(k===(x<945?1:-1)){
        const q=2.975*k;
        slab(-5.79,q-.18,5.79,q+.18);
      }
    }
  }
}
function elizabeth(mark){
  for(const [y,other] of [[-407.957,-412.391],[-385.081,-382.381]]){
    const at=(x,a)=>{
      const h=armAt(a);
      return v(h[1]+x*(h[2]-h[1]),a,h[3]);
    };
    const bed=(l,b,r,t,z,m)=>{
      const p=(x,a)=>{const q=at(x,a);q.z+=z;return q};
      const rows=[b,...armSections.filter(([a])=>a>b+.0001&&a<t-.0001).map(row=>row[0]),t];
      for(let i=1;i<rows.length;i++){
        const a=rows[i-1],d=rows[i];
        quad(p(l,a),p(r,a),p(r,d),p(l,d),m);
      }
    };
    const [a,b]=[y-1.615,y+1.615];
    bed(.002,a,.998,b,.003,grout);
    for(let i=0;i<5;i++)for(let j=0;j<21;j++){
      const q=a+i*.646;
      bed(.002+j*.04745,q+.007,.048+j*.04745,q+.638,.0039,(i+j*3)%4===0?warm:pale);
    }
    bed(.002,a-.122,.998,a,.0045,mark);
    bed(.002,b,.998,b+.122,.0045,mark);
    if(y<-400)bed(.519,other-.185,.982,other+.185,.005,mark);
    else bed(.014,other-.185,.494,other+.185,.005,mark);
  }
  // The ramp flares on the two sides do not have equal widths.
  for(const s of two)for(const n of [true,false])tactile(s,n);
}
// Paint the pictograms as narrow bands in the lane's own frame. The
// wheel silhouettes, crank, chain stays and stem remain open at centre.
function cycle(x,s,mark,arrows=false){
  const p=(u,k)=>{
    const a=x-s*u,q=sectionAt(a);
    return v(a,q[s<0?1:2]-s*(.96+k),q[3]+.006);
  };
  const line=(u,k,t,h,w=.066)=>{
    const sc=w*.5/Math.hypot(t-u,h-k),dx=(k-h)*sc,dy=(t-u)*sc;
    quad(p(u-dx,k-dy),p(t-dx,h-dy),p(t+dx,h+dy),p(u+dx,k+dy),mark);
  };
  if(arrows){
    for(const b of [-.19,.26])for(const d of two)line(b-.81,d*.574,b,0,.112);
    return;
  }
  for(const q of [-.56,.56]){
    const pts=[];
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8;
      pts.push([q+.323*Math.cos(a),.159+.232*Math.sin(a)]);
    }
    for(let i=0;i<16;i++)line(...pts[i],...pts[(i+1)%16],.052);
  }
  for(const [a,b,c,d] of [[-.56,.159,-.23,-.27],[-.56,.159,.006,.159],
    [-.24,-.29,.006,.159],[-.23,-.213,.346,-.18],[.006,.159,.346,-.18],
    [.56,.159,.29,-.343],[.29,-.343,.429,-.375],[-.366,-.274,-.156,-.274]])line(a,b,c,d);
  for(const d of two){
    line(-4.863,0,-3.875,d*.437,.094);
    line(-3.875,d*.437,-2.886,0,.094);
  }
}
function lanes(mark){
  const tile=(l,r,s,a,b,m=mark,d=.004)=>{
    const p=(x,u)=>{const q=sectionAt(x);return v(x,q[s<0?1:2]-s*u,q[3]+d)};
    // A single straight quad through a tapered section cuts the
    // expansion joint. Split the paint on the kerb's own stations.
    const ends=[...sections.filter(([x])=>x>l+.00001&&x<r-.00001).map(q=>q[0]),r];
    let from=l;
    for(const to of ends){
      const q=[p(from,a),p(to,a),p(to,b),p(from,b)];
      quad(...(s<0?q:q.reverse()),m);
      from=to;
    }
  };
  for(const s of two){
    for(const [a,b,g] of [[661,678,4.93],[708,919,4.931],[976,1192,4.903],[1219,1256,4.871],
        [1279,1315,4.846],[1358,1447,4.891]]){
      for(let l=a;l<b-.86;l+=8.87){
        const r=Math.min(l+2.927,b);
        const d=l>1425?4.417:g;
        tile(l,r,s,d,d+.109);
      }
    }
  }
  for(const [s,runs] of [
    [-1,[[665.3,681.92],[913.34,923.05],[976.17,981.25],[1178.69,1193.62],[1308.58,1317.28]]],
    [ 1,[[703.1,716.92],[972.69,984.9],[1216.72,1233.86]]]
  ])for(const [l,r] of runs)tile(l,r,s,.222,1.62,green,.002);
  for(const [s,xx] of [[-1,[677.6,721.6,786.6,884.13,919.12,991.38,1075.34,1191.48,1251.17,1316.23]],
                         [1,[708.2,755.23,838.67,911.58,975.04,1064.36,1163.76,1218.04,1282.13]]])
    for(const x of xx)cycle(x,s,mark);
  // Chevron-only links on the through cycle lines, as at McCaul and
  // Elizabeth. They terminate at the two white pedestrian ladders.
  for(const [s,start,n,dx] of [[1,688.69,3,3.62],
    [-1,931.42,4,3.63],[1,931.62,4,3.69],[-1,950.37,5,3.51],[1,950.87,5,3.42],
    [1,1200.83,3,3.89],[-1,1201.48,3,3.86]]){
    for(let i=0;i<n;i++){
      const x=start+i*dx;
      cycle(x,s,mark,true);
      for(const a of [.046,1.765])tile(x-.56,x+.673,s,a,a+.092);
    }
  }
}
export function collegeMarkings(mark){
  for(const [,g] of collegeZebras)plate(g,.179,mark,false,.0000011);
  avenue(mark);
  elizabeth(mark);
  lanes(mark);
  for(const g of mcCaulLink)plate(g,.18,mark,false,.0000011);
}
