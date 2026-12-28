// The small Castle Memorial doorway faces west into the court. Historic
// threshold and flanking cheek stones have a different rise to McMaster.
export const castleFlight={centre:604.887,face:766.681,landing:.652,
  step:.156,run:.32,n:7,ground:.174,half:1.27,recess:.471};
const f=castleFlight;
export const castleToe=f.face-f.landing-f.n*f.run;
export function castleLevel(x,y){
  if(x<castleToe-.739||x>f.face+1.009||y<602.364||y>607.421)return null;
  const u=Math.abs(y-f.centre);
  if(x>=f.face-.181&&u>1.034)return -1;
  if(u>1.647)return null;
  if(x<castleToe-.149)return f.ground;
  if(u>f.half-.144||x>=f.face+f.recess-.195)return -1;
  if(x<castleToe)return f.ground;
  return f.ground+f.step*Math.min(f.n,1+Math.floor((x-castleToe)/f.run+1e-6));
}
// At the east end of the galleria the ground has been raised to the
// campus datum. Model the steps seen between the two halls on this grade.
export const ravineFlight={face:767.753,centre:578.885,half:2.176,
  landing:3.729,run:.351,step:.149,n:7,grade:.174};
const r=ravineFlight;
export const ravineToe=r.face+r.landing+r.run*r.n;
export const ravineTop=r.grade+r.step*r.n;
export function conservatoryLevel(x,y){
  if(x<709.889||x>788.212||y<539.091||y>616.346)return null;
  if(y>600.92&&y<606.827&&x>726.028&&x<728.124&&y>=602.127)return -1;
  if(y>590.922&&y<610.46&&x>710.727&&x<717.423){
    if(x>716.801||x>=716.349&&[608.31,600.15,593.374].some(t=>Math.abs(t-y)<.396))return -1;
    return .177;
  }
  if(y>548.373&&y<=590.922&&x>711.293&&x<716.728){
    if(x>716.371||y>585.196&&x>716.068)return -1;
    return .166;
  }
  if(y>539.272&&y<543.93&&x>771.912&&x<787.873){
    if(y>=543.394)return -1;
    return .155;
  }
  if(x>=r.face-.29&&x<ravineToe+.589&&y>576.167&&y<581.362){
    const d=Math.abs(y-r.centre);
    if(x<=r.face+.238||d>=r.half-.203&&x<ravineToe+.206)return -1;
    if(x>=ravineToe)return r.grade;
    return r.grade+r.step*Math.min(r.n,1+Math.floor((ravineToe-x)/r.run+1e-6));
  }
  if(x>=766.43&&x<771.43&&y>=606.688&&y<607.181)return -1;
  return castleLevel(x,y);
}
