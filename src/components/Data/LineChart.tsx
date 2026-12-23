export type ChartPoint = { /** Shown in the tooltip, e.g. a date. */ x: string; y: number }

type LineChartProps = {
  points: ChartPoint[]
  /** Colours the line: gain or loss. Without it the line is neutral. */
  tone?: 'gain' | 'loss'
  /** What the chart shows, for screen readers. */
  label: string
  /** Formats the lowest and highest value shown at the side. */
  format?: (y: number) => string
}

const WIDTH = 100
const HEIGHT = 40

/** A responsive line chart with a soft area under it. Fills the width of its parent. */
export function LineChart({ points, tone, label, format = (y) => String(y) }: LineChartProps) {
  if (points.length < 2) return <div className="koi-chart koi-chart-empty">Not enough data</div>

  const values = points.map((point) => point.y)
  const low = Math.min(...values)
  const high = Math.max(...values)
  const span = high - low || 1
  const coordinates = points.map((point, index) => [
    (index / (points.length - 1)) * WIDTH,
    HEIGHT - ((point.y - low) / span) * HEIGHT,
  ])
  const line = coordinates.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')

  return (
    <figure className={['koi-chart', tone && `koi-chart-${tone}`].filter(Boolean).join(' ')}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" role="img" aria-label={label}>
        <polygon className="koi-chart-area" points={`0,${HEIGHT} ${line} ${WIDTH},${HEIGHT}`} />
        <polyline className="koi-chart-line" points={line} vectorEffect="non-scaling-stroke" />
        {points.map((point, index) => (
          <circle key={index} className="koi-chart-hit" cx={coordinates[index][0]} cy={coordinates[index][1]} r={1.2}>
            <title>{`${point.x}: ${format(point.y)}`}</title>
          </circle>
        ))}
      </svg>
      <figcaption className="koi-chart-range">
        <span>{points[0].x}</span>
        <span>{format(low)} – {format(high)}</span>
        <span>{points[points.length - 1].x}</span>
      </figcaption>
    </figure>
  )
}
