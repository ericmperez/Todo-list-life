import type { Task } from '../types'
import { getQuadrant, QUADRANT_LABELS } from '../utils'

interface Props {
  tasks: Task[]
}

const QUADRANT_STYLES = {
  'quick-win': { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', dot: 'bg-emerald-500' },
  'major-project': { bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', dot: 'bg-indigo-500' },
  'fill-in': { bg: 'bg-amber-500/10', border: 'border-amber-500/30', dot: 'bg-amber-500' },
  reconsider: { bg: 'bg-red-500/10', border: 'border-red-500/30', dot: 'bg-red-500' },
}

export function ImpactEffortMatrix({ tasks }: Props) {
  const active = tasks.filter((t) => t.status !== 'done')

  const quadrants = {
    'quick-win': active.filter((t) => getQuadrant(t.impact, t.effort) === 'quick-win'),
    'major-project': active.filter((t) => getQuadrant(t.impact, t.effort) === 'major-project'),
    'fill-in': active.filter((t) => getQuadrant(t.impact, t.effort) === 'fill-in'),
    reconsider: active.filter((t) => getQuadrant(t.impact, t.effort) === 'reconsider'),
  }

  return (
    <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-raised)] p-4">
      <h2 className="mb-1 text-sm font-semibold">Impact / Effort Matrix</h2>
      <p className="mb-4 text-xs text-[var(--color-text-muted)]">
        Tasks grouped by optimization quadrant
      </p>

      <div className="grid grid-cols-2 gap-2">
        {(['quick-win', 'major-project', 'fill-in', 'reconsider'] as const).map((q) => {
          const style = QUADRANT_STYLES[q]
          const items = quadrants[q]
          return (
            <div
              key={q}
              className={`rounded-lg border p-3 ${style.bg} ${style.border}`}
            >
              <div className="mb-2 flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                <span className="text-xs font-medium">{QUADRANT_LABELS[q]}</span>
                <span className="ml-auto text-xs text-[var(--color-text-muted)]">{items.length}</span>
              </div>
              <ul className="space-y-1">
                {items.slice(0, 3).map((t) => (
                  <li key={t.id} className="truncate text-xs text-[var(--color-text-muted)]">
                    {t.title}
                  </li>
                ))}
                {items.length > 3 && (
                  <li className="text-xs text-[var(--color-text-muted)]">+{items.length - 3} more</li>
                )}
                {items.length === 0 && (
                  <li className="text-xs italic text-[var(--color-text-muted)]">None</li>
                )}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="mt-3 flex justify-between text-[10px] text-[var(--color-text-muted)]">
        <span>← Low Effort</span>
        <span>High Effort →</span>
      </div>
    </div>
  )
}
