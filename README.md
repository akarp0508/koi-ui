# koi-ui

A React component library and style for desktop and phone apps (Tauri + React), so several apps share one look: design tokens, light and dark themes, and components from buttons and forms to an app shell, charts, drag and drop and a chat panel.

> **Status:** early. Tokens, themes, base styles and several components exist; see the gallery. Plans: [docs/](docs/planning/README.md).

## Preview the components

```
npm install
npm run gallery
```

The gallery has a page per component, a theme picker and a phone-width view.

## Using koi-ui in an app

The app needs `react` and `react-dom` (19+); Vite and Tauri apps already have them.

**1. Install from GitHub:**

```
npm install github:akarp0508/koi-ui
```

npm clones the repo and builds the library on install (newer npm versions ask you to allow that: add `"allowScripts": { "github:akarp0508/koi-ui": true }` to the app's `package.json`). To pin a version, add a tag or commit: `github:akarp0508/koi-ui#<commit>`.

**2. Load the styles once**, at the top of the app's entry file (`main.tsx`):

```tsx
import 'koi-ui/style.css'
```

If TypeScript says it can't find types for that import, add `"types": ["vite/client"]` to the app's `tsconfig`.

**3. Use the components**

```tsx
import { AppShell, NavItem, Button, useTheme, ThemePicker } from 'koi-ui'

export function App() {
  const { theme, themes, setTheme } = useTheme()
  return (
    <AppShell
      name="My app"
      nav={<NavItem href="#/" active>Home</NavItem>}
      settings={<ThemePicker theme={theme} themes={themes} onChange={setTheme} />}
    >
      <Button variant="primary">Save</Button>
    </AppShell>
  )
}
```

Light, dark and system themes work out of the box. Extra themes are a CSS block plus a name: see `src/themes/ocean.css`. Themes can also come as data (e.g. files the app reads): `useThemeFiles([{ name: "forest", base: "dark", tokens: { "--accent": "#5fd38d" } }])` turns them into CSS (colour tokens and valid colours only), remembers them for the next start, and gives the names and bases to pass to `useTheme(names, bases)`. A name of an existing theme overrides its colours.

**Getting a newer version:** `npm update koi-ui` in the app (the lockfile pins the exact commit it installed).

### While developing koi-ui and an app together

Install from the local folder instead, so you don't commit and push for every change:

```
npm install ../koi-ui          # in the app
npm run dev:lib               # in koi-ui: rebuilds on every save
```

Vite sometimes needs a restart after the linked package changes. Switch back to the GitHub install before committing the app's `package.json`.

## License

MIT, see [LICENSE](LICENSE).
