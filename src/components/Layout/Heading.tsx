import type { ReactNode } from 'react'

type HeadingProps = {
  /** What the heading means in the page outline (h1 to h4). */
  level: 1 | 2 | 3 | 4
  /** How it looks. Defaults from the level: 1 is a title, 2 a section, 3 and 4 small. */
  size?: 'title' | 'section' | 'small'
  /** Buttons or links shown at the right end of the heading's row. */
  actions?: ReactNode
  /** Set when something else needs to point at the heading, e.g. aria-labelledby. */
  id?: string
  children: ReactNode
}

const DEFAULT_SIZE = { 1: 'title', 2: 'section', 3: 'small', 4: 'small' } as const

/** A heading whose meaning (level) and look (size) are chosen separately, e.g. a small h2 for a panel title. */
export function Heading({ level, size = DEFAULT_SIZE[level], actions, id, children }: HeadingProps) {
  const Tag = `h${level}` as const
  const heading = <Tag id={id} className={`koi-heading koi-heading-${size}`}>{children}</Tag>
  if (!actions) return heading
  return (
    <div className="koi-heading-row">
      {heading}
      <div className="koi-heading-actions">{actions}</div>
    </div>
  )
}
