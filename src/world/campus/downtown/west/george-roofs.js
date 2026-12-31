// The city massing has only long ridges. The 2025 aerial resolves a
// flat centre at the rectory, two flues north of the nave, a short hip
// on the west return and the separate slate fan of the chancel.
import {
  M,B,Z,X,Y,v,quad,tri,rodZ,rod,beam,mix,frame,rect,slab,rim,place,panel,
  black,ivory,shell,stone,cream,zinc,lead,rubber,alloy,flasher,
} from './craft.js';

const scoria=new M(0x5f5d5b,.0213),slate=new M(0x6d6c69,.0213),
  pitch=new M(0x464748,.0213),flashing=new M(0x808081,.443),
  seam=new M(0x5c5b5d,.417),felt=new M(0xd7d4cb,.0214),
  hat=new M(0xbbb7aa,.0212),ashlar=new M(0xa89a7d,.0212),
  brown=new M(0x92684a,.0215),buff=new M(0xae9371,.0215),
  trim=new M(0xe0dccf,.0218),blue=new M(0x80929f,-7);

function capping(a,b,n=1) {
  beam(a,b,.103*n,.142*n,flashing,Z);
  const count=Math.max(1,Math.round(a.sub(b).len()*.983));
  for(let i=1;i<count;i++){
    beam(mix(a,b,(i-.026)/count),mix(a,b,(i+.028)/count),.114*n,.163*n,seam,Z);
  }
}
function slope(a,b,c,d,n=15,m=slate){
  if(!d)tri(a,b,c,m);
  else quad(a,b,c,d,m);
  for(let i=1;i<n;i++){
    const t=i/n;
    beam(mix(a,d||c,t),mix(b,c,t),.013,.034,scoria,Z);
  }
}
function vent(x,y,top,w,d,f,light=false) {
  const m=light?buff:brown,h=top;
  B(x-w,y-d,f,x+w,y+d,h,m);
  B(x-w-.059,y-d-.053,h-.57,x+w+.062,y+d+.051,h-.382,m);
  B(x-w-.086,y-d-.094,h-.155,x+w+.087,y+d+.092,h-.023,hat);
  B(x-w-.058,y-d-.062,h-.061,x+w+.058,y+d+.057,h+.043,pitch);
  for(let k of [-.47,.47]){
    const t=x+w*k,r=Math.min(.162,w*.337);
    rodZ(t,y,h-.011,h+.438,r,m,11);
    rodZ(t,y,h+.403,h+.523,r+.054,ashlar,11);
    rodZ(t,y,h+.511,h+.532,r-.031,rubber,11);
  }
}
function stack(x,y,f) {
  // A tapered square cricket diverts the run-off upstream of each flue.
  place(v(x,y),X,()=>{
    const foot=v(0,-1.614,f+.897),head=v(0,.744,f-.375);
    const u=v(-1.039,.624,f-.392),q=v(1.048,.622,f-.383),r=v(0,.165,f+1.254);
    tri(foot,r,u,flashing);tri(q,r,foot,flashing);
    tri(r,head,u,pitch);tri(q,head,r,pitch);
    for(const p of [u,q]){
      beam(p,foot,.082,.112,lead,Z);
      beam(p,r,.061,.124,lead,Z);
    }
    B(-.582,-.463,f-.551,.584,.495,8.966,buff);
    for(let y of [-.516,.433])for(let x of [-.618,.439])
      B(x,y,7.122,x+.176,y+.11,9.183,buff);
    B(-.639,-.523,8.855,.637,.535,9.062,ashlar);
    B(-.677,-.572,9.05,.684,.563,9.225,buff);
    B(-.699,-.589,9.204,.703,.603,9.37,hat);
    for(let i of [-.251,.247]){
      B(i-.188,-.235,9.357,i+.191,.234,9.55,ashlar);
      B(i-.166,-.193,9.538,i+.16,.193,9.564,rubber);
    }
  });
}
export function naveRoof(){
  const a=v(640.994,-1287.917,5.269), b=v(666.461,-1287.919,5.274),
    c=v(666.456,-1274.065,5.274), d=v(641.002,-1274.088,5.269),
    // The west face is a gable carrying the cross. Nearby roofs meet
    // at the shorter east end with two clipped ridge courses.
    r=v(640.979,-1280.969,9.209),s=v(661.956,-1280.992,9.212),
    aa=mix(a,b,.186),bb=mix(a,b,.728),cc=mix(d,c,.789),
    e=v(666.496,-1281.734,6.059),g=v(666.496,-1278.136,6.032);
  slope(a,aa,r,null,17,scoria);
  slope(aa,bb,s,r,24);
  slope(bb,b,s,null,18,scoria);
  slope(c,cc,s,null,17,scoria);
  slope(cc,d,r,s,24);
  tri(b,e,s,slate);tri(e,g,s,scoria);tri(g,c,s,pitch);
  tri(v(b.x,b.y,b.z-.021),v(c.x,c.y,c.z-.021),e,buff);
  tri(e,v(c.x,c.y,c.z-.021),g,buff);
  for(const [f,h]of [[r,s],[aa,r],[bb,s],[b,s],[e,s],[g,s],[c,s],[cc,s]])capping(f,h);
  for(const [f,h] of [[a,b],[b,e],[e,g],[g,c],[c,d]])beam(f,h,.154,.194,lead,Z);
  stack(650.726,-1275.372,6.013);
  stack(655.437,-1275.293,5.947);
  flasher(664.675,-1283.659,6.829,7.918,.128,flashing);
}


