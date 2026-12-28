import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { niceScale } from './axis'
import { ChartAxis, ChartGrid } from './ChartAxis'

/** One day of trading. `date` is YYYY-MM-DD; joined candles show their first and last day. */
export type Candle = { date: string; open: number; high: number; low: number; close: number }

type CandleChartProps = {
  candles: Candle[]
  /** What the chart shows, for screen readers. */
  label: string
  /** Formats the prices shown in the tooltip and the legend. */
  format?: (y: number) => string
  /** A dashed horizontal line on the same scale, e.g. the average cost. */
  reference?: { value: number; name: string }
  /** The tooltip's words, for apps in another language. */
  names?: { open: string; high: string; low: string; close: string }
  /** Fill the height of the parent (e.g. a ResizableRow) instead of the default 10rem. */
  fill?: boolean
  /** Formats the axis values. Defaults to the reader's locale with no needless decimals ("2 000"). */
  tickFormat?: (y: number) => string
}

const WIDTH = 100
const HEIGHT = 40
const MIN_PIXELS_PER_CANDLE = 5 // narrower than this and the candles blur into a line

/** Monday of the date's week, so the trading days of one week share a key. */
const weekOf = (date: string) => {
  const day = new Date(`${date}T00:00:00Z`)
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7))
  return day.toISOString().slice(0, 10)
}
const monthOf = (date: string) => date.slice(0, 7)

function joinBy(candles: Candle[], keyOf: (date: string) => string): Candle[] {
  const groups = new Map<string, Candle[]>()
  for (const candle of candles) groups.set(keyOf(candle.date), [...(groups.get(keyOf(candle.date)) ?? []), candle])
  return [...groups.values()].map((group) => ({
    date: group[0].date === group[group.length - 1].date ? group[0].date : `${group[0].date} – ${group[group.length - 1].date}`,
    open: group[0].open,
    close: group[group.length - 1].close,
    high: Math.max(...group.map((candle) => candle.high)),
    low: Math.min(...group.map((candle) => candle.low)),
  }))
}

/** Days as they are while they fit in `max`; otherwise joined into weeks, then months. */
export function joinCandles(candles: Candle[], max: number): Candle[] {
  if (candles.length <= max) return candles
  const weeks = joinBy(candles, weekOf)
  return weeks.length <= max ? weeks : joinBy(candles, monthOf)
}

/** The plot's width in pixels, followed as it resizes; 0 before it is laid out (and in tests). */
function useWidth(element: React.RefObject<HTMLDivElement | null>) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    if (!element.current || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(element.current)
    return () => observer.disconnect()
  }, [element])
  return width
}

/**
 * A price chart with one candle per day: the body from open to close, green when it closed higher
 * and red when lower, and a thin wick for the day's high and low. Round values on the left with
 * faint grid lines show the scale. Pointing at a candle (or the
 * arrow keys once it has focus) shows that day's prices.
 */
export function CandleChart({ candles, label, format = (y) => String(y), reference, names = { open: 'Open', high: 'High', low: 'Low', close: 'Close' }, fill, tickFormat }: CandleChartProps) {
  const [active, setActive] = useState<number | null>(null)
  const plot = useRef<HTMLDivElement>(null)
  const width = useWidth(plot)
  const shown = width > 0 ? joinCandles(candles, Math.floor(width / MIN_PIXELS_PER_CANDLE)) : candles
  if (shown.length < 2) return <div className="koi-chart koi-chart-empty">Not enough data</div>

  const values = [...shown.flatMap((candle) => [candle.high, candle.low]), ...(reference ? [reference.value] : [])]
  const scale = niceScale(Math.min(...values), Math.max(...values))
  const slot = WIDTH / shown.length
  const yOf = (y: number) => HEIGHT - ((y - scale.low) / (scale.high - scale.low)) * HEIGHT
  const middleOf = (index: number) => (index + 0.5) * slot

  const pointAt = (event: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect()
    if (!box || box.width === 0) return
    const ratio = Math.min(0.999, Math.max(0, (event.clientX - box.left) / box.width))
    setActive(Math.floor(ratio * shown.length))
  }
  const step = (event: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, Home: -shown.length, End: shown.length }
    if (!(event.key in moves)) return
    event.preventDefault()
    setActive((current) => Math.min(shown.length - 1, Math.max(0, (current ?? shown.length - 1) + moves[event.key])))
  }

  const day = active === null ? null : shown[Math.min(active, shown.length - 1)]
  return (
    <figure className={fill ? 'koi-chart koi-chart-fill' : 'koi-chart'}>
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
          {reference && <line className="koi-chart-reference" x1={0} x2={WIDTH} y1={yOf(reference.value)} y2={yOf(reference.value)} vectorEffect="non-scaling-stroke" />}
          {shown.map((candle, index) => {
            const top = yOf(Math.max(candle.open, candle.close))
            // A day that closed where it opened still gets a thin body, so it doesn't vanish.
            const height = Math.max(HEIGHT * 0.004, yOf(Math.min(candle.open, candle.close)) - top)
            return (
              <g key={candle.date} className={candle.close >= candle.open ? 'koi-candle-up' : 'koi-candle-down'}>
                <line className="koi-candle-wick" x1={middleOf(index)} x2={middleOf(index)} y1={yOf(candle.high)} y2={yOf(candle.low)} vectorEffect="non-scaling-stroke" />
                <rect className="koi-candle-body" x={index * slot + slot * 0.2} width={slot * 0.6} y={top} height={height} />
              </g>
            )
          })}
          {active !== null && <line className="koi-chart-guide" x1={middleOf(active)} x2={middleOf(active)} y1={0} y2={HEIGHT} vectorEffect="non-scaling-stroke" />}
        </svg>
        {day && active !== null && (
          // Kept inside the plot: it sits to the left of the guide in the right half.
          <div className="koi-chart-tooltip" role="status" style={active > shown.length / 2 ? { right: `${100 - middleOf(active)}%` } : { left: `${middleOf(active)}%` }}>
            <strong>{day.date}</strong>
            <span>{names.open} {format(day.open)}</span>
            <span>{names.high} {format(day.high)}</span>
            <span>{names.low} {format(day.low)}</span>
            <span>{names.close} {format(day.close)}</span>
          </div>
        )}
      </div>
      <figcaption className="koi-chart-range">
        <span>{shown[0].date.slice(0, 10)}</span>
        <span>{shown[shown.length - 1].date.slice(-10)}</span>
      </figcaption>
      {reference && (
        <div className="koi-chart-legend">
          <span className="koi-chart-legend-reference">{reference.name} {format(reference.value)}</span>
        </div>
      )}
    </figure>
  )
}
