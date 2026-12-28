import { act, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { Bars } from './Bars'
import { CandleChart, joinCandles } from './CandleChart'
import { LineChart } from './LineChart'
import { niceScale, tickText } from './axis'
import { Level } from './Level'
import { Meter } from './Meter'
import { SortPicker } from './SortPicker'
import { Table, type Column, type Sort } from './Table'
import { StatTile, StatTiles } from './StatTile'
import { StatStrip } from './StatStrip'
import { Toned } from './Toned'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

const press = (element: Element, key: string) => act(() => { element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })) })

test('a line chart draws the dashed reference and shows both values in its tooltip', () => {
  const host = render(
    <LineChart
      label="Value"
      points={[{ x: 'Mon', y: 100 }, { x: 'Tue', y: 120 }]}
      reference={[{ x: 'Mon', y: 90 }, { x: 'Tue', y: 90 }]}
      names={{ line: 'Value', reference: 'Paid in', difference: 'Gain' }}
    />,
  )
  expect(host.querySelector('.koi-chart-reference')).not.toBeNull()
  expect(host.querySelector('.koi-chart-legend')?.textContent).toBe('ValuePaid in')
  press(host.querySelector('.koi-chart-plot')!, 'End')
  expect(host.querySelector('.koi-chart-tooltip')?.textContent).toBe('TueValue 120Paid in 90Gain 30')
  press(host.querySelector('.koi-chart-plot')!, 'ArrowLeft')
  expect(host.querySelector('.koi-chart-tooltip')?.textContent).toBe('MonValue 100Paid in 90Gain 10')
})

test('the value scale widens to round steps', () => {
  expect(niceScale(130, 5970).ticks).toEqual([0, 2000, 4000, 6000])
  expect(niceScale(61.2, 66.9).ticks).toEqual([60, 62, 64, 66, 68])
  expect(niceScale(0.12, 0.31).ticks).toEqual([0.1, 0.15, 0.2, 0.25, 0.3, 0.35])
  expect(niceScale(5, 5).ticks).toEqual([0, 2.5, 5, 7.5, 10])
  expect(tickText(7.5, [0, 2.5, 5, 7.5, 10])).toBe((7.5).toLocaleString(undefined, { minimumFractionDigits: 1 }))
})

test('a line chart labels its axis, and fromZero starts it at 0', () => {
  const points = [{ x: 'Mon', y: 5000 }, { x: 'Tue', y: 6000 }]
  const labels = (host: HTMLElement) => [...host.querySelectorAll('.koi-chart-axis > span')].map((span) => span.textContent)
  const tight = render(<LineChart label="Value" points={points} tickFormat={String} />)
  expect(labels(tight)).toEqual(['5000', '5250', '5500', '5750', '6000'])
  expect(tight.querySelectorAll('.koi-chart-grid')).toHaveLength(5)
  const fromZero = render(<LineChart label="Value" points={points} tickFormat={String} fromZero />)
  expect(labels(fromZero)).toEqual(['0', '2000', '4000', '6000'])
})

test('bars are as long as their share, never past the track', () => {
  const host = render(<Bars label="By sector" items={[{ label: 'Banks', share: 0.25, text: '25%' }, { label: 'Odd', share: 1.4, text: '140%' }]} />)
  const fills = [...host.querySelectorAll<HTMLElement>('.koi-bars-fill')].map((fill) => fill.style.width)
  expect(fills).toEqual(['25%', '100%'])
  expect(host.querySelector('.koi-bars')?.textContent).toBe('Banks25%Odd140%')
})

test('a stat strip names itself and colours each value by its tone', () => {
  const host = render(<StatStrip label="Return" items={[{ label: '3M', value: '+5%', tone: 'gain' }, { label: '5Y', value: '–' }]} />)
  expect(host.querySelector('.koi-strip')?.getAttribute('aria-label')).toBe('Return')
  expect([...host.querySelectorAll('.koi-strip > div')].map((item) => [item.className, item.textContent])).toEqual([['koi-strip-gain', '3M+5%'], ['', '5Y–']])
})

test('a wide stat tile is marked so it can take the row on narrow screens', () => {
  const host = render(<StatTiles><StatTile label="Total" value="1" wide /><StatTile label="Cash" value="2" /></StatTiles>)
  const tiles = host.querySelectorAll('.koi-tile')
  expect(tiles[0].classList.contains('koi-tile-wide')).toBe(true)
  expect(tiles[1].classList.contains('koi-tile-wide')).toBe(false)
})

test('Toned colours its text and Meter draws its share, kept between 0 and 1', () => {
  const host = render(<><Toned tone="loss">-5</Toned><Meter share={0.25} text="25%" /><Meter share={3} text="300%" /></>)
  expect(host.querySelector('.koi-toned-loss')?.textContent).toBe('-5')
  const fills = host.querySelectorAll<HTMLElement>('.koi-meter .koi-bars-fill')
  expect(fills[0].style.width).toBe('25%')
  expect(fills[1].style.width).toBe('100%')
  expect(host.querySelector('.koi-meter')?.textContent).toContain('25%')
})

