import { ThemePicker } from '../../src'
import type { ThemeState } from '../App'
import { Example, Page } from '../Page'

export function ThemePickerPage({ themeState }: { themeState: ThemeState }) {
  const { theme, themes, setTheme } = themeState

  return (
    <Page title="Theme picker" intro="A labelled select for the theme. The state stays in the app's useTheme; the picker only shows and changes it.">
      <Example
        title="Live"
        code={`const { theme, themes, setTheme } = useTheme()
<ThemePicker theme={theme} themes={themes} onChange={setTheme} />`}
      >
        <div className="narrow">
          <ThemePicker theme={theme} themes={themes} onChange={setTheme} />
        </div>
      </Example>
    </Page>
  )
}
