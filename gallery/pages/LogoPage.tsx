import { Brand, Logo } from '../../src'
import { Example, Page } from '../Page'

export function LogoPage() {
  return (
    <Page title="Logo and Brand" intro="The koi from koibranding. Brand puts it in a dark box with the app's name next to it; only the name changes.">
      <Example title="Brand" code={'<Brand name="My app" />'}>
        <div className="row">
          <Brand name="My app" />
          <Brand name="Kanban viewer" />
        </div>
      </Example>
      <Example title="Logo alone" code="<Logo />">
        <div className="row">
          <div style={{ width: '6rem' }}><Logo /></div>
        </div>
        <p className="muted">The bare koi, in the theme's brand colour, for places that supply their own box.</p>
      </Example>
    </Page>
  )
}
