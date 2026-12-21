import { expect, test } from 'vitest'
import { clampIndex, defaultAnnounce, neighbourDock } from './keyboardDrag'

const docks = ['todo', 'doing', 'done']

test('the neighbour is the next dock in page order', () => {
  const all = () => true
  expect(neighbourDock(docks, 'todo', 1, all)).toBe('doing')
  expect(neighbourDock(docks, 'done', -1, all)).toBe('doing')
})

test('docks that refuse the item are skipped', () => {
  expect(neighbourDock(docks, 'todo', 1, (id) => id !== 'doing')).toBe('done')
})

test('there is no neighbour past the ends or when everything refuses', () => {
  expect(neighbourDock(docks, 'todo', -1, () => true)).toBeUndefined()
  expect(neighbourDock(docks, 'done', 1, () => true)).toBeUndefined()
  expect(neighbourDock(docks, 'todo', 1, () => false)).toBeUndefined()
})

test('the position stays inside the list, with one extra slot at the end', () => {
  expect(clampIndex(-1, 3)).toBe(0)
  expect(clampIndex(2, 3)).toBe(2)
  expect(clampIndex(9, 3)).toBe(3)
})

test('the default texts name the item, its position and the dock', () => {
  const text = defaultAnnounce({ kind: 'move', label: 'Task 3', dock: 'Doing', position: 2, total: 4 })
  expect(text).toContain('Task 3')
  expect(text).toContain('2 of 4')
  expect(text).toContain('Doing')
})
