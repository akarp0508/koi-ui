import { useState } from 'react'
import { AppShell, NavGroup, NavItem, ThemePicker } from '../../src'
import type { ThemeState } from '../App'

// Simple demo icons; real apps bring their own
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)
const PAGES = [
  { name: 'Home', icon: icon('M3 11l9-8 9 8M5 10v10h14V10') },
  { name: 'Board', icon: icon('M4 4h5v16H4zM15 4h5v10h-5z') },
  { name: 'Notes', icon: icon('M6 3h12v18H6zM9 8h6M9 12h6M9 16h4') },
]
const MORE = [{ name: 'Archive', icon: icon('M3 7h18M5 7v13h14V7M9 11h6') }]

/** A small example app, shown inside the "App shell" page. */
export function ShellDemo({ themeState, phoneNav }: { themeState: ThemeState; phoneNav?: 'bar' | 'drawer' }) {
  const [page, setPage] = useState('Home')
  const item = ({ name, icon }: { name: string; icon: React.ReactNode }) => (
    <NavItem key={name} href="#/demo" icon={icon} active={page === name} onClick={() => setPage(name)}>
      {name}
    </NavItem>
  )

  return (
    <AppShell
      name="Demo app"
      phoneNav={phoneNav}
      nav={
        <>
          <NavGroup title="Boards">{PAGES.map(item)}</NavGroup>
          <NavGroup title="More">{MORE.map(item)}</NavGroup>
        </>
      }
      settings={<ThemePicker theme={themeState.theme} themes={themeState.themes} onChange={themeState.setTheme} />}
    >
      <h1>{page}</h1>
      <p style={{ color: 'var(--muted)' }}>Open Settings to change the theme.</p>
    </AppShell>
  )
}
