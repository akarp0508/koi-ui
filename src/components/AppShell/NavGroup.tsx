import type { ReactNode } from 'react'

/** A titled group of NavItems, e.g. "Boards". On a phone the title is hidden and the items join the bottom bar. */
export function NavGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="koi-nav-group" role="group" aria-label={title}>
      <span className="koi-nav-title">{title}</span>
      {children}
    </div>
  )
}
