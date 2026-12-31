// Walton Street at Chelsea Hotel. City of Toronto Edge of Road 54393,
// © City of Toronto, Open Government Licence – Toronto. Working grid in
// metres. The west edge eases 0.79 m past the existing loading bollards.
// The north entrance from lane 27286 stays open. This is a surveyed
// turning court, including the asymmetric south lobe and its true throat.
export const waltonBed = [
  [1542.0, -719.8886],
  [1542.0, -711.9149],
  [1534.1244, -711.9807],
  [1531.8164, -711.2493],
  [1531.1167, -711.1298],
  [1529.9374, -711.055],
  [1528.7641, -711.1281],
  [1527.6192, -711.3981],
  [1526.5358, -711.8574],
  [1525.545, -712.4927],
  [1524.8384, -713.1155],
  [1524.0432, -714.2415],
  [1523.6981, -715.2804],
  [1523.4594, -716.1812],
  [1523.2416, -717.1278],
  [1523.0666, -718.3514],
  [1523.0463, -719.0949],
  [1523.0965, -719.8369],
  [1523.2151, -720.6106],
  [1523.3719, -721.3454],
  [1523.5471, -722.0584],
  [1523.7179, -722.7218],
  [1523.9068, -723.3705],
  [1524.1499, -723.9807],
  [1524.5289, -724.547],
  [1525.0699, -725.064],
  [1525.7385, -725.5931],
  [1526.3299, -725.9807],
  [1526.9577, -726.3114],
  [1527.615, -726.5819],
  [1528.5264, -726.8442],
  [1529.11, -726.9363],
  [1529.8979, -726.9477],
  [1530.6772, -726.8316],
  [1531.4276, -726.5909],
  [1532.1293, -726.2323],
  [1532.6123, -725.8914],
  [1533.5713, -725.1042],
  [1535.081, -723.787],
  [1536.5061, -722.3772],
  [1537.5157, -721.263],
  [1538.0081, -720.8551],
  [1538.6924, -720.4385],
  [1539.4335, -720.1349],
  [1540.2135, -719.953],
  [1541.0123, -719.8974],
];
export const waltonEnd = waltonBed[0][0];
export const waltonRadius = (waltonBed[1][1] - waltonBed[0][1]) * .5;
export const waltonCentre = (waltonBed[1][1] + waltonBed[0][1]) * .5;
export function inWalton(x,y) {
  if (x>waltonEnd || x<1523 || y< -727 || y> -711) return false;
  let odd=false;
  let a=waltonBed.at(-1);
  for (const b of waltonBed) {
    if ((a[1]>y)!==(b[1]>y) && x<a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])) odd=!odd;
    a=b;
  }
  return odd;
}
