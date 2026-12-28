import { useState, type ReactNode } from 'react'
import { List, type ListItem } from './List'

export type Column<Row> = {
  /** Which property of the row this column shows and sorts by. */
  key: keyof Row & string
  label: string
  /** Right-aligned, with digits of equal width. */
  numeric?: boolean
  /** Custom cell content; the plain value is shown without it. */
  render?: (row: Row) => ReactNode
}

/** Which column a Table is sorted by, if any. */
export type Sort = { key: string; direction: 'asc' | 'desc' } | undefined

/** The next click on a header: ascending, then descending, then unsorted. */
export function nextSort(current: Sort, key: string): Sort {
  if (current?.key !== key) return { key, direction: 'asc' }
  return current.direction === 'asc' ? { key, direction: 'desc' } : undefined
}

/** Returns a sorted copy. Numbers sort by value, everything else as text that understands numbers inside ("item 2" before "item 10"). */
export function sortRows<Row>(rows: Row[], sort: Sort): Row[] {
  if (!sort) return rows
  const key = sort.key as keyof Row
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...rows].sort((a, b) => {
    const x = a[key]
    const y = b[key]
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor
    return String(x).localeCompare(String(y), undefined, { numeric: true }) * factor
  })
}

type TableProps<Row> = {
  columns: Column<Row>[]
  rows: Row[]
  /** A stable id per row, for React. */
  rowKey: (row: Row) => string | number
  /** Makes rows clickable (and reachable with the keyboard). */
  onRowClick?: (row: Row) => void
  /** On a narrow screen (under 40rem), shows the rows as a two-line List laid out like this instead of the table. */
  narrow?: (row: Row) => ListItem
  /** The narrow List draws each row as a card (see List's `cards`). */
  narrowCards?: boolean
  /** The sort, when the app keeps it (e.g. to share it with a SortPicker); without it the Table keeps its own. */
  sort?: Sort
  onSortChange?: (sort: Sort) => void
}

/** A table whose columns sort when their header is clicked. */
export function Table<Row>({ columns, rows, rowKey, onRowClick, narrow, narrowCards, sort: givenSort, onSortChange }: TableProps<Row>) {
  const [ownSort, setOwnSort] = useState<Sort>()
  const sort = onSortChange ? givenSort : ownSort
  const setSort = onSortChange ?? setOwnSort
  const table = (
    <div className="koi-table-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((column) => {
              const sorted = sort?.key === column.key ? sort.direction : undefined
              return (
                <th
                  key={column.key}
                  className={column.numeric ? 'koi-number' : undefined}
                  aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
                >
                  <button className="koi-sort" onClick={() => setSort(nextSort(sort, column.key))}>
                    {column.label}
                    <span aria-hidden="true">{sorted === 'asc' ? ' ▲' : sorted === 'desc' ? ' ▼' : ''}</span>
                  </button>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {sortRows(rows, sort).map((row) => (
            <tr
              key={rowKey(row)}
              className={onRowClick ? 'koi-row-clickable' : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={onRowClick && (() => onRowClick(row))}
              onKeyDown={onRowClick && ((event) => event.key === 'Enter' && onRowClick(row))}
            >
              {columns.map((column) => (
                <td key={column.key} className={column.numeric ? 'koi-number' : undefined}>
                  {column.render ? column.render(row) : String(row[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
  if (!narrow) return table
  // Both are drawn and CSS shows the one that fits the width, so it also works before any measuring (and in tests).
  return (
    <div className="koi-table-responsive">
      {table}
      <List rows={sortRows(rows, sort)} rowKey={rowKey} item={narrow} onRowClick={onRowClick} cards={narrowCards} />
    </div>
  )
}
