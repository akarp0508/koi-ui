type LevelProps = {
  /** How many bars are filled, from 0 to `max`. */
  level: number
  max?: number
  /** The filled bars' colour. */
  tone?: 'gain' | 'loss' | 'warning' | 'neutral'
  /** What the level means, for hover and screen readers, e.g. "medium risk". */
  label: string
}

/** Signal bars of growing height, filled up to a level: a compact symbol for low / medium / high. */
export function Level({ level, max = 3, tone = 'neutral', label }: LevelProps) {
  return (
    <span className={`koi-level koi-level-${tone}`} role="img" aria-label={label} title={label}>
      {Array.from({ length: max }, (_, index) => (
        <span key={index} className={index < level ? 'koi-level-on' : undefined} style={{ height: `${((index + 1) / max) * 100}%` }} />
      ))}
    </span>
  )
}
