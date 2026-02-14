"use client";

import { motion } from "framer-motion";
import { Circle, Square, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MOTION } from "@/lib/motion";

const MOCK_ACTIONS = [
  { id: "1", type: "navigate", label: "Navigate to https://example.com", ts: "0:00" },
  { id: "2", type: "click", label: "Click #login", ts: "0:02" },
  { id: "3", type: "type", label: "Type in #email", ts: "0:05" },
  { id: "4", type: "type", label: "Type in #password", ts: "0:08" },
  { id: "5", type: "click", label: "Click button[type=submit]", ts: "0:10" },
];

export default function RecorderPage() {
  const isRecording = true;

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="flex items-center justify-between"
      >
        <div>
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            Recorder
          </span>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Live recording
          </h1>
        </div>
        <Button
          variant={isRecording ? "destructive" : "default"}
          size="lg"
          className="gap-2"
        >
          {isRecording ? (
            <>
              <Square className="h-4 w-4" /> Stop recording
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" /> Start recording
            </>
          )}
        </Button>
      </motion.div>

      <div className="flex flex-1 gap-4 min-h-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
          className="flex-1 rounded-lg border border-border bg-muted/20 overflow-hidden flex flex-col"
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-2">
            {isRecording && (
              <span className="flex h-2 w-2 rounded-full bg-destructive animate-pulse" />
            )}
            <span className="font-mono text-xs text-muted-foreground">
              Browser canvas
            </span>
          </div>
          <div className="flex-1 flex items-center justify-center bg-[linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px),linear-gradient(hsl(var(--border))_1px,transparent_1px)] bg-[size:20px_20px]">
            <p className="text-sm text-muted-foreground">
              Live browser view (placeholder for CDP / iframe)
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: MOTION.duration.normal, ease: MOTION.ease }}
          className="w-80 shrink-0"
        >
          <Card className="h-full flex flex-col">
            <CardContent className="p-0 flex flex-col flex-1 min-h-0">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <List className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono text-xs font-medium">Action stream</span>
              </div>
              <ul className="flex-1 overflow-auto p-2 space-y-1">
                {MOCK_ACTIONS.map((action, i) => (
                  <motion.li
                    key={action.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.2 + i * MOTION.stagger,
                      duration: MOTION.duration.fast,
                      ease: MOTION.ease,
                    }}
                    className="rounded-md border border-border bg-muted/30 px-3 py-2 text-xs"
                  >
                    <span className="font-mono text-muted-foreground">
                      {action.ts}
                    </span>
                    <p className="mt-1 text-foreground">{action.label}</p>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
