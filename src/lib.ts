// Entry of the library build only: it pulls in the stylesheet so the build emits it as dist/koiui.css.
// The typings come from index.ts, so they never mention a CSS file.
import './koiui.css'

export * from './index'
