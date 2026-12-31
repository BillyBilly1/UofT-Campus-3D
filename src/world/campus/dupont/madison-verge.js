// 200 Madison. The orthophoto shows a broad planted strip turning the corner
// and a setback forecourt at the north end. Kerbs follow the actual Madison
// sidewalk edge. Heights, perennial species and furniture are interpreted.
import {
  B, M, label, lamp, door,
  v,
  rod,
  panel,
  quad,
  oak,
  stone,
  iron,
  lead,
  zinc,
  concrete,
  cream,
  ink,
} from '../buildings/axis-north/fabric.js';
import {block} from '../../../engine/geometry/context.js';
import { soil, gravel, band, paleglass, ash } from '../spadina-north/parts.js';
import { shrub, species, border, slabWalk } from '../spadina-north/gardens-detail.js';

function edge(x, y, x2, y2, h) {
  const len = Math.hypot(x2 - x, y2 - y);
  const a = (-(y2 - y) / len) * 0.096,
    b = ((x2 - x) / len) * 0.096;
  const P = v(x, y, h),
    Q = v(x2, y2, h),
    L = v(x2 + a, y2 + b, h),
    R = v(x + a, y + b, h);
  quad(P, Q, L, R, stone);
  for (const [u, t] of [
    [P, Q],
    [Q, L],
    [L, R],
    [R, P],
  ])
    quad(v(u.x, u.y, 0.117), v(t.x, t.y, 0.117), t, u, band);
}
function patio(y, r, deep) {
  slabWalk(213.743, y, deep, r, 'y', 0.211, 1.36);
  B(deep - 0.196, y, 0.121, deep, r, 0.247, stone);
  for (const yi of [y + 0.052, r - 0.052]) {
    for (const x of [214.056, deep - 0.146]) B(x - 0.023, yi - 0.018, 0.19, x + 0.023, yi + 0.023, 1.167, iron);
    B(214.027, yi - 0.031, 1.149, deep - 0.104, yi + 0.03, 1.19, iron);
    B(214.036, yi - 0.026, 0.341, deep - 0.13, yi + 0.028, 0.391, zinc);
    for (let x = 214.217; x < deep - 0.182; x += 0.146) panel(x - 0.013, x + 0.012, yi, 0.377, 1.153, iron);
  }
}
export function madisonVerge() {
  B(213.581, 1701.393, 0.081, 218.244, 1713.319, 0.178, soil);
  edge(213.639, 1701.467, 216.311, 1701.467, 0.349);
  edge(216.311, 1701.467, 218.264, 1703.371, 0.349);
  edge(218.264, 1703.371, 218.247, 1713.285, 0.349);
  edge(218.247, 1713.285, 213.752, 1713.274, 0.349);
  border([214.783, 1702.963], [214.817, 1707.7], species.Hydrangea, 1.393, 1.64, 1.077, 0.176);
  border([214.836, 1709.172], [214.864, 1712.959], species.Box, 1.159, 1.093, 0.634, 0.179);
  border([216.215, 1712.656], [217.82, 1712.074], species.Sedge, 0.738, 0.741, 0.587, 0.168);
  border([217.599, 1705.87], [217.603, 1711.657], species.Hosta, 0.903, 0.938, 0.677, 0.17);
  shrub(216.176, 1703.757, species.Yew, 1.405, 1.862, 0.17);
  shrub(216.533, 1710.369, species.Spirea, 1.337, 0.854, 0.17);
  patio(1713.454, 1716.356, 216.314);
  B(216.377, 1713.476, 0.089, 218.554, 1716.415, 0.167, gravel);
  B(213.727, 1716.386, 0.115, 218.449, 1740.876, 0.186, soil);
  edge(218.452, 1716.401, 218.446, 1740.837, 0.238);
  edge(218.446, 1740.837, 214.067, 1740.836, 0.238);
  border([217.954, 1716.76], [217.923, 1722.804], species.Striped, 1.047, 1.019, 0.645, 0.18);
  border([215.337, 1717.167], [215.359, 1720.569], species.Spirea, 1.122, 1.22, 0.753, 0.181);
  for(const [x,y,n,s,h] of [
    [215.479,1721.651,'Yew',1.231,1.667],[215.811,1722.825,'Hosta',.897,.756],
    [215.308,1723.497,'Sedge',.792,.68],[215.349,1724.721,'Yew',1.279,1.463],
    [215.991,1725.39,'Lily',.869,.804]
  ])shrub(x,y,species[n],s,h,.179,y*.313);
  border([217.899, 1724.518], [217.938, 1729.669], species.Lily, 0.793, 0.974, 0.778, 0.181);
  patio(1726.522, 1729.358, 216.675);
  border([214.998, 1730.394], [215.077, 1736.966], species.Sedge, 1.139, 1.188, 0.743, 0.18);
  border([217.697, 1731.385], [217.71, 1736.77], species.Spirea, 1.016, 1.277, 0.893, 0.18);
  // Break up the exposed centre strip. Keep both patio exits clear.
  for(const [x,y,k,w,h]of [
    [216.291,1717.367,'Violet',.861,.697],[216.747,1718.194,'Hosta',.826,.664],
    [216.403,1719.176,'Hydrangea',1.177,.819],[216.586,1720.241,'Lily',.773,.623],
    [216.706,1721.473,'Sedge',.958,.745],[216.502,1723.746,'Spirea',1.273,.891],
    [216.852,1730.219,'Box',.947,.854],[216.421,1731.173,'Violet',.743,.568],
    [216.243,1732.294,'Yew',1.052,1.262],[216.585,1733.62,'Lily',.692,.754],
    [216.28,1734.527,'Hydrangea',1.241,.866],[216.521,1735.56,'Striped',.873,.711],
    [215.686,1737.58,'Spirea',1.541,.995],[217.162,1738.42,'Lily',1.161,.817],
    [214.792,1738.571,'Hosta',.871,.617]
  ])shrub(x,y,species[k],w,h,.186,y);
  border([214.478, 1739.743], [217.504, 1739.86], species.Yew, 0.889, 1.045, 0.913, 0.183);
  // 200 Madison is beyond the end of the residential patios.
  // Carry the level forecourt north to the outside lane, without
  // creating a ground-floor tunnel through the wing.
  slabWalk(213.861,1740.865,218.701,1757.155,'y',.189,1.438);
  for(const x of [214.877,216.146,217.441]){
    B(x,1740.893,.186,x+.022,1746.371,.194,ash);
    B(x,1749.434,.186,x+.022,1757.124,.194,ash);
  }
  // One continuous canopy. The post beside the drive falls north of
  // both the approach splay and the uninterrupted sidewalk.
  B(213.851,1742.331,2.657,218.204,1755.291,2.902,canopy);
  B(218.151,1742.313,2.587,218.284,1755.316,2.927,canopy);
  for(const y of [1742.297,1755.243])
    B(213.853,y,2.593,218.228,y+.091,2.924,canopy);
  for(let i=0;i<27;i++){
    const x=213.934+i*.156;
    B(x,1742.376,2.608,x+.152,1755.261,2.666,oak);
  }
  for(const x of [215.26,217.32])for(const y of [1743.606,1746.272,1749.374,1752.061,1754.178]){
    rod(v(x,y,2.593),v(x,y,2.614),.122,ink,8);
    rod(v(x,y,2.585),v(x,y,2.597),.088,lamp,8);
  }
  for(const y of [1742.828,1745.627,1754.472]){
    B(217.316,y-.164,.164,217.654,y+.163,2.645,canopy);
    B(217.272,y-.198,.167,217.681,y+.189,.542,lead);
    B(217.274,y-.196,2.569,217.701,y+.196,2.647,zinc);
    block(217.272,y-.198,217.681,y+.189);
  }
  // The sign base sits south of the entrance. Avoid an unverified
  // tenant name. The only street number is on the east-facing glazing.
  B(215.614,1742.858,.171,215.918,1743.989,.401,concrete);
  B(215.677,1742.963,.397,215.827,1743.874,1.385,ink);
  B(215.827,1743.016,.518,215.843,1743.817,1.307,zinc);
  for(const h of [.743,.872,1.126])B(215.843,1743.124,h,215.86,1743.672,h+.034,lead);
  block(215.614,1742.858,215.918,1743.989);
  // Free-standing slatted seat on the building side of the open apron.
  for(const y of [1750.337,1752.519]){
    B(214.443,y,.178,215.028,y+.123,.557,concrete);
    rod(v(214.521,y+.059,.523),v(214.399,y+.059,1.122),.033,ink,5);
  }
  for(let i=0;i<5;i++){
    B(214.464+i*.116,1750.114,.554,214.565+i*.116,1752.831,.608,oak);
    B(214.481-i*.016,1750.124,.666+i*.087,214.537-i*.016,1752.813,.744+i*.087,oak);
  }
  block(214.389,1750.114,215.034,1752.831);
  for(const [x,y,k]of [[214.966,1749.612,species.Sedge],[214.858,1753.463,species.Spirea]]){
    rod(v(x,y,.179),v(x,y,.814),.293,cream,12,.386);
    rod(v(x,y,.797),v(x,y,.858),.403,cream,12);
    rod(v(x,y,.856),v(x,y,.87),.345,soil,12);
    shrub(x,y,k,.899,.703,.869);
    block(x-.359,y-.359,x+.359,y+.359);
  }
}

