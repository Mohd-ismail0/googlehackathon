"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MOTION } from "@/lib/motion";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString();
}

export default function NotificationsPage() {
  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Notifications
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Notifications
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Jobs waiting for your input and other alerts.
        </p>
      </motion.div>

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
        {MOCK_NOTIFICATIONS.map((n, i) => (
          <motion.div
            key={n.id}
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
            <Link href={`/jobs/${n.jobId}/resume`}>
              <Card
                className={`transition-colors hover:bg-muted/30 ${
                  !n.read ? "border-l-4 border-l-primary" : ""
                }`}
              >
                <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-4">
                    {!n.read && (
                      <span className="h-2 w-2 rounded-full bg-primary shrink-0" />
                    )}
                    <div>
                      <p className="font-medium">{n.jobName}</p>
                      <p className="text-sm text-muted-foreground">
                        {n.reason}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground mt-1">
                        {n.website}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {formatTime(n.timestamp)}
                  </span>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
