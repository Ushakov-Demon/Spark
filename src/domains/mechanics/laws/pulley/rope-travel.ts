/** The rope pulled to lift the load by h: every supporting section shortens by h, so s = n·h. */
export const ropeTravel = (height: number, ropes: number): number => height * ropes;
