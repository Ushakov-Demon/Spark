import { gearTurns } from './gear-ratio.js';

/**
 * A train of gears, each meshing with the next (teeth from the driver on): the last one's turns and whether it turns the
 * way the driver does. The middle gears do not change the ratio — only the first and the last count — but each mesh
 * reverses the direction.
 */
export const gearTrain = (turns: number, teeth: readonly number[]): { readonly turns: number; readonly sameDirection: boolean } => ({
  turns: teeth.length < 2 ? turns : gearTurns(turns, teeth[0]!, teeth[teeth.length - 1]!),
  sameDirection: (teeth.length - 1) % 2 === 0,
});
