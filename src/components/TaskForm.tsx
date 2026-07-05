import { useState } from 'react'
import type { TaskCategory } from '../types'
import { calculatePriorityScore, getQuadrant, QUADRANT_DESCRIPTIONS, QUADRANT_LABELS } from '../utils'
import { CategorySelect } from './CategorySelect'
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
    <form onSubmit={handleSubmit} className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-raised)] p-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onFocus={() => setExpanded(true)}
        placeholder="What needs to be optimized?"
        className="w-full bg-transparent text-base font-medium placeholder:text-[var(--color-text-muted)] outline-none"
      />

      {expanded && (
        <div className="mt-4 space-y-4 border-t border-[var(--color-border-subtle)] pt-4">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Why does this matter? What's the expected outcome?"
            rows={2}
            className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-3 py-2 text-sm placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-accent)]"
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium">Category</label>
            <CategorySelect value={category} onChange={setCategory} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
              hint="How much time/complexity is required?"
            />
          </div>

          <div className="rounded-lg bg-[var(--color-surface-overlay)] px-3 py-2 text-sm">
            <span className="text-[var(--color-text-muted)]">Priority score: </span>
            <strong className="text-[var(--color-accent)]">{score}</strong>
            <span className="mx-2 text-[var(--color-border)]">·</span>
            <span className="font-medium">{QUADRANT_LABELS[quadrant]}</span>
            <span className="text-[var(--color-text-muted)]"> — {QUADRANT_DESCRIPTIONS[quadrant]}</span>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="rounded-lg px-4 py-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)] disabled:opacity-40"
            >
              Add Task
            </button>
          </div>
        </div>
      )}
    </form>
  )
}
