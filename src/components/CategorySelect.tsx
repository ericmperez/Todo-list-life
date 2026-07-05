import type { TaskCategory } from '../types'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../types'

interface Props {
  value: TaskCategory
  onChange: (value: TaskCategory) => void
}

export function CategorySelect({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as TaskCategory)}
      className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-3 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-accent)]"
    >
      {(Object.keys(CATEGORY_LABELS) as TaskCategory[]).map((cat) => (
        <option key={cat} value={cat}>
          {CATEGORY_LABELS[cat]}
        </option>
      ))}
    </select>
  )
}

export function CategoryBadge({ category }: { category: TaskCategory }) {
  const color = CATEGORY_COLORS[category]
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
      style={{ backgroundColor: `${color}22`, color }}
    >
      {CATEGORY_LABELS[category]}
    </span>
  )
}
