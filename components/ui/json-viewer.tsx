"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";

interface JsonViewerProps {
  data: unknown;
  className?: string;
  maxHeight?: string;
}

function formatValue(value: unknown, depth: number): React.ReactNode {
  if (value === null) return <span className="text-muted-foreground">null</span>;
  if (value === undefined) return <span className="text-muted-foreground">undefined</span>;
  if (typeof value === "boolean")
    return <span className="text-amber-600 dark:text-amber-400">{String(value)}</span>;
  if (typeof value === "number")
    return <span className="text-blue-600 dark:text-blue-400">{value}</span>;
  if (typeof value === "string")
    return <span className="text-emerald-600 dark:text-emerald-400">&quot;{value}&quot;</span>;
  if (Array.isArray(value)) {
    return (
      <span className="text-muted-foreground">
        [{" "}
        {value.map((item, i) => (
          <span key={i} className="block pl-4">
            {formatValue(item, depth + 1)}
            {i < value.length - 1 ? "," : ""}
          </span>
        ))}
        ]
      </span>
    );
  }
  if (typeof value === "object") {
    const entries = Object.entries(value);
    return (
      <span className="text-muted-foreground">
        {"{"}{" "}
        {entries.map(([k, v], i) => (
          <span key={k} className="block pl-4">
            <span className="text-foreground font-medium">&quot;{k}&quot;</span>
            <span className="text-muted-foreground">: </span>
            {formatValue(v, depth + 1)}
            {i < entries.length - 1 ? "," : ""}
          </span>
        ))}
        {"}"}
      </span>
    );
  }
  return <span>{String(value)}</span>;
}

export function JsonViewer({ data, className, maxHeight = "320px" }: JsonViewerProps) {
  return (
    <motion.pre
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      className={cn(
        "overflow-auto rounded-md border border-border bg-muted/30 p-4 font-mono text-xs leading-relaxed",
        className
      )}
      style={{ maxHeight }}
    >
      <code>{formatValue(data, 0)}</code>
    </motion.pre>
  );
}
