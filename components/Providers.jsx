"use client";

import { MotionConfig } from "framer-motion";
import IntroSplash from "@/components/IntroSplash";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <IntroSplash />
      {children}
    </MotionConfig>
  );
}
