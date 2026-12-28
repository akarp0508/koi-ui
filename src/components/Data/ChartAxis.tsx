import { tickText, type Scale } from './axis'

/** The value labels left of a chart's plot, one per tick, each at its grid line's height. */
export function ChartAxis({ scale, format }: { scale: Scale; format?: (value: number) => string }) {
  const span = scale.high - scale.low
  const texts = scale.ticks.map((tick) => (format ? format(tick) : tickText(tick, scale.ticks)))
  return (
    <div className="koi-chart-axis" aria-hidden="true">
      {scale.ticks.map((tick, index) => (
        <span key={tick} style={{ top: `${((scale.high - tick) / span) * 100}%` }}>{texts[index]}</span>
      ))}
      {/* The labels sit at set heights, out of the flow; this hidden copy gives the axis the widest one's width. */}
      <div className="koi-chart-axis-sizer">{texts.map((text) => <div key={text}>{text}</div>)}</div>
    </div>
  )
}

/** Faint horizontal lines inside a chart's SVG, one per tick. `yOf` maps a value to the SVG's y. */
export function ChartGrid({ scale, yOf, width }: { scale: Scale; yOf: (value: number) => number; width: number }) {
  return (
    <>
      {scale.ticks.map((tick) => (
        <line key={tick} className="koi-chart-grid" x1={0} x2={width} y1={yOf(tick)} y2={yOf(tick)} vectorEffect="non-scaling-stroke" />
      ))}
    </>
  )
}
