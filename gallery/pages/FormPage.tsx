import { useState } from 'react'
import { Checkbox, CopyField, Field, FieldRow, Input, RadioGroup, Select, Textarea } from '../../src'
import { Example, Page } from '../Page'

export function FormPage() {
  const [remember, setRemember] = useState<'always' | 'session' | 'never'>('never')
  return (
    <Page title="Form pieces" intro="Field gives a control its label, hint and error, and connects them for screen readers. Input, Select and Textarea pick that up on their own.">
      <Example
        title="Field with Input"
        code={`<Field label="Name" hint="Shown in the pond list">
  <Input defaultValue="Carp" />
</Field>`}
      >
        <div className="narrow">
          <Field label="Name" hint="Shown in the pond list"><Input defaultValue="Carp" /></Field>
          <Field label="Email" error="Enter a valid email"><Input defaultValue="nope" /></Field>
          <Field label="Locked"><Input defaultValue="Read only value" disabled /></Field>
        </div>
      </Example>

      <Example title="Select and Textarea">
        <div className="narrow">
          <Field label="Kind">
            <Select>
              <option>Koi</option>
              <option>Goldfish</option>
            </Select>
          </Field>
          <Field label="Notes" error="Too long"><Textarea rows={3} defaultValue="Some notes" /></Field>
        </div>
      </Example>

      <Example
        title="FieldRow"
        code={`<FieldRow>
  <Field label="First"><Input /></Field>
  <Field label="Second"><Input /></Field>
</FieldRow>`}
      >
        <FieldRow>
          <Field label="Amount"><Input defaultValue="120" /></Field>
          <Field label="Currency">
            <Select><option>EUR</option><option>USD</option></Select>
          </Field>
        </FieldRow>
      </Example>

      <Example title="Checkbox" code={'<Checkbox label="Keep me signed in" hint="Only on this device" />'}>
        <Checkbox label="Keep me signed in" hint="Only on this device" defaultChecked />
        <Checkbox label="Send me updates" />
        <Checkbox label="Disabled" disabled />
      </Example>

      <Example
        title="RadioGroup"
        code={`<RadioGroup
  label="Ask again"
  value={value}
  onChange={setValue}
  options={[{ value: 'never', label: 'Every time' }, { value: 'session', label: 'Not until I close the app' }]}
/>`}
      >
        <RadioGroup
          label="Ask again"
          value={remember}
          onChange={setRemember}
          options={[
            { value: 'never', label: 'Every time' },
            { value: 'session', label: 'Not until I close the app', hint: 'Forgotten when the app closes' },
            { value: 'always', label: 'Never (this device)' },
          ]}
        />
        <p>Chosen: {remember}</p>
      </Example>

      <Example title="CopyField" code={'<CopyField label="Address" value="http://localhost:47213/mcp" hint="Paste it into the agent" />'}>
        <CopyField label="Address" value="http://localhost:47213/mcp" hint="Paste it into the agent" />
      </Example>
    </Page>
  )
}
