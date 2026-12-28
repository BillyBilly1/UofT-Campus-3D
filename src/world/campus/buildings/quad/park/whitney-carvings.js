// Charles Adamson's twelve carved limestone figures are attached to
// ribs of the façade. The standing pairs and four seated corner reliefs
// were part of the tower design. These shapes are entirely static.
import { M,quad,tri,rod,pair } from '../../park-east/common.js';
import { shell,edge,bed,jamb,pilaster,band,hood,florets } from './whitney-stone.js';
const rock=new M(0xb1a99c,.0216),pale=new M(0xbeb5a7,.0216),under=new M(0x776e65,.0216);
function carve(f,x,z,d,k=1){
  const p=(u,t,b)=>f.at(x+k*u,z+k*t,d+k*b);
  const part=(rings,material=rock,n=8)=>{
    const along=(row,i)=>{
      const [w,h,u,t,b,fold=0]=row,a=i*Math.PI*2/n;
      return p(u+w*Math.cos(a),t,b+h*Math.sin(a)+fold*Math.cos(4*a));
    };
    for(let i=0;i<n;i++){
      for(let j=1;j<rings.length;j++){
        const low=rings[j-1],high=rings[j];
        quad(along(low,i),along(low,i+1),along(high,i+1),along(high,i),material);
      }
      for(const [q,r] of [[0,1],[rings.length-1,-1]]){
        const a=rings[q];
        tri(along(a,i),p(a[2],a[3],a[4]),along(a,i+r),material);
      }
    }
  };
  const vein=(a,b,t,mat=rock,r=t)=>rod(p(...a),p(...b),k*t,mat,6,k*r);
  function head(level,shift,hat){
    part([[.073,.109,shift,level,.215],[.149,.157,shift,level+.112,.208],
      [.153,.159,shift,level+.261,.196],[.103,.113,shift,level+.336,.179]],pale);
    for(const s of pair){
      vein([shift+s*.109,level+.182,.313],[shift+s*.012,level+.196,.37],.022,rock);
      vein([shift+s*.091,level+.153,.335],[shift+s*.043,level+.159,.346],.012,under);
    }
    vein([shift,level+.182,.342],[shift-.012,level+.103,.382],.017,pale,.031);
    vein([shift-.047,level+.056,.356],[shift+.057,level+.058,.338],.012,jamb);
    if(hat==='cap'){
      vein([shift,level+.269,.194],[shift,level+.3,.194],.219,pale,.266);
      vein([shift,level+.301,.194],[shift,level+.417,.195],.182,rock,.124);
    }else if(hat==='board'){
      for(const s of pair)tri(p(shift+.273*s,level+.254,.229),
        p(shift,level+.284,.402),p(shift,level+.431,.186),bed);
    }else vein([shift,level+.279,.179],[shift,level+.342,.166],.166,rock,.117);
  }
  return {p,part,head,vein};
}
function standing(f,x,z,subject) {
  const coat=subject==='law'||subject==='education',hat=subject==='mining'||
    subject==='labour'||subject==='forestry'?'cap':subject==='education'?'board':'';
  const {p,part,head,vein}=carve(f,x,z,.334,1.369);
  f.ledge(x-.402,x+.402,z-.249,z+.067,.09,.961,pilaster);
  for(const s of pair){
    const a=s*.116;
    part([[.109,.174,a,.036,.243],[.085,.148,a,.167,.247],
      [.071,.091,a,.244,.176],[.097,.109,a,.531,.189],[.122,.125,a,.816,.171]],rock,6);
  }
  part([coat?[.323,.281,0,.222,.157,.039]:[.227,.203,0,.741,.123],
    [.221,.219,0,.836,.147,.027],[.194,.144,-.01,1.013,.139],
    [.257,.179,0,1.284,.159,.02],[.268,.157,0,1.4,.137],
    [.093,.074,.017,1.499,.153]],pale,10);
  for(const s of pair){
    const hand=s>0||subject==='mining'||subject==='forestry';
    const q=hand?[s*.097,1.117,.441]:[s*.278,.828,.244];
    vein([s*.223,1.341,.146],[s*.273,1.082,.228],.113,rock,.095);
    vein([s*.273,1.082,.228],q,.093,pale,.062);
    vein(q,[q[0]*.911,q[1]-.074,q[2]+.024],.068,rock,.051);
    if(coat)vein([s*.196,.252,.367],[s*.073,1.279,.331],.027,pale,.011);
  }
  head(1.428,.017,hat);
  if(subject==='farming'){
    for(let j=-3;j<=3;j++){
      const a=.139+.062*j;
      vein([a,.596,.478],[.172,1.113,.438],.029,pale,.023);
      vein([.172,1.116,.438],[a,1.313-.019*Math.abs(j),.477],.028,rock,.051);
    }
  }else if(subject==='forestry'){
    vein([.262,.522,.364],[-.219,1.427,.362],.041,rock);
    vein([-.339,1.268,.396],[-.114,1.437,.391],.086,pale,.049);
  }else if(subject==='education'||subject==='law'){
    quad(p(-.211,1.192,.422),p(-.104,.938,.411),p(.072,.958,.432),p(.128,1.179,.436),bed);
    vein([.096,.963,.446],[.119,1.221,.427],.024,pale);
  }else if(subject==='mining'||subject==='labour'){
    vein([.025,.237,.395],[.018,1.161,.427],.044,pale);
    vein([-.163,.666,.397],[.241,.689,.391],.113,bed,.076);
  }else if(subject==='health'){
    vein([.165,.451,.407],[.135,1.407,.382],.036,pale);
    for(let j=0;j<4;j++)vein([.116,.613+j*.141,.439],[.194,.709+j*.141,.441],.016,bed);
  }else{
    vein([-.259,.631,.411],[-.122,1.089,.393],.087,rock,.081);
  }
}
export function adamsonPair(f,mid,side) {
  // West and south were read from the close views. The order at the
  // other two sides is inferred from the remaining pairs.
  const subjects=[['farming','forestry'],['law','education'],['labour','mining'],['health','finance']][side];
  for(const [k,s] of pair.entries()){
    const x=mid-s*2.214;
    f.ledge(x-.417,x+.417,39.837,41.326,-.018,.636,pilaster);
    f.ledge(x-.247,x+.247,39.89,40.492,.629,.652,jamb);
    hood(f,x,40.485,.246,.228,.733,.092);
    florets(f,x-.161,x+.161,40.552,.715,1,.278);
    standing(f,x,41.249,subjects[k]);
  }
}
export function cornerCarving(f,which){
  const x=f.width/2,w=.744;
  f.ledge(x-w,x+w,60.807,62.586,-.119,.336,pilaster);
  f.ledge(x-.586,x+.586,61.144,62.344,.332,.376,bed);
  florets(f,x-.446,x+.446,61.776,.378,1,.858);
  band(f,x-.779,x+.779,62.427,.647,.324);
  const {p,part,head,vein}=carve(f,x,62.523,.117,1.479);
  part([[.376,.313,0,.041,.239,.028],[.309,.276,-.074,.289,.199,.041],
    [.342,.31,-.041,.513,.259,.027],[.232,.156,.009,.637,.163,.037],
    [.223,.19,0,.886,.161],[.294,.158,.02,1.113,.138],[.118,.071,.013,1.212,.127]],rock,10);
  for(const s of pair){
    const k=which%2?s:-s;
    vein([s*.222,1.049,.117],[s*.261,.792,.208],.083,pale,.098);
    vein([s*.261,.792,.208],k>0?[s*.115,1.083,.391]:[s*.293,.676,.322],.075,pale,.064);
    vein([s*.179,.501,.539],[s*.264,.097,.464],.037,pale,.06);
  }
  if(which===2||which===3){
    vein([-.374,.457,.366],[-.373,.663,.382],.169,rock,.118);
    vein([-.32,.576,.377],[-.364,.603,.527],.069,pale,.045);
  }else{
    vein([.283,.273,.373],[.22,.961,.322],.042,pale);
    vein([.127,.834,.394],[.31,.853,.395],.04,edge);
  }
  head(1.143,.031,'');
}
