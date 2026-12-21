import { useState } from 'react'
import { Modal } from '../../src'
import { Example, Page } from '../Page'

export function ModalPage() {
  const [open, setOpen] = useState(false)

  return (
    <Page title="Modal" intro="A popup on the native dialog element. Escape, a click outside and the close button all close it.">
      <Example
        title="Basic"
        code={`<Modal open={open} title="Confirm" onClose={() => setOpen(false)}>
  <p>Are you sure?</p>
</Modal>`}
      >
        <button onClick={() => setOpen(true)}>Open modal</button>
        <Modal open={open} title="Confirm" onClose={() => setOpen(false)}>
          <p>Are you sure?</p>
        </Modal>
      </Example>
    </Page>
  )
}
