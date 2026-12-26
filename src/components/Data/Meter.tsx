/** One small bar with its text, for a single share in a tight spot such as a table cell (Bars is for a list). */
export function Meter({ share, text }: { /** The bar's length, from 0 to 1. */ share: number; /** Shown before the bar, e.g. "5.5%". */ text: string }) {
  const clamped = Math.min(1, Math.max(0, share))
  return (
    <span className="koi-meter">
      <span>{text}</span>
      <span className="koi-meter-track" aria-hidden="true">
        {/* The same fill as Bars, so both look alike. */}
        <span className="koi-bars-fill" style={{ display: 'block', width: `${clamped * 100}%` }} />
      </span>
    </span>
  )
}
