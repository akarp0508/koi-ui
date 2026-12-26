import type { ComponentProps, ReactNode } from 'react'

type ButtonProps = ComponentProps<'button'> & {
  /** default: outlined; primary: filled accent; danger: filled red/orange; link: underlined text; icon: borderless, for icon-only buttons (give it an aria-label). */
  variant?: 'default' | 'primary' | 'danger' | 'link' | 'icon'
  size?: 'default' | 'small'
  /** Shown before the label, e.g. "+". On a phone (under 40rem) only the icon shows; the label stays for screen readers. */
  icon?: ReactNode
}

/** A button. Without props it looks the same as a plain <button>; the props only pick a variant and size. */
export function Button({ variant = 'default', size = 'default', className, type = 'button', icon, children, ...props }: ButtonProps) {
  const classes = ['koi-button', `koi-button-${variant}`, size === 'small' && 'koi-button-small', icon !== undefined && 'koi-button-with-icon', className]
  return (
    <button {...props} type={type} className={classes.filter(Boolean).join(' ')}>
      {icon === undefined ? children : (
        <>
          <span className="koi-button-glyph" aria-hidden="true">{icon}</span>
          <span className="koi-button-label">{children}</span>
        </>
      )}
    </button>
  )
}
