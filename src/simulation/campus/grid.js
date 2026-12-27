// Both packets and the collision bins use this origin. The underlying
// campus survey remains on its original -40..1400, -460..710 rectangle.
export const westOffset = 640;
export const gridWidth = 2368;
export const gridHeight = 1216;
export const cols = gridWidth * 2, rows = gridHeight * 2;
export const collisionCols = Math.ceil(gridWidth / 8), collisionRows = Math.ceil(gridHeight / 8);
