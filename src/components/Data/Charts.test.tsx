import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { Bars } from './Bars'
import { LineChart } from './LineChart'
import { Meter } from './Meter'
import { StatTile, StatTiles } from './StatTile'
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

test('bars are as long as their share, never past the track', () => {
  const host = render(<Bars label="By sector" items={[{ label: 'Banks', share: 0.25, text: '25%' }, { label: 'Odd', share: 1.4, text: '140%' }]} />)
  const fills = [...host.querySelectorAll<HTMLElement>('.koi-bars-fill')].map((fill) => fill.style.width)
  expect(fills).toEqual(['25%', '100%'])
  expect(host.querySelector('.koi-bars')?.textContent).toBe('Banks25%Odd140%')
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
