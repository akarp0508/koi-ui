# Vision

## Agreed

- koi-ui is its own repo: a React + TypeScript component library and style.
- The apps that use it (koifolio's web UI, KoiCenter's apps such as a kanban board and dashboards, later others) should look and feel alike.
- The look follows koifolio's: sidebar plus content, calm and minimal, one accent colour, light and dark. The palette and logo come from the koibranding repo.
- The library is for the owner's own apps first. It is open source, so others may use or extend it.

## Proposed

- **Scope:** small components, plus a few page-level layouts that every app needs (the sidebar shell, the confirmation popup, the empty state), not whole features.
- **No UI framework underneath.** Plain CSS with theme variables, as koifolio does, so apps stay light and the look is fully ours.
- **Apps are Tauri + React apps** (Linux and Android first). The library must work in a desktop window and on a phone, so components are touch-friendly and responsive from the start, even though the first layouts are desktop.
- **Companion libraries later,** outside this repo: `koi-core` (data folder and file store, Rust) and `koi-ai` (agent tools, permissions, approval in the chat). They are separate on purpose, so this repo stays only about the look.

## Not in scope here

- Data access, file handling, sync, AI. Those live in other repos.
- App-specific screens (a portfolio table, a kanban board). A generic table, chart wrapper and drag-and-drop dock may live here; the screens built from them do not.
