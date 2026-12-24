import { Children, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

type ResizableRowProps = {
  /** Names the bars for screen readers, e.g. "Chart and breakdowns". */
  label: string
  /** One block, or two side by side (usually Cards). Each fills its part and scrolls inside when taller. */
  children: ReactNode
  /** With two blocks: the first one's share of the width, 0.2 to 0.8. */
  split?: number
  /** The split until the user moves it (default 0.5). */
  defaultSplit?: number
  /** Called when a drag of the split bar ends; `undefined` after a double-click resets it. */
  onSplitChange?: (split: number | undefined) => void
  /** The row's height in pixels; without it the row is as tall as its content. */
  height?: number
  /** Called when a drag of the bottom bar ends; `undefined` after a double-click resets it. */
  onHeightChange?: (height: number | undefined) => void
  /** The lowest the row can be dragged, in pixels (default 120). */
  minHeight?: number
}

const MIN_SPLIT = 0.2
const MAX_SPLIT = 0.8
const KEY_SPLIT_STEP = 0.02
const KEY_HEIGHT_STEP = 16

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** Follows the pointer from a pointerdown until it is let go, telling `onMove` how far it went. */
function followPointer(event: PointerEvent<HTMLElement>, onMove: (dx: number, dy: number) => void, onEnd: () => void) {
  event.preventDefault()
  const bar = event.currentTarget
  bar.setPointerCapture(event.pointerId)
  const start = { x: event.clientX, y: event.clientY }
  const move = (moveEvent: globalThis.PointerEvent) => onMove(moveEvent.clientX - start.x, moveEvent.clientY - start.y)
  const end = () => {
    bar.removeEventListener('pointermove', move)
    bar.removeEventListener('pointerup', end)
    bar.removeEventListener('pointercancel', end)
    onEnd()
  }
  bar.addEventListener('pointermove', move)
  bar.addEventListener('pointerup', end)
  bar.addEventListener('pointercancel', end)
}

/**
 * A row of one or two blocks that the user can resize smoothly: drag the bar between two blocks to move the
 * split, or the bar under the row to change its height. Double-click a bar to reset it; with focus, the arrow keys
 * move it. The app keeps the values (e.g. per device). Narrower than 40rem the blocks stack and keep their own height.
 */
export function ResizableRow({ label, children, split, defaultSplit = 0.5, onSplitChange, height, onHeightChange, minHeight = 120 }: ResizableRowProps) {
  const row = useRef<HTMLDivElement>(null)
  // Values while dragging, drawn at once and handed to the app when the drag ends.
  const [liveSplit, setLiveSplit] = useState<number | null>(null)
  const [liveHeight, setLiveHeight] = useState<number | null>(null)
  const panes = Children.toArray(children)
  const shownSplit = liveSplit ?? split ?? defaultSplit
  const shownHeight = liveHeight ?? height

  const dragSplit = (event: PointerEvent<HTMLElement>) => {
    const width = row.current?.clientWidth ?? 0
    if (width === 0) return
    const start = shownSplit
    let latest = start
    followPointer(event, (dx) => setLiveSplit((latest = clamp(start + dx / width, MIN_SPLIT, MAX_SPLIT))), () => {
      setLiveSplit(null)
      if (latest !== start) onSplitChange?.(latest)
    })
  }
  const dragHeight = (event: PointerEvent<HTMLElement>) => {
    const start = row.current?.offsetHeight ?? minHeight
    let latest = start
    followPointer(event, (_, dy) => setLiveHeight((latest = Math.max(minHeight, Math.round(start + dy)))), () => {
      setLiveHeight(null)
      if (latest !== start) onHeightChange?.(latest)
    })
  }
  const splitByKey = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -KEY_SPLIT_STEP, ArrowRight: KEY_SPLIT_STEP }[event.key as 'ArrowLeft']
    if (step === undefined) return
    event.preventDefault()
    onSplitChange?.(clamp(shownSplit + step, MIN_SPLIT, MAX_SPLIT))
  }
  const heightByKey = (event: KeyboardEvent) => {
    const step = { ArrowUp: -KEY_HEIGHT_STEP, ArrowDown: KEY_HEIGHT_STEP }[event.key as 'ArrowUp']
    if (step === undefined) return
    event.preventDefault()
    onHeightChange?.(Math.max(minHeight, (shownHeight ?? row.current?.offsetHeight ?? minHeight) + step))
  }

  const dragging = liveSplit !== null || liveHeight !== null
  return (
    <div className={['koi-resizable', dragging && 'koi-resizable-dragging'].filter(Boolean).join(' ')}>
      <div
        ref={row}
        className="koi-resizable-row"
        style={{ height: shownHeight, '--koi-resizable-split': shownSplit } as CSSProperties}
      >
        <div className="koi-resizable-pane koi-resizable-first">{panes[0]}</div>
        {panes.length > 1 && (
          <>
            <div
              className="koi-resizable-bar koi-resizable-split-bar"
              role="separator"
              aria-orientation="vertical"
              aria-label={`${label}: split`}
              aria-valuenow={Math.round(shownSplit * 100)}
              aria-valuemin={MIN_SPLIT * 100}
              aria-valuemax={MAX_SPLIT * 100}
              tabIndex={0}
              onPointerDown={dragSplit}
              onKeyDown={splitByKey}
              onDoubleClick={() => onSplitChange?.(undefined)}
            />
            <div className="koi-resizable-pane koi-resizable-second">{panes[1]}</div>
          </>
        )}
      </div>
      <div
        className="koi-resizable-bar koi-resizable-height-bar"
        role="separator"
        aria-orientation="horizontal"
        aria-label={`${label}: height`}
        tabIndex={0}
        onPointerDown={dragHeight}
        onKeyDown={heightByKey}
        onDoubleClick={() => onHeightChange?.(undefined)}
      />
    </div>
  )
}
