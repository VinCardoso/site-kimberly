"use client";

import { motion } from "framer-motion";

type HeroTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function HeroTitle({ children, className = "" }: HeroTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
