/** Acceleration of a ball rolling down a slope without slipping: a = g·sin α / (1 + I/(m·r²)); a solid ball — I = 2/5·m·r². */
export const rollingAcceleration = (g: number, sinSlope: number, inertiaShare = 2 / 5): number => (g * sinSlope) / (1 + inertiaShare);
