import { Button } from '../../src'
import { Example, Page } from '../Page'

const VARIANTS = ['default', 'primary', 'danger', 'link', 'icon'] as const

export function ButtonPage() {
  return (
    <Page title="Button" intro="Five variants and two sizes. type defaults to 'button', so it never submits a form by accident.">
      <Example title="Variants" code={'<Button variant="primary">Save</Button>'}>
        <div className="row">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} aria-label={variant === 'icon' ? 'Close' : undefined}>
              {variant === 'icon' ? '✕' : variant}
            </Button>
          ))}
        </div>
      </Example>

      <Example title="Small" code={'<Button size="small">Small</Button>'}>
        <div className="row">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} size="small" aria-label={variant === 'icon' ? 'Close' : undefined}>
              {variant === 'icon' ? '✕' : variant}
            </Button>
          ))}
        </div>
      </Example>

      <Example title="Disabled" code="<Button disabled>Disabled</Button>">
        <div className="row">
          {VARIANTS.map((variant) => (
            <Button key={variant} variant={variant} disabled aria-label={variant === 'icon' ? 'Close' : undefined}>
              {variant === 'icon' ? '✕' : variant}
            </Button>
          ))}
        </div>
      </Example>

      <Example title="With an icon" code={'<Button variant="primary" icon="+">Add transaction</Button>'}>
        <p>On a phone only the icon shows; the label is still read out.</p>
        <div className="row">
          <Button variant="primary" icon="+">Add transaction</Button>
          <Button icon="↻">Refresh prices</Button>
        </div>
      </Example>
    </Page>
  )
}
