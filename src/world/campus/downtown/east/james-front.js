// Eaton Centre west wall from 184 (23:41, 23:44, 23:57 and 24:04).
// Upper walls are offset from building parts 964837794 / 964837791.
// Rounded upper setback and the six service edges use City survey IDs.
import {jamesWalk} from './patio-grade.js';
import {standards} from './rotunda-plan.js';
import {
  v,B,M,group,tri,quad,slab,plate,strip,bay,span,disk,steel,aluminium,led,
  gasket,nickel,white,concrete,brass,vision,sides,curtain,ccw,pole,tube,near,
  between,inset,stations,emitter,type,TAU,
} from './construction.js';
import {indigo,yoga} from './james-plan.js';
import {survey} from './south-survey.js';
import {cross,westDoor} from './south-plan.js';
import {ring} from './navigation.js';
const panel=new M(0xc8c3bb,.0216),ash=new M(0xe6e2db,.381),seal=new M(0x353c3f,.441),
  split=new M(0x62676a,.489),epdm=new M(0xaca9a5,.0214),tar=new M(0x817d78,.0214),
  satin=new M(0x979b9b,.491),fog=new M(0xb5bfbe,.49),snow=new M(0xe9e6dc,.43),
  clear=new M(0x82969c,-7.91),storm=new M(0x4e6579,-7.486),steelGlass=new M(0x7394a9,-8.182),
  ice=new M(0x88a6b1,-7.688),shade=new M(0x26333e,.483),marble=new M(0xd4cfc4,.0212),
  dim=new M(0x485264,.367),charcoal=new M(0x2c2f36,.453),cool=new M(0xaba398,.39),
  gold=new M(0xeac283,1.542),indigoFace=new M(0x141d71,.43),indigoEdge=new M(0x101b50,.44),
  red=new M(0xa60c39,.482),paper=new M(0xf1ece6,1.073),
  umber=new M(0x805848,.0216),clay=new M(0x754c3f,.0216),brindle=new M(0x906353,.0216),
  lamp=new M(0xffefdb,1.439),grey=new M(0x8f8c87,.0216);
