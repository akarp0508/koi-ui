import { useState } from 'react'
import { Bars, Card, LineChart, ResizableRow, Table } from '../../src'
import { Example, Page } from '../Page'

const days = Array.from({ length: 60 }, (_, index) => `2026-${String(Math.floor(index / 30) + 10).padStart(2, '0')}-${String((index % 30) + 1).padStart(2, '0')}`)
const value = days.map((x, index) => ({ x, y: 10000 + index * 40 + Math.sin(index / 4) * 300 }))
const paid = days.map((x, index) => ({ x, y: index < 30 ? 9500 : 11000 }))
const money = (y: number) => y.toLocaleString('en-GB', { maximumFractionDigits: 0 })
const rows = ['Carp', 'Koi', 'Goldfish', 'Tench', 'Orfe', 'Sturgeon'].map((name, index) => ({ name, count: index * 3 + 1 }))

export function ResizablePage() {
  const [split, setSplit] = useState<number>()
  const [top, setTop] = useState<number>()
  const [bottom, setBottom] = useState<number>()
  return (
    <Page title="Resizable row" intro="Drag the gap between the two blocks to move the split, or the gap under a row to change its height. Double-click a gap to reset it; with focus, the arrow keys move it.">
      <Example
        title="Chart with bars, and a table under it"
        code={`<ResizableRow label="Value and sectors" split={split} defaultSplit={0.66} onSplitChange={setSplit} height={height ?? 320} onHeightChange={setHeight}>
  <Card title="Value over time"><LineChart fill fromZero ... /></Card>
  <Card title="By sector"><Bars ... /></Card>
</ResizableRow>`}
      >
        <div>{/* No gap: the bar under each row is the space between rows. */}
          <ResizableRow label="Value and sectors" split={split} defaultSplit={0.66} onSplitChange={setSplit} height={top ?? 320} onHeightChange={setTop}>
            <Card title="Value over time">
              <LineChart fill fromZero label="Value over time" tone="gain" points={value} reference={paid} names={{ line: 'value', reference: 'paid in', difference: 'gain' }} format={money} />
            </Card>
            <Card title="By sector">
              <Bars label="By sector" items={[{ label: 'Banks', share: 0.42, text: '42%' }, { label: 'Media', share: 0.31, text: '31%' }, { label: 'Retail', share: 0.27, text: '27%' }]} />
            </Card>
          </ResizableRow>
          <ResizableRow label="Ponds" height={bottom} onHeightChange={setBottom}>
            <Card title="Ponds">
              <Table columns={[{ key: 'name', label: 'Name' }, { key: 'count', label: 'Count', numeric: true }]} rows={rows} rowKey={(row) => row.name} />
            </Card>
          </ResizableRow>
        </div>
      </Example>
    </Page>
  )
}
