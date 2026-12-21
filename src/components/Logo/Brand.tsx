import { Logo } from './Logo'

/** The koi logo with the app's name next to it. Only the name changes between apps. */
export function Brand({ name }: { name: string }) {
  return (
    <span className="koi-brand">
      <Logo />
      <span>{name}</span>
    </span>
  )
}
