import { Streetscape } from './infrastructure/index.js';
export { material, palette } from '../engine/materials/palette.js';
export { emit } from './emit.js';
export const createBuilding = (options) => new Streetscape(options);
export const createStreet = createBuilding;
