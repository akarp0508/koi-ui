import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

/** A block's size: `w` columns of the 12, `h` rows of `--koi-dashboard-row` (4rem). */
export type DashboardSize = { w: number; h: number }

export type DashboardItem = {
  id: string
  /** Names the block for the resize handle, e.g. "Value over time". */
  label: string
  /** Its size until the user resizes it. */
  size: DashboardSize
  /** The smallest it may get (default 2 columns, 2 rows). */
  min?: Partial<DashboardSize>
  /** Usually a Card; it fills the block and scrolls inside when taller. */
  content: ReactNode
}

type DashboardProps = {
  items: DashboardItem[]
  /** Sizes the user chose, by item id. The app keeps them (e.g. per device) and passes them back. */
  sizes?: Record<string, DashboardSize>
  /** Called when the user finishes resizing a block. */
  onResize?: (id: string, size: DashboardSize) => void
}

const COLUMNS = 12
const MAX_ROWS = 20

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/**
 * Blocks in a 12-column grid, in the order given. Each block has a handle in its bottom-right corner:
 * drag it to change the width (in columns) and height (in rows), or focus it and use the arrow keys.
 * On a narrow screen every block takes the full width.
 */
export function Dashboard({ items, sizes = {}, onResize }: DashboardProps) {
  const grid = useRef<HTMLDivElement>(null)
  // The size of the block being dragged, shown live and saved when the drag ends.
  const [dragging, setDragging] = useState<{ id: string; size: DashboardSize } | null>(null)

  const sizeOf = (item: DashboardItem) => (dragging?.id === item.id ? dragging.size : sizes[item.id] ?? item.size)
  const limit = (item: DashboardItem, size: DashboardSize): DashboardSize => ({
    w: clamp(size.w, item.min?.w ?? 2, COLUMNS),
    h: clamp(size.h, item.min?.h ?? 2, MAX_ROWS),
  })

  // One column and one row in pixels, gap included, from the grid as it is drawn now.
  const steps = () => {
    const element = grid.current
    if (!element) return { column: 1, row: 1 }
    const style = getComputedStyle(element)
    const gap = parseFloat(style.columnGap) || 0
    const row = parseFloat(style.gridAutoRows) || 64
    return { column: (element.clientWidth + gap) / COLUMNS, row: row + (parseFloat(style.rowGap) || 0) }
  }

  const startDrag = (item: DashboardItem, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    const start = { x: event.clientX, y: event.clientY, size: sizeOf(item) }
    const { column, row } = steps()
    let latest = start.size

    const move = (moveEvent: globalThis.PointerEvent) => {
      latest = limit(item, {
        w: start.size.w + Math.round((moveEvent.clientX - start.x) / column),
        h: start.size.h + Math.round((moveEvent.clientY - start.y) / row),
      })
      setDragging({ id: item.id, size: latest })
    }
    const end = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', end)
      handle.removeEventListener('pointercancel', end)
      setDragging(null)
      if (latest.w !== start.size.w || latest.h !== start.size.h) onResize?.(item.id, latest)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', end)
    handle.addEventListener('pointercancel', end)
  }

  const resizeByKey = (item: DashboardItem, event: KeyboardEvent) => {
    const changes: Record<string, Partial<DashboardSize>> = { ArrowLeft: { w: -1 }, ArrowRight: { w: 1 }, ArrowUp: { h: -1 }, ArrowDown: { h: 1 } }
    const change = changes[event.key]
    if (!change) return
    event.preventDefault()
    const size = sizeOf(item)
    const next = limit(item, { w: size.w + (change.w ?? 0), h: size.h + (change.h ?? 0) })
    if (next.w !== size.w || next.h !== size.h) onResize?.(item.id, next)
  }

  return (
    <div className="koi-dashboard">
      <div ref={grid} className="koi-dashboard-grid">
        {items.map((item) => {
          const size = sizeOf(item)
          return (
            <div
              key={item.id}
              className={['koi-dashboard-item', dragging?.id === item.id && 'koi-dashboard-item-resizing'].filter(Boolean).join(' ')}
              style={{ '--koi-dashboard-w': size.w, '--koi-dashboard-h': size.h } as CSSProperties}
            >
              {item.content}
              <button
                type="button"
                className="koi-dashboard-handle"
                aria-label={`Resize ${item.label}: ${size.w} of ${COLUMNS} columns, ${size.h} rows. Arrow keys change it.`}
                onPointerDown={(event) => startDrag(item, event)}
                onKeyDown={(event) => resizeByKey(item, event)}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
