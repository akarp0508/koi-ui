import { Button, Card, Columns, Heading, Stack } from '../../src'
import { Example, Page } from '../Page'

export function LayoutPage() {
  return (
    <Page title="Layout" intro="Heading, Card, Columns and Stack: the building blocks for grouping content and laying it out.">
      <Example
        title="Heading"
        code={`<Heading level={1}>Title</Heading>
<Heading level={2}>Section</Heading>
<Heading level={2} size="small" actions={<Button size="small">Add</Button>}>A small h2</Heading>
<Heading level={1} tools={<input type="search" aria-label="Search" />} actions={<Button icon="+">Add</Button>}>Board</Heading>`}
      >
        <Heading level={1}>Title (h1)</Heading>
        <Heading level={2}>Section (h2)</Heading>
        <Heading level={3}>Small (h3)</Heading>
        <Heading level={2} size="small" actions={<Button size="small">Add</Button>}>A small h2 with actions</Heading>
        {/* The tools go to their own line under the title on a phone */}
        <Heading level={1} tools={<input type="search" aria-label="Search" placeholder="Search…" />} actions={<Button icon="+">Add</Button>}>With tools</Heading>
      </Example>

      <Example
        title="Card"
        code={`<Card title="Panel" actions={<Button size="small">Edit</Button>}>Content</Card>
<Card tone="plain" onClick={open}>A clickable card is one button</Card>`}
      >
        <Card title="Panel" actions={<Button size="small">Edit</Button>}>
          <p style={{ margin: 0 }}>A card groups content under an optional title.</p>
        </Card>
        <br />
        <Card title="A card holding cards">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <Card tone="plain" onClick={() => {}}>Clickable card</Card>
            <Card tone="plain" onClick={() => {}}>Another one</Card>
          </div>
        </Card>
      </Example>

      <Example
        title="Columns"
        code={`<Columns min="10rem">
  <Card title="To do">...</Card>
  <Card title="Doing">...</Card>
</Columns>`}
      >
        <Columns min="10rem">
          <Card title="To do">Shares the width equally.</Card>
          <Card title="Doing">Columns are as tall as the row. Narrow the window: the row scrolls once each would get under 10rem.</Card>
          <Card title="Done">Third column.</Card>
        </Columns>
      </Example>

      <Example
        title="Stack"
        code={`<Stack gap={4}>
  <Heading level={1} actions={<Button variant="primary">Add</Button>}>Board</Heading>
  <Columns>...</Columns>
</Stack>`}
      >
        <Stack gap={4}>
          <Heading level={2} actions={<Button variant="primary">Add</Button>}>Board</Heading>
          <Card>Stack keeps an even space between its children.</Card>
        </Stack>
      </Example>
    </Page>
  )
}
