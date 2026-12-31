// Municipal 2025 polygons 142187/188/189. OID 142190 repeats 142189.
// The lobby is glazed up to a single ridge. Neither the glass nor its
// furniture may create a second set of obstacles over the canopy.
export const hall=[
 [1415.405,-1128.167],[1422.547,-1135.184],[1426.28,-1135.179],
 [1426.282,-1136.426],[1429.87,-1134.721],[1430.61,-1133.966],
 [1432.398,-1129.891],[1431.473,-1129.91],[1431.401,-1126.383],
 [1424.454,-1119.542],[1422.245,-1125.259],[1421.905,-1125.617],
 [1421.635,-1125.899],
];
export const southFin=[[1422.547,-1135.184],[1422.553,-1138.751],[1426.285,-1138.746],[1426.28,-1135.179]];
export const eastFin=[[1431.473,-1129.91],[1435.247,-1129.832],[1435.174,-1126.305],[1431.401,-1126.383]];
export const eastCap=[[1431.995,-1129.366],[1434.703,-1129.31],[1434.653,-1126.85],[1431.944,-1126.905]];
export const faceRing=[hall[0],southFin[0],southFin[1],southFin[2],hall[3],hall[4],hall[5],hall[6],
 eastFin[1],eastFin[2],hall[8],hall[9],hall[10],hall[11],hall[12]];
export const abscissa=([x,y])=>(x-y-2554)*Math.SQRT1_2;
export const ordinate=([x,y])=>(x+y-296)*Math.SQRT1_2;
// Two independent inclined returns in the 2023 TRCA cloud, changing
// pitch along the short south-east hip. Datum 90.642 m, as in w34545829.
export const seam=([x,y])=>.5243*(x-1425)+.5272*(y+1129)+.1988;
export const hip=p=>abscissa(p)-5.159;
export function atriumRoof(x,y){
  const u=x-1425,t=y+1129;
  return Math.min(12.5114-.261*u-.2653*t,12.7102+.2633*u+.2619*t)
      -Math.max(0,hip([x,y]))*1.189;
}
