// West Annex HCD, physical pp.66 and 67. City 2025 ortho shows a long
// east roof skirt broken by three dark wells. 138 has a low garden wall,
// clinker courses and horizontal lights. 138A/B is the separate brick
// infill. Window furniture, exact roof section and gate spacing inferred.
import {B,v,quad,panel,place,iron,bronze,timber,stone,cream,oak,lamp,band,sill,lead,shingles,
  rod,redbrick,chimney,lights} from './parts.js';
import {block} from '../../../engine/geometry/context.js';
import {pitched} from './roofs.js';

function tileCourse(l,r,z,h,offset,m){
  const n=Math.ceil((r-l)/.286);
  for(let k=0;k<n;k++){
    const p=l+(r-l)*k/n,q=l+(r-l)*(k+1)/n;
    const burnt=(k+offset)%7;
    panel(p+.006,q-.006,-.089-.002*burnt,z,h,burnt===1?timber:burnt===4?band:m);
  }
}

export function villaFrame(r,rise,step,h,m){
  const w=r.w;
  for(const z of [rise+step-.148,h-.394]){
    B(-.047,-.143,z-.063,w+.053,.043,z+.123,m);
    B(-.067,-.193,z+.122,w+.067,.012,z+.174,sill);
  }
  for(const k of [0,1,2])tileCourse(0,w,rise+.119+k*.086,rise+.199+k*.086,k,m);
  if(r.ordinal===2){
    const x=w*.25;
    // A shelter projects above the existing threshold. The gate centres
    // on its original approach; neither side encroaches on the path.
    B(x-1.304,-1.612,rise+2.622,x+1.51,.089,rise+2.77,timber);
    B(x-1.354,-1.656,rise+2.762,x+1.563,.091,rise+2.823,lead);
    for(const s of [-1,1]){
      B(x+s*.901-.064,-.789,rise+2.284,x+s*.901+.064,.03,rise+2.617,oak);
      rod(v(x+s*.901,-.056,rise+2.134),v(x+s*.901,-1.33,rise+2.627),.053,timber,5);
    }
    B(x-.339,-1.347,rise+2.538,x+.349,-1.167,rise+2.624,lamp);
  }
}
export function insideMadison(id,r,b,f,l,u,z,t){
  const x=(l+u)/2, a=id===357091, head=t-(t-z)*(a?.261:.183);
  const dark=a?timber:bronze;
  const inner=r.ordinal===2, light=inner?cream:sill;
  if(a){
    // Stone eyebrow, projecting drip and upper hopper subdivisions.
    B(l-.118,-.134,t+.062,u+.118,.024,t+.168,stone);
    panel(l,u,.058,head-.026,head+.031,dark);
    const n=Math.max(3,Math.round((u-l)/.293));
    for(let j=1;j<n;j++){
      const p=l+(u-l)*j/n;
      panel(p-.013,p+.013,.064,head,t,dark);
    }
  }else{
    B(l-.076,-.169,z-.163,u+.079,.119,z-.089,band);
    const p=x+(b?-.184:.201)*(u-l);
    panel(p-.033,p+.033,.053,z,t,cream);
  }
  if((r.ordinal===1&&b===0)||(!a&&f)){
    for(let k=0;k<6+(f?2:0);k++){
      const q=t-.125-k*.089;
      quad(v(l+.042,.328,q),v(u-.042,.328,q),v(u-.042,.39,q+.061),v(l+.042,.39,q+.061),light);
    }
  }else{
    for(const s of [-1,1]){
      const end=s<0?l+.052:u-.052, width=(s<0?.237:.128)*(u-l);
      for(let k=0;k<5;k++){
        const p=end-s*width*k/5, q=p-s*width/5;
        panel(Math.min(p,q),Math.max(p,q),.341+.023*(k%2),z+.037,t-.043,k%2?band:cream);
      }
    }
  }
  if(a){
    const y=f?1.465:2.046;
    const q=b?u-.179:l+.174;
    B(q-.025,y-.604,z,q+.025,y+.097,t,light);
    const left=b?l+.153:x-.104, right=b?x+.104:u-.153;
    if(right-left>.143){
      B(left,y-.057,z+.492,right,y+.064,z+.985,dark);
      panel(left+.037,right-.037,y-.063,z+.532,z+.949,b?cream:band);
      B(left-.019,y-.201,z+.423,right+.022,y+.098,z+.488,oak);
    }
  }
  if(f)return;
  if(inner){
    B(l+.121,.766,z+.046,u-.109,1.181,z+.347,oak);
    B(l+.091,.72,z+.337,u-.074,1.2,z+.406,light);
    B(x-.057,.814,z+.397,x+.056,.951,z+.889,bronze);
    B(x-.182,.768,z+.857,x+.191,1.042,z+1.046,lamp);
  }else if(a&&r.ordinal===3){
    for(const dz of [.15,.514,.891]){
      B(l+.067,.783,z+dz,u-.076,1.136,z+dz+.039,timber);
      for(let i=0;i<7;i++){
        const p=l+.137+i*(u-l-.273)/7;
        B(p,.817,z+dz+.039,p+.084,1.02,z+dz+.193+.043*(i%3),[oak,iron,redbrick][i%3]);
      }
    }
  }else{
    B(l+.074,.727,z+.041,u-.098,1.113,z+.253,timber);
    B(l+.087,.697,z+.247,u-.118,1.121,z+.314,light);
    B(l+.112,1.036,z+.31,u-.122,1.161,z+.574,a?band:bronze);
  }
}
export function villaRoof(id,p,h,frame,m){
  pitched(id,p,h,3.014,shingles,m,timber);
  for(const run of frame.runs.slice(1)){
    place(run.a,run.d.unit(),()=>{
      const w=run.w, a=.414, b=w-.429, depth=.66, t=h+(run.ordinal===2?1.377:1.548);
      // Open the dormer only above the interpolated slope. Both cheeks
      // and the roof return disappear into the hip, leaving no open ends.
      const z=h+.593;
      B(a-.077,depth-.073,h+.154,b+.084,depth+.103,z,lead);
      for(const x of [a,b])B(x-.079,depth-.055,h+.281,x+.079,3.58,t,lead);
      B(a-.153,depth-.175,t,b+.156,3.74,t+.126,lead);
      B(a-.102,depth-.108,t-.06,b+.111,depth+.059,t,stone);
      lights(a+.072,b-.072,z,t-.058,Math.max(3,Math.round(w/.754)),cream,depth,1.15);
      for(let x=a+.409;x<b-.129;x+=.426)panel(x-.013,x+.013,depth+.041,z,t-.059,timber);
    });
  }
  chimney(193.801,1341.2,h-.047,h+2.979,.724,m);
}
export function garden138(){
  // Raised private wood terrace inside the southwest wall. All of
  // the post feet are behind the approach to the central stair.
  const a=196.398,b=199.468,l=1337.024,r=1341.413;
  for(const x of [a+.119,b-.132]){
    B(x-.083,l,1.048,x+.087,r,1.211,timber);
    for(const y of [l+.105,1339.292,r-.121]){
      B(x-.124,y-.119,.097,x+.117,y+.129,.407,stone);
      B(x-.063,y-.065,.369,x+.066,y+.064,2.229,oak);
      B(x-.081,y-.081,2.217,x+.082,y+.081,2.278,timber);
    }
  }
  for(let j=0;j<26;j++){
    const y=l+(r-l)*j/26;
    B(a,y,1.184,b,y+.161,1.278,j%4===1?timber:oak);
    if(j>0) B(b-.156,y-.022,1.399,b-.119,y+.021,2.188,oak);
  }
  for(const y of [l+.103,r-.117]){
    for(let j=1;j<18;j++){
      const x=a+(b-a)*j/18;
      B(x-.026,y-.021,1.379,x+.024,y+.022,2.169,oak);
    }
    for(const z of [1.34,2.133])B(a,y-.058,z,b-.132,y+.049,z+.079,timber);
  }
  for(const z of [1.338,2.147])B(b-.181,l,z,b-.07,r,z+.08,timber);
  block(a,l,b,r);
  // Two runs, a walk-through gate aligned with the door, and the side return.
  const x=214.02;
  for(const [a,b] of [[1335.91,1341.692],[1344.55,1351.128]]){
    B(x-.181,a,.109,x+.181,b,.776,band);
    B(x-.234,a-.037,.772,x+.235,b+.037,.863,stone);
    block(x-.218,a,x+.219,b);
    for(const y of [a+.177,b-.178]){
      B(x-.242,y-.218,.123,x+.242,y+.218,1.362,stone);
      B(x-.267,y-.246,1.337,x+.267,y+.246,1.459,sill);
    }
    for(let y=a+.639;y<b-.312;y+=.152)B(x-.022,y-.014,.83,x+.018,y+.014,1.074,iron);
    B(x-.032,a+.242,1.041,x+.025,b-.241,1.103,iron);
  }
  for(const y of [1336.053,1350.974]){
    B(x-1.571,y-.123,.118,x-.061,y+.127,.663,band);
    B(x-1.604,y-.156,.642,x-.052,y+.159,.735,stone);
    block(x-1.597,y-.156,x-.051,y+.158);
  }
}
