import { MeshStandardMaterial, DoubleSide } from 'three';
// finish also selects the metric procedural grain in the game shader.
export const palette = {
  cutStone: [0xc5b59b, 0.0212],
  limestone: [0xc5b59b, 0.0216],
  sandstone: [0xae8665, 0.0216],
  brick: [0x9f5240, 0.0215],
  concrete: [0xa4a09b, 0.0214],
  glass: [0xcde5ee, -6],
  upperGlass: [0xbad6df, -7],
  steel: [0x49515b, 0.71],
  brass: [0xb39458, 0.82],
  copper: [0x567f75, 0.54],
  slate: [0x45515a, 0.2],
  asphalt: [0x59575a, 0.0213],
  grass: [0x657441, 0.0217],
  foliage: [0x537139, -0.76],
  bark: [0x634332, -0.75],
  wood: [0x87502d, 0.095],
  light: [0xffdeae, 2.4],
};
export function material(input = 'limestone') {
  if (input?.isMaterial) return input;
  const options = typeof input === 'object' ? input : { color: input };
  const key = options.base ?? (palette[input] ? input : null);
  if (key && !palette[key]) throw Error('Unknown material ' + key);
  const [tint, tag] = palette[key] ?? [0xffffff, 0];
  const finish = options.finish ?? tag,
    glass = finish < -5;
  const m = new MeshStandardMaterial({
    color: options.base ? (options.color ?? tint) : key ? tint : (options.color ?? tint),
    roughness: options.roughness ?? (glass ? 0.12 : 0.86 - 0.62 * Math.max(0, Math.min(1, finish))),
    metalness: options.metalness ?? (finish >= 0.51 && finish <= 1 ? 0.45 : 0),
    side: DoubleSide,
    map: options.texture ?? null,
    transparent: glass || options.opacity < 1,
    opacity: options.opacity ?? (glass ? 0.38 : 1),
    depthWrite: !glass,
  });
  m.name = key ?? 'custom';
  m.userData.finish = finish;
  return m;
}
