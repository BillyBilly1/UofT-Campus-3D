// College at Huron, southeast corner. See docs/utsg-engineering.md.
// 141170, 141168, 141169, 141056 were demolished together in 2017.
import { designHaus } from '../../../../simulation/campus/college-row.js';
import { M, B, group, segment, faces, plate, v, rod, pole, tri, quad, letters, reveal,
  ash, metal, zinc, bronze, pale, aluminium, lamp } from '../park-east/common.js';
import { opening, hallDoor, labLight, vent, condenser, membrane } from './lab-fittings.js';
import { glazing, upperPane } from '../interiors.js';

export const collegeRowLots=new Set([141170,141168,141169,141056,141102,141103,140965,140951,140962]);
const caps=[10.26,7.42,3.79,6,7.47,6.21,7.76];
export function collegeRowRoof(a,b,c,z) {
  return caps.some(h=>Math.abs(h-z)<0.001)&&[a,b,c].every(p=>p.x>310.8&&p.x<336.61&&p.y> -517.4&&p.y< -425.74);
}
const brick=new M(0x703e36,0.0215), terra=new M(0xa75a3f,0.0215), buff=new M(0xcfb99a,0.0216);
const iron=new M(0x313539,0.4), ceramic=new M(0xdfd7c8,0.0214), ink=new M(0x253147,0.31);
const spandrel=new M(0x667889,0.32), rail=glazing(upperPane), silver=new M(0x989c9e,0.46);
const red=new M(0xaf282d,0.18), wood=new M(0x72452e,0.18);

// Chamfered 231–237 College frontage. Two upper steel windows under alternating
// stone heads, over a single broad tripartite light with terracotta panels.
function shopBay(f,a,b,name,entry=false,corner=false){
  const c=(a+b)/2,w=b-a,l=a+0.36,r=b-0.36;
  f.panel(a,l,-0.14,10.93,0,brick);
  f.panel(r,b,-0.14,10.93,0,brick);
  for(const x of [a,b]){
    f.ledge(x-0.128,x+0.128,0.14,11.08,-0.09,0.133,brick);
    f.ledge(x-0.16,x+0.16,10.99,11.126,-0.215,0.149,buff);
    f.ledge(x-0.161,x+0.161,0.14,0.413,-0.218,0.154,ash);
  }
  f.panel(l,r,-0.14,0.154,0,ash);
  f.panel(l,r,3.764,4.91,0,brick);
  if(corner){
    labLight(f,l,r,0.154,3.116,1,2,iron);
    f.panel(l,r,3.116,3.764,0,iron);
    vent(f,l+0.068,r-0.068,3.196,3.682);
  }else{
    const tint=name==='RAMEN BAR'?red:entry?bronze:name==='TERIMA'?ceramic:ink;
    if(entry){
      hallDoor(f,c,0.154,3.183,1.029);
      for(const [s,t] of [[l,c-1.029],[c+1.029,r]])labLight(f,s,t,0.154,3.183,1,1,iron,2.32);
      f.ledge(l-0.064,r+0.064,3.032,3.246,-0.08,1.313,ceramic);
      f.ledge(l+0.169,r-0.169,2.986,3.021,0.668,0.889,lamp);
    }else{
      hallDoor(f,l+0.704,0.154,3.183,0.704);
      labLight(f,l+1.408,r,0.154,3.183,3,1,iron,2.38);
      f.ledge(l+1.404,r,2.494,2.57,-0.219,-0.067,iron);
      for(let j=0;j<3;j++){
        const u=l+1.86+j*0.684;
        f.ledge(u-0.19,u+0.19,0.175,0.76,-1.303,-1.041,bronze);
        f.ledge(u-0.266,u+0.266,0.754,0.818,-1.402,-0.946,wood);
      }
    }
    f.ledge(l,r,3.183,3.764,-0.189,0.041,tint);
    if(name)letters(f,name,c,3.329,Math.min(w-1.12,name.length*0.278),0.279,0.069,name==='TERIMA'?iron:ceramic);
  }
  labLight(f,l,r,4.91,6.791,corner?1:3,1,iron);
  f.ledge(l,r,6.213,6.263,-0.165,-0.074,iron);
  f.panel(l,r,6.791,8.024,0,brick);
  for(const [z,h,d] of [[4.791,4.91,0.094],[6.797,6.942,0.111],[7.027,7.164,0.13],[7.712,7.764,0.062]]){
    f.ledge(l-0.019,r+0.019,z,h,-0.207,d,ceramic);
  }
  for(let s=l+0.07;s<r-0.039;s+=0.236)f.ledge(s,s+0.082,6.933,7.035,-0.031,0.111,buff);
  const n=corner?1:2;
  for(let j=0;j<n;j++){
    const p=l+(r-l)*j/n,q=l+(r-l)*(j+1)/n;
    f.ledge(p+0.077,q-0.077,7.202,7.678,-0.022,0.066,terra);
    for(let s=p+0.31;s<q-0.224;s+=0.391)for(let k=0;k<4;k++){
      const t=Math.PI*k/2;
      rod(f.at(s+Math.cos(t)*0.143,7.436+Math.sin(t)*0.17,0.072),
          f.at(s-Math.sin(t)*0.143,7.436+Math.cos(t)*0.17,0.072),0.027,brick,4);
    }
    opening(f,p,q,8.024,10.93,p+0.111,q-0.111,8.136,9.93,brick);
    labLight(f,p+0.111,q-0.111,8.136,9.93,corner?1:2,2,iron);
    for(const z of [8.029,9.943])f.ledge(p+0.056,q-0.056,z,z+0.13,-0.218,0.084,ceramic);
    for(let u=p+0.076;u<q-0.09;u+=0.133)f.panel(u,u+0.106,10.104,10.281,0.022,terra);
  }
  f.ledge(a,b,10.817,10.984,-0.184,0.106,ceramic);
}

