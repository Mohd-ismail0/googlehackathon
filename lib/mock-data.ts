/**
 * Mock data for UI development.
 * TODO (backend): Replace with API calls. All fetches should go through a data layer (e.g. lib/api.ts).
 * - GET/POST /templates, GET/PATCH/DELETE /templates/:id
 * - GET/POST /jobs, GET /jobs/:id, POST /jobs/:id/resume
 * - GET /notifications, PATCH for read
 * - GET/PATCH /settings, API keys, webhook URL
 */

export type JobStatus = "RUNNING" | "WAITING_FOR_USER" | "COMPLETED" | "FAILED";

export interface Job {
  id: string;
  templateId: string;
  templateName: string;
  website: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  inputs?: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  screenshots?: { url: string; step: string }[];
  waitReason?: string;
}

export interface Template {
  id: string;
  name: string;
  website: string;
  domain: string;
  inputCount: number;
  outputCount: number;
  lastRun: string | null;
}

export interface NotificationItem {
  id: string;
  jobId: string;
  jobName: string;
  website: string;
  reason: string;
  timestamp: string;
  read: boolean;
}

export const MOCK_JOBS: Job[] = [
  {
    id: "job-1",
    templateId: "tpl-1",
    templateName: "Stripe login flow",
    website: "https://dashboard.stripe.com",
    status: "RUNNING",
    createdAt: "2025-02-14T10:00:00Z",
    updatedAt: "2025-02-14T10:05:00Z",
    inputs: { email: "user@example.com" },
  },
  {
    id: "job-2",
    templateId: "tpl-2",
    templateName: "Notion export",
    website: "https://notion.so",
    status: "WAITING_FOR_USER",
    createdAt: "2025-02-14T09:30:00Z",
    updatedAt: "2025-02-14T09:45:00Z",
    waitReason: "OTP required",
    inputs: { workspaceId: "ws-123" },
  },
  {
    id: "job-3",
    templateId: "tpl-1",
    templateName: "Stripe login flow",
    website: "https://dashboard.stripe.com",
    status: "COMPLETED",
    createdAt: "2025-02-14T08:00:00Z",
    updatedAt: "2025-02-14T08:12:00Z",
    inputs: { email: "other@example.com" },
    outputs: { sessionUrl: "https://dashboard.stripe.com/session/...", userId: "usr_xxx" },
    screenshots: [
      { url: "/screenshots/1.png", step: "login" },
      { url: "/screenshots/2.png", step: "dashboard" },
    ],
  },
  {
    id: "job-4",
    templateId: "tpl-3",
    templateName: "GitHub PR list",
    website: "https://github.com",
    status: "FAILED",
    createdAt: "2025-02-14T07:00:00Z",
    updatedAt: "2025-02-14T07:02:00Z",
    inputs: { repo: "owner/repo" },
  },
];

export const MOCK_TEMPLATES: Template[] = [
  {
    id: "tpl-1",
    name: "Stripe login flow",
    website: "https://dashboard.stripe.com",
    domain: "dashboard.stripe.com",
    inputCount: 2,
    outputCount: 1,
    lastRun: "2025-02-14T08:12:00Z",
  },
  {
    id: "tpl-2",
    name: "Notion export",
    website: "https://notion.so",
    domain: "notion.so",
    inputCount: 1,
    outputCount: 3,
    lastRun: null,
  },
  {
    id: "tpl-3",
    name: "GitHub PR list",
    website: "https://github.com",
    domain: "github.com",
    inputCount: 1,
    outputCount: 2,
    lastRun: "2025-02-14T07:02:00Z",
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    jobId: "job-2",
    jobName: "Notion export",
    website: "https://notion.so",
    reason: "OTP required",
    timestamp: "2025-02-14T09:45:00Z",
    read: false,
  },
  {
    id: "n-2",
    jobId: "job-1",
    jobName: "Stripe login flow",
    website: "https://dashboard.stripe.com",
    reason: "Captcha detected",
    timestamp: "2025-02-14T10:02:00Z",
    read: true,
  },
];

export const MOCK_STATS = {
  activeJobs: 1,
  waitingForUser: 1,
  completedToday: 12,
};
