import { useState, type ReactNode } from 'react'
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
  children: ReactNode
}

/**
 * The page frame: sidebar with brand, navigation and settings on a wide screen;
 * a top bar plus a bottom navigation bar on a phone.
 */
export function AppShell({ name, nav, settings, settingsLabel = 'Settings', children }: AppShellProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="koi-shell">
      <aside className="koi-sidebar">
        <Brand name={name} />
        <nav className="koi-nav">{nav}</nav>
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
