import { Chip, Level, Meter, StatTile, StatTiles, Table, Toned, type Column } from '../../src'
import { Example, Page } from '../Page'

type Pond = { name: string; status: string; count: number }

const PONDS: Pond[] = [
  { name: 'Carp', status: 'Active', count: 12 },
  { name: 'Goldfish', status: 'Closed', count: 3 },
  { name: 'Koi', status: 'Active', count: 7 },
  { name: 'Pond 10', status: 'Active', count: 30 },
  { name: 'Pond 2', status: 'Closed', count: 1 },
]

const COLUMNS: Column<Pond>[] = [
  { key: 'name', label: 'Name' },
  { key: 'status', label: 'Status' },
  { key: 'count', label: 'Count', numeric: true },
]

export function DataPage() {
  return (
    <Page title="Data display" intro="StatTile shows a big number (a wide one takes the whole row on a phone); Table lists rows and sorts when you click a header.">
      <Example
        title="StatTile"
        code={`<StatTiles>
  <StatTile label="Total value" value="12 480 €" change="+3.2% this month" tone="gain" wide />
</StatTiles>`}
      >
        <StatTiles>
          <StatTile label="Total value" value="12 480 €" change="+3.2% this month" tone="gain" wide />
          <StatTile label="Open tasks" value="7" />
          <StatTile label="Balance" value="-320 €" change="+5% vs last month" tone="loss" changeTone="gain" />
          <StatTile label="Overdue" value="3" change="-2 since Monday" tone="loss" />
        </StatTiles>
      </Example>

      <Example
        title="Table"
        code={`<Table columns={columns} rows={rows} rowKey={(row) => row.name} />`}
      >
        <Table columns={COLUMNS} rows={PONDS} rowKey={(row) => row.name} />
      </Example>

      <Example title="Chip" code={'<Chip tone="gain">Active</Chip>'}>
        <div className="row">
          <Chip tone="gain">+3.2%</Chip>
          <Chip tone="loss">-2%</Chip>
          <Chip tone="warning">stale</Chip>
          <Chip>Neutral</Chip>
        </div>
      </Example>

      <Example
        title="Table that turns into a list on a phone"
        code={`<Table columns={columns} rows={rows} rowKey={(row) => row.name}
  narrow={(row) => ({ title: row.name, subtitle: row.status, value: row.count, detail: 'fish' })} />`}
      >
        <p>Make the window narrower than 40rem to see the list.</p>
        <Table
          columns={COLUMNS}
          rows={PONDS}
          rowKey={(row) => row.name}
          narrow={(row) => ({
            title: <>{row.name} <Level level={row.status === 'Active' ? 1 : 3} tone={row.status === 'Active' ? 'gain' : 'loss'} label={row.status} /></>,
            subtitle: row.status,
            note: row.count > 10 ? 'busy' : undefined,
            noteDetail: row.count > 10 ? 'since spring' : undefined,
            value: row.count,
            detail: <Toned tone={row.status === 'Active' ? 'gain' : 'loss'}>fish</Toned>,
          })}
        />
      </Example>

      <Example title="Level" code={'<Level level={2} tone="warning" label="medium risk" />'}>
        <div className="row">
          <Level level={1} tone="gain" label="low risk" /> low
          <Level level={2} tone="warning" label="medium risk" /> medium
          <Level level={3} tone="loss" label="high risk" /> high
        </div>
      </Example>

      <Example title="Toned and Meter" code={'<Toned tone="gain">+1 441.10 PLN</Toned>\n<Meter share={0.055} text="5.5%" />'}>
        <div className="row">
          <Toned tone="gain">+1 441.10 PLN</Toned>
          <Toned tone="loss">-337.20 PLN</Toned>
          <Toned tone="warning">no price</Toned>
          <Meter share={0.055} text="5.5%" />
          <Meter share={0.147} text="14.7%" />
        </div>
      </Example>

      <Example title="Table with clickable rows and custom cells">
        <Table
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'status', label: 'Status', render: (row) => <Chip tone={row.status === 'Active' ? 'gain' : 'neutral'}>{row.status}</Chip> },
            { key: 'count', label: 'Count', numeric: true },
          ]}
          rows={PONDS}
          rowKey={(row) => row.name}
          onRowClick={(row) => alert(`Clicked ${row.name}`)}
        />
      </Example>
    </Page>
  )
}
