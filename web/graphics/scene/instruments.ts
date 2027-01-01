import { ballAt } from './bodies.js';
import { TABLE, VIEW_TOP } from './constants.js';
import { CM, forceGaugeSvg } from './kit.js';
import type { VesselGeom } from './vessels.js';

/** Measuring instruments on the scene: the dynamometer over the vessel, electronic scales on the table. */
/**
 * Where a body hung on the dynamometer is: its top and height (px) — in the air above the vessel, in the liquid, or on
 * its way between (`at`: 0 — in the air, 1 — in the liquid). The drawing and the sounds take it from here alike.
 */
export function hangBody(h: { into: 'air' | 'liquid'; volume: number; share: number; ball?: boolean; box?: readonly [number, number, number] }, g: VesselGeom, level: number, at_?: number): { top: number; w: number; h: number } {
  // A body of its own shape (a block measured later on the table) at the table's scale; else a generic one, sized by its volume.
  const w = h.box ? h.box[0] * 100 * CM : Math.max(12, Math.min(44, 22 * Math.cbrt(h.volume / 1e-5), g.right - g.left - 10));
  const bh = h.box ? h.box[2] * 100 * CM : h.ball ? w : w * 0.7;
  // In the liquid the body hangs under the surface (or floats on it); in the air, above the rim.
  const inAir = g.top - bh - 26;
  const inLiquid = h.share < 1 ? level - (1 - h.share) * bh : Math.min(g.bottom - bh - 4, level + 10);
  const at = at_ ?? (h.into === 'air' ? 0 : 1);
  return { top: inAir + (inLiquid - inAir) * at, w, h: bh };
}

/** A spring dynamometer (or, beyond its range, a force gauge) hanging over the vessel; its body in the air above it or lowered into the liquid. */
export function dynamometerSvg(h: { display: string; gauge?: boolean; into: 'air' | 'liquid'; color: string; volume: number; share: number; ball?: boolean; box?: readonly [number, number, number] }, g: VesselGeom, level: number, at_?: number): string {
  const x = (g.left + g.right) / 2;
  const { top: bodyTop, w, h: bh } = hangBody(h, g, level, at_);
  // The dial never leaves the picture (its top edge is at VIEW_TOP).
  const top = Math.max(VIEW_TOP + 4, Math.min(g.top - 150, bodyTop - 140));
  const caseH = 92;
  const ticks = Array.from({ length: 11 }, (_, i) => `<path d="M${x - 6},${top + 12 + i * 7} h${i % 5 === 0 ? 8 : 5}"/>`).join('');
  const body = h.ball ? ballAt(x, bodyTop + bh / 2, w / 2, h.color) : `<rect x="${x - w / 2}" y="${bodyTop}" width="${w}" height="${bh}" rx="2" style="fill:${h.color};stroke:rgba(0,0,0,0.35)"/>`;
  // The gauge is 80 tall to the tip of its hook; the string goes on from there.
  if (h.gauge) return `${forceGaugeSvg(x, top, h.display)}<path class="dyn-hook" d="M${x},${top + 80} V${bodyTop}"/>${body}`;
  return `<rect class="dyn-case" x="${x - 12}" y="${top}" width="24" height="${caseH}" rx="5"/>
    <g class="dyn-ticks">${ticks}</g>
    <path class="dyn-pointer" d="M${x + 3},${top + 40} h9"/>
    <path class="dyn-hook" d="M${x},${top + caseH} V${bodyTop}"/>
    ${body}
    <text class="dyn-text" x="${x + 18}" y="${top + 44}">${h.display}</text>`;
}

/** Electronic scales on the table to the right, with the vessel (a small copy) on them and an LCD. */
export function scalesSvg(look: 'kitchen-scale' | 'lab-balance', vessel: string, x0 = 506, w = 118): string {
  const lab = look === 'lab-balance';
  const top = lab ? 286 : 296;
  const seat = lab ? top - 6 : top - 1;
  const load = vessel.replace('<svg class="thumb"', `<svg class="scale-load" x="${x0 + 12}" y="${seat - 78}" width="${w - 24}" height="78" preserveAspectRatio="xMidYMax meet"`);
  return `
    <rect class="scale-body${lab ? ' lab' : ''}" x="${x0}" y="${top}" width="${w}" height="${TABLE - top}" rx="6"/>
    ${lab ? `<rect class="scale-stem" x="${x0 + w / 2 - 4}" y="${seat}" width="8" height="${top - seat}"/><ellipse class="scale-pan" cx="${x0 + w / 2}" cy="${seat}" rx="40" ry="5"/>` : `<rect class="scale-plate" x="${x0 - 3}" y="${top - 3}" width="${w + 6}" height="5" rx="2"/>`}
    ${load}
    <rect class="scale-lcd" x="${x0 + 24}" y="${TABLE - (lab ? 24 : 18)}" width="${w - 48}" height="${lab ? 16 : 14}" rx="2"/>
    <text id="sc-scale-text" class="scale-text" x="${x0 + w / 2}" y="${TABLE - (lab ? 12.5 : 7.5)}" text-anchor="middle"></text>`;
}

/** An electrode plate lying flat (for the pan of the balance): copper, or as coated. */
export function plateSvg(fill: string): string {
  return `<svg class="thumb" viewBox="0 0 80 22"><rect x="6" y="13" width="68" height="7" rx="1.5" style="fill:${fill || '#c8794a'};stroke:#7a4a1f;stroke-width:1.2"/><path d="M10,14.5 h58" style="stroke:rgba(255,255,255,0.35)"/></svg>`;
}
