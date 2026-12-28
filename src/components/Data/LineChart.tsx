import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { niceScale } from './axis'
import { ChartAxis, ChartGrid } from './ChartAxis'

export type ChartPoint = { /** Shown in the tooltip, e.g. a date. */ x: string; y: number }

type LineChartProps = {
  points: ChartPoint[]
  /** Colours the line: gain or loss. Without it the line is neutral. */
  tone?: 'gain' | 'loss'
  /** What the chart shows, for screen readers. */
  label: string
  /** Formats the values shown in the tooltip. */
  format?: (y: number) => string
  /** A second line, dashed and muted, on the same scale (e.g. what was paid in). One point per point of `points`. */
  reference?: ChartPoint[]
  /**
   * Names of the lines, for the legend and the tooltip. With `difference` the tooltip also shows
   * the line minus the reference under that name (e.g. "Gain").
   */
  names?: { line: string; reference?: string; difference?: string }
  /** Fill the height of the parent (e.g. a DashboardItem) instead of the default 10rem. */
  fill?: boolean
  /** Start the value axis at 0, so a small change doesn't look like a big swing (e.g. a portfolio's value). */
  fromZero?: boolean
  /** Formats the axis values. Defaults to the reader's locale with no needless decimals ("2 000"). */
  tickFormat?: (y: number) => string
}

const WIDTH = 100
const HEIGHT = 40

/**
 * A responsive line chart with a soft area under it, and an optional dashed reference line.
 * Round values on the left with faint grid lines show the scale. Pointing at it (or the arrow keys once it has focus) shows the values of that day in a tooltip.
 */
export function LineChart({ points, tone, label, format = (y) => String(y), reference, names, fill, fromZero, tickFormat }: LineChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const plot = useRef<HTMLDivElement>(null)
  if (points.length < 2) return <div className="koi-chart koi-chart-empty">Not enough data</div>

  const others = reference?.slice(0, points.length) ?? []
  const values = [...points, ...others].map((point) => point.y)
  const scale = niceScale(Math.min(...values, ...(fromZero ? [0] : [])), Math.max(...values, ...(fromZero ? [0] : [])))
  const xOf = (index: number) => (index / (points.length - 1)) * WIDTH
  const yOf = (y: number) => HEIGHT - ((y - scale.low) / (scale.high - scale.low)) * HEIGHT
  const lineOf = (series: ChartPoint[]) => series.map((point, index) => `${xOf(index).toFixed(2)},${yOf(point.y).toFixed(2)}`).join(' ')
  const line = lineOf(points)

  // The nearest point to the pointer, so the tooltip follows it along the line.
  const pointAt = (event: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect()
    if (!box || box.width === 0) return
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width))
    setActive(Math.round(ratio * (points.length - 1)))
  }
  const step = (event: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -points.length, End: points.length }
    if (!(event.key in moves)) return
    event.preventDefault()
    setActive((current) => Math.min(points.length - 1, Math.max(0, (current ?? points.length - 1) + moves[event.key])))
  }

  const shown = active === null ? null : { point: points[active], other: others[active] }
  const className = ['koi-chart', tone && `koi-chart-${tone}`, fill && 'koi-chart-fill'].filter(Boolean).join(' ')
  return (
    <figure className={className}>
      <ChartAxis scale={scale} format={tickFormat} />
      <div
        ref={plot}
        className="koi-chart-plot"
        tabIndex={0}
        aria-label={label}
        onPointerMove={pointAt}
        onPointerLeave={() => setActive(null)}
        onKeyDown={step}
        onBlur={() => setActive(null)}
      >
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" role="img" aria-label={label}>
          <ChartGrid scale={scale} yOf={yOf} width={WIDTH} />
          <polygon className="koi-chart-area" points={`0,${HEIGHT} ${line} ${WIDTH},${HEIGHT}`} />
          {others.length > 1 && <polyline className="koi-chart-reference" points={lineOf(others)} vectorEffect="non-scaling-stroke" />}
          <polyline className="koi-chart-line" points={line} vectorEffect="non-scaling-stroke" />
          {active !== null && <line className="koi-chart-guide" x1={xOf(active)} x2={xOf(active)} y1={0} y2={HEIGHT} vectorEffect="non-scaling-stroke" />}
        </svg>
        {shown && active !== null && (
          // Kept inside the plot: it sits to the left of the guide in the right half.
          <div className="koi-chart-tooltip" role="status" style={active > (points.length - 1) / 2 ? { right: `${100 - xOf(active)}%` } : { left: `${xOf(active)}%` }}>
            <strong>{shown.point.x}</strong>
            <span>{names?.line && `${names.line} `}{format(shown.point.y)}</span>
            {shown.other && <span>{names?.reference && `${names.reference} `}{format(shown.other.y)}</span>}
            {shown.other && names?.difference && <span>{names.difference} {format(shown.point.y - shown.other.y)}</span>}
          </div>
        )}
      </div>
      <figcaption className="koi-chart-range">
        <span>{points[0].x}</span>
        <span>{points[points.length - 1].x}</span>
      </figcaption>
      {names && others.length > 1 && (
        <div className="koi-chart-legend">
          <span className="koi-chart-legend-line">{names.line}</span>
          {names.reference && <span className="koi-chart-legend-reference">{names.reference}</span>}
        </div>
      )}
    </figure>
  )
}
