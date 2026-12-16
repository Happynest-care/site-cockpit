"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Respecte le réglage « réduire les animations » du système pour toutes les animations framer-motion
// (les animations CSS sont déjà coupées dans globals.css).
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
