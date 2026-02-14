"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  status: "success" | "pending" | "error" | "current";
  metadata?: Record<string, unknown>;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const statusColors = {
  success: "bg-emerald-500",
  pending: "bg-muted-foreground/40",
  error: "bg-destructive",
  current: "bg-primary",
};

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
      <ul className="space-y-0">
        {items.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * MOTION.stagger,
              duration: MOTION.duration.normal,
              ease: MOTION.ease,
            }}
            className="relative flex gap-4 pb-8 last:pb-0"
          >
            <span
              className={cn(
                "relative z-10 mt-1.5 h-[10px] w-[10px] shrink-0 rounded-full border-2 border-background",
                statusColors[item.status]
              )}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.description}
                </p>
              )}
              {item.timestamp && (
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.timestamp}
                </p>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
