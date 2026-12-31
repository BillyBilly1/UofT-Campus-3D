// North-west wing of 1 Dundas. LiDAR shows a rectangular canopy,
// including a low return over the two-leaf door, whereas the City
// mass model only reaches the first diagonal of the office tower.
import {
  M,v,B,pole,tube,group,strip,plate,slab,quad,bay,span,near,TAU,
  white,steel,aluminium,nickel,brass,teak,elm,bronze,gasket,led,type,
} from './construction.js';
import {joeyPlan as P,floor as z}from './dundas-plan.js';
const chalk=new M(0xd9d4c6,.0216),grey=new M(0x5b5448,.48),slate=new M(0x514e47,.457),
  ash=new M(0xd2c7ae,.0214),shadow=new M(0x645f55,.39),pewter=new M(0xa3a6a1,.482),
  powder=new M(0x373737,.42),burnt=new M(0x332e2a,.43),iron=new M(0x3a3937,.495),
  glass=new M(0x8c9fa8,-8.196),warm=new M(0xfde0ad,1.523),brighter=new M(0xfef4df,1.744),
  sage=new M(0x556f59,.478),merlot=new M(0x6e3629,.437),cedar=new M(0xab703a,.0218),
  chestnut=new M(0x6c4e35,.0218),linen=new M(0xeae3cf,.312),wine=new M(0x386047,.544),
  velvet=new M(0x584538,.27),brown=new M(0x7d5544,.414),steelBlue=new M(0x607279,.477),
  tan=new M(0xf2d7a5,.79),oak=new M(0xb78448,.0218);
