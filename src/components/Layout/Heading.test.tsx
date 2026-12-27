import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Heading } from './Heading'

test('tools come between the title and the actions; a heading without either is just the heading', () => {
  expect(renderToStaticMarkup(<Heading level={2}>Plain</Heading>)).toBe('<h2 class="koi-heading koi-heading-section">Plain</h2>')
  const html = renderToStaticMarkup(<Heading level={1} tools={<input />} actions={<button>Add</button>}>Board</Heading>)
  expect(html).toBe(
    '<div class="koi-heading-row"><h1 class="koi-heading koi-heading-title">Board</h1><div class="koi-heading-tools"><input/></div><div class="koi-heading-actions"><button>Add</button></div></div>',
  )
})
