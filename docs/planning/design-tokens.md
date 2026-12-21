# Design tokens

Components and apps never use raw colours or sizes. They use semantic tokens exposed as CSS variables.

## Agreed

Palette and theme behaviour come from the koibranding repo and koifolio's `index.css`:

| Brand | Value |
|---|---|
| ink | `#111318` |
| lime | `#C6F432` |
| orange | `#FF5A1F` |
| paper | `#F4EFE6` |

Semantic colours (dark is the default look, light darkens lime and orange for text because they can't be read on paper; `--brand` and `--brand-outline` are the logo and its thin outline):

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#111318` | `#F4EFE6` |
| `--surface` | `#1A1D24` | `#FBF8F2` |
| `--border` | `#2E323C` | `#DDD5C6` |
| `--text` | `#F4EFE6` | `#111318` |
| `--muted` | `#A8A79F` | `#5E5A50` |
| `--brand` | `#C6F432` | `#C6F432` |
| `--brand-outline` | `#111318` | `#111318` |
| `--accent` | `#C6F432` | `#111318` |
| `--on-accent` | `#111318` | `#C6F432` |
| `--danger` | `#FF5A1F` | `#B83A0B` |
| `--on-danger` | `#111318` | `#FBF8F2` |
| `--warning` | `#FBBF24` | `#8A5A00` |
| `--gain` | `#C6F432` | `#3D7B00` |
| `--loss` | `#FF5A1F` | `#B83A0B` |

- `--gain` / `--loss` are the text colours for positive and negative numbers. Light uses a darker green (`#3D7B00`, 4.55:1 on paper) and the darkened orange, because lime and orange can't be read on paper. A **Chip** is separate: a lime or orange pill with ink text (`--koi-lime`, `--koi-orange`, `--koi-ink`, the same in every theme). A StatTile's number and its chip can have different tones.
- Three modes: **system** (follows the OS), **light** and **dark**. The choice is stored in the browser and set as `data-theme` on `<html>`; with no `data-theme` the system setting applies (`prefers-color-scheme`).
- Every text colour has at least 4.5:1 contrast on its background, in both themes.

## Proposed

- Add the missing scale tokens: spacing (`--space-1` to `--space-6`), radius (`--radius-s/m/l`, koifolio uses 6px for controls and 10px for cards), type sizes, font stacks (system sans, monospace) and a border width.
- Charts take series colours from a palette token set, not from component code.
- Keep koifolio's token names (`--bg`, `--surface`, ...) so its web UI can move onto the library without renaming.
- Apps may add tokens of their own, but must not redefine the shared ones.
- Later, a theme can be a file that overrides token values (not needed for the first version).