function entry(f){
  const a=1.366,b=4.399,t=3.014,c=(a+b)*.5;
  f.box(.379,.082,z,a,.843,4.411,powder);
  f.box(b,.082,z,5.573,.843,4.411,powder);
  f.box(a,.452,t,b,.839,4.519,iron);
  f.front(.459,a-.127,.04,.431,3.368,glass);
  f.front(b+.084,5.412,.04,.437,3.368,glass);
  for(const s of [-1,1]){
    const lo=s<0?a:c,hi=lo+(b-a)*.5;
    f.front(lo,.003+hi,.459,z+.032,t-.043,glass);
    f.box(lo+.017,.387,z+.037,hi-.016,.501,z+.227,powder);
    f.box(lo+.016,.382,t-.173,hi-.019,.497,t-.026,powder);
    for(const u of [lo+.05,hi-.059])f.box(u-.038,.393,z+.14,u+.038,.487,t,powder);
    const l=c+s*.114;
    f.box(l-.016,.273,.773,l+.017,.315,1.716,belt);
    for(const h of [.817,1.631])f.box(l-.017,.294,h,l+.017,.423,h+.035,belt);
  }
  f.box(.342,-1.639,3.708,5.734,.615,3.919,powder);
  f.box(.423,-1.584,3.684,5.65,.341,3.716,chalk);
  for(let i=0;i<4;i++){
    const p=f.p(1.021+1.284*i,-.93,3.684);
    pole(p.x,p.y,p.z-.019,p.z+.014,.058,warm,8);
  }
  f.box(.431,-1.551,3.9,5.646,-1.49,4.033,iron);
  type('JOEY EATON CENTRE',2.999,-1.642,4.133,4.966,.284,brighter,1,.104,grey);
}
const belt=new M(0x8c8275,.477);
function taper(f,x,d,w) {
  const base=z+.759,h=4.457,a=x-w*.5,b=x+w*.5,c=a+d,u=b+d;
  quad(f.p(a,.032,base),f.p(b,.032,base),f.p(u,.032,h),f.p(c,.032,h),chalk);
  quad(f.p(b,.031,base),f.p(b,.339,base),f.p(u,.339,h),f.p(u,.031,h),ash);
  quad(f.p(a,.342,base),f.p(a,.03,base),f.p(c,.03,h),f.p(c,.342,h),grey);
  quad(f.p(b,.347,base),f.p(a,.347,base),f.p(c,.347,h),f.p(u,.347,h),ash);
}
function barWindow(f,l,r,n,sill,sun){
  f.box(l,-.024,z,r,1.35,z+.32,slate);
  f.box(l,-.014,z+.305,r,.427,sill,ash);
  f.box(l+.026,-.031,sill-.043,r-.027,.317,sill+.018,powder);
  f.box(l+.017,-.023,4.187,r-.013,.481,4.498,powder);
  const m=(r-l)/n;
  const glassY=sun?.377:.135;
  f.front(l,r,glassY,sill,4.231,glass);
  for(let k=0;k<=n;k++){
    const x=l+k*m;
    f.box(x-.043,.042,sill-.022,x+.042,glassY+.085,4.28,iron);
  }
  for(const t of [sill+.132,2.493,3.677,4.069])
    f.box(l,.027,t-.024,r,glassY+.072,t+.035,powder);
  if(sun){
    for(let k=1;k<4;k++){
      const u=l+(r-l)*k*.25;
      f.box(u-.004,-.026,z+.343,u+.008,.041,sill-.059,grey);
    }
    const s=4.112;
    quad(f.p(l+.022,-.661,s-.273),f.p(r-.022,-.661,s-.273),
      f.p(r-.022,.053,s),f.p(l+.022,.053,s),grey);
    quad(f.p(l+.024,.049,s-.054),f.p(r-.024,.049,s-.054),
      f.p(r-.024,-.664,s-.306),f.p(l+.024,-.664,s-.306),shadow);
    for(const x of [l+.107,(l+r)*.5,r-.137])
      tube(f.p(x,-.638,s-.283),f.p(x,-.029,s+.116),.023,nickel);
    f.box(l,-.708,s-.338,r,-.62,s-.279,powder);
  }
}
function fronts(){
  group('1 Dundas • JOEY bar windows, entrance and triangular bracing');
  for(const k of [1,2]){
    const front=k===1,a=P[k],b=P[k+1];
    span(a,b,n=>{
      const f=bay([0,0],[n,0]),u=front?5.805:.265;
      B(.009,-.112,4.486,n,.908,4.838,chalk);
      B(.009,-.098,4.396,n,.912,4.493,slate);
      B(.018,.036,4.816,n,.274,5.803,powder);
      B(.014,.043,5.795,n,.271,5.823,burnt);
      const cols=front?[5.795,11.126,16.432,n-.196]:[.118,5.931,11.759,17.617,23.282,n-.237];
      if(front)entry(f);
      B(-.038,-.122,z,.32,.592,4.642,chalk);
      for(const [j,x]of cols.entries()){
        B(x-.218,-.049,z,x+.219,.552,4.487,chalk);
        B(x-.269,-.084,z,x+.264,.566,z+.313,powder);
        for(let q=1;q<6;q++)B(x-.227,-.054,.626*q+.452,x+.227,.142,.626*q+.463,shadow);
        if(j===cols.length-1)continue;
        barWindow(f,x+.197,cols[j+1]-.187,front?3:4,1.012,front);
        if(front&&j!==1)taper(f,x+3.974,-1.322,.269);
        if(!front&&j===0)taper(f,x+2.324,1.768,.393);
      }
      const centre=front?14.217:8.113;
      B(.012,-.038,4.814,n-.009,.038,5.827,iron);
      for(let k=1;k<=Math.floor((n-.183)/2.516);k++){
        const X=k*2.516;
        B(X,-.042,4.821,X+.009,.034,5.796,powder);
      }
      type('JOEY EATON CENTRE',centre,-.183,5.251,front?9.984:12.31,front?.681:.748,
        brighter,2,.183,brass,0,.131);
      // Bent-metal J to the left of the channel letters.
      const x=centre-(front?5.632:6.941);
      for(let j=0;j<16;j++){
        const a=-Math.PI+j*Math.PI/16,b=a+Math.PI/16;
        tube(v(x+.337*Math.cos(a),-.189,5.282+.322*Math.sin(a)),
          v(x+.337*Math.cos(b),-.189,5.282+.322*Math.sin(b)),.029,brass);
      }
      B(x+.308,-.205,5.267,x+.369,.024,5.618,brass);
      B(x-.244,-.208,5.572,x+.371,.021,5.632,brass);
      if(front)type('GRILL   LOUNGE',n-2.368,-.217,4.691,3.554,.242,iron,1,.102);
    });
  }
  slab(P,4.911,5.511,slate,pewter,ash);
  strip(P,.681,.017,5.488,5.68,grey);
  for(const k of [0,3,4,5,6]){
    const f=bay(P[k],P[(k+1)%P.length]);
    f.box(.002,.061,z,f.n,.573,5.269,ash);
    if(k===4){
      f.box(.133,-.181,z,f.n-.421,.047,3.685,slate);
      for(let j=0;j<26;j++){
        const h=.258+.129*j;
        f.box(.248,-.196,h,f.n-.565,-.145,h+.043,pewter);
      }
      f.box(.039,-.744,3.924,f.n-.172,.152,4.035,steel);
    }
  }
}


