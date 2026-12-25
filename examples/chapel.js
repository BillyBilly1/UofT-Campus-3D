import { createBuilding } from '../src/modeling/index.js';
export default function chapel() {
  const hall = createBuilding({ name: 'Gatehouse', position: [120, 85, 0], rotation: 90 });
  hall.wall({
    width: 18,
    height: 9,
    material: 'limestone',
    collision: true,
    openings: [{ width: 3, height: 5, style: 'gothic' }],
  });
  hall.archEntrance({ width: 3, height: 5, depth: 0.82, style: 'gothic', material: 'sandstone' });
  hall.mirror('x', (side) => {
    side.windowArray({
      position: [5.66, -0.24, 0],
      rows: 2,
      columns: 3,
      spacing: 2.13,
      rowHeight: 3.89,
      style: 'gothic',
      height: 3.09,
      trim: 'brass',
    });
    side.column({ position: [2.14, -0.4, 0], height: 8.95 });
    side.spire({ position: [2.14, -0.4, 10.3], height: 2.7, radius: 0.56 });
  });
  hall.roof({ position: [0, 4, 9], rotation: 90, width: 9, depth: 19, height: 3, hip: 2 });
  hall.facade({ position: [0, 8, 0], rotation: 180, width: 18, height: 9, columns: 6, material: 'brick' });
  for (const x of [-9, 9])
    hall.facade({ position: [x, 4, 0], rotation: Math.sign(x) * 90, width: 8, height: 9, columns: 3 });
  hall.stairs({ position: [0, -1.72, -0.9], width: 3.5 });
  return hall;
}
