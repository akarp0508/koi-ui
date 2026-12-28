import type { ReactNode } from 'react'

export type StatStripItem = {
  label: string
  value: ReactNode
  /** Colours the value: gain or loss. */
  tone?: 'gain' | 'loss'
}

/**
 * A row of equal columns, each a small label above a value, e.g. a stock's return over several periods.
 * It stays one row on a phone, so keep it to a few short values (five fit).
 */
export function StatStrip({ items, label }: { items: StatStripItem[]; /** What the strip shows, for screen readers. */ label: string }) {
  return (
    <dl className="koi-strip" aria-label={label}>
      {items.map((item) => (
        <div key={item.label} className={item.tone ? `koi-strip-${item.tone}` : undefined}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
