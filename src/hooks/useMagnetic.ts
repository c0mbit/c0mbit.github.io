import { useRef, type PointerEvent } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const MAGNETIC_STRENGTH = 0.28;
const MAGNETIC_LIMIT_PX = 10;

function clamp(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const x = useSpring(offsetX, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(offsetY, { stiffness: 220, damping: 18, mass: 0.4 });

  const onPointerMove = (event: PointerEvent<T>) => {
    const element = ref.current;
    if (element === null || prefersReducedMotion || event.pointerType !== "mouse") {
      return;
    }
    const bounds = element.getBoundingClientRect();
    const deltaX = event.clientX - (bounds.left + bounds.width / 2);
    const deltaY = event.clientY - (bounds.top + bounds.height / 2);
    offsetX.set(clamp(deltaX * MAGNETIC_STRENGTH, MAGNETIC_LIMIT_PX));
    offsetY.set(clamp(deltaY * MAGNETIC_STRENGTH, MAGNETIC_LIMIT_PX));
  };

  const onPointerLeave = () => {
    offsetX.set(0);
    offsetY.set(0);
  };

  return { ref, style: { x, y }, onPointerMove, onPointerLeave };
}
