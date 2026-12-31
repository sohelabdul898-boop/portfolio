// src/components/effects/BlurBob.jsx

import { motion } from "framer-motion";
import { colors, motion as motionConfig } from "../../constants/theme";

export default function BlurBob({
  position = { top: "30%", left: "20%" },
  size = { width: "30%", height: "40%" },
  color = colors.primary,
  opacity = 0.3,
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute -z-10 rounded-full blur-3xl"
      style={{
        top: position.top,
        left: position.left,
        width: size.width,
        height: size.height,
        backgroundColor: color,
        opacity,
      }}
      animate={{ y: [0, -30, 0], scale: [1, 1.08, 1] }}
      transition={{
        duration: motionConfig.floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}