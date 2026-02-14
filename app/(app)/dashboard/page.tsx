"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCard } from "@/components/ui/animated-card";
import { EmptyState } from "@/components/ui/empty-state";
import { MOTION } from "@/lib/motion";
import { MOCK_JOBS, MOCK_STATS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusVariant: Record<string, "running" | "waiting" | "success" | "destructive"> = {
  RUNNING: "running",
  WAITING_FOR_USER: "waiting",
  COMPLETED: "success",
  FAILED: "destructive",
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function DashboardPage() {
  const recentJobs = MOCK_JOBS.slice(0, 5);
  const hasJobs = recentJobs.length > 0;

  return (
    <div className="space-y-12">
      {/* Hero headline — editorial typography */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="relative"
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Overview
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          System state
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Active jobs, pending input, and recent runs at a glance.
        </p>
        {/* Large background numeral */}
        <span
          className="pointer-events-none absolute -right-4 -top-8 select-none font-mono text-[12rem] font-bold leading-none text-muted/20"
          aria-hidden
        >
          01
        </span>
      </motion.div>

      {/* Stats cards */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="grid gap-4 sm:grid-cols-3"
      >
        <AnimatedCard delay={0} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs text-muted-foreground">Active jobs</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {MOCK_STATS.activeJobs}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Activity className="h-6 w-6 text-primary" />
            </div>
          </div>
        </AnimatedCard>
        <AnimatedCard delay={0.05} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs text-muted-foreground">Waiting for input</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {MOCK_STATS.waitingForUser}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </AnimatedCard>
        <AnimatedCard delay={0.1} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs text-muted-foreground">Completed today</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums">
                {MOCK_STATS.completedToday}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </AnimatedCard>
      </motion.section>

      {/* Recent jobs */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Recent jobs</h2>
          <Link
            href="/jobs"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            View all
          </Link>
        </div>
        <div className="mt-4">
          {hasJobs ? (
            <div className="space-y-2">
              {recentJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, translateY: 8 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{
                    delay: 0.2 + i * MOTION.stagger,
                    duration: MOTION.duration.normal,
                    ease: MOTION.ease,
                  }}
                >
                  <Link href={`/jobs/${job.id}`}>
                    <Card className="transition-colors hover:bg-muted/30">
                      <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full",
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
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={AlertCircle}
              title="No recent jobs"
              description="Run a template from Jobs or create one in Browser Templates."
              action={{ label: "Go to Jobs", onClick: () => window.location.assign("/jobs") }}
            />
          )}
        </div>
      </motion.section>
    </div>
  );
}
