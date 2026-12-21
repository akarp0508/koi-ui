# Source material

Existing work to take from. These are other repos on the owner's machine; look at them by name.

## koibranding (repo)

- `README.md`: the palette tables.
- `brand/code/colors.css`: ready CSS variables, `:root[data-theme='light']` switches.
- `brand/code/palette.json`, `brand/code/koi-logo.json`: palette and logo path data.
- `brand/svg/`: logo SVGs (colour, colour on dark, ink, paper) and the favicon.

## koifolio (repo), `web/src`

- `index.css`: the full theme block (system/dark/light), reset, buttons (default, primary, danger, link, icon), layout grid (`16rem 1fr`), sidebar, brand, nav items, content area. This is the look to match.
- `theme.ts`: `useTheme` with system → light → dark cycling, stored in `localStorage`, `data-theme` on the root element.
- `components/Logo.tsx`: the koi logo as an inline SVG filled with `var(--accent)`.
- Further components (tables, forms, charts with Recharts) can be read from `components/` when their turn comes.

## KoiCenter (repo), `app/src`

The first Tauri app, which already copied the above. Parts to move into the library:

- `index.css` (theme, buttons, sidebar layout, the popup styles `.modal`, `.modal-backdrop`) and `theme.ts`.
- `components/ConfirmFolder.tsx`: the confirmation popup; its generic version is a Modal with a title, text and two buttons.
- `components/SubappIcon.tsx`: a one-colour SVG icon drawn in the text colour with a CSS mask, which is a useful pattern for themed icons.

After the library has these, KoiCenter's app should import them from koi-ui instead of keeping its own copies.
