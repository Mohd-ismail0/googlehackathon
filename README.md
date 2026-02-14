# Browser Automation SaaS — Frontend

API-first browser automation platform UI. Integrates with n8n, Make, and Zapier. Features recording, live browser control, job execution, notifications, and human-in-the-loop resume flows.

## Tech stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (Radix-based components in `/components/ui`)
- **framer-motion**
- **lucide-react**

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to `/dashboard`.

### 3. (Optional) Add more shadcn components

If you need additional shadcn components (e.g. Select, Alert):

```bash
npx shadcn-ui@latest add select
```

The project is already configured for shadcn: `components.json` points to `@/components` and `@/lib/utils`, and Tailwind uses CSS variables from `app/globals.css`. All reusable UI must live in **`/components/ui`** so that design tokens and behavior stay consistent and the CLI can add new components there.

## Folder structure

```
app/
  (app)/                    # App shell (sidebar + header) wraps all routes below
    layout.tsx              # AppShell with sidebar + header
    dashboard/page.tsx
    templates/page.tsx
    templates/new/page.tsx
    templates/[id]/edit/page.tsx
    jobs/page.tsx
    jobs/[id]/page.tsx
    jobs/[id]/resume/page.tsx   # Human-in-the-loop resume
    recorder/page.tsx
    notifications/page.tsx
    api-webhooks/page.tsx
    settings/page.tsx
  globals.css
  layout.tsx                 # Root layout (fonts, html)
components/
  ui/                        # Reusable primitives (shadcn + custom)
    animated-card.tsx
    badge.tsx
    button.tsx
    card.tsx
    code-block.tsx
    dialog.tsx
    dropdown-menu.tsx
    empty-state.tsx
    input.tsx
    json-viewer.tsx
    label.tsx
    scroll-area.tsx
    separator.tsx
    skeleton.tsx
    stepper.tsx
    tabs.tsx
    timeline.tsx
    tooltip.tsx
    ...
  app-shell/
    app-shell.tsx
    header.tsx
    sidebar.tsx
  notifications/
    notification-center.tsx
  templates/
    create-template-wizard.tsx
lib/
  mock-data.ts               # Mock data — replace with API calls
  motion.ts                  # Framer-motion ease & config
  utils.ts                   # cn() for Tailwind
```

## Backend integration (TODO)

All data is currently mocked in `lib/mock-data.ts`. To ship with a real backend:

1. **API boundary**  
   Create `lib/api.ts` (or per-domain modules) and replace mock imports with `fetch`/SWR/React Query. Keep API base URL in env (e.g. `NEXT_PUBLIC_API_URL`).

2. **Endpoints to implement**  
   - `GET/POST /templates` — list, create  
   - `GET/PATCH/DELETE /templates/:id` — get, update, delete  
   - `GET/POST /jobs` — list, create (run template)  
   - `GET /jobs/:id` — job detail (timeline, inputs, outputs, screenshots)  
   - `POST /jobs/:id/resume` — human-in-the-loop continue  
   - `GET /notifications` — list; PATCH for read state  
   - `GET/PATCH /settings` — profile, security, notification prefs  
   - `GET /api-keys` (or similar) — API key display/rotate  
   - Webhook URL — PATCH settings

3. **Search for** `TODO` and `Mock` in the codebase to find every place that should call the API instead of mock data.

## Design and motion

- **Design:** Editorial / premium SaaS: high contrast typography, large background numerals, subtle grid, vertical labels, monospace micro-labels, soft borders (`border-border`), strong hierarchy.
- **Motion:** framer-motion throughout; ease `[0.22, 1, 0.36, 1]`; animate page transitions, state changes, empty → populated, step progress; prefer opacity + translateY, scale + blur, staggered reveals.

## Responsiveness

- Desktop-first; tablet acceptable; mobile does not break (layout stacks, sidebar can collapse).
