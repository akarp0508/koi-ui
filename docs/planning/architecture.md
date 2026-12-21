# Architecture

## Agreed (confirmed 2026-12-21)

- **Language and tools:** React 19, TypeScript 7, Vite 8 in library mode, oxlint, vitest. These are the versions koifolio and KoiCenter already use.
- **Styling:** plain CSS files with the token variables. No CSS-in-JS and no UI framework. The library ships one stylesheet (tokens plus base styles) and component styles next to each component.
- **Repo layout:**

  ```
  koi-ui/
  ├─ src/
  │  ├─ tokens/        tokens.css, useTheme
  │  ├─ base/          base.css (reset and plain elements)
  │  ├─ components/    one folder per component: Component.tsx, Component.css, Component.test.tsx
  │  └─ index.ts       what the library exports
  ├─ gallery/          a Vite page that shows every component in light and dark
  └─ docs/planning/
  ```

- **Previewing:** the `gallery/` page, started with `npm run gallery`, with a light/dark/system toggle and a narrow-width view. Lighter than Storybook; revisit if it becomes limiting.
- **Consuming:** while developing, apps use the library through a local link (npm workspaces or `npm link`). Publishing to npm or GitHub Packages comes only when there is a reason.
- **Build output:** ES modules with type declarations, plus the stylesheet.
- **Peer dependencies:** react and react-dom, so apps control the version.
- **Tests:** vitest for logic such as the theme hook and drag-and-drop rules. Visual checks are done by the owner in the gallery, since an agent can't see a window.
- **Versioning:** start at 0.x, change freely, tag a version when an app depends on it.

## Open

- npm workspaces vs a link, and whether the first consumer is KoiCenter's kanban app or koifolio's web UI.
- Whether to publish at all.
