// Both frames run south along their respective surveyed St George faces.
// Positive depth is east, into the building. Rendered treads and foot
// contact use the same metric limits including the reveals behind the wall.
function frame(x,y,u,v,offset) {
  const len=Math.hypot(u-x,v-y),c=(u-x)/len,s=(v-y)/len;
  return {x:x+c*offset,y:y+s*offset,c,s};
}
export const gb=frame(488.16,-238.37,488.80,-298.68,Math.hypot(.64,60.31)/2);
export const pg=frame(482.26,-200.37,482.2,-215.95,7.44);
export const pitch=4.26, deck=.677, glassLine=4.227, apron=.183;
export const flight=[-10.39,-7.67,-4.95,-2.23];
export const platforms=[
  [-4.26,.26,-11.03,-8.14,.319], [.26,4.26,-10.39,-7.48,.3065],
  [-4.26,.26,-8.14,-5.28,.414], [.26,4.26,-7.48,-4.84,.43],
  [-4.26,.26,-5.28,-2.42,.551], [.26,4.26,-4.84,-2.14,.5535],
  [-4.26,.26,-2.42,0,deck], [.26,4.26,-2.14,0,deck],
];
export const pgBase=.183, pgRun=.307, pgRise=.155, pgTop=pgBase+6*pgRise;
export function position(f,u,d) {
  return [f.x+f.c*u-f.s*d,f.y+f.s*u+f.c*d];
}
export function galbraithSurface(x,y) {
  if(x<474||x>493.1||y< -294||y> -200)return;
  if(y> -219) {
    const u=(x-pg.x)*pg.c+(y-pg.y)*pg.s, d=-(x-pg.x)*pg.s+(y-pg.y)*pg.c;
    if(Math.abs(u)>2.035||d< -3.79||d>1.12)return;
    if(d< -3.05)return pgBase;
    // The stair is wider than the recessed pair of doors. Keep its full
    // width up to the stone post bases and continue through the opening.
    if(Math.abs(u)>1.545||d>.384||(d>-.546&&Math.abs(u)>.826))return -1;
    return pgBase+pgRise*Math.min(6,1+Math.floor((d+3.05)/pgRun));
  }
  const u=(x-gb.x)*gb.c+(y-gb.y)*gb.s, d=-(x-gb.x)*gb.s+(y-gb.y)*gb.c;
  if(u>17.41&&u<23.75&&d> -11.27&&d< -7.26)return -1; // sculpture plinth
  if(u>8.33&&u<9.78&&d> -13.29&&d< -12.51)return -1; // identity sign
  if(Math.abs(u)>8.68||d< -13.6||d>4.54)return;
  if(Math.abs(u)>8.04&&d>-.52)return -1;
  if(d>glassLine-.365)return -1;
  if(d>-.55 && d<.673 && Math.abs(u-Math.round(u/pitch)*pitch)<.541)return -1;
  if(d>.257&&d<1.456&&Math.abs(u)<4.403)return -1;
  if(d>=0)return deck;
  if(u< -4.26)return apron+(deck-apron)*Math.max(0,1+d/11.73);
  if(u>=4.26)return apron+flight.reduce((n,b)=>n+Number(d>=b),0)*(deck-apron)/4;
  return platforms.find(([a,b,l,r])=>u>=a&&u<b&&d>=l&&d<r)?.[4]??apron;
}

// North exit of the M141 arcade. The road edge is not axis-aligned.
// Each wing falls on two planes separated by the line from the outside
// corner of the landing to the inside foot of the ramp.
export const arcadeBack = -230.395;
export const arcadeLip = x => -228.3917 - (x - 525.34) * .00125;
export function arcadeGrade(x, y) {
  if (x < 525.34 || x > 529.82 || y < arcadeBack || y > -225.9) return;
  if (y >= arcadeLip(x)) return .021;
  const h = y - arcadeBack;
  if (x >= 526.27 && x <= 528.89) return .176 - .155 * h / (arcadeLip(x) - arcadeBack);
  const outer = x < 526.27 ? 525.34 : 529.82;
  const inner = x < 526.27 ? 526.27 : 528.89;
  const side = (x - outer) / (inner - outer);
  const height = arcadeLip(inner) - arcadeBack;
  if (h <= side * height) return .176 - .155 * h / height;
  return .176 - .155 * side - .01 * (h - side * height) / (arcadeLip(outer) - arcadeBack);
}
