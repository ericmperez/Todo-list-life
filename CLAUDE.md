# CLAUDE.md — AI Assistant Guide for Todo-list-life

## Project Overview

**Todo-list-life** is a Jira-inspired project tracker. It supports multiple projects, a Kanban board with drag-and-drop, tickets with priority/type/assignee, inline editing, comments, and an activity log.

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS
- **Database:** SQLite via Prisma
- **Drag & drop:** @dnd-kit/core + @dnd-kit/sortable

## Setup

```bash
cp .env.example .env
npm install              # also runs `prisma generate`
npm run db:push          # create the SQLite schema
npm run db:seed          # optional: load sample projects/tickets
npm run dev              # http://localhost:3000
```

Other scripts:

- `npm run build` — Prisma generate + Next.js production build
- `npm run start` — start the production server
- `npm run lint` — Next.js ESLint
- `npm run db:seed` — reset and seed the local DB

## Architecture

```
prisma/
  schema.prisma        # Project, Ticket, Comment, Activity models
  seed.ts              # Sample data
src/
  app/
    layout.tsx         # Sidebar + main shell (server component, loads projects)
    page.tsx           # Home: project list with counts and recent tickets
    projects/[id]/     # Board page (server component, loads project + tickets)
    api/
      projects/        # GET/POST projects, GET/DELETE by id
      tickets/         # POST ticket, GET/PATCH/DELETE by id
      tickets/[id]/comments/  # POST comment
      tickets/reorder/        # POST bulk status/order updates (used by DnD)
  components/
    Sidebar.tsx        # Project nav + inline "new project" form
    Board.tsx          # Top-level board, owns ticket state + DnD logic
    Column.tsx         # One Kanban column (droppable)
    TicketCard.tsx     # Draggable card
    TicketModal.tsx    # Detail modal: edit fields, comments, activity
    NewTicketModal.tsx # Create-ticket form
    Avatar.tsx, Badges.tsx
  lib/
    db.ts              # Prisma singleton (avoids hot-reload duplicates)
    constants.ts       # STATUSES, PRIORITIES, TYPES + helpers
  types.ts             # Shared client types
```

### Data model

- **Project**: `key` (unique, like `WEB`), `name`, `color`.
- **Ticket**: `number` (per-project sequence), `status`, `priority`, `type`, `assignee`, `order` (within column).
- **Comment**: belongs to a ticket.
- **Activity**: append-only log written by the API on create/update/comment/status_change.

### Drag & drop

`Board.tsx` keeps tickets in local state, computes optimistic moves on `onDragEnd`, then POSTs the affected status/order updates to `/api/tickets/reorder`. The API records `status_changed` activities for any tickets whose status changed.

## Development Guidelines

### General Principles

- Keep solutions simple and focused; avoid over-engineering
- Follow the conventions already established in existing code before introducing new patterns
- Prefer editing existing files over creating new ones
- Do not add features, refactoring, or improvements beyond what is requested
- Only add comments where logic is not self-evident
- Validate inputs at system boundaries (user input, external APIs), not for internal code

### Conventions

- Server components fetch via Prisma directly. Client components fetch via `fetch('/api/...')`.
- API routes validate at the boundary and return `{ error }` with appropriate status codes.
- Tailwind tokens for Jira-style colors live in `tailwind.config.ts` (`jira.*`, `priority.*`, `status.*`).
- Keep the Prisma client singleton (`src/lib/db.ts`) — never instantiate `PrismaClient` directly elsewhere.
- Activity entries are written by the API, not the client.

### Git Workflow

- **Branch naming:** Feature branches should use descriptive names (e.g., `feature/add-task-filtering`)
- **Commit messages:** Use concise, imperative-mood messages (e.g., "Add task creation endpoint")
- **Commits:** Make small, focused commits — one logical change per commit
- **Never force-push** to shared branches without explicit permission

### Code Quality

- Run `npm run build` (which type-checks) before committing
- Fix lint/type errors introduced by your changes
- Do not suppress warnings or errors without justification
- Keep dependencies minimal — only add what is truly needed

### Security

- Never commit secrets, API keys, or credentials
- Never commit `.env` files — use `.env.example` for templates
- Validate and sanitize all user input
- Be aware of OWASP top 10 vulnerabilities (XSS, SQL injection, etc.)

## Testing

No test framework is configured yet. When adding one, document the command and conventions here.

## Updating This File

**This file must be kept up to date.** When making significant changes to the project — adding frameworks, changing build tools, restructuring directories, or establishing new conventions — update the relevant sections of this document. A stale CLAUDE.md is worse than none at all.
