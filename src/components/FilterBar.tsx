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

export function FilterBar({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  sortBy,
  onSortChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as TaskStatus | 'all')}
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)]"
      >
        <option value="all">All statuses</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value as TaskCategory | 'all')}
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)]"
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
        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-3 py-1.5 text-sm outline-none focus:border-[var(--color-accent)]"
      >
        <option value="priority">Sort: Priority score</option>
        <option value="impact">Sort: Impact</option>
        <option value="effort">Sort: Effort (low first)</option>
        <option value="newest">Sort: Newest</option>
      </select>
    </div>
  )
}
