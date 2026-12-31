import {kensingtonPlace} from "./kensington-place.js";
import {terraces} from "./wales-terrace-plan.js";
// City Massing 2025 140595, 140607. Kensington Market HCD, entries
// for 1 and 3 Wales. Preserve the compound lots and the setback on the
// Augusta side. Roof ridges and the alley are visible on the city ortho.
// Sash heights, porch carving, service openings and furnishings inferred.
import { group } from '../../../engine/geometry/context.js';
import { east, north } from '../../../simulation/spadina-origin.js';
import { walesEnds } from './wales-plan.js';
import { roundel, v, B, quad, section, panel, letters, roofPanel, iron, tin, cream, slate, zinc, glass, daylight, pole, rod, oak } from './kit.js';
import { chamber, springDoor, paint, scupper, brass, utility } from './joinery.js';
import { bay, light, display, soot, warm, green, clay, white, stucco, night } from './market-row-detail.js';
const ruby=paint(0xa74439,.219), shingle=paint(0x504d49,.127);
const point=(x,y,z)=>v(x-east,y-north,z);
function walesCourt(){
  // Driveway onto the west service lane 14673112, alongside 160.
  const ground=(a,b,l,r,z,m)=>roofPanel(a-east,b-east,l-north,r-north,z,m);
  ground(-153.92,-121.271,-883.395,-850.718,.108,paint(0x927961,.0213));
  ground(-133.991,-121.303,-854.116,-849.228,.129,paint(0x697039,.0218));
  ground(-101.932,-67.902,-874.976,-864.533,.134,stucco);
  ground(-121.961,-121.257,-880.372,-873.973,.119,stucco);
  const back=-153.911, front=-122.209;
  const edge=(x,d)=>point(x,-882.0054+(x+111.9474)*.016956+d,.135);
  quad(edge(back,-.822),edge(front,-1.39),edge(front,1.428),edge(back,1.429),paint(0x716863,.0213));
  for(const x of [-143.211,-132.029,-126.931]){
    const y=-882.0054+(x+111.9474)*.016956;
    B(x-east-.208,y-north-.195,.131,x-east+.24,y-north+.167,.144,iron);
    for(let i=0;i<5;i++) B(x-east-.179+i*.08,y-north-.176,.144,x-east-.141+i*.08,y-north+.145,.156,tin);
  }
  // Short board fence and narrow gate along the back of the pair.
  section(point(-142.786,-880.309),point(-125.569,-880.063),w=>{
    for(const z of [.459,1.617])B(.002,-.015,z,w,.062,z+.09,oak);
    for(let i=0;i<=7;i++)B(w*i/7-.064,-.047,.099,w*i/7+.061,.109,1.826,soot);
    for(let k=0;k<107;k++){
      if(k>=73&&k<79)continue;
      const x=w*k/107;
      B(x,-.074,.164,x+.151,-.01,1.762+(k%3-1)*.007,k%4?oak:warm);
    }
  });
  section(point(-121.458,-878.319),point(-121.401,-868.654),w=>{
    for(const z of [.306,1.229])B(.006,.004,z,w,.067,z+.058,iron);
    for(let j=0;j<=40;j++)pole(w*j/40,.022,.112,1.384,j%8?.018:.045,iron,6);
  });
}
function entry(x,no,m){
  const l=x-.684,r=x+.684;
  panel(l,r,0,0,.799,clay);panel(l,r,0,3.363,3.921,clay);
  chamber(l,r,.799,3.363,0,1.994,oak,cream,stucco,cream);
  B(l,.253,.8,r,.346,1.68,m);
  panel(l,r,.297,1.673,3.363,glass);
  for(const u of [l,r-.105])B(u,.215,.8,u+.105,.34,3.37,m);
  for(const z of [1.671,2.893,3.266])B(l,.208,z,r,.387,z+.107,m);
  for(const u of [l+.129,x+.035])B(u,.216,.961,u+.518,.26,1.542,m);
  letters(no,x,.223,3.122,.414,.154,cream);
  pole(r-.127,.141,1.622,1.863,.028,brass,6);
  B(l+.073,1.668,.803,r-.093,1.801,2.952,oak);
  panel(l+.188,r-.192,1.658,1.552,2.798,stucco);
  B(l+.281,1.237,3.295,r-.244,1.691,3.372,daylight);
  roofPanel(x-.688,x+.698,-4.736,-2.292,.141,stucco);
  for(let i=0;i<4;i++){
    const d=-2.653+i*.312;
    B(x-.759,d,.132,x+.747,d+.312,.31+i*.163,stucco);
    B(x-.784,d-.024,.271+i*.163,x+.771,d+.313,.315+i*.163,cream);
  }
  for(const s of [-1,1]){
    const a=x+s*.693;
    for(const [d,z] of [[-2.552,.321],[-1.493,.799]])pole(a,d,z-.008,z+.794,.025,iron,7);
    rod(v(a,-2.588,1.094),v(a,-1.438,1.618),.035,iron,6);
  }
}
function gabledPair(w,h,first=1){
  const mid=w/2, left=Math.min(3.939,mid-1.894),right=w-left;
  panel(left,mid-1.516,0,0,3.921,clay);panel(mid-.148,mid+.148,0,0,3.921,clay);
  panel(mid+1.516,right,0,0,3.921,clay);
  entry(mid-.832,String(first),first===5?rose:green);entry(mid+.832,String(first+2),first===9?green:soot);
  for(const s of [-1,1]){
    const x=mid+s*.919;
    light(x-.919,x+.919,3.921,h,4.311,h-.381,clay,cream,s<0?'shade':'warm',.132);
  }
  // Narrow returns between the upper windows and the bay shoulders.
  panel(left,mid-1.838,0,3.921,h,clay);
  panel(mid+1.838,right,0,3.921,h,clay);
  B(left,-1.432,.097,right,.012,.796,clay);
  B(left-.12,-1.479,.679,right+.121,.017,.804,cream);
  B(left-.061,-1.804,3.416,right+.058,.103,3.651,stucco);
  quad(v(left-.142,-1.974,3.576),v(right+.142,-1.974,3.576),v(right+.142,.084,4.078),v(left-.142,.084,4.078),shingle);
  for(const x of [left+.159,mid,right-.162]){
    B(x-.139,-1.423,.762,x+.139,-1.177,1.446,cream);
    pole(x,-1.309,1.432,3.184,.088,cream,8);
    for(const z of [1.471,1.624,3.12,3.297])B(x-.122,-1.437,z,x+.121,-1.183,z+.117,white);
    for(const s of [-1,1])rod(v(x,-1.312,2.97),v(x+s*.422,-1.31,3.448),.043,cream,7);
  }
  for(let j=0;j<26;j++){
    const x=left+.076+j*(right-left-.152)/25;
    pole(x,-1.633,3.272,3.455,.025,cream,6);
  }
  for(const a of [0,right]){
    const b=a+left, c=a+left/2, z=h+2.224;

    for(const [l,r,d,t,k] of [
      [a,a+.552,0,-.722,1],
      [a+.552,b-.552,-.722,-.722,2],
      [b-.552,b,-.722,0,1]
    ]){
      section(v(l,d),v(r,t),u=>{
        light(0,u,.696,3.863,1.046,3.139,clay,cream,a?'warm':'tall',.157,k,k===1?.177:.124);
        light(0,u,3.863,h,4.277,h-.595,clay,cream,a?'shade':'warm',.161,k,k===1?.183:.127);
        for(const v of [.683,3.797,h-.142])B(0,-.099,v,u,.062,v+.126,stucco);
      });
    }
    // Insulated spandrel below the projecting bay. Carry the splayed
    // faces down to grade instead of filling the clipped corners.
    for(const [l,r,d,t] of [[a,a+.552,0,-.722],[a+.552,b-.552,-.722,-.722],[b-.552,b,-.722,0]])
      quad(v(l,d,0),v(r,t,0),v(r,t,.697),v(l,d,.697),clay);
    B(a-.049,-.831,h-.079,b+.067,.016,h+.058,cream);
    const p=v(a-.074,-.818,h),q=v(c,-.818,z),r=v(b+.062,-.818,h);
    quad(p,r,q,q,clay);
    quad(p,q,v(c,4.266,z),v(a-.074,4.266,h),shingle);
    quad(q,r,v(b+.062,4.266,h),v(c,4.266,z),shingle);
    quad(v(a-.074,4.266,h),v(c,4.266,z),v(b+.062,4.266,h),v(b+.062,4.266,h),clay);
    for(const u of [p,r])rod(u,q,.087,cream,6);
    for(let k=-4;k<=4;k++){
      const x=c+k*.271;
      pole(x,-.884,z-.259-Math.abs(k)*.303,z-.067-Math.abs(k)*.304,.031,cream,6);
    }
    panel(c-.185,c+.185,-.837,h+.371,h+.835,iron);
    for(let j=0;j<5;j++)B(c-.206,-.887,h+.382+j*.09,c+.208,-.833,h+.426+j*.09,stucco);
  }
}
function augustaShop(i,w,h){
  if(i===1||i===26){
    const no=i===1?'171':'173',frame=i===1?iron:green;
    panel(0,.171,0,0,3.177,clay);panel(w-.161,w,0,0,3.177,clay);
    chamber(.171,w-.161,.136,3.174,0,2.379,slate,cream,stucco,cream);
    springDoor(.17,w-.161,.419,.144,2.793,frame,no);
    panel(.171,w-.161,.414,2.788,3.179,glass);
    B(.176,2.126,.144,w-.17,2.263,2.817,oak);
    panel(.267,w-.278,2.117,.991,2.645,night);
    B(.302,.772,3.057,w-.312,1.46,3.166,daylight);
    B(.044,-.114,3.079,w-.045,.156,3.467,frame);
    light(0,w,3.463,h,4.068,5.952,clay,cream,i===1?'shade':'warm',.109);
    return;
  }
  if(i===28){
    const c=w/2;
    display(0,c,3.094,.552,green,clay,1,2.517,2.773,stucco);
    display(c,w,3.094,.498,iron,clay,2,2.589,2.587,cream);
    B(.012,-.163,3.038,w-.013,.186,3.603,soot);
    B(-.062,-.348,3.563,w+.049,.108,3.703,cream);
    for(const x of [.188,c-.214])B(x,.729,.55,x+.064,2.618,2.529,oak);
    for(const z of [.713,1.351,2.074]){
      B(.18,.716,z,c-.142,1.233,z+.095,oak);
      B(.201,.742,z-.018,c-.17,.793,z,daylight);
      for(let j=0;j<5;j++){
        if((j===2&&z>2)||(j===0&&z<1))continue;
        const x=.391+j*.294,top=z+.281+j*.041;
        rod(v(x,.983,z+.094),v(x,.983,top),.073,j%2?stucco:warm,8,.114);
        rod(v(x,.983,top-.012),v(x,.983,top+.124),.118,j%2?stucco:warm,8,.043);
      }
    }
    B(c+.268,1.189,.497,w-.229,2.272,.917,oak);
    B(c+.237,1.161,.912,w-.196,2.301,.973,cream);
    for(const [x,z]of [[w-.614,1.224],[w-1.169,1.467]]){
      pole(x,1.677,.969,1.004,.201,slate,9);
      pole(x,1.677,1.001,z,.031,brass,6);
      rod(v(x,1.677,z),v(x,1.677,z+.343),.242,daylight,11,.11);
    }
    B(c+.232,.798,2.959,w-.196,1.172,3.098,daylight);
    light(0,c,3.598,h,4.074,5.849,clay,cream,'office',.164,2,.137);
    light(c,w,3.598,h,4.074,5.849,clay,cream,'warm',.164,2,.137);
    return;
  }
  if([13,17,20].includes(i)){
    light(0,w,0,3.493,1.409,2.855,warm,iron,'shade',0,2,.286);
    light(0,w,3.493,h,4.334,5.941,warm,cream,'office',0,3,.211);
  }else panel(0,w,0,0,h,clay);
}
function gableRoof(h,top){
  const y=-873.901,t=-864.927;
  const left=-101.027,right=-91.694,c=-96.383;
  const p=point(left,y,h),a=point(left,t,h),q=point(c,y,top),b=point(c,t,top),r=point(right,y,h),d=point(right,t,h);
  quad(p,q,b,a,ruby);quad(q,r,d,b,ruby);quad(p,r,q,q,clay);quad(a,b,d,d,clay);
  rod(q,b,.096,ruby,8);
  for(const [u,v]of [[p,a],[r,d]])rod(u,v,.072,tin,7);
  for(let i=0;i<21;i++){
    const k=y+.119+.432*i;
    for(const x of [left,right])rod(point(x,k,h+.012),point(c,k,top+.012),.023,ruby,5);
  }
}
export function walesEnd(cap,stack,exhaust){
  group('奥古斯塔后巷 · Wales / service lane 14673112');
  walesCourt();
  northTerraces(cap,stack,exhaust);
  kensingtonPlace(cap);
  for(const [id,top,name,outline]of walesEnds){
    const home=id===140595,h=home?top-2.224:top-1.683;
    group('威尔士街口 · '+name+' / '+id);
    const ring=outline.map(([x,y])=>[x-east,y-north]);
    cap(ring,h,shingle);
    for(let i=0;i<ring.length;i++){
      section(v(...ring[i]),v(...ring[(i+1)%ring.length]),w=>{
        if(!home)return augustaShop(i,w,h);
        if(i===19)return gabledPair(w,h);
        if([1,6,9,13,16,17].includes(i)){
          const count=i===9?3:1;
          for(let j=0;j<count;j++){
            const l=w*j/count,r=w*(j+1)/count;
            light(l,r,0,3.686,1.172,3.079,clay,cream,i===13?'tall':'shade',.122,1,.296);
            light(l,r,3.686,h,4.228,5.793,clay,cream,j?'warm':'office',.141,1,.282);
          }
        }else panel(0,w,0,0,h,clay);
        if(i===10||i===16||i===2)scupper(.234,-.097,h,zinc);
      });
    }
    if(home){
      stack(-127.822-east,-864.219-north,h,1.611);
      stack(-124.596-east,-872.462-north,h,1.23);
      for(const y of [-865.517,-869.047])B(-131.838-east,y-north,h,-122.826-east,y+.092-north,h+.113,slate);
    }else{
      gableRoof(h,top);
      stack(-89.131-east,-869.273-north,h,1.019);
      exhaust(-84.067-east,-869.357-north,h,.528);
      for(const x of [-82.01,-80.312])B(x-east,-870.116-north,h,x+1.156-east,-869.201-north,h+.281,zinc);
    }
  }
}

