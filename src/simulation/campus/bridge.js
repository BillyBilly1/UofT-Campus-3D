// Local transverse coordinate v follows Wellesley Street West under
// Queen's Park Crescent West. Coordinates in metres, Z is elevation.
export const westFace = 829.46;
export const eastFace = 845.66;
export const bridgeY = (x, v = 0) => 9.11 - (x - 830.49) * 0.16222 + v;
export const spring = (v) => 3.91 - 0.19 * (v / 9) ** 2;

// Taper the four surveyed edges to meet the existing footway / roadway
// on each side. The southern road curves to the east before the merge.
export const toe = 10.8;
const section = [westFace - toe, westFace, 833.89, 842.89, eastFace, eastFace + toe];
// Intersections of the skew terminal planes with both walk edges
// and both asphalt edges of the local UTSG survey. Take the geometry
// all the way to that common normal, leaving the underpass independent.
const south = [820.132, 830.932, 834.927, 844.507, 847.048, 857.848];
const north = [819.169, 829.969, 833.404, 842.427, 844.816, 855.616];
function mix(t) {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
}
function bend(x, v, inverse) {
  const s = mix((Math.abs(v) - 46.2) / 22);
  if (s === 0) return x;
  const goal = v < 0 ? south : north;
  let a = section[0] + s * (goal[0] - section[0]);
  for (let i = 1; i < section.length; i++) {
    const b = section[i] + s * (goal[i] - section[i]);
    const l = section[i - 1],
      r = section[i];
    if (i === section.length - 1 || x <= (inverse ? b : r)) {
      return inverse ? l + ((x - a) * (r - l)) / (b - a) : a + ((x - l) * (b - a)) / (r - l);
    }
    a = b;
  }
}
export const approachX = (x, v) => bend(x, v, false);
export const curbRise = (v) => 0.14 - 0.103 * mix((Math.abs(v) - 59.2) / 9);
// Builder-only outline of the two on-grade approaches. Follow the
// same one metre longitudinal stations as the actual tessellation.
export function crescentApproach(x,y){
  const v=y-bridgeY(x);
  if(Math.abs(v)<46.2||Math.abs(v)>68.2)return false;
  const u=bend(x,v,true);
  return u>=westFace && u<=eastFace;
}
export function crescentLandings() {
  return [-1,1].map(sign=>{
    const edge=x=>Array.from({length:17},(_,j)=>{
      const t=sign*(52.2+j),u=approachX(x,t);
      return [u,bridgeY(u,t)];
    });
    return [...edge(westFace),...edge(eastFace).reverse()];
  });
}
export function deck(x, v) {
  const run = Math.max(0, Math.abs(v) - 10.2);
  // A shallow vertical curve at each end of the 58 m approach.
  const rise = run < 4 ? (run * run) / 8 : run < 54 ? run - 2 : run < 58 ? 54 - (58 - run) ** 2 / 8 : 54;
  const z = 4.48 - (rise * (4.48 - 0.141)) / 54 - .012*mix((run-54)/4);
  return x < 833.89 || x > 842.89 ? z + curbRise(v) : z;
}

// Slopes outside both abutments taper down to the plain at the toe. The
// bank drops away from the approach to reveal its stone retaining wall.
export function bank(x, v) {
  const distance = Math.max(westFace - x, x - eastFace);
  const side = Math.min(1, Math.max(0, (Math.abs(v) - 9) / 11));
  const grade = 0.168 - 0.067 * mix((Math.abs(v) - 56.2) / 12);
  return grade + (deck(x, v) - grade) * (1 - distance / toe) * side;
}

export function overlap(x, y) {
  return x > westFace + 0.43 && x < eastFace - 0.43 && Math.abs(y - bridgeY(x)) < 9;
}
export function onDeck(x, y, previous) {
  // The lower abutment is rasterized on a sixth-metre grid and extends
  // slightly past v=9. The physical upper slab spans the full v=10.2.
  return previous > 2.4 && x > westFace + 0.43 && x < eastFace - 0.43 && Math.abs(y - bridgeY(x)) <= 10.2;
}
export function rail(x, y, previous) {
  if (x < 829 || x > 846.1 || y < -6 || y > 23) return false;
  const distance = Math.min(Math.abs(x - westFace), Math.abs(x - eastFace));
  if (distance >= 0.43) return false;
  const run = Math.abs(y - bridgeY(x));
  return run <= 12.42 && (previous > 2.4 || run >= 9);
}

// At the two stacked positions, continuity of support decides which
// surface is underfoot. The default is the lower road for 2D map picks.
export function bridgeSurface(x, y, previous) {
  if ((x >= 812.68 && x < 819.9) || (x > 851.1 && x <= 854.18)) {
    const { v0, v1, north, south, road, side } = landing(x);
    if (y >= v0 && y <= v1) return y > north || y < south ? side : road;
  }
  const v = y - bridgeY(x),
    run = Math.abs(v);
  x = bend(x, v, true);
  if (run > 68.2 || x < westFace - toe || x > eastFace + toe) return null;
  if (x >= westFace && x <= eastFace) {
    if (run >= 9 || previous > 2.4) return deck(x, v);
  } else if (run >= 9) {
    return bank(x, v);
  }
  if (x < 819.9 || x > 851.1) return null;
  return v <= -6.37 || v >= 4.7 ? 0.286 : 0.19;
}

// Match the skew, asymmetric opening to both existing crosswalks. The
// approach at Hart House bends north in the last seven metres.
export function landing(x) {
  const west = x <= 819.9;
  const start = west ? 812.68 : 854.18,
    end = west ? 819.9 : 851.1;
  const t = (x - start) / (end - start);
  const axis = west ? 8.26 : 5.27;
  const y = axis + (bridgeY(end) - axis) * t;
  const south = y - 3.57 - (6.37 - 3.57) * t;
  const north = y + 3.61 + (4.7 - 3.61) * t;
  const v0 = y - 6.82 - (9 - 6.82) * t;
  const span = west ? 7.2 : 6.64;
  const v1 = y + span + (9 - span) * t;
  return { x, south, north, v0, v1, road: 0.136 + 0.054 * t, side: 0.173 + 0.113 * t };
}
