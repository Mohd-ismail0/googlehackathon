"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";

interface AnimatedCardProps {
  className?: string;
  children?: React.ReactNode;
  delay?: number;
  hover?: boolean;
}

export function AnimatedCard({
  className,
  children,
  delay = 0,
  hover = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION.duration.normal,
        ease: MOTION.ease,
        delay,
      }}
      whileHover={
        hover
          ? {
              y: -2,
              transition: { duration: MOTION.duration.fast, ease: MOTION.ease },
            }
          : undefined
      }
      className={cn(
        "rounded-lg border border-border bg-card text-card-foreground shadow-sm",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
