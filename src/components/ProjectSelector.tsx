import { useState } from 'react'
import type { Project } from '../types'

interface Props {
  projects: Project[]
  activeProject: Project | undefined
  onSelect: (id: string) => void
  onAdd: (name: string) => void
  onDelete: (id: string) => void
}

export function ProjectSelector({ projects, activeProject, onSelect, onAdd, onDelete }: Props) {
  const [adding, setAdding] = useState(false)
  const [newName, setNewName] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    onAdd(newName)
    setNewName('')
    setAdding(false)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {projects.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id)}
          className={`group flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
            activeProject?.id === p.id
              ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-text)]'
              : 'border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-text)]'
          }`}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
          {p.name}
          {projects.length > 1 && activeProject?.id === p.id && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation()
                onDelete(p.id)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.stopPropagation()
                  onDelete(p.id)
                }
              }}
              className="ml-1 hidden rounded p-0.5 text-[var(--color-text-muted)] hover:text-[var(--color-danger)] group-hover:inline"
              title="Delete project"
            >
              ×
            </span>
          )}
        </button>
      ))}

      {adding ? (
        <form onSubmit={handleAdd} className="flex items-center gap-1">
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Project name"
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-overlay)] px-2 py-1 text-sm outline-none focus:border-[var(--color-accent)]"
          />
          <button type="submit" className="rounded-lg bg-[var(--color-accent)] px-2 py-1 text-xs text-white">
            Add
          </button>
          <button
            type="button"
            onClick={() => setAdding(false)}
            className="px-1 text-xs text-[var(--color-text-muted)]"
          >
            Cancel
          </button>
        </form>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="rounded-lg border border-dashed border-[var(--color-border)] px-3 py-1.5 text-sm text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          + Project
        </button>
      )}
    </div>
  )
}
