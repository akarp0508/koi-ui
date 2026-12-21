import { useState } from 'react'
import { Example, Page } from '../Page'

const SIZES = { Desktop: '100%', Phone: '390px', 'Phone with drawer': '390px' }

/** The shell is full-page, so it runs in an iframe: the phone size really triggers the phone layout. */
export function ShellPage({ theme }: { theme: string }) {
  const [size, setSize] = useState<keyof typeof SIZES>('Desktop')

  return (
    <Page title="App shell" intro="Sidebar with brand, grouped navigation (NavGroup, NavItem with optional icons) and a settings popup. On a phone: top bar plus bottom navigation.">
      <Example
        title="Live demo"
        code={`<AppShell name="My app" nav={<NavGroup title="Boards"><NavItem href="/" active>Home</NavItem></NavGroup>}
          settings={<ThemePicker ... />}>
  ...page content...
</AppShell>`}
      >
        <div className="row" style={{ marginBottom: 'var(--space-3)' }}>
          {(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((name) => (
            <button key={name} aria-pressed={size === name} onClick={() => setSize(name)}>{name}</button>
          ))}
        </div>
        {/* Keyed by theme so the demo reloads and picks up the new theme */}
        <iframe key={theme} title="App shell demo" className="shell-frame" src={size === 'Phone with drawer' ? '#/demo-drawer' : '#/demo'} style={{ width: SIZES[size] }} />
      </Example>
    </Page>
  )
}
