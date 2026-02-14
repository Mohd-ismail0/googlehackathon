"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { MOTION } from "@/lib/motion";

const SIDEBAR_WIDTH = 260;
const SIDEBAR_COLLAPSED = 72;

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const width = sidebarCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
      />
      <Header sidebarWidth={width} />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="max-w-6xl mx-auto px-6 py-8"
        style={{ marginLeft: width }}
      >
        {children}
      </motion.main>
    </div>
  );
}
