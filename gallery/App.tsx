import { useEffect, useState } from 'react'
import { AppShell, NavGroup, NavItem, ThemePicker, useTheme } from '../src'
import { BaseElements } from './pages/BaseElements'
import { ChatPage } from './pages/ChatPage'
import { ButtonPage } from './pages/ButtonPage'
import { DataPage } from './pages/DataPage'
import { DragDropPage } from './pages/DragDropPage'
import { FormPage } from './pages/FormPage'
import { LayoutPage } from './pages/LayoutPage'
import { LogoPage } from './pages/LogoPage'
import { MenuPage } from './pages/MenuPage'
import { TabsPage } from './pages/TabsPage'
import { ResizablePage } from './pages/ResizablePage'
import { ModalPage } from './pages/ModalPage'
import { ShellDemo } from './pages/ShellDemo'
import { ShellPage } from './pages/ShellPage'
import { ThemePickerPage } from './pages/ThemePickerPage'
import { Tokens } from './pages/Tokens'

export type ThemeState = ReturnType<typeof useTheme>

/** The gallery's pages, in menu order. Add a component here to get a menu entry. */
const GROUPS = [
  { title: 'Foundations', pages: [['tokens', 'Tokens'], ['base', 'Base elements']] },
  { title: 'Components', pages: [['button', 'Button'], ['chat', 'Drawer and Chat'], ['form', 'Form pieces'], ['data', 'Data display'], ['resizable', 'Resizable row'], ['drag', 'Drag and drop'], ['layout', 'Layout'], ['logo', 'Logo and Brand'], ['menu', 'Menu'], ['modal', 'Modal'], ['tabs', 'Tabs'], ['theme-picker', 'Theme picker'], ['shell', 'App shell']] },
]

/** The URL hash picks the page: #/tokens, #/modal, ... (#/demo is the example app inside the shell page). */
function currentRoute() {
  return location.hash.replace(/^#\//, '') || 'tokens'
}

export function App() {
  const themeState = useTheme()
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    const update = () => setRoute(currentRoute())
    addEventListener('hashchange', update)
    return () => removeEventListener('hashchange', update)
  }, [])

  if (route === 'demo') return <ShellDemo themeState={themeState} />
  if (route === 'demo-drawer') return <ShellDemo themeState={themeState} phoneNav="drawer" />

  return (
    // The gallery is built with koi-ui's own shell
    <AppShell
      name="koi-ui"
      nav={GROUPS.map((group) => (
        <NavGroup key={group.title} title={group.title}>
          {group.pages.map(([id, label]) => (
            <NavItem key={id} href={`#/${id}`} active={route === id}>{label}</NavItem>
          ))}
        </NavGroup>
      ))}
      settings={<ThemePicker theme={themeState.theme} themes={themeState.themes} onChange={themeState.setTheme} />}
    >
      {route === 'tokens' && <Tokens />}
      {route === 'base' && <BaseElements />}
      {route === 'button' && <ButtonPage />}
      {route === 'chat' && <ChatPage />}
      {route === 'form' && <FormPage />}
      {route === 'data' && <DataPage />}
      {route === 'drag' && <DragDropPage />}
      {route === 'layout' && <LayoutPage />}
      {route === 'logo' && <LogoPage />}
      {route === 'menu' && <MenuPage />}
      {route === 'tabs' && <TabsPage />}
      {route === 'resizable' && <ResizablePage />}
      {route === 'modal' && <ModalPage />}
      {route === 'theme-picker' && <ThemePickerPage themeState={themeState} />}
      {route === 'shell' && <ShellPage theme={themeState.theme} />}
    </AppShell>
  )
}
