// Shared by the uphill street mesh and the offline inspection camera.
export const slope=[
  [1895,-68.88,.013],[1905,-68.714,1.19],[1922.03,-68.466,4.38],
  [1934,-68.225,7.43],[1949.27,-67.913,11.34],[1956.38,-67.854,13.27],
  [1980,-67.403,17.916],[1990.43,-67.253,19.227],[2000,-67.145,20.271],
];
// Walmer bends east and becomes Austin Terrace. The centre stations at
// the bend are the midpoints of OSM 42705260 and 1423867735. Beyond the
// merge they follow 19930060. Widths, curb radii and the tree line come
// from the 2025 orthophoto. Heights above the turn are extrapolated.
export const turn=[
  // x, y, road height, bearing from north, radius to curb, median
  [-67.145,2000,20.271,0,6.66,.66],[-66.482,2005.721,20.975,.151,6.533,.66],
  [-64.686,2011.249,21.531,.366,6.139,.57],[-62.393,2015.881,22.041,.6,5.837,.41],
  [-58.813,2021.118,22.681,.908,5.112,.12],[-53.41,2025.99,23.041,1.094,3.924,0],
  [-46.15,2029.12,23.287,1.289,3.618,0],[-38.45,2030.27,23.39,1.478,3.522,0],
  [-23.808,2030.906,23.433,1.527,3.504,0],[-8.77,2031.56,23.52,1.527,3.492,0],
];

// Former lakeshore north of Davenport.
export const bluff = [
  [1880, -0.04], [1883.95, 0.09], [1887.63, 0.12], [1896, 2.67],
  [1902.06, 5.09], [1909.16, 10.12], [1916, 13.3], [1920.9, 15.82],
  [1926.28, 18.49],
  [1940, 19.87],
  [1958, 21.63],
  [1976, 23],
];
export function shift(x) {
  return 0.075 * Math.max(-105, x < 108 ? x - 108 : Math.max(0, x - 138));
}
