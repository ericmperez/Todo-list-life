import type { Task } from '../types'
import { calculatePriorityScore, getQuadrant } from '../utils'

interface Props {
  tasks: Task[]
}

export function OptimizationInsights({ tasks }: Props) {
  const active = tasks.filter((t) => t.status !== 'done')
  const done = tasks.filter((t) => t.status === 'done')

  const quickWins = active
    .filter((t) => getQuadrant(t.impact, t.effort) === 'quick-win')
    .sort((a, b) => calculatePriorityScore(b.impact, b.effort) - calculatePriorityScore(a.impact, a.effort))

  const topPriority = [...active]
    .sort((a, b) => calculatePriorityScore(b.impact, b.effort) - calculatePriorityScore(a.impact, a.effort))
    .slice(0, 3)

  const reconsider = active.filter((t) => getQuadrant(t.impact, t.effort) === 'reconsider')

  if (active.length === 0 && done.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 text-center">
        <p className="text-sm font-medium">Start optimizing</p>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
          Add tasks with impact and effort scores to get prioritized recommendations
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {quickWins.length > 0 && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
          <div className="mb-2 flex items-center gap-2">
            <svg className="h-4 w-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="text-sm font-semibold text-emerald-400">Quick Wins — Start Here</h3>
          </div>
          <ul className="space-y-1">
            {quickWins.slice(0, 5).map((t) => (
              <li key={t.id} className="flex items-center justify-between text-sm">
                <span>{t.title}</span>
                <span className="text-xs text-emerald-400/70">
                  score {calculatePriorityScore(t.impact, t.effort)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {topPriority.length > 0 && quickWins.length === 0 && (
        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-raised)] p-4">
          <h3 className="mb-2 text-sm font-semibold">Top Priorities</h3>
          <ul className="space-y-1">
            {topPriority.map((t, i) => (
              <li key={t.id} className="flex items-center gap-2 text-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)]/20 text-xs font-bold text-[var(--color-accent)]">
                  {i + 1}
                </span>
                {t.title}
              </li>
            ))}
          </ul>
        </div>
      )}

      {reconsider.length > 0 && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <h3 className="mb-1 text-sm font-semibold text-red-400">Consider Deprioritizing</h3>
          <p className="mb-2 text-xs text-[var(--color-text-muted)]">
            Low impact, high effort — these may not be worth doing now
          </p>
          <ul className="space-y-1">
            {reconsider.map((t) => (
              <li key={t.id} className="text-sm text-[var(--color-text-muted)]">{t.title}</li>
            ))}
          </ul>
        </div>
      )}

      {done.length > 0 && (
        <p className="text-center text-xs text-[var(--color-text-muted)]">
          {done.length} optimization{done.length !== 1 ? 's' : ''} completed
        </p>
      )}
    </div>
  )
}
