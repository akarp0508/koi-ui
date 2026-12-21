import type { ReactNode } from 'react'
import { Chip } from './Chip'

type StatTileProps = {
  label: string
  /** The big number (or text). */
  value: ReactNode
  /** Small line under the value, e.g. "+3.2% this month". */
  change?: string
  /** gain/loss: the change line becomes a lime or orange chip, and the number takes the gain/loss colour (lime/orange in dark, plain ink in light). */
  tone?: 'gain' | 'loss'
}

/** A big number with a label and an optional change line. */
export function StatTile({ label, value, change, tone }: StatTileProps) {
  return (
    <div className={['koi-tile', tone && `koi-tile-${tone}`].filter(Boolean).join(' ')}>
      <span className="koi-tile-label">{label}</span>
      <strong className="koi-tile-value">{value}</strong>
      {change && (
        <small className="koi-tile-change">
          <Chip tone={tone}>{change}</Chip>
        </small>
      )}
    </div>
  )
}

/** A responsive grid of StatTiles. */
export function StatTiles({ children }: { children: ReactNode }) {
  return <div className="koi-tiles">{children}</div>
}
