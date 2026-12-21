import { Example, Page } from '../Page'

export function BaseElements() {
  return (
    <Page title="Base elements" intro="Plain HTML elements already match the theme, with no classes needed.">
      <Example title="Headings, links, code">
        <h1>Heading 1</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <p>Body text with a <a href="#/base">link</a> and <code>inline code</code>.</p>
      </Example>

      <Example title="Buttons" code="<button>Default</button>">
        <div className="row">
          <button>Default</button>
          <button disabled>Disabled</button>
        </div>
        <p className="muted">Primary, danger, link and icon variants come with the Button component.</p>
      </Example>

      <Example title="Form elements">
        <div className="narrow" style={{ display: 'grid', gap: 'var(--space-3)' }}>
          <input placeholder="Text input" />
          <input placeholder="Disabled input" disabled />
          <select>
            <option>Select option A</option>
            <option>Select option B</option>
          </select>
          <textarea rows={3} placeholder="Textarea" />
          <label><input type="checkbox" defaultChecked /> Checkbox</label>
        </div>
      </Example>

      <Example title="Table">
        <table>
          <thead>
            <tr><th>Name</th><th>Status</th><th>Count</th></tr>
          </thead>
          <tbody>
            <tr><td>Carp</td><td>Active</td><td>12</td></tr>
            <tr><td>Koi</td><td>Active</td><td>7</td></tr>
            <tr><td>Goldfish</td><td>Closed</td><td>3</td></tr>
          </tbody>
        </table>
      </Example>
    </Page>
  )
}
