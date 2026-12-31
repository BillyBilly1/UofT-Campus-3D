// OID 141447. Each list follows the returns in the Toronto massing ring,
// travelling east to west. Furnishings, fabric and colours are inferred.
import {B,panel,rod,v,bronze,iron,cast,tin,oak,cream,roofPanel,daylight,pole} from './kit.js';
import {paint} from './joinery.js';
const pine=paint(0x42594b,.0217), rust=paint(0x955345,.0215),blue=paint(0x395163,.0217),
 sand=paint(0xcbab7e,.0217),plum=paint(0x6f4651,.0217),umber=paint(0x674636,.0217);
const row={
  37:[[blue, 'LR','shutter'],[sand,'L','blind'],[pine,'R','open'],[rust,'R','blind'],[pine,'LR','open']],
  39:[[plum,'L','open'],[plum,'R','blind'],[blue,'LR','shutter'],[sand,'LR','blind']],
  41:[[rust,'LR','open'],[sand,'R','shutter'],[pine,'L','open']],
  43:[[pine,'L','blind'],[blue,'LR','open']],
  45:[[rust,'R','shutter'],[sand,'L','open'],[plum,'LR','blind'],[pine,'LR','shutter'],[blue,'L','blind']]
};
export function grangeRoom(k,i,j,a,c,s,z){
  const [fabric,folds,screen]=row[k][i],x=(a+c)/2,w=c-a;
  if(j===2&&screen==='blind'){
    const base=z-(k===45?.57:k===41?.84:1.01);
    B(a+.04,.461,base,c-.04,.51,z-.04,fabric);
    B(a+.028,.441,base-.031,c-.028,.513,base+.016,bronze);
    for(const p of [c-.062,c-.041])B(p,.433,base-.213,p+.008,.441,z-.056,cream);
  }else if(j&&screen==='shutter'&&j===1){
    for(const sign of [-1,1]){
      const p=x+sign*w*.247;
      B(p-w*.217,.397,s+.053,p+w*.217,.492,s+.775,fabric);
      for(let n=0;n<8;n++)B(p-w*.184,.372,s+.132+n*.076,p+w*.184,.407,s+.151+n*.076,tin);
    }
  }else{
    rod(v(a+.031,.413,z-.063),v(c-.031,.413,z-.063),.018,bronze,5);
    for(const side of folds){
      const u=side==='L'?a+.05:c-.05,dir=side==='L'?1:-1;
      for(let n=0;n<4;n++){
        const p=u+dir*n*.059;
        B(p-.034,.365+n%2*.039,s+.086,p+.034,.463+n%2*.034,z-.065,fabric);
      }
    }
  }
  if(j===2){
    if(k===37||k===45){
      panel(a+.04,c-.038,1.66,s+.056,z-.069,k===37?sand:pine);
      if(screen==='open'){
        B(a+.021,.878,s,c-.057,1.329,s+.319,fabric);
        B(a+.039,1.295,s+.292,c-.073,1.474,s+.636,umber);
        B(x-.237,1.114,s+.315,x+.039,1.306,s+.586,cream);
      }
    }else if(k===39){
      B(a+.069,1.211,s,x+.067,1.653,z-.224,blue);
      for(let u=s+.1;u<z-.508;u+=.367)B(a+.086,1.167,u,x+.042,1.238,u+.253,oak);
    }else if(k===41){
      panel(a+.05,c-.044,1.65,s+.398,z-.166,rust);
      B(a+.027,.831,s,c-.023,1.212,s+.302,cream);
    }else{
      B(a+.069,.776,s,c-.089,1.292,s+.48,plum);
      panel(a+.073,x+.033,.556,s+.024,z,cream);
    }
    return;
  }
  // At walking height the folds leave a narrow sightline to the
  // furniture, so bring the task lights forward of the cabinet.
  if(!j&&k===39){
    const u=i===0?c-.174*w:a+.247*w;
    pole(u,.692,s,s+.837,.018,bronze,5);
    rod(v(u,.692,s+.758),v(u,.692,s+.912),.104,daylight,7,.056);
    pole(u,.692,s,s+.046,.117,iron,8);
    const l=i===0?a+.148:x+.086,r=i===0?x-.104:c-.117;
    B(l,1.484,s+.923,r,1.656,z-.163,oak);
    panel(l+.033,r-.034,1.48,s+.958,z-.211,i===0?cream:pine);
    panel(l+.073,r-.083,1.473,s+1.068,z-.419,i===0?rust:sand);
  }else if(!j&&k===41){
    const l=i===2?a+.133:x+.157,r=i===2?x-.084:c-.095;
    const h=s+(i===2?.776:.603);
    B(l,.689,s,r,1.139,h,i===2?blue:rust);
    B(l-.023,.672,h,r+.023,1.162,h+.044,oak);
    for(const q of [l+.046,r-.092])B(q,.658,s+.074,q+.044,.722,h-.046,tin);
    const p=(r+l)*.5;
    if(i===2){
      pole(p,.876,h+.042,h+.426,.018,bronze,5);
      rod(v(p,.876,h+.346),v(p,.876,h+.526),.128,cream,9,.093);
      pole(p,.876,h+.342,h+.363,.103,daylight,7);
    }else{
      for(const [n,m]of [cream,pine,sand,blue].entries()){
        const u=l+.037+n*(r-l-.073)/4;
        B(u,.746,h+.044,u+.081,.978,h+.313+.062*(n%3),m);
      }
    }
  }else if(!j&&k===43){
    B(a+.079,1.544,s+.817,c-.071,1.66,z-.113,umber);
    panel(a+.121,c-.12,1.528,s+.889,z-.162,cream);
    panel(x-.303,x+.129,1.517,s+.983,z-.418,plum);
    panel(x+.107,x+.43,1.509,s+1.101,z-.239,sand);
    const u=c-.261;
    pole(u,.938,s+.351,s+.949,.024,iron,5);
    rod(v(u,.938,s+.893),v(u-.148,.957,s+1.102),.116,cream,8,.059);
  }
  if((k===37&&i===0)||(k===41&&i===2)||(k===45&&i===1)){
    // Shelved wall and book spines behind the casement.
    const l=a+.063,r=c-.076;
    B(l,1.48,s,r,1.534,s+.987,umber);
    for(const h of [s,s+.318,s+.641,s+.964])B(l,1.193,h,r,1.542,h+.033,oak);
    for(const t of [l,r-.041])B(t,1.19,s,t+.041,1.546,s+.997,umber);
    for(const [b,h,p] of [[.08,.233,rust],[.143,.212,cream],[.216,.254,blue],[.31,.209,pine],[.411,.236,sand]])
      if(l+b+.074<r-.041)B(l+b,1.215,s+.352,l+b+.06,1.411,s+.352+h,p);
    B(r-.321,1.194,s+.675,r-.089,1.457,s+.816,plum);
  }else if(k===39&&!j){
    B(a+.061,.872,s,c-.065,1.398,s+.337,umber);
    B(a+.04,.807,s+.333,c-.049,1.403,s+.391,oak);
    B(x-.142,1.13,s+.388,x+.143,1.23,s+.722,iron);
    B(x-.256,1.064,s+.613,x+.25,1.182,s+.956,cast);
    panel(x-.212,x+.207,1.061,s+.662,s+.91,blue);
    B(x-.153,.873,s+.388,x+.176,.991,s+.419,tin);
  }else if(k===39||k===43){
    B(a+.063,.814,s,c-.045,1.455,s+.212,fabric);
    B(a+.067,1.323,s+.193,c-.037,1.581,s+.636,fabric);
    for(const p of [a+.102,x+.048])B(p,.789,s+.218,p+w*.36,1.347,s+.334,sand);
    B(x-.203,1.112,s+.319,x+.083,1.344,s+.61,cream);
  }else if(!j){
    B(a+.027,.963,s,c-.031,1.448,s+.387,umber);
    B(a+.014,.929,s+.387,c-.018,1.48,s+.421,oak);
    const u=k===41?x-.319:x+.119;
    rod(v(u,1.123,s+.419),v(u,1.123,s+.647),.097,rust,9,.146);
    for(const [p,h] of [[-.166,.203],[.022,.403],[.134,.285]]){
      rod(v(u,1.123,s+.613),v(u+p,1.097,s+.642+h),.043,pine,6,.016);
      rod(v(u+p,1.097,s+.637+h),v(u+p*1.44,1.062,s+.7+h),.062,pine,5,.014);
    }
  }
}
export function grangeWalk(l,r,d,k,i){
  const x=(l+r)/2, p=k===39||k===43?x+.762:x-.779;
  if((k===37&&i===2)||k===41||(k===45&&i===2)){
    // Narrow grated drain and contrasting edge at the shared hardstanding.
    roofPanel(x-.647,x+.647,-d+.174,-d+.367,.153,iron);
    for(let u=x-.622;u<x+.61;u+=.079)roofPanel(u,u+.032,-d+.184,-d+.353,.156,tin);
  }
  if(k===39||k===43||k===45&&i===3){
    for(let y=-d+.13;y< -1.12;y+=.613)
      B(p-.062,y,.131,p+.057,y+.592,.189,k===43?rust:cast);
    const y=-d+1.247;
    B(p-.103,y-.093,.139,p+.105,y+.094,.421,iron);
    B(p-.114,y-.106,.419,p+.117,y+.107,.552,cream);
    B(p-.121,y-.111,.55,p+.123,y+.114,.591,bronze);
  }
}
