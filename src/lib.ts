// Entry of the library build only: it pulls in the stylesheet so the build emits it as dist/koi-ui.css.
// The typings come from index.ts, so they never mention a CSS file.
import './koi-ui.css'

export * from './index'
