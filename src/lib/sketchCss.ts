import type { CSSProperties } from "react";
import { sketchLine } from "./sketch.ts";

/**
 * Hand-drawn strokes for CSS, where an SVG element cannot go: around text the client edits (a link's label, a word
 * marked in a title), which is the CMS's markup, not ours. The stroke becomes a mask: the element paints it with
 * `background: currentColor` (or any color) and `mask: var(--…)`. Deterministic, so the build, the Worker and the
 * browser render the same markup.
 */

export function svgUrl(svg: string) {
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** A wavy pen line (Sketch.tsx → SketchUnderline) stretched over the box it is drawn in. */
export function underlineMask(seed: number, strokeWidth = 3) {
    return svgUrl(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 20" preserveAspectRatio="none"><path d="${sketchLine(seed, 200, 20, 3.4)}" fill="none" stroke="#000" stroke-width="${strokeWidth}" stroke-linecap="round"/></svg>`,
    );
}

/** The scribbled strike-through of Sketch.tsx → HandStrike. */
export function strikeMask(strokeWidth = 7) {
    return svgUrl(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M4 19c30-4 62-8 96-7 34 1 62-2 96-6M10 12c40 2 88 5 176 3" fill="none" stroke="#000" stroke-width="${strokeWidth}" stroke-linecap="round"/></svg>`,
    );
}

/** Custom properties for `style`. */
export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;
