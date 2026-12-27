import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Chip, CHIP_COLORS } from './Chip'

test('a colour wins over the tone and names its class', () => {
  expect(renderToStaticMarkup(<Chip tone="gain" color="blue">UI</Chip>)).toBe('<span class="koi-chip koi-chip-color-blue">UI</span>')
})

test('every chip colour has its class and its token', () => {
  const css = readFileSync('src/components/Data/Data.css', 'utf8')
  const tokens = readFileSync('src/tokens/tokens.css', 'utf8')
  for (const color of CHIP_COLORS) {
    expect(css).toContain(`.koi-chip-color-${color} { background: var(--chip-${color});`)
    expect(tokens).toContain(`--chip-${color}:`)
  }
})
