import type { SortOption, TaskCategory, TaskStatus } from '../types'
import { CATEGORY_LABELS } from '../types'

interface Props {
  statusFilter: TaskStatus | 'all'
  onStatusChange: (status: TaskStatus | 'all') => void
  categoryFilter: TaskCategory | 'all'
  onCategoryChange: (category: TaskCategory | 'all') => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

const STATUS_OPTIONS: { value: TaskStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

export function FilterBar({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  sortBy,
  onSortChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-1 rounded-full border border-[var(--color-border)] bg-black/20 p-1">
        {STATUS_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onStatusChange(value)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              statusFilter === value
                ? 'bg-white/10 text-[var(--color-text)] shadow-sm'
                : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value as TaskCategory | 'all')}
          className="select-field"
        >
          <option value="all">All categories</option>
          {(Object.keys(CATEGORY_LABELS) as TaskCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="select-field"
        >
          <option value="priority">Priority</option>
          <option value="impact">Impact</option>
          <option value="effort">Effort</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  )
}
