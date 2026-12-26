import { Select } from '../Form/controls'
import type { Column, Sort } from './Table'

type SortPickerProps<Row> = {
  columns: Column<Row>[]
  sort: Sort
  onChange: (sort: Sort) => void
  /** The picker's first entry and screen-reader name, e.g. "Sort by". */
  label?: string
}

/**
 * A slim sort control for a Table shown as a List on a phone, where there are no headers to click.
 * Put it next to the title (e.g. a Card's actions) and share `sort` with the Table. Only shown under 40rem.
 */
export function SortPicker<Row>({ columns, sort, onChange, label = 'Sort by' }: SortPickerProps<Row>) {
  const flip = () => sort && onChange({ ...sort, direction: sort.direction === 'asc' ? 'desc' : 'asc' })
  return (
    <span className="koi-sort-picker">
      <Select
        aria-label={label}
        value={sort?.key ?? ''}
        onChange={(event) => onChange(event.target.value ? { key: event.target.value, direction: sort?.direction ?? 'asc' } : undefined)}
      >
        <option value="">{label}…</option>
        {columns.filter((column) => column.label).map((column) => <option key={column.key} value={column.key}>{column.label}</option>)}
      </Select>
      <button type="button" disabled={!sort} aria-label={sort?.direction === 'desc' ? 'descending' : 'ascending'} onClick={flip}>
        {sort?.direction === 'desc' ? '▼' : '▲'}
      </button>
    </span>
  )
}
