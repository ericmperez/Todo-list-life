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
    <div className="panel flex flex-wrap items-center gap-1.5 p-1.5">
      {projects.map((p) => {
        const isActive = activeProject?.id === p.id
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`group flex items-center gap-2 rounded-[0.65rem] px-3.5 py-2 text-sm font-medium transition-all ${
              isActive
                ? 'bg-white/10 text-[var(--color-text)] shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:bg-white/[0.04] hover:text-[var(--color-text)]'
            }`}
          >
            <span
              className="h-2 w-2 rounded-full ring-2 ring-white/10"
              style={{ backgroundColor: p.color }}
            />
            {p.name}
            {projects.length > 1 && isActive && (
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
                className="ml-0.5 hidden rounded-md px-1 text-[var(--color-text-tertiary)] hover:bg-white/10 hover:text-red-400 group-hover:inline"
                title="Delete project"
              >
                ×
              </span>
            )}
          </button>
        )
      })}

      {adding ? (
        <form onSubmit={handleAdd} className="flex items-center gap-1.5 pl-1">
          <input
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Project name"
            className="input-field !w-auto !rounded-[0.65rem] !py-1.5 !text-sm"
          />
          <button type="submit" className="btn-primary !px-3 !py-1.5 !text-xs">
            Add
          </button>
          <button type="button" onClick={() => setAdding(false)} className="btn-ghost !px-2 !py-1.5 !text-xs">
            Cancel
          </button>
        </form>
      ) : (
        <button
          onClick={() => setAdding(true)}
          className="rounded-[0.65rem] px-3.5 py-2 text-sm font-medium text-[var(--color-text-tertiary)] transition-colors hover:bg-white/[0.04] hover:text-[var(--color-accent)]"
        >
          + New project
        </button>
      )}
    </div>
  )
}
