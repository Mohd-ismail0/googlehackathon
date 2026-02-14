"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AnimatedCard } from "@/components/ui/animated-card";
import { EmptyState } from "@/components/ui/empty-state";
import { MOTION } from "@/lib/motion";
import { MOCK_JOBS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useState } from "react";

const statusVariant: Record<string, "running" | "waiting" | "success" | "destructive"> = {
  RUNNING: "running",
  WAITING_FOR_USER: "waiting",
  COMPLETED: "success",
  FAILED: "destructive",
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleString();
}

export default function JobsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("");
  const filtered =
    statusFilter === ""
      ? MOCK_JOBS
      : MOCK_JOBS.filter((j) => j.status === statusFilter);
  const hasJobs = filtered.length > 0;

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="relative"
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Jobs
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Job runs
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          All executions from your templates. Filter by status or open a job for
          details and resume.
        </p>
        <span
          className="pointer-events-none absolute -right-4 -top-8 select-none font-mono text-[12rem] font-bold leading-none text-muted/20"
          aria-hidden
        >
          03
        </span>
      </motion.div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex gap-2">
          {["", "RUNNING", "WAITING_FOR_USER", "COMPLETED", "FAILED"].map(
            (s) => (
              <Button
                key={s || "all"}
                variant={statusFilter === s ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(s)}
              >
                {s === "" ? "All" : s.replace(/_/g, " ")}
              </Button>
            )
          )}
        </div>
      </div>

      {hasJobs ? (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: MOTION.stagger },
            },
          }}
          className="space-y-2"
        >
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: MOTION.duration.normal,
                    ease: MOTION.ease,
                  },
                },
              }}
            >
              <Link href={`/jobs/${job.id}`}>
                <AnimatedCard hover className="transition-colors hover:bg-muted/20">
                  <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full shrink-0",
                          job.status === "RUNNING" && "bg-blue-500 animate-pulse",
                          job.status === "WAITING_FOR_USER" && "bg-amber-500",
                          job.status === "COMPLETED" && "bg-emerald-500",
                          job.status === "FAILED" && "bg-destructive"
                        )}
                      />
                      <div>
                        <p className="font-medium">{job.templateName}</p>
                        <p className="font-mono text-xs text-muted-foreground">
                          {job.website}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={statusVariant[job.status] ?? "outline"}>
                        {job.status.replace(/_/g, " ")}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">
                        {formatTime(job.updatedAt)}
                      </span>
                    </div>
                  </CardContent>
                </AnimatedCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <EmptyState
          icon={Briefcase}
          title="No jobs match"
          description="Try changing the status filter or run a template."
          action={{ label: "Go to Templates", onClick: () => window.location.assign("/templates") }}
        />
      )}
    </div>
  );
}
