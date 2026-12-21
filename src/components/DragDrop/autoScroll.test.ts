import { expect, test } from 'vitest'
import { edgeStep } from './autoScroll'

test('nothing scrolls in the middle of the area', () => {
  expect(edgeStep(300, 0, 600)).toBe(0)
})

test('near the start edge it scrolls backwards, near the end edge forwards', () => {
  expect(edgeStep(10, 0, 600)).toBeLessThan(0)
  expect(edgeStep(590, 0, 600)).toBeGreaterThan(0)
})

test('it speeds up closer to the edge and is capped past it', () => {
  expect(Math.abs(edgeStep(5, 0, 600))).toBeGreaterThan(Math.abs(edgeStep(50, 0, 600)))
  expect(edgeStep(-500, 0, 600)).toBe(edgeStep(0, 0, 600))
})
