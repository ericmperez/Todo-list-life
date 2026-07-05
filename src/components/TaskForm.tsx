import { useState } from 'react'
import type { TaskCategory } from '../types'
import { calculatePriorityScore, getQuadrant, QUADRANT_DESCRIPTIONS, QUADRANT_LABELS, QUADRANT_ACCENT } from '../utils'
import { CategorySelect } from './CategorySelect'
import { PriorityBadge } from './ui'
import { ScoreSlider } from './ScoreSlider'

interface Props {
  onAdd: (data: {
    title: string
    description: string
    category: TaskCategory
    impact: number
    effort: number
  }) => void
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<TaskCategory>('performance')
  const [impact, setImpact] = useState(3)
  const [effort, setEffort] = useState(3)
  const [expanded, setExpanded] = useState(false)

  const score = calculatePriorityScore(impact, effort)
  const quadrant = getQuadrant(impact, effort)
  const accent = QUADRANT_ACCENT[quadrant]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({ title, description, category, impact, effort })
    setTitle('')
    setDescription('')
    setImpact(3)
    setEffort(3)
    setExpanded(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`panel overflow-hidden transition-shadow ${expanded ? 'shadow-[0_0_40px_rgba(139,92,246,0.08)]' : ''}`}
    >
      <div className="flex items-center gap-3 p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)]">
          <svg className="h-4 w-4 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="What should we optimize next?"
          className="flex-1 bg-transparent text-[15px] font-medium placeholder:text-[var(--color-text-tertiary)] outline-none"
        />
        {!expanded && title.trim() && (
          <button type="button" onClick={() => setExpanded(true)} className="btn-primary !px-4 !py-2 !text-sm">
            Continue
          </button>
        )}
      </div>

      {expanded && (
        <div className="space-y-5 border-t border-[var(--color-border)] px-4 pb-4 pt-5">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Why does this matter? What's the expected outcome?"
            rows={2}
            className="input-field resize-none"
          />

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Category
            </label>
            <CategorySelect value={category} onChange={setCategory} />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <ScoreSlider
              label="Impact"
              value={impact}
              onChange={setImpact}
              hint="How much will this improve the project?"
            />
            <ScoreSlider
              label="Effort"
              value={effort}
              onChange={setEffort}
              hint="Time and complexity required"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3"
            style={{ borderColor: `${accent}30`, backgroundColor: `${accent}08` }}
          >
            <PriorityBadge score={score} quadrant={quadrant} />
            <div className="min-w-0 flex-1">
              <span className="text-sm font-semibold" style={{ color: accent }}>
                {QUADRANT_LABELS[quadrant]}
              </span>
              <span className="text-sm text-[var(--color-text-tertiary)]">
                {' '}— {QUADRANT_DESCRIPTIONS[quadrant]}
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => setExpanded(false)} className="btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={!title.trim()} className="btn-primary">
              Add task
            </button>
          </div>
        </div>
      )}
    </form>
  )
}
