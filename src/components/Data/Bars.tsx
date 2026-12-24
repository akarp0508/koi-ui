export type Bar = {
  label: string
  /** The bar's length, from 0 to 1 (e.g. a share of the total). */
  share: number
  /** Shown at the end of the row, e.g. "12.1%" or an amount. */
  text: string
}

/** Horizontal bars, one row per item: label, bar and text. For shares of a whole, like a portfolio by sector. */
export function Bars({ items, label }: { items: Bar[]; /** What the bars show, for screen readers. */ label: string }) {
  return (
    <ul className="koi-bars" aria-label={label}>
      {items.map((item) => (
        <li key={item.label}>
          <span className="koi-bars-label" title={item.label}>{item.label}</span>
          <span className="koi-bars-track" aria-hidden="true">
            <span className="koi-bars-fill" style={{ display: 'block', width: `${Math.min(1, Math.max(0, item.share)) * 100}%` }} />
          </span>
          <span className="koi-bars-text">{item.text}</span>
        </li>
      ))}
    </ul>
  )
}
