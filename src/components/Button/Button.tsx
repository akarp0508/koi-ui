import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & {
  /** default: outlined; primary: filled accent; danger: filled red/orange; link: underlined text; icon: borderless, for icon-only buttons (give it an aria-label). */
  variant?: 'default' | 'primary' | 'danger' | 'link' | 'icon'
  size?: 'default' | 'small'
}

/** A button. Without props it looks the same as a plain <button>; the props only pick a variant and size. */
export function Button({ variant = 'default', size = 'default', className, type = 'button', ...props }: ButtonProps) {
  const classes = ['koi-button', `koi-button-${variant}`, size === 'small' && 'koi-button-small', className]
  return <button {...props} type={type} className={classes.filter(Boolean).join(' ')} />
}
