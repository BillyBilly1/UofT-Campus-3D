// Roof on the 1937 offices and the collection storage floors. Survey
// 139762, 139774–6, 2015 and 2024–25 orthophotos and the 2023 DSM.
// Coordinates are on the roof, not a projection of the parapet shadows.
import { B, M, Z, v, rod, quad, span, lead, zinc } from './detail.js';
import { flue } from '../flues.js';
import { plate } from '../park-east/common.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';

const gravel=new M(0x998d80,.0214),silver=new M(0xc5c1b6,.426),hood=new M(0xd1d0c7,.4),
  felt=new M(0x655f5e,.29),gasket=new M(0x333638,.28),grille=new M(0x6b7379,.472),
  dark=new M(0x262929,.24),strut=new M(0x9c9b93,.43),plateTin=new M(0xaaaba8,.394),
  bronze=new M(0x6c6354,.36),line=new M(0xb4a699,.0214);

function gooseNeck(x,y,z,h,r){
  const p=v(x,y,z);
  B(x-r*1.4,y-r*1.37,z-.03,x+r*1.4,y+r*1.37,z+.071,lead);
  rod(p,p.add(Z.scale(.122)),r+.044,grille,9);
  rod(p.add(Z.scale(.1)),p.add(Z.scale(h)),r,silver,12);
  rod(p.add(Z.scale(h-.153)),p.add(Z.scale(h-.055)),r+.067,grille,12);
  rod(p.add(Z.scale(h-.049)),p.add(Z.scale(h)),r+.073,hood,12);
}
function kerb(outline,z,top){
  for(let i=0;i<outline.length;i++){
    span(outline[i],outline[(i+1)%outline.length],w=>{
      B(-.032,-.041,z-.133,w+.044,.212,top-.044,felt);
      B(-.039,-.063,top-.061,w+.034,.238,top,zinc);
      for(let a=.823;a<w-.044;a+=1.528)B(a,-.068,top-.082,a+.031,.249,top+.013,lead);
    });
  }
}
function elbow(x,y,u,t,z,width,h,m){
  span([x,y],[u,t],d=>{
    const r=width/2;
    B(-r,-r,z,d+r,r,z+h,m);
    const n=Math.max(1,Math.round((d+width)/1.34));
    for(let j=0;j<n;j++){
      const a=(d+width)*j/n-r;
      B(a,-r-.016,z-.027,a+.038,r+.016,z+h+.027,strut);
      if(j%2===0){
        B(a-.043,-r-.061,z-.063,a+.088,r+.061,z+.006,lead);
        for(const s of [-1,1])B(a-.027,s*r-.063,z-.267,a+.05,s*r+.056,z-.044,zinc);
      }
    }
  });
}
function stripe(x,y,u,t,z,w,m){
  span([x,y],[u,t],d=>{
    B(0,-w/2,z-.033,d,w/2,z,m);
    for(let a=.761;a<d-.021;a+=.763)B(a,-w/2,z,a+.015,w/2,z+.004,felt);
  });
}
export function officeRoof(){
  const office=[[807.43,460.26],[828.32,460.43],[828.27,476.12],[807.3,476.18]];
  const side=[[829.19,461.11],[834.62,461.15],[834.58,466.75],[833.83,466.75],[833.78,481.84],
    [828.261,481.842],[828.3,463.04],[829.19,463.04]];
  plate(office,23.824,gravel);plate(side,24.181,gravel);
  kerb(office,23.827,24.532);kerb(side,24.181,24.667);
  B(828.098,462.992,23.611,828.372,476.133,24.26,felt);
  B(807.621,467.888,23.821,828.227,468.117,23.895,felt);
  B(807.621,467.961,23.885,828.231,468.039,23.93,grille);
  // A single bright trunk straddles the drainage line and turns down
  // at the screen wall. Four short branch connections go through it.
  elbow(817.734,461.016,817.647,474.726,24.175,1.318,.944,hood);
  B(817.074,460.371,23.815,818.37,461.293,24.298,silver);
  B(817.002,474.193,23.707,818.318,475.424,24.291,plateTin);
  for(const y of [461.433,462.821,464.181,465.598]){
    B(816.569,y,23.827,817.184,y+.435,24.626,silver);
    B(816.953,y-.027,24.131,817.148,y+.471,24.673,grille);
  }
  for(const x of [816.214,818.679])B(x,472.761,23.788,x+.447,474.849,24.291,plateTin);
  for(const [x,y,u,t] of [[820.729,475.81,820.81,470.721],[820.509,470.802,823.539,470.802],
    [823.27,470.511,823.27,472.117],[823.028,471.859,828.131,471.916],[827.876,471.686,827.876,475.941]]){
    stripe(x,y,u,t,23.849,.57,line);
  }
  for(const [x,y,r,h] of [[811.701,465.131,.243,.748],[824.01,463.528,.193,.647],[824.777,463.569,.203,.682],
    [826.943,461.76,.127,.819],[827.367,461.616,.181,.577]])gooseNeck(x,y,23.827,h,r);
  for(const [x,y] of [[811.472,467.552],[824.25,467.643],[820.33,466.573],[832.331,470.921]]){
    const z=x<828?23.825:24.183;
    rod(v(x,y,z),v(x,y,z+.086),.146,lead,10);
    for(let j=-2;j<=2;j++)B(x+j*.041-.011,y-.092,z+.082,x+j*.041+.011,y+.09,z+.098,zinc);
  }
  // Pipe and its companion at the chipped inner corner of the south stair.
  B(829.391,461.193,24.18,829.794,465.613,24.348,bronze);
  elbow(829.684,461.511,829.674,465.139,24.389,.314,.313,silver);
  gooseNeck(829.726,461.698,24.604,.938,.188);
  gooseNeck(830.007,464.911,24.163,.537,.163);
  // The pale apron stops short of the green roof and of its glass triangles.
  B(813.19,475.363,24.113,827.928,482.136,25.145,silver);
  for(let j=0;j<8;j++)B(813.298+1.843*j,475.483,25.131,813.319+1.843*j,482.054,25.169,zinc);
  for(const [x,y,u,t] of [[814.913,477.961,817.05,477.961],[816.968,477.96,816.953,480.653],
    [821.341,479.16,821.348,481.646],[823.106,479.639,826.222,479.681],[826.22,479.671,826.239,477.557]]){
    elbow(x,y,u,t,25.288,.198,.167,zinc);
  }
  B(822.712,476.468,25.139,823.78,477.413,25.788,grille);
  B(822.626,476.41,25.744,823.843,477.499,25.843,plateTin);
  for(let i=0;i<5;i++)B(822.78,476.427,25.197+i*.107,823.714,476.488,25.247+i*.107,dark);
}

