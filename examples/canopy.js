import { createBuilding } from '../src/modeling/index.js';
import { TorusGeometry, Mesh, MeshStandardMaterial } from 'three';
export default function canopy() {
  const hall = createBuilding({ name: 'Atrium' });
  hall.curtainWall({ position: [0, 2, 0], height: 6 });
  hall.surface({
    material: 'copper',
    columns: 60,
    rows: 32,
    point: (u, v) => [14 * u - 7, 6 * v - 3, 6.3 + Math.sin(3 * Math.PI * u) * (0.3 + v)],
  });
  hall.add(
    new Mesh(new TorusGeometry(1.5, 0.15, 12, 52), new MeshStandardMaterial({ color: 0xaf7837 }))
      .rotateX(Math.PI / 2)
      .translateY(3.4),
  );
  hall.floor({ width: 15, depth: 8 });
  hall.repeat({ step: [3, 0, 0], count: 5, position: [-6, -2, 0] }, (p) =>
    p.column({ height: 6.44, radius: 0.12, material: 'steel' }),
  );
  return hall;
}
