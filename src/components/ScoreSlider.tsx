interface Props {
  label: string
  value: number
  onChange: (value: number) => void
  hint?: string
}

const LABELS = ['', 'Very low', 'Low', 'Medium', 'High', 'Very high']

export function ScoreSlider({ label, value, onChange, hint }: Props) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-black/20 p-4">
      <div className="mb-3 flex items-center justify-between">
        <label className="text-sm font-semibold text-[var(--color-text)]">{label}</label>
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-[var(--color-text-secondary)]">
          {LABELS[value]}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="score-slider"
      />
      <div className="mt-2 flex justify-between text-[10px] font-medium text-[var(--color-text-tertiary)]">
        <span>1</span>
        <span>5</span>
      </div>
      {hint && <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-tertiary)]">{hint}</p>}
    </div>
  )
}