// The northwest corner rises uninterrupted. The return parapets step back
// separately on the east, south and north. Balcony doors replace fixed lites.
function curtain(f,first,last,div,project=false) {
  const w=f.width;
  for(let level=first;level<last;level++){
    const z=10.93+(level-3)*2.71,h=z+2.71;
    f.panel(0,w,z,z+0.678,0,spandrel);
    for(const a of [0.063,0.341,0.599])f.ledge(0,w,z+a,z+a+0.052,-0.103,0.059,silver);
    const pitch=w/div;
    for(let i=0;i<div;i++){
      const l=i*pitch,r=l+pitch;
      const opaque=i%7===4&&div>5;
      if(opaque)f.panel(l,r,z+0.678,h,0,spandrel);
      else reveal(f,l,r,z+0.678,h,{depth:1.43,plane:-0.073,divisions:Math.max(1,Math.round(pitch/1.39)),frame:iron,sill:false});
      f.ledge(l-0.032,l+0.032,z,h,-0.088,0.058,silver);
      if(!opaque&&i%4===1)f.panel(l,r,z+1.244,z+1.291,-0.015,iron);
      if(opaque&&level%3===0)vent(f,l+0.137,r-0.137,h-0.41,h-0.114);
    }
    if(project&&div>2) {
      const end=Math.min(w-0.144,7.42);
      f.ledge(0.139,end,z+0.146,z+0.289,-0.03,1.006,ceramic);
      f.panel(0.139,end,z+0.286,z+1.37,0.95,rail);
      f.ledge(0.136,end,z+1.353,z+1.398,0.903,0.999,aluminium);
      for(const x of [0.139,end])quad(f.at(x,z+0.286),f.at(x,z+0.286,0.95),f.at(x,z+1.37,0.95),f.at(x,z+1.37),rail);
      for(let x=0.148;x<end;x+=1.228)f.ledge(x,x+0.033,z+0.28,z+1.357,0.915,0.978,zinc);
    }
  }
}

