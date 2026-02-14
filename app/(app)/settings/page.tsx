"use client";

import { motion } from "framer-motion";
import { User, Shield, Bell, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MOTION } from "@/lib/motion";

export default function SettingsPage() {
  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Settings
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Settings
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Profile, security, and notification preferences.
        </p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5" /> Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs">Email</Label>
              <Input
                type="email"
                defaultValue="account@example.com"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs">Display name</Label>
              <Input defaultValue="Account" className="mt-1" />
            </div>
            <Button variant="outline">Save changes</Button>
          </CardContent>
        </Card>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="h-5 w-5" /> Security
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Session and password settings.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Session expiration</p>
                <p className="text-sm text-muted-foreground">
                  Log out after 7 days of inactivity
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div>
              <Label className="text-xs">Change password</Label>
              <div className="flex gap-2 mt-2">
                <Input type="password" placeholder="Current password" />
                <Input type="password" placeholder="New password" />
              </div>
              <Button variant="outline" className="mt-2">
                Update password
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="h-5 w-5" /> Notifications
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              When to receive notifications (e.g. job needs input).
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email when job needs input</p>
                <p className="text-sm text-muted-foreground">
                  Get an email for human-in-the-loop steps
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">In-app notifications</p>
                <p className="text-sm text-muted-foreground">
                  Show badge and dropdown
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </motion.section>
    </div>
  );
}
