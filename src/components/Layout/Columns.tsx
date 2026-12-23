import type { CSSProperties, ReactNode } from 'react'

type ColumnsProps = {
  /** The narrowest a column gets, as any CSS length. Below that the row scrolls sideways instead. */
  min?: string
  children: ReactNode
}

/** Children side by side with equal widths. They share the space, and the row scrolls only when they would get too narrow. */
export function Columns({ min = '10rem', children }: ColumnsProps) {
  return <div className="koi-columns" style={{ '--koi-columns-min': min } as CSSProperties}>{children}</div>
}
