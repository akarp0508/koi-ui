import { useState } from 'react'
import { Heading, Menu, MenuItem } from '../../src'
import { Example, Page } from '../Page'

export function MenuPage() {
  const [chosen, setChosen] = useState('nothing yet')

  return (
    <Page title="Menu" intro="A button that opens a small list of actions. A click outside or Escape closes it; the arrow keys move between items.">
      <Example
        title="Next to a heading"
        code={`<Menu label="Board options">
  <MenuItem onSelect={rename}>Rename</MenuItem>
  <MenuItem danger onSelect={remove}>Delete board</MenuItem>
</Menu>`}
      >
        <Heading level={2} actions={<Menu label="Board options"><MenuItem onSelect={() => setChosen('Rename')}>Rename</MenuItem><MenuItem danger onSelect={() => setChosen('Delete board')}>Delete board</MenuItem></Menu>}>
          My board
        </Heading>
        <p>Chosen: {chosen}</p>
      </Example>

      <Example title="At the right edge (moves left to fit)">
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Menu label="More" trigger="More…">
            <MenuItem onSelect={() => setChosen('Export')}>Export</MenuItem>
            <MenuItem onSelect={() => setChosen('Archive')}>Archive</MenuItem>
          </Menu>
        </div>
      </Example>
    </Page>
  )
}
