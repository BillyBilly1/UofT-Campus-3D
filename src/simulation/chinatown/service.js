import {huronApron,huronInlet,beverleyLaneZ} from '../spadina-beverley.js';
import {east,north} from '../spadina-origin.js';
// Surface changes outside the Dundas carriageway. The north laneway is
// flush with the shopfront pavement, then drains down to the service yard.
// Four existing Dundas concrete bays in front of the north service lane.
export const laneMouth=[11.8+28*(146-11.8)/82,11.8+32*(146-11.8)/82];
export function laneRise(x,y) {
  const [l,r]=laneMouth;
  const w=Math.max(0,Math.min(1,(x-l)/.62,(r-x)/.62));
  const t=Math.max(0,Math.min(1,(y-1.02)/3.63));
  return .145*(1-w)+w*(.009+.145*t);
}
// The service-yard fallback at +.019 belongs to the old downtown core.
// Use the built layers at 571 Dundas and 23 St Andrew first, including
// the real approach strips in spadina-south/vanauley-walk.js.
function marketCourt(x, y) {
  if (y >= 48.289 && y <= 111.06 && x >= -123.166 && x <= -85.802) {
    if (x >= -110.819 && x <= -109.217 && y >= 69.953 && y <= 110.131) return .224;
    if (x >= -86.766 && y >= 68.031 && y <= 97.718) return .181;
    if (x <= -106.044 && y >= 97.732 && y <= 99.217) return .151;
    if (x >= -122.775 && x <= -111.011 && y >= 75.266 && y <= 77.502) return .147;
    if (x >= -113.888 && x <= -109.792 && y >= 69.08) return .145;
    if (x >= -109.823 && x <= -86.741 && y >= 69.97 && y <= 110.97) return .14;
    if (x >= -122.408 && x <= -86.773 && y >= 63.358 && y <= 69.982) return .143;
    if (x >= -111.712 && x <= -90.527 && y <= 63.37) return .132;
  }
  if (x < -253.5 || x > -151.019 || y < -91.7 || y > -18.72) return;
  if (x <= -224) {
    if (y >= -26.549 && x >= -238.025) return .145;
    if (y >= -71.151 && x >= -230.461) return .143;
    if (y >= -71.168 && x >= -240.928 && x < -237.585) return .145;
    if (y >= -77.526 && y <= -71.151) return .138;
    return .13;
  }
  if (x >= -175.775 && y >= -79.891 && y <= -47.811) return .136;
  if (x >= -173.796 && x <= -166.41 && y >= -36.91) return .143;
  if (x >= -221.217 && x <= -169.364 && y >= -38.342 && y <= -20.799) return .141;
  if (y >= -77.526 && y <= -71.151 && x <= -176.124) return .138;
  if (y < -76.866 || x > -162.541) return;
  if (x < -220.917 || x >= -166.409 && y >= -63.786 ||
      x >= -218.946 && x < -166.409 && y >= -42.828 && y <= -40.237) return .144;
  return .131;
}

