<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design before code

Never code UI without a design. Every UI addition or change goes through three steps, in order:

1. A Mobbin reference from Higgsfield for the screen or pattern.
2. A Paper design in our "OpenStudio — AI Video MVP" file.
3. The build, with shadcn.

In the pull request, map each UI change to its Paper screen and its Mobbin reference.

## Data

All data is test data. No backwards compatibility is needed, and database migrations run without asking.

## Building blocks

When a prompt is big or vague, do not invent a solution. Pick the matching block below, load its skill or MCP first, then build. Ask only if nothing here fits.

| Need | Use | Load first | How we use it here |
| --- | --- | --- | --- |
| Research | Firecrawl | Firecrawl MCP, `firecrawl:*` skills | Web search, scraping, docs lookup. |
| Design | Paper MCP, Mobbin | Paper guide (`get_guide`), Mobbin MCP, `mobbin:*` skills | Mobbin for references, Paper for the design. Build the UI with shadcn (`shadcn` skill, `components/ui`, base-nova on Base UI). |
| Framework | Next.js 16 | `node_modules/next/dist/docs/` (see above) | App Router in `app/`, route handlers in `app/api/`, `proxy.ts` instead of middleware. Cache Components is on: read request data inside `<Suspense>`. |
| Auth, organizations, billing | Clerk | `clerk:*` skills, Clerk MCP | `clerkMiddleware()` in `proxy.ts`, `auth()` in route handlers, `useAuth()` in client components. Organizations are mandatory: scope data by Clerk `orgId`. Plans and subscriptions live in Clerk Billing; the only billing table of ours is the credit ledger (`lib/credits.ts`). No custom auth or org tables. |
| Deployment | None for now | — | Don't set up hosting or deploy. Ask first. |
| Database, object storage | Neon | `neon:*` skills (`neon-postgres`, `neon-object-storage`), Neon CLI | Services declared in `neon.ts`, applied with `neon deploy`, env via `neon env pull`. Postgres through Drizzle + postgres.js (`lib/db`, migrations in `drizzle/`, run them on `DATABASE_URL_UNPOOLED`). Uploads and generated files in the private `videos` bucket through the S3 client (`lib/storage.ts`, `AWS_*` env). |
| Any other service | Ask me | — | Don't pick a provider yourself. |
| Durability, background jobs, agent sessions | Trigger.dev | `trigger-*` skills (below) | Tasks in `src/trigger/`, triggered from route handlers with `tasks.trigger` (import the task as a type only). Progress reaches the browser through `useRealtimeRun` and a public token. Anything slow, retried, scheduled, or long-lived goes in a task, not a request. |
| AI tooling, model providers | AI SDK | `ai-sdk` skill | `ai` v7 with AI Gateway model strings (`AI_GATEWAY_API_KEY`, e.g. `bytedance/seedance-2.5`), called from inside Trigger.dev tasks. No provider SDKs. Models and prices live in `lib/catalog.ts`; every generation is charged credits up front and refunded if it fails. |

<!-- TRIGGER.DEV SKILLS START -->
## Trigger.dev agent skills

This project has Trigger.dev agent skills installed in `.claude/skills/`. Before writing or changing Trigger.dev code (background tasks, scheduled tasks, realtime, or chat.agent AI agents), load the most relevant skill: `trigger-authoring-chat-agent`, `trigger-authoring-tasks`, `trigger-chat-agent-advanced`, `trigger-cost-savings`, `trigger-getting-started`, `trigger-realtime-and-frontend`.
<!-- TRIGGER.DEV SKILLS END -->
