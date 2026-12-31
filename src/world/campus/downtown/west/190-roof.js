// The John and Stephanie gable fronts stop above the windows. The flat
// aggregate roof behind them runs to the inner return, not to the line
// of the balcony rails. Plant locations come from independent Ontario
// 2023 hits and the May 2025 aerial, with the Allied view for end shapes.
import {B,M,X,Y,Z,v,rodZ,rod,panel,quad,beam,div,span,plate,slab,rect,tau} from './craft.js';
import {aptDeck as z,eastWing} from './190-plan.js';
import * as c from './190-kit.js';

const roof=new M(0xafa89e,.0213),base=new M(0x8e8378,.0213),velour=new M(0x514b45,.32),
 tar=new M(0x706b63,.0213),chalk=new M(0xc6bcb0,.0213),dust=new M(0xa19b90,.0214),
 zinc=new M(0x97938f,.527),bright=new M(0xb1aaa4,.536),duct=new M(0xb4b1a9,.46),
 lead=new M(0x696768,.48),film=new M(0x4d5352,.38),band=new M(0x706865,.44),
 grit=new M(0x7b7168,.0214),chrome=new M(0xacaeae,.657),pale=new M(0xc7c7c0,.44);
function curb(p,q,d=.17,t=.291,h=.399){
  span(p,q,w=>{
    B(0,.007,z-.106,w,d,z+h,c.brick);
    B(.001,d-.005,z-.012,w-.003,t,z+h-.025,c.metal);
    B(-.019,-.026,z+h-.046,w+.023,t+.051,z+h+.023,c.high);
    B(-.017,-.039,z+h-.067,w+.026,.01,z+h+.01,c.low);
    for(let x=.528;x<w-.11;x+=1.264)
      B(x-.012,-.037,z+h-.017,x+.011,t+.054,z+h+.031,c.flashing);
  });
}
function deck(){
  const inside=[[.143,.438],[28.82,.438],[29.99,1.568],[29.99,30.801],
    [20.38,30.801],[20.38,24.781],[18.527,24.781],[18.527,18.877],
    [20.38,18.877],[20.38,15.502],[7.911,15.502],[7.911,12.496],[.143,12.496]];
  slab(inside,11.163,z-.084,c.dull,c.dull,c.ceil);
  // Tie the outer coping to the front apron without projecting the
  // deck through the sloping metal. The brick gables stand outboard.
  const carpet=[[.041,.419],[28.924,.419],[30.02,1.516],[30.02,30.871],
    [20.347,30.871],[20.347,24.862],[18.45,24.862],[18.45,18.789],
    [20.347,18.789],[20.347,15.569],[7.807,15.569],[7.807,12.588],[.041,12.588]];
  slab(carpet,z-.189,z,chalk,roof,base);
  for(let i=3;i<eastWing.length;i++){
    const a=eastWing[i],b=eastWing[(i+1)%eastWing.length];
    // Garden walls continue above the high windows below the flashing.
    if(i>=4&&i<=11)span(a,b,w=>{
      B(.003,.006,11.852,w-.001,.254,z-.069,c.row);
    });
    curb(a,b,.135,.236,i===3?.338:i===12?.249:.316);
    if(i===3){
      // The exposed western cap is wider than the coarse GDB shell.
      // Three survey tracks cluster on the leaf at t=30.93 to 31.02.
      B(20.298,30.866,12.648,30.424,31.012,12.712,c.flashing);
      B(20.293,30.992,12.621,30.429,31.019,12.705,c.low);
      for(let x=20.43;x<30.3;x+=1.127)B(x-.009,30.846,12.691,x+.008,31.02,12.731,c.high);
    }
  }
  // Roof-side faces of the green standing seams and the two stepped
  // brick peaks along Stephanie. The bedding course below the peak has
  // a visible cavity tray and flashing, as in the commercial roof view.
  for(const [[x,y],[a,b],cuts]of [
    [[0,0],[29.045,0],[[0,6.218],[11.656,29.046]]],
    [[29.045,0],[30.43,1.346],[[0,1.934]]],
    [[30.43,0],[30.43,1],[[1.346,6.371],[11.723,17.961],[23.491,30.896]]],
  ]){
    span([x,y],[a,b],()=>{
      for(const [l,r]of cuts){
        B(l,.404,z-.149,r,.478,z+.545,c.metal);
        B(l,.422,z-.017,r,.618,z+.051,c.low);
      }
    });
  }
  for(const [[x,y],[a,b],verts]of [
    [[0,0],[1,0],[[6.214,7.36,10.441,11.66]]],
    [[30.43,0],[30.43,1],[[6.369,7.423,10.62,11.731],[17.951,18.986,22.409,23.493]]],
  ]){
    span([x,y],[a,b],()=>{
      for(const [l,k,m,r]of verts){
        B(l,.204,11.69,r,.448,z+.132,c.brick);
        B(l,.397,z+.083,r,.472,z+.162,c.high);
        B(l,.413,z-.035,r,.644,z+.041,c.metal);
        B(k,.171,z+.094,m,.271,12.873,c.row);
      }
    });
  }
  // The maintenance strips are lighter than the gravel field.
  const runway=(x,t,r,s)=>{
    B(x,t,z-.016,r,s,z+.011,dust);
    const n=Math.ceil(Math.max(r-x,s-t)/1.46);
    for(let j=0;j<n;j++){
      const along=r-x>s-t;
      const a=along?div(j,n,x,r):x,b=along?t:div(j,n,t,s);
      const end=along?div(j+1,n,x,r):r,limit=along?s:div(j+1,n,t,s);
      B(a+.008,b+.005,z+.003,end-.006,limit-.009,z+.021,j%3===0?chalk:roof);
    }
  };
  runway(.364,4.322,29.657,4.693);runway(24.614,4.702,25.079,30.532);
  runway(14.736,4.707,15.084,14.02);runway(11.126,13.543,14.734,13.907);
}
function stairCap(){
  const l=7.782,r=11.239,a=12.809,b=15.601,h=14.321;
  B(l,a,z-.139,r,b,h-.064,c.row);
  B(l+.037,a+.079,h-.093,r-.049,b-.041,h-.051,base);
  for(let i=0;i<7;i++){
    const x=div(i,7,l+.102,r-.102);
    B(x,a+.132,h-.057,x+.021,b-.133,h-.044,tar);
  }
  for(const [x,t,u,s]of [[l-.031,a-.014,r+.021,a+.136],[l-.023,b-.131,r+.022,b+.039],
    [l-.014,a+.135,l+.131,b-.13],[r-.129,a+.135,r+.024,b-.13]])
    B(x,t,h-.134,u,s,h+.013,c.high);
  // Access from the flat roof on the long outside face.
  B(11.185,13.276,z-.016,11.269,14.332,h-.129,c.gun);
  B(11.264,13.315,z+.089,11.28,14.291,h-.174,c.metal);
  B(11.263,13.353,z+.044,11.304,14.266,z+.141,c.low);
  B(11.271,13.481,z+.849,11.315,13.697,z+.887,chrome);
  B(11.18,13.177,h-.169,11.562,14.435,h-.095,duct);
  B(l-.023,12.517,z-.113,11.454,12.837,z+.118,c.low);
  B(l+.074,12.535,z+.116,11.412,12.791,z+.152,c.high);
}
function plant(){
  // Boxed fan and duct with the distinct dark, downturned collector.
  const x=16.973,t=5.969,r=18.433,b=9.003,h=13.891;
  for(let a of [x+.187,r-.158]){
    B(a-.095,t-.164,z-.03,a+.094,b+.161,z+.182,tar);
    B(a-.039,t-.112,z+.167,a+.047,b+.137,z+.257,lead);
  }
  B(x,t,z+.238,r,b,h-.067,duct);
  B(x-.023,t-.043,h-.091,r+.039,b+.024,h,pale);
  B(x-.011,t-.015,z+.289,r+.017,t+.021,z+.347,film);
  for(let j=0;j<8;j++){
    const l=div(j,8,t+.028,b-.048),s=div(j+1,8,t+.028,b-.048);
    B(x-.012,l,z+.339,x+.01,s-.01,h-.177,j%3?zinc:bright);
    B(r-.022,l,z+.342,r+.016,s-.009,h-.142,j===2?band:zinc);
  }
  for(const y of [t+.31,t+1.297,t+2.807]){
    B(x-.028,y,z+.313,r+.028,y+.026,h+.009,bright);
  }
  for(let j=0;j<9;j++){
    B(x+.134,t-.043,z+.538+j*.076,r-.14,t+.003,z+.567+j*.076,lead);
    B(x+.157,t-.062,z+.549+j*.076,r-.174,t-.027,z+.571+j*.076,zinc);
  }
  // Individual panels on the casing under the hold-down straps.
  for(const [a,s]of [[t+.356,t+1.267],[t+1.362,t+2.786]]){
    B(x+.064,a,h-.005,r-.061,s,h+.009,bright);
    for(const u of [x+.097,r-.104]){
      B(u-.018,a,h+.005,u+.019,s,h+.026,lead);
      for(const y of [a+.051,s-.048])rodZ(u,y,h+.014,h+.039,.015,chrome,6);
    }
    for(let i=0;i<6;i++)B(r-.003,a+.083,z+.604+i*.065,r+.028,s-.063,z+.63+i*.065,film);
    B(x-.046,a+.067,z+.456,x-.009,a+.354,z+.744,lead);
    B(x-.049,a+.084,z+.476,x-.044,a+.339,z+.721,bright);
    B(x-.067,a+.101,z+.587,x-.044,a+.168,z+.606,chrome);
  }
  B(17.119,b-.144,z+.479,18.298,9.476,13.578,zinc);
  B(17.029,9.422,z+.194,18.361,9.548,13.557,duct);
  B(17.045,9.443,z+.153,18.34,10.482,12.661,tar);
  const x1=17.024,x2=18.371,y1=9.537,y2=10.489;
  const p=v(x1,y1,13.572),q=v(x2,y1,13.572),a=v(x1,y2,13.142),d=v(x2,y2,13.142);
  quad(p,q,d,a,bright);
  quad(a,d,v(x2,y2,12.642),v(x1,y2,12.642),film);
  quad(v(x1,y2,12.641),v(x1,y1,12.641),p,a,zinc);
  quad(v(x2,y1,12.641),v(x2,y2,12.641),d,q,zinc);
  for(let i=0;i<8;i++){
    const h=12.665+i*.055;
    B(x1+.047,y2-.027,h,x2-.042,y2+.019,h+.016,lead);
  }
  // Two separate low curb vents. The smaller one has a cylindrical
  // skirt. The wider one is the rectilinear cap shown in the roof view.
  B(15.262,12.553,z-.025,16.327,13.57,12.677,tar);
  B(15.411,12.699,12.658,16.211,13.431,12.896,zinc);
  B(15.232,12.513,12.875,16.348,13.573,12.983,pale);
  B(16.616,14.048,z-.014,17.609,14.963,z+.162,tar);
  rodZ(17.133,14.518,z+.124,13.177,.359,duct,16);
  rodZ(17.133,14.518,13.124,13.208,.382,lead,16);
  B(16.71,14.14,13.166,17.535,14.917,13.363,bright);
  for(const [u,t,h]of [[10.19,10.204,.413],[11.047,10.149,.392],[10.39,5.542,.195],
    [10.249,7.538,.328],[11.877,7.89,.427],[21.084,14.967,.213],[23.567,7.698,.425],
    [26.413,25.464,.442],[21.814,25.001,.348],[24.011,8.744,.433],[23.137,21.62,.239]]){
    B(u-.188,t-.198,z-.017,u+.188,t+.203,z+.041,tar);
    rodZ(u,t,z+.029,z+h-.101,.105,band,10);
    rodZ(u,t,z+h-.107,z+h-.037,.123,lead,10);
    rodZ(u,t,z+h-.044,z+h,.136,zinc,10,.096);
  }
}
export function roof190(){
  c.aptGroup('terrace cutbacks, stair tower, roof plant and relief vents',()=>{
    deck();stairCap();plant();
  });
}
