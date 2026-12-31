// The sill and mullion schedule comes from #164 at 146, 149, 157 and
// 160 seconds. The two intermediate floors have different corner
// treatments. Office partitions and blind depths behind them are inferred.
import {M,v,B,section,panel,pole,rod,iron,tin,zinc,windowGlass} from '../spadina-south/kit.js';
import {brick,concrete} from '../buildings/china-blocks.js';
import {width as W} from './bank-plan.js';
const cocoa=brick(0x813d35),red=brick(0x8f4438),cap=brick(0x873e33),
      black=new M(0x312d2e,.383),aluminium=new M(0x726f6d,.4),
      lintel=new M(0x5d3830,.271),rubber=new M(0x201f22,.224),
      back=new M(0x433736,.217),shade=new M(0x9a9790,.29),old=concrete(0xbbafa2),
      cloth=new M(0xb5aea4,.146),grit=new M(0xaca697,.352),lid=new M(0xd4cdbe,.31);
const lower=[
 [0,1.582,1,0],[2.215,5.776,3,0],[6.414,10.119,3,0],
 [10.786,14.659,3,0],[15.293,19.39,3,0],[20.017,24.298,3,0],[24.939,W,1,0]
];
const upper=[
 [2.09,5.846,4,1],[6.397,10.128,4,2],[10.742,14.689,4,1],
 [15.329,19.485,5,2],[20.068,24.325,4,1]
];
// Brackets return into the sill. Exterior grilles face the street.
function conditioner(u,z,w){
  for(const p of [u-w*.356,u+w*.356]){
    B(p-.025,-.347,z-.027,p+.025,.244,z+.021,black);
    rod(v(p,-.303,z-.031),v(p,.017,z-.274),.015,aluminium,5);
  }
  B(u-w/2,-.327,z+.021,u+w/2,.347,z+.472,grit);
  B(u-w/2-.019,-.341,z+.469,u+w/2+.021,.29,z+.499,lid);
  B(u-w*.42,-.334,z+.065,u+w*.289,-.32,z+.423,rubber);
  for(let k=0;k<9;k++){
    const t=z+.081+k*.038;
    B(u-w*.406,-.346,t,u+w*.283,-.333,t+.011,aluminium);
  }
  for(let j=0;j<3;j++){
    const x=u+w*(.334+.038*j);
    B(x,-.335,z+.117,x+.009,-.322,z+.368,black);
  }
}
function band(l,r,n,a,b,ac=0,office=false,show=0){
  const w=(r-l)/n;
  const p=a+(office?.756:.873);
  B(l,.168,a-.024,r,1.486,a+.045,old);
  B(l,-.098,a-.055,r,.224,a+.012,black);
  B(l,.078,b-.056,r,.222,b+.032,rubber);
  B(l,-.017,b+.005,r,.15,b+.064,lintel);
  if(show===0){
    B(l,.263,b-.019,r,1.852,b+.043,shade);
    B(l,1.822,a-.02,r,1.955,b+.043,back);
    for(const x of [l+.003,r-.029])B(x,.184,a,x+.026,1.876,b,back);
  }
  for(let i=0;i<=n;i++){
    const u=l+i*w;
    B(u-.037,.053,a,u+.037,.217,b,black);
    B(u-.013,.037,a,u+.015,.056,b,aluminium);
    if(!i)continue;
    const x=u-w+.031,y=u-.031;
    panel(x,y,.121,a+.041,p-.018,windowGlass);
    panel(x,y,.121,p+.018,b-.048,windowGlass);
    B(x,.074,p-.022,y,.161,p+.018,black);
    B(x,.083,a+.012,y,.188,a+.056,rubber);
    if(office){
      const drop=(ac===i?.517:.316)+(i%3)*.122;
      const top=b-.08,bottom=a+drop;
      B(x,.306,bottom,y,.347,top,cloth);
      for(let j=0;j<6;j++){
        const s=x+.062+(y-x-.101)*j/6;
        B(s,.291,bottom,s+.014,.312,top,shade);
      }
      B(x,.283,bottom-.02,y,.348,bottom+.016,tin);
      B(x,.418,a+.063,y,.679,a+.109,shade);
      if(ac===i)conditioner((x+y)/2,a+.09,Math.min(.768,w-.056));
    }else if(i%2===1&&show===0){
      B(x+.077,1.157,a+.073,y-.097,1.632,a+.212,new M(0x755948,.3));
      B(x+.193,1.423,a+.217,y-.179,1.474,a+.527,black);
      B(x+.208,1.416,a+.23,y-.192,1.425,a+.514,new M(0x526069,.431));
    }
  }
}
function row(data,a,b,office){
  let pos=office?1.516:0;
  for(const [l,r,n,ac] of data){
    if(l>pos)B(pos,0,a,l,.324,b,cocoa);
    const edge=l<.056||r>W-.037;
    band(l,r,n,a,b,ac,office,edge?1:0);
    if(edge)B(l,2.651,a-.046,r,2.735,b+.065,back);
    pos=r;
  }
  if(office)B(pos,0,a,W-1.691,.324,b,red);
}
function corner(west){
  // Return glazing extends along both alleys. The third-floor corner
  // instead steps back under an exposed flat soffit.
  const l=west?W-1.691:0,r=west?W:1.516;
  B(l,1.377,8.324,r,1.573,10.583,cocoa);
  B(l,.031,8.331,r,1.409,8.402,lintel);
  B(l,.027,10.524,r,1.413,10.553,old);
  // Returned metal hem of the overhang. Neither alley has a bare
  // slot between the soffit board and the front cap.
  B(l,-.046,10.506,r,.099,10.561,black);
  const edge=west?r:l;
  B(edge-.021,-.037,10.503,edge+.023,1.421,10.569,aluminium);
  B(edge-.039,-.061,10.886,edge+.037,.249,11.041,black);
  const u=west?l:r-.178;
  B(u,.027,8.334,u+.174,1.397,10.536,red);
  B(west?l+.123:.143,1.222,8.595,west?l+.683:.746,1.367,9.217,shade);
  const end=west?v(W,3.251):v(0,0),start=west?v(W,0):v(0,3.251);
  section(start,end,w=>{
    const a=west?0:w-2.685,b=west?2.584:w;
    if(west)B(b,0,5.514,w,.305,7.436,cap);
    else B(0,0,5.514,a,.311,7.436,cap);
    B(0,0,3.747,w,.327,5.514,red);
    B(0,0,7.436,w,.329,8.383,red);
    B(west?1.377:0,0,8.383,west?w:w-1.377,.283,10.533,cocoa);
    B(0,0,10.533,w,.309,10.982,cap);
    band(a,b,2,5.514,7.436,0,false,1);
    // Wrap both transoms in a closed outer corner channel.
    const tip=west?a:b;
    B(tip-.052,-.029,5.463,tip+.056,.179,7.478,black);
    B(tip-.026,-.043,5.471,tip+.027,-.025,7.463,aluminium);
    B(a,-.032,5.447,b,.161,5.492,lintel);
    B(.052,-.096,10.894,w,.172,11.031,black);
    for(const h of [3.761,5.473,7.476,8.339])B(0,-.014,h,w,.054,h+.028,lintel);
  });
}
export function bankWindows(){
  for(const [a,b,m] of [[3.74,5.514,red],[7.436,8.383,cocoa],[10.533,10.986,red]]){
    B(0,0,a,W,.267,b,m);
    B(.022,-.017,b-.064,W-.014,.049,b-.017,cap);
  }
  B(.162,2.688,3.743,W-.159,7.749,10.769,back);
  B(.139,.238,3.727,W-.127,2.731,5.504,back);
  B(.143,.24,7.445,W-.159,2.756,8.374,back);
  row(lower,5.514,7.436,false);
  row(upper,8.383,10.533,true);
  corner(true);corner(false);
  // Bonded corners and the cable run visible under the sill.
  for(const x of [1.788,6.041,10.461,14.953,19.702,24.667]){
    B(x-.137,-.019,5.322,x+.141,.028,5.422,cap);
    B(x-.083,-.035,7.54,x+.064,.005,7.626,red);
  }
  for(const z of [3.767,5.367,7.819,10.745])
    B(.026,-.023,z,W-.021,.027,z+.028,lintel);
  rod(v(23.793,-.059,7.882),v(25.197,-.079,7.746),.016,black,6);
  B(25.133,-.141,7.645,25.336,.011,7.821,iron);
  rod(v(25.256,-.105,7.721),v(25.349,-.236,7.617),.046,zinc,7);
  B(25.28,-.342,7.547,25.517,-.202,7.674,shade);
  B(25.322,-.358,7.569,25.486,-.334,7.647,black);
}
