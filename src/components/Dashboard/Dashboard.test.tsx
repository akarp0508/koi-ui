import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { Bars } from '../Data/Bars'
import { LineChart } from '../Data/LineChart'
import { Dashboard } from './Dashboard'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function render(element: React.ReactNode) {
  const host = document.createElement('div')
  document.body.append(host)
  act(() => createRoot(host).render(element))
  return host
}

const press = (element: Element, key: string) => act(() => { element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true })) })

test('a block spans its size, and the arrow keys on its handle resize it within the limits', () => {
  const onResize = vi.fn()
  const host = render(
    <Dashboard
      items={[{ id: 'chart', label: 'Chart', size: { w: 8, h: 5 }, content: <p>chart</p> }]}
      sizes={{ chart: { w: 12, h: 5 } }}
      onResize={onResize}
    />,
  )
  const item = host.querySelector<HTMLElement>('.koi-dashboard-item')!
  expect(item.style.getPropertyValue('--koi-dashboard-w')).toBe('12') // the saved size wins over the default
  const handle = host.querySelector('.koi-dashboard-handle')!
  expect(handle.getAttribute('aria-label')).toContain('Resize Chart: 12 of 12 columns, 5 rows')

  press(handle, 'ArrowRight') // already full width: nothing changes
  expect(onResize).not.toHaveBeenCalled()
  press(handle, 'ArrowLeft')
  expect(onResize).toHaveBeenLastCalledWith('chart', { w: 11, h: 5 })
  press(handle, 'ArrowDown')
  expect(onResize).toHaveBeenLastCalledWith('chart', { w: 12, h: 6 })
})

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
