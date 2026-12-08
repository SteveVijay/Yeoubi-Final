import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";

import { EASE } from "@/lib/motion";

/** Splits text into words and reveals them with a smooth upward glide without clip-box glyph cropping. */
export function SplitWords({
  text,
  className = "",
  delay = 0.12,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block pr-[0.22em] overflow-visible">
          <motion.span
            className="inline-block will-change-transform [backface-visibility:hidden]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Fades + slides content in the moment it scrolls into view. Fires once. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
