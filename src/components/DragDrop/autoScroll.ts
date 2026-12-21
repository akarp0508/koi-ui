/** How close (px) to an edge the pointer must be before scrolling starts, and the fastest scroll step per frame. */
const EDGE_ZONE = 64
const MAX_STEP = 18

/**
 * Scroll step for a pointer between `start` and `end` of an area: negative near the start edge,
 * positive near the end edge, zero in the middle. It speeds up the closer the pointer is to the edge
 * (and is capped when it is past the edge).
 */
export function edgeStep(pointer: number, start: number, end: number): number {
  const intoStart = start + EDGE_ZONE - pointer
  if (intoStart > 0) return -MAX_STEP * Math.min(intoStart / EDGE_ZONE, 1)
  const intoEnd = pointer - (end - EDGE_ZONE)
  if (intoEnd > 0) return MAX_STEP * Math.min(intoEnd / EDGE_ZONE, 1)
  return 0
}

function isScrollable(element: HTMLElement, axis: 'x' | 'y') {
  const style = getComputedStyle(element)
  const overflow = axis === 'y' ? style.overflowY : style.overflowX
  const room = axis === 'y' ? element.scrollHeight > element.clientHeight : element.scrollWidth > element.clientWidth
  return room && (overflow === 'auto' || overflow === 'scroll')
}

/**
 * Scrolls whatever is under the pointer (its scrollable ancestors, then the page) when the pointer is near
 * an edge of it. Returns true if something moved, so the caller can re-check what is under the pointer.
 */
export function scrollAt(x: number, y: number): boolean {
  const page = document.scrollingElement as HTMLElement
  const candidates: HTMLElement[] = []
  for (let element = document.elementFromPoint(x, y) as HTMLElement | null; element; element = element.parentElement) {
    if (element !== document.body && element !== document.documentElement) candidates.push(element)
  }
  candidates.push(page)

  let moved = false
  for (const element of candidates) {
    const isPage = element === page
    const box = isPage ? { top: 0, bottom: innerHeight, left: 0, right: innerWidth } : element.getBoundingClientRect()
    const dy = isScrollable(element, 'y') || isPage ? edgeStep(y, box.top, box.bottom) : 0
    const dx = isScrollable(element, 'x') || isPage ? edgeStep(x, box.left, box.right) : 0
    const beforeTop = element.scrollTop
    const beforeLeft = element.scrollLeft
    if (dy) element.scrollTop += dy
    if (dx) element.scrollLeft += dx
    if (element.scrollTop !== beforeTop || element.scrollLeft !== beforeLeft) moved = true
  }
  return moved
}
