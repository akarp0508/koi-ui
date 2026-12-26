import type { ReactNode } from 'react'

/** Inline text in the gain, loss or warning colour, e.g. an amount in a table cell. */
export function Toned({ tone, children }: { tone: 'gain' | 'loss' | 'warning'; children: ReactNode }) {
  return <span className={`koi-toned-${tone}`}>{children}</span>
}
