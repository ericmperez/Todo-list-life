import type { Task } from '../types'
import { calculatePriorityScore, getQuadrant, QUADRANT_LABELS } from '../utils'
import { CategoryBadge } from './CategorySelect'

interface Props {
  task: Task
  onStatusChange: (id: string, status: Task['status']) => void
  onDelete: (id: string) => void
}

const STATUS_CYCLE: Task['status'][] = ['todo', 'in-progress', 'done']

const STATUS_LABELS: Record<Task['status'], string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
}

const STATUS_STYLES: Record<Task['status'], string> = {
  todo: 'border-[var(--color-border)] text-[var(--color-text-muted)]',
  'in-progress': 'border-[var(--color-warning)] text-[var(--color-warning)]',
  done: 'border-[var(--color-success)] text-[var(--color-success)] line-through opacity-60',
}

export function TaskItem({ task, onStatusChange, onDelete }: Props) {
  const score = calculatePriorityScore(task.impact, task.effort)
  const quadrant = getQuadrant(task.impact, task.effort)

  const cycleStatus = () => {
    const idx = STATUS_CYCLE.indexOf(task.status)
    const next = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length]
    onStatusChange(task.id, next)
  }

  return (
    <div className="group rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-raised)] p-4 transition-colors hover:border-[var(--color-border)]">
      <div className="flex items-start gap-3">
        <button
          onClick={cycleStatus}
          title={`Status: ${STATUS_LABELS[task.status]}. Click to change.`}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${STATUS_STYLES[task.status]}`}
        >
          {task.status === 'done' && (
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
          {task.status === 'in-progress' && <span className="h-2 w-2 rounded-full bg-current" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`font-medium ${task.status === 'done' ? 'line-through opacity-60' : ''}`}>
              {task.title}
            </h3>
            <CategoryBadge category={task.category} />
          </div>
          {task.description && (
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">{task.description}</p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
            <span>
              Impact <strong className="text-[var(--color-text)]">{task.impact}</strong>
            </span>
            <span>
              Effort <strong className="text-[var(--color-text)]">{task.effort}</strong>
            </span>
            <span>
              Score <strong className="text-[var(--color-accent)]">{score}</strong>
            </span>
            <span className="rounded bg-[var(--color-surface-overlay)] px-1.5 py-0.5">
              {QUADRANT_LABELS[quadrant]}
            </span>
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="shrink-0 rounded p-1 text-[var(--color-text-muted)] opacity-0 transition-opacity hover:bg-[var(--color-surface-overlay)] hover:text-[var(--color-danger)] group-hover:opacity-100"
          title="Delete task"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
