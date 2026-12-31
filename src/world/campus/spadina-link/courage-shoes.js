// The p.107 photo shows boots on stepped stands, with shorter shoes
// nearer the open aisle. The leather cuts and stitching are estimates.
// Local y increases from the front tip to the heel of each shoe.
import {v,tri,quad,rod,M,paint,ink,iron,brass,cream,wall} from './detail.js';
const oxhide=new M(0x5a3029,.0218), ochre=new M(0xc08948,.0218),
  suede=new M(0x954336,.0218),welt=new M(0x39261e,.0218), lining=new M(0x261c22,.0218);
const styles=[
 // vamp, trim, height, heel, shaft, length, yaw
 [ochre,oxhide,.331,.039,1,.989,.088],
 [paint.ink,cream,.139,.035,0,.944,-.153],
 [suede,brass,.261,.073,2,.899,-.104],
 [oxhide,ochre,.435,.055,1,1,.154],
 [wall.ox,cream,.188,.031,0,.987,.057],
 [paint.bottle,brass,.383,.069,2,.961,-.137],
 [oxhide,iron,.205,.048,2,1.03,.201],
 [suede,ochre,.407,.045,1,.958,-.074]
];
export function footwear(x,y,z,index,side){
  const [leather,trim,height,heel,cut,length,angle]=styles[index%styles.length];
  const a=angle+side*.018,c=Math.cos(a),s=Math.sin(a);
  const at=(u,d,h)=>v(x+c*u-s*(d-.172),y+.182+s*u+c*(d-.172)*length,z+h);
  const ring=make=>Array.from({length:10},(_,j)=>make(Math.cos(j*Math.PI/5),Math.sin(j*Math.PI/5)));
  const band=(r,b,m)=>{
    for(let j=0;j<10;j++){const k=(j+1)%10;quad(r[j],r[k],b[k],b[j],m)}
  };
  // Cross sections of the forefoot. Raise the sole through the arch.
  const form=[
    [.018,.018,.012,.046],[.028,.042,.005,.063],[.069,.054,0,.079],
    [.127,.052,0,.091],[.181,.041,heel*.29,heel+.091],
    [.222,.039,heel-.004,heel+.117],[.269,.045,heel-.006,heel+.118],
    [.306,.038,heel-.004,heel+.088],[.317,.019,heel,heel+.059]
  ];
  let end;
  for(const [d,w,b,t]of form){
    const r=ring((u,k)=>at(w*u,d,b+(t-b)*(k<-.57?0:(k+.57)/1.57)));
    if(end)for(let j=0;j<10;j++){
      const k=(j+1)%10;
      quad(end[j],r[j],r[k],end[k],j>=6&&j<=8?welt:leather);
    }
    else for(let j=0;j<10;j++)tri(at(0,d,(b+t)*.5),r[j],r[(j+1)%10],leather);
    end=r;
  }
  for(let j=0;j<10;j++)tri(at(0,.317,heel+.024),end[(j+1)%10],end[j],leather);
  const foot=ring((u,k)=>at(.035*u,.274+.036*k,0));
  const block=ring((u,k)=>at(.041*u,.266+.046*k,heel));
  band(foot,block,welt);
  for(let j=0;j<10;j++)tri(at(0,.274,0),foot[(j+1)%10],foot[j],ink);
  if(cut===0){
    for(let j=0;j<4;j++){
      const d=.102+j*.026,h=.089+j*.0092;
      rod(at(-.037,d,h-.024),at(0,d+.01,h),.004,trim,5);
      rod(at(0,d+.01,h),at(.037,d,h-.024),.004,trim,5);
    }
  }
  const contour=(w,d,h,bias=0)=>ring((u,k)=>at(w*u,.257+k*d,h+bias*u*u));
  const scallop=cut===1?.027:cut===2?-.012:0;
  const radius=cut===1?.061:cut===2?.055:.046;
  const ankle=contour(.046,.059,heel+.053),throat=contour(.047,.063,heel+.082);
  const seam=contour(radius,.061,height-.014,scallop);
  const top=contour(radius+.003,.063,height,scallop);
  const inner=contour(radius-.005,.056,height,scallop);
  const base=contour(.039,.046,Math.max(height-.087,heel+.067));
  band(ankle,throat,leather);band(throat,seam,leather);band(seam,top,cut===2?welt:trim);
  band(top,inner,trim);band(inner,base,lining);
  for(let j=0;j<10;j++)tri(at(0,.257,Math.max(height-.087,heel+.067)),base[j],base[(j+1)%10],lining);
  if(cut===1){
    for(const s of [-1,1]){
      rod(at(s*.036,.207,height-.062),at(0,.194,height-.11),.004,trim,5);
      rod(at(s*.033,.214,height-.103),at(0,.193,height-.151),.004,trim,5);
    }
  }else if(cut===2){
    band(contour(.049,.065,heel+.081),contour(.051,.066,heel+.101),welt);
    rod(at(.008,.191,heel+.091),at(.036,.207,heel+.093),.008,brass,6);
  }
}
