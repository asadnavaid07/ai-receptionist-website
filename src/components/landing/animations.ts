/**
 * Animations optimized for performance
 * These animations use transform and opacity which don't trigger layout reflows
 */

// Disabled animations for mobile/reduced motion users
const disabledAnimation = {
  initial: { opacity: 1 },
  animate: { opacity: 1 },
  transition: { duration: 0 },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Get animation based on whether animations should be reduced
 * @param shouldReduce - whether to disable animations (mobile, reduced motion preference)
 * @param animation - the animation object to return
 */
export function getAnimation(shouldReduce: boolean, animation: typeof fadeInUp) {
  if (shouldReduce) return disabledAnimation;
  return animation;
}

/**
 * Get stagger container animation based on whether animations should be reduced
 */
export function getStaggerAnimation(shouldReduce: boolean) {
  if (shouldReduce) {
    return {
      animate: {
        transition: { staggerChildren: 0 },
      },
    };
  }
  return staggerContainer;
}

