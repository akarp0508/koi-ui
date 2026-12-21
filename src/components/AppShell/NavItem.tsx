import type { ComponentProps, ReactNode } from 'react'

type NavItemProps = ComponentProps<'a'> & {
  active?: boolean
  /** Optional icon shown before the label (any element, e.g. an inline SVG). Apps bring their own. */
  icon?: ReactNode
}

/** One navigation link. Plain <a>, so it works with any router: pass its href or wrap onClick. */
export function NavItem({ active, icon, className, children, ...props }: NavItemProps) {
  return (
    <a
      {...props}
      className={['koi-nav-item', className].filter(Boolean).join(' ')}
      aria-current={active ? 'page' : undefined}
    >
      {icon && <span className="koi-nav-icon" aria-hidden="true">{icon}</span>}
      <span className="koi-nav-label">{children}</span>
    </a>
  )
}
