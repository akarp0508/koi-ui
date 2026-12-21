import { Example, Page } from '../Page'

const COLOURS = [
  'bg', 'surface', 'border', 'text', 'muted', 'accent', 'on-accent', 'brand', 'brand-outline',
  'danger', 'on-danger', 'warning', 'gain', 'loss',
]
const SPACES = [1, 2, 3, 4, 5, 6]
const RADII = ['s', 'm', 'pill']
const FONTS = ['xs', 's', 'm', 'l', 'xl']

export function Tokens() {
  return (
    <Page title="Tokens" intro="Colours, spacing, radius and type sizes. Components and apps use these variables, never raw values.">
      <Example title="Colours" code="color: var(--accent);">
        <div className="swatches">
          {COLOURS.map((name) => (
            <div className="swatch" key={name}>
              <div style={{ background: `var(--${name})` }} />
              <p><code>--{name}</code></p>
            </div>
          ))}
        </div>
      </Example>

      <Example title="Spacing" code="padding: var(--space-3);">
        <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
          {SPACES.map((n) => (
            <div className="row" key={n}>
              <code style={{ width: '6rem' }}>--space-{n}</code>
              <div className="spacing-bar" style={{ width: `var(--space-${n})` }} />
            </div>
          ))}
        </div>
      </Example>

      <Example title="Radius" code="border-radius: var(--radius-m);">
        <div className="row">
          {RADII.map((r) => (
            <div
              key={r}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                border: 'var(--border-width) solid var(--border)',
                background: 'var(--surface)',
                borderRadius: `var(--radius-${r})`,
              }}
            >
              --radius-{r}
            </div>
          ))}
        </div>
      </Example>

      <Example title="Type sizes" code="font-size: var(--font-s);">
        {FONTS.map((f) => (
          <div key={f} style={{ fontSize: `var(--font-${f})` }}>
            --font-{f}: The quick koi jumps over the lazy pond
          </div>
        ))}
      </Example>
    </Page>
  )
}
