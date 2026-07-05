import type { Task } from '../types'
import { calculatePriorityScore, getQuadrant, QUADRANT_LABELS, QUADRANT_ACCENT } from '../utils'
import { CategoryBadge } from './CategorySelect'
import { PriorityBadge, ScoreBar } from './ui'

interface Props {
  task: Task
  onStatusChange: (id: string, status: Task['status']) => void
  onDelete: (id: string) => void
}

const STATUS_CYCLE: Task['status'][] = ['todo', 'in-progress', 'done']

export function TaskItem({ task, onStatusChange, onDelete }: Props) {
  const score = calculatePriorityScore(task.impact, task.effort)
  const quadrant = getQuadrant(task.impact, task.effort)
  const accent = QUADRANT_ACCENT[quadrant]
  const isDone = task.status === 'done'

  const cycleStatus = () => {
    const idx = STATUS_CYCLE.indexOf(task.status)
    onStatusChange(task.id, STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length])
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border transition-all duration-200 hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)] ${
        isDone ? 'border-[var(--color-border)] opacity-55' : 'border-[var(--color-border)] bg-[var(--color-surface)]'
      }`}
    >
      <div className="absolute inset-y-0 left-0 w-1 rounded-l-xl" style={{ backgroundColor: accent }} />

      <div className="flex items-start gap-4 p-4 pl-5">
        <button
          onClick={cycleStatus}
          className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-all ${
            isDone
              ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-400'
              : task.status === 'in-progress'
                ? 'border-amber-400/60 bg-amber-400/10'
                : 'border-[var(--color-border-strong)] hover:border-[var(--color-accent)]'
          }`}
        >
          {isDone && (
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
          {task.status === 'in-progress' && (
            <span className="h-2 w-2 rounded-full bg-amber-400" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className={`text-[15px] font-semibold leading-snug ${isDone ? 'line-through' : ''}`}>
                  {task.title}
                </h3>
                <CategoryBadge category={task.category} />
              </div>
              {task.description && (
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {task.description}
                </p>
              )}
            </div>
            {!isDone && <PriorityBadge score={score} quadrant={quadrant} />}
          </div>

          <div className="mt-3 flex flex-wrap items-end gap-5">
            <Metric label="Impact" value={task.impact} color="#34d399" />
            <Metric label="Effort" value={task.effort} color="#fbbf24" />
            <div className="hidden sm:block">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                {QUADRANT_LABELS[quadrant]}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="shrink-0 rounded-lg p-2 text-[var(--color-text-tertiary)] opacity-0 transition-all hover:bg-white/5 hover:text-red-400 group-hover:opacity-100"
          title="Delete task"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function Metric({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="w-20">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
          {label}
        </span>
        <span className="text-xs font-bold tabular-nums" style={{ color }}>
          {value}
        </span>
      </div>
      <ScoreBar value={value} color={color} />
    </div>
  )
}