// Vent banks have different spacing and offsets at each corner. Keep
// the curb in the static roof even when the turned metal is distant.
const deck=34.2;
function ventStack(fine){
  flue(0,0,.103,1.57,.191,{metal:true,sides:fine?12:6,compact:!fine,rim:silver});
  if(!fine)return;
  for(const z of [.382,.996,1.436]){
    for(const s of [-1,1])B(s*.221-.038,-.054,z,s*.221+.038,.053,z+.101,grille);
    B(.198,-.003,z+.024,.315,.037,z+.062,plateTin);
  }
}
function exhaust(x,y,k){
  B(x-.352,y-.328,34.171,x+.337,y+.329,34.267,lead);
  B(x-.292,y-.283,34.25,x+.291,y+.274,34.386,grille);
  fit(ventStack,v(x,y,34.251),0,.953,k,96);
}
function bracket(fine){
  B(-.057,-.787,0,.059,.764,.117,lead);
  B(-.049,-.751,.122,.052,.757,.199,plateTin);
  for(const s of [-1,1]){
    B(-.042,.58*s-.048,.173,.054,.58*s+.047,.83,strut);
    if(fine){
      B(-.065,.58*s-.058,.781,.073,.58*s+.064,.837,lead);
      B(-.079,.58*s-.082,.123,.093,.58*s+.065,.184,gasket);
    }
  }
  B(-.036,-.612,.824,.042,.626,.878,silver);
}
function trunkRun(x,y,u,t,extend=false){
  const o=Math.atan2(t-y,u-x);
  span([x,y],[u,t],w=>{
    B(-.019,-.494,34.426,w+.021,.494,34.982,grille);
    B(-.021,-.507,34.928,w+.022,.508,35.003,zinc);
    const n=Math.max(1,Math.round(w/1.181));
    for(let j=0;j<n;j++){
      const a=(j+.452)*w/n;
      fit(bracket,v(x+a*Math.cos(o),y+a*Math.sin(o),deck),o,1,1,92);
      B(j*w/n,-.512,34.419,j*w/n+.039,.51,35.029,plateTin);
    }
    if(extend)B(w-.387,-.491,33.963,w+.138,.481,34.933,grille);
  });
}
function trunkCorner(x,y,r,theta){
  const p=(j,d,h)=>v(x+Math.cos(theta+j*Math.PI/16)*(r+d),y+Math.sin(theta+j*Math.PI/16)*(r+d),h);
  for(let j=0;j<8;j++){
    const a=p(j,-.491,34.437),b=p(j,.491,34.437),c=p(j+1,.491,34.437),d=p(j+1,-.491,34.437),
      e=p(j,-.496,35.011),f=p(j,.496,35.011),g=p(j+1,.496,35.011),h=p(j+1,-.496,35.011);
    quad(e,f,g,h,zinc);quad(a,d,c,b,lead);quad(b,c,g,f,grille);quad(d,a,e,h,grille);
    if(!(j%2))boxSection(e,f,.054,.052,strut);
  }
}
// A welded stand by the south-west stair and two smaller stands at the
// intake. In the winter ortho their feet and diagonal stays are legible.
function frame(x,y,w,d,h,hoops){
  const hi=deck+h;
  for(const a of [x,x+w]){
    for(const b of [y,y+d]){
      B(a-.162,b-.153,34.174,a+.16,b+.161,34.337,lead);
      B(a-.057,b-.051,34.317,a+.058,b+.052,hi+.347,grille);
    }
    for(const z of [hi-.812,hi,hi+.263])B(a-.052,y,z,a+.054,y+d,z+.067,strut);
    boxSection(v(a,y+.053,34.329),v(a,y+d-.047,hi),.059,.053,zinc);
  }
  for(const b of [y,y+d]){
    for(const z of [hi-.814,hi,hi+.254])B(x,b-.06,z,x+w,b+.062,z+.101,grille);
    boxSection(v(x,b,hi-.978),v(x+w,b,hi+.193),.052,.08,grille);
    boxSection(v(x,b,hi+.195),v(x+w,b,hi-.967),.052,.08,grille);
  }
  for(let j=0;j<hoops;j++){
    const b=y+(j+.45)*d/hoops,x0=x+w*.514;
    B(x-.11,b-.046,hi-.667,x+w+.143,b+.048,hi-.551,silver);
    B(x0-.396,b-.343,hi-.59,x0+.411,b+.359,hi-.047,plateTin);
    B(x0-.45,b-.394,hi-.079,x0+.449,b+.385,hi+.017,lead);
    rod(v(x0,b,hi),v(x0,b,hi+.291),.289,silver,12);
    rod(v(x0,b,hi+.261),v(x0,b,hi+.354),.337,zinc,12);
    rod(v(x0,b,hi+.341),v(x0,b,hi+.366),.272,gasket,10);
    for(let k=-2;k<=2;k++)B(x0-.191,b+.069*k-.014,hi+.355,x0+.194,b+.069*k+.014,hi+.388,hood);
  }
}
function servicing(){
  for(const [x,y] of [[847.353,485.077],[847.461,489.122],[847.428,492.592],[847.423,494.345],
    [847.361,498.263],[875.747,481.038],[875.816,486.602],[875.811,492.32],[875.782,497.129]]){
    B(x-.236,y-.094,34.178,x+1.301,y+.21,34.263,lead);
    for(const u of [x,x+1.014]){
      B(u-.041,y,34.239,u+.044,y+.072,35.329,zinc);
      boxSection(v(u,y+.031,35.167),v(u,y+.661,34.19),.046,.042,strut);
    }
    for(const h of [34.753,35.233])B(x-.041,y-.025,h,x+1.056,y+.124,h+.053,strut);
    B(x+.084,y+.009,34.617,x+.936,y+.346,35.145,plateTin);
    for(let k=0;k<6;k++)B(x+.145,y-.026,34.689+.076*k,x+.89,y+.021,34.716+.076*k,grille);
  }
  for(const [x,y] of [[847.754,484.683],[876.783,485.012],[857.967,490.367],[850.17,503.813]])gooseNeck(x,y,34.193,.612,.249);
  // Angled service pipes and their close pair of parallel carriers.
  for(const k of [0,.291]){
    for(const [x,y,u,t] of [[851.604,474.44,851.453,485.189],[851.453,485.189,849.646,486.96],
      [849.646,486.96,849.431,504.84]]){
      rod(v(x+k,y,34.73),v(u+k,t,34.73),.09,bronze,8);
      for(let j=0;j<Math.ceil(Math.hypot(u-x,t-y)/3.17);j++){
        const a=j/Math.ceil(Math.hypot(u-x,t-y)/3.17),q=x+(u-x)*a+k,b=y+(t-y)*a;
        B(q-.044,b-.059,34.173,q+.048,b+.056,34.669,grille);
        B(q-.134,b-.077,34.608,q+.142,b+.073,34.683,plateTin);
      }
    }
  }
  for(const [x,y,u,t] of [[869.919,473.544,869.604,505.401],[869.604,488.018,876.442,488.097],
    [847.042,491.272,869.526,491.578],[875.459,487.743,875.454,483.15]]){
    stripe(x,y,u,t,34.223,.337,line);
  }
  for(const y of [499.989,503.725]){
    B(875.353,y,34.174,875.487,y+1.05,34.324,grille);
    B(875.099,y+.04,34.314,875.658,y+.996,34.651,plateTin);
  }
}
export function museumPlant(){
  kerb([[846.91,472.83],[877.6,473.18],[877.1,505.64],[846.54,505.29]],34.19,34.374);
  trunkRun(868.512,473.471,868.471,499.688);
  trunkCorner(865.965,499.688,2.506,0);
  trunkRun(865.965,502.194,847.441,502.057);
  trunkCorner(847.441,503.457,1.4,Math.PI);
  trunkRun(846.041,503.457,846.027,504.488,true);
  // A low, widely spaced pair of black stacks between four unequal
  // groups of brighter, smaller exhausts. Shadows give the relative rise.
  for(const [x,a,n,step,k] of [[849.185,473.519,7,.807,.989],[854.528,474.066,6,.961,1.086],
    [869.911,473.517,8,.863,1.167],[875.039,473.91,6,.764,.932]]){
    for(let j=0;j<n;j++)exhaust(x-j*.009,a+j*step,k);
  }
  for(const x of [858.407,862.646]){
    B(x-.707,475.336,34.173,x+.634,476.56,34.282,felt);
    B(x-.476,475.552,34.265,x+.458,476.489,34.517,zinc);
    flue(x,475.986,34.464,2.119,.389,{metal:true,material:graphiteMetal,rim:grille,sides:15});
  }
  frame(847.287,478.567,1.827,3.851,2.623,3);
  frame(865.236,473.479,2.498,1.788,2.112,2);
  frame(871.52,473.654,2.407,2.269,1.297,2);
  servicing();
  // A return into the low white cabinet on the setback below.
  elbow(866.684,470.28,866.682,472.28,30.326,.668,3.874,grille);
  B(865.93,470.149,34.173,867.407,473.529,34.977,plateTin);
  for(const z of [31.493,32.538,33.583])B(866.246,470.661,z,867.133,472.124,z+.094,zinc);
  // Back of the four-sided crown exposed to the air corridor above
  // the east skylights. A band of return air grilles sits at the top.
  for(const [x,y,a,b] of [[846.91,472.83,877.6,473.18],[877.6,473.18,877.1,505.64],
    [877.1,505.64,846.54,505.29],[846.54,505.29,846.91,472.83]]){
    span([x,y],[a,b],w=>{
      B(0,-.033,32.959,w,0,33.846,lead);
      for(let j=0;j<7;j++)B(0,-.093,33.01+j*.118,w,-.018,33.051+j*.118,grille);
      for(let k=0;k<=14;k++){
        const p=k*w/14;
        B(p-.042,-.119,30.033,p+.042,.047,34.217,zinc);
      }
      B(-.128,-.14,34.039,w+.125,.211,34.202,strut);
    });
  }
}
const graphiteMetal=new M(0x3d4042,.37);
