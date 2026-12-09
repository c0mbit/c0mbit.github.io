import { motion, useReducedMotion } from "framer-motion";

interface ArchitectureFlowProps {
  steps: readonly string[];
}

export function ArchitectureFlow({ steps }: ArchitectureFlowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ol className="flex flex-col md:flex-row md:flex-wrap md:items-stretch">
      {steps.map((step, index) => (
        <motion.li
          key={step}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start md:flex-row md:items-center"
        >
          <div className="min-w-[8rem] border border-line bg-obsidian px-3 py-2 font-mono text-xs">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span className="ml-2 text-paper">{step}</span>
          </div>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="ml-6 h-4 w-px bg-line md:mx-0 md:h-px md:w-5" />
          ) : null}
        </motion.li>
      ))}
    </ol>
  );
}