export function rearHeight(x, y) {
  if (x < -85.8) {
    const court = marketCourt(x, y);
    if (court !== undefined) return court;
  }
  if (x >= -162.55 && x <= -125 && y <= -12 && y >= atkinsonEdge(x))
    return atkinsonHeight(x, y);
  if(x>160.5&&x<=163.8&&y>=huronInlet[0]&&y<=huronInlet[4])return huronApron(x,y);
  if(x>163.8&&y>28&&y<55){
    const lane=beverleyLaneZ(x+east,y+north);
    if(lane!==undefined)return lane;
  }
  if(y>=-75 && y< -73.5) {
    if(x>=44.641&&x<=51.3)return .002+.014*(y+75)/1.5;
    if(x>=75.75&&x<=88.64)return .002+.016*(y+75)/1.5;
  }
  if (x>=laneMouth[0] && x<=laneMouth[1] && y>=1.02 && y<=4.65) return laneRise(x,y);
  if (x >= 76.267 && x <= 88.72 && y >= -36 && y <= -30.98)
    return y < -34.51 ? 0.021 + (0.136 * (y + 36)) / 1.49 : 0.157;
  if (y > 4.65 && x >= 57.42 && x <= 64) {
    return y <= 25.04 ? 0.154 : y < 28.64 ? 0.154 - ((y - 25.04) * 0.135) / 3.6 : 0.019;
  }
  if (y >= 9 && y < 48.344 && x >= 146.22 && x <= 160.5) return y <= 28.35 ? 0.13 : 0.119;
  if (y >= 48.344 && x >= 146 && x <= 160.5) {
    return y >= 50.44 ? 0.021 : 0.119 - ((y - 48.344) * 0.098) / 2.096;
  }
  if (((x >= -25.14 && x <= -21) || (x >= 11.8 && x <= 15.07)) && (y > 6.3 || y < -17.28)) return 0.15;
  if ((y >= 25 && x >= 144.25 && x < 146) || (y >= 25 && x > 160.5 && x <= 163.8)) return 0.149;
  if (y < -17.21 && x >= 141.1 && x <= 146) return 0.145;
  if (y < -17.21 && x > 160.5 && x < 165.42) return 0.145;
  if (y >= 25.04 || y < -36) {
    if ((x >= -21 && x <= 11.8) || (x > 146 && x <= 160.5)) return 0;
    if (x > 141.1 && x < 144.25 && Math.abs(y - 50.8) <= 2.42) return 0.019 + (0.13 * (x - 141.1)) / 3.15;
    if (x >= 138.1 && x <= 141.1 && Math.abs(y + 44.56) < 0.55) return 0.018 + (0.127 * (x - 138.1)) / 3;
    return 0.019;
  }
  return null;
}

// The owner of the last bend is machineCourt() at 141339/2. Measured
// corners are in the local Dundas frame. The service ribbon meets the
// slanted southern edge of that apron, leaving the 44R Huron bays intact.
export const larchTurn = [
  [111.8,-90.652,.004],[116.94,-90.652,.041],[116.94,-87.86,.041],
  [113.3473,-87.9426,.041],[113.3092,-86.288,.041],[111.8,-86.288,.004]
];
export const turnFaces = [[0,1,3],[1,2,3],[0,3,5],[3,4,5]];
export function larchGrade(x,y) {
  if (x < 111.8 || x > 116.94 || y < -90.652 || y > -51) return;
  if (y > -86.288) return x >= 113.3092 - .02304*(y+86.288) ? .041 : undefined;
  for (const [i,j,k] of turnFaces) {
    const [a,b,h]=larchTurn[i], [c,d,z]=larchTurn[j], [e,f,w]=larchTurn[k];
    const det=(c-a)*(f-b)-(e-a)*(d-b);
    const u=((x-a)*(f-b)-(y-b)*(e-a))/det, v=((y-b)*(c-a)-(x-a)*(d-b))/det;
    if (u>=-1e-8 && v>=-1e-8 && u+v<=1+1e-8) return h+u*(z-h)+v*(w-h);
  }
  if (x >= 113.3092 - .02304*(y+86.288) && y>=-87.943) return .041;
}

// Northern wall of 140667 at 529–547 Dundas. In atkinson.js, the
// courtyard slab in front of this surveyed edge extends 7.004 m.
const atkinsonSlope = .01 / 9.12;
export const atkinsonEdge = x =>
  -24.22 - (x + 106.79) * atkinsonSlope + 7.004 * Math.hypot(1, atkinsonSlope);
export function atkinsonHeight(x, y) {
  if (y > -12.2) {
    const east = Math.max(0, 1 + (x + 125) * 23 / 37.55);
    return .145 * Math.min(1, east + 5 * (-12 - y));
  }
  if (y >= -15.31) return .145;
  return .145 - .018 * (y + 15.31) / (atkinsonEdge(x) + 15.31);
}
