# Components

Everything here is **Proposed**: the order and the list are a starting suggestion. Agree the look of each piece (a short description or an ASCII mockup) with the owner before building it.

## Order

1. **Tokens and themes**: the CSS variables above, the system/light/dark switching and a `useTheme` hook (the small hook koifolio and KoiCenter already use).
2. **Base styles**: reset, body, headings, links, and the plain elements (buttons, inputs, textareas, selects, tables), so even unstyled markup matches the theme.
3. **Button** (default, primary, danger, link, icon), **Modal/Popup** (the confirmation popup style), **Logo**.
4. **App shell**: sidebar with brand, navigation items, a footer area, and the content area. Desktop first (always-visible sidebar), then a phone layout (bottom bar).
5. **Form pieces**: text input, select/combobox, checkbox, a labelled field.
6. **Data display**: stat tile (a big number with a label and a change indicator), table (sortable), a thin wrapper around a chart library with the theme palette.
7. **Drag and drop**: a *floating component* (a container that holds other components and can be picked up) and a *dock* (a bucket that accepts them, with limits on type and count). A kanban board is built from these; the library offers the primitives, not the board screen. Touch dragging must work on a phone.

## Rules for every component

- Uses only tokens, never raw colours.
- Works with keyboard and has accessible labels.
- Looks right in light and dark, and on a narrow screen.
- Has an entry in the gallery page (see architecture.md).
- Has a short usage note in the doc comment, and tests for logic (not for pixels).

## Open

- Which chart library (koifolio uses Recharts).
- A toast/notification style.
- Icon set, and whether apps supply their own icons.
- How components get translated text (the library should take strings from the app, not hold language itself).
