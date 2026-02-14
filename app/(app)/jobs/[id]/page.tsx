"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Timeline } from "@/components/ui/timeline";
import { JsonViewer } from "@/components/ui/json-viewer";
import { MOTION } from "@/lib/motion";
import { MOCK_JOBS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const statusVariant: Record<string, "running" | "waiting" | "success" | "destructive"> = {
  RUNNING: "running",
  WAITING_FOR_USER: "waiting",
  COMPLETED: "success",
  FAILED: "destructive",
};

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;
  // TODO: fetch job by jobId from API
  const job = MOCK_JOBS.find((j) => j.id === jobId) ?? MOCK_JOBS[0];

  const timelineItems = [
    {
      id: "1",
      title: "Job started",
      description: job.templateName,
      timestamp: job.createdAt,
      status: "success" as const,
    },
    ...(job.status === "WAITING_FOR_USER"
      ? [
          {
            id: "2",
            title: "Waiting for user input",
            description: job.waitReason ?? "Human-in-the-loop",
            timestamp: job.updatedAt,
            status: "current" as const,
          },
        ]
      : []),
    ...(job.status === "COMPLETED"
      ? [
          {
            id: "2",
            title: "Completed",
            description: "All steps finished",
            timestamp: job.updatedAt,
            status: "success" as const,
          },
        ]
      : []),
    ...(job.status === "FAILED"
      ? [
          {
            id: "2",
            title: "Failed",
            description: "Error during execution",
            timestamp: job.updatedAt,
            status: "error" as const,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Back to jobs
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              Job {job.id}
            </span>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              {job.templateName}
            </h1>
            <p className="mt-1 font-mono text-sm text-muted-foreground">
              {job.website}
            </p>
          </div>
          <Badge variant={statusVariant[job.status] ?? "outline"} className="text-sm">
            {job.status.replace(/_/g, " ")}
          </Badge>
        </div>
      </motion.div>

      {job.status === "WAITING_FOR_USER" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        >
          <Card className="border-amber-500/50 bg-amber-500/5">
            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6">
              <div>
                <h2 className="text-lg font-semibold">Resume automation</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  This job is waiting for your input: {job.waitReason ?? "Human-in-the-loop"}.
                </p>
              </div>
              <Button
                size="lg"
                className="gap-2 shrink-0"
                onClick={() => router.push(`/jobs/${job.id}/resume`)}
              >
                <Play className="h-4 w-4" /> Continue Automation
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline items={timelineItems} />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: MOTION.duration.normal, ease: MOTION.ease }}
          className="space-y-6"
        >
          {job.inputs && Object.keys(job.inputs).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Inputs used</CardTitle>
              </CardHeader>
              <CardContent>
                <JsonViewer data={job.inputs} />
              </CardContent>
            </Card>
          )}
          {job.outputs && Object.keys(job.outputs).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Outputs</CardTitle>
              </CardHeader>
              <CardContent>
                <JsonViewer data={job.outputs} />
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>

      {job.screenshots && job.screenshots.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: MOTION.duration.normal, ease: MOTION.ease }}
        >
          <h2 className="text-lg font-semibold mb-4">Screenshots</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {job.screenshots.map((s, i) => (
              <Card key={i}>
                <CardContent className="p-0">
                  <div className="aspect-video bg-muted flex items-center justify-center rounded-t-lg">
                    <ImageIcon className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <p className="p-2 font-mono text-xs text-muted-foreground">
                    {s.step}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>
      )}
    </div>
  );
}