const canopy=new M(0x496066,.323);
export const chalkPanel=new M(0xd5d6cf,.248),groundBrick=new M(0x403938,.0215);

export function madisonEntrance(a,b,t){
  const x=(a+b)*.5,l=x-.947,r=x+.947;
  door(x,.114,.186,r-l,2.247,ink);
  for (const [p,q]of [[a,l],[r,b]]){
    B(p,-.013,.141,q,.178,.229,ink);
    panel(p,q,.113,.229,2.428,paleglass);
    B(p,-.051,1.964,q,.131,2.017,ink);
  }
  B(a,-.037,2.398,b,.171,2.472,ink);
  B(a,.061,2.471,b,.168,t,canopy);
  label('200',(a+l)*.5,.073,.823,.622,.212,cream);
  B(a+.127,-.113,1.267,a+.349,.061,1.594,ink);
  for(const h of [1.341,1.441,1.513])panel(a+.161,a+.316,-.118,h,h+.018,zinc);
  // Real thickness to the sides, floor, back passage and suspended soffit.
  B(a,.118,.101,b,3.273,.184,stone);
  B(a,.061,2.413,b,3.281,2.476,cream);
  for(const p of [a,b])B(p-.043,.079,.154,p+.042,3.324,2.441,lead);
  B(a,3.171,.179,b,3.262,2.438,iron);
  door(x-.306,3.116,.177,1.662,2.173,ink);
  B(x+.678,2.811,.171,b-.044,3.117,2.317,oak);
  B(x+.792,2.753,1.013,b-.146,2.836,2.127,ink);
  for(const y of [1.089,1.363,1.637,1.911])B(x+.833,2.735,y,b-.202,2.788,y+.125,ash);
  B(x+.575,1.636,.183,b-.173,2.187,1.109,oak);
  B(x+.481,1.55,1.106,b-.073,2.249,1.18,stone);
  B(x+.826,1.921,1.174,x+.935,1.985,1.536,zinc);
  B(x+.711,1.876,1.33,x+1.181,1.926,1.56,ink);
  for(const y of [.705,2.369])B(a+.429,y,2.376,b-.431,y+.066,2.422,lamp);
}
