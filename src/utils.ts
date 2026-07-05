import type { OptimizationQuadrant, Task, TaskStatus } from './types'

export function generateId(): string {
  return crypto.randomUUID()
}

export function calculatePriorityScore(impact: number, effort: number): number {
  if (effort === 0) return impact
  return Math.round((impact / effort) * 100) / 100
}

export function getQuadrant(impact: number, effort: number): OptimizationQuadrant {
  const highImpact = impact >= 3
  const lowEffort = effort <= 2

  if (highImpact && lowEffort) return 'quick-win'
  if (highImpact && !lowEffort) return 'major-project'
  if (!highImpact && lowEffort) return 'fill-in'
  return 'reconsider'
}

export const QUADRANT_ACCENT: Record<OptimizationQuadrant, string> = {
  'quick-win': '#34d399',
  'major-project': '#818cf8',
  'fill-in': '#fbbf24',
  reconsider: '#f87171',
}

export const QUADRANT_LABELS: Record<OptimizationQuadrant, string> = {
  'quick-win': 'Quick Win',
  'major-project': 'Major Project',
  'fill-in': 'Fill-in',
  reconsider: 'Reconsider',
}

export const QUADRANT_DESCRIPTIONS: Record<OptimizationQuadrant, string> = {
  'quick-win': 'High impact, low effort — do these first',
  'major-project': 'High impact, high effort — plan carefully',
  'fill-in': 'Low impact, low effort — do when you have spare time',
  reconsider: 'Low impact, high effort — deprioritize or cut',
}

export function sortTasks(tasks: Task[], sortBy: 'priority' | 'impact' | 'effort' | 'newest'): Task[] {
  const sorted = [...tasks]
  switch (sortBy) {
    case 'priority':
      return sorted.sort(
        (a, b) => calculatePriorityScore(b.impact, b.effort) - calculatePriorityScore(a.impact, a.effort),
      )
    case 'impact':
      return sorted.sort((a, b) => b.impact - a.impact)
    case 'effort':
      return sorted.sort((a, b) => a.effort - b.effort)
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }
}

export function filterByStatus(tasks: Task[], status: TaskStatus | 'all'): Task[] {
  if (status === 'all') return tasks
  return tasks.filter((t) => t.status === status)
}

export function getProjectStats(tasks: Task[]) {
  const active = tasks.filter((t) => t.status !== 'done')
  const done = tasks.filter((t) => t.status === 'done')
  const quickWins = active.filter((t) => getQuadrant(t.impact, t.effort) === 'quick-win')
  const avgPriority =
    active.length > 0
      ? active.reduce((sum, t) => sum + calculatePriorityScore(t.impact, t.effort), 0) / active.length
      : 0

  return { total: tasks.length, active: active.length, done: done.length, quickWins: quickWins.length, avgPriority }
}

export const STORAGE_KEY = 'optimize-todo-state'
