import { useId, type ReactNode } from 'react'
import { Heading } from './Heading'

type CardBase = {
  /** `plain` uses the page colour, so a Card inside another Card stays visible. */
  tone?: 'surface' | 'plain'
  children: ReactNode
}

type StaticCard = CardBase & {
  /** A heading at the top of the card. It also names the card for screen readers. Usually text; can be e.g. an Input while renaming. */
  title?: ReactNode
  /** Heading level of the title (default 3). */
  titleLevel?: 2 | 3 | 4
  /** Buttons or links at the right end of the title row. */
  actions?: ReactNode
  /** Something before the title, e.g. a DragHandle. */
  leading?: ReactNode
  onClick?: undefined
}

/** A clickable card is one button, so it has no title row (a heading or buttons can't sit inside a button). */
type ClickableCard = CardBase & {
  onClick: () => void
  title?: undefined
  titleLevel?: undefined
  actions?: undefined
  leading?: undefined
}

/**
 * A bordered surface that groups content. Give it an `onClick` and the whole card is a button
 * (keyboard, focus and hover included), e.g. a task that opens a dialog.
 */
export function Card({ tone = 'surface', title, titleLevel = 3, actions, leading, onClick, children }: StaticCard | ClickableCard) {
  const titleId = useId()
  const className = `koi-card koi-card-${tone}`

  if (onClick) {
    return <button type="button" className={`${className} koi-card-clickable`} onClick={onClick}>{children}</button>
  }
  return (
    <section className={className} aria-labelledby={title ? titleId : undefined}>
      {title && (
        <div className="koi-card-title">
          {leading}
          <Heading level={titleLevel} id={titleId} actions={actions}>{title}</Heading>
        </div>
      )}
      {children}
    </section>
  )
}
