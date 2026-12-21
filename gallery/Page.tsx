import type { ReactNode } from 'react'

/** Title, short description and sections: the frame every gallery page uses. */
export function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <article className="page">
      <h1>{title}</h1>
      <p className="page-intro">{intro}</p>
      {children}
    </article>
  )
}

/** A titled example: the live result on top, the code that makes it below. */
export function Example({ title, code, children }: { title: string; code?: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="example">{children}</div>
      {code && <pre className="code"><code>{code}</code></pre>}
    </section>
  )
}
