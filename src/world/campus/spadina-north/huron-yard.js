// City of Toronto 3D Massing 2025, OIDs 357157, 356978, 357031 and 357233. These buildings
// are east of the carriage house, not a second copy of the garage. The
// side projections and eave returns follow the original rings. Inner
// ridges, room layouts and openings are interpretations of the aerial view.
import {
  v, B, rod, panel, perimeter, plate, tri, quad, sash, entrance,
  ash, stone, band, timber, cream, buff, redbrick, ochre, iron, brass,
  lead, oak, sill, concrete, shingles, roofBrown, copper, lamp, chimney,
} from './parts.js';
import {furnish} from './room-fittings.js';
import {border, species, shrub} from './gardens-detail.js';

// Indexing begins on the west return of 500 and the southwest projection
// of its northern neighbour. These are the wall segments, not postal units.
// A lower-case d is a closed glazed door. Nothing here assigns a house
// number to a particular leaf.
const layout500={
  0:['S','H'],3:['BdT','LVS'],6:['H','V'],10:['N','T'],12:['H','B'],
  14:['V-S','TVB'],18:['dN-','STL'],19:['-BS-TL','-V-SLN'],
};
const layout502={
  1:['H','V','N'],3:['S','-','H'],6:['N','T','L'],8:['B','H','-'],
  9:['T','L','V'],11:['BS','NV','-T'],13:['VH-','BL-','SV-'],
  14:['NdTdL','BRVCS','LSNTV'],15:['-T-SB','-RVSC','-NTV-'],
  16:['VL','HB','VS'],18:['T-','NV','RB'],19:['B','V','S'],20:['S-','H-','N-'],
  21:['dT','VB','NL'],
};
function threshold(u,w,material,inside,main) {
  const a=u-w*.5,b=u+w*.5;
  entrance(u,0,.208,w,2.316,material,'');
  B(a-.054,-.299,.126,b+.067,.191,.209,stone);
  B(a+.057,1.836,.216,b-.063,1.945,2.431,inside);
  B(a+.097,1.796,1.297,b-.099,1.84,1.896,oak);
  panel(a+.122,b-.131,1.79,1.336,1.857,main?lamp:sill);
  B(u-.398,1.111,.231,u+.353,1.658,.711,timber);
  B(u-.44,1.074,.708,u+.409,1.697,.772,stone);
  B(a-.115,-.179,2.503,b+.105,.049,2.676,main?cream:band);
  for(const x of [a-.083,b+.083]){
    B(x-.066,-.111,.207,x+.066,.012,2.518,main?cream:timber);
    B(x-.089,-.137,.16,x+.084,.041,.441,stone);
    if(main){
      B(x-.136,-.403,2.703,x+.121,-.068,2.762,brass);
      B(x-.105,-.361,2.569,x+.083,-.211,2.707,lamp);
    }
  }
  if(main){
    B(a-.358,-.864,2.748,b+.372,.089,2.838,lead);
    for(const x of [a-.249,b+.25])
      rod(v(x,-.047,2.39),v(x,-.757,2.767),.037,iron,6);
  }
}
// The return towards Lowther has a hipped cross-roof. The narrower
// building south of it has a stepped south bay and short east return.
const layout506={
  0:['-V','T','H'],2:['B','V','S'],4:['HT','NV','BL'],
  6:['N','S','B'],8:['dL','BS','RV'],9:['-BVHT','-RLVS','-NBSH'],
  12:['Sd','LV','BT']
};
const layout131={
  0:['NB','-V','LH'],1:['-S','-B','-V'],3:['NdV','TBL','SVR'],
  5:['V','N','L'],7:['S','B','S'],9:['BL','NT','-V'],14:['V','N','H'],
  18:['B-','L-','V-'],19:['H','S','L'],21:['NT','VH','ST'],
};
function aperture(w,h,i,north,id){
  const lowther=id===357031,last=id===357233;

  const plan=(lowther?layout131:last?layout506:north?layout502:layout500)[i], front=i===(lowther?3:last?8:north?14:18);
  const brick=lowther?ochre:last?redbrick:north?redbrick:buff, trim=lowther?timber:last?oak:north?cream:timber;
  panel(0,w,0,.074,.181,band);
  B(-.006,-.114,h-.18,w+.007,.065,h+.021,trim);
  B(0,-.137,h-.04,w,.023,h+.063,lead);
  if(!plan){panel(0,w,0,.181,h,brick);return}
  const pitch=(h-.181)/plan.length;
  for(const [floor,row]of plan.entries()){
    const s=.181+pitch*floor, high=s+pitch;
    if(floor)B(-.019,-.058,s-.126,w+.018,.042,s+.021,north?stone:ochre);
    for(let j=0;j<row.length;j++){
      const a=w*j/row.length,b=w*(j+1)/row.length,x=(a+b)/2;
      const type=row[j];
      if(type==='-'){panel(a,b,0,s,high,brick);continue}
      const door=type==='d',pair=!door&&b-a>2.62&&(type==='T'||type==='N'||floor===0&&front);
      const r=door?.547:Math.min((b-a)*.303,pair?.864:floor===2?.491:.626);
      const z=door?.208:s+(floor? .681 : north?.72:.923);
      const t=door?2.524:high-(floor===2?.551:north?.497:.783);
      panel(a,x-r,0,s,high,brick);panel(x+r,b,0,s,high,brick);
      panel(x-r,x+r,0,s,z,band);panel(x-r,x+r,0,t,high,brick);
      if(door){
        threshold(x,2*r,trim,north?oak:cream,front);
        if(front) B(x-.783,-(lowther?3.833:last?8.777:north?8.166:9.41),.116,x+.783,-.18,.181,concrete);
      }else{
        const d=north?(floor===2?1.28:1.575):(floor?1.408:1.707);
        sash(x-r,x+r,0,z,t,pair?2:1,trim,true,d);
        furnish(type,x-r,x+r,0,z,t,d);
        if(north&&floor===0&&i===14){
          B(x-r-.156,-.104,z-.236,x+r+.156,.109,z-.119,sill);
          for(const u of [x-r+.053,x+r-.053])B(u-.069,-.127,z-.31,u+.069,.065,z-.102,band);
        }
      }
    }
  }
}
function fiveHundred(p,h){
  // A low west return, raised main ridge, hipped ends and a short
  // secondary ridge over the polygonal bay to the south.
  const q=p.map(([x,y])=>v(x,y,h));
  const a=v(291.55,816.765,h+2.227),b=v(299.474,816.673,h+2.227),
    c=v(298.496,812.479,h+1.412),d=v(290.053,812.271,h+1.081);
  const fan=(u,l,r,m)=>{for(let i=l;i<r;i++)tri(q[i],q[(i+1)%q.length],u,m)};
  fan(a,7,9,shingles);fan(d,9,12,roofBrown);
  tri(q[9],d,a,shingles);tri(d,q[12],a,shingles);tri(a,q[12],q[13],shingles);
  fan(c,13,16,shingles);tri(q[13],c,b,shingles);tri(q[13],b,a,shingles);
  tri(c,q[16],b,shingles);fan(b,16,19,shingles);
  tri(a,b,q[19],shingles);tri(a,q[19],q[20],shingles);tri(a,q[20],q[0],shingles);
  tri(a,q[0],q[7],shingles);
  for(const [x,y]of [[a,b],[b,c],[a,d],[b,q[17]],[a,q[20]]])
    rod(x,y,.064,lead,5);
  chimney(296.437,813.251,h-.131,h+2.716,.701,redbrick);
  chimney(289.453,818.597,h-.097,h+1.978,.615,ochre);
  for(const y of [814.344,819.107]){
    B(285.313,y,h,286.059,y+.864,h+.192,lead);
    B(285.391,y+.079,h+.17,285.981,y+.787,h+.242,ash);
  }
}
function northRoofs(h){
  // Octagonal cap on the NE tower, with a short lead collar and a
  // crossfall to the central flat section. The tower is not a separate lot.
  const x=301.491,y=837.139,r=2.817,h0=h+.487;
  const at=(i,z,d=r)=>v(x+Math.cos((i-.5)*Math.PI/4)*d,y+Math.sin((i-.5)*Math.PI/4)*d,z);
  for(let i=0;i<8;i++){
    quad(at(i,h),at(i+1,h),at(i+1,h0),at(i,h0),lead);
    tri(at(i,h0),at(i+1,h0),v(x,y,h+2.921),copper);
    rod(at(i,h0),v(x,y,h+2.921),.053,lead,5);
  }
  const point=(x,y)=>v(x,y,h+.018),l=v(287.628,836.954,h+1.409),r1=v(292.321,836.954,h+1.409);
  const a=point(285.377,834.09),b=point(295.117,834.09),
    c=point(295.117,839.808),d=point(285.377,839.808);
  quad(a,b,r1,l,roofBrown);quad(d,l,r1,c,roofBrown);tri(a,l,d,roofBrown);tri(b,c,r1,roofBrown);
  rod(l,r1,.064,lead,5);
  for(const [x,y]of [[281.714,831.873],[287.988,829.076],[291.057,837.254]]){
    const z=y>835?h+1.199:h;
    B(x-.543,y-.442,z,x+.512,y+.42,z+.191,ash);
    B(x-.487,y-.393,z+.191,x+.456,y+.373,z+.32,lead);
    for(let i=0;i<3;i++)B(x-.405+i*.274,y-.289,z+.315,x-.174+i*.274,y+.303,z+.345,stone);
  }
  chimney(283.704,831.488,h-.018,h+.951,.673,redbrick);
  chimney(297.918,830.254,h-.029,h+1.167,.619,ochre);
}
function returnRoofs(id,h){
  // Rectilinear hip surfaces share one line at the crest. Lower hips
  // terminate below the adjacent roof plane instead of hanging in air.
  function hip(x,y,u,t,d,axis,m){
    const a=v(x,y,h),b=v(u,y,h),c=v(u,t,h),e=v(x,t,h),
      w=Math.min(u-x,t-y)*.312;
    if(axis){
      const l=v(x+w,(y+t)*.5,h+d),r=v(u-w,(y+t)*.5,h+d);
      quad(a,b,r,l,m);quad(e,l,r,c,m);tri(a,l,e,m);tri(b,c,r,m);rod(l,r,.045,lead,5);
    }else{
      const l=v((x+u)*.5,y+w,h+d),r=v((x+u)*.5,t-w,h+d);
      tri(a,b,l,m);quad(b,c,r,l,m);tri(c,e,r,m);quad(e,a,l,r,m);rod(l,r,.049,lead,5);
    }
  }
  if(id===357031){
    hip(291.633,868.938,305.862,882.764,2.869,false,shingles);
    hip(291.123,881.419,299.833,885.782,1.456,true,shingles);
    hip(299.674,865.481,305.574,871.223,1.672,false,shingles);
    chimney(294.067,875.69,h-.134,h+2.593,.792,redbrick);
    chimney(303.314,873.129,h-.179,h+2.127,.685,redbrick);
    border([305.86,865.81],[305.86,867.988],species.Hydrangea,.967,.784,1.256);
    border([291.576,886.61],[293.83,886.61],species.Hosta,.757,.932,.848);
    B(284.821,857.752,.11,312.69,861.16,.163,ash);
    B(284.885,861.16,.121,289.476,876.72,.167,stone);
    for(let y=862.71;y<876.71;y+=2.021)B(284.921,y,.148,289.422,y+.023,.171,ash);
  }else{
    hip(288.656,848.138,303.879,856.974,2.376,true,roofBrown);
    chimney(299.913,851.263,h-.049,h+2.859,.69,redbrick);
    B(286.535,850.611,h,287.837,852.379,h+.243,ash);
    B(286.681,850.734,h+.239,287.61,852.221,h+.274,lead);
    B(278.214,844.222,.116,312.613,846.129,.161,concrete);
    B(277.717,846.131,.113,284.822,856.778,.163,band);
    border([306.061,848.108],[306.061,850.384],species.Spirea,.959,.861,.883);
    border([305.071,854.026],[305.071,856.931],species.Yew,.91,.772,1.217);
  }
}
export function huronCourt([id,H,,,p]){
  const north=id===356978,h=north?H-.342:H-.679;
  perimeter(p,(w,i)=>aperture(w,h,i,north,id));
  plate(p,h,lead);
  if(id===357031||id===357233)return returnRoofs(id,h);
  if(north){
    northRoofs(h);
    B(283.009,821.623,.119,312.452,824.03,.167,ash);
    for(const x of [285.94,288.711,291.482,294.252,297.024,299.794,302.565,305.336,308.107,310.878])
      B(x,821.667,.154,x+.017,824.012,.172,band);
    border([306.186,828.821],[306.186,830.193],species.Spirea,.749,.863,1.261);
    border([306.272,833.561],[306.272,834.686],species.Hosta,.714,.843,.951);
    shrub(305.44,839.561,species.Lily,.554,.641,.147);
  }else{
    fiveHundred(p,h);
    B(278.527,813.661,.121,283.222,819.236,.165,stone);
    border([304.294,817.651],[304.294,820.244],species.Hydrangea,.775,1.057,1.145);
    shrub(304.366,816.978,species.Sedge,.587,.571,.147);
  }
}
