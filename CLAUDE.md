# CLAUDE.md — AI Assistant Guide for Todo-list-life

## Project Overview

**Todo-list-life** is a todo list application. This repository is in its initial state — no application code has been committed yet. This document establishes conventions and guidelines for AI assistants contributing to this project.

## Repository State

- **Status:** Empty / greenfield project
- **Remote:** `ericmperez/Todo-list-life` on GitHub
- **No existing code, dependencies, or configuration files**

As the project grows, this file should be updated to reflect the actual tech stack, architecture, and workflows.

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

## Project Setup (To Be Defined)

Once the tech stack is chosen and code is added, document the following here:

- [ ] Language and framework
- [ ] Package manager and dependency installation (`npm install`, `pip install`, etc.)
- [ ] Development server command
- [ ] Build command
- [ ] Test command and framework
- [ ] Linting and formatting commands
- [ ] Environment variable configuration
- [ ] Database setup (if applicable)

## Architecture (To Be Defined)

Once code is added, document:

- [ ] Directory structure and purpose of each top-level folder
- [ ] State management approach
- [ ] Routing strategy
- [ ] API layer and data fetching patterns
- [ ] Component/module conventions
- [ ] Naming conventions for files, functions, and variables

## Testing (To Be Defined)

Once a test framework is configured, document:

- [ ] Test framework and runner
- [ ] How to run tests (`npm test`, `pytest`, etc.)
- [ ] Test file naming and location conventions
- [ ] Coverage requirements or targets

## Updating This File

**This file must be kept up to date.** When making significant changes to the project — adding frameworks, changing build tools, restructuring directories, or establishing new conventions — update the relevant sections of this document. A stale CLAUDE.md is worse than none at all.
