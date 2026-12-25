import * as T from 'three/webgpu';
export function geometry(part) {
  const geo = part.tag < 0 ? new T.InstancedBufferGeometry() : new T.BufferGeometry();
  const { positions, normals, colors, finish, indices, ids, weights, sphere } = part;
  geo.setAttribute('position', new T.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new T.BufferAttribute(normals, 4, true));
  geo.setAttribute('color', new T.BufferAttribute(colors, 4, true));
  geo.setAttribute('finish', new T.BufferAttribute(finish, 1));
  if (ids) {
    geo.setAttribute('skinIndex', new T.BufferAttribute(ids, 4));
    geo.setAttribute('skinWeight', new T.BufferAttribute(weights, 4));
  }
  geo.setIndex(new T.BufferAttribute(indices, 1));
  geo.boundingSphere = new T.Sphere(new T.Vector3().fromArray(sphere), sphere[3]);
  return geo;
}
