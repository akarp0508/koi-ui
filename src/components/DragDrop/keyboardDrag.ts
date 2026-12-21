/** What happened during a keyboard drag, for the screen reader text. `position` starts at 1. */
export type KeyboardDragEvent =
  | { kind: 'pickup' | 'move' | 'drop'; label: string; dock: string; position: number; total: number }
  | { kind: 'cancel'; label: string }

/** The default English texts. Apps pass their own `announce` to the provider to change or translate them. */
export function defaultAnnounce(event: KeyboardDragEvent): string {
  switch (event.kind) {
    case 'pickup':
      return `Picked up ${event.label}. Position ${event.position} of ${event.total} in ${event.dock}. Use the arrow keys to move, Space to drop, Escape to cancel.`
    case 'move':
      return `${event.label}: position ${event.position} of ${event.total} in ${event.dock}.`
    case 'drop':
      return `Dropped ${event.label}. Position ${event.position} of ${event.total} in ${event.dock}.`
    case 'cancel':
      return `Moving ${event.label} cancelled.`
  }
}

export const DEFAULT_INSTRUCTIONS = 'Press Space to pick up. Then use the arrow keys to move, Space to drop and Escape to cancel.'

/**
 * The next dock to the left (-1) or right (+1) of the current one, in page order, skipping docks that
 * refuse the item. Returns undefined when there is none, so the item stays where it is.
 */
export function neighbourDock(
  dockIds: string[],
  current: string,
  direction: -1 | 1,
  accepts: (dockId: string) => boolean,
): string | undefined {
  for (let i = dockIds.indexOf(current) + direction; i >= 0 && i < dockIds.length; i += direction) {
    if (accepts(dockIds[i])) return dockIds[i]
  }
  return undefined
}

/** Keeps a position between the first slot and one past the last item. */
export function clampIndex(index: number, itemCount: number): number {
  return Math.max(0, Math.min(index, itemCount))
}
