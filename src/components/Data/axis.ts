/** A chart's value scale: the range drawn and the round values on its axis, lowest first. */
export type Scale = { low: number; high: number; ticks: number[] }

// Round steps a person reads easily: 1, 2, 2.5 or 5 times a power of ten.
const NICE_STEPS = [1, 2, 2.5, 5, 10]

/**
 * Widens `low`–`high` to round values and picks about `count` steps between them,
 * e.g. 130–5970 becomes 0, 2000, 4000, 6000.
 */
export function niceScale(low: number, high: number, count = 4): Scale {
  if (high === low) {
    // A flat line still gets an axis: one step around the value.
    const pad = Math.abs(low) || 1
    return niceScale(low - pad, high + pad, count)
  }
  const rough = (high - low) / count
  const power = 10 ** Math.floor(Math.log10(rough))
  const step = NICE_STEPS.find((nice) => nice * power >= rough)! * power
  const first = Math.floor(low / step) * step
  const last = Math.ceil(high / step) * step
  const ticks: number[] = []
  // Rounded to the step's decimals, so 0.1 + 0.2 becomes 0.3.
  const decimals = decimalsOf(step)
  for (let value = first; value <= last + step / 2; value += step) ticks.push(Number(value.toFixed(decimals)))
  return { low: ticks[0], high: ticks[ticks.length - 1], ticks }
}

/** An axis value without needless decimals, in the reader's locale (e.g. "2 000" or "0.5"). */
export function tickText(value: number, ticks: number[]) {
  const step = ticks.length > 1 ? ticks[1] - ticks[0] : 1
  return value.toLocaleString(undefined, { minimumFractionDigits: decimalsOf(step), maximumFractionDigits: decimalsOf(step) })
}

/** How many decimals a step needs: 0 for 2000, 1 for 2.5, 2 for 0.25. */
function decimalsOf(step: number) {
  let decimals = 0
  while (decimals < 6 && Math.abs(Math.round(step * 10 ** decimals) - step * 10 ** decimals) > 1e-9) decimals++
  return decimals
}
