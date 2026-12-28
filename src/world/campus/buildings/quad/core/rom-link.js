// ROM 139745 and 139740 at the north end of the demolished link.
// The former footprint reaches 13 m along the facade, but only its
// eastern part forms a projecting concrete return (May 12 and May 19).
import { M, B, Y, v, place, group, panel, rod, lead, zinc, glazing } from '../../bloor/detail.js';
import { boxSection } from './sport.js';
const shell=new M(0xb2a186,.0216),course=new M(0x877966,.0216),fibre=new M(0xc0beb6,.0214),
  edge=new M(0x9c978d,.0214),patch=new M(0xa8a9a4,.0216),mat=new M(0x555967,.33),
  iron=new M(0x343a3d,.41),spacer=new M(0x1e2223,.28),clamp=new M(0x828687,.46),
  rust=new M(0x8e5c40,.34),fold=new M(0xb1b3b1,.46),blue=new M(0x62828a,.39),
  dark=new M(0x534c43,.0214),cool=new M(0x5f6a77,.28),reveal=new M(0x5d645f,.25);
function eastReturn(){
  // Corner ribbon glazing returns at right angles. The raised covers
  // over the two lower string courses sit above a horizontal air slot.
  place(v(884.62,461.03),Y,()=>{
    const end=6.546;
    B(.04,.875,14.796,end,2.786,30.09,course);
    for(let i=0;i<4;i++){
      const low=13.38+i*4.16,b=low+2.124,a=low+.24;
      if(i!==0){
        B(0,-.14,low,end,.974,a,shell);
        B(0,-.083,a,end,.099,a+.126,iron);
        B(0,-.094,b-.167,end,.172,b,iron);
        panel(.104,end,.142,a+.069,b-.053,glazing(-7));
        for(const x of [.044,1.316,2.702,4.083,5.381,end]){
          B(x-.045,-.057,a,x+.044,.217,b,iron);
          B(x-.026,.163,a,x+.026,.872,b,reveal);
        }
        B(.015,.223,a+.683,1.312,.278,b-.123,blue);
        B(.096,.148,a-.058,end,.898,a+.061,spacer);
        B(.096,.147,b-.083,end,.898,b+.037,spacer);
      }else B(.017,.042,14.719,end,.971,b,iron);
      B(0,-.132,b,end,.973,low+3.16,shell);
      B(0,.013,low+3.151,end,.932,low+3.451,spacer);
      B(0,-.138,low+3.432,end,.971,low+4.168,shell);
      B(0,-.149,low+3.112,end,-.021,low+3.176,edge);
      for(const x of [2.72,5.399]){
        B(x-.011,-.142,b,x+.011,-.112,low+3.151,course);
        B(x-.011,-.148,low+3.436,x+.011,-.112,low+4.093,course);
      }
    }
    B(-.153,-.213,30.013,end,.491,30.146,zinc);
    B(end-.167,-.178,14.872,end+.01,.904,30.112,shell);
  });
}
function infill(){
  B(884.566,461.074,-.137,887.583,467.55,14.857,shell);
  B(887.518,461.623,-.123,889.239,467.559,5.281,edge);
  B(887.537,461.496,5.242,889.173,467.574,5.355,lead);
  B(884.414,460.942,14.78,887.651,467.572,14.946,clamp);
  B(884.756,461.237,14.916,887.377,467.274,14.955,dark);
  for(let i=1;i<=9;i++){
    const z=i*1.518;
    B(887.55,461.08,z,887.597,467.472,z+.028,course);
    B(884.599,461.054,z,887.582,461.083,z+.03,course);
  }
  for(const y of [461.142,463.329,465.459,467.383])B(887.528,y-.015,5.209,887.604,y+.014,14.826,course);
  // Paired, shallow concrete rebates with a strapped metal closure.
  B(874.582,460.861,3.811,884.923,461.191,14.778,edge);
  for(const [a,b] of [[874.552,876.393],[876.519,882.884],[883.024,884.858]]){
    for(const [z,t] of [[4.722,8.672],[9.418,13.417]]){
      const lower=z<5,wide=b-a>5;
      B(a,460.791,z,b,460.903,t,wide?(lower?mat:patch):fibre);
      if(!wide)continue;
      const w=(b-a)/5;
      for(let i=0;i<5;i++){
        const l=a+i*w;
        B(l+.006,460.757,z+.058,l+w-.012,460.799,t-.082,lower?(i===0||i===4?cool:mat):patch);
        B(l+.004,460.717,z+.008,l+.047,460.78,t-.024,lower?iron:edge);
        for(const r of [z+.214,t-.227])rod(v(l+.028,460.738,r),v(l+.028,460.692,r),.027,fold,6);
      }
      B(a,460.638,t-.174,b,460.804,t,lower?blue:fold);
      for(const l of [a+.052,b-.053]){
        B(l-.06,460.631,z,l+.061,460.788,t,clamp);
        for(let i=0;i<=6;i++)B(l-.091,460.584,z+.16+i*.59,l+.097,460.654,z+.234+i*.59,fold);
      }
    }
  }
  for(const [z,t] of [[4.171,4.762],[8.678,9.441],[13.398,14.284],[14.447,14.896]]){
    B(874.541,460.543,z,884.974,461.058,t,fibre);
    B(874.568,460.481,t-.11,884.991,460.708,t+.007,edge);
    for(const x of [875.912,879.813,883.627])B(x-.028,460.527,z+.083,x+.026,460.572,t-.124,edge);
  }
  for(const x of [874.716,876.454,882.964,884.723]){
    B(x-.135,460.469,4.062,x+.144,460.857,13.979,fibre);
    for(const z of [4.699,8.608,9.321,13.363])B(x-.231,460.381,z,x+.221,460.828,z+.216,edge);
  }
  B(874.572,460.651,14.277,884.967,461.071,14.558,iron);
  for(let i=0;i<3;i++)B(874.591,460.542,14.31+i*.065,884.952,460.689,14.339+i*.065,clamp);
  B(874.511,460.391,14.877,885.01,461.273,14.952,fold);
  // Exposed fasteners where the soffit used to meet the wall.
  for(const x of [875.037,876.894,879.408,881.107,883.523,884.101]){
    B(x-.113,460.304,4.119,x+.107,460.686,4.372,lead);
    B(x-.147,460.187,4.147,x+.141,460.594,4.204,clamp);
  }
}
function northBreak(){
  B(866.953,454.658,8.711,874.682,454.967,13.109,shell);
  for(let j=0;j<4;j++){
    const x=866.955+j*1.929;
    B(x+.017,454.925,8.698,x+1.911,455.01,13.098,shell);
    B(x+.014,454.979,8.737,x+.036,455.032,13.048,course);
  }
  for(const [a,b] of [[874.649,876.887],[876.861,882.559],[882.534,887.583]]){
    for(const z of [8.73,13.035]){
      const t=a===876.861?455.09:455.217;
      B(a,454.492,z-.349,b,t,z+.068,edge);
      B(a,454.875,z-.207,b,t+.024,z-.126,dark);
      for(let i=0;i<Math.floor((b-a)/.212);i++){
        const x=a+.16+i*.209,tip=t+[.196,.227,.119,.251,.205][i%5];
        const p=v(x,tip,z-.174);
        boxSection(v(x,t,z-.203),p,.021,.022,rust);
        boxSection(p,v(x+.023,tip+.064,z+(i%2?.016:-.223)),.02,.021,rust);
      }
    }
  }
  for(const x of [874.791,887.276]){
    B(x-.142,454.418,8.716,x+.159,455.076,12.811,fibre);
    B(x-.162,455.039,9.006,x+.176,455.117,12.425,edge);
    for(let j=0;j<5;j++)B(x-.051,455.039,9.092+j*.676,x+.053,455.189,9.171+j*.676,rust);
  }
}
export function severedLink(){
  group('皇家安大略博物馆 · Curatorial Centre and sealed planetarium link');
  eastReturn();infill();northBreak();
}
