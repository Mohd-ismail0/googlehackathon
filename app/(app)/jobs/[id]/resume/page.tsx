"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Play, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOTION } from "@/lib/motion";
import { MOCK_JOBS } from "@/lib/mock-data";

export default function JobResumePage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;
  const job = MOCK_JOBS.find((j) => j.id === jobId) ?? MOCK_JOBS[1];
  const expiresIn = "14:59";

  return (
    <div className="max-w-2xl mx-auto space-y-10 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="text-center"
      >
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-6">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Human-in-the-loop
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Your automation needs your input
        </h1>
        <p className="mt-4 text-muted-foreground">
          Complete the required step in the secure browser below, then continue
          the automation. This session is tied to your job and is safe to use.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Reason</CardTitle>
            <p className="text-sm text-muted-foreground">
              {job.waitReason ?? "Manual step required (e.g. OTP, login, confirmation)."}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Job: {job.templateName} · {job.website}
            </p>
          </CardHeader>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <span className="font-mono text-xs text-muted-foreground">
              Secure live browser
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs text-amber-600">
              <Clock className="h-3.5 w-3.5" /> Expires in {expiresIn}
            </span>
          </div>
          <div className="aspect-video flex items-center justify-center bg-muted/30 border border-border">
            <p className="text-sm text-muted-foreground">
              Live browser frame (placeholder for secure iframe / CDP)
            </p>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button
          size="lg"
          className="gap-2"
          onClick={() => router.push(`/jobs/${job.id}`)}
        >
          <Play className="h-4 w-4" /> Continue Automation
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => router.push("/jobs")}
        >
          Cancel
        </Button>
      </motion.div>
    </div>
  );
}
