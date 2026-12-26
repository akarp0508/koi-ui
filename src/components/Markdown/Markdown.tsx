import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/**
 * Markdown text (headings, lists, bold, links, code, tables, task lists) in koi-ui's styles.
 * It builds React elements and never injects raw HTML, so the text can't run scripts.
 * Links open outside the app.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="koi-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noreferrer" /> }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
