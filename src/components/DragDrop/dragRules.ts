/** One finished drag: where the item came from, where it goes, and its position there. */
export type Move = {
  id: string
  type: string
  fromDock: string
  toDock: string
  /** Position among the destination's other items, i.e. after the dragged item is taken out of its list. */
  index: number
}

export type DockRules = {
  /** Which way the dock's items are laid out and ordered. Default vertical. */
  direction?: 'vertical' | 'horizontal'
  /** Item types the dock takes. Missing means every type. */
  accepts?: string[]
  /** Most items the dock holds. Missing means no limit. */
  max?: number
}

/** Can an item of this type be dropped on this dock? `count` is how many items it holds now. */
export function canDrop(
  rules: DockRules,
  drop: { type: string; fromDock: string; toDock: string; count: number },
): boolean {
  if (rules.accepts && !rules.accepts.includes(drop.type)) return false
  // Reordering inside the same dock never adds an item, so the limit does not apply
  if (drop.fromDock === drop.toDock) return true
  return rules.max === undefined || drop.count < rules.max
}

/** Where the pointer would insert: the number of items whose middle is above it. `middles` are top to bottom. */
export function insertionIndex(middles: number[], pointer: number): number {
  return middles.filter((middle) => middle < pointer).length
}

/** Applies a move to lists of items by dock id, without changing the input. */
export function moveItem<Item>(
  lists: Record<string, Item[]>,
  move: Move,
  getId: (item: Item) => string,
): Record<string, Item[]> {
  const item = lists[move.fromDock]?.find((candidate) => getId(candidate) === move.id)
  if (!item) return lists

  const next = { ...lists }
  next[move.fromDock] = next[move.fromDock].filter((candidate) => getId(candidate) !== move.id)
  const destination = [...next[move.toDock]]
  destination.splice(Math.min(move.index, destination.length), 0, item)
  next[move.toDock] = destination
  return next
}

/** A dock near the pointer, for choosing which one takes the drop. `area` is its box size. */
export type DockCandidate = { id: string; distance: number; area: number; accepts?: string[] }

/**
 * The dock that takes a drop: among the docks that accept the item's type, the nearest to the pointer, and
 * on a tie the smallest (the innermost, when docks are nested). If none accepts it, the nearest one, so it
 * can show that it refuses.
 */
export function chooseDock(candidates: DockCandidate[], type: string): string | undefined {
  const takes = (candidate: DockCandidate) => !candidate.accepts || candidate.accepts.includes(type)
  const pool = candidates.some(takes) ? candidates.filter(takes) : candidates
  return [...pool].sort((a, b) => a.distance - b.distance || a.area - b.area)[0]?.id
}
