"use client";

import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CodeBlock } from "@/components/ui/code-block";
import { MOTION } from "@/lib/motion";
import { useState } from "react";

const EXAMPLE_REQUEST = `POST https://api.browserauto.example/v1/jobs
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json

{
  "templateId": "tpl_xxxx",
  "inputs": {
    "email": "user@example.com",
    "password": "{{n8n.input}}
  }
}`;

const EXAMPLE_RESPONSE = `{
  "id": "job_xxxx",
  "status": "RUNNING",
  "createdAt": "2025-02-14T10:00:00Z"
}`;

export default function ApiWebhooksPage() {
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const apiKey = process.env.NEXT_PUBLIC_API_KEY ?? "";

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  return (
    <div className="space-y-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          API & Webhooks
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          API & Webhooks
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Use your API key to run jobs from n8n, Make, Zapier, or any HTTP client.
          Optionally receive webhooks on job completion or when input is required.
        </p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-mono">API key</CardTitle>
            <p className="text-sm text-muted-foreground">
              Keep this secret. Use in the Authorization header as Bearer token.
            </p>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4">
            <Input
              readOnly
              value={apiKey}
              className="font-mono text-sm max-w-md"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={copyApiKey}
              className="shrink-0"
            >
              {apiKeyCopied ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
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
            <CardTitle className="text-lg">Webhook URL</CardTitle>
            <p className="text-sm text-muted-foreground">
              We will POST to this URL on job completion or when waiting for user input.
            </p>
          </CardHeader>
          <CardContent>
            <Label className="text-xs font-mono">Endpoint</Label>
            <Input
              placeholder="https://your-server.com/webhooks/browser-auto"
              className="mt-2 font-mono"
            />
          </CardContent>
        </Card>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: MOTION.duration.normal, ease: MOTION.ease }}
        className="space-y-6"
      >
        <h2 className="text-xl font-semibold tracking-tight">
          Example: Run a job (n8n / Zapier / Make)
        </h2>
        <p className="text-sm text-muted-foreground">
          Replace templateId and inputs with your template and payload. In n8n,
          use expressions like {`{{ $json.email }}`} for dynamic values.
        </p>
        <CodeBlock code={EXAMPLE_REQUEST} language="http" />
        <p className="font-mono text-xs text-muted-foreground">
          Response
        </p>
        <CodeBlock code={EXAMPLE_RESPONSE} language="json" />
      </motion.section>
    </div>
  );
}
