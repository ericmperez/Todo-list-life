interface Props {
  projectName: string
  taskCount: number
  quickWins: number
  activeCount: number
  doneCount: number
}

export function Header({ projectName, taskCount, quickWins, activeCount, doneCount }: Props) {
  return (
    <header className="mb-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            Project optimizer
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Optimize
            </span>
          </h1>
          <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
            Prioritize improvements for{' '}
            <span className="font-medium text-[var(--color-text)]">{projectName}</span>
            {' '}using impact and effort analysis.
          </p>
        </div>

        {taskCount > 0 && (
          <div className="flex gap-3">
            <StatCard label="Active" value={activeCount} />
            <StatCard label="Quick wins" value={quickWins} highlight />
            <StatCard label="Done" value={doneCount} />
          </div>
        )}
      </div>
    </header>
  )
}

function StatCard({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className="panel min-w-[88px] px-4 py-3 text-center">
      <div
        className={`text-2xl font-bold tabular-nums ${highlight ? 'text-emerald-400' : 'text-[var(--color-text)]'}`}
      >
        {value}
      </div>
      <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
        {label}
      </div>
    </div>
  )
}
