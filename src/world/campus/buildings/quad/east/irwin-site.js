// One terraced T137716 roof spans eight physical setbacks. The address
// register and 40 Irwin photographs show twelve occupied front doors.
// The west half of each pair is the entrance to a different dwelling.
export const northIrwin=[
  [[1415.97,252.55],[1421.73,252.46],[1422.41,264.57],[1416.16,264.67], [44,42]],
  [[1421.7,250.4],[1426.66,250.32],[1427.34,262.7],[1422.38,262.78], [40]],
  [[1426.62,247.95],[1431.62,247.87],[1432.46,260.25],[1427.30,260.33], [38,36]],
  [[1431.59,246.04],[1436.43,245.96],[1437.46,258.14],[1432.42,258.23], [34]],
  [[1436.40,243.94],[1441.47,243.86],[1442.58,256.04],[1437.43,256.12], [32,30]],
  [[1441.44,241.92],[1446.55,241.83],[1447.39,254.13],[1442.55,254.21], [28]],
  [[1446.52,239.55],[1451.79,239.46],[1452.54,251.80],[1447.35,251.88], [26,24]],
  [[1451.75,237.38],[1457.98,237.28],[1458.19,250.19],[1452.52,250.28], [22]],
];
export const northStep={base:.196,top:.648,start:-2.083,going:.324};
export function northPorch([a,b,,,numbers]){
  const w=Math.hypot(b[0]-a[0],b[1]-a[1]),pair=numbers.length===2;
  const shift=numbers[0]===44?.463:0;
  const doors=pair?[.732+shift,1.912+shift]:[w-.879];
  const left=doors[0]-.635,right=doors.at(-1)+.648;
  return {w,left,right,doors,pair,bay:pair?(w+right)/2:left/2};
}