const A=stations(indigo.slice(1),5),S=stations(yoga.slice(0,8),5);
// Each text run has tangent, tint and relief of its own. Long text is
// split at measured panel joints, so the two end glyphs do not float.
function sign(a,b,text,m,d,h,w,size,index=3,edge=m){
  span(a,b,L=>type(text,L*.5,d,h,Math.min(w,L-.021),size,m,index,.071,edge));
}
function bayGlass(f,t,d,north,last){
  const high=north?13.224:8.956;
  f.box(-.078,.749,-.613,f.n+.077,.972,high+.116,shade);
  f.box(-.052,-.017,-.683,f.n+.031,.967,.281,grey);
  const gap=0.219;
  for(const [z,Z]of [[.285,3.597],[4.068,8.806],...(north?[[9.946,13.224]]:[])]){
    const count=last?3:4;
    for(let k=0;k<count;k++){
      const x=k*f.n/count,u=x+f.n/count;
      const m=z<1?clear:z>9?steelGlass:north?storm:k===1?storm:ice;
      f.front(x+.018,u-.017,.049,z,Z,m);
      f.box(x-.024,-.046,z,x+.024,.188,Z,satin);
      f.box(x-.009,-.061,z,x+.009,-.034,Z,split);
      f.front(x+.02,u-.02,.723,z,Z,z<1?(north&&t<3?cool:t>2&&k===0?charcoal:dim):
        z>9?k%2?shade:dim:(t+2*k)%5===1?seal:shade);
      if(z<1){
        f.box(x+.082,.237,3.257,u-.064,.671,3.293,panel);
        if((t+k)%3===1)f.box(x+.193,.308,3.222,u-.134,.422,3.261,lamp);
        if(north&&t<3)f.box(x+.038,.219,.472,u-.023,.257,2.171,ash);
        if(!north&&k%2===1)f.box(x+.031,.304,.377,u-.046,.377,2.484,cool);
      }else if(z>9){
        f.box(x+.164,.305,z+.037,u-.168,.421,z+.115,ash);
        if(k===0||k===2)f.box(x+.131,.283,z+.217,x+.373,.597,Z-.122,split);
      }else{
        for(let j=0;j<3;j++){
          const b=z+.668+j*1.26;
          f.box(x+.056,.447,b,u-.056,.647,b+.05,t===0?grey:charcoal);
        }
      }
    }
    for(const k of z<1?[.739,2.666,3.131]:z>9?[10.586,12.575]:[4.383,5.326,6.724,7.214,8.472]){
      f.box(.014,-.039,k,f.n-.009,.114,k+.036,satin);
      f.box(.009,-.047,k+.035,f.n-.012,.014,k+.052,seal);
    }
  }
  f.box(-.013,.118,3.541,f.n+.022,.818,4.146,panel);
  f.box(-.016,.138,8.776,f.n+.011,.831,9.994,seal);
  if(last)f.box(f.n-.031,-.049,.262,f.n+.042,.285,high,satin);
  if(north){
    f.box(-.083,.067,12.949,f.n+.048,.978,13.597,seal);
    f.box(-.03,-.161,13.176,f.n+.056,.35,13.763,panel);
    for(let j=0;j<4;j++){
      const x=.093+j*f.n/4;
      f.box(x,-.472,12.788,x+.041,.351,12.861,steel);
      f.box(x,-.51,12.822,x+.045,-.318,13.105,satin);
    }
  }else{
    f.box(-.019,-.064,9.833,f.n+.047,.131,9.981,ash);
    f.box(-.016,-.057,12.954,f.n+.043,.114,13.128,satin);
    f.box(-.057,-.015,9.887,.054,.108,13.017,ash);
    tube(f.p(.052,.019,12.948),f.p(.062,.526,9.792),.026,steel,6);
    if(last)f.box(f.n-.058,-.014,9.844,f.n+.056,.139,13.064,ash);
  }
}
function redRoundel(a,b){
  const f=bay(a,b),c=f.n*.453;
  const at=(r,i,u)=>f.p(c+Math.cos(i*TAU/36)*r,u,9.393+Math.sin(i*TAU/36)*r);
  for(let k=0;k<36;k++){
    const l=at(.793,k,-.645),r=at(.793,k+1,-.645);
    tri(f.p(c,-.645,9.393),l,r,red);
    quad(l,at(.793,k,-.533),at(.793,k+1,-.533),r,red);
    tube(l,r,.011,paper,5);
  }
  // Thin continuous white outline observed on the storefront disk.
  for(const s of [-1,1]){
    const p=(x,h)=>f.p(c+x*s,-.682,9.393+h);
    const line=[[0,.533],[.093,.524],[.177,.461],[.222,.364],[.224,.211],[.19,.062],
      [.139,-.082],[.107,-.226],[.131,-.352],[.239,-.428],[.358,-.42],[.474,-.335]];
    for(let j=1;j<line.length;j++)tube(p(...line[j-1]),p(...line[j]),j<5?.069:.053,paper,8);
  }
}
function facade(line,north){
  for(const [z,h,a,b,m] of [
    [3.568,4.017,.38,-.324,panel],[3.524,3.628,.099,-.366,ash],
    [3.997,4.079,.16,-.319,seal],[8.799,9.938,.592,-.426,panel],
    [8.731,8.836,.198,-.457,ash],[9.921,10.001,.184,-.459,satin]]){
      strip(line,a,b,z,h,m);
  }
  if(north){
    strip(line,.483,-.411,13.126,13.197,seal);
    strip(line,.135,-.499,13.075,13.119,satin);
  }
  for(let j=0;j<line.length;j++){
    const [x,y]=line[j];
    if(j<line.length-1){
      const q=bay(line[j],line[j+1]);bayGlass(q,j,0,north,j===line.length-2);
      for(const k of [.227,.729]){
        const a=q.p(q.n*k,-.117,3.481);
        pole(a.x,a.y,3.463,3.558,.067,lamp,9);
      }
    }
    if(j===0||j===line.length-1){
      pole(x,y,-.566,9.929,.207,ash,14);
    }else{
      pole(x,y,-.562,8.865,.262,ash,16);
      for(const h of [-.187,.233,3.44,4.118,8.605])pole(x,y,h,h+.111,.273,panel,16);
      if(north)pole(x,y,9.853,13.245,.086,ash,10);
    }
  }
  if(north){
    sign(line[0],line[1],'Indigo',indigoFace,-.509,9.532,3.343,1.373,3,indigoEdge);
    sign(line[1],line[2],'Books',indigoFace,-.504,9.423,3.157,.809,3,indigoEdge);
    sign(line[2],line[3],'Music',indigoFace,-.492,9.406,3.227,.803,3,indigoEdge);
    sign(line[3],line[4],'& Café',indigoFace,-.496,9.407,3.163,.833,3,indigoEdge);
    const f=bay(line[3],line[4]);
    sign(line[3],line[4],'ARITZIA',gold,-.426,3.822,3.236,.487,0,brass);
  }else{
    redRoundel(line[1],line[2]);
    span(line[2],line[3],L=>type('lulu',L-1.258,-.537,9.424,2.388,.865,white,2,.089,satin));
    span(line[3],line[4],L=>type('lemon',1.658,-.542,9.424,3.232,.865,white,2,.093,satin));
  }
}
function sideWall(a,b,north){
  const f=bay(a,b),w=f.n,h=north?13.811:8.737;
  f.box(.034,.137,-.458,w,.731,h,umber);
  const bottom=north?9.184:7.488;
  for(let i=0;i<Math.ceil(w/.671);i++){
    const u=i*.671,r=Math.min(w,u+.665);
    if(r-u<.015)continue;
    for(let j=0;j<18;j++){
      const q=.566+j*(bottom-.572)/18;
      f.box(u,.087,q,r,.156,q+(bottom-.572)/18-.007,(i+3*j)%9<2?clay:(i*5+3*j)%11<3?brindle:umber);
    }
  }
  f.box(.013,.074,-.588,w,.21,.579,grey);
  f.box(0,-.05,3.576,w,.216,3.84,panel);
  if(north){
    f.box(0,-.071,9.081,w,.229,9.421,panel);
    f.box(0,-.105,10.516,w,.094,11.727,seal);
    const n=Math.ceil(w/1.085);
    for(let j=0;j<n;j++){
      const l=j*w/n,r=l+w/n;
      f.box(l,-.127,10.568,r,-.092,11.624,storm);
      f.box(l,-.182,10.549,l+.052,.042,11.645,nickel);
    }
    f.box(0,-.171,12.922,w,.218,13.413,satin);
    f.box(0,-.181,13.108,w,.22,14.16,grey);
  }else{
    f.box(0,-.162,7.27,w,.183,7.466,grey);
    f.box(0,-.149,7.479,w,.112,8.44,seal);
    for(let i=0;i<8;i++)f.box(0,-.179,7.51+i*.112,w,.114,7.557+i*.112,split);
  }
  f.box(0,-.123,.154,.197,.683,h,steel);
}
function serviceRoof(){
  // Trace the upper edge separately from the shopfront. The shelf is a
  // sloping sheet between the upper rectangular enclosure and the
  // lower bowed glazing. A single depth-extrusion would erase it.
  const p=survey[142457];
  const inside=stations(p.slice(0,45).reverse(),30);
  const outside=stations(A,30);
  for(let j=0;j<30;j++){
    const q=v(...outside[j],13.385),r=v(...outside[j+1],13.385);
    const a=v(...inside[j],14.104),b=v(...inside[j+1],14.104);
    quad(q,r,b,a,j%5?panel:epdm);
    if(j%2===0)tube(q,a,.027,satin,6);
  }
  const cover=[indigo[0],...A,...inside.slice().reverse(),[1473.52,-1282.607]];
  // The stepped flat roof is at 14.16 m in the 2023 point cloud.
  slab(p,13.812,14.148,epdm,panel,split);
  strip(p,.114,-.053,14.091,14.296,satin,grey,satin,true);
  const ret=[...ccw(p)];
  for(let k=0;k<ret.length;k++){
    const a=ret[k],b=ret[(k+1)%ret.length];
    if(a[1]<-1283&&b[1]<-1283&&a[0]<1492&&b[0]<1492)continue;
    if(a[0]<1474.09&&b[0]<1474.09)continue;
    curtain(a,b,8.047,13.833,panel);
  }
  for(const [id,h]of [[142455,15.614],[142456,15.222],[142458,15.188],[142460,17.105],[142464,17.54]]){
    const poly=survey[id];
    slab(poly,14.122,h,ash,concrete,null);
    strip(poly,.078,-.018,h-.104,h+.041,satin,split,steel,true);
    const a=poly[0],b=poly[1],f=bay(a,b);
    if(id===142456||id===142458){
      for(let j=0;j<7;j++)f.box(.076,-.071,14.339+j*.088,f.n-.074,.153,14.37+j*.088,nickel);
      const c=between(poly[0],poly[2],.5);
      pole(...c,h,h+.021,.386,seal,18);
      pole(...c,h+.021,h+.075,.081,nickel,10);
      for(let j=0;j<5;j++){
        const u=j*TAU/5;
        tube(v(...c,h+.057),v(c[0]+Math.cos(u)*.329,c[1]+Math.sin(u)*.329,h+.058),.036,split,6);
      }
    }
  }
  // The silver air-handler rectangle can be traced north and west of
  // the parapet, including the two return sections at its east end.
  B(1495.581,-1275.023,14.122,1502.996,-1262.296,17.806,panel);
  B(1495.511,-1275.114,17.766,1503.049,-1262.276,17.929,satin);
  B(1501.347,-1287.768,14.105,1503.019,-1275.099,16.823,panel);
  B(1495.517,-1276.008,14.126,1501.411,-1275.067,16.706,ash);
  for(let j=0;j<3;j++){
    const y=-1264.072-j*3.717;
    strip([[1495.628,y],[1502.939,y]],.037,-.036,17.918,18.019,split);
  }
  for(let i=0;i<10;i++)for(let j=0;j<5;j++){
    if(i>0&&i<9&&j>0&&j<4)continue;
    const x=1483.884+i*1.105,y=-1271.822+j*1.508;
    B(x-.317,y-.276,14.136,x+.269,y+.261,14.386,grey);
    B(x-.263,y-.231,14.376,x+.23,y+.208,14.424,seal);
  }
  B(1503.025,-1289.418,14.034,1511.469,-1263.56,27.668,panel);
  B(1502.923,-1289.419,27.658,1511.499,-1263.512,27.782,epdm);
  for(let j=0;j<12;j++){
    const y=-1288.257+j*2.132;
    B(1503.164,y,27.765,1511.349,y+.058,27.886,grey);
    B(1502.946,y,14.219,1503.076,y+.137,27.72,satin);
  }
  B(1502.987,-1297.811,14.105,1512.118,-1289.39,21.823,panel);
  B(1502.973,-1297.842,21.803,1512.143,-1289.361,21.939,epdm);
  B(1503.107,-1318.78,8.233,1512.369,-1306.664,20.118,panel);
  B(1503.074,-1318.789,20.109,1512.409,-1306.637,20.285,epdm);
  const south=[[1488.593,-1306.569],[1504.077,-1306.583],[1504.19,-1318.731],[1478.381,-1318.752],
     [1478.376,-1324.534],yoga.at(-1),...S.slice(0,-1).reverse()];
  slab(south,8.05,8.238,epdm,panel,tar);
  strip(south,.116,-.031,8.217,8.404,satin,grey,steel,true);
}
// Smaller groin running west from the main roof, crown 19.48 m.
function transverse(){
  const t=cross[3],b=cross[1],u=(t+b)*.5,r=(t-b)*.5;
  const P=(x,j,H=0)=>{
    const a=j*Math.PI/16;
    return v(x,u-r*Math.cos(a),14.65+4.819*Math.sin(a)+H);
  };
  for(let i=0;i<8;i++){
    const x=westDoor+(1512.544-westDoor)*i/7;
    const l=westDoor+(1512.544-westDoor)*(i-1)/7;
    for(let j=0;j<16;j++){
      const a=P(x,j),b=P(x,j+1);
      tube(a,b,.091,seal,7);
      tube(P(x,j,-.431),P(x,j+1,-.431),.046,nickel,6);
      tube(a,P(x,j+1,-.431),.033,steel,6);
      if(!i)continue;
      const A=P(l,j),B1=P(l,j+1);
      quad(A,a,b,B1,j%5===1?steelGlass:ice);
      quad(P(l,j,-.023),P(l,j+1,-.023),P(x,j+1,-.023),P(x,j,-.023),clear);
      tube(A,a,.044,satin,6);
      tube(P(l,j,-.165),P(x,j,-.165),.029,steel,5);
      tube(P(l,j,-.423),P(l,j,-.134),.022,steel,5);
    }
  }
  for(const s of [-1,1]){
    const y=s>0?t:b,low=s>0?13.744:8.068;
    for(let i=0;i<8;i++){
      const x=westDoor+(1512.551-westDoor)*i/8,u=westDoor+(1512.551-westDoor)*(i+1)/8;
      const a=v(x,y,low),b=v(u,y,low),c=v(u,y,14.717),d=v(x,y,14.717);
      quad(a,b,c,d,storm);quad(d,c,b,a,ice);
      tube(a,d,.07,satin,6);tube(a,b,.082,steel,7);tube(d,c,.095,satin,7);
      if(s<0){
        tube(a,c,.041,split,6);tube(v(x,y,11.817),v(u,y,11.817),.041,silver,6);
      }
    }
    const x=1512.511;
    B(x-.097,y-.113,4.312,x+.137,y+.115,21.979,panel);
  }
  for(const x of standards){
    for(const y of [-1297.626,-1306.376]){
      const f=jamesWalk(x);
      pole(x,y,f-.037,4.117,.306,ash,24);
      pole(x,y,f-.029,f+.119,.324,seal,24);
      pole(x,y,f+2.051,f+2.139,.322,silver,24);
      for(let j=1;j<13;j++)pole(x,y,f+.071+j*.149,f+.078+j*.149,.313,grey,22);
      for(let j=0;j<25;j++){
        const u=2*Math.PI*j/25;
        pole(x+.306*Math.cos(u),y+.306*Math.sin(u),f+.113,f+2.057,.004,grey,5);
      }
      pole(x,y,4.032,14.719,.197,ash,17);
    }
  }
}
const silver=satin;
export function jamesFront(){
  group('CF west • Indigo, Aritzia and lululemon faceted arcs');
  facade(A,true);facade(S,false);
  sideWall(indigo[0],indigo[1],true);sideWall(yoga[7],yoga[8],false);
  group('Indigo upper lease and stairwells 142455–58, 460 and 464');
  serviceRoof();transverse();
}