test('Level fills its bars up to the level and names itself', () => {
  const host = render(<Level level={2} tone="warning" label="medium risk" />)
  const level = host.querySelector('.koi-level')!
  expect(level.getAttribute('aria-label')).toBe('medium risk')
  expect(level.querySelectorAll('span')).toHaveLength(3)
  expect(level.querySelectorAll('.koi-level-on')).toHaveLength(2)
})

test('a Table with a narrow layout also draws its rows as a List, in the same order', () => {
  const rows = [{ name: 'Koi', count: 3 }, { name: 'Carp', count: 1 }]
  const host = render(
    <Table
      columns={[{ key: 'name', label: 'Name' }, { key: 'count', label: 'Count', numeric: true }]}
      rows={rows}
      rowKey={(row) => row.name}
      narrow={(row) => ({ title: row.name, value: row.count, subtitle: 'fish', noteDetail: row.name === 'Koi' ? 'pond A' : undefined })}
    />,
  )
  const items = [...host.querySelectorAll('.koi-list li')].map((li) => li.querySelector('.koi-list-title')?.textContent)
  expect(items).toEqual(['Koi', 'Carp'])
  expect(host.querySelector('.koi-table-responsive table')).not.toBeNull()
  expect(host.querySelectorAll('.koi-list-note-detail')).toHaveLength(1) // only the row that has a third line
})

test('a Table can draw its phone list as cards', () => {
  const host = render(<Table columns={[{ key: 'name', label: 'Name' }]} rows={[{ name: 'Koi' }]} rowKey={(row) => row.name} narrow={(row) => ({ title: row.name })} narrowCards />)
  expect(host.querySelector('.koi-list')?.classList.contains('koi-list-cards')).toBe(true)
})

test('a SortPicker shares its sort with the Table it belongs to', () => {
  const rows = [{ name: 'Koi', count: 3 }, { name: 'Carp', count: 1 }, { name: 'Tench', count: 2 }]
  const columns: Column<(typeof rows)[number]>[] = [{ key: 'name', label: 'Name' }, { key: 'count', label: 'Count', numeric: true }]
  function Sorted() {
    const [sort, setSort] = useState<Sort>()
    return (
      <>
        <SortPicker columns={columns} sort={sort} onChange={setSort} label="Sort" />
        <Table columns={columns} rows={rows} rowKey={(row) => row.name} narrow={(row) => ({ title: row.name })} sort={sort} onSortChange={setSort} />
      </>
    )
  }
  const host = render(<Sorted />)
  const names = () => [...host.querySelectorAll('.koi-list-title')].map((title) => title.textContent)
  const select = host.querySelector<HTMLSelectElement>('.koi-sort-picker select')!
  act(() => {
    select.value = 'count'
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })
  expect(names()).toEqual(['Carp', 'Tench', 'Koi'])
  act(() => host.querySelector<HTMLButtonElement>('.koi-sort-picker button')!.click())
  expect(names()).toEqual(['Koi', 'Tench', 'Carp'])
  expect(host.querySelector('th[aria-sort="descending"]')?.textContent).toContain('Count') // the table shows the same sort
})

const day = (date: string, open: number, close: number) => ({ date, open, close, high: Math.max(open, close) + 1, low: Math.min(open, close) - 1 })

test('a candle chart colours each day by its direction and shows its prices on the arrow keys', () => {
  const host = render(<CandleChart label="Price" candles={[day('2026-10-05', 10, 12), day('2026-10-06', 12, 11)]} reference={{ value: 9, name: 'Avg cost' }} />)
  expect([...host.querySelectorAll('g')].map((candle) => candle.getAttribute('class'))).toEqual(['koi-candle-up', 'koi-candle-down'])
  expect(host.querySelector('.koi-chart-reference')).not.toBeNull()
  expect(host.querySelector('.koi-chart-legend')?.textContent).toBe('Avg cost 9')
  expect(host.querySelector('.koi-chart-fill')).toBeNull() // only with fill
  press(host.querySelector('.koi-chart-plot')!, 'End')
  expect(host.querySelector('.koi-chart-tooltip')?.textContent).toBe('2026-10-06Open 12High 13Low 10Close 11')
})

test('candles that would not fit join into weeks: first open, last close, highest high, lowest low', () => {
  const days = [day('2026-10-05', 10, 12), day('2026-10-09', 12, 15), day('2026-10-12', 15, 14)]
  expect(joinCandles(days, 3)).toBe(days)
  expect(joinCandles(days, 2)).toEqual([
    { date: '2026-10-05 – 2026-10-09', open: 10, close: 15, high: 16, low: 9 },
    { date: '2026-10-12', open: 15, close: 14, high: 16, low: 13 },
  ])
  expect(joinCandles(days, 1)).toEqual([{ date: '2026-10-05 – 2026-10-12', open: 10, close: 14, high: 16, low: 9 }])
})
