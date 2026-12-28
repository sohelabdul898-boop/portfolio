import { motion as motionConfig } from "../constants/theme";
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionConfig.duration.normal,
      ease: motionConfig.easing,
    },
  },
};

// Sirf opacity wala fade-in (glow, background ke liye)
export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: motionConfig.duration.slow },
  },
};

// Bachon ko ek ke baad ek animate karne ke liye
export const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: motionConfig.stagger },
  },
};

// Hover par card ko thoda upar uthana
export const hoverLift = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.02,
    transition: { duration: motionConfig.duration.fast },
  },
};