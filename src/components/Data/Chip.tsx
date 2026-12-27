import type { ReactNode } from 'react'

/** The colours a Chip can have when it is a label with no meaning of its own (e.g. "Bug", "Idea"). */
export const CHIP_COLORS = ['grey', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple'] as const
export type ChipColor = (typeof CHIP_COLORS)[number]

type ChipProps = {
  /** gain: lime, loss: orange, neutral: a quiet outline. */
  tone?: 'gain' | 'loss' | 'warning' | 'neutral'
  /** A label colour instead of a tone, e.g. `<Chip color="blue">UI</Chip>`. Wins over `tone`. */
  color?: ChipColor
  children: ReactNode
}

/**
 * A small rounded label, e.g. a status or a change like "+3.2%". The brand colour sits behind ink text, so it reads on every theme.
 * Labels the user names and colours take `color` (one of CHIP_COLORS); they look the same in every theme too.
 */
export function Chip({ tone = 'neutral', color, children }: ChipProps) {
  return <span className={`koi-chip ${color ? `koi-chip-color-${color}` : `koi-chip-${tone}`}`}>{children}</span>
}
