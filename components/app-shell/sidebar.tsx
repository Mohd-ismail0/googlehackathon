"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileCode2,
  Briefcase,
  CircleDot,
  Bell,
  Webhook,
  Settings,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/templates", label: "Browser Templates", icon: FileCode2 },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/recorder", label: "Recorder", icon: CircleDot },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/api-webhooks", label: "API & Webhooks", icon: Webhook },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onCollapsedChange: (v: boolean) => void;
}

export function Sidebar({ collapsed, onCollapsedChange }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      className="fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card"
    >
      <div className="flex h-14 items-center border-b border-border px-4">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <span className="font-mono text-xs font-semibold tracking-tight text-muted-foreground">
              01
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Browser Auto
            </span>
          </motion.div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto"
          onClick={() => onCollapsedChange(!collapsed)}
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
          />
        </Button>
      </div>
      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-0.5 px-3">
          {navItems.map((item, i) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * MOTION.stagger,
                  duration: MOTION.duration.normal,
                  ease: MOTION.ease,
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </motion.div>
            );
          })}
        </nav>
        <Separator className="my-4" />
        {!collapsed && (
          <div className="px-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Product
            </p>
          </div>
        )}
      </ScrollArea>
    </motion.aside>
  );
}
