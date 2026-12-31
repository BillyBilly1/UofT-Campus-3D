// City of Toronto 3D Massing, One Address Repository and 2024 8 cm
// orthophotography. Contains information licensed under the Open Government
// Licence – Toronto. See docs/utsg-audit.md for observations and inferences.
import {group,span,v,rod,B,M,plate,panel,glazing,quad,iron,zinc,lead,ash,cream,
  slate,concrete,linen,label,ice,red,clay} from '../axis-north/fabric.js';
const membrane=new M(0xc2bdb1,.0214), base=new M(0x656568,.0214),
  enamel=new M(0x205a8d,.37), anodized=new M(0x969fa3,.44),
  dark=new M(0x323e41,.37918), soft=new M(0xf5daa8,1.247),
  amber=new M(0xebb74b,.33), frit=new M(0x61858a,.42), sandstone=new M(0xb8a799,.0216),
  stripe=new M(0x363935,.33), siding=new M(0xc4c1b9,.41);
function screen(w,z,h,n,deep=.93) {
  panel(0,w,deep,z,h,dark);
  panel(0,w,.037,z,h,glazing(-7));
  B(0,.046,z-.036,w,deep,z+.04,ash);
  B(0,.046,h-.042,w,deep,h+.041,linen);
  for(let i=0;i<=n;i++){
    const x=w*i/n;
    B(x-.033,-.043,z,x+.033,.11,h,anodized);
    if(i%3===0||i===n)B(x-.046,.09,z,x+.046,deep,h,iron);
    if(i%3===1&&i<n)B(x+.17,.53,h-.21,x+w/n-.17,.65,h-.167,soft);
  }
  B(0,-.026,h-.59,w,.12,h-.519,iron);
}
function airInlet(x,y,h,r) {
  rod(v(x,y,h),v(x,y,h+.62),r,zinc,20);
  rod(v(x,y,h+.61),v(x,y,h+.69),r*1.06,lead,20);
  rod(v(x,y,h+.69),v(x,y,h+.73),r*.92,iron,20);
  for(let i=-4;i<=4;i++){
    const t=r*i/5, d=Math.sqrt(.88*r*r-t*t);
    rod(v(x-d,y+t,h+.755),v(x+d,y+t,h+.755),.033,siding,5);
  }
}
// Eight-storey wet/dry lab block immediately south of the MaRS atrium.
// The visible mechanical run and east intake are on the stepped deck.
export function southLab(){
  group('MaRS / South Tower, atrium and mechanical court • 141800');
  const ring=[[1103.1,-469],[1103.2,-474.6],[1103.6,-474.9],[1104,-485],
    [1105.9,-485],[1106,-490.7],[1108.8,-491],[1151.3,-490],[1154.2,-489.8],
    [1154,-484.6],[1156.1,-484.7],[1155.8,-469.7],[1151.1,-469.8],[1151,-468]];
  const levels=[.16,4.43,8.58,12.44,16.3,20.16,24.02,27.88,31.74];
  ring.forEach((a,i)=>span(a,ring[(i+1)%ring.length],w=>{
    panel(0,w,0,-1,.16,base);
    if(i===6||i===13){
      for(let j=0;j<8;j++){
        const lo=levels[j], hi=levels[j+1], sill=j<2?.21:.79;
        panel(0,w,0,lo,lo+sill,j<2?base:frit);
        screen(w,lo+sill,hi-.48,24,j<2?2.31:1.16);
        panel(0,w,0,hi-.48,hi,anodized);
        B(-.01,-.21,hi-.13,w+.01,.085,hi+.075,zinc);
        if(i===6 && j>=2)for(const z of [hi-.91,hi-.68])
          B(.02,-.49,z,w-.02,.031,z+.066,siding);
      }
      for(let k=0;k<=12;k++){
        const x=k*w/12;
        B(x-.103,-.17,.16,x+.103,.233,32.2,anodized);
        if(i===6)B(x-.045,-.57,8.6,x+.045,-.11,31.72,zinc);
      }
      if(i===13)B(w*.37,-2.51,4.18,w*.63,.22,4.43,lead);
    } else if(i===2||i===10){
      for(let k=0;k<8;k++){
        const lo=levels[k],hi=levels[k+1];
        panel(0,w,0,lo,lo+1.2,linen);
        screen(w,lo+1.2,hi-.77,i===10?8:5);
        panel(0,w,0,hi-.77,hi,sandstone);
      }
    }else{
      panel(0,w,0,.16,31.74,i===4||i===8?clay:sandstone);
      for(let j=1;j<8;j++)B(0,-.055,levels[j],w,.02,levels[j]+.11,lead);
    }
    panel(0,w,0,31.74,32.6,siding);
    B(-.02,-.08,32.51,w+.02,.17,32.71,zinc);
  }));
  plate(ring,32.6,membrane);
  span(ring[6],ring[7],w=>{
    for(const x of [3.22,10.36,17.5,24.64,31.78,38.92])
      B(x,-.23,32.6,x+2.63,2.08,33.28,siding);
    B(3.26,6.32,32.6,w-4.5,15.26,33.72,zinc);
    B(3.13,6.19,33.72,w-4.37,15.39,33.85,membrane);
    for(let i=0;i<5;i++)B(4.47,7.24+i*.47,33.86,w-4.65,7.49+i*.47,34.16,anodized);
    for(const x of [1.7,3.08,4.46])B(x,16.3,32.6,x+1.19,19.11,33.96,lead);
    for(const x of [8.78,9.86,10.94])B(x,15.26,32.6,x+.41,18.47,33.34,anodized);
    B(w-8.1,11,33.85,w-4.61,15,34.15,dark);
    airInlet(w-6.32,13.07,34.15,1.59);
  });
}
// 201 Elizabeth. North and south survey records meet across the full
// width of the slab. Open decks share their landings, with no party wall.
export function garage(){
  group('Toronto General / 201 Elizabeth split parking decks • 141797 + 141810');
  const a=[1224.3,-573.7],b=[1260.5,-572.8],c=[1260,-515],d=[1222.7,-515.9],
    e=[1258.9,-467.5],f=[1221.5,-465.7];
  const north=[d,c,e,[1260.3,-467.5],[1260.2,-465.2],[1254.1,-465.3],[1254.1,-463.6],
    [1256.9,-463.5],[1256.9,-459.8],[1235.5,-460.1],[1235.6,-465.3],f];
  const south=[a,b,c,d];
  const run=(p,q,n,top,gate=-1)=>span(p,q,w=>{
    const pitch=w/n;
    for(let j=0;j<=n;j++){
      const x=pitch*j;
      B(x-.246,-.11,-.43,x+.246,.54,top+.04,concrete);
      if(j<n)B(x-.25,-.157,.2,x+.25,-.106,2.11,base);
    }
    for(let k=0;k<7;k++){
      const z=k*top/7, next=(k+1)*top/7, entrance=!k&&gate>=0;
      B(0,-.17,next-.416,w,.53,next,linen);
      B(0,-.191,next-.431,w,.18,next-.36,stripe);
      for(let j=0;j<n;j++){
        const l=pitch*j+.236,r=pitch*(j+1)-.238;
        if(entrance&&j===gate){
          B(l,-.63,next-.69,r,.11,next-.39,enamel);
          label('P',l+.65,-.65,next-.656,.21,.223,cream);
          for(const x of [l+.411,r-.411]) {
            rod(v(x,-.69,0),v(x,-.69,1.066),.11,amber,8);
            B(x-.28,-1.51,.03,x+.28,2.62,.156,base);
          }
          B(l+.88,.86,.13,l+1.42,1.47,1.24,enamel);
          B(l+1.14,.99,.91,r-.67,1.066,1.003,cream);
          continue;
        }
        B(l,-.095,z+.015,r,.245,z+.82,ash);
        for(const h of [.88,1.078])B(l,-.022,z+h,r,.036,z+h+.047,zinc);
        for(const t of [1,2,3])B(l+(r-l)*t/4,-.041,z+.81,l+(r-l)*t/4+.052,.052,z+1.14,lead);
      }
    }
    B(0,-.046,top,w,.269,top+.29,zinc);
  });
  for(const [p,q,n,t,gate] of [[a,b,5,19.9,1],[b,c,8,19.9],[c,e,7,18.5],
    [f,d,7,18.5,3],[d,a,8,19.9,4]])run(p,q,n,t,gate);
  for(let i=2;i<north.length-1;i++)span(north[i],north[i+1],w=>{
    if(i===8||i===10) {
      run([0,0],[w,0],i===8?3:2,18.5);
    }else panel(0,w,0,-.4,18.5,concrete);
    B(0,-.048,18.5,w,.17,18.72,zinc);
  });
  for(const [p,z,roof] of [[north,18.5,ash],[south,19.9,membrane]]){
    plate(p,z,roof);
    plate(p,z-.178,base,true);
  }
  span(c,d,w=>panel(0,w,0,18.5,19.9,linen));
  // Half-turn rises stay inside the two outer parking aisles. The
  // oblique flights join the different north/south slab datums.
  span(a,b,w=>{
    for(let k=0;k<7;k++){
      const lo=k*19.9/7,hi=k*18.5/7;
      for(const x of [.12,w-11.68]){
        B(x,.3,lo-.173,x+11.55,57.72,lo,base);
        B(x,57.72,hi-.173,x+11.55,104.91,hi,base);
        for(let j=0;j<13;j++){
          const y=4+j*7.64;
          const z=y<57.72?lo:hi;
          B(x+5.1,y,z,x+5.56,y+.49,z+2.83,concrete);
          B(x+2.5,y,z+2.23,x+4.21,y+.22,z+2.31,soft);
          B(x+.67,y+1.33,z+.014,x+4.7,y+1.401,z+.031,linen);
        }
      }
      B(11.67,.3,lo-.17,w-11.68,29.48,lo,base);
      B(11.67,81.16,hi-.17,w-11.68,104.91,hi,base);
      for(const [x,z] of [[11.67,lo],[18.1,lo+19.9/7]]){
        quad(v(x,29.48,z),v(x+6.43,29.48,z),v(x+6.43,81.16,hi),v(x,81.16,hi),ash);
        for(const off of [.06,6.37])rod(v(x+off,29.48,z+.45),v(x+off,81.16,hi+.45),.084,concrete,6);
      }
    }
    for(const x of [1.6,9.1,18.15,27.15,34.44])B(x,1,19.9,x+.09,56.32,19.949,ash);
    for(const y of [3.5,19.4,37.9,56.1])B(.7,y,19.9,w-.7,y+.067,19.947,ash);
  });
  for(const [start,end,h,n] of [[[1220.4,-524.8],[1220.6,-535.4],19.9,4],
    [[1263.2,-569.9],[1263.1,-565.1],19.9,2],[[1262.4,-528.9],[1262.3,-524],19.9,2]]){
    span(start,end,w=>{
      for(const x of [0,w-.23])B(x,-.04,-1,x+.23,3.11,h+.24,base);
      for(let k=0;k<7;k++){
        const z=k*h/7;
        panel(.23,w-.23,0,z,z+.946,concrete);
        screen(w,z+.946,z+h/7,n,1.17);
      }
      B(0,-.19,h,w,3.13,h+.23,zinc);
    });
  }
}
// R. Fraser Elliott Building. Surveyed main block, lift overrun,
// spine and east bow. The bridge aligns with the hospital floor plan.
export function elliott(){
  group('Toronto General / R. Fraser Elliott and emergency entrance • 142403–407');
  const a=[1139.1,-649.2],b=[1176.1,-648.5],c=[1175.8,-618.2],d=[1175.6,-611.5],
    e=[1144.8,-612],f=[1144.9,-619.9],g=[1138.7,-620],
    h=[1131.5,-620.1],i=[1131.3,-609.4],j=[1144.7,-609.3];
  const deck=[a,b,c,d,e,f,g];
  const tower=[h,f,j,i];
  const east=[[1176.1,-650.9],[1179.8,-650.9],[1179.2,-618.1],c];
  const bow=[[1179.7,-645.1],[1180.5,-645.1],[1180.6,-645.7],[1181.7,-643.5],
    [1182.7,-640.2],[1183.4,-637.6],[1183.8,-634.7],[1184,-632],[1183.9,-629.1],
    [1183.6,-626.3],[1182.9,-623.3],[1182,-620.5],[1180.7,-617.8],[1179.5,-615.5],
    [1177.9,-613.1],[1176.7,-611.6],[1176.7,-612.3],[1175.6,-612.3],c,east[2]];
  const levels=[.16,5.59,10.39,15.19,19.99,24.8,29.6];
  function ward(w,n,drop){
    panel(0,w,0,-1,.16,base);
    for(let k=0;k<6;k++){
      const z=levels[k],next=levels[k+1];
      if(k===0&&drop){
        screen(w,.16,4.8,n*2,2.34);
        B(0,-.073,4.8,w,.196,next,anodized);
      }else{
        panel(0,w,0,z,z+1.32,k===5?siding:sandstone);
        screen(w,z+1.32,next-1.12,n*2);
        panel(0,w,0,next-1.12,next,k===5?siding:sandstone);
        B(0,-.149,z+1.19,w,.101,z+1.32,cream);
        for(let j=0;j<n;j++){
          const x=(j+.5)*w/n;
          B(x-.15,-.045,z,x+.15,.147,next,linen);
        }
      }
      B(0,-.062,next-.096,w,.124,next,zinc);
    }
    B(0,-.09,29.6,w,.295,29.89,siding);
  }
  span(a,b,w=>{
    ward(w,10,true);
    B(w-13.2,-6.68,4.26,w+.12,.09,4.61,siding);
    B(w-13.22,-6.76,4.37,w+.15,-6.54,4.86,red);
    label('EMERGENCY',w-6.54,-6.804,4.433,6.06,.353,cream);
    for(const x of [w-12.6,w-1.2]){
      rod(v(x,-6.03,.13),v(x,-6.03,4.298),.194,zinc,12);
      rod(v(x,-6.03,.06),v(x,-6.03,.67),.277,base,12);
    }
    for(const x of [w-10.95,w-8.44,w-5.93,w-3.42]){
      B(x,-.24,.164,x+.084,.02,2.89,zinc);
      B(x,-.31,.92,x+.07,-.231,1.34,red);
      rod(v(x,-4.81,.07),v(x,-4.81,.96),.082,zinc,8);
    }
    B(w-11.1,-.18,2.76,w-3.24,.081,3.07,red);
    for(let k=0;k<7;k++)B(w-12.36+k*1.73,-6.39,4.18,w-12.17+k*1.73,-.16,4.26,lead);
  });
  span(d,e,w=>ward(w,8,true));
  span(g,a,w=>ward(w,8,false));
  span(c,d,w=>{panel(0,w,0,24.8,29.6,siding);panel(w-.81,w,0,-1,24.8,linen);});
  plate(deck,29.6,ash);
  plate(tower,34.3,membrane);
  tower.forEach((p,k)=>span(p,tower[(k+1)%4],w=>{
    const lo=k===0||k===1?29.6:-1;
    if(k===0)panel(0,7.2,0,-1,29.6,linen);
    if(k===1)panel(w-2.7,w,0,-1,29.6,linen);
    panel(0,w,0,lo,34.3,sandstone);
    for(let idx=0;idx<=6;idx++)if(levels[idx]>=lo)B(0,-.089,levels[idx],w,.16,levels[idx]+.135,cream);
    for(let l=0;l<13;l++)B(.72,-.19,31.01+l*.172,w-.72,.01,31.117+l*.172,lead);
    B(-.01,-.14,34.21,w+.01,.21,34.51,zinc);
  }));
  plate(east,31.2,slate);
  east.forEach((p,k)=>span(p,east[(k+1)%4],w=>{
    panel(0,w,0,k===1||k===2?24.8:k===3?29.6:-1,31.2,ice);
    if(k===1)panel(0,5.83,0,-1,24.8,frit);
    if(k===3)panel(w-2.47,w,0,-1,29.6,siding);
    for(let x=.18;x<w;x+=1.24)B(x-.038,-.059,24.83,x+.038,.14,31.3,siding);
    B(0,-.166,31.1,w,.124,31.33,anodized);
  }));
  plate(bow,24.8,membrane);
  for(let k=0;k<17;k++)span(bow[k],bow[k+1],w=>{
    if(k<2||k>14){panel(0,w,0,-1,24.8,anodized);return;}
    panel(0,w,0,-1,.16,base);
    for(let j=0;j<5;j++){
      const z=levels[j],next=levels[j+1];
      screen(w,z,next-1.24,2,1.06);
      panel(0,w,0,next-1.24,next,frit);
      B(0,-.187,next-.289,w,.112,next,siding);
    }
    B(-.064,-.215,.16,.069,.112,24.92,zinc);
    B(0,-.22,24.8,w,.12,25.04,ash);
  });
  // Glazed connection to Gerrard wing. Leave the service road open below.
  B(1119.48,-617.079,5.07,1131.64,-613.86,5.61,ash);
  B(1119.48,-617.079,9.61,1131.64,-613.86,9.98,lead);
  for(const [p,q] of [[ [1119.49,-617.03],[1131.43,-617.03] ],
    [ [1131.43,-613.92],[1119.49,-613.92] ]])span(p,q,w=>screen(w,5.61,9.61,8));
  for(const x of [1148.1,1162.82]){
    B(x,-640.26,29.6,x+6.71,-639.48,29.81,siding);
    B(x+.11,-639.98,29.81,x+6.56,-639.62,30.02,lead);
  }
  airInlet(1156.71,-621.43,29.6,.51);
  B(1133,-617.17,34.3,1136.19,-615.33,34.68,anodized);
}
export function elizabethSouth(){
  southLab();
  garage();
  elliott();
}
