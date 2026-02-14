"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Plus,
  Trash2,
  Play,
  Square,
  MousePointer,
  Type,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stepper, type Step } from "@/components/ui/stepper";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";

type InputField = { id: string; name: string; type: string; required: boolean };
type CapturedAction = { id: string; label: string; type: string };
type OutputField = { id: string; name: string; selector: string; transform: string };

const STEPS: Step[] = [
  { id: "inputs", label: "Inputs", status: "current", description: "Define inputs" },
  { id: "record", label: "Record", status: "upcoming", description: "Browser flow" },
  { id: "outputs", label: "Outputs", status: "upcoming", description: "Select outputs" },
  { id: "review", label: "Review", status: "upcoming", description: "Save template" },
];

export function CreateTemplateWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [inputs, setInputs] = useState<InputField[]>([
    { id: "1", name: "email", type: "string", required: true },
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [actions, setActions] = useState<CapturedAction[]>([
    { id: "a1", label: "Navigate to URL", type: "navigate" },
    { id: "a2", label: "Type in #email", type: "type" },
    { id: "a3", label: "Click button", type: "click" },
  ]);
  const [outputs, setOutputs] = useState<OutputField[]>([
    { id: "o1", name: "sessionUrl", selector: "a.dashboard-link", transform: "href" },
  ]);
  const [bindModal, setBindModal] = useState<{ actionId: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const stepsWithStatus: Step[] = STEPS.map((s, i) => ({
    ...s,
    status:
      i < currentStep ? "completed" : i === currentStep ? "current" : "upcoming",
  }));

  const addInput = () => {
    setInputs((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: "",
        type: "string",
        required: false,
      },
    ]);
  };

  const removeInput = (id: string) => {
    setInputs((prev) => prev.filter((i) => i.id !== id));
  };

  const updateInput = (id: string, patch: Partial<InputField>) => {
    setInputs((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...patch } : i))
    );
  };

  const goNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep((c) => c + 1);
  };

  const goBack = () => {
    if (currentStep > 0) setCurrentStep((c) => c - 1);
  };

  const handleSave = async () => {
    setSaving(true);
    // TODO: POST /api/templates
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    router.push("/templates");
  };

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          New Template
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Create template
        </h1>
      </motion.div>

      <Stepper
        steps={stepsWithStatus}
        onStepClick={(i) => setCurrentStep(i)}
      />

      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="step-inputs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Define inputs</CardTitle>
                <p className="text-sm text-muted-foreground">
                  These values can be passed when running the template (e.g. from
                  n8n).
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {inputs.map((input, i) => (
                  <motion.div
                    key={input.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className="flex flex-wrap items-end gap-4 rounded-lg border border-border p-4"
                  >
                    <div className="flex-1 min-w-[140px]">
                      <Label className="text-xs">Name</Label>
                      <Input
                        placeholder="e.g. email"
                        value={input.name}
                        onChange={(e) =>
                          updateInput(input.id, { name: e.target.value })
                        }
                        className="mt-1 font-mono"
                      />
                    </div>
                    <div className="w-32">
                      <Label className="text-xs">Type</Label>
                      <select
                        className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={input.type}
                        onChange={(e) =>
                          updateInput(input.id, { type: e.target.value })
                        }
                      >
                        <option value="string">string</option>
                        <option value="number">number</option>
                        <option value="boolean">boolean</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={input.required}
                        onChange={(e) =>
                          updateInput(input.id, { required: e.target.checked })
                        }
                      />
                      <span className="text-sm">Required</span>
                    </label>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeInput(input.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </motion.div>
                ))}
                <Button variant="outline" onClick={addInput} className="gap-2">
                  <Plus className="h-4 w-4" /> Add input
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            key="step-record"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Record browser flow</CardTitle>
                  <Button
                    variant={isRecording ? "destructive" : "default"}
                    onClick={() => setIsRecording(!isRecording)}
                    className="gap-2"
                  >
                    {isRecording ? (
                      <>
                        <Square className="h-4 w-4" /> Stop
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" /> Start Recording
                      </>
                    )}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Interact with the page. For each form field, choose to bind an
                  input or use a static value.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative rounded-lg border border-border bg-muted/20 overflow-hidden aspect-video flex items-center justify-center">
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px),linear-gradient(hsl(var(--border))_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />
                  <div className="relative z-10 text-center">
                    <p className="font-mono text-xs text-muted-foreground">
                      Embedded browser (placeholder)
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      In production: live browser iframe or CDP session
                    </p>
                  </div>
                  {isRecording && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-destructive/90 px-3 py-1.5 text-xs font-medium text-destructive-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      Recording
                    </motion.div>
                  )}
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs text-muted-foreground">
                    Captured actions
                  </p>
                  <ul className="space-y-2">
                    {actions.map((action, i) => (
                      <motion.li
                        key={action.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: i * MOTION.stagger,
                          ease: MOTION.ease,
                        }}
                        className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2"
                      >
                        {action.type === "type" ? (
                          <Type className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <MousePointer className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="text-sm">{action.label}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="ml-auto text-xs"
                          onClick={() => setBindModal({ actionId: action.id })}
                        >
                          Bind to input
                        </Button>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="step-outputs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Select outputs</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Click elements on the frozen snapshot to extract data. Configure
                  name and transform.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-border bg-muted/20 aspect-video flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[size:16px_16px] opacity-30 bg-[linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px),linear-gradient(hsl(var(--border))_1px,transparent_1px)]" />
                  <p className="relative z-10 font-mono text-xs text-muted-foreground">
                    Page snapshot — click to select elements
                  </p>
                </div>
                <div>
                  <p className="mb-2 font-mono text-xs text-muted-foreground">
                    Output configuration
                  </p>
                  {outputs.map((out) => (
                    <div
                      key={out.id}
                      className="flex flex-wrap items-center gap-4 rounded-lg border border-border p-4 mb-2"
                    >
                      <div className="flex-1 min-w-[120px]">
                        <Label className="text-xs">Name</Label>
                        <Input
                          value={out.name}
                          className="mt-1 font-mono"
                          readOnly
                        />
                      </div>
                      <div className="flex-1 min-w-[180px]">
                        <Label className="text-xs">Selector</Label>
                        <Input
                          value={out.selector}
                          className="mt-1 font-mono text-xs"
                          readOnly
                        />
                      </div>
                      <div className="w-24">
                        <Label className="text-xs">Transform</Label>
                        <Input
                          value={out.transform}
                          className="mt-1 font-mono text-xs"
                          readOnly
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            key="step-review"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: MOTION.duration.normal, ease: MOTION.ease }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Review & save</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Summary of your template. Save to use from API or workflows.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="font-mono text-xs text-muted-foreground mb-2">
                    Inputs ({inputs.length})
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {inputs.map((i) => (
                      <li
                        key={i.id}
                        className="rounded-md border border-border bg-muted/30 px-2 py-1 font-mono text-xs"
                      >
                        {i.name} ({i.type})
                        {i.required && " *"}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground mb-2">
                    Actions ({actions.length})
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {actions.map((a) => (
                      <li
                        key={a.id}
                        className="rounded-md border border-border bg-muted/30 px-2 py-1 text-xs"
                      >
                        {a.label}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground mb-2">
                    Outputs ({outputs.length})
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {outputs.map((o) => (
                      <li
                        key={o.id}
                        className="rounded-md border border-border bg-muted/30 px-2 py-1 font-mono text-xs"
                      >
                        {o.name} ← {o.selector}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="gap-2"
                >
                  <Check className="h-4 w-4" />
                  {saving ? "Saving…" : "Save Template"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between border-t border-border pt-6">
        <Button variant="outline" onClick={goBack} disabled={currentStep === 0}>
          Back
        </Button>
        {currentStep < STEPS.length - 1 ? (
          <Button onClick={goNext}>Next</Button>
        ) : null}
      </div>

      <Dialog open={!!bindModal} onOpenChange={() => setBindModal(null)}>
        <DialogContent showClose={true}>
          <DialogHeader>
            <DialogTitle>Bind to input or use static value?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Choose an input variable to fill this field when the job runs, or
            enter a static value.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBindModal(null)}>
              Cancel
            </Button>
            <Button onClick={() => setBindModal(null)}>Bind input</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
