import { useEffect, useState, type ReactNode } from 'react'
import { Brand } from '../Logo/Brand'
import { Modal } from '../Modal/Modal'

type AppShellProps = {
  /** Shown next to the koi logo. */
  name: string
  /** NavItem elements. */
  nav: ReactNode
  /** Content of the settings popup. When missing, there is no settings button. */
  settings?: ReactNode
  settingsLabel?: string
  /** Buttons for the sidebar, above Settings and styled like it (e.g. one that opens a chat). Hidden on a phone. */
  sidebarActions?: ReactNode
  /** How navigation looks on a phone: 'bar' (default) is a bottom bar; 'drawer' is a menu button that slides the navigation in from the left. */
  phoneNav?: 'bar' | 'drawer'
  /** Text for the menu button of the drawer. */
  menuLabel?: string
  children: ReactNode
}

/**
 * The page frame: sidebar with brand, navigation and settings on a wide screen;
 * a top bar plus a bottom navigation bar on a phone.
 */
export function AppShell({ name, nav, settings, settingsLabel = 'Settings', sidebarActions, phoneNav = 'bar', menuLabel = 'Menu', children }: AppShellProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div className="koi-shell" data-phone-nav={phoneNav} data-menu-open={menuOpen ? '' : undefined}>
      {/* Before the sidebar, so the sidebar (and the drawer inside it) is stacked above the dimmed page */}
      <div className="koi-drawer-backdrop" onClick={() => setMenuOpen(false)} />
      <aside className="koi-sidebar">
        {phoneNav === 'drawer' && (
          <button
            className="koi-menu-button"
            aria-label={menuLabel}
            aria-expanded={menuOpen}
            aria-controls="koi-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        )}
        <Brand name={name} />
        {/* Choosing an item closes the drawer; on a wide screen or in bar mode this changes nothing */}
        <nav id="koi-nav" className="koi-nav" onClick={(event) => (event.target as HTMLElement).closest('a') && setMenuOpen(false)}>
          {nav}
        </nav>
        {sidebarActions && <div className="koi-sidebar-actions">{sidebarActions}</div>}
        {settings && (
          <button className="koi-settings-button" onClick={() => setSettingsOpen(true)}>
            <span aria-hidden="true">⚙</span> {settingsLabel}
          </button>
        )}
      </aside>
      <main className="koi-content">{children}</main>
      {settings && (
        <Modal open={settingsOpen} title={settingsLabel} onClose={() => setSettingsOpen(false)}>
          {settings}
        </Modal>
      )}
    </div>
  )
}
