import { useState } from 'react'
import { AppShell, Chat, Drawer, NavGroup, NavItem, ThemePicker } from '../../src'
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

/** Puts the page named `id` at `index` among the others. */
function moveOne<T extends { name: string }>(list: T[], id: string, index: number) {
  const moved = list.find((entry) => entry.name === id)!
  const others = list.filter((entry) => entry !== moved)
  return [...others.slice(0, index), moved, ...others.slice(index)]
}

/** A small example app, shown inside the "App shell" page. */
export function ShellDemo({ themeState, phoneNav }: { themeState: ThemeState; phoneNav?: 'bar' | 'drawer' }) {
  const [page, setPage] = useState('Home')
  // The boards can be reordered: drag a grip, or Alt+Up / Alt+Down on a focused item
  const [pages, setPages] = useState(PAGES)
  const [chatOpen, setChatOpen] = useState(false)
  const item = ({ name, icon }: { name: string; icon: React.ReactNode }, sortable = false) => (
    <NavItem key={name} id={sortable ? name : undefined} href="#/demo" icon={icon} active={page === name} onClick={() => setPage(name)}>
      {name}
    </NavItem>
  )

  return (
    <AppShell
      name="Demo app"
      phoneNav={phoneNav}
      nav={
        <>
          <NavGroup title="Boards" onMove={(id, index) => setPages(moveOne(pages, id, index))}>{pages.map((page) => item(page, true))}</NavGroup>
          <NavGroup title="More">{MORE.map((page) => item(page))}</NavGroup>
        </>
      }
      sidebarActions={<button onClick={() => setChatOpen(true)}><span aria-hidden="true">✦</span> Chat</button>}
      settings={<ThemePicker theme={themeState.theme} themes={themeState.themes} onChange={themeState.setTheme} />}
    >
      <h1>{page}</h1>
      <p style={{ color: 'var(--muted)' }}>Open Settings to change the theme. The Chat button is a sidebar action (hidden on a phone).</p>
      <Drawer open={chatOpen} title="Chat" onClose={() => setChatOpen(false)}>
        <Chat messages={[{ id: '1', role: 'user', text: 'Hello' }, { id: '2', role: 'agent', text: 'Hi! This is only a demo.' }]} onSend={() => {}} />
      </Drawer>
    </AppShell>
  )
}
