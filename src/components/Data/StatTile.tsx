import type { ReactNode } from 'react'
import { Chip } from './Chip'

type StatTileProps = {
  label: string
  /** The big number (or text). */
  value: ReactNode
  /** Small line under the value, e.g. "+3.2% this month". */
  change?: string
  /** Colours the number: gain or loss. */
  tone?: 'gain' | 'loss'
  /** Colours the chip around the change line. Defaults to the number's tone; set it separately to differ. */
  changeTone?: 'gain' | 'loss' | 'neutral'
  /** Takes the whole row when the tiles sit two (or one) per row, e.g. a total on a phone. Wider screens are unchanged. */
  wide?: boolean
}

/** A big number with a label and an optional change line. */
export function StatTile({ label, value, change, tone, changeTone = tone, wide }: StatTileProps) {
  return (
    <div className={['koi-tile', tone && `koi-tile-${tone}`, wide && 'koi-tile-wide'].filter(Boolean).join(' ')}>
      <span className="koi-tile-label">{label}</span>
      <strong className="koi-tile-value">{value}</strong>
      {change && (
        <small className="koi-tile-change">
          <Chip tone={changeTone}>{change}</Chip>
        </small>
      )}
    </div>
  )
}

/** A responsive grid of StatTiles. */
export function StatTiles({ children }: { children: ReactNode }) {
  return <div className="koi-tiles">{children}</div>
}
