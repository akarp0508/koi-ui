import { useState } from 'react'
import { Bars, Card, Dashboard, LineChart, type DashboardSize } from '../../src'
import { Example, Page } from '../Page'

const days = Array.from({ length: 60 }, (_, index) => `2026-${String(Math.floor(index / 30) + 10).padStart(2, '0')}-${String((index % 30) + 1).padStart(2, '0')}`)
const value = days.map((x, index) => ({ x, y: 10000 + index * 40 + Math.sin(index / 4) * 300 }))
const paid = days.map((x, index) => ({ x, y: index < 30 ? 9500 : 11000 }))
const money = (y: number) => y.toLocaleString('en-GB', { maximumFractionDigits: 0 })

export function DashboardPage() {
  const [sizes, setSizes] = useState<Record<string, DashboardSize>>({})
  return (
    <Page title="Dashboard" intro="Blocks in a 12-column grid. Drag a block's bottom-right corner (it shows on hover) or focus it and use the arrow keys. The app keeps the sizes.">
      <Example
        title="Resizable blocks"
        code={`<Dashboard
  items={[{ id: "chart", label: "Value over time", size: { w: 8, h: 5 }, content: <Card title="Value over time"><LineChart fill ... /></Card> }, ...]}
  sizes={sizes}
  onResize={(id, size) => setSizes({ ...sizes, [id]: size })}
/>`}
      >
        <Dashboard
          sizes={sizes}
          onResize={(id, size) => setSizes((current) => ({ ...current, [id]: size }))}
          items={[
            {
              id: 'chart',
              label: 'Value over time',
              size: { w: 8, h: 5 },
              content: (
                <Card title="Value over time">
                  <LineChart fill label="Value over time" tone="gain" points={value} reference={paid} names={{ line: 'value', reference: 'paid in', difference: 'gain' }} format={money} />
                </Card>
              ),
            },
            {
              id: 'sector',
              label: 'By sector',
              size: { w: 4, h: 5 },
              content: (
                <Card title="By sector">
                  <Bars label="By sector" items={[{ label: 'Banks', share: 0.42, text: '42%' }, { label: 'Media', share: 0.31, text: '31%' }, { label: 'Retail', share: 0.27, text: '27%' }]} />
                </Card>
              ),
            },
          ]}
        />
      </Example>
    </Page>
  )
}
