import type { OptimizationQuadrant } from '../types'
import { QUADRANT_ACCENT } from '../utils'

export function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="score-bar" style={{ color }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className={`score-bar-segment ${i <= value ? 'filled' : ''}`} />
      ))}
    </div>
  )
}

export function PriorityBadge({ score, quadrant }: { score: number; quadrant: OptimizationQuadrant }) {
  const color = QUADRANT_ACCENT[quadrant]
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums"
      style={{ backgroundColor: `${color}18`, color }}
    >
      {score.toFixed(score % 1 === 0 ? 0 : 1)}
    </span>
  )
}
