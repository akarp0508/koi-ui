import type { ReactNode } from 'react'

type ChipProps = {
  /** gain: lime, loss: orange, neutral: a quiet outline. */
  tone?: 'gain' | 'loss' | 'warning' | 'neutral'
  children: ReactNode
}

/** A small rounded label, e.g. a status or a change like "+3.2%". The brand colour sits behind ink text, so it reads on every theme. */
export function Chip({ tone = 'neutral', children }: ChipProps) {
  return <span className={`koi-chip koi-chip-${tone}`}>{children}</span>
}
