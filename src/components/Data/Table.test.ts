import { expect, test } from 'vitest'
import { nextSort, sortRows } from './Table'

const rows = [
  { name: 'item 10', count: 3 },
  { name: 'item 2', count: 12 },
  { name: 'Carp', count: 7 },
]

test('a header cycles ascending, descending, unsorted', () => {
  const asc = nextSort(undefined, 'name')
  const desc = nextSort(asc, 'name')
  expect(asc).toEqual({ key: 'name', direction: 'asc' })
  expect(desc).toEqual({ key: 'name', direction: 'desc' })
  expect(nextSort(desc, 'name')).toBeUndefined()
})

test('clicking another header starts ascending there', () => {
  expect(nextSort({ key: 'name', direction: 'desc' }, 'count')).toEqual({ key: 'count', direction: 'asc' })
})

test('numbers sort by value, not as text', () => {
  const sorted = sortRows(rows, { key: 'count', direction: 'asc' })
  expect(sorted.map((row) => row.count)).toEqual([3, 7, 12])
})

test('text sorts with numbers inside it in natural order', () => {
  const sorted = sortRows(rows, { key: 'name', direction: 'asc' })
  expect(sorted.map((row) => row.name)).toEqual(['Carp', 'item 2', 'item 10'])
})

test('unsorted keeps the original order and sorting does not change the input', () => {
  expect(sortRows(rows, undefined)).toBe(rows)
  sortRows(rows, { key: 'count', direction: 'desc' })
  expect(rows[0].name).toBe('item 10')
})