function tower(){
  group('Design Haus / 181 Huron and 231–237 College, restored brick storefronts');
  const west=segment(designHaus[14],designHaus[0]);
  const north=segment(designHaus[1],designHaus[2]);
  const corner=segment(designHaus[0],designHaus[1]);
  shopBay(corner,0,corner.width,'',false,true);
  for(let j=0;j<4;j++)shopBay(north,north.width*j/4,north.width*(j+1)/4,["TAHINI'S",'RAMEN BAR','TERIMA','COSMIC PIZZA'][j]);
  for(let j=0;j<4;j++)shopBay(west,west.width*j/4,west.width*(j+1)/4,['181','','',"TAHINI'S"][j],j===0);
  faces(designHaus,(f,i)=>{
    if(i===0||i===1||i===14)return;
    const w=f.width;
    if(i===9){
      opening(f,0,w,-0.14,10.93,1.07,7.191,0.112,3.524,iron);
      f.panel(1.07,7.191,0.112,3.524,-0.218,metal);
      for(let z=0.16;z<3.49;z+=0.163)f.ledge(1.1,7.16,z,z+0.143,-0.211,-0.173,zinc);
      vent(f,0.821,w-0.821,4.416,6.318);
    }else if(w>3){
      f.panel(0,w,-0.14,0.196,0,ash);
      for(const [z,h] of [[0.196,3.804],[3.804,7.339],[7.339,10.93]]){
        f.ledge(0,w,z,z+0.415,-0.151,0.137,spandrel);
        reveal(f,0,w,z+0.415,h,{divisions:Math.round(w/1.3),frame:iron});
      }
    }else f.panel(0,w,-0.14,10.93,0,spandrel);
  });
  plate(designHaus,10.944,membrane);
  group('Design Haus / glass setbacks, balconies and planted rooftop');
  const mid=[[314.18,-414.12],[320.51,-414.12],[320.51,-412.58],[336.41,-412.58],
    [336.41,-429.34],[335.54,-429.34],[335.54,-437.51],[339.69,-437.51],
    [339.69,-443.77],[312.69,-443.77],[312.69,-428.32],[314.18,-428.32]];
  const high=[[314.18,-414.12],[331.71,-414.12],[331.71,-441.39],[315.84,-441.39],[315.84,-435.86],[314.18,-435.86]];
  for(const [outline,lo,hi,divs] of [[mid,3,8,[2,1,6,6,1,3,2,2,9,6,1,5]],[high,8,17,[6,10,6,2,1,8]]]){
    const h=10.93+(hi-3)*2.71;
    faces(outline,(f,i)=>{
      curtain(f,lo,hi,divs[i],lo===3?[2,8,9].includes(i):[1,2].includes(i));
      f.ledge(0,f.width,h-0.087,h+0.172,-0.255,0.084,silver);
    });
    plate(outline,h+0.013,membrane);
  }
  const moss=new M(0x767953,0.12);
  B(327.62,-440.93,48.875,331.16,-414.79,48.968,moss);
  B(316.57,-440.93,48.875,327.62,-437.46,48.968,moss);
  B(315.016,-437.22,48.831,326.914,-421.73,51.977,spandrel);
  B(314.966,-437.28,51.947,326.998,-421.65,52.12,ceramic);
  B(315.473,-436.74,52.117,326.48,-422.17,52.124,ash);
  condenser(315.21,-420.56,48.87,2,5);
  for(const x of [316.12,317.22,318.32])pole(x,-433.25,52.121,52.838,0.138,zinc,8);
  for(const [x,y] of [[337.52,-421.64],[335.73,-448.5]]){
    B(x-1.17,y-1.17,10.943,x+1.17,y+1.17,11.391,buff);
    B(x-1.04,y-1.04,11.39,x+1.04,y+1.04,11.706,moss);
  }
}

