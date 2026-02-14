"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileCode2, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedCard } from "@/components/ui/animated-card";
import { EmptyState } from "@/components/ui/empty-state";
import { MOTION } from "@/lib/motion";
import { MOCK_TEMPLATES } from "@/lib/mock-data";

function formatLastRun(iso: string | null) {
  if (!iso) return "Never";
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 86400000) return "Today";
  if (diff < 172800000) return "Yesterday";
  return d.toLocaleDateString();
}

export default function TemplatesPage() {
  const hasTemplates = MOCK_TEMPLATES.length > 0;

  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="relative"
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Browser Templates
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Templates
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Reusable browser flows with inputs and outputs. Record once, run from
          n8n, Make, or Zapier.
        </p>
        <span
          className="pointer-events-none absolute -right-4 -top-8 select-none font-mono text-[12rem] font-bold leading-none text-muted/20"
          aria-hidden
        >
          02
        </span>
      </motion.div>

      <div className="flex justify-end">
        <Link href="/templates/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Template
          </Button>
        </Link>
      </div>

      {hasTemplates ? (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: MOTION.stagger },
            },
          }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {MOCK_TEMPLATES.map((tpl, i) => (
            <motion.div
              key={tpl.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: MOTION.duration.normal, ease: MOTION.ease },
                },
              }}
            >
              <Link href={`/templates/${tpl.id}/edit`}>
                <AnimatedCard className="p-6 hover:border-primary/30">
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <FileCode2 className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {tpl.domain}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold">{tpl.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{tpl.website}</p>
                  <div className="mt-6 flex flex-wrap gap-4 border-t border-border pt-4">
                    <div>
                      <p className="font-mono text-[10px] text-muted-foreground">
                        Inputs
                      </p>
                      <p className="text-sm font-medium">{tpl.inputCount}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-muted-foreground">
                        Outputs
                      </p>
                      <p className="text-sm font-medium">{tpl.outputCount}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-muted-foreground">
                        Last run
                      </p>
                      <p className="text-sm font-medium">
                        {formatLastRun(tpl.lastRun)}
                      </p>
                    </div>
                  </div>
                </AnimatedCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <EmptyState
          icon={FileCode2}
          title="No templates yet"
          description="Create your first browser template to automate login, forms, or data extraction."
          action={{
            label: "Create Template",
            onClick: () => window.location.assign("/templates/new"),
          }}
        />
      )}
    </div>
  );
}
