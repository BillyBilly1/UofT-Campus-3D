// St Hilda's portico. © OpenStreetMap contributors, way 61924830.
// Existing surveyed stairs, west sidewalk 12002 and the two curb
// stations on Devonshire control this driveway. The intermediate fillet
// widths are inferred from the City's 2025 orthophoto. Campus metres.
// Outside, inside, top Z. Share each normal with the next panel.
export const hildaRows=[
  [585.4828,369.824,585.4861,375.118,.129],
  [583.53,369.97,583.536,375.252,.166],
  [581.105,370.2,581.089,375.495,.166],
  [578.832,370.6,579.061,375.923,.166],
  [576.67,371.37,577.555,376.569,.166],
  [574.84,372.448,576.222,377.602,.167],
  [573.127,374.062,575.221,379.042,.168],
  [571.767,375.981,574.614,380.695,.168],
  [570.752,378.39,574.299,382.32,.169],
  [570.021,381.289,574.193,384.184,.17],
  [569.563,384.166,574.172,386.98,.17],
  [569.202,387.39,574.185,389.45,.172],
  [569.064,390.935,574.221,390.935,.176],
  [569.064,395.547,574.318,395.547,.176],
  [569.191,399.14,574.435,398.82,.172],
  [569.492,403.224,574.574,402.712,.17],
  [570.068,407.141,574.951,405.993,.17],
  [570.816,410.196,575.511,408.565,.169],
  [572.041,412.639,576.315,410.503,.168],
  [573.721,414.565,577.405,411.844,.168],
  [575.68,415.999,578.788,412.747,.167],
  [578.281,417.041,580.241,413.227,.166],
  [581.321,417.691,581.914,413.474,.166],
  [583.784,418.055,583.791,413.595,.166],
  [585.4003,418.242,585.4339,413.698,.129],
];
export const hildaWalk=[[569.064,390.935],[565.651,390.682],[565.654,395.747],[569.064,395.547]];
export const hildaSpur=[[574.221,390.935],[577.191,392.016],[577.191,394.36],[574.318,395.547]];
export const hildaFootprint=[...hildaRows.map(([x,y])=>[x,y]),
  ...hildaRows.map(([,,x,y])=>[x,y]).reverse()];
const triangles=[];
for(let i=1;i<hildaRows.length;i++){
  const [x,y,u,t,z]=hildaRows[i-1],[a,b,c,d,h]=hildaRows[i];
  triangles.push([[x,y,z],[a,b,h],[c,d,h]],[[x,y,z],[c,d,h],[u,t,z]]);
}
for(const q of [hildaWalk,hildaSpur]){
  const [a,b,c,d]=q.map(([x,y])=>[x,y,.176]);
  triangles.push([a,b,c],[a,c,d]);
}
export const hildaPanels=triangles;
const side=([x,y],[u,t],a,b)=>(u-x)*(b-y)-(t-y)*(a-x);
export function hildaLevel(x,y){
  if(x<565.65||x>585.49||y<369.82||y>418.25)return;
  for(const [a,b,c] of triangles) {
    const det=side(a,b,c[0],c[1]);
    const u=side(b,c,x,y)/det,v=side(c,a,x,y)/det;
    if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)return c[2]+u*(a[2]-c[2])+v*(b[2]-c[2]);
  }
}
