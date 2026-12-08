"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "./SmoothScrollProvider";

/**
 * Signature Animation #10:
 * Short fade + slide with an ivory wipe on route transitions.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "50% 0%" }}
        className="pointer-events-none fixed inset-0 z-30 bg-[#F6F0E4]"
      />
      {children}
    </div>
  );
}
