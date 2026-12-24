import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'

export type Tab = {
  /** Tells the tabs apart (for `value` and `onChange`). */
  id: string
  label: ReactNode
  /** Shown while this tab is chosen (only the chosen tab's content is drawn). */
  content: ReactNode
}

type TabsProps = {
  /** The accessible name of the row of tabs, e.g. "Settings". */
  label: string
  tabs: Tab[]
  /** The chosen tab's id, to control it from outside; without it the first tab starts chosen. */
  value?: string
  onChange?: (id: string) => void
}

/**
 * A row of tabs over the chosen tab's content. The chosen tab has an accent bar under it; the row scrolls
 * sideways when it is too long. Keyboard as usual for tabs: Tab reaches the chosen one, the arrow keys and
 * Home / End choose another.
 *   <Tabs label="Settings" tabs={[{ id: "app", label: "Koifolio", content: <AppSettings /> }, ...]} />
 */
export function Tabs({ label, tabs, value, onChange }: TabsProps) {
  const base = useId()
  const [own, setOwn] = useState(tabs[0]?.id)
  const chosen = tabs.find((tab) => tab.id === (value ?? own)) ?? tabs[0]
  if (!chosen) return null
  const tabId = (id: string) => `${base}-tab-${id}`
  const panelId = `${base}-panel`

  const choose = (id: string) => {
    if (value === undefined) setOwn(id)
    onChange?.(id)
  }
  // The arrow keys move the choice (and the focus) along the row, wrapping round at the ends.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const at = tabs.indexOf(chosen)
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const tab = tabs[(next + tabs.length) % tabs.length]
    choose(tab.id)
    document.getElementById(tabId(tab.id))?.focus()
  }

  return (
    <div className="koi-tabs">
      <div role="tablist" aria-label={label} className="koi-tabs-list" onKeyDown={onKeyDown}>
        {tabs.map((tab) => {
          const selected = tab === chosen
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              className="koi-tab"
              onClick={() => choose(tab.id)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div role="tabpanel" id={panelId} aria-labelledby={tabId(chosen.id)} className="koi-tabs-panel">
        {chosen.content}
      </div>
    </div>
  )
}
