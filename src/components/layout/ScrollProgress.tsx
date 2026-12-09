import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { useI18n } from "../../i18n/LanguageProvider";

export function ScrollProgress() {
  const { dictionary } = useI18n();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(Math.min(1, Math.max(0, latest)) * 100));
  });

  return (
    <motion.div
      role="progressbar"
      aria-label={dictionary.common.scrollProgress}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      style={{ scaleX }}
      className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
    />
  );
}
