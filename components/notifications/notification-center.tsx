"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";
import Link from "next/link";

const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return d.toLocaleDateString();
}

export function NotificationCenter() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-sm font-semibold">Notifications</span>
          <Link
            href="/notifications"
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            View all
          </Link>
        </div>
        <ScrollArea className="h-[320px]">
          {MOCK_NOTIFICATIONS.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * MOTION.stagger,
                duration: MOTION.duration.fast,
                ease: MOTION.ease,
              }}
            >
              <Link
                href={`/jobs/${n.jobId}/resume`}
                className={cn(
                  "block border-b border-border px-4 py-3 transition-colors hover:bg-muted/50",
                  !n.read && "bg-muted/30"
                )}
              >
                <p className="text-sm font-medium">{n.jobName}</p>
                <p className="text-xs text-muted-foreground">{n.reason}</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                  {formatTime(n.timestamp)}
                </p>
              </Link>
            </motion.div>
          ))}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
