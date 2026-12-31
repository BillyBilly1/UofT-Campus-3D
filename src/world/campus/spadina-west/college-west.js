// 255 College. The north edge of 141689 is a setback ABOVE 141690.
// Its 1.46 m exposed pieces cannot be ground-floor storefronts.
// 141686 is the service wing inside the west court. Its finishes and
// mechanical installations are reconstructed, not a surveyed inventory.
import {M,B,v,rod,quad,tri,span,wall,ink,iron,lead,glass,oak,glow,cream,zinc,brass,stone,
  pane,panel,grille,concrete,paint,line,curtain,door,ash,pair} from '../spadina-link/detail.js';
const brick=new M(0x914f3f,.0215), grey=new M(0x3c3d40,.38), alloy=new M(0x696e73,.48);
function fins(a,b,z,h,d,n){
  for(let j=0;j<n;j++){
    const x=a+(b-a)*(j+.5)/n;
    B(x-.019,d,z,x+.027,d+.087,h,alloy);
  }
}
function access(x){
  panel(x-1.172,x+1.172,.153,.161,2.998,lead);
  for(const dx of [-.761,.761]){
    const a=x+dx;
    B(a-.039,-.134,.168,a+.039,.21,2.925,alloy);
    B(a-.036,-.149,2.461,a+.033,-.122,2.643,paint.yellow);
  }
  for(const s of [-1,1]){
    const p=x+s*.383;
    B(p-.371,-.092,.179,p+.373,.077,2.623,grey);
    grille(p-.321,p+.316,-.106,.473,1.721,iron);
    B(x+s*.116-.024,-.193,1.006,x+s*.116+.024,-.082,1.159,brass);
  }
  for(const s of pair){
    const edge=x+s*.692;
    for(const z of [.432,1.369,2.309]){
      rod(v(edge,-.122,z),v(edge,-.122,z+.173),.024,zinc,6);
      B(edge-.079,-.119,z+.048,edge+.078,-.087,z+.118,alloy);
    }
    B(x-.087+s*.419,-.161,2.58,x+.192+s*.419,-.113,2.673,ink);
    rod(v(x+.101+s*.419,-.15,2.657),v(x+.312*s,-.227,2.769),.016,zinc,5);
  }
  B(x+.859,-.171,1.232,x+1.032,.036,1.581,grey);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)B(x+.882+k*.044,-.18,1.263+j*.049,x+.91+k*.044,-.159,1.292+j*.049,zinc);
  B(x+.882,-.186,1.498,x+1.007,-.17,1.538,glow);
  B(x-.239,-.122,2.021,x+.239,-.076,2.333,cream);
  B(x-.226,-.135,2.221,x+.227,-.113,2.311,paint.wine);
  for(let j=0;j<3;j++)panel(x-.147,x+.15,-.14,2.084+.037*j,2.101+.037*j,ink);
  B(x-1.262,-.571,2.879,x+1.282,.126,3.007,zinc);
  B(x-.421,-.319,2.832,x+.425,-.226,2.882,glow);
}
function duct(p,t,r) {
  B(p-.182,-.132,.518,p+.183,.147,t,lead);
  B(p-.127,-.356,.754,p+.125,-.072,t-.118,zinc);
  for(let j=1;j<t-.25;j+=1.41)B(p-.161,-.408,j,p+.156,-.102,j+.071,ink);
  B(p-.436,-.417,t-.332,p+.416,.106,t+.118,zinc);
  fins(p-.374,p+.348,t-.304,t+.06,-.429,11);
  if(r){
    rod(v(p,-.368,.934),v(p+.311,-.368,.934),.052,paint.wine,8);
    rod(v(p+.28,-.331,.934),v(p+.28,-.521,.934),.081,brass,8);
  }
}
function masonry(x,r,z,h,d){
  B(x-.091,d-.061,z,r+.09,d+.139,z+.151,stone);
  B(x-.023,d-.017,h-.216,r+.02,d+.181,h,brick);
  const n=Math.ceil((r-x)/.14);
  for(let j=0;j<n;j++){
    const u=x+j*(r-x)/n;
    panel(u,u+.009,d-.022,h-.201,h-.008,wall.brown);
  }
}
export function collegeService(a,b,z,h,id) {
  if(id!==141686||Math.abs(a.x-205.5)>.1||Math.abs(b.x-205.5)>.1)return false;
  // trailsWall provides the exposed edge already in CCW order.
  span([a.x,a.y],[b.x,b.y],w=>{
    const dx=w/5;
    B(0,-.127,.11,dx*3.5-1.115,.133,.551,concrete);
    B(dx*3.5+1.115,-.127,.11,w,.133,.551,concrete);
    B(dx*3.5-1.115,-.13,.109,dx*3.5+1.115,.17,.174,stone);
    for(let i=0;i<5;i++){
      const l=i*dx,r=l+dx,x=(l+r)*.5;
      for(let j=0;j<3;j++){
        const lo=j*h/3,hi=lo+h/3,foot=lo+.854,head=hi-.474;
        const width=j===0&&i===3?1.122:j===2?.937:.789;
        const L=x-width,R=x+width;
        panel(l,L,0,lo,hi,brick);panel(R,r,0,lo,hi,brick);
        if(!j&&i===3){
          access(x);panel(L,R,0,2.987,hi,brick);continue;
        }
        panel(L,R,0,lo,foot,brick);panel(L,R,0,head,hi,brick);
        if(!j&&(i===0||i===4)){
          grille(L,R,-.03,foot,head,lead);
          fins(L,R,foot,head,-.109,6);
        }else{
          pane(L,R,foot,head,j===2?3:2,grey,.087,j+i,1.512,.339);
          if(i===2||j===0)for(let k=0;k<4;k++)B(L+.04,.323,head-.086-k*.116,R-.055,.386,head-.027-k*.116,ash);
          if(!j){
            B(L+.162,.498,1.176,R-.194,.792,1.877,oak);
            for(let k=0;k<4;k++)B(L+.281+.242*k,.411,1.39,L+.441+.242*k,.53,1.688,zinc);
          }
        }
        masonry(L,R,foot-.13,head+.201,-.123);
      }
    }
    duct(2*dx+.121,h-.916,true);duct(4*dx-.27,4.99,false);
    B(w-1.716,-.32,.37,w-.111,.023,1.864,alloy);
    for(let j=0;j<3;j++){
      const x=w-1.643+.484*j;
      B(x,-.368,.464,x+.443,-.286,1.759,lead);
      B(x+.332,-.416,.905,x+.381,-.338,1.256,brass);
      for(let k=0;k<6;k++)B(x+.065,-.397,1.386+.043*k,x+.365,-.356,1.407+.043*k,zinc);
    }
    for(const x of [.421,3*dx]){
      B(x-.16,-.151,2.81,x+.16,.016,3.156,ink);
      rod(v(x,-.106,3.014),v(x,-.518,3.014),.042,lead,7);
      B(x-.211,-.623,2.911,x+.2,-.319,3.027,lead);
      B(x-.177,-.591,2.868,x+.162,-.36,2.917,glow);
    }
    B(0,-.08,h-.209,w,.135,h-.014,wall.ox);
    B(0,-.129,h-.042,w,.118,h+.064,zinc);
  });
  return true;
}
function upper(w,z,h,count,n){
  for(let k=0;k<n;k++){
    const lo=z+(h-z)*k/n,hi=lo+(h-z)/n;
    for(let j=0;j<count;j++){
      const a=j*w/count,b=a+w/count,l=a+(b-a)*.212,r=b-(b-a)*.236;
      panel(a,l,0,lo,hi,brick);panel(r,b,0,lo,hi,brick);
      panel(l,r,0,lo,lo+.391,grey);
      pane(l,r,lo+.387,hi-.27,b-a>3.06?2:1,ink,.11,k,1.277,.363);
      B(l,-.014,hi-.279,r,.29,hi,grey);
      if(j===0&&k===1)fins(l,r,lo+.583,hi-.318,-.051,6);
    }
  }
}
export function collegeFrontage(f,id,i,z,h){
  if(id!==141689&&id!==141690)return false;
  const a=f.at(f.width,0),b=f.at(0,0);
  span([a.x,a.y],[b.x,b.y],w=>{
    if(id===141689){
      if(z>21&&w>.53){
        if(i===2||i===6)panel(0,w,0,z,h,brick);
        else upper(w,z,h,1,2);
      }else if(w<2.017||h-z<2)panel(0,w,0,z,h,brick);
      else{
        B(0,-.063,.082,w,.117,.614,stone);
        if(i===1){
          panel(0,w,0,.589,4.182,brick);
          grille(w-4.261,w-.661,-.067,1.325,3.341,grey);
          fins(w-4.261,w-.661,1.314,3.338,-.151,16);
          duct(1.431,8.611,true);
        }else panel(0,w,0,.619,4.182,brick);
        upper(w,4.182,h,Math.max(2,Math.round(w/3.433)),7);
      }
    }else if(i===7){
      B(0,-.063,.136,w,.29,.249,concrete);
      const x=3.207;
      curtain(0,w,.172,.141,3.629,6,1,[1],2.571);
      for(const p of [.24,w-.214])B(p-.196,-.104,.174,p+.196,.522,4.737,brick);
      B(.394,-.113,3.39,w-.44,.572,4.521,grey);
      B(x-1.799,-1.356,3.322,x+1.802,.183,3.472,lead);
      B(x-1.741,-1.282,3.303,x+1.755,-1.215,3.328,glow);
      // The former wall-mounted numerals were behind the canopy
      // in the sightline from the footway. Fascia mounting is inferred.
      B(x-1.817,-1.392,3.321,x+1.822,-1.259,3.796,grey);
      B(x-1.838,-1.428,3.786,x+1.84,-1.227,3.827,alloy);
      B(x-1.213,-1.409,3.762,x+1.212,-1.391,3.781,glow);
      line('255',x,-1.439,3.555,1.156,.341,cream,1,.026);
      B(x+1.602,-.128,1.152,x+1.921,.183,1.718,lead);
      for(let k=0;k<4;k++)for(let j=0;j<3;j++)B(x+1.653+j*.077,-.153,1.231+k*.073,x+1.691+j*.077,-.09,1.264+k*.073,cream);
      // Interior bench, planter partition and reception. No speculative
      // tenant branding. The lease photographs show strong timber fins.
      // 255 College, ILAC leasing brochure (interior photographs).
      // Blue and brass feature wall with an illuminated pale desk.
      // Street alignment and private fittings beyond the glazing inferred.
      B(5.11,.869,.263,9.553,1.669,.779,oak);
      B(5.078,.831,.763,9.581,1.702,.832,lead);
      for(let j=0;j<14;j++){
        const u=5.178+j*.306;
        B(u,.797,.297,u+.124,.926,.77,stone);
        const y=1.116+.115*Math.sin(4.61*j);
        for(let k=0;k<9;k++){
          const a=k*2.4+j*.47,h=.283+.49*(k/9)+.091*Math.sin(j*2.7);
          const dx=.21*Math.cos(a),dy=.173*Math.sin(a);
          const p=v(u,y,.82),r=v(u+dx*.58,y+dy*.523,.829+h*.688);
          const tip=v(u+dx,y+dy,.827+h*.916);
          const l=v(r.x-dy*.237,r.y+dx*.237,r.z-.107);
          const b=v(r.x+dy*.237,r.y-dx*.237,r.z-.107);
          tri(p,l,r,paint.bottle);tri(l,tip,r,paint.green);
          tri(p,r,b,paint.spruce);tri(b,r,tip,paint.bottle);
        }
      }
      const end=w-.594;
      B(9.644,.883,.163,end,1.413,1.199,paint.ivory);
      B(9.601,.82,1.173,end+.024,1.461,1.252,stone);
      for(const z of [.341,.943])panel(9.679,end-.033,.876,z,z+.035,glow);
      for(let u=9.715;u<end-.039;u+=.118)B(u,.846,.402,u+.041,.889,.909,cream);
      B(9.566,1.821,.175,end+.06,1.963,3.348,paint.indigo);
      const stroke=(x,z,u,t)=>rod(v(x,1.819,z),v(u,1.819,t),.013,brass,5);
      for(const a of [9.641,9.722,9.801]){
        stroke(a,1.412,a+.721,2.553);
        stroke(a+.721,2.553,end-.057,1.793);
        stroke(a+.133,1.56,a+.133,2.997);
      }
      const c=(9.684+end)*.5;
      B(c-.201,1.054,1.241,c+.182,1.213,1.284,iron);
      B(c-.027,1.133,1.259,c+.02,1.192,1.469,lead);
      B(c-.258,1.121,1.408,c+.198,1.171,1.672,ink);
      for(const u of [1.011,6.668,8.737,11.443]){
        rod(v(u,1.147,2.362),v(u,1.147,3.461),.022,ink,6);
        rod(v(u,1.147,2.264),v(u,1.147,2.431),.217,glow,9);
      }
      upper(w,4.521,h,4,5);
      B(0,-.102,4.395,w,.128,4.565,ink);
    }else panel(0,w,0,z,h,brick);
    B(0,-.073,h-.131,w,.082,h+.003,lead);
  });
  return true;
}
