# Components

Each piece was agreed with the owner (look first, then built, then tested in the gallery) before it was marked **Built**. What is not built yet is **Proposed**.

## Built

Run `npm run gallery` to see each one on its own page.

1. **Tokens and themes**: colours, spacing, radius, type; light, dark and system; custom themes (`src/themes/`, `ocean` is the example); `useTheme`.
2. **Base styles**: reset and the plain elements.
3. **Button** (default, primary, danger, link, icon; small size), **Modal** (title, content, optional actions that replace the Close button), **Logo** and **Brand** (the koi with a thin outline, plus the app name).
4. **App shell**: sidebar with brand, grouped navigation (`NavGroup`, `NavItem` with optional icons), settings popup with a theme picker (`ThemePicker`); stays in view while the content scrolls. Phone: top bar plus bottom bar, or optionally a hamburger drawer (`phoneNav="drawer"`).
5. **Form pieces**: `Field` (label, hint, error), `FieldRow`, `Input`, `Select`, `Textarea`, `Checkbox`.
6. **Data display**: `StatTile` and `StatTiles` (number and change chip with independent tones), `Chip`, sortable `Table`.
7. **Drag and drop**: `DragDropProvider`, `Dock` (accepts by type, maximum count, reordering), `Draggable` and `DragHandle`. Mouse and touch through pointer events, auto-scroll near the edges, keyboard dragging with screen reader announcements. The library offers the primitives; the board screen is the app's.
8. **Layout**: `Heading` (level for meaning, size for look, optional actions), `Card` (surface with optional title and actions; with `onClick` the whole card is one button; `tone="plain"` for a card inside a card), `Columns` (equal-width children that scroll sideways below a minimum width and are as tall as the row) and `Stack` (vertical spacing from the spacing tokens; `fill` makes it as tall as its parent). A `Dock` grows to fill a Card.
9. **Horizontal Dock** (`direction="horizontal"`): a draggable row of columns that lays itself out like `Columns` (same `min`); the drop position comes from the pointer's x, left and right reorder on the keyboard and up and down jump between docks. Nested docks: among the docks that accept the item's type, the nearest wins, the innermost on a tie (`chooseDock`). `Card` has a `leading` prop for a `DragHandle`.
10. **Menu**: `<Menu label="Board options"><MenuItem onSelect={...}>Rename</MenuItem><MenuItem danger onSelect={...}>Delete board</MenuItem></Menu>`. A button (the "⋯" icon button by default, `trigger` replaces its content; `label` is its accessible name) opens a small list of actions under it: surface colour, border, `--radius-m`, a shadow like Modal's, danger items in the danger colour. It opens left-aligned under the button and moves left or up when it would leave the screen. Choosing an item, Escape or a click outside closes it; the arrow keys move between items. Built on the browser's own popover, no extra library.

11. **Tabs**: `<Tabs label="Settings" tabs={[{ id, label, content }, ...]} />`, with `value` / `onChange` to control it from outside (else the first tab starts chosen). A row of tabs with a thin border under it; the chosen tab is in the text colour and bold, with a short rounded bar in the brand colour under it, like the active nav item. Only the chosen tab's content is drawn. Keyboard as usual for tabs: Tab reaches the chosen one, the arrow keys (wrapping round), Home and End choose another. Too many tabs for the width: the row scrolls sideways. Used by koi-core's settings popup.

12. **Charts and bars**: `LineChart` takes an optional `reference` line (dashed, muted, same scale, e.g. money paid in) with `names` for the legend and tooltip (`difference` adds line minus reference); pointing at the chart, or the arrow keys once it has focus, shows a tooltip for that point; `fill` makes it as tall as its parent. `Bars`: one row per item, label, a bar as long as its share (0 to 1) and a text at the end.
13. **ResizableRow**: one block, or two side by side, resized smoothly by the user (no grid, nothing moves around): drag the bar between two blocks to move the split (20% to 80%), or the bar under the row to change its height; double-click a bar to reset it; with focus, the arrow keys move it. The bars are the gaps between blocks and show a thin accent line on hover, focus and while dragging. Blocks fill their part and scroll inside. The app keeps the values (`split`/`onSplitChange`, `height`/`onHeightChange`). Narrower than 40rem the blocks stack at their own height.
14. **Toned and Meter, warning Chip**: `Toned` is inline text in the gain, loss or warning colour (e.g. an amount in a table cell); `Meter` is one small bar with its text for a single share in a tight spot (Bars is for a list). Chip gains a `warning` tone (amber brand fill, ink text) for things like a stale value.

## Proposed (not built)

- A thin chart wrapper with the theme palette (waits for the chart library choice).
- Toast, empty state, confirm popup.

## Rules for every component

- Uses only tokens, never raw colours.
- Works with keyboard and has accessible labels.
- Looks right in light and dark, and on a narrow screen.
- Has an entry in the gallery page (see architecture.md).
- Has a short usage note in the doc comment, and tests for logic (not for pixels).

## Open

- Which chart library (koifolio uses Recharts).
- A toast/notification style.
- Icon set. For now apps pass their own icons (`NavItem` takes an `icon`).
- Text is passed in by the app through props with English defaults (labels, announcements), so the library holds no language.
