# CLAUDE.md

## Status

Building piece by piece. Agree each component (look and API) with the user before writing code, and build one at a time.

## What it is

koi-ui is a React + TypeScript component library and style used by several apps. See `README.md`; the gallery (`npm run gallery`) shows every component.

## Rules for every component

- Uses only tokens, never raw colours.
- Works with keyboard and has accessible labels.
- Looks right in light and dark, and on a narrow screen.
- Has a page in the gallery.
- Has a short usage note in the doc comment, and tests for logic (not for pixels).
- Text comes from the app through props with English defaults, so the library holds no language.

## Conventions

- Commit style: `<Area>: <short description>` (e.g. `Docs: add README`).
- UI and look-and-feel: agree on a mockup or description before implementing.
- Never put personal info (names, machines, home paths) in committed files.
