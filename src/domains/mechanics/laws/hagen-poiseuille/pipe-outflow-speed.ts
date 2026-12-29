import { density } from '../density/density.js';
import { laminarHeadLoss } from './poiseuille.js';

/**
 * A liquid let out of a vessel through a pipe and a nozzle, the nozzle `head` below its surface: its speed out of the
 * nozzle. The head is spent on that speed and on the pipe's (laminar) friction: H = v²/(2g) + 32·μ·L·v_pipe/(ρ·g·D²),
 * v_pipe = v·(d/D)² — the same water through the wider pipe, slower.
 */
export const pipeOutflowSpeed = (head: number, g: number, pipe: { readonly length: number; readonly diameter: number }, nozzle: number, liquid: { readonly density: number; readonly viscosity: number }): number => {
  if (head <= 0) return 0;
  const a = 1 / (2 * g);
  const b = laminarHeadLoss(liquid.viscosity, pipe.length, (nozzle / pipe.diameter) ** 2, liquid.density, g, pipe.diameter);
  return (-b + Math.sqrt(b * b + 4 * a * head)) / (2 * a);
};
