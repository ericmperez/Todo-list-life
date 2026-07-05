interface Props {
  label: string
  value: number
  onChange: (value: number) => void
  hint?: string
}

const LABELS = ['', 'Very Low', 'Low', 'Medium', 'High', 'Very High']

export function ScoreSlider({ label, value, onChange, hint }: Props) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm font-medium text-[var(--color-text)]">{label}</label>
        <span className="text-xs text-[var(--color-text-muted)]">
          {value}/5 — {LABELS[value]}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-accent)]"
      />
      {hint && <p className="mt-1 text-xs text-[var(--color-text-muted)]">{hint}</p>}
    </div>
  )
}
