# Optimize — Project Todo

A modern todo list built to help you prioritize and optimize software projects. Score tasks by **impact** and **effort**, get automatic priority recommendations, and focus on quick wins first.

## Features

- **Impact / Effort scoring** — Rate each task 1–5 to calculate a priority score (impact ÷ effort)
- **Optimization quadrants** — Tasks classified as Quick Wins, Major Projects, Fill-ins, or Reconsider
- **Smart insights** — Highlights what to tackle first and what to deprioritize
- **Project workspaces** — Organize tasks across multiple software projects
- **Categories** — Performance, Refactoring, Tech Debt, Testing, Documentation, Security, Architecture, DevOps
- **Filters & sorting** — By status, category, priority, impact, or effort
- **Persistent storage** — Data saved locally in your browser

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run lint`  | Run linter               |
| `npm run preview` | Preview production build |

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4

## How Priority Works

Each task gets a **priority score** = impact ÷ effort. Higher scores mean better return on investment.

Tasks are also placed in an impact/effort matrix:

|                    | Low Effort     | High Effort       |
| ------------------ | -------------- | ----------------- |
| **High Impact**    | Quick Win ⚡   | Major Project 🎯  |
| **Low Impact**     | Fill-in        | Reconsider ⚠️     |

Start with **Quick Wins**, plan **Major Projects**, batch **Fill-ins**, and question **Reconsider** tasks.
