// West corners of Cumberland as seen from Bay. Negative keys are OSM
// footprints. Maxus combines two-level units behind tall glass grids.
import {maxus} from './maxus.js';
import {typeLine} from '../bloor-annex/shop-type.js';
import {B,M,pair,v,rod,shade,glowing,casework,panel,iron,stone,glazing,oak,lead,bronze,perimeter,crown,ribbon,vitrine,condenser,cream} from '../bloor-mink/fittings.js';
import {block} from '../../../../engine/geometry/context.js';
const sand=new M(0xb99e80,.0212),red=new M(0x90493b,.0215),light=new M(0xcac3b2,.0212);
const canopy=new M(0x303d51,.39),aluminium=new M(0xa9a8a4,.386);
export function bayCorner(id,h,p){
  const max=id===-59036008,minto=id===-59036007,porch=id===-1000384152,office=id===-71187354;
  if(!max&&!minto&&!porch&&!office)return false;
  const l=porch?1306.78:max?1283.34:minto?1286.39:1253.97;
  const b=porch?701.87:max?736.68:minto?760.94:702.81;
  block(l,b,office?1306.37:porch?1313.98:minto?1313.55:1314.47,office?722:porch?719.47:minto?814.22:759.75);
  if(max)block(1277.31,736.61,1283.42,748.11);
  if(max){maxus(p,h);return true;}
  if(office||porch){bay1240(p,h,porch);return true;}
  perimeter(p,(w,i)=>{
    const [x,y]=p[i],[xx,yy]=p[(i+1)%p.length];
    const east=yy-y>w*.74,north=x-xx>w*.71;
    const base=4.337;
    const stonework=stone;
    if(w<2.538){
      B(0,.004,.153,w,.19,h,stonework);return;
    }
    const n=Math.max(1,Math.round(w/3.373)),shop=east||north;
    if(shop){
      vitrine(0,w,base,n,Math.floor(n/2),iron,Math.min(3.017,w*.427),stonework);
      for(let j=0;j<n;j++){
        if(j===Math.floor(n/2))continue;
        const a=(j+.5)*w/n;
        B(a-.841,.547,.192,a+.834,1.061,.527,oak);
        for(const s of pair)B(a+.569*s-.097,.681,.53,a+.569*s+.084,.946,1.65,s>0?cream:bronze);
      }
    }else B(0,0,.125,w,.219,base,stonework);
    if(minto){
      ribbon(w,base,19.113,4,n,2,stone,iron,.962,.825,.307);
      ribbon(w,19.113,h,12,n,2,red,iron,1.047,.957,.26);
      B(0,-.183,19.026,w,.282,19.314,light);
      for(let j=0;j<n;j+=3)B(j*w/n,-.079,19.312,j*w/n+.403,.172,h,red);
    }
  });
  crown(p,h,lead);
  if(!porch)condenser(l+6,b+6,h);
  return true;
}
// 1240 Bay. The low corner extension has a separate footprint and roof.
// Each end of the rolled fascia mitres against the adjoining face.
const biscuit=new M(0xb69777,.0214),shadow=new M(0x685342,.39),brick=new M(0x7c4931,.0215);
const valance=new M(0x995544,.35),navy=new M(0x1e304d,.37);
function awning(w,i){
  const corner=i===2, h=corner?5.375:4.332;
  const l=[0,0,-.417,-.236][i],r=w+[0,.431,.273,0][i];
  B(l,-.856,3.092,r,.319,h,canopy);
  B(l,-1.091,3.081,r,.127,3.157,cream);
  B(l,-1.158,3.125,r,-.746,h-.382,navy);
  rod(v(l,-.779,h-.391),v(r,-.779,h-.391),.391,canopy,18);
  for(let x=l+.398;x<r-.24;x+=1.23){
    B(x-.049,-.791,3.057,x+.064,-.644,3.087,glowing);
    B(x,-1.164,3.161,x+.019,-1.143,h-.393,canopy);
  }
  if(corner){
    B(.711,-1.196,3.164,w-.71,-1.14,4.839,canopy);
    for(const x of [.689,w-.717])B(x,-1.217,3.15,x+.036,-1.163,4.867,navy);
    typeLine('1240',w/2,-1.211,3.739,1.941,.412,glowing,1,.031);
    typeLine('BAY ST.',w/2,-1.211,3.354,1.955,.262,cream,1,.027);
    B(.327,.053,.174,w-.313,.267,3.119,brick);
    for(let k=0;k<35;k++){
      const z=.219+k*.081;
      panel(.337,w-.319,.039,z,z+.007,sand);
      for(let x=.421+(k%2)*.127;x<w-.351;x+=.254)panel(x,x+.007,.036,z+.007,z+.081,sand);
    }
    for(const u of [.251,w-.247])for(const z of [.244,1.176,2.133,3.041])B(u-.131,-.141,z,u+.129,-.098,z+.012,sand);
    B(.397,.006,.168,w-.401,.125,.309,shadow);
    for(const x of [0,w-.371])B(x,-.134,.167,x+.374,.372,3.122,light);
  }
}
function showroom(a,b,k){
  const n=Math.max(2,Math.round((b-a)/1.832)),entry=k%2?n-1:0;
  vitrine(a,b,3.157,n,entry,bronze,3.372,k%2?light:sand,.179,.275);
  B(a,-.038,.179,a+.239,.508,3.132,biscuit);
  B(b-.176,-.039,.178,b,.501,3.134,biscuit);
  for(let j=0;j<n;j++){
    if(j===entry)continue;
    const w=(b-a)/n,x=a+(j+.5)*w;
    if(j%2===0)casework(x,1.126,w*.71,k%3?'jewel':'food');
    else{
      B(x-.51,.818,.199,x+.51,1.397,.714,oak);
      for(let q=0;q<3;q++){
        const dx=x+(q-1)*.298;
        B(dx-.119,.919,.715,dx+.118,1.248,.973+q*.151,[lead,cream,bronze][q]);
        B(dx-.063,.903,.789,dx+.074,.921,.861,light);
      }
    }
    panel(x-w*.329,x+w*.329,2.842,1.245,2.511,k%2?shadow:brick);
    for(let u=0;u<5;u++)panel(x-w*.22,x+w*.22-u*.032,2.817,2.271-u*.099,2.285-u*.099,cream);
  }
}
function bay1240(p,h,porch){
  const base=4.634;
  perimeter(p,(w,i)=>{
    if(porch){
      if(i===4)return;
      if(!i){B(0,0,.17,w,.198,h,biscuit);return;}
      B(0,.013,3.112,w,.221,h,shadow);
      awning(w,i);
      if(i===1){
        showroom(0,6.22,1);showroom(6.22,11.393,2);showroom(11.393,w,3);
        shade(11.695,w-.335,2.475,.607,.912,valance);
        B(16.131,.182,.321,16.425,.35,2.657,navy);
        for(let k=0;k<3;k++){
          const a=11.799+k*1.353;
          B(a,.211,1.336,a+1.164,.252,1.974,k===1?cream:navy);
          for(let t=0;t<6;t++)panel(a+.101,a+1.024-t*.034,.201,1.843-t*.072,1.852-t*.072,k===1?navy:cream);
        }
        for(const x of [11.695,w-.369])B(x,-.938,2.364,x+.041,.041,2.911,red);
      }
      if(i===3)showroom(0,w,5);
      return;
    }
    if(i===7||i===1){
      const shops=i===7?6:1;
      for(let k=0;k<shops;k++){
        const a=w*k/shops,b=w*(k+1)/shops;
        showroom(a,b,k+1);
        B(a,-.08,3.149,b,.349,base,biscuit);
        B(a,-.15,3.284,b,.13,4.189,k?shadow:navy);
        B(a,-.242,4.078,b,.302,4.237,bronze);
        if(!k)awning(b-a,3);
      }
    }else if(i!==6)B(0,0,.139,w,.223,base,sand);
    if(w<2.61){B(0,.001,base,w,.22,h,sand);return;}
    const bays=Math.round(w/2.681),dz=(h-base)/7;
    for(let j=0;j<bays;j++){
      const a=w*j/bays,b=w*(j+1)/bays,x=(a+b)/2,l=x-.671,r=x+.671;
      B(a,.004,base,l,.721,h,sand);B(r,.004,base,b,.721,h,sand);
      B(a,-.186,base,l-.181,.157,h,biscuit);B(r+.181,-.186,base,b,.157,h,biscuit);
      for(const u of [a+.078,l-.297,r+.229,b-.118])B(u,-.208,base,u+.029,-.176,h,shadow);
      for(let k=0;k<7;k++){
        const z=base+k*dz;
        panel(a,b,-.194,z,z+.019,shadow);
        B(l,.095,z,r,.725,z+.937,aluminium);
        B(l,.021,z+.86,r,.371,z+.984,bronze);
        B(l,.137,z+dz-.247,r,.67,z+dz,lead);
        panel(l,r,.891,z+.941,z+dz-.227,(k+j)%3?shadow:light);
        panel(l,r,.216,z+.969,z+dz-.204,glazing(-7));
        for(const u of [l,r-.054])B(u,.113,z+.961,u+.055,.318,z+dz-.192,iron);
        if((k+j)%3===0)for(let t=0;t<8;t++) panel(l,r,.392,z+dz-.308-t*.076,z+dz-.269-t*.076,cream);
      }
    }
  });
  crown(p,h,lead);
  if(!porch)condenser(1259.97,708.81,h);
}
