import { expect, test } from 'vitest'
import { canDrop, chooseDock, insertionIndex, moveItem } from './dragRules'

const drop = { type: 'task', fromDock: 'a', toDock: 'b', count: 1 }

test('a dock that lists types refuses the others', () => {
  expect(canDrop({ accepts: ['task'] }, drop)).toBe(true)
  expect(canDrop({ accepts: ['note'] }, drop)).toBe(false)
  expect(canDrop({}, drop)).toBe(true)
})

test('a full dock refuses new items but allows reordering', () => {
  expect(canDrop({ max: 1 }, drop)).toBe(false)
  expect(canDrop({ max: 2 }, drop)).toBe(true)
  expect(canDrop({ max: 1 }, { ...drop, fromDock: 'b' })).toBe(true)
})

test('the insertion index counts the items above the pointer', () => {
  expect(insertionIndex([10, 30, 50], 5)).toBe(0)
  expect(insertionIndex([10, 30, 50], 35)).toBe(2)
  expect(insertionIndex([10, 30, 50], 99)).toBe(3)
  expect(insertionIndex([], 20)).toBe(0)
})

const lists = { a: ['1', '2', '3'], b: ['4'] }
const id = (item: string) => item

test('moving to another dock removes it from the first and inserts at the index', () => {
  const next = moveItem(lists, { id: '2', type: 't', fromDock: 'a', toDock: 'b', index: 0 }, id)
  expect(next).toEqual({ a: ['1', '3'], b: ['2', '4'] })
})

test('reordering inside a dock uses the index after the item is removed', () => {
  const next = moveItem(lists, { id: '1', type: 't', fromDock: 'a', toDock: 'a', index: 2 }, id)
  expect(next.a).toEqual(['2', '3', '1'])
})

test('moving does not change the input, and an unknown id changes nothing', () => {
  moveItem(lists, { id: '1', type: 't', fromDock: 'a', toDock: 'b', index: 0 }, id)
  expect(lists.a).toEqual(['1', '2', '3'])
  expect(moveItem(lists, { id: 'x', type: 't', fromDock: 'a', toDock: 'b', index: 0 }, id)).toBe(lists)
})

test('an index past the end appends', () => {
  const next = moveItem(lists, { id: '1', type: 't', fromDock: 'a', toDock: 'b', index: 99 }, id)
  expect(next.b).toEqual(['4', '1'])
})

test('the nearest dock that accepts the type takes the drop, the innermost on a tie', () => {
  const board = { id: 'board', distance: 0, area: 1000, accepts: ['column'] }
  const column = { id: 'column', distance: 0, area: 100, accepts: ['card'] }
  const otherColumn = { id: 'other', distance: 10, area: 100, accepts: ['card'] }
  expect(chooseDock([board, column], 'card')).toBe('column')
  expect(chooseDock([board, column, otherColumn], 'column')).toBe('board')
  // Equal distance: the smaller box wins
  expect(chooseDock([{ id: 'outer', distance: 0, area: 500 }, { id: 'inner', distance: 0, area: 50 }], 'any')).toBe('inner')
})

test('with no accepting dock the nearest one is chosen, so it can show that it refuses', () => {
  expect(chooseDock([{ id: 'a', distance: 5, area: 1, accepts: ['x'] }, { id: 'b', distance: 2, area: 1, accepts: ['y'] }], 'z')).toBe('b')
  expect(chooseDock([], 'z')).toBeUndefined()
})
