import type { TaskCategory } from '../types'
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../types'

interface Props {
  value: TaskCategory
  onChange: (value: TaskCategory) => void
}

export function CategorySelect({ value, onChange }: Props) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value as TaskCategory)} className="input-field">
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
      className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
      style={{ backgroundColor: `${color}14`, color, border: `1px solid ${color}28` }}
    >
      {CATEGORY_LABELS[category]}
    </span>
  )
}
