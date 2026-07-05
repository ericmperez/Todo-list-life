import type { Task } from '../types'
import { calculatePriorityScore, getQuadrant, QUADRANT_ACCENT } from '../utils'
import { PriorityBadge } from './ui'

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
      <div className="panel flex flex-col items-center px-6 py-10 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)]">
          <svg className="h-6 w-6 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <p className="font-semibold">Start optimizing</p>
        <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Add tasks with impact and effort scores to get smart recommendations
        </p>
      </div>
    )
  }

  return (
    <div className="panel divide-y divide-[var(--color-border)]">
      {quickWins.length > 0 && (
        <InsightSection
          title="Quick wins"
          subtitle="High impact, low effort — start here"
          accent={QUADRANT_ACCENT['quick-win']}
          icon={
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        >
          {quickWins.slice(0, 5).map((t) => (
            <InsightRow
              key={t.id}
              title={t.title}
              badge={<PriorityBadge score={calculatePriorityScore(t.impact, t.effort)} quadrant="quick-win" />}
            />
          ))}
        </InsightSection>
      )}

      {topPriority.length > 0 && quickWins.length === 0 && (
        <InsightSection title="Top priorities" subtitle="Highest ROI tasks right now" accent={QUADRANT_ACCENT['major-project']}>
          {topPriority.map((t, i) => {
            const q = getQuadrant(t.impact, t.effort)
            return (
              <InsightRow
                key={t.id}
                title={t.title}
                prefix={
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 text-xs font-bold text-[var(--color-text-secondary)]">
                    {i + 1}
                  </span>
                }
                badge={<PriorityBadge score={calculatePriorityScore(t.impact, t.effort)} quadrant={q} />}
              />
            )
          })}
        </InsightSection>
      )}

      {reconsider.length > 0 && (
        <InsightSection
          title="Deprioritize"
          subtitle="Low impact, high effort"
          accent={QUADRANT_ACCENT.reconsider}
        >
          {reconsider.map((t) => (
            <InsightRow key={t.id} title={t.title} muted />
          ))}
        </InsightSection>
      )}

      {done.length > 0 && (
        <div className="px-5 py-4 text-center text-xs text-[var(--color-text-tertiary)]">
          {done.length} optimization{done.length !== 1 ? 's' : ''} shipped
        </div>
      )}
    </div>
  )
}

function InsightSection({
  title,
  subtitle,
  accent,
  icon,
  children,
}: {
  title: string
  subtitle: string
  accent?: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="p-5">
      <div className="mb-4 flex items-start gap-3">
        {icon && (
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${accent}18`, color: accent }}
          >
            {icon}
          </div>
        )}
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          <p className="mt-0.5 text-xs text-[var(--color-text-tertiary)]">{subtitle}</p>
        </div>
      </div>
      <ul className="space-y-2">{children}</ul>
    </div>
  )
}

function InsightRow({
  title,
  badge,
  prefix,
  muted,
}: {
  title: string
  badge?: React.ReactNode
  prefix?: React.ReactNode
  muted?: boolean
}) {
  return (
    <li className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.03]">
      {prefix}
      <span className={`min-w-0 flex-1 truncate text-sm ${muted ? 'text-[var(--color-text-tertiary)]' : ''}`}>
        {title}
      </span>
      {badge}
    </li>
  )
}
