import { Vector3, Matrix3, Matrix4, Color, Box3 } from 'three';
import { scene, group, block } from '../engine/geometry/context.js';
// Flatten authoring transforms only at the game boundary. Normals use the
// inverse transpose and reflected transforms reverse the winding.
export function emit(root, name = root.name) {
  root.updateWorldMatrix(true, true);
  group(name);
  const start = scene.v.length;
  const p = new Vector3(),
    n = new Vector3(),
    color = new Color(),
    instance = new Matrix4();
  root.traverseVisible((node) => {
    for (const { width, depth, position } of node.colliders ?? []) {
      const box = new Box3()
        .setFromCenterAndSize(new Vector3(...position), new Vector3(width, depth, 0))
        .applyMatrix4(node.matrixWorld);
      block(box.min.x, box.min.y, box.max.x, box.max.y);
    }
    if (!node.isMesh) return;
    const geo = node.geometry;
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const { position, normal, uv, color: colors } = geo.attributes;
    const end = geo.index?.count ?? position.count;
    const from = geo.drawRange.start,
      to = Math.min(end, from + geo.drawRange.count);
    const parts = Array.isArray(node.material) ? geo.groups : [{ start: 0, count: end, materialIndex: 0 }];
    for (let k = 0; k < (node.isInstancedMesh ? node.count : 1); k++) {
      const world = node.matrixWorld.clone();
      if (node.isInstancedMesh) {
        node.getMatrixAt(k, instance);
        world.multiply(instance);
      }
      const normals = new Matrix3().getNormalMatrix(world),
        order = world.determinant() < 0 ? [0, 2, 1] : [0, 1, 2];
      for (const part of parts) {
        const m = Array.isArray(node.material) ? node.material[part.materialIndex] : node.material;
        if (!m.visible) continue;
        const finish = m.userData.finish ?? (m.transparent ? -6 : (m.metalness ?? 0));
        for (let j = Math.max(from, part.start); j + 2 < Math.min(to, part.start + part.count); j += 3)
          for (const t of order) {
            const i = geo.index ? geo.index.getX(j + t) : j + t;
            p.fromBufferAttribute(position, i).applyMatrix4(world);
            n.fromBufferAttribute(normal, i).applyNormalMatrix(normals);
            color.copy(m.color ?? new Color());
            if (colors) color.multiply(new Color().fromBufferAttribute(colors, i));
            const u = uv?.getX(i) ?? 0,
              v = uv?.getY(i) ?? 0;
            const map = m.map;
            if (map?.image?.data && map.image.data instanceof Uint8Array) {
              const { data, width, height } = map.image;
              const at =
                (Math.floor((u - Math.floor(u)) * width) + width * Math.floor((v - Math.floor(v)) * height)) * 4;
              color.multiply(
                new Color().setRGB(
                  data[at] / 255,
                  data[at + 1] / 255,
                  data[at + 2] / 255,
                  map.colorSpace || 'srgb-linear',
                ),
              );
            }
            scene.v.put(p, n, u, v, color.getHex(), 0, finish, scene.joint);
          }
      }
    }
  });
  return (scene.v.length - start) / 3;
}
