import type { ReactNode } from 'react'

/** What one row of a List shows: left the title and a muted subtitle (and an optional note under it), right a bold value and a detail. */
export type ListItem = {
  title: ReactNode
  subtitle?: ReactNode
  /** A third, muted line on the left. */
  note?: ReactNode
  value?: ReactNode
  detail?: ReactNode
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
}

/** A compact list of two- (or three-) line rows separated by thin lines, e.g. holdings on a phone. */
export function List<Row>({ rows, rowKey, item, onRowClick, label }: ListProps<Row>) {
  return (
    <ul className="koi-list" aria-label={label}>
      {rows.map((row) => {
        const { title, subtitle, note, value, detail } = item(row)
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
            {note && <span className="koi-list-subtitle koi-list-note">{note}</span>}
          </li>
        )
      })}
    </ul>
  )
}