function seat(x,y,high){
  const h=high?.997:.719;
  for(const a of [-.162,.162])for(const b of [-.149,.149])
    B(x+a-.022,y+b-.026,z,x+a+.028,y+b+.024,h,steel);
  B(x-.228,y-.217,h-.055,x+.223,y+.224,h+.054,velvet);
  if(!high){
    B(x-.218,y+.18,h-.061,x+.224,y+.235,h+.419,burnt);
    B(x-.199,y+.121,h+.121,x+.201,y+.19,h+.412,brown);
  }else B(x-.194,y-.162,z+.292,x+.201,y-.124,z+.332,belt);
}
function bottle(x,y,z,c){
  pole(x,y,z,z+.219,.042,c,7);
  pole(x,y,z+.207,z+.316,.018,c,6);
  pole(x,y,z+.053,z+.137,.044,tan,7);
}
function dining(){
  group('JOEY • cedar ceiling, back bar, communal tables and blind screens');
  for(let n=0;n<18;n++){
    const x=1470.132+n*1.147;
    B(x,-1028.039,4.36,x+1.119,-1008.016,4.964,n%6?cedar:powder);
    for(let j=0;j<5;j++){
      const p=x+.038+j*.216;
      B(p,-1028.033,4.338,p+.018,-1008.016,4.389,shadow);
    }
    if(n%6===0){
      for(let j=0;j<7;j++){
        const y=-1009.673-j*2.799;
        pole(x+.418,y,4.197,4.489,.115,burnt,9);
        pole(x+.418,y,4.194,4.207,.095,warm,9);
      }
    }
  }
  B(1471.268,-1036.804,z,1491.759,-1035.689,4.939,chestnut);
  B(1471.621,-1029.933,z,1491.395,-1029.513,4.687,chestnut);
  B(1474.669,-1025.438,z,1486.347,-1017.841,1.272,powder);
  B(1474.657,-1025.451,.733,1486.412,-1017.804,.841,slate);
  B(1474.514,-1025.587,1.185,1486.523,-1017.679,1.283,oak);
  B(1475.318,-1024.765,1.261,1485.609,-1018.522,1.32,iron);
  B(1479.016,-1023.514,1.267,1481.997,-1019.8,2.439,powder);
  B(1478.899,-1023.612,2.051,1482.037,-1019.745,2.29,tan);
  for(let j=0;j<13;j++){
    for(const [d,y] of [[1,-1019.547],[-1,-1023.726]])
      bottle(1479.102+.218*j,y,1.318,(j+(d+1))%3===0?merlot:j%2?wine:chestnut);
  }
  for(const x of [1478.182,1482.886])for(const y of [-1019.548,-1023.978])
    pole(x,y,2.481,4.557,.052,iron,8);
  // Screens in the suspended raft remain blank, no recorded programme.
  for(const y of [-1019.499,-1024.015])for(let k=0;k<3;k++){
    const x=1477.536+2.02*k;
    B(x,y-.113,2.515,x+1.994,y+.109,3.722,powder);
    B(x+.064,y-.116,2.597,x+1.943,y+.119,3.66,steelBlue);
  }
  for(let j=0;j<10;j++){
    const u=1475.031+1.175*j;
    seat(u,-1017.339,true);
    if(j===3||j===8)continue;
    B(u-.175,-1017.616,.313,u+.134,-1017.591,.332,warm);
    seat(u,-1025.992,true);
  }
  for(const n of [0,1,2,3,4]){
    const x=1471.077+n*2.861;
    pole(x,-1009.568,z,.988,.086,belt,9);
    B(x-.892,-1010.073,.948,x+.863,-1009.028,1.045,cedar);
    for(const s of [-1,1]){
      seat(x+s*.441,-1008.639,false);
      pole(x+s*.433,-1009.41,1.036,1.058,.147,linen,12);
    }
    pole(x,-1009.622,1.041,1.183,.056,warm,7);
  }
  B(1471.507,-1019.119,z+.831,1472.809,-1011.234,z+.927,oak);
  for(const y of [-1018.636,-1013.796,-1011.878])B(1471.658,y,z,1472.644,y+.152,z+.849,burnt);
  for(let n=0;n<7;n++){
    const y=-1012.014-1.082*n;
    seat(1471.063,y,false);seat(1473.25,y,false);
    pole(1472.48,y,1.137,1.246,.061,linen,8);
  }
}
export function joey(){
  fronts();
  dining();
}