// Clockwise city roof plates, starting at the first street return.
const houses={
  141102:[[313.85,-462.24],[313.93,-456.27],[334.29,-456.54],[334.23,-462.2],[327.37,-462.21],[327.41,-462.83],[324.43,-462.79],[324.44,-462.38]],
  141103:[[314.12,-472.06],[314.01,-468.51],[316.35,-468.44],[316.28,-465.92],[331.55,-465.45],[331.57,-466.05],[334.95,-465.95],[335.12,-471.59],[331.46,-471.52]],
  140965:[[313.7,-485.96],[313.73,-473.02],[325.56,-472.86],[325.56,-472.36],[330.97,-472.36],[330.98,-475.73],[332.74,-475.72],[332.74,-477.46],[330.98,-477.46],[330.99,-481.23],[334.18,-481.22],[334.19,-484.7],[331.21,-484.71],[331.21,-486.73],[325.72,-486.74],[325.72,-485.95]],
  140951:[[314.62,-501.71],[314.44,-494.83],[315.12,-494.81],[314.98,-489.53],[316.64,-489.49],[316.62,-488.6],[325.81,-488.36],[325.79,-487.58],[331.25,-487.44],[331.31,-489.87],[335.19,-489.77],[335.37,-496.6],[336.46,-496.57],[336.59,-501.42],[331.46,-501.55],[331.47,-501.93],[325.81,-502.07],[325.79,-501.42]],
  140962:[[314.46,-516.45],[314.15,-510.08],[313.79,-510.1],[313.49,-503.96],[326.09,-503.35],[326.07,-502.83],[331.42,-502.56],[331.69,-510.55],[335.89,-510.06],[335.99,-513.66],[331.82,-514.01],[332.1,-516.97],[326.15,-517.37],[326.11,-516.53],[317.42,-516.96],[317.39,-516.3]],
};
const claret=new M(0x893d31,0.0215), sand=new M(0xa68564,0.0215), siding=new M(0x948675,0.0214);
const slate=new M(0x51545b,0.14), gray=new M(0x777577,0.14), chestnut=new M(0x895b4d,0.14);

// A cross-gable dies into the shallow main roof. Place raking trim and
// stepped courses against the slope, leaving the attic vent open.
function gable(f,l,r,eave,rise,finish,shingles,trim,depth){
  const c=(l+r)*0.5,h=eave+rise;
  const tip=f.at(c,h,0.162),toe=f.at(c,eave,-depth);
  tri(f.at(r,eave,0.162),f.at(l,eave,0.162),tip,finish);
  for(const end of [l,r]){
    const a=f.at(end,eave,0.162);
    tri(a,tip,toe,shingles);
    rod(a,tip,0.105,trim,4);
    rod(a,toe,0.062,metal,5);
    for(let j=1;j<11;j++){
      const t=j/11;
      const p=a.scale(1-t).add(tip.scale(t));
      const q=toe.scale(1-t).add(tip.scale(t));
      rod(p,q,0.013,membrane,4);
    }
  }
  rod(tip,toe,0.063,zinc,6);
  const inset=segment([f.at(l,0,0.169).x,f.at(l,0,0.169).y],[f.at(r,0,0.169).x,f.at(r,0,0.169).y]);
  const w=r-l;
  vent(inset,w*0.409,w*0.591, eave+rise*0.192,eave+rise*0.492);
  for(let j=1;j<8;j++){
    const a=w*j/16;
    inset.panel(a,w-a,eave+j*rise/8,eave+j*rise/8+0.018,0.012,trim);
  }
}

