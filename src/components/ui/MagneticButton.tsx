"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  target?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

/** A button/link that leans toward the cursor and springs back. */
export default function MagneticButton({ children, className = "btn-gold", strength = 0.35, href, target, onClick, type = "button", disabled, ariaLabel }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 15, mass: 0.4 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };

  const common = {
    className,
    style: { x, y },
    onPointerMove: move,
    onPointerLeave: leave,
    whileTap: { scale: 0.96 },
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a ref={(el: HTMLAnchorElement | null) => { ref.current = el; }} href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} {...common}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button ref={(el: HTMLButtonElement | null) => { ref.current = el; }} type={type} onClick={onClick} disabled={disabled} {...common}>
      {children}
    </motion.button>
  );
}
