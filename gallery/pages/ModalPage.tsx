import { useState } from 'react'
import { Button, Modal } from '../../src'
import { Example, Page } from '../Page'

export function ModalPage() {
  const [open, setOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [secondOpen, setSecondOpen] = useState(false)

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

      <Example
        title="Custom actions"
        code={`<Modal
  open={open}
  title="Use this folder?"
  onClose={close}
  actions={<>
    <Button onClick={close}>Cancel</Button>
    <Button variant="primary" onClick={confirm}>Use this folder</Button>
  </>}
>...</Modal>`}
      >
        <Button onClick={() => setConfirmOpen(true)}>Open with Cancel and confirm</Button>
        <Modal
          open={confirmOpen}
          title="Use this folder?"
          onClose={() => setConfirmOpen(false)}
          actions={
            <>
              <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setConfirmOpen(false)}>Use this folder</Button>
            </>
          }
        >
          <p>The actions replace the default Close button.</p>
        </Modal>
      </Example>

      <Example title="Two modals on one page">
        <Button onClick={() => setSecondOpen(true)}>Open another modal</Button>
        <Modal open={secondOpen} title="Another modal" onClose={() => setSecondOpen(false)}>
          <p>Each modal gets its own generated id, so screen readers name the right one.</p>
        </Modal>
      </Example>
    </Page>
  )
}
