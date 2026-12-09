import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface SharedProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

interface AnchorProps extends SharedProps {
  href: string;
  download?: string;
  external?: boolean;
  onClick?: never;
  type?: never;
}

interface ActionProps extends SharedProps {
  onClick: () => void;
  type?: "button" | "submit";
  href?: never;
  download?: never;
  external?: never;
}

export type MagneticButtonProps = AnchorProps | ActionProps;

const baseClasses =
  "inline-flex items-center justify-center gap-2 border px-5 py-3 font-mono text-sm font-medium uppercase tracking-wider transition-colors duration-200 select-none";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-accent bg-accent text-obsidian hover:bg-paper hover:border-paper",
  secondary: "border-line bg-carbon text-paper hover:border-accent hover:text-accent",
  ghost: "border-transparent text-muted hover:text-paper",
};

function composeClasses(variant: ButtonVariant, className: string | undefined): string {
  return [baseClasses, variantClasses[variant], className].filter(Boolean).join(" ");
}

function MagneticAnchor({ href, download, external, variant = "primary", className, children }: AnchorProps) {
  const magnetic = useMagnetic<HTMLAnchorElement>();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      ref={magnetic.ref}
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={magnetic.style}
      onPointerMove={magnetic.onPointerMove}
      onPointerLeave={magnetic.onPointerLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className={composeClasses(variant, className)}
    >
      {children}
    </motion.a>
  );
}

function MagneticAction({ onClick, type = "button", variant = "primary", className, children }: ActionProps) {
  const magnetic = useMagnetic<HTMLButtonElement>();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      ref={magnetic.ref}
      type={type}
      onClick={onClick}
      style={magnetic.style}
      onPointerMove={magnetic.onPointerMove}
      onPointerLeave={magnetic.onPointerLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className={composeClasses(variant, className)}
    >
      {children}
    </motion.button>
  );
}

export function MagneticButton(props: MagneticButtonProps) {
  if (typeof props.href === "string") {
    return <MagneticAnchor {...(props as AnchorProps)} />;
  }
  return <MagneticAction {...(props as ActionProps)} />;
}
