import { Checkbox, Field, FieldRow, Input, Select, Textarea } from '../../src'
import { Example, Page } from '../Page'

export function FormPage() {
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
    </Page>
  )
}
