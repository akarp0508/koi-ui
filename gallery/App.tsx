import { useEffect, useState } from 'react'
import { AppShell, NavGroup, NavItem, ThemePicker, useTheme } from '../src'

const COLOURS = [
  'bg', 'surface', 'border', 'text', 'muted', 'accent', 'on-accent',
  'danger', 'on-danger', 'warning', 'gain', 'loss',
]
const SPACES = [1, 2, 3, 4, 5, 6]
const RADII = ['s', 'm', 'pill']
const FONTS = ['xs', 's', 'm', 'l', 'xl']

type ThemeState = ReturnType<typeof useTheme>

/** The gallery has two pages, picked by the URL hash: tokens (default) and the app shell demo. */
export function App() {
  const themeState = useTheme()
  const [hash, setHash] = useState(location.hash)

  useEffect(() => {
    const update = () => setHash(location.hash)
    addEventListener('hashchange', update)
    return () => removeEventListener('hashchange', update)
  }, [])

  if (hash === '#shell') return <ShellDemo themeState={themeState} />
  return <TokensPage themeState={themeState} />
}

// Simple demo icons; real apps bring their own
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)
const ICONS = {
  home: icon('M3 11l9-8 9 8M5 10v10h14V10'),
  board: icon('M4 4h5v16H4zM15 4h5v10h-5z'),
  notes: icon('M6 3h12v18H6zM9 8h6M9 12h6M9 16h4'),
  back: icon('M15 5l-7 7 7 7'),
}

function ShellDemo({ themeState }: { themeState: ThemeState }) {
  const [page, setPage] = useState('Home')

  return (
    <AppShell
      name="Demo app"
      nav={
        <>
          <NavGroup title="Boards">
            {[['Home', ICONS.home], ['Board', ICONS.board], ['Notes', ICONS.notes]].map(([name, icon]) => (
              <NavItem key={name as string} href="#shell" icon={icon} active={page === name} onClick={() => setPage(name as string)}>
                {name}
              </NavItem>
            ))}
          </NavGroup>
          <NavGroup title="Gallery">
            <NavItem href="#" icon={ICONS.back}>Back to gallery</NavItem>
          </NavGroup>
        </>
      }
      settings={
        <ThemePicker theme={themeState.theme} themes={themeState.themes} onChange={themeState.setTheme} />
      }
    >
      <h1>{page}</h1>
      <p style={{ color: 'var(--muted)' }}>
        Narrow the window below 640px to get the phone layout. Open Settings to change the theme.
      </p>
    </AppShell>
  )
}

function TokensPage({ themeState }: { themeState: ThemeState }) {
  const { theme, setTheme, themes } = themeState

  return (
    <>
      <header className="gallery-bar">
        <strong>koiui gallery</strong>
        <span className="row">
          <a href="#shell">App shell demo</a>
          <ThemePicker theme={theme} themes={themes} onChange={setTheme} />
        </span>
      </header>

      <main className="gallery">
        <h1>Tokens and base styles</h1>
        <p className="muted-text" style={{ color: 'var(--muted)' }}>
          Switch the theme at the top. Narrow the window to check a phone width.
        </p>

        <section>
          <h2>Colours</h2>
          <div className="swatches">
            {COLOURS.map((name) => (
              <div className="swatch" key={name}>
                <div style={{ background: `var(--${name})` }} />
                <p><code>--{name}</code></p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Spacing, radius, type</h2>
          <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
            {SPACES.map((n) => (
              <div className="row" key={n}>
                <code style={{ width: '6rem' }}>--space-{n}</code>
                <div className="spacing-bar" style={{ width: `var(--space-${n})` }} />
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 'var(--space-4)' }}>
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
          <div style={{ marginTop: 'var(--space-4)' }}>
            {FONTS.map((f) => (
              <div key={f} style={{ fontSize: `var(--font-${f})` }}>
                --font-{f}: The quick koi jumps over the lazy pond
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Headings and links</h2>
          <h1>Heading 1</h1>
          <h2>Heading 2</h2>
          <h3>Heading 3</h3>
          <p>
            Body text with a <a href="#top">link</a> and <code>inline code</code>.
          </p>
        </section>

        <section>
          <h2>Buttons</h2>
          <div className="row">
            <button>Default</button>
            <button disabled>Disabled</button>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'var(--font-s)' }}>
            Primary, danger, link and icon variants come with the Button component.
          </p>
        </section>

        <section>
          <h2>Form elements</h2>
          <div className="narrow" style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <input placeholder="Text input" />
            <input placeholder="Disabled input" disabled />
            <select>
              <option>Select option A</option>
              <option>Select option B</option>
            </select>
            <textarea rows={3} placeholder="Textarea" />
            <label>
              <input type="checkbox" defaultChecked /> Checkbox
            </label>
          </div>
        </section>

        <section>
          <h2>Table</h2>
          <table>
            <thead>
              <tr><th>Name</th><th>Status</th><th>Count</th></tr>
            </thead>
            <tbody>
              <tr><td>Carp</td><td>Active</td><td>12</td></tr>
              <tr><td>Koi</td><td>Active</td><td>7</td></tr>
              <tr><td>Goldfish</td><td>Closed</td><td>3</td></tr>
            </tbody>
          </table>
        </section>
      </main>
    </>
  )
}

