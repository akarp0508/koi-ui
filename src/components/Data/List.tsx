import type { ReactNode } from 'react'

/** What one row of a List shows: left the title and a muted subtitle, right a bold value and a detail under it, and an optional third muted line (left and right). */
export type ListItem = {
  title: ReactNode
  subtitle?: ReactNode
  value?: ReactNode
  detail?: ReactNode
  /** Third line, left. */
  note?: ReactNode
  /** Third line, right. */
  noteDetail?: ReactNode
}

type ListProps<Row> = {
  rows: Row[]
  /** A stable id per row, for React. */
  rowKey: (row: Row) => string | number
  /** Turns a row into what its line shows. */
  item: (row: Row) => ListItem
  /** Makes rows clickable (and reachable with the keyboard). */
  onRowClick?: (row: Row) => void
  /** Names the list for screen readers. */
  label?: string
  /** Each row a bordered card of its own, with a gap between, instead of rows split by thin lines (e.g. events). */
  cards?: boolean
}

/** A compact list of two- (or three-) line rows separated by thin lines, e.g. holdings on a phone; or with `cards`, one card per row. */
export function List<Row>({ rows, rowKey, item, onRowClick, label, cards }: ListProps<Row>) {
  return (
    <ul className={cards ? 'koi-list koi-list-cards' : 'koi-list'} aria-label={label}>
      {rows.map((row) => {
        const { title, subtitle, value, detail, note, noteDetail } = item(row)
        return (
          <li
            key={rowKey(row)}
            className={onRowClick ? 'koi-row-clickable' : undefined}
            tabIndex={onRowClick ? 0 : undefined}
            onClick={onRowClick && (() => onRowClick(row))}
            onKeyDown={onRowClick && ((event) => event.key === 'Enter' && onRowClick(row))}
          >
            <span className="koi-list-title">{title}</span>
            <span className="koi-list-value">{value}</span>
            <span className="koi-list-subtitle">{subtitle}</span>
            <span className="koi-list-detail">{detail}</span>
            {(note || noteDetail) && (
              <>
                <span className="koi-list-subtitle">{note}</span>
                <span className="koi-list-detail koi-list-note-detail">{noteDetail}</span>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}
