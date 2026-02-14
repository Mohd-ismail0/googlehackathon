"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { Check } from "lucide-react";

export type StepStatus = "completed" | "current" | "upcoming";

export interface Step {
  id: string;
  label: string;
  status: StepStatus;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({ steps, onStepClick, className }: StepperProps) {
  return (
    <nav aria-label="Progress" className={cn("w-full", className)}>
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "relative flex flex-1 flex-col items-center",
              index < steps.length - 1 && "pr-8 sm:pr-16"
            )}
          >
            {index < steps.length - 1 && (
              <div
                className="absolute left-1/2 top-4 -translate-x-1/2 h-0.5 w-full bg-border"
                aria-hidden
              >
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{
                    width: step.status === "completed" ? "100%" : "0%",
                  }}
                  transition={{
                    duration: MOTION.duration.normal,
                    ease: MOTION.ease,
                  }}
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => onStepClick?.(index)}
              className="group relative flex flex-col items-center focus:outline-none"
              disabled={step.status === "upcoming"}
            >
              <motion.span
                initial={false}
                animate={{
                  scale: step.status === "current" ? 1.05 : 1,
                  borderColor:
                    step.status === "completed"
                      ? "hsl(var(--primary))"
                      : step.status === "current"
                        ? "hsl(var(--primary))"
                        : "hsl(var(--border))",
                  backgroundColor:
                    step.status === "completed"
                      ? "hsl(var(--primary))"
                      : "hsl(var(--background))",
                }}
                transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium",
                  step.status === "upcoming" && "cursor-not-allowed opacity-60"
                )}
              >
                {step.status === "completed" ? (
                  <Check className="h-4 w-4 text-primary-foreground" />
                ) : (
                  <span
                    className={cn(
                      "font-mono text-xs",
                      step.status === "current"
                        ? "text-primary-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {index + 1}
                  </span>
                )}
              </motion.span>
              <span
                className={cn(
                  "mt-2 text-xs font-medium sm:text-sm",
                  step.status === "current"
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
              {step.description && (
                <span className="mt-0.5 text-xs text-muted-foreground font-mono">
                  {step.description}
                </span>
              )}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
