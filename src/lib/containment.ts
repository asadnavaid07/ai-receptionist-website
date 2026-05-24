import { CSSProperties } from "react";

/**
 * CSS containment to prevent layout recalculations from propagating to parent elements
 * This significantly improves performance on animated sections
 */
export const containmentStyles: CSSProperties = {
  contain: "layout style paint",
  willChange: "contents",
};

/**
 * Optimized containment for animations (uses transform containment instead of layout)
 * Better for animated elements as it doesn't prevent resize observations
 */
export const animationContainmentStyles: CSSProperties = {
  contain: "style paint",
};

/**
 * Lightweight containment for text-heavy sections
 */
export const textContainmentStyles: CSSProperties = {
  contain: "style paint",
};
