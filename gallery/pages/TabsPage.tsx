import { Tabs } from '../../src'
import { Example, Page } from '../Page'

const many = ['Overview', 'Dividends', 'Reports', 'Notes', 'Prices', 'Transactions', 'Documents', 'History']

export function TabsPage() {
  return (
    <Page title="Tabs" intro="A row of tabs over the chosen tab's content. Arrow keys, Home and End move between tabs; a long row scrolls sideways.">
      <Example
        title="Settings"
        code={`<Tabs label="Settings" tabs={[
  { id: "app", label: "Koifolio", content: <AppSettings /> },
  { id: "general", label: "General", content: <General /> },
]} />`}
      >
        <Tabs
          label="Settings"
          tabs={[
            { id: 'app', label: 'Koifolio', content: <p>Base currency, cost FX rule, language.</p> },
            { id: 'general', label: 'General', content: <p>Theme, vault folder, this device.</p> },
            { id: 'ai', label: 'AI', content: <p>Agents, token, recent changes.</p> },
          ]}
        />
      </Example>

      <Example title="More tabs than fit (scrolls sideways)">
        <div style={{ maxWidth: '22rem' }}>
          <Tabs label="Company" tabs={many.map((name) => ({ id: name, label: name, content: <p>{name} of the company.</p> }))} />
        </div>
      </Example>
    </Page>
  )
}
