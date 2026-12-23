import type { CSSProperties, ReactNode } from 'react'

type StackProps = {
  /** The space between children, as a spacing token number (1 to 6, see --space-N). */
  gap?: 1 | 2 | 3 | 4 | 5 | 6
  /** Fill the height of the parent (e.g. the page content), so a child like Columns can grow to the bottom. */
  fill?: boolean
  children: ReactNode
}

/** Children one under the other with an even space between them, so the parts of a page don't touch. */
export function Stack({ gap = 4, fill, children }: StackProps) {
  return <div className={fill ? 'koi-stack koi-stack-fill' : 'koi-stack'} style={{ '--koi-stack-gap': `var(--space-${gap})` } as CSSProperties}>{children}</div>
}