function light(f,l,r,lo,hi,trim,n){
  reveal(f,l,r,lo,hi,{frame:trim,divisions:n,plane:-0.134,transom:0.531});
  for(const x of [l,r])f.ledge(x-0.049,x+0.049,lo-0.029,hi+0.064,-0.149,0.036,trim);
  f.ledge(l-0.092,r+0.092,hi,hi+0.161,-0.087,0.076,buff);
  f.ledge(l-0.124,r+0.124,lo-0.126,lo-0.022,-0.048,0.151,trim);
  for(let j=0;j<7;j++){
    const u=l+(r-l)*j/7;
    f.panel(u+0.008,u+(r-l)/7-0.008,hi+0.009,hi+0.153,0.08,j===3?ceramic:trim);
  }
}

function bay(f,a,b,z,h,cap,trim){
  const d=0.771;
  const p=[[a,0],[a+0.567,d],[b-0.567,d],[b,0]].map(([s,o])=>f.at(s,0,o)).map(q=>[q.x,q.y]);
  for(let i=0;i<3;i++){
    const g=segment(p[i],p[i+1]);
    const w=g.width,lo=z+0.382,hi=h-0.318;
    opening(g,0,w,z,h,0.123,w-0.123,lo,hi,trim);
    light(g,0.123,w-0.123,lo,hi,trim,i===1?2:1);
    g.ledge(-0.076,w+0.076,h-0.081,h+0.036,-0.067,0.114,cap);
    for(let j=0;j<3;j++)g.ledge(0.103,w-0.103,z+0.09*j,z+0.09*j+0.021,-0.025,0.036,metal);
  }
  plate(p,h+0.014,cap);
  plate(p,z,cap,true);
}

// Joinery is shared. Positions are metres along the separate street walls.
// Coordinates below are from south to north, looking east from Huron.
function street(f,h,skin,trim,lights){
  f.panel(0,f.width,-0.137,0.147,0,ash);
  for(const [z,t,list] of lights){
    let p=0;
    for(const [a,b,kind] of list){
      f.panel(p,a,z,t,0,skin);
      if(kind==='entry'){
        f.panel(a,b,z+2.47,t,0,skin);
        reveal(f,a,b,z,z+2.47,{frame:trim,depth:1.902,plane:-0.196,transom:0.854,sill:false,blind:false});
        f.ledge(a,b,z,z+0.784,-0.226,-0.13,wood);
        f.ledge(a+0.089,b-0.089,z+0.097,z+0.689,-0.148,-0.104,bronze);
        rod(f.at(a+0.167,z+0.853,-0.098),f.at(a+0.167,z+1.187,-0.098),0.036,buff,7);
        for(const x of [a,b])f.ledge(x-0.094,x+0.094,z,z+2.521,-0.196,0.092,trim);
        f.ledge(a-0.182,b+0.182,z+2.461,z+2.631,-0.142,0.232,trim);
      }else if(kind==='bay'){
        bay(f,a,b,z,t,slate,trim);
      }else{
        const lo=z+0.616,hi=t-0.446;
        f.panel(a,b,z,lo,0,skin);
        f.panel(a,b,hi,t,0,skin);
        light(f,a,b,lo,hi,trim,kind);
      }
      p=b;
    }
    f.panel(p,f.width,z,t,0,skin);
  }
  f.ledge(-0.082,f.width+0.082,h-0.129,h+0.054,-0.187,0.229,trim);
  for(let s=0.137;s<f.width;s+=0.368)f.ledge(s-0.054,s+0.054,h-0.268,h-0.126,-0.037,0.165,trim);
  rod(f.at(0.089,0.23,0.108),f.at(0.089,h,0.108),0.058,metal,7);
}

function veranda(f,a,b,posts,trim,roof){
  f.ledge(a,b,0.011,0.159,-0.019,1.259,ash);
  f.ledge(a-0.094,b+0.094,2.771,2.941,-0.093,1.389,trim);
  quad(f.at(b,2.941,1.389),f.at(a,2.941,1.389),f.at(a,3.267),f.at(b,3.267),roof);
  for(const x of posts){
    f.ledge(x-0.098,x+0.098,0.166,2.797,1.014,1.221,trim);
    for(const z of [0.167,0.962,2.427,2.631])f.ledge(x-0.136,x+0.136,z,z+0.131,0.974,1.26,trim);
    for(const k of [-1,1]){
      if(x+k*0.443>a&&x+k*0.443<b)rod(f.at(x,2.321,1.105),f.at(x+k*0.441,2.767,1.105),0.072,trim,4);
    }
  }
}

