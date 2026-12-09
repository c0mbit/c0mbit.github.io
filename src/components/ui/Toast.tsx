import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type ToastTone = "success" | "error";

interface ToastProps {
  message: string | null;
  tone: ToastTone;
}

const toneClasses: Record<ToastTone, string> = {
  success: "border-accent text-paper",
  error: "border-amber-400 text-paper",
};

const markerClasses: Record<ToastTone, string> = {
  success: "bg-accent",
  error: "bg-amber-400",
};

export function Toast({ message, tone }: ToastProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <AnimatePresence>
        {message === null ? null : (
          <motion.p
            key={message}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className={`inline-flex items-center gap-3 border bg-carbon px-4 py-3 font-mono text-sm shadow-[0_8px_24px_rgba(0,0,0,0.5)] ${toneClasses[tone]}`}
          >
            <span aria-hidden="true" className={`h-2 w-2 ${markerClasses[tone]}`} />
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
