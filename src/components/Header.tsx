interface Props {
  projectName: string
  taskCount: number
  quickWins: number
  activeCount: number
  doneCount: number
}

export function Header({ projectName, taskCount, quickWins, activeCount, doneCount }: Props) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/20">
          <svg className="h-5 w-5 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Optimize</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Prioritize what matters for <span className="text-[var(--color-text)]">{projectName}</span>
          </p>
        </div>
      </div>

      {taskCount > 0 && (
        <div className="mt-4 flex flex-wrap gap-4">
          <Stat label="Active" value={activeCount} />
          <Stat label="Quick wins" value={quickWins} accent />
          <Stat label="Completed" value={doneCount} />
        </div>
      )}
    </header>
  )
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={`text-2xl font-bold ${accent ? 'text-emerald-400' : ''}`}>{value}</span>
      <span className="text-xs text-[var(--color-text-muted)]">{label}</span>
    </div>
  )
}