function lot(id,eave,skin,shingles,front){
  const plan=houses[id];
  faces(plan,(f,i)=>{
    if(front(f,i))return;
    const w=f.width;
    if(f.n.x>0.96&&w>=2.98&&w<4.71){
      const x=w*0.56;
      opening(f,0,w,-0.137,3.032,x-0.618,x+0.618,0.144,2.637,skin);
      hallDoor(f,x,0.144,2.637,0.618);
      f.ledge(x-0.849,x+0.849,2.719,2.838,-0.044,0.709,metal);
      opening(f,0,w,3.032,eave,x-0.674,x+0.674,3.878,5.148,skin);
      light(f,x-0.674,x+0.674,3.878,5.148,ceramic,2);
    }else if(w<4.71)f.panel(0,w,-0.137,eave,0,skin);
    else{
      const rear=f.n.x>0.96;
      const axes=rear?[w*0.277,w*0.719]:w<10?[w*0.462]:[3.423,w-3.297];
      let p=0;
      for(const x of axes){
        const l=x-0.486,r=x+0.486;
        f.panel(p,l,-0.137,eave,0,skin);
        let low=-0.137;
        for(const z of [1.246,4.014]){
          if(z+1.429>eave)break;
          f.panel(l,r,low,z,0,skin);
          light(f,l,r,z,z+1.195,pale,1);
          low=z+1.195;
        }
        f.panel(l,r,low,eave,0,skin);
        p=r;
      }
      f.panel(p,w,-0.137,eave,0,skin);
    }
    f.ledge(0,w,eave-0.091,eave+0.039,-0.187,0.097,zinc);
    if(f.n.x>0.958&&w>3){
      rod(f.at(w-0.233,0.114,0.086),f.at(w-0.233,eave,0.086),0.065,zinc,7);
      vent(f,w*0.5-0.326,w*0.5+0.326,eave-0.558,eave-0.172);
    }
  });
  plate(plan,eave,shingles);
}

