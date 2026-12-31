// Huron street front. September 2023 colours and garden screen, with
// November 2016 as the leaf-off view. Small mouldings are interpretive.
import {B,rod,v,M,cream,stone,zinc,pipe,oak,paint,iron,lead,wall,panel} from './detail.js';
import {gardenMesh,fenceDepth,huronStoops} from './huron114-plan.js';
const mesh=new M(0x587267,.321), slate=new M(0x566572,.321),
  siding=new M(0x7991a1,.319), stripe=new M(0x5c7587,.319),
  maroon=new M(0x944237,.0218),snow=new M(0xe2ded2,.322),
  charcoal=new M(0x424548,.331), fir=new M(0x835939,.0218);
export function huronFinish(j){
  if(j<2)return [wall.red,j===0?paint.bottle:snow,'t'];
  if(j<5)return [siding,j===4?cream:slate,'t'];
  return [charcoal,cream,'t'];
}
export function huronGarden(){
  const y=-fenceDepth;
  for(const [a,b] of gardenMesh){
    const n=Math.ceil((b-a)/1.579);
    for(let i=0;i<=n;i++){
      const u=a+(b-a)*i/n;
      pipe(u,y,.106,1.039,.022,mesh,6);
      pipe(u,y,1.028,1.061,.026,zinc,6);
    }
    for(const z of [.239,.983])rod(v(a,y,z),v(b,y,z),.017,mesh,6);
    for(let i=a-.735;i<b;i+=.159){
      const l=Math.max(a,i),r=Math.min(b,i+.696);
      if(r-l<.012)continue;
      for(const s of [1,-1])rod(v(l,y,.606+s*((l-i)*1.052-.366)),v(r,y,.606+s*((r-i)*1.052-.366)),.004,mesh,3);
    }
  }
  for(const s of huronStoops){
    if(s.no==='114')continue;
    const a=s.x-s.half+.086,b=s.x+s.half-.086;
    for(let j=0;j<19;j++){
      const z=.234+.156*j;
      if(z<2.72){
        panel(a,s.x-.545,-.006,z,z+.012,s.no==='116'?stripe:iron);
        panel(s.x+.545,b,-.006,z,z+.012,s.no==='116'?stripe:iron);
      }else if(z>3.056)panel(a,b,-.006,z,z+.012,s.no==='116'?stripe:iron);
    }
  }
}
export function huronDeck(no){
  return huronStoops.find(s=>s.no===no)?.deck;
}
export function huronPorch(no,top){
  const {x,half:h,deck:z,count:n,landing:d,run}=huronStoops.find(s=>s.no===no);
  const tone=no==='114'?snow:no==='116'?maroon:fir;
  const last=d+(n-1)*run;
  for(let i=0;i<n;i++){
    const y=-d-i*run,t=z-i*(z-.147)/n;
    const end=i===0? .013:y+run;
    B(x-h,y,.094,x+h,end,t-.036,i||no!=='114'?tone:stone);
    B(x-h-.004,y,t-.038,x+h+.004,end,t,tone);
    const m=i?3:7;
    for(let j=1;j<m;j++){
      const u=y+(end-y)*j/m;
      B(x-h,u-.004,t-.003,x+h,u+.003,t+.002,no==='114'?stone:no==='116'?wall.brown:oak);
    }
  }
  for(const sign of [-1,1]){
    const u=x+sign*(h-.054);
    const high=z+.827,low=.147+(z-.147)/n+.827;
    for(const rise of [0,.678]){
      rod(v(u,-.054,high-rise),v(u,-d,high-rise),.024,tone,6);
      rod(v(u,-d,high-rise),v(u,-last,low-rise),.024,tone,6);
    }
    for(let i=0;i<6;i++){
      const y=-.081-(d-.081)*i/6;
      pipe(u,y,z-.022,high,.018,tone,6);
    }
    for(let i=0;i<n;i++){
      const a=-d-i*run,t=z-i*(z-.147)/n;
      B(u-.035,a-.007,t-.036,u+.036,a+.057,t+.855,tone);
      if(i)pipe(u,a+run*.5,t-.012,t+.895,.013,tone,5);
    }
    if(no==='114'){
      const y=-d+.075;
      for(const [a,b,r] of [[z,z+.681,.084],[z+.668,z+.74,.096],[z+.733,z+1.047,.064],
        [z+1.032,z+1.108,.084],[z+1.094,top-.272,.056],[top-.293,top-.244,.079],
        [top-.253,top-.141,.095],[top-.148,top+.017,.114]])pipe(u,y,a,b,r,snow,10);
      for(const j of [-1,1])rod(v(u,y,top-.337),v(u+j*.204,y,top+.027),.027,snow,6);
    }
  }
  if(no==='114'){
    B(x-h-.157,-d-.157,top+.011,x+h+.149,.041,top+.147,snow);
    B(x-h-.163,-d-.181,top+.135,x+h+.161,.052,top+.187,lead);
    for(let j=0;j<13;j++){
      const p=x-.972+j*.157;
      B(p,-d-.163,top-.049,p+.087,-d-.016,top+.017,cream);
    }
  }
}