export function hallRoof(high){
  const [a,b,c,d,e,f]=high.map(p=>v(...p,5.554));
  const r=v(625.878,-1261.552,7.401),s=v(636.847,-1261.585,7.398),
    t=v(636.798,-1274.608,7.393);
  slope(a,b,s,r,16);slope(f,a,r,null,16,scoria);slope(e,f,r,s,16,scoria);
  slope(b,c,t,s,16);slope(c,d,t,null,16,scoria);slope(d,e,s,t,16,scoria);
  for(const [p,q]of [[r,s],[s,t],[s,e],[b,s],[a,r],[f,r],[c,t],[d,t]])capping(p,q);
  // Shallow opening over the bend. Two pale vents stand out in projection.
  for(let y of [-1264.936,-1266.404]){
    flasher(639.243,y,6.201,7.343,.13,lead);
    B(639.056,y-.174,6.178,639.426,y+.188,6.54,flashing);
  }
  const porch=rect(634.143,-1284.287,641.109,-1279.652);
  slab(porch,3.542,3.799,trim,scoria);
  rim(porch,3.74,3.89,.099,flashing);
  for(let i=0;i<18;i++){
    const y=-1284.204+i*.253;
    B(634.188,y,3.782,641.083,y+.028,3.811,slate);
  }
  B(634.139,-1284.331,3.291,635.701,-1279.643,3.656,trim);
  // Part of the annex has a white membrane, flush to the main eaves.
  const p=[[641.073,-1274.318],[648.618,-1274.319],[648.629,-1269.84],
    [647.131,-1269.841],[647.133,-1268.093],[641.077,-1268.082]];
  slab(p,2.837,3.049,hat,felt);
  rim(p,3.03,3.193,.128,flashing);
}
export function houseRoof(){
  const a=v(616.372,-1254.716,8.022),b=v(622.102,-1254.716,8.022),
    c=v(622.108,-1256.41,8.022),d=v(631.44,-1256.423,8.022),
    e=v(631.452,-1243.506,8.021),f=v(616.389,-1243.498,8.021),
    r=v(619.273,-1252.396,11.037),s=v(628.492,-1252.408,11.037),
    t=v(628.508,-1245.893,11.037),u=v(619.287,-1245.878,11.037),
    g=v(622.184,-1252.396,11.037);
  slope(a,b,g,r,16,pitch);tri(b,c,g,scoria);slope(c,d,s,g,19,slate);
  slope(d,e,t,s,17,scoria);slope(e,f,u,t,15,pitch);slope(f,a,r,u,16,slate);
  quad(r,s,t,u,felt);
  for(let [p,q]of [[a,r],[b,g],[c,g],[d,s],[e,t],[f,u],[r,s],[s,t],[t,u],[u,r]])capping(p,q,.82);
  for(let i=1;i<8;i++){
    const a=mix(r,s,i/8),b=mix(u,t,i/8);
    beam(a,b,.011,.022,hat,Z);
  }
  flasher(620.108,-1250.631,11.014,11.409,.074,flashing);
  flasher(624.844,-1251.986,11.03,11.479,.207,lead);
  B(623.817,-1249.512,11.02,624.877,-1249.431,11.166,flashing);
  B(623.771,-1249.489,11.022,623.864,-1248.741,11.231,flashing);
  vent(619.083,-1253.515,11.466,.572,.464,8.652);
  vent(628.286,-1254.96,11.598,.619,.479,8.567);
  vent(625.816,-1244.344,11.391,.561,.481,8.611);
  // A small south gable in the photo projects out of the hipped roof.
  const v0=v(622.648,-1256.394,8.031),v1=v(626.71,-1256.399,8.031),
    v2=v(624.682,-1256.393,9.865),v3=v(624.68,-1253.928,9.856);
  tri(v0,v1,v2,brown);tri(v1,v3,v2,pitch);tri(v0,v2,v3,scoria);
  for(const [a,b]of [[v0,v2],[v1,v2],[v2,v3]])capping(a,b);
  frame(624.26,625.094,-1256.446,8.266,9.123,.063,.087,trim);
  panel(624.305,625.059,-1256.437,8.312,9.067,blue);
  B(624.635,-1256.469,8.302,624.694,-1256.433,9.113,trim);
  B(624.28,-1256.465,8.721,625.071,-1256.437,8.783,trim);
  // East shed. The roof ends against the hip, leaving the service court open.
  const shed=rect(631.321,-1247.245,638.973,-1243.486);
  slab(shed,7.868,8.057,hat,felt);
  rim(shed,8.037,8.19,.122,flashing);
  for(let i=1;i<6;i++){
    const x=631.301+i*1.226;
    B(x,-1247.219,8.041,x+.027,-1243.512,8.067,hat);
  }
}

