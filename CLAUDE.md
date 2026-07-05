# CLAUDE.md — AI Assistant Guide for Todo-list-life

## Project Overview

**Todo-list-life** is a todo list application. This repository is in its initial state — no application code has been committed yet. This document establishes conventions and guidelines for AI assistants contributing to this project.

## Repository State

- **Status:** Active — React todo app with optimization features
- **Remote:** `ericmperez/Todo-list-life` on GitHub

## Development Guidelines

### General Principles

- Keep solutions simple and focused; avoid over-engineering
- Follow the conventions already established in existing code before introducing new patterns
- Prefer editing existing files over creating new ones
- Do not add features, refactoring, or improvements beyond what is requested
- Only add comments where logic is not self-evident
- Validate inputs at system boundaries (user input, external APIs), not for internal code

### Git Workflow

- **Branch naming:** Feature branches should use descriptive names (e.g., `feature/add-task-filtering`)
- **Commit messages:** Use concise, imperative-mood messages (e.g., "Add task creation endpoint")
- **Commits:** Make small, focused commits — one logical change per commit
- **Never force-push** to shared branches without explicit permission

### Code Quality

- Run linting and tests before committing
- Fix lint/type errors introduced by your changes
- Do not suppress warnings or errors without justification
- Keep dependencies minimal — only add what is truly needed

### Security

- Never commit secrets, API keys, or credentials
- Never commit `.env` files — use `.env.example` for templates
- Validate and sanitize all user input
- Be aware of OWASP top 10 vulnerabilities (XSS, SQL injection, etc.)

## Project Setup

- **Language and framework:** React 19 + TypeScript, Vite 8
- **Package manager:** npm — run `npm install` to install dependencies
- **Development server:** `npm run dev` (http://localhost:5173)
- **Build:** `npm run build`
- **Linting:** `npm run lint` (oxlint)
- **Environment variables:** None required
- **Database:** Browser localStorage (no backend)

## Architecture

```
src/
├── components/     # UI components (TaskForm, TaskItem, matrix, insights, etc.)
├── hooks/          # useTodos — state + localStorage persistence
├── types.ts        # Shared TypeScript types and constants
├── utils.ts        # Priority scoring, sorting, filtering helpers
├── App.tsx         # Main layout and orchestration
└── main.tsx        # Entry point
```

- **State management:** React hooks (`useTodos`) with localStorage sync
- **Routing:** Single-page app, no router
- **Data fetching:** None — all data is local
- **Naming:** PascalCase components, camelCase functions/variables, kebab-case CSS vars

## Testing

No test framework configured yet.

## Updating This File

**This file must be kept up to date.** When making significant changes to the project — adding frameworks, changing build tools, restructuring directories, or establishing new conventions — update the relevant sections of this document. A stale CLAUDE.md is worse than none at all.