// Street end beyond the barrier, in the same frame as 171–173. The HCD
// inventory shows the red bays, 183's blue balcony and the two different
// front porches along Wales (vol. 2 pp. 18–22, 200–201). Rear doors,
// shop contents and trim dimensions are estimated.
const blue=paint(0x267e99,.219),rose=paint(0xb65e42,.217);
// The HCD plates show a hipped attic at 197 and three projecting gables
// at 175–179. Leave an opening behind every attic sash and a reveal
// between the projection, eave and roof slopes.
const plum=paint(0x57262f,.215),patch=paint(0x733c32,.217);
const roof=paint(0x44464b,.154),line=paint(0x565358,.194);
function terracePeak(a,b,h,top,m,frame,projection=.162,span=4.149){
  const mid=(a+b)/2,hRise=top-h,front=-projection;
  const hip=m===patch,apex=hip?front+1.039:front;
  const p=v(a,front,h),r=v(b,front,h),q=v(mid,apex,top);
  const back=v(mid,span,top),left=v(a,span,h),right=v(b,span,h);
  const ridge=hip?hRise*.48:hRise*.659;
  const lo=mid-(mid-a)*(1-ridge/hRise),hi=mid+(b-mid)*(1-ridge/hRise);
  const wing=hip?front+(apex-front)*.48:front;
  const s=v(lo,front,h+ridge),t=v(hi,front,h+ridge);
  quad(p,v(lo,front,h),s,s,m);quad(v(hi,front,h),r,t,t,m);
  if(hip) {
    quad(p,s,v(lo,wing,h+ridge),p,m);
    quad(t,r,v(hi,wing,h+ridge),t,m);
    quad(s,t,v(hi,wing,h+ridge),v(lo,wing,h+ridge),cream);
    quad(v(lo,wing,h+ridge),v(hi,wing,h+ridge),q,q,roof);
  }else quad(s,t,q,q,m);
  section(v(lo,front),v(hi,front),w=>light(0,w,h,h+ridge,h+.096,h+ridge-.197,m,frame,'shade',0,w>1.25?2:1,.115));
  quad(p,q,back,left,roof);quad(q,r,right,back,roof);
  quad(left,back,right,right,m);
  for(const k of [p,r]){
    rod(k,q,.078,frame,6);
    rod(k.add(v(0,-.017,-.091)),q.add(v(0,-.017,-.091)),.038,m,6);
    // Thin, slightly raised courses over the two roof planes.
    for(let j=1;j<12;j++){
      const f=j/12;
      const a=k.add(q.sub(k).scale(f)),b=a.add(v(0,span-a.y,.001));
      const dip=v((k.x-mid)*.022,(front-apex)*.022,-hRise*.022);
      const lift=v(0,0,.011);
      const corners=[a.add(lift),a.add(dip).add(lift),b.add(dip).add(lift),b.add(lift)];
      if(k.x<mid)corners.reverse();
      quad(...corners,j%2?line:shingle);
    }
  }
  rod(q,back,.061,zinc,7);
  B(a,-projection-.128,h-.104,b,.062,h+.016,frame);
}
function balcony(l,r,z,frame,insets=false){
  B(l,-.986,z-.164,r,.055,z,frame);
  B(l,-.973,z+.824,r,-.899,z+.911,frame);
  for(let x=l+.074;x<r-.035;x+=.149)B(x,-.962,z,x+.041,-.91,z+.834,frame);
  for(const x of [l+.02,r-.047]){
    B(x,-.917,z+.824,x+.042,.037,z+.904,frame);
    rod(v(x,-.911,z-.124),v(x,.014,z-.693),.049,frame,6);
    for(let j=1;j<7;j++)B(x,-j*.142,z,x+.036,-j*.142+.039,z+.837,frame);
  }
  if(insets)for(let i=0;i<3;i++){
    const x=l+(r-l)*(i+.5)/3,d=(r-l)*.117;
    B(x-d,-.977,z+.111,x+d,-.956,z+.749,stucco);
    B(x-d+.045,-.983,z+.149,x+d-.045,-.968,z+.698,cream);
  }
}
// The entrance door, treads and railings are model geometry outside
// the northern walk barrier. Do not add guide or collision entrances.
function raisedEntry(l,r,x,no,frame,m,g,h){
  const a=x-.609,b=x+.609;
  const paired=no===195||no===197,canopy=no!==193&&no!==175;
  const rise=paired?.154:no===191?.131:.146,n=paired?6:no===193?5:4;
  const z=.143+n*rise,t=z+(paired?2.309:2.387);
  panel(l,a,0,0,g,m);panel(b,r,0,0,g,m);panel(a,b,0,0,z,m);panel(a,b,0,t,g,m);
  chamber(a,b,z,t,0,1.86,oak,cream,m,stucco);
  springDoor(a,b,.251,z,t,frame,String(no));
  B(a+.071,.307,z,b-.071,.393,z+1.067,frame);
  B(a+.027,1.561,z,b-.021,1.702,t-.037,oak);
  B(a+.207,.732,t-.065,b-.209,1.314,t+.018,daylight);
  const s=.841,d=.303,end=-s-(n-1)*d;
  const L=no===195?5.8:a-.116,R=no===197?5.8:b+.116;
  B(L,-s,.114,R,.035,z,stucco);
  for(let i=1;i<n;i++){
    const y=-s-i*d,v=z-i*rise;
    B(L+(no===195?0:.004),y,.102,R-(no===197?0:.011),y+d,v-.034,stucco);
    B(L-(no===195?0:.007),y-.022,v-.043,R+(no===197?0:.003),y+d,v,cream);
  }
  for(const p of no===195?[b+.087]:[a-.088,no===197?5.8:b+.087]){
    const bottom=.144+rise,lip=z+.852,foot=bottom+.852;
    rod(v(p,-s+.074,lip),v(p,end+.061,foot),.028,iron,6);
    rod(v(p,-s+.074,lip),v(p,.026,lip),.028,iron,6);
    pole(p,-s+.074,z-.021,lip,.032,iron,6);
    pole(p,end+.061,bottom-.021,foot,.032,iron,6);
    for(let k=1;k<n-1;k++)pole(p,end+.061+d*k,bottom+k*rise-.018,foot+k*rise,.017,iron,6);
  }
  if(canopy&&no!==195){
    const L=a-.174,R=no===197?7.44:b+.16;
    B(L,-1.011,t+.054,R,.061,t+.156,paired?cream:frame);
    quad(v(L,-1.087,t+.123),v(R,-1.087,t+.123),v(R,.037,t+.328),v(L,.037,t+.328),shingle);
    for(const p of paired?[L+.083,5.8,R-.085]:[L+.083,R-.085]){
      if(paired)B(p-.041,-.84,z-.034,p+.047,-.735,t+.076,cream);
      else rod(v(p,-.892,t+.101),v(p,.015,t-.267),.042,frame,6);
    }
  }
  light(l,r,g,h,g+.408,h-.722,m,frame,no===193?'tall':'shade',no===175?.371:0,1,.191);
  B(l,-.143,h-.157,r,.021,h+.022,frame);
}
function redBay(l,r,h,no){
  const m=no===191?rose:no===179?patch:clay;
  const f=no===191?plum:no===179?green:cream;
  const p=no===179?.627:no===177?.515:.598;
  const g=3.77;
  bay(l,r,.107,g,m,f,p,no===175);
  bay(l,r,g-.007,h,m,f,p);
  const apron=(r-l)*.224;
  for(let i=0;i<7;i++){
    const x=l+apron+(r-l-2*apron)*(i+.5)/7;
    B(x-.029,-p-.124,h-.314,x+.029,-p+.031,h-.122,f);
  }
  for(const x of [l+apron,r-apron])
    rod(v(x,-p-.022,h-.581),v(x,-p-.212,h-.073),.055,cream,6);
  terracePeak(l+.019,r-.026,h,h+(no===191?2.154:2.26),no===191?rose:clay,no===177?oak:cream,p+.098,4.538);
}
function oriel(l,r,h){
  light(l,r,0,.886,.291,.763,patch,cream,'shade',0,2,.205);
  light(l,r,.886,3.882,1.319,2.803,patch,cream,'tall',.589,2,.21);
  bay(l,r,3.875,h-.071,cream,white,.587);
  B(l+.083,-.677,h-.115,r-.084,.034,h+.041,white);
  for(const x of [l+.417,r-.417])rod(v(x,-.503,3.955),v(x,.027,3.557),.062,cream,5);
}
function shopHouse(l,r,no,m,f,h,peak){
  const mid=(l+r)/2,g=3.424;
  const end=r-.162,x=end-(no===187?1.33:1.522);
  const blind=no===187,blueHouse=no===183;
  display(l,x,3.072,blueHouse?1.029:.497,f,m,blind?1:3,blueHouse?1.792:2.519,2.332);
  panel(end,r,0,0,3.12,m);
  chamber(x,end,.098,3.112,.004,2.051,slate,cream,m,stucco);
  springDoor(x,end,.367,.14,2.781,f,String(no),no===185);
  panel(x,end,.377,2.781,3.091,glass);
  B(l,-.152,3.063,r,.096,g,f);
  const wide=no===189;
  if(blind){
    for(let i=0;i<31;i++){
      const q=l+.123+(x-l-.25)*i/31;
      B(q,.208+(i%2)*.015,.727,q+(x-l)/30,.234+(i%2)*.015,2.893,i%4?cream:stucco);
    }
    B(l+.14,.61,.518,x-.16,1.315,.78,oak);
    for(const y of [.038,.105,.178])B(l+.211,-.084,.215+y,l+.614,-.032,.238+y,iron);
  }else if(blueHouse){
    B(l+.172,1.431,1.049,x-.167,1.986,1.235,oak);
    for(let j=0;j<6;j++){
      const p=l+.468+j*.544;
      pole(p,1.712,1.228,1.393,.108,cream,8);
      pole(p,1.712,1.393,1.646,.152,j%2?green:warm,9);
    }
    for(const [u,z,c]of [[l+.418,.638,rose],[l+.866,.463,warm],[x-.431,.745,green]])
      roundel(u,-.021,z,.133,c,12);
  }else{
    B(l+.337,.653,.475,x-.312,1.414,1.071,oak);
    for(let u=l+.498;u<x-.428;u+=.48){
      pole(u,.972,1.061,1.345,.111,wide?green:clay,7);
      pole(u,.972,1.346,1.38,.114,cream,7);
    }
    B(l+.368,2.161,.578,x-.274,2.328,2.723,oak);
    for(let j=0;j<(wide?4:3);j++){
      const z=1.106+j*.403;
      B(l+.37,1.699,z,x-.282,2.303,z+.051,cream);
      for(let u=l+.51;u<x-.489;u+=.333)
        if(j%3||u<mid)B(u,1.831,z+.046,u+.17,2.012,z+.251+j*.027,wide?oak:j%2?green:slate);
    }
  }
  B(l+.256,.509,2.881,x-.196,.843,2.977,daylight);
  const cut=blind?x:blueHouse?mid+.21:mid;
  light(l,cut,g,h,blueHouse?g+.047:g+.497,h-.622,m,f,no===185?'shade':'warm',0,2,.207);
  light(cut,r,g,h,blind?g+.064:g+.495,h-.65,m,f,blind?'tall':'shade',0,1,.19);
  B(l,-.143,h-.164,r,.061,h+.046,f);
  if(peak){
    const margin=blind?.573:blueHouse?.937:.275;
    terracePeak(l+margin,r-margin,h,h+peak,blueHouse||blind?cream:m,f);
  }
  if(blueHouse||blind||no===185)balcony(l+.087,r-.077,g,blueHouse?cream:iron,blueHouse);
}
// The 2025 One Address points here locate land parcels. Project the
// Property Boundaries onto this stepped edge before fitting the doors.
// In particular, 177 consists of the last bay of edge 6 and the
// recessed door on edge 8. Its glazed opening must not spill onto 175.
function augustaTerrace(i,w,h){
  // Join the projecting gables to a pitched main roof. Keep the
  // attic windows clear of the lower course and of the back slope.
  const rise=i===4?1.019:i===0?1.366:1.478;
  const roofPoint=(x,d,z)=>v(x,d,h+z);
  const a=.028,b=w-.031;
  const s=x=>roofPoint(x,1.418,0),t=x=>roofPoint(x,3.716,rise),u=x=>roofPoint(x,5.867,0);
  quad(s(a),s(b),t(b),t(a),roof);
  quad(t(a),t(b),u(b),u(a),shingle);
  quad(s(a),t(a),u(a),u(a),clay);
  quad(u(b),t(b),s(b),s(b),clay);
  rod(t(a),t(b),.058,line,6);
  for(const e of [1.418,5.867])for(let j=1;j<10;j++){
    const y=e+(3.716-e)*j/10,z=rise*j/10;
    const d=y+(3.716-e)*.014;
    const edges=[roofPoint(a,y,z+.009),roofPoint(b,y,z+.009),roofPoint(b,d,z+rise*.014+.009),roofPoint(a,d,z+rise*.014+.009)];
    quad(...(e>4?edges.reverse():edges),line);
  }
  if(i===0){
    // HCD 22. Paired entries, raised white oriels, and a separate
    // right-hand staircase below 193's metal balcony.
    oriel(0,3.537,h);
    raisedEntry(3.537,5.792,4.929,197,iron,patch,3.882,h);
    raisedEntry(5.792,7.773,6.671,195,iron,patch,3.882,h);
    oriel(7.773,10.786,h);
    light(10.786,13.467,0,3.881,1.256,2.86,patch,cream,'warm',.369,2,.177);
    light(10.786,13.467,3.881,h,3.998,5.853,patch,cream,'tall',0,2,.165);
    raisedEntry(13.467,w,14.373,193,cream,patch,3.881,h);
    balcony(10.812,w-.108,3.881,iron);
    terracePeak(.153,3.403,h,h+1.923,patch,white,.686,3.427);
    terracePeak(7.676,13.641,h,h+2.243,clay,cream,.678,5.129);
    rod(v(5.79,-.082,4.035),v(5.79,-.082,h-.096),.039,tin,7);
  }else if(i===2){
    raisedEntry(0,1.714,.868,191,plum,rose,3.77,h);
    redBay(1.714,w,h,191);
  }else if(i===4){
    // HCD 19–20. Blue rendered facade and white balcony insets on
    // 183. At 187 the dark rails run past a curtained single window.
    shopHouse(0,10.301,189,stucco,green,h,0);
    shopHouse(10.301,13.953,187,clay,iron,h,2.199);
    shopHouse(13.953,19.396,185,ruby,slate,h,0);
    shopHouse(19.396,w,183,blue,cream,h,1.778);
  }else if(i===6){
    shopHouse(0,6.167,181,stucco,iron,h,0);
    redBay(6.167,8.967,h,179);
    raisedEntry(8.967,10.983,9.931,179,green,patch,3.77,h);
    redBay(10.983,w,h,177);
    for(const [u,t]of [[6.291,9.004],[11.285,13.251]]){
      B(u,-3.674,.197,t,-3.616,.251,cream);
      B(u,-3.674,1.277,t,-3.616,1.344,cream);
      const n=Math.floor((t-u)/.147);
      for(let j=0;j<=n;j++){
        const x=u+(t-u)*j/n;
        B(x-.018,-3.661,j===0||j===n?.113:.205,x+.021,-3.628,1.318,white);
      }
    }
  }else if(i===8){
    raisedEntry(0,w,1.417,177,iron,clay,3.77,h);
  }else{
    raisedEntry(0,1.648,.805,175,oak,clay,3.77,h);
    redBay(1.648,w,h,175);
  }
}
function northTerraces(cap,stack,exhaust){
  group('Augusta · Wales gardens and lane');
  const strip=(x,y,r,t,z,m)=>roofPanel(x-east,r-east,y-north,t-north,z,m);
  strip(-157.71,-850.724,-121.353,-849.253,.124,stucco);
  strip(-157.36,-881.97,-153.926,-850.718,.112,slate);
  strip(-159.221,-849.223,-121.312,-841.96,.067,slate);
  strip(-101.923,-864.53,-74.973,-802.28,.131,stucco);
  for(const x of [-152.495,-146.283,-139.671,-133.494,-125.789])
    strip(x,-850.68,x+.018,-849.308,.132,slate);
  for(const [id,top,r]of terraces){
    const mall=id===140610,h=mall?6.488:top-2.224;
    const ring=r.map(([x,y])=>[x-east,y-north]);
    group('Augusta · '+(mall?'175–197 Augusta':id===140596?'5–7 Wales':'9–11 Wales')+' / '+id);
    cap(ring,h,shingle);
    ring.forEach(([x,y],i)=>section(v(x,y),v(...ring[(i+1)%ring.length]),w=>{
      if(!mall&&i===(id===140596?23:25)){
        gabledPair(w,h,id===140596?5:9);
        if(id===140596){
          for(const x of [.46,3.391,w/2-.059,w-.49])B(x,-3.973,.11,x+.121,-3.842,2.647,oak);
          B(.306,-4.103,2.588,w-.24,-1.632,2.746,warm);
          B(.281,-4.041,.113,3.506,-3.953,1.206,rose);
          for(let a=.32;a<3.48;a+=.152)B(a,-4.074,.129,a+.039,-4.033,1.189,oak);
        }
        return;
      }
      if(mall&&[0,2,4,6,8,10].includes(i))return augustaTerrace(i,w,h);
      if(w<3.816){panel(0,w,0,0,h,clay);return}
      const n=Math.ceil(w/5.247);
      for(let j=0;j<n;j++){
        const a=w*j/n,b=w*(j+1)/n;
        if(!j&&w>4.999){
          panel(a,b,0,0,3.112,clay);
          B(a+.231,-.128,.112,b-.343,.019,2.641,slate);
          for(let z=.391;z<2.625;z+=.279)B(a+.236,-.142,z,b-.349,-.113,z+.021,tin);
        }else light(a,b,0,3.112,1.18,2.49,clay,iron,'shade',0,2,.322);
        light(a,b,3.112,h,3.863,h-.662,clay,cream,j%2?'warm':'office',.131,2,.286);
      }
      scupper(w-.163,-.123,h,zinc);
    }));
    if(mall){
      for(const [x,y]of [[-92.79,-855.419],[-93.71,-831.716],[-89.616,-817.678]])exhaust(x-east,y-north,h+.021,.819);
    }else stack((id===140596?-142.353:-152.693)-east,-862.619-north,h,1.92);
  }
}
