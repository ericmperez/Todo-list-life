import type { Task } from '../types'
import { getQuadrant, QUADRANT_LABELS, QUADRANT_ACCENT } from '../utils'

interface Props {
  tasks: Task[]
}

const QUADRANT_ORDER = ['quick-win', 'major-project', 'fill-in', 'reconsider'] as const

export function ImpactEffortMatrix({ tasks }: Props) {
  const active = tasks.filter((t) => t.status !== 'done')

  const quadrants = {
    'quick-win': active.filter((t) => getQuadrant(t.impact, t.effort) === 'quick-win'),
    'major-project': active.filter((t) => getQuadrant(t.impact, t.effort) === 'major-project'),
    'fill-in': active.filter((t) => getQuadrant(t.impact, t.effort) === 'fill-in'),
    reconsider: active.filter((t) => getQuadrant(t.impact, t.effort) === 'reconsider'),
  }

  return (
    <div className="panel p-5">
      <div className="mb-5">
        <h2 className="text-sm font-semibold">Impact / effort matrix</h2>
        <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
          Where your active tasks land
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {QUADRANT_ORDER.map((q) => {
          const color = QUADRANT_ACCENT[q]
          const items = quadrants[q]
          return (
            <div
              key={q}
              className="rounded-xl border p-3.5 transition-colors"
              style={{
                borderColor: `${color}22`,
                backgroundColor: `${color}06`,
              }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color }}>
                  {QUADRANT_LABELS[q]}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums"
                  style={{ backgroundColor: `${color}18`, color }}
                >
                  {items.length}
                </span>
              </div>
              <ul className="space-y-1.5">
                {items.slice(0, 2).map((t) => (
                  <li key={t.id} className="truncate text-xs text-[var(--color-text-secondary)]">
                    {t.title}
                  </li>
                ))}
                {items.length > 2 && (
                  <li className="text-xs text-[var(--color-text-tertiary)]">+{items.length - 2} more</li>
                )}
                {items.length === 0 && (
                  <li className="text-xs italic text-[var(--color-text-tertiary)]">Empty</li>
                )}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex justify-between px-1 text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
        <span>Low effort</span>
        <span>High effort</span>
      </div>
    </div>
  )
}
