// Eye XYZ and aim XYZ in campus metres. Quadratic Bezier controls, not stops.
export const fps = 60;
export const raster = [2599, 1462]; // fixed offline reference raster, independent of the live High preset
export const shots = {
  college: {
    length: 270, fov: 41, light: 'day', aperture: .009,
    path: [[620,-72,2.4,640,0,12], [631,-60,3.8,641.72,0,14.4], [641.72,-51,6.2,641.72,0,15.5]],
  },
  rotunda: {
    length: 240, fov: 56, light: 'east', aperture: .008, focus: 22,
    path: [[630.4,-175.2,3.2,610,-180,10.2], [627.4,-168,3.65,608,-179,10.4], [622,-162,4.3,605,-177,10.7]],
  },
  trinity: {
    length: 240, fov: 47, light: 'day', aperture: .009,
    path: [[730,224.8,3.7,715,268,12.5], [723,226,4.5,716,268,13], [716,230,6,716,268,14]],
  },
  vault: {
    length: 300, samples: 8, fov: 60, light: 'late', aperture: .003, lift: 1.07, shutter: .32, radius: 68,
    path: [[692.91,88.7,2.1,693.3,102,4.6],[693.3,100,2.45,693.5,113,4.4],[693.63,111,3,693.8,123,4]],
  },
  dial: {
    length: 228, fov: 28, near: 2.2, light: 'gold', aperture: .009, radius: 57,
    path: [[689.55,84.35,16.55,692.45,98,21.5], [692.95,82.92,18.55,693.1,98,21.5], [696.52,83.9,20.2,693.85,98,21.5]],
  },
  tower: {
    length: 222, fov: 48, light: 'gold', aperture: .009,
    path: [[695,49,13.4,693,100,23.3],[700,45,15,693,100,23.4],[707,41,18,693,100,23.6]],
  },
  finale: {
    length: 300, fov: 39, light: 'gold', aperture: .011, radius: 103, ease: .25,
    path: [[671,-57,9.2,646,0,15.3],[665,-70,16,642,0,15.1],[654,-87,23.5,640,0,14.5]],
  },
};

export function pose(shot, frame) {
  const [a, b, c] = shot.path;
  const s = frame / (shot.length - 1);
  const t = s - (shot.ease ?? 0.17) * Math.sin(2*Math.PI*s)/(2*Math.PI);
  return a.map((v,i) => (1-t)**2*v + 2*t*(1-t)*b[i] + t*t*c[i]);
}