function huron(){
  group('Huron south of College / single gable cottage and clipped porch');
  lot(141102,3.271,sand,gray,(f,i)=>{
    if(i)return;
    street(f,3.271,sand,ceramic,[[0.147,3.271,[[0.676,3.37,'bay'],[4.083,5.359,'entry']]]]);
    gable(f,0.271,3.822,3.271,1.253,siding,gray,ceramic,4.612);
    veranda(f,3.852,5.806,[3.951,5.612],ceramic,gray);
    return true;
  });
  lot(141103,5.68,claret,membrane,(f,i)=>{
    if(i===0){
      street(f,5.68,claret,buff,[
        [0.147,2.983,[[0.41,3.154,'bay']]],
        [2.983,5.68,[[0.44,1.439,1],[2.033,3.019,1]]],
      ]);
      gable(f,0,3.551,5.68,1.59,claret,slate,buff,3.774);
      return true;
    }
    if(i===2){
      street(f,5.68,siding,ceramic,[[0.147,3.101,[[0.571,1.767,'entry']]],[3.101,5.68,[[0.61,1.732,1]]]]);
      veranda(f,0.021,2.411,[0.17,2.263],ceramic,slate);
      return true;
    }
  });
  group('Huron east / paired houses with cross-gables and stepped returns');
  lot(140965,6.253,claret,slate,(f,i)=>{
    if(i)return;
    street(f,6.253,claret,buff,[
      [0.147,3.227,[[0.935,4.19,'bay'],[4.932,6.067,'entry'],[6.821,7.956,'entry'],[8.747,11.974,'bay']]],
      [3.227,6.253,[[1.203,2.291,1],[2.784,3.917,1],[5.097,6.027,1],[6.904,7.878,1],[9.027,10.154,1],[10.679,11.751,1]]],
    ]);
    veranda(f,4.301,8.623,[4.481,6.47,8.481],buff,slate);
    for(const s of [0.368,8.131])gable(f,s,s+4.437,6.253,2.114,claret,slate,buff,5.235);
    return true;
  });
  lot(140951,5.754,siding,gray,(f,i)=>{
    if(i===0){
      street(f,5.754,siding,ceramic,[
        [0.147,2.972,[[0.822,2.912,2],[4.532,5.76,'entry']]],
        [2.972,5.754,[[0.924,2.045,1],[2.823,3.954,1],[4.804,5.826,1]]],
      ]);
      gable(f,0.212,4.42,5.754,1.591,siding,gray,ceramic,4.624);
      veranda(f,0.124,6.537,[0.303,3.717,6.319],ceramic,gray);
      return true;
    }
    if(i===2){
      street(f,5.754,brick,pale,[[0.147,2.999,[[0.387,1.498,'entry'],[2.08,4.75,'bay']]],[2.999,5.754,[[0.621,1.55,1],[2.167,4.66,2]]]]);
      gable(f,1.689,5.217,5.754,1.804,brick,gray,pale,4.613);
      return true;
    }
  });
  lot(140962,6.193,terra,chestnut,(f,i)=>{
    if(i===0){
      street(f,6.193,terra,bronze,[[0.147,3.289,[[0.594,3.473,'bay'],[4.342,5.547,'entry']]],[3.289,6.193,[[0.773,3.3,2],[4.493,5.384,1]]]]);
      gable(f,0.102,4.139,6.193,2.111,terra,slate,bronze,5.129);
      veranda(f,3.782,6.139,[3.933,5.948],bronze,chestnut);
      return true;
    }
    if(i===2){
      street(f,6.193,claret,ceramic,[[0.147,3.289,[[0.719,1.965,'entry'],[2.762,5.271,2]]],[3.289,6.193,[[0.703,1.624,1],[2.787,3.822,1],[4.449,5.466,1]]]]);
      gable(f,2.23,5.967,6.193,1.901,claret,chestnut,ceramic,4.728);
      veranda(f,0.174,5.893,[0.338,2.347,5.727],ceramic,chestnut);
      return true;
    }
  });
  // Rear lean-tos and roof patches follow the five distinct footprints.
  for(const [x,y,u,b,h,m] of [
    [328.93,-461.96,334.09,-456.64,3.271,siding],
    [325.41,-471.49,331.28,-466.17,5.68,slate],
    [325.64,-479.13,330.87,-472.64,6.253,gray],
    [326.17,-496.31,334.97,-489.98,5.754,chestnut],
    [326.07,-501.22,336.19,-496.83,5.754,pale],
    [325.98,-510.14,331.35,-503.51,6.193,gray]]){
    B(x,y,h+0.001,u,b,h+0.129,m);
    for(let j=y+0.33;j<b;j+=0.578)B(x,j,h+0.126,u,j+0.02,h+0.149,zinc);
  }
  for(const [x,y,h] of [[322.52,-461.41,3.271],[321.63,-467.083,5.68],[322.56,-475.53,6.253],[323.114,-491.37,5.754],[324.746,-505.28,6.193]]){
    B(x,y,h,x+0.442,y+0.717,h+0.853,brick);
    B(x-0.067,y-0.067,h+0.841,x+0.509,y+0.781,h+0.972,pale);
    for(const t of [0.153,0.493])pole(x+0.233,y+t,h+0.969,h+1.224,0.108,terra,8);
  }
}

export function collegeRow(){
  tower();
  huron();
}
